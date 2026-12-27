// Native PPTX exporter for the 14-layout brand template. Consumes the SAME
// createSlides() output as SpecStage (geometry templates + content preset +
// seed physics), so screen preview, print sheets and PPTX share element order,
// coordinates, fonts, line heights and color roles.
//
// Mapping: design px -> inches at 144 px/in (1920×1080 px -> 13.333…×7.5 in) and
// px -> pt at px/2. Every element (chrome included) is drawn natively ON ITS
// SLIDE in spec order — non-placeholder shapes placed on slide layouts by
// defineSlideMaster are dropped by Impress/PowerPoint slide renderers (proven in
// the 2026-12 audit where cards, buttons, rules and brandlines vanished).
// Export format is a real .pptx (14 slides, matching the 14 preview layouts),
// never a .potx with extra kit slides or empty ghost body placeholders.

import JSZip from "jszip";
import PptxGenJS from "pptxgenjs-plus";

import {
  CHART_TICK_SIZE,
  cellLineHeight,
  chartPlot,
  imagePlacement,
  shapeRotate,
  TYPE,
  tableMetrics,
  textLineHeight,
  textWeight,
} from "../deck/grid.ts";
import { DECK_IMAGES } from "../deck/plates.ts";
import type { DeckContentPreset } from "../deck/presets.ts";
import { createSlides } from "../deck/slides.ts";
import type { DeckColor, DeckTier } from "../deck/tokens.ts";
import { DECK_FONT_PPT, DECK_H, DECK_HEX_TIERS, DECK_PX_PER_IN, DECK_W, PPT_LATIN_TO_EA } from "../deck/tokens.ts";
import type {
  ChartEl,
  DeckEl,
  DeckRun,
  ImageEl,
  LineEl,
  ShapeStyle,
  SlideSpec,
  TableCell,
  TableEl,
  TextEl,
} from "../deck/types.ts";

const pt = (px: number) => px / 2;
const inch = (px: number) => px / DECK_PX_PER_IN;

/** Built-in OOXML "No Style, No Grid" table style GUID — prevents PowerPoint /
 *  Impress from applying the default Medium Style 2 header boxes and row bands. */
const NO_STYLE_NO_GRID = "{2D5ABB26-0587-4C30-8999-92F81FD0307C}";

/** Physical shadow ink from tokens.css shadow components (30 22 10 light, 0 0 0 dark/black). */
const SHADOW_HEX: Record<DeckTier, string> = { light: "1E160A", dark: "000000", black: "000000" };

export interface DeckExportOptions {
  /** Color tier baked into the PPTX (matches the inspected screen tier). Default "light". */
  tier?: DeckTier;
  /** Content preset. Default "brand". */
  content?: DeckContentPreset;
  /** Seed string for deterministic paper physics. Default "golden-matter". */
  seed?: string;
}

export interface DeckPptxBuild {
  data: Uint8Array;
  filename: string;
  tier: DeckTier;
  slides: SlideSpec[];
}

type HexFn = (c: DeckColor) => string;

function shadowOpt(tier: DeckTier) {
  return {
    type: "outer" as const,
    color: SHADOW_HEX[tier],
    blur: 8,
    offset: 2,
    angle: 90,
    opacity: tier === "light" ? 0.14 : 0.32,
  };
}

function shapeFillLine(s: ShapeStyle, hex: HexFn) {
  const fillKey = s.fill ?? (s.note ? "paper" : s.mark ? "highlight" : undefined);
  return {
    fill: fillKey
      ? { color: hex(fillKey), ...(s.alpha !== undefined ? { transparency: s.alpha } : {}) }
      : { type: "none" as const },
    line: s.line
      ? {
          color: hex(s.line.color),
          width: pt(s.line.width),
          dashType: s.line.dash ? ("dash" as const) : ("solid" as const),
        }
      : s.note
        ? { color: hex("line"), width: pt(1) }
        : { type: "none" as const },
  };
}

