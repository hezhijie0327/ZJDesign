// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The AI answers' citation grammar, one home for every reader of it:
 *  `[n]` / `[n,m]` chips (and literal `[*]` = common knowledge, `[META-04]`
 *  framework rule badges). Text scanning/rewriting delegates to the ONE
 *  fence- and inline-code-safe scanner in `src/lib/citations.ts` (never
 *  re-implement a fence toggle or backtick split here).
 *
 *  DOCUMENT-LOCAL RENUMBERING: stored `[n]` are global registry numbers;
 *  `buildCitationMap` assigns local slots 1..N in first-citation order and
 *  `citeToLinks` writes `[${global}](#ref-${local})` so markdown `a` handlers
 *  translate anchor local → global via `citedOrder(map)[local - 1]`, while
 *  `sourceByNumber` resolves global `row.n` rows (positional fallback ONLY
 *  for legacy n-less arrays). */

import type { CitationMap } from "../lib/citations.ts";
import {
  buildCitationMap as libBuildCitationMap,
  citedSourceNumbers as libCitedSourceNumbers,
  citeToLinks as libCiteToLinks,
  renumberCitations as libRenumberCitations,
} from "../lib/citations.ts";

export type { CitationMap } from "../lib/citations.ts";
export { CITATION_RE, RULE_ID_RE } from "../lib/citations.ts";
export function citedSourceNumbers(answer: string): number[] {
  return libCitedSourceNumbers(answer);
}

/** Each distinct cited global `n` (filtered to `knownNs` when given) gets its
 *  first-citation local slot 1..N; phantoms take no slot and join no tail. */
export function buildCitationMap(texts: string[], knownNs?: ReadonlySet<number>): CitationMap {
  return libBuildCitationMap(texts, knownNs);
}

/** The cited globals in first-citation order (slot k = local [k]). */
export function citedOrder(map: CitationMap): number[] {
  return [...map.keys()];
}

/** Resolve a citation's source by its EXPLICIT global number `n` (`row.n === n`),
 *  never by array position when sources carry numbers. Legacy n-less
 *  `AiSourceMeta` arrays keep their 1-based positional contract (`rows[n - 1]`). */
export function sourceByNumber<C extends { n?: number }>(rows: readonly C[], n: number): C | undefined {
  if (!Number.isInteger(n) || n <= 0) {
    return undefined;
  }
  const explicit = rows.find((row) => row && row.n === n);
  if (explicit) {
    return explicit;
  }
  if (rows.some((row) => Boolean(row) && Number.isInteger(row.n))) {
    return undefined;
  }
  return rows[n - 1];
}

/** The cited rows in first-citation order, each carrying its local label
 *  (resolved by global `row.n` — the tail's data contract). */
export function citedSourceRows<C extends { n?: number }>(map: CitationMap, rows: C[]): Array<C & { local: number }> {
  const out: Array<C & { local: number }> = [];
  for (const [globalN, local] of map) {
    const row = sourceByNumber(rows, globalN);
    if (row) {
      out.push({ ...row, local });
    }
  }
  return out;
}

/** Rewrite `[n]` / `[n,m]` citations into adjacent single `#ref-<local>` links
 *  outside code fences, inline code, escapes and markdown links/refs. */
export function citeToLinks(text: string, map?: CitationMap): string {
  return libCiteToLinks(text, map);
}

/** Plain-text renumbering for markdown exports (optional `linkAnchor` links
 *  each local label to `#<linkAnchor>` — the tail heading's slug). */
export function renumberCitations(text: string, map: CitationMap, linkAnchor?: string): string {
  // Legacy formula is `[${local}](#${linkAnchor})` verbatim (`linkAnchor` may
  // already start with `#`). Prepending `#` before `lib`'s single-`#`-strip
  // reproduces that exact concatenation for both bare slugs and `#` slugs.
  return linkAnchor !== undefined
    ? libRenumberCitations(text, map, { linkAnchor: `#${linkAnchor}` })
    : libRenumberCitations(text, map);
}

/** Rewrite a PRINT CLONE's citation chips into their document-local labels and
 *  real `#ref-<local>` fragment anchors so PDF print preserves internal jumps.
 *  Matches `[data-cite-n]` chips as well as legacy `[n]` button/anchor labels. */
export function applyLocalCiteNumbers(root: HTMLElement, map: CitationMap): void {
  for (const chip of root.querySelectorAll<HTMLElement>("button, a")) {
    const text = (chip.textContent ?? "").trim();
    const match = /^(?:\[(\d+)\]|(\d+))$/.exec(text);
    const attrN = chip.getAttribute("data-cite-n");
    const globalRaw = attrN ?? (match ? (match[1] ?? match[2]) : undefined);
    if (!globalRaw) continue;
    const local = map.get(Number.parseInt(globalRaw, 10));
    if (!local) continue;
    const label = `[${local}]`;
    const href = `#ref-${local}`;
    if (chip.tagName === "BUTTON") {
      const link = root.ownerDocument.createElement("a");
      link.href = href;
      link.className = chip.className;
      link.textContent = label;
      chip.replaceWith(link);
      continue;
    }
    if (chip.hasAttribute("data-cite-n")) {
      chip.setAttribute("data-cite-n", String(local));
    }
    if (chip.hasAttribute("href")) {
      chip.setAttribute("href", href);
    }
    if (chip.hasAttribute("aria-label")) {
      const chipLabel = chip.getAttribute("aria-label") ?? "";
      chip.setAttribute("aria-label", chipLabel.replace(/\d+/, String(local)));
    }
    chip.textContent = label;
  }
}
