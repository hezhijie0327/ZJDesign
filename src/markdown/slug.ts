/** The heading anchor rule (github-slugger semantics — the same ids
 *  rehype-slug generates at build time, so the React-rendered headings and
 *  a build-pipeline TOC agree): lowercase, trimmed, spaces → hyphens,
 *  punctuation stripped, CJK and word characters kept. */

export function slugifyHeading(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}\s-]/gu, "")
    .replace(/\s+/g, "-");
}

export interface TocItem {
  /** The heading's anchor id (the slugifyHeading origin) */
  id: string;
  text: string;
  /** 2 = top level, 3 = one indent in */
  depth: 2 | 3;
}

/** Extract the h2/h3 outline from raw markdown (the reading pane's TOC
 *  source). Fenced blocks are skipped so `#` lines inside code do not
 *  leak in; ids run through slugifyHeading — the same rule the Markdown
 *  component stamps onto its rendered headings. `maxDepth` caps the
 *  levels collected (2 = h2 only — long outline-driven documents read
 *  better without the third level crowding the rail). */
export function extractToc(markdown: string, maxDepth: 2 | 3 = 3): TocItem[] {
  const items: TocItem[] = [];
  let inFence = false;
  for (const line of markdown.split("\n")) {
    if (/^(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) {
      continue;
    }
    const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
    if (match) {
      const level = (match[1]?.length ?? 2) as 2 | 3;
      if (level > maxDepth) {
        continue;
      }
      const text = (match[2] ?? "").replace(/`/g, "");
      items.push({ depth: level, id: slugifyHeading(text), text });
    }
  }
  return items;
}
