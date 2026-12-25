/**
 * Open-structure tail view (DESIGN.md §6 rule 3 — anti-stutter):
 * nothing already received is hidden.
 *
 * Replaces legacy `holdBackTail` line-cutting on production streams:
 * - An OPEN code fence returns the preceding prose (`beforeMarkdown`) and the
 *   already-received code body immediately, so code streams visibly from the
 *   first character instead of appearing in one huge pop at close.
 * - An open `$$` block returns quiet raw source text until close (then KaTeX
 *   runs once on the closed block).
 * - An unclosed `[label](partial-url` on the last line keeps the preceding
 *   line AND `label` text visible, holding only the partial URL (renders the
 *   label text without half-parsed link punctuation).
 * Legacy `holdBackTail` stays exported from plugins.ts for compatibility.
 */

import { scanDoubleDollarMath } from "./mathScan.ts";

export type OpenTailView =
  | { kind: "markdown"; markdown: string }
  | { kind: "code"; beforeMarkdown: string; lang: string; info: string; code: string }
  | { kind: "math"; beforeMarkdown: string; source: string };

const FENCE_LINE_RE = /^ {0,3}(`{3,}|~{3,})(.*)$/gm;

function parseLang(infoRaw: string): string {
  let info = infoRaw.trim();
  const brace = /^\{([^}]*)\}$/.exec(info);
  if (brace?.[1]) info = brace[1];
  return (info.split(/\s+/)[0] ?? "").replace(/^\./, "").toLowerCase();
}

export function openTailView(raw: string, settled: boolean): OpenTailView {
  if (settled || !raw) {
    return { kind: "markdown", markdown: raw };
  }

  // 1. scan fence lines (``` or ~~~), tracking open/close by marker char & length
  FENCE_LINE_RE.lastIndex = 0;
  let openFence: { lineStart: number; marker: string; info: string } | null = null;
  let m: RegExpExecArray | null = FENCE_LINE_RE.exec(raw);
  while (m) {
    const marker = m[1] as string;
    const rest = m[2] ?? "";
    const lineStart = m.index;
    if (!openFence) {
      openFence = { lineStart, marker, info: rest };
    } else {
      const isClose =
        marker[0] === openFence.marker[0] && marker.length >= openFence.marker.length && rest.trim() === "";
      if (isClose) openFence = null;
    }
    m = FENCE_LINE_RE.exec(raw);
  }

  if (openFence) {
    const { lineStart, info } = openFence;
    const nlRel = raw.slice(lineStart).indexOf("\n");
    const bodyStart = nlRel >= 0 ? lineStart + nlRel + 1 : raw.length;
    let code = raw.slice(bodyStart);
    // drop a single trailing newline for stable line box height while streaming
    code = code.replace(/\n$/, "");
    const trimmedInfo = info.trim();
    return {
      kind: "code",
      beforeMarkdown: raw.slice(0, lineStart),
      lang: parseLang(trimmedInfo) || "text",
      info: trimmedInfo,
      code,
    };
  }

  // 2. unpaired $$ math block: show quiet source text until close (escaped
  //    \$$ and code-span / closed-fence `$$` tokens never toggle math state)
  const math = scanDoubleDollarMath(raw);
  if (math.inMath && math.lastOpenIndex >= 0) {
    return {
      kind: "math",
      beforeMarkdown: raw.slice(0, math.lastOpenIndex),
      source: raw.slice(math.lastOpenIndex),
    };
  }

  // 3. unclosed inline link on last line: keep label + prior text visible
  const lastBreak = raw.lastIndexOf("\n");
  const lastLine = raw.slice(lastBreak + 1);
  const linkMatch = /\[([^\]]*)\]\([^)\s]*$/.exec(lastLine);
  if (linkMatch) {
    const keepLine = lastLine.slice(0, linkMatch.index) + linkMatch[1];
    const cleaned = raw.slice(0, lastBreak + 1) + keepLine;
    return { kind: "markdown", markdown: cleaned };
  }

  return { kind: "markdown", markdown: raw };
}
