// Shared φ editorial grid, type ladder and element geometry for the 1920×1080
// brand deck. Both SpecStage (CSS/SVG layout px) and deckPptx (inches = px/144,
// pt = px/2) read these constants and helpers so screen, print and PPTX share
// the exact same boxes, paddings, line heights and plot geometry.

import { PHI, phiTypeStep } from "../../../src/lib/brandDeck.ts";
import { DECK_IMAGES } from "./plates.ts";
import { DECK_H, DECK_W } from "./tokens.ts";
import type { ChartEl, ImageEl, ShapeStyle, TableCell, TableEl } from "./types.ts";

export { PHI };

/** Outer margin on the 4px grid (33 × 4px). */
export const M = 132;
/** Content column width: 1920 - 2×132 = 1656. */
export const CW = DECK_W - 2 * M; // 1656
export const GUTTER = 48;

/** Golden horizontal division of the 1080px canvas: 1080 / φ ≈ 667.52 → 668. */
export const GOLD_Y = Math.round(DECK_H / PHI); // 668

/** Body band sits below the header block and above the footer rule. */
export const BODY_Y = 304;
export const FOOTER_RULE_Y = 996;
export const BODY_H = FOOTER_RULE_Y - 24 - BODY_Y; // 668px (golden band)

/** Header chrome positions. */
export const BRAND_Y = 52;
export const BRAND_H = 36;
export const EYEBROW_Y = 128;
export const TITLE_Y = 172;
export const FOOT_TEXT_Y = 1014;
export const FOOT_TEXT_H = 28;

/** φ track pair on CW with GUTTER: major 994 / minor 614 (994/1608 = 0.61816 ≈ 1/φ). */
export const PHI_NET = CW - GUTTER; // 1608
export const COL_MAJOR = Math.round(PHI_NET / PHI); // 994
export const COL_MINOR = PHI_NET - COL_MAJOR; // 614

export function phiColumns(inverse = false): { left: { x: number; w: number }; right: { x: number; w: number } } {
  const lw = inverse ? COL_MINOR : COL_MAJOR;
  const rw = inverse ? COL_MAJOR : COL_MINOR;
  return {
    left: { x: M, w: lw },
    right: { x: M + lw + GUTTER, w: rw },
  };
}

/** φ^(1/3) perceptual type ladder anchored at 28px body, snapped to the 4px grid. */
const phiStep = (step: number): number => phiTypeStep(28, step);

export const TYPE = {
  /** informational caption / meta floor (10pt in PPTX) */
  meta: 20,
  small: 24,
  body: phiStep(0), // 28
  lead: phiStep(1), // 32
  sub: phiStep(2), // 40
  title: phiStep(4), // 52
  quote: phiStep(5), // 64
  hero: phiStep(7), // 88
  numeral: phiStep(9), // 120
  display: phiStep(11), // 164
} as const;

/** Default line height in px on the 4px grid when a TextEl omits lineHeight. */
export function lineHeightFor(size: number, ratio = 1.32): number {
  return Math.round((size * ratio) / 4) * 4;
}

export function textLineHeight(e: { size?: number; lineHeight?: number }): number {
  return e.lineHeight ?? lineHeightFor(e.size ?? TYPE.body);
}

export function textWeight(e: { weight?: number; bold?: boolean }): 400 | 500 | 600 | 700 {
  if (e.weight === 400 || e.weight === 500 || e.weight === 600 || e.weight === 700) return e.weight;
  return e.bold ? 700 : 400;
}

/** Shared chart plot box (in design px inside the ChartEl box). */
export const CHART_PAD = { l: 64, r: 24, t: 24, b: 56 } as const;
export const CHART_TICK_SIZE = TYPE.meta; // 20px = 10pt
export const CHART_TICKS = [0, 0.25, 0.5, 0.75, 1] as const;

export function chartPlot(el: ChartEl) {
  const plotX = CHART_PAD.l;
  const plotY = CHART_PAD.t;
  const plotW = el.w - CHART_PAD.l - CHART_PAD.r;
  const plotH = el.h - CHART_PAD.t - CHART_PAD.b;
  return { plotX, plotY, plotW, plotH, baseY: plotY + plotH, groupW: plotW / Math.max(1, el.labels.length) };
}

export function tableMetrics(el: TableEl) {
  const padX = el.padX ?? 24;
  const padY = el.padY ?? 16;
  return { padX, padY, height: el.rowHeight * el.cells.length };
}

export function shapeRotate(s: ShapeStyle): number | undefined {
  if (s.rotate !== undefined) return s.rotate;
  return s.mark ? -0.5 : undefined;
}

export function cellLineHeight(cell: TableCell): number {
  return lineHeightFor(cell.size ?? 24, 1.34);
}

export interface ImagePlacement {
  x: number;
  y: number;
  w: number;
  h: number;
  /** cover center-crop percentages (0..100) for OOXML <a:srcRect> */
  crop?: { l: number; r: number; t: number; b: number };
}

/** Shared image placement math: CSS object-fit cover/contain (50% 50%) and PPTX
 *  <a:srcRect> cover crop / contained sub-box compute the exact same pixels. */
export function imagePlacement(el: ImageEl): ImagePlacement {
  const img = DECK_IMAGES[el.asset];
  if ((el.fit ?? "cover") === "contain") {
    const scale = Math.min(el.w / img.width, el.h / img.height);
    const w = img.width * scale;
    const h = img.height * scale;
    return { x: el.x + (el.w - w) / 2, y: el.y + (el.h - h) / 2, w, h };
  }
  const iw = img.width;
  const ih = img.height;
  const scale = Math.max(el.w / iw, el.h / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const cropX = Math.max(0, ((dw - el.w) / dw / 2) * 100);
  const cropY = Math.max(0, ((dh - el.h) / dh / 2) * 100);
  return { x: el.x, y: el.y, w: el.w, h: el.h, crop: { l: cropX, r: cropX, t: cropY, b: cropY } };
}