function drawLine(pptx: PptxGenJS, slide: ReturnType<PptxGenJS["addSlide"]>, el: LineEl, hex: HexFn): void {
  slide.addShape(pptx.ShapeType.line, {
    x: inch(el.x),
    y: inch(el.y),
    w: inch(el.w),
    h: inch(el.h),
    line: { color: hex(el.color), width: pt(el.width), dashType: el.dash ? "dash" : "solid" },
    rotate: el.rotate,
  });
}

function drawText(slide: ReturnType<PptxGenJS["addSlide"]>, e: TextEl, hex: HexFn, objectName?: string): void {
  const baseSize = e.size ?? TYPE.body;
  const baseFont = e.font ?? "sans";
  const baseWeight = textWeight(e);
  const runs = e.runs.map((r: DeckRun) => {
    const rWeight = r.weight ?? (r.bold !== undefined ? (r.bold ? 700 : 400) : baseWeight);
    return {
      text: r.text,
      options: {
        breakLine: Boolean(r.break),
        color: hex(r.color ?? e.color ?? "ink"),
        bold: rWeight >= 600,
        fontFace: DECK_FONT_PPT[r.font ?? baseFont],
        fontSize: pt(r.size ?? baseSize),
        highlight: r.highlight ? hex(r.highlight) : undefined,
      },
    };
  });
  slide.addText(runs, {
    ...(objectName ? { objectName } : {}),
    x: inch(e.x),
    y: inch(e.y),
    w: inch(e.w),
    h: inch(e.h),
    margin: 0,
    align: e.align ?? "left",
    valign: e.valign === "middle" ? "middle" : "top",
    fontFace: DECK_FONT_PPT[baseFont],
    fontSize: pt(baseSize),
    color: hex(e.color ?? "ink"),
    bold: baseWeight >= 600,
    lineSpacing: pt(textLineHeight(e)),
    paraSpaceBefore: 0,
    paraSpaceAfter: 0,
    charSpacing: e.charSpacing !== undefined ? e.charSpacing * pt(baseSize) : undefined,
    rotate: e.rotate,
    wrap: !e.nowrap,
    fit: "none",
  });
}

function drawChart(pptx: PptxGenJS, slide: ReturnType<PptxGenJS["addSlide"]>, el: ChartEl, hex: HexFn): void {
  const { plotX, plotY, plotW, plotH } = chartPlot(el);
  const groundHex = hex("bg");
  slide.addChart(
    pptx.ChartType.bar,
    el.series.map((s) => ({
      name: s.name,
      // pptxgenjs-plus expects labels as levels: string[][] (single level = one axis)
      labels: [el.labels],
      values: [...s.values],
    })),
    {
      x: inch(el.x),
      y: inch(el.y),
      w: inch(el.w),
      h: inch(el.h),
      // Manual plot box in chart-frame fractions matches SpecStage SVG plot box
      layout: { x: plotX / el.w, y: plotY / el.h, w: plotW / el.w, h: plotH / el.h },
      barDir: "col",
      barGrouping: "clustered",
      barGapWidthPct: 60,
      chartColors: el.series.map((s) => hex(s.color)),
      showLegend: false,
      showTitle: false,
      showValue: false,
      valAxisMaxVal: el.max,
      valAxisMinVal: 0,
      valAxisMajorUnit: el.max / 4,
      valGridLine: { color: hex("line"), size: 0.5 },
      catGridLine: { style: "none" },
      catAxisLabelColor: hex("ink-3"),
      valAxisLabelColor: hex("ink-3"),
      catAxisLabelFontFace: DECK_FONT_PPT.mono,
      valAxisLabelFontFace: DECK_FONT_PPT.mono,
      catAxisLabelFontSize: pt(CHART_TICK_SIZE),
      valAxisLabelFontSize: pt(CHART_TICK_SIZE),
      catAxisLineColor: hex("line"),
      valAxisLineShow: false,
      chartArea: { fill: { color: groundHex }, border: { type: "none" } },
      plotArea: { fill: { color: groundHex }, border: { type: "none" } },
    },
  );
}

