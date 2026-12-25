// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** Multi-part canvas delta over the shared family deck host CSS: stacked
 *  adjacent PARTS join through a hairline divider (intra-part joins ride the
 *  family rule already in `ensureDeckHostCss`). The family host sheet itself
 *  is NEVER re-declared here — `DeckView` mounts it once via `ensureDeckHostCss`. */
export const DECK_PART_DELTA_CSS = `.deck-root[data-mode="stacked"] .deck-canvas .deck-part + .deck-part > section:first-child {
  border-top: 1px solid var(--line);
}
`;

export const DECK_PART_DELTA_STYLE_ID = "zjs-deck-part-delta-css";

/** Idempotently mount the `.deck-part` delta sheet once into `doc.head`. */
export function ensureDeckPartDeltaCss(doc?: Document): HTMLStyleElement | null {
  const target = doc ?? (typeof document !== "undefined" ? document : undefined);
  if (!target) return null;
  const existing = target.getElementById(DECK_PART_DELTA_STYLE_ID);
  if (existing instanceof HTMLStyleElement) return existing;
  const style = target.createElement("style");
  style.id = DECK_PART_DELTA_STYLE_ID;
  style.textContent = DECK_PART_DELTA_CSS;
  (target.head ?? target.documentElement).appendChild(style);
  return style;
}
