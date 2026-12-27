// Shared token-first color swatch presets for Workbench color fields.
// Values stay var(--token) references so active theme tiers apply.

import type { ColorSwatch } from "@hezhijie0327/zjdesign";

export function tokenSwatches(tokens: readonly string[]): ColorSwatch[] {
  return tokens.map((token) => ({ color: `var(${token})`, name: token }));
}

/** Neutral/semantic ink swatches shared by symbol foreground, eye and guard/text colors. */
export const INK_SWATCHES: readonly ColorSwatch[] = tokenSwatches([
  "--ink",
  "--accent",
  "--accent-hover",
  "--ok",
  "--danger",
  "--ink-2",
]);

/** Paper/surface ground swatches shared by symbol background and badge backing. */
export const BG_SWATCHES: readonly ColorSwatch[] = tokenSwatches([
  "--paper",
  "--surface",
  "--bg",
  "--accent-soft",
  "--surface-2",
]);