function tableCellBorder(cell: TableCell, hex: HexFn) {
  const w = cell.border ?? 1;
  if (w <= 0) return { type: "none" as const };
  return { type: "solid" as const, color: hex(cell.borderColor ?? "line"), width: pt(w) };
}

function drawTable(slide: ReturnType<PptxGenJS["addSlide"]>, el: TableEl, hex: HexFn): void {
  const { padX, padY } = tableMetrics(el);
  const size = (cell: TableCell) => cell.size ?? 24;
  slide.addTable(
    el.cells.map((row) =>
      row.map((cell) => ({
        text: cell.runs.map((r) => ({
          text: r.text,
          options: {
            breakLine: Boolean(r.break),
            color: hex(r.color ?? cell.color ?? "ink-2"),
            bold:
              (r.weight ?? (r.bold !== undefined ? (r.bold ? 700 : 400) : (cell.weight ?? (cell.bold ? 700 : 400)))) >=
              600,
            fontFace: DECK_FONT_PPT[r.font ?? cell.font ?? "sans"],
            fontSize: pt(r.size ?? size(cell)),
          },
        })),
        options: {
          fontFace: DECK_FONT_PPT[cell.font ?? "sans"],
          fontSize: pt(size(cell)),
          color: hex(cell.color ?? "ink-2"),
          bold: (cell.weight ?? (cell.bold ? 700 : 400)) >= 600,
          align: cell.align ?? "left",
          valign: "middle" as const,
          lineSpacing: pt(cellLineHeight(cell)),
          paraSpaceBefore: 0,
          paraSpaceAfter: 0,
          fill: { color: hex(cell.fill ?? "bg") },
          // Table margins use TRBL in points when margin[0] >= 1 (source heuristic
          // in pptxgenjs-plus) — pt(padY) is >= 8 for our >= 4px pads, deterministic.
          margin: [pt(padY), pt(padX), pt(padY), pt(padX)],
          border: [
            { type: "none" as const },
            { type: "none" as const },
            tableCellBorder(cell, hex),
            { type: "none" as const },
          ],
        },
      })),
    ),
    {
      x: inch(el.x),
      y: inch(el.y),
      w: inch(el.w),
      colW: el.colWidths.map(inch),
      rowH: el.cells.map(() => inch(el.rowHeight)),
      margin: [pt(padY), pt(padX), pt(padY), pt(padX)],
      firstRow: false,
      bandRow: false,
      tableStyleId: NO_STYLE_NO_GRID,
    },
  );
}

function drawImage(
  pptx: PptxGenJS,
  slide: ReturnType<PptxGenJS["addSlide"]>,
  el: ImageEl,
  hex: HexFn,
  tier: DeckTier,
): void {
  const p = imagePlacement(el);
  const round = (n: number) => Math.round(n * 1000) / 1000;
  // Matte backing / elevation / outer frame rect so contain letterboxes and
  // rounded cover corners match the preview's framed image box.
  slide.addShape(pptx.ShapeType.roundRect, {
    x: inch(el.x),
    y: inch(el.y),
    w: inch(el.w),
    h: inch(el.h),
    rectRadius: inch(el.radius ?? 4),
    fill: { color: hex("surface-2") },
    line: { type: "none" },
    shadow: el.shadow ? shadowOpt(tier) : undefined,
  });
  slide.addImage({
    data: DECK_IMAGES[el.asset].src,
    x: inch(p.x),
    y: inch(p.y),
    w: inch(p.w),
    h: inch(p.h),
    altText: el.alt,
    crop: p.crop ? { l: round(p.crop.l), r: round(p.crop.r), t: round(p.crop.t), b: round(p.crop.b) } : undefined,
    rectRadius: inch(el.radius ?? 4),
    line: { type: "none" },
  });
  if (el.line) {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: inch(el.x),
      y: inch(el.y),
      w: inch(el.w),
      h: inch(el.h),
      rectRadius: inch(el.radius ?? 4),
      fill: { type: "none" },
      line: { color: hex(el.line.color), width: pt(el.line.width) },
    });
  }
}

