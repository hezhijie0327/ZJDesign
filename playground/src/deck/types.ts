// The deck template's layout spec: the 14 slides as pure data. This file is
// the SINGLE edit point for slide copy and positions — the React preview
// (SpecStage) and the pptxgenjs exporter (lib/deckPptx.ts) both consume it.
// Coordinates are design px on the 1920×1080 canvas; colors are DeckColor
// token keys; font sizes are px (the exporter halves them to pt).

import type { DeckColor, DeckFont } from "./tokens.ts";

export type { DeckColor, DeckFont };

export interface DeckRun {
  text: string;
  /** per-run overrides */
  color?: DeckColor;
  bold?: boolean;
  font?: DeckFont;
  size?: number;
  /** marker-strip highlight behind the run (the family's only text emphasis) */
  highlight?: DeckColor;
  /** line break after this run (multi-line text blocks) */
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
  align?: "left" | "center" | "right";
  bold?: boolean;
  /** px between lines */
  lineHeight?: number;
  /** em tracking */
  charSpacing?: number;
  valign?: "top" | "middle";
  rotate?: number;
}

export interface ShapeStyle {
  fill?: DeckColor;
  /** 0–100 fill transparency */
  alpha?: number;
  line?: { color: DeckColor; width: number; dash?: boolean };
  /** px corner radius (rect only) */
  radius?: number;
  /** deg */
  rotate?: number;
  /** the static card shadow (React: --shadow-card, pptx: soft outer) */
  shadow?: boolean;
  /** torn paper-note look (preview: paper-note--blank clip; pptx: serrated rect) */
  note?: boolean;
  /** marker-strip look (preview: torn clip; pptx: tilted rounded strip) */
  mark?: boolean;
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
  size?: number;
  /** px bottom border; 0 = none */
  border?: number;
}

export interface TableEl {
  t: "table";
  x: number;
  y: number;
  w: number;
  colWidths: number[];
  rowHeight: number;
  cells: TableCell[][];
}

export type DeckEl = TextEl | RectEl | OvalEl | LineEl | ChartEl | TableEl;

export interface SlideSpec {
  /** zh 版式名 (overview label + data-slide-kind) */
  kind: string;
  /** EN tag in the foot ("LAYOUT · <layout>") */
  layout: string;
  surface: "paper" | "plate";
  notes: string;
  /** chrome: default = brandline + foot; cover = large brandline + foot; none = foot only */
  chrome: "default" | "cover" | "none";
  /** the slide title as a TextEl — exported into the layout title placeholder */
  title?: TextEl;
  els: DeckEl[];
}
