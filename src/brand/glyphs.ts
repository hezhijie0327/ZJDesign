/** Product glyphs for the family brand frame (ICON-FAMILY.md golden
 *  geometry): every letter is redrawn inside the same optical box
 *  (10..92, centered on 51,51), stroke-width 14, round caps — one
 *  consistent visual weight across favicons and wordmarks. Paths are
 *  stroke paths (not fills) for the FamilyMark frame. */

export const GLYPHS = {
  /** ZJBlog — the flagship lettermark Z (stroke 13, golden-ratio spec) */
  blog: "M 22 22 H 76 L 22 74 H 56",
  /** ZJKVM — container + play symbol (enclosed frame, stroke 10.5) */
  kvm: "M 78 55 V 27 A 11 11 0 0 0 67 16 H 26 A 11 11 0 0 0 15 27 V 63 A 11 11 0 0 0 26 74 H 60 M 32 37 L 45 45 L 32 53",
  /** ZJSearch — the magnifier lens + dot (ZJSearch original, unchanged) */
  search: "M51 16 A35 35 0 1 0 51.01 16 M64 60 L82 78",
  /** ZJStudio — the four-point sparkle (AI/creative) */
  studio: "M45 14 C47 34 57 44 77 46 C57 48 47 58 45 78 C43 58 33 48 13 46 C33 44 43 34 45 14 Z",
  /** ZJDesign — the bento panels (grid blocks, dot completes the grid) */
  design: "M18 18 H60 V82 H18 Z M70 18 H84 V62 H70 Z",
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