function drawEl(
  pptx: PptxGenJS,
  slide: ReturnType<PptxGenJS["addSlide"]>,
  el: DeckEl,
  hex: HexFn,
  tier: DeckTier,
): void {
  if (el.t === "text") {
    drawText(slide, el, hex);
    return;
  }
  if (el.t === "line") {
    drawLine(pptx, slide, el, hex);
    return;
  }
  if (el.t === "chart") {
    drawChart(pptx, slide, el, hex);
    return;
  }
  if (el.t === "table") {
    drawTable(slide, el, hex);
    return;
  }
  if (el.t === "image") {
    drawImage(pptx, slide, el, hex, tier);
    return;
  }
  const s: ShapeStyle & { x: number; y: number; w: number; h: number } = el;
  const { fill, line } = shapeFillLine(s, hex);
  const rectRadius = el.t === "oval" ? undefined : (s.radius ?? (s.note ? 10 : s.mark ? 3 : undefined));
  const useRound = el.t !== "oval" && rectRadius !== undefined;
  slide.addShape(el.t === "oval" ? pptx.ShapeType.ellipse : useRound ? pptx.ShapeType.roundRect : pptx.ShapeType.rect, {
    x: inch(s.x),
    y: inch(s.y),
    w: inch(s.w),
    h: inch(s.h),
    fill,
    line,
    ...(rectRadius !== undefined ? { rectRadius: inch(rectRadius) } : {}),
    rotate: shapeRotate(s),
    shadow: s.shadow && !s.mark ? shadowOpt(tier) : undefined,
  });
}

// ── OOXML post-processing ─────────────────────────────────────────────────

// Guard against multiple <a:pPr> inside one <a:p> (schema: pPr? (r|br|fld)* endParaRPr?).
export function dedupePPr(xml: string): string {
  return xml.replace(/<a:p>([\s\S]*?)<\/a:p>/g, (_m, inner: string) => {
    let seen = false;
    const cleaned = inner.replace(/<a:pPr\b(?:[^>]*)?(?:\/>|>[\s\S]*?<\/a:pPr>)/g, (p) => {
      if (seen) return "";
      seen = true;
      return p;
    });
    return `<a:p>${cleaned}</a:p>`;
  });
}

/** Convert breakLine-induced sibling <a:p> blocks back into ONE <a:p> with
 *  native <a:br/> soft line breaks, matching SpecStage's CSS <br> exactly.
 *  PowerPoint and LibreOffice give separate <a:p> paragraphs default theme
 *  spcBef/spcAft spacing (and truthy-only paraSpace* options in pptxgenjs cannot
 *  pass 0), which pushed second title lines down onto marker strips. Joining
 *  runs with <a:br/> keeps every <a:r> editable and gives exact line-height pitch.
 *  Schema for a:p: pPr? (r|br|fld)* endParaRPr? — order preserved. */
