import type { ChatConversationCitation } from "../types.ts";

const FENCE_LINE_RE = /^ {0,3}(`{3,}|~{3,})([^\n]*)$/;
const FENCE_CLOSE_RE = /^ {0,3}(`{3,}|~{3,})[ \t]*$/;
const CITE_BRACKET_RE = /^\[(\d+(?:\s*,\s*\d+)*)\]/;

/** Find the index just past the closing backtick run of exact length `run`
 *  at or after `from`, or -1 when the inline code span never closes. */
function findBacktickSpanEnd(line: string, from: number, run: number): number {
  let j = from;
  while (j < line.length) {
    if (line.charCodeAt(j) === 96) {
      let end = j;
      while (end < line.length && line.charCodeAt(end) === 96) end++;
      if (end - j === run) return end;
      j = end;
    } else {
      j++;
    }
  }
  return -1;
}

function linkifyLine(line: string): string {
  let out = "";
  let i = 0;
  while (i < line.length) {
    const ch = line[i];
    if (ch === "\\") {
      // backslash escape: copy the backslash and the escaped char verbatim
      out += line.slice(i, i + 2);
      i += 2;
      continue;
    }
    if (ch === "`") {
      let runEnd = i;
      while (runEnd < line.length && line.charCodeAt(runEnd) === 96) runEnd++;
      const run = runEnd - i;
      const spanEnd = findBacktickSpanEnd(line, runEnd, run);
      if (spanEnd !== -1) {
        out += line.slice(i, spanEnd);
        i = spanEnd;
      } else {
        // unclosed code span: treat the rest of the line as code
        out += line.slice(i);
        i = line.length;
      }
      continue;
    }
    if (ch === "[" && line[i - 1] !== "!") {
      const match = CITE_BRACKET_RE.exec(line.slice(i));
      if (match) {
        const after = i + match[0].length;
        const nextChar = line[after];
        if (nextChar !== "(" && nextChar !== ":") {
          const rawNums = match[1] ?? "";
          const nums = Array.from(
            new Set(
              rawNums
                .split(",")
                .map((part) => part.trim())
                .filter(Boolean),
            ),
          );
          out += nums.map((num) => `[${num}](#cite-${num})`).join("");
          i = after;
          continue;
        }
      }
    }
    out += ch;
    i++;
  }
  return out;
}

/** Rewrite bare numeric citation markers (`[1]`, `[1, 2]`) in prose into
 *  markdown links (`[1](#cite-1)[2](#cite-2)`) so the host's markdown `a`
 *  component can render CitationChip nodes.
 *
 *  - Returns `markdown` untouched when `citations` is missing or empty (so
 *    ordinary bracketed numbers never turn into citations by accident).
 *  - Converts every listed number even when absent from `citations`: the
 *    chip renders unresolved numbers as inert phantom markers.
 *  - Skips fenced code blocks (backtick or tilde, matched by char and run
 *    length), inline code spans, backslash escapes, `![..]` image syntax,
 *    existing `[1](url)` links and `[1]:` reference definitions.
 *  Line endings are preserved verbatim (splits/joins on "\n"). */
export function linkifyCitations(markdown: string, citations?: readonly ChatConversationCitation[]): string {
  if (!citations || citations.length === 0 || !markdown) return markdown;
  const lines = markdown.split("\n");
  let fenceChar = "";
  let fenceLen = 0;
  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx] ?? "";
    if (fenceLen > 0) {
      const closeMatch = FENCE_CLOSE_RE.exec(line);
      const run = closeMatch?.[1] ?? "";
      if (run && run[0] === fenceChar && run.length >= fenceLen) {
        fenceChar = "";
        fenceLen = 0;
      }
      continue;
    }
    const openMatch = FENCE_LINE_RE.exec(line);
    const openRun = openMatch?.[1] ?? "";
    const openRest = openMatch?.[2] ?? "";
    // CommonMark backtick fences cannot carry backticks in their info string
    if (openRun && !(openRun[0] === "`" && openRest.includes("`"))) {
      fenceChar = openRun[0] ?? "";
      fenceLen = openRun.length;
      continue;
    }
    lines[idx] = linkifyLine(line);
  }
  return lines.join("\n");
}
