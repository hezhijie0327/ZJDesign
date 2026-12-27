// Minimal canonical token index for Home summary counts and inventory tests.
// Single owner for token -> canonical route lookup from DEMO_COMPONENTS via FLAT_DEMOS
// (metadata only — never loads lazy demo modules, never filtered by navRole).

import { FLAT_DEMOS } from "./demos.ts";
import type { StringKey } from "./i18n/en.ts";

export interface ComponentIndexEntry {
  token: string;
  name: string;
  sub: string | null;
  route: string;
  titleKey: StringKey;
}

let cachedComponentIndex: ComponentIndexEntry[] | null = null;

/** All 389 canonical public component tokens mapped A–Z to their canonical demo route. */
export function getComponentIndex(): ComponentIndexEntry[] {
  if (cachedComponentIndex) return cachedComponentIndex;
  const seen = new Map<string, ComponentIndexEntry>();
  for (const item of FLAT_DEMOS) {
    for (const token of item.entry.components ?? []) {
      if (seen.has(token)) continue;
      const at = token.indexOf(":");
      seen.set(token, {
        token,
        name: at === -1 ? token : token.slice(at + 1),
        sub: at === -1 ? null : token.slice(0, at),
        route: item.route,
        titleKey: item.entry.titleKey,
      });
    }
  }
  cachedComponentIndex = [...seen.values()].sort(
    (a, b) => a.name.localeCompare(b.name, "en") || a.token.localeCompare(b.token),
  );
  return cachedComponentIndex;
}
