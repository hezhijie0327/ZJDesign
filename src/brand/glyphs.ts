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
  /** ZJDesign — the D: spine + round bowl (candidate A) */
  design: "M22 14 V78 M22 14 H50 A32 32 0 0 1 50 78 H22",
} as const;

/** Design candidates for the pending glyph decisions (rendered side by
 *  side in playground/public/glyph-lab.html; pick one, promote it into
 *  GLYPHS, delete the rest). */
export const GLYPH_CANDIDATES = {
  kvm: {
    a: "M20 16 V76 M20 50 L64 16 M20 50 L64 76",
    b: "M22 16 V76 M64 16 L34 48 L64 78",
  },
  studio: {
    a: "M16 20 H76 V72 H16 Z M30 56 L44 42 L54 52 L64 40",
    b: "M16 16 H76 V76 H16 Z M26 60 L42 44 L52 54 L62 42 L62 60",
  },
  design: {
    a: "M22 14 V78 M22 14 H50 A32 32 0 0 1 50 78 H22",
    b: "M22 78 V14 C66 14 66 78 22 78",
  },
} as const;

export type FamilyProduct = keyof typeof GLYPHS;
