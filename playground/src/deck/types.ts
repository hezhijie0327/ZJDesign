// The deck template's layout spec: 14 slides expressed as pure data. Geometry
// templates (slides.ts) + content presets (presets.ts) produce SlideSpec objects
// consumed by BOTH the React preview (SpecStage.tsx) and the PPTX exporter
// (lib/deckPptx.ts). Coordinates are design px on the 1920×1080 canvas; colors
// are DeckColor token keys; font sizes are px (exporter maps px -> pt at px / 2
// and px -> inches at px / 144 on a 13.333…×7.5 in canvas).

import type { DeckColor, DeckFont } from "./tokens.ts";

export type { DeckColor, DeckFont };

/** Font weights from the family normative ladder (DESIGN.md §9.1). */
export type DeckWeight = 400 | 500 | 600 | 700;

export type DeckArchetype =
  | "hero"
  | "agenda"
  | "section"
  | "image-text"
  | "split"
  | "gallery"
  | "data"
  | "chart"
  | "code"
  | "timeline"
  | "comparison"
  | "quote"
  | "closing"
  | "colophon";

export type DeckImageAsset = "paper-desk" | "amber-seal" | "ink-stone" | "fiber-grid";

export interface DeckRun {
  text: string;
  color?: DeckColor;
  bold?: boolean;
  weight?: DeckWeight;
  font?: DeckFont;
  size?: number;
  /** flat marker wash behind the run (kept simple so preview == PPTX highlight) */
  highlight?: DeckColor;
  /** explicit line break after this run — locks line breaks across screen & PPTX */
  break?: boolean;
}

export interface TextEl {
  t: "text";
  x: number;
  y: number;
  w: number;
  h: number;
  runs: DeckRun[];
  size?: number;
  font?: DeckFont;
  color?: DeckColor;
  weight?: DeckWeight;
  align?: "left" | "center" | "right";
  bold?: boolean;
  /** px line height — when omitted, SpecStage & PPTX both derive the same 4px-grid line height */
  lineHeight?: number;
  /** em tracking */
  charSpacing?: number;
  /** no soft wrapping (single-line labels); CSS white-space: pre and PPTX wrap: false */
  nowrap?: boolean;
  valign?: "top" | "middle";
  rotate?: number;
  /** decorative watermarks (huge numerals) hidden from the screen-reader tree on screen */
  ariaHidden?: boolean;
}

export interface ShapeStyle {
  fill?: DeckColor;
  /** 0–100 fill transparency */
  alpha?: number;
  line?: { color: DeckColor; width: number; dash?: boolean };
  /** px corner radius (rect only; maps to exact CSS borderRadius and pptx roundRect adj) */
  radius?: number;
  /** deg (rotates around shape center in both renderers) */
  rotate?: number;
  /** static card elevation: preview --shadow-card, PPTX soft outer shadow, cleared on paper print */
  shadow?: boolean;
  /** cotton note stock (paper fill + matte diffuse field + hairline + soft elevation) */
  note?: boolean;
  /** flat marker-strip wash (slightly rounded rotated strip, identical in preview & PPTX) */
  mark?: boolean;
  /** primary ink-stamp satin crest on gold fills (screen background-image only; solid in PPTX/print) */
  stamp?: boolean;
  /** static paper-optics diffuse layer on filled cards (screen background-image only) */
  optics?: boolean;
}

export interface RectEl extends ShapeStyle {
  t: "rect";
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface OvalEl extends ShapeStyle {
  t: "oval";
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface LineEl {
  t: "line";
  x: number;
  y: number;
  w: number;
  /** 0 = horizontal rule */
  h: number;
  color: DeckColor;
  /** stroke width in design px */
  width: number;
  dash?: boolean;
  rotate?: number;
}

export interface ChartEl {
  t: "chart";
  x: number;
  y: number;
  w: number;
  h: number;
  max: number;
  labels: string[];
  series: { name: string; color: DeckColor; values: number[] }[];
}

export interface TableCell {
  runs: DeckRun[];
  font?: DeckFont;
  color?: DeckColor;
  bold?: boolean;
  weight?: DeckWeight;
  size?: number;
  align?: "left" | "center" | "right";
  /** explicit cell fill so theme table styles can never add banding or header boxes */
  fill?: DeckColor;
  /** px bottom border; 0 = none */
  border?: number;
  /** explicit bottom border color key (default "line") */
  borderColor?: DeckColor;
}

export interface TableEl {
  t: "table";
  x: number;
  y: number;
  w: number;
  colWidths: number[];
  rowHeight: number;
  cells: TableCell[][];
  /** number of leading header rows (default 1) rendered as <th scope="col"> on screen */
  headerRows?: number;
  /** shared cell horizontal padding in design px (default 24); PPTX margin uses pt(px) */
  padX?: number;
  /** shared cell vertical padding in design px (default 16, keep >= 4 for points branch) */
  padY?: number;
}

export interface ImageEl {
  t: "image";
  x: number;
  y: number;
  w: number;
  h: number;
  asset: DeckImageAsset;
  alt: string;
  fit?: "cover" | "contain";
  radius?: number;
  line?: { color: DeckColor; width: number };
  shadow?: boolean;
}

export type DeckEl = TextEl | RectEl | OvalEl | LineEl | ChartEl | TableEl | ImageEl;

export interface SlideSpec {
  /** zh 版式名 (overview label + data-slide-kind) */
  kind: string;
  /** EN layout id in the footer and PPTX layout/master name */
  layout: string;
  /** editorial archetype for the Workbench inspector */
  archetype: DeckArchetype;
  surface: "paper" | "plate";
  notes: string;
  /** chrome: default = brandline + foot; cover = large brandline + foot; none = foot only */
  chrome: "default" | "cover" | "none";
  /** the slide title as a TextEl — exported into the layout title placeholder */
  title?: TextEl;
  /** ordered scene elements INCLUDING chrome; rendered in array order by both renderers */
  els: DeckEl[];
}
