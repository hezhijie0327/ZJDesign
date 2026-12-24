import { useMemo, useRef } from "react";

import { type StreamBlock, splitBlocks } from "./blockSplit.ts";

/**
 * Append-only incremental block segmentation (DESIGN.md §6 anti-stutter law).
 *
 * Replaces per-tick full-document remarkParse (O(document) every 48ms) with a
 * line state machine that scans ONLY newly completed lines (O(delta chars)).
 * A block freezes ONLY at a confirmed top-level boundary (blank line outside
 * fences/$$, list boundary after deferred blank, closed fence followed by
 * next line) and its `raw` + `startOffset` NEVER change after freezing.
 * Loose lists stay one block across single blank lines (deferred decision on
 * the next non-blank line). On `settled` reconciles once against exact
 * remark `splitBlocks`.
 */

const FENCE_OPEN_RE = /^ {0,3}(`{3,}|~{3,})([^\n]*)$/;
const FENCE_CLOSE_RE = /^ {0,3}(`{3,}|~{3,})\s*$/;
const LIST_ITEM_RE = /^ {0,3}(?:[-*+]|\d{1,9}[.)])\s+/;
const LIST_CONT_RE = /^(?: {4,}|\t)\S/;

interface FenceState {
  inFence: boolean;
  char: string;
  len: number;
}

export interface StreamBlockCache {
  update(content: string, settled: boolean): StreamBlock[];
  reset(): void;
}

function countDollars(line: string): number {
  return line.match(/\$\$/g)?.length ?? 0;
}

export function createStreamBlockCache(): StreamBlockCache {
  let lastContent = "";
  let lastResultContent = "";
  let lastResult: StreamBlock[] = [];
  let scanPos = 0;
  let frozen: StreamBlock[] = [];
  let openStart: number | null = null;
  let openBlockEnd = 0;
  let openIsList = false;
  let pendingBlank = false;
  let closedFenceBoundary = false;
  let inMath = false;
  let fence: FenceState = { inFence: false, char: "", len: 0 };

  const resetState = () => {
    lastContent = "";
    scanPos = 0;
    frozen = [];
    openStart = null;
    openBlockEnd = 0;
    openIsList = false;
    pendingBlank = false;
    closedFenceBoundary = false;
    inMath = false;
    fence = { inFence: false, char: "", len: 0 };
  };

  const closeOpen = (end: number) => {
    if (openStart !== null && end > openStart) {
      const raw = lastSlice.slice(openStart, end);
      if (raw.trim()) frozen.push({ raw, startOffset: openStart });
    }
    openStart = null;
    openIsList = false;
    pendingBlank = false;
  };

  // scratch slice of content for line slicing — set before processing lines
  let lastSlice = "";

  const processLine = (lineStart: number, lineEnd: number, line: string) => {
    const clean = line.endsWith("\r") ? line.slice(0, -1) : line;
    if (fence.inFence) {
      if (openStart === null) openStart = lineStart;
      openBlockEnd = lineEnd;
      const closeMatch = FENCE_CLOSE_RE.exec(clean);
      if (closeMatch && closeMatch[1]?.[0] === fence.char && (closeMatch[1]?.length ?? 0) >= fence.len) {
        fence.inFence = false;
        closedFenceBoundary = true;
      }
      return;
    }

    if (inMath) {
      if (openStart === null) openStart = lineStart;
      openBlockEnd = lineEnd;
      if (countDollars(clean) % 2 === 1) inMath = false;
      return;
    }

    const fenceMatch = FENCE_OPEN_RE.exec(clean);
    if (fenceMatch) {
      // fenced code interrupts a paragraph directly (CommonMark)
      if (openStart !== null) closeOpen(openBlockEnd);
      openStart = lineStart;
      openIsList = false;
      pendingBlank = false;
      closedFenceBoundary = false;
      const marker = fenceMatch[1] as string;
      fence = { inFence: true, char: marker[0] as string, len: marker.length };
      openBlockEnd = lineEnd;
      return;
    }

    if (clean.trim() === "") {
      if (openStart === null) return;
      if (openIsList) {
        // defer loose-list boundary decision until next non-blank line
        pendingBlank = true;
      } else {
        closeOpen(openBlockEnd);
      }
      return;
    }

    if (openStart === null) {
      openStart = lineStart;
      openIsList = LIST_ITEM_RE.test(clean);
      openBlockEnd = lineEnd;
      pendingBlank = false;
      closedFenceBoundary = false;
    } else {
      const continuesList = openIsList && (LIST_ITEM_RE.test(clean) || LIST_CONT_RE.test(clean));
      if (pendingBlank && !continuesList) {
        closeOpen(openBlockEnd);
        openStart = lineStart;
        openIsList = LIST_ITEM_RE.test(clean);
      } else if (closedFenceBoundary && !continuesList) {
        closeOpen(openBlockEnd);
        openStart = lineStart;
        openIsList = LIST_ITEM_RE.test(clean);
      }
      openBlockEnd = lineEnd;
      pendingBlank = false;
      closedFenceBoundary = false;
    }

    if (countDollars(clean) % 2 === 1) inMath = !inMath;
  };

  const update = (content: string, settled: boolean): StreamBlock[] => {
    if (content === lastContent && content === lastResultContent) return lastResult;
    if (!content.startsWith(lastContent)) resetState();
    lastContent = content;

    // scan only newly completed lines since scanPos
    const lastNl = content.lastIndexOf("\n");
    if (lastNl >= scanPos) {
      lastSlice = content;
      let pos = scanPos;
      while (pos <= lastNl) {
        const nl = content.indexOf("\n", pos);
        if (nl < 0 || nl > lastNl) break;
        let lineEnd = nl;
        if (lineEnd > pos && content[lineEnd - 1] === "\r") lineEnd -= 1;
        processLine(pos, lineEnd, content.slice(pos, lineEnd));
        pos = nl + 1;
      }
      scanPos = lastNl + 1;
    }

    if (settled) {
      lastResult = splitBlocks(content);
      lastResultContent = content;
      return lastResult;
    }

    // Build open tail slice: from openStart (or first non-ws after scanPos)
    // to end of content, keeping `raw` verbatim.
    const out = frozen.slice();
    let tailStart = openStart;
    if (tailStart === null) {
      let i = scanPos;
      while (i < content.length) {
        const ch = content[i];
        if (ch && /\S/.test(ch)) break;
        i += 1;
      }
      tailStart = i < content.length ? i : null;
    }
    if (tailStart !== null && tailStart < content.length) {
      const raw = content.slice(tailStart);
      if (raw.trim()) {
        const lastFrozenEnd = out.length ? (out[out.length - 1] as StreamBlock).startOffset : -1;
        if (tailStart > lastFrozenEnd) out.push({ raw, startOffset: tailStart });
      }
    }

    lastResult = out;
    lastResultContent = content;
    return out;
  };

  return {
    update,
    reset() {
      resetState();
      lastResult = [];
      lastResultContent = "";
    },
  };
}

/** React binding: one append-only cache per mounted streaming surface. */
export function useIncrementalBlocks(content: string, settled: boolean): StreamBlock[] {
  const cacheRef = useRef<StreamBlockCache | null>(null);
  if (!cacheRef.current) cacheRef.current = createStreamBlockCache();
  const cache = cacheRef.current;
  return useMemo(() => cache.update(content, settled), [cache, content, settled]);
}