export function normalizeSoftBreaks(xml: string): string {
  const stripPara = (inner: string): { runs: string; end: string } => {
    const withoutPPr = inner.replace(/^\s*<a:pPr\b[^>]*\/>/, "").replace(/^\s*<a:pPr\b[^>]*>[\s\S]*?<\/a:pPr>/, "");
    const endMatch = withoutPPr.match(/<a:endParaRPr\b[^>]*\/>$|<a:endParaRPr\b[^>]*>[\s\S]*?<\/a:endParaRPr>$/);
    const end = endMatch ? endMatch[0] : "";
    const runs = endMatch ? withoutPPr.slice(0, endMatch.index) : withoutPPr;
    return { runs, end };
  };

  const joinBody = (body: string): string => {
    const paras = [...body.matchAll(/<a:p>([\s\S]*?)<\/a:p>/g)].map((m) => m[1] ?? "");
    if (paras.length <= 1) return body;
    const firstIdx = body.indexOf("<a:p>");
    const lastEndIdx = body.lastIndexOf("</a:p>") + "</a:p>".length;
    const prefix = body.slice(0, firstIdx);
    const suffix = body.slice(lastEndIdx);
    const parts = paras.map(stripPara);
    const pPrMatch = paras[0]?.match(/<a:pPr\b[^>]*\/>|<a:pPr\b[^>]*>[\s\S]*?<\/a:pPr>/);
    let pPr = pPrMatch ? pPrMatch[0] : "";
    // Explicit zero before/after spacing on the single paragraph, placed right
    // after lnSpc (CT_TextParagraphProperties sequence: lnSpc, spcBef, spcAft, ...).
    const spcXml = '<a:spcBef><a:spcPts val="0"/></a:spcBef><a:spcAft><a:spcPts val="0"/></a:spcAft>';
    if (!pPr.includes("<a:spcBef")) {
      if (/<a:pPr\b[^>]*\/>/.test(pPr)) {
        pPr = pPr.replace(/\/>$/, `>${spcXml}</a:pPr>`);
      } else if (pPr.includes("</a:lnSpc>")) {
        pPr = pPr.replace("</a:lnSpc>", `</a:lnSpc>${spcXml}`);
      } else if (pPr) {
        pPr = pPr.replace("</a:pPr>", `${spcXml}</a:pPr>`);
      } else {
        pPr = `<a:pPr>${spcXml}</a:pPr>`;
      }
    }
    const runs = parts.map((p) => p.runs).join("<a:br/>");
    const lastEnd = parts[parts.length - 1]?.end ?? "";
    return `${prefix}<a:p>${pPr}${runs}${lastEnd}</a:p>${suffix}`;
  };

  return xml.replace(
    /<(p:txBody|a:txBody)>([\s\S]*?)<\/\1>/g,
    (_m, tag: string, body: string) => `<${tag}>${joinBody(body)}</${tag}>`,
  );
}

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

const HAN_RE = /[㐀-䶿一-鿿豈-﫿]/;

/** Rewrite font triplets IN PLACE (preserving CT_TextCharacterProperties child
 *  order: latin -> ea -> cs) so Latin uses Georgia/Arial/Consolas while Han glyphs
 *  get a CJK-capable <a:ea> face — pptxgenjs otherwise copies Consolas into <a:ea>
 *  and Chinese mono comments render as tofu boxes. Also sets lang="zh-CN" on Han
 *  runs so font fallback on macOS/Windows picks CJK fonts instead of Latin ones. */
function fixRPrBlock(rPr: string, hasHan: boolean): string {
  const latinMatch = rPr.match(/<a:latin\b[^>]*\btypeface="([^"]+)"/);
  const latinFace = latinMatch?.[1] ?? "Arial";
  const eaFace = PPT_LATIN_TO_EA[latinFace] ?? "Microsoft YaHei";
  let out = rPr;
  if (/<a:latin\b[^>]*\/>/.test(out)) {
    out = out
      .replace(/<a:latin\b[^>]*\/>/, `<a:latin typeface="${latinFace}"/>`)
      .replace(/<a:ea\b[^>]*\/>/, `<a:ea typeface="${eaFace}"/>`)
      .replace(/<a:cs\b[^>]*\/>/, `<a:cs typeface="${latinFace}"/>`);
  }
  const openMatch = out.match(/^<a:rPr\b[^>]*>/);
  if (openMatch) {
    let openTag = openMatch[0].replace(/\s+lang="[^"]*"/, "").replace(/\s+altLang="[^"]*"/, "");
    openTag = openTag.replace(
      /^<a:rPr/,
      `<a:rPr lang="${hasHan ? "zh-CN" : "en-US"}"${hasHan ? ' altLang="en-US"' : ""}`,
    );
    out = openTag + out.slice(openMatch[0].length);
  }
  return out;
}

