/** Product glyphs for the family brand frame (ICON-FAMILY.md golden
 *  geometry): every letter is redrawn inside the same optical box
 *  (10..92, centered on 51,51), stroke-width 14, round caps — one
 *  consistent visual weight across favicons and wordmarks. Paths are
 *  stroke paths (not fills) for the FamilyMark frame. */

export const GLYPHS = {
  /** ZJBlog — the single-stroke Z (the family reference glyph) */
  blog: "M17 17 H72 L17 72 H72",
  /** ZJKVM — the K: vertical spine + both diagonals meeting at the waist */
  kvm: "M20 16 V76 M20 50 L64 16 M20 50 L64 76",
  /** ZJSearch — the magnifier: circle lens + diagonal handle */
  search: "M51 16 A35 35 0 1 0 51.01 16 M64 60 L82 78",
  /** ZJStudio — the canvas: picture frame with a mountain cut (content inside) */
  studio: "M16 20 H76 V72 H16 Z M30 56 L44 42 L54 52 L64 40",
} as const;

export type FamilyProduct = keyof typeof GLYPHS;
