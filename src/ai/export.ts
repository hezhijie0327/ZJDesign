// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { buildCitationMap, citedSourceRows, renumberCitations } from "./citations.ts";

export interface ExportLabels {
  sources?: string;
}

/** One archived answer as markdown (the knowledge inspector's copy-as-
    Markdown): the
    same shape as a thread export's single run -- title, the answer, the
    numbered source tail.  The text builder is shared with the inspector's
    copy-as-Markdown action (the family contract's copy-as-markdown, same
    document either way).  The body and tail read the DOCUMENT-LOCAL
    citation numbers ([1..N] in first-citation order) -- the exported file
    is self-contained, not registry-littered. */
export function buildAnswerMarkdown(
  title: string,
  markdown: string,
  sources: Array<{ n: number; title: string; url: string }>,
  labels?: ExportLabels,
): string {
  const map = buildCitationMap([markdown], new Set(sources.map((source) => source.n)));
  const lines: string[] = [`# ${title}`, "", `_zjsearch · ${new Date().toLocaleString()}_`, ""];
  // the tail heading doubles as the body cites' anchor target: [1](#sources)
  // jumps to the source list in every renderer that slugs headings
  const sourcesLabel = labels?.sources || "Sources";
  const sourcesAnchor = sourcesLabel.trim().toLowerCase().replace(/\s+/g, "-");
  lines.push(renumberCitations(markdown, map, sourcesAnchor).trim(), "");
  if (map.size > 0) {
    lines.push(`## ${sourcesLabel}`, "");
    for (const source of citedSourceRows(map, sources)) {
      lines.push(`- [${source.local}] [${source.title || source.url}](${source.url})`);
    }
  }
  return lines.join("\n");
}
