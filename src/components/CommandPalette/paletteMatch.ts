// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { ReactNode } from "react";

export interface CommandPaletteItem {
  id: string;
  title: string;
  description?: string;
  tags?: string[];
  /** Right-aligned mono badge (e.g. "Blog" / "Project") */
  badge?: string;
  /** Leading icon rendered before the title */
  icon?: ReactNode;
}

/** Match location → relevance rank (title > tags > description); null = no match. */
export function matchRank(item: CommandPaletteItem, q: string): number | null {
  const needle = q.toLowerCase();
  if (item.title.toLowerCase().includes(needle)) {
    return 0;
  }
  if (item.tags?.some((tag) => tag.toLowerCase().includes(needle))) {
    return 1;
  }
  if (item.description?.toLowerCase().includes(needle)) {
    return 2;
  }
  return null;
}

/** Splits text by q (case-insensitive) into hit/miss segments for `<mark>` highlighting. */
export function highlightParts(text: string, q: string): { offset: number; text: string; hit: boolean }[] {
  const lower = text.toLowerCase();
  const needle = q.toLowerCase();
  const parts: { offset: number; text: string; hit: boolean }[] = [];
  let from = 0;
  while (needle && from <= text.length) {
    const at = lower.indexOf(needle, from);
    if (at === -1) {
      break;
    }
    if (at > from) {
      parts.push({ offset: from, text: text.slice(from, at), hit: false });
    }
    parts.push({ offset: at, text: text.slice(at, at + needle.length), hit: true });
    from = at + needle.length;
  }
  if (from < text.length) {
    parts.push({ offset: from, text: text.slice(from), hit: false });
  }
  return parts;
}

/** Excerpt around the hit in the description (48 chars before / 64 after). */
export function excerptAround(text: string, q: string): string {
  const at = text.toLowerCase().indexOf(q.toLowerCase());
  const start = Math.max(0, at - 48);
  const end = Math.min(text.length, at + q.length + 64);
  return `${start > 0 ? "…" : ""}${text.slice(start, end)}${end < text.length ? "…" : ""}`;
}

/** Hit context for the result's second line: prefers a description excerpt;
 *  when only tags match, lists the matching `#tags`. */
export function buildContext(item: CommandPaletteItem, q: string): string | null {
  if (!q) {
    return null;
  }
  if (item.description?.toLowerCase().includes(q.toLowerCase())) {
    return excerptAround(item.description, q);
  }
  const tags = item.tags?.filter((tag) => tag.toLowerCase().includes(q.toLowerCase())) ?? [];
  return tags.length > 0 ? tags.map((tag) => `#${tag}`).join("  ") : null;
}
