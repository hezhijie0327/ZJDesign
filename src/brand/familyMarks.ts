/** Canonical family brand-mark artwork — the structured primitive model behind
 *  BOTH `favicons/<product>.svg` (via `familyMarkSvg` + `scripts/generate-favicons.mjs`)
 *  and the React `FamilyMark` component. Geometry, per-shape stroke widths and
 *  fill-vs-stroke modes are the shipped favicon artwork, never a redrawn
 *  single-stroke approximation. */

export type FamilyMarkKey = "blog" | "search" | "kvm" | "studio" | "design";

export type FamilyMarkShape =
  | { readonly kind: "path"; readonly d: string; readonly strokeWidth: number }
  | { readonly kind: "fillPath"; readonly d: string; readonly strokeWidth: number }
  | {
      readonly kind: "circle";
      readonly cx: number;
      readonly cy: number;
      readonly r: number;
      readonly strokeWidth: number;
    }
  | {
      readonly kind: "line";
      readonly x1: number;
      readonly y1: number;
      readonly x2: number;
      readonly y2: number;
      readonly strokeWidth: number;
    }
  | {
      readonly kind: "rect";
      readonly x: number;
      readonly y: number;
      readonly width: number;
      readonly height: number;
      readonly rx: number;
    };

export interface FamilyMarkSpec {
  readonly name: string;
  readonly shapes: readonly FamilyMarkShape[];
}

/** Fixed brand-asset constants (independent of UI --accent-* retunes). */
export const FAMILY_MARK_COLORS = {
  from: "#F6C84C",
  to: "#E2A318",
  dot: "#E2A318",
} as const;

export const FAMILY_MARK_DOT = { cx: 81, cy: 81, r: 8 } as const;

export const FAMILY_MARK_KEYS: readonly FamilyMarkKey[] = ["blog", "search", "kvm", "studio", "design"];

export const FAMILY_MARKS: Record<FamilyMarkKey, FamilyMarkSpec> = {
  blog: {
    name: "ZJBlog",
    shapes: [{ kind: "path", d: "M 22 22 H 76 L 22 74 H 56", strokeWidth: 13 }],
  },
  search: {
    name: "ZJSearch",
    shapes: [
      { kind: "circle", cx: 42, cy: 42, r: 22, strokeWidth: 13 },
      { kind: "line", x1: 58, y1: 58, x2: 68, y2: 68, strokeWidth: 13 },
    ],
  },
  kvm: {
    name: "ZJKVM",
    shapes: [
      {
        kind: "path",
        d: "M 78 55 V 27 A 11 11 0 0 0 67 16 H 26 A 11 11 0 0 0 15 27 V 63 A 11 11 0 0 0 26 74 H 60",
        strokeWidth: 10.5,
      },
      { kind: "path", d: "M 32 37 L 45 45 L 32 53", strokeWidth: 10 },
    ],
  },
  studio: {
    name: "ZJStudio",
    shapes: [
      {
        kind: "fillPath",
        d: "M 45 14 C 48 34, 58 44, 76 45 C 58 48, 48 58, 45 76 C 42 58, 32 48, 14 45 C 32 44, 42 34, 45 14 Z",
        strokeWidth: 4,
      },
    ],
  },
  design: {
    name: "ZJDesign",
    shapes: [
      { kind: "rect", x: 18, y: 18, width: 42, height: 64, rx: 8 },
      { kind: "rect", x: 70, y: 18, width: 14, height: 44, rx: 7 },
    ],
  },
};
