// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The clarify transcript grammar: one numbered question/answer line per
    question, a trailing free-text note as a label-less pair.  Shared by
    the gate's transcript builder, the archive card and the timeline fold. */
export function parseClarifyPairs(text: string): Array<{ q: string; a: string }> {
  const pairs: Array<{ q: string; a: string }> = [];
  let note = "";
  for (const line of text.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) {
      continue;
    }
    const match = /^(?:\d+[.、]\s*)?(.+?)[：:]\s*(.+)$/.exec(trimmed);
    if (match?.[1] && match[2]) {
      pairs.push({ q: match[1].trim(), a: match[2].trim() });
    } else {
      note = (note ? `${note} ` : "") + trimmed;
    }
  }
  if (note) {
    pairs.push({ q: "", a: note });
  }
  return pairs;
}