export function fixRunTypography(xml: string): string {
  let out = xml.replace(
    /<a:r>(<a:rPr\b[^>]*>[\s\S]*?<\/a:rPr>)<a:t>([\s\S]*?)<\/a:t><\/a:r>/g,
    (_whole, rPr: string, text: string) => {
      const fixed = fixRPrBlock(rPr, HAN_RE.test(decodeXmlEntities(text)));
      return `<a:r>${fixed}<a:t>${text}</a:t></a:r>`;
    },
  );
  out = out.replace(/<a:defRPr\b[^>]*>[\s\S]*?<\/a:defRPr>/g, (block) => fixRPrBlock(block, false));
  out = out.replace(/<a:endParaRPr\b[^>]*>[\s\S]*?<\/a:endParaRPr>/g, (block) => fixRPrBlock(block, false));
  return out;
}

/** Inject ZJ palette + font scheme into Office theme XML (pure string transform). */
export function injectTheme(xml: string, tier: DeckTier = "light"): string {
  const hex = (c: DeckColor) => DECK_HEX_TIERS[tier][c];
  const clrScheme =
    '<a:clrScheme name="ZJDesign">' +
    `<a:dk1><a:srgbClr val="${hex("ink")}"/></a:dk1>` +
    `<a:lt1><a:srgbClr val="${hex("bg")}"/></a:lt1>` +
    `<a:dk2><a:srgbClr val="${hex("ink-2")}"/></a:dk2>` +
    `<a:lt2><a:srgbClr val="${hex("surface-2")}"/></a:lt2>` +
    `<a:accent1><a:srgbClr val="${hex("gold")}"/></a:accent1>` +
    `<a:accent2><a:srgbClr val="${hex("accent")}"/></a:accent2>` +
    `<a:accent3><a:srgbClr val="${hex("slate")}"/></a:accent3>` +
    `<a:accent4><a:srgbClr val="${hex("ok")}"/></a:accent4>` +
    `<a:accent5><a:srgbClr val="${hex("rust")}"/></a:accent5>` +
    `<a:accent6><a:srgbClr val="${hex("plum")}"/></a:accent6>` +
    `<a:hlink><a:srgbClr val="${hex("accent")}"/></a:hlink>` +
    `<a:folHlink><a:srgbClr val="${hex("ink-3")}"/></a:folHlink>` +
    "</a:clrScheme>";
  const fontScheme =
    '<a:fontScheme name="ZJDesign">' +
    '<a:majorFont><a:latin typeface="Georgia"/><a:ea typeface="SimSun"/><a:cs typeface=""/></a:majorFont>' +
    '<a:minorFont><a:latin typeface="Arial"/><a:ea typeface="Microsoft YaHei"/><a:cs typeface=""/></a:minorFont>' +
    "</a:fontScheme>";
  return xml
    .replace(/<a:clrScheme[\s\S]*?<\/a:clrScheme>/, clrScheme)
    .replace(/<a:fontScheme[\s\S]*?<\/a:fontScheme>/, fontScheme);
}

/** Build the .pptx as bytes — no DOM required (browser, Node or Vitest).
 *  Produces exactly 14 slides matching the 14 preview layouts and 14 named
 *  slide layouts (each with ground color + matching title placeholder). */
