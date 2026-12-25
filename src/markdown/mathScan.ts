/**
 * Double-dollar (`$$`) math delimiter scanner (singleDollarTextMath: false —
 * single `$` never opens or closes math).
 *
 * Skips:
 * - backslash escapes (`\` consumes itself and the next character, so `\$$`
 *   never toggles math state);
 * - inline code spans delimited by a backtick run of length L closed by a run
 *   of the EXACT same length L (so `` `$$` `` and `` `` `$$` `` `` stay literal).
 *   Unclosed backtick run policy: treat the remainder of the CURRENT line as
 *   code and resume scanning at the next line break (or EOF) — bounded O(line)
 *   for incremental callers and never swallows math on later lines;
 * - fenced code blocks (` ``` ` or `~~~`) when encountered OUTSIDE math: from
 *   an opening fence line (only when `!inMath`) through its matching closing
 *   fence line (same marker character, length >= opener, whitespace-only tail),
 *   or through EOF when the fence never closes.
 *
 * Complexity: O(input.length), single left-to-right cursor, zero allocations
 * on the hot path besides the fixed result object.
 */

export interface DoubleDollarScanResult {
  /** Whether math is still open at the end of the scanned input. */
  inMath: boolean;
  /** Index in `input` of the last unmatched opening `$$` when `inMath` is true
   *  and its opener lies inside `input`; `-1` when closed or when the opener
   *  precedes `input` (e.g. `initialInMath === true` with no closer inside). */
  lastOpenIndex: number;
}

const FENCE_LINE_RE = /^ {0,3}(`{3,}|~{3,})(.*)$/;

/** End index (exclusive of `\n`) of the line starting at `start`. */
function lineEndOf(input: string, start: number): number {
  const nl = input.indexOf("\n", start);
  return nl < 0 ? input.length : nl;
}

/** If an opening code fence starts at line start `start`, return the cursor
 *  position right AFTER the closing fence line (or `input.length` when the
 *  fence never closes); otherwise return `null`. */
function skipFenceBlock(input: string, start: number): number | null {
  const lineEnd = lineEndOf(input, start);
  const line = input.slice(start, lineEnd).replace(/\r$/, "");
  const match = FENCE_LINE_RE.exec(line);
  if (!match) return null;
  const marker = match[1] as string;
  const char = marker[0] as string;
  const len = marker.length;
  // CommonMark: a backtick fence's info string cannot itself contain a backtick
  if (char === "`" && (match[2] ?? "").includes("`")) return null;

  let pos = lineEnd < input.length ? lineEnd + 1 : input.length;
  while (pos < input.length) {
    const end = lineEndOf(input, pos);
    const body = input.slice(pos, end).replace(/\r$/, "");
    const close = FENCE_LINE_RE.exec(body);
    if (close && (close[2] ?? "").trim() === "") {
      const closeMarker = close[1] as string;
      if (closeMarker[0] === char && closeMarker.length >= len) {
        return end < input.length ? end + 1 : input.length;
      }
    }
    pos = end < input.length ? end + 1 : input.length;
  }
  return input.length;
}

export function scanDoubleDollarMath(input: string, initialInMath = false): DoubleDollarScanResult {
  let inMath = initialInMath;
  let lastOpenIndex = -1;
  const n = input.length;
  let i = 0;

  while (i < n) {
    if (!inMath && (i === 0 || input[i - 1] === "\n")) {
      const afterFence = skipFenceBlock(input, i);
      if (afterFence !== null) {
        i = afterFence;
        continue;
      }
    }

    const ch = input[i];
    if (ch === "\\") {
      i += 2;
      continue;
    }

    if (ch === "`") {
      let j = i;
      while (j < n && input[j] === "`") j += 1;
      const runLength = j - i;
      let search = j;
      let closeEnd = -1;
      while (search < n) {
        const tick = input.indexOf("`", search);
        if (tick < 0) break;
        let end = tick;
        while (end < n && input[end] === "`") end += 1;
        if (end - tick === runLength) {
          closeEnd = end;
          break;
        }
        search = end;
      }
      if (closeEnd >= 0) {
        i = closeEnd;
      } else {
        const nl = input.indexOf("\n", j);
        i = nl < 0 ? n : nl + 1;
      }
      continue;
    }

    if (ch === "$" && input[i + 1] === "$") {
      if (inMath) {
        inMath = false;
        lastOpenIndex = -1;
      } else {
        inMath = true;
        lastOpenIndex = i;
      }
      i += 2;
      continue;
    }

    i += 1;
  }

  return { inMath, lastOpenIndex };
}
