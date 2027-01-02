/** Three-constant & LEGO scale metadata (pure data — SSR / Node safe).
 *  φ = structural harmony; √2 = fold-invariant functional grid (ISO A paper);
 *  √φ = half-φ transitional step (fills granularity between φ whole steps). */

export const SCALE_CONSTANTS = {
  phi: 1.61803398875,
  silver: Math.SQRT2,
  sqrtPhi: Math.sqrt((1 + Math.sqrt(5)) / 2),
} as const;

export interface TypeRoleSpec {
  readonly name: "caption" | "label" | "body" | "lead" | "subtitle" | "title" | "display";
  readonly token: string;
  readonly utility: string;
  /** Ladder token it rides (exact φ^(1/3) scale step or named ergonomic bridge) */
  readonly ladder: string;
  /** px at 16px root (approximate for fractional-rem φ rungs) */
  readonly sizePx: number;
  readonly lineHeightPx: number;
  readonly weight: number;
  /** Recommended font utility for typical use (pair with `utility` or override freely) */
  readonly fontUtility: "font-sans" | "font-serif";
  /** Ready-to-paste LEGO class string */
  readonly className: string;
  readonly roleEn: string;
}

export const TYPE_ROLES: readonly TypeRoleSpec[] = [
  {
    name: "caption",
    token: "--text-caption",
    utility: "text-caption",
    ladder: "--text-xs",
    sizePx: 12,
    lineHeightPx: 16,
    weight: 400,
    fontUtility: "font-sans",
    className: "text-caption",
    roleEn: "Captions, helper notes, metadata footnotes",
  },
  {
    name: "label",
    token: "--text-label",
    utility: "text-label",
    ladder: "--text-control",
    sizePx: 13,
    lineHeightPx: 20,
    weight: 500,
    fontUtility: "font-sans",
    className: "text-label",
    roleEn: "Control labels, chips, compact UI labels",
  },
  {
    name: "body",
    token: "--text-body",
    utility: "text-body",
    ladder: "--text-base",
    sizePx: 16,
    lineHeightPx: 24,
    weight: 400,
    fontUtility: "font-sans",
    className: "text-body",
    roleEn: "Body copy and prose anchor",
  },
  {
    name: "lead",
    token: "--text-lead",
    utility: "text-lead",
    ladder: "--text-lg",
    sizePx: 18.79,
    lineHeightPx: 28,
    weight: 400,
    fontUtility: "font-sans",
    className: "text-lead",
    roleEn: "Introductory lead paragraphs",
  },
  {
    name: "subtitle",
    token: "--text-subtitle",
    utility: "text-subtitle",
    ladder: "--text-lg",
    sizePx: 18.79,
    lineHeightPx: 24,
    weight: 600,
    fontUtility: "font-sans",
    className: "text-subtitle",
    roleEn: "Card titles and subsection headings",
  },
  {
    name: "title",
    token: "--text-title",
    utility: "text-title",
    ladder: "--text-2xl",
    sizePx: 25.89,
    lineHeightPx: 32,
    weight: 600,
    fontUtility: "font-serif",
    className: "font-serif text-title",
    roleEn: "Page and section titles",
  },
  {
    name: "display",
    token: "--text-display",
    utility: "text-display",
    ladder: "--text-4xl",
    sizePx: 35.72,
    lineHeightPx: 44,
    weight: 700,
    fontUtility: "font-serif",
    className: "font-serif text-display",
    roleEn: "Hero and display statements",
  },
] as const;

export interface ModulorSizeSpec {
  readonly name: "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
  readonly token: string;
  readonly utility: string;
  /** Computed px at 16px root (24px anchor × √φⁿ rounded to the 4px grid) */
  readonly px: number;
  readonly roleEn: string;
}

export const MODULOR_SIZES: readonly ModulorSizeSpec[] = [
  { name: "xs", token: "--size-mod-xs", utility: "size-mod-xs", px: 24, roleEn: "Micro icon action / chip close slot" },
  {
    name: "sm",
    token: "--size-mod-sm",
    utility: "size-mod-sm",
    px: 32,
    roleEn: "Compact toolbar button (4px-grid √φ step)",
  },
  {
    name: "md",
    token: "--size-mod-md",
    utility: "size-mod-md",
    px: 40,
    roleEn: "Standard control icon box / touch icon slot",
  },
  {
    name: "lg",
    token: "--size-mod-lg",
    utility: "size-mod-lg",
    px: 48,
    roleEn: "Generous touch target / form control icon slot",
  },
  { name: "xl", token: "--size-mod-xl", utility: "size-mod-xl", px: 64, roleEn: "Primary action / feature icon stage" },
  {
    name: "2xl",
    token: "--size-mod-2xl",
    utility: "size-mod-2xl",
    px: 80,
    roleEn: "Hero icon / empty-state medallion",
  },
] as const;

export interface FloatWidthSpec {
  readonly name: "xs" | "sm" | "md" | "lg" | "xl";
  readonly token: string;
  readonly utility: string;
  readonly rem: number;
  readonly px: number;
  readonly roleEn: string;
}

export const FLOAT_WIDTHS: readonly FloatWidthSpec[] = [
  {
    name: "xs",
    token: "--width-float-xs",
    utility: "float-w-xs",
    rem: 14,
    px: 224,
    roleEn: "Compact dropdown / slash menu",
  },
  {
    name: "sm",
    token: "--width-float-sm",
    utility: "float-w-sm",
    rem: 18,
    px: 288,
    roleEn: "Standard select / picker popover",
  },
  {
    name: "md",
    token: "--width-float-md",
    utility: "float-w-md",
    rem: 23,
    px: 368,
    roleEn: "Rich picker / settings popover",
  },
  {
    name: "lg",
    token: "--width-float-lg",
    utility: "float-w-lg",
    rem: 29,
    px: 464,
    roleEn: "Wide popover / small modal sheet",
  },
  {
    name: "xl",
    token: "--width-float-xl",
    utility: "float-w-xl",
    rem: 37,
    px: 592,
    roleEn: "Command palette / dialog width",
  },
] as const;