export async function buildDeckPptx(options: DeckExportOptions = {}): Promise<DeckPptxBuild> {
  const tier: DeckTier = options.tier ?? "light";
  const hexMap = DECK_HEX_TIERS[tier];
  const hex: HexFn = (c) => hexMap[c];
  const slides = createSlides({ content: options.content, seed: options.seed });

  const pptx = new PptxGenJS();
  // Exact 16:9 canvas at 144 px/in so inch(px) is proportional on every axis.
  pptx.defineLayout({ name: "ZJ_GOLDEN_WIDE", width: DECK_W / DECK_PX_PER_IN, height: DECK_H / DECK_PX_PER_IN });
  pptx.layout = "ZJ_GOLDEN_WIDE";
  pptx.author = "ZJDesign";
  pptx.company = "ZJDesign";
  pptx.title = "ZJDesign Golden Matter 演示模板";
  pptx.subject = "Golden Matter · 14-layout brand presentation template";

  for (const spec of slides) {
    const ground = spec.surface === "plate" ? "plate" : "bg";
    // Layouts carry only the ground color and layout name. Titles are native
    // slide text boxes (named in the selection pane) so z-order is plain XML
    // document order and no layout placeholder prompts ever appear on slides.
    pptx.defineSlideMaster({
      title: spec.layout,
      background: { color: hex(ground) },
      objects: [],
    });
  }

  for (const spec of slides) {
    const s = pptx.addSlide({ masterName: spec.layout });
    // Explicit slide-level <p:bg> — Impress ignores layout-level custom <p:bg> on
    // pptxgenjs masters, which used to turn carbon plates white behind white text.
    s.background = { color: hex(spec.surface === "plate" ? "plate" : "bg") };
    for (const el of spec.els) {
      drawEl(pptx, s, el, hex, tier);
    }
    if (spec.title) {
      drawText(s, spec.title, hex, `Title (${spec.layout})`);
    }
    s.addNotes(spec.notes);
  }

  const buffer = (await pptx.write({ outputType: "arraybuffer" })) as ArrayBuffer;
  const zip = await JSZip.loadAsync(buffer);

  for (const file of Object.keys(zip.files)) {
    const entry = zip.files[file];
    if (!entry || entry.dir) continue;
    if (/^ppt\/theme\/theme\d+\.xml$/.test(file)) {
      zip.file(file, injectTheme(await entry.async("string"), tier));
      continue;
    }
    if (file === "ppt/tableStyles.xml") {
      const xml = await entry.async("string");
      zip.file(file, xml.replace(/\bdef="[^"]*"/, `def="${NO_STYLE_NO_GRID}"`));
      continue;
    }
    if (file === "ppt/slideMasters/slideMaster1.xml") {
      const xml = await entry.async("string");
      zip.file(file, fixRunTypography(xml).replace("<p:cSld>", '<p:cSld name="ZJDesign Golden Matter">'));
      continue;
    }
    if (
      /^ppt\/(slides|notesSlides|slideLayouts)\/[^/]+\.xml$/.test(file) ||
      /^ppt\/charts\/chart\d+\.xml$/.test(file)
    ) {
      const xml = await entry.async("string");
      zip.file(file, normalizeSoftBreaks(dedupePPr(fixRunTypography(xml))));
    }
    if (/^ppt\/charts\/chart\d+\.xml$/.test(file)) {
      const xml = await entry.async("string");
      const fixed = xml.replace(
        /<a:ln\b[^>]*>\s*<a:solidFill><a:srgbClr val="363636"\/>[\s\S]*?<\/a:ln>/g,
        "<a:ln><a:noFill/></a:ln>",
      );
      zip.file(file, normalizeSoftBreaks(fixRunTypography(fixed)));
    }
  }

  const data = await zip.generateAsync({ type: "uint8array", compression: "DEFLATE" });
  const filename = tier === "light" ? "ZJDesign-deck-template.pptx" : `ZJDesign-deck-template-${tier}.pptx`;
  return { data, filename, tier, slides };
}

/** Trigger a browser download of the native editable .pptx. Zero-arg call keeps
 *  its original signature and exports the default light-tier brand template. */
export async function downloadDeckPptx(options: DeckExportOptions = {}): Promise<void> {
  const built = await buildDeckPptx(options);
  const blob = new Blob([built.data as BlobPart], {
    type: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = built.filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Canvas width in design px — exported for parity checks. */
export const DECK_CANVAS_PX = DECK_W;
