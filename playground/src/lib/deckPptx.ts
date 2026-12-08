// The pptxgenjs exporter: consumes the SAME SlideSpec data as the React
// preview, so the downloaded .pptx can never drift from what the demo shows.
// Geometry: design px -> inches at 144 px/in; font sizes: px -> pt at 2 px/pt.

import JSZip from "jszip";
import PptxGenJS from "pptxgenjs";

import { SLIDES } from "../deck/slides.ts";
import { DECK_FONT_PPT, DECK_HEX, DECK_W } from "../deck/tokens.ts";
import type { DeckEl, DeckRun, ShapeStyle, TextEl } from "../deck/types.ts";

const IN = 144; // px per inch
const pt = (px: number) => px / 2;
const inch = (px: number) => px / IN;
const hex = (c: keyof typeof DECK_HEX) => DECK_HEX[c];

function shapeOpts(s: ShapeStyle) {
  return {
    fill: s.fill ? { color: hex(s.fill), transparency: s.alpha } : { type: "none" as const },
    line: s.line
      ? {
          color: hex(s.line.color),
          width: s.line.width / 2,
          dashType: s.line.dash ? ("dash" as const) : ("solid" as const),
        }
      : ({ type: "none" as const } as const),
    rectRadius: s.radius !== undefined ? inch(s.radius) : undefined,
    rotate: s.rotate,
    shadow: s.shadow
      ? { type: "outer" as const, color: "201D17", blur: 7, offset: 2, angle: 90, opacity: 0.13 }
      : undefined,
  };
}

function drawEl(pptx: PptxGenJS, slide: ReturnType<PptxGenJS["addSlide"]>, el: DeckEl, onPlate: boolean): void {
  if (el.t === "text") {
    const e = el as TextEl;
    // on the ink plate a highlight run renders as the flat soft wash — the
    // run text goes accent-contrast so it stays legible on the light strip
    const runs = e.runs.map((r: DeckRun) => ({
      text: r.text,
      options: {
        breakLine: r.break,
        color: hex(r.highlight && onPlate ? "contrast" : (r.color ?? e.color ?? "ink")),
        bold: r.bold ?? e.bold,
        fontFace: DECK_FONT_PPT[r.font ?? e.font ?? "sans"],
        fontSize: pt(r.size ?? e.size ?? 26),
        highlight: r.highlight ? hex(r.highlight) : undefined,
      },
    }));
    slide.addText(runs, {
      x: inch(e.x),
      y: inch(e.y),
      w: inch(e.w),
      h: inch(e.h),
      margin: 0,
      align: e.align ?? "left",
      valign: e.valign === "middle" ? "middle" : "top",
      fontFace: DECK_FONT_PPT[e.font ?? "sans"],
      fontSize: pt(e.size ?? 26),
      color: hex(e.color ?? "ink"),
      bold: e.bold,
      lineSpacing: e.lineHeight ? pt(e.lineHeight) : undefined,
      charSpacing: e.charSpacing ? e.charSpacing * pt(e.size ?? 26) : undefined,
      rotate: e.rotate,
      wrap: true,
    });
    return;
  }
  if (el.t === "line") {
    slide.addShape(pptx.ShapeType.line, {
      x: inch(el.x),
      y: inch(el.y),
      w: inch(el.w),
      h: inch(el.h),
      line: { color: hex(el.color), width: el.width / 2, dashType: el.dash ? "dash" : "solid" },
      rotate: el.rotate,
    });
    return;
  }
  if (el.t === "chart") {
    slide.addChart(
      pptx.ChartType.bar,
      el.series.map((s) => ({
        name: s.name,
        labels: el.labels,
        values: s.values,
      })),
      {
        x: inch(el.x),
        y: inch(el.y),
        w: inch(el.w),
        h: inch(el.h),
        barDir: "col",
        barGapWidthPct: 80,
        chartColors: el.series.map((s) => hex(s.color)),
        showLegend: false,
        showTitle: false,
        valAxisMaxVal: el.max,
        valAxisMinVal: 0,
        valGridLine: { color: DECK_HEX.line, size: 0.5 },
        catGridLine: { style: "none" },
        catAxisLabelColor: DECK_HEX["ink-3"],
        valAxisLabelColor: DECK_HEX["ink-3"],
        catAxisLabelFontFace: DECK_FONT_PPT.mono,
        valAxisLabelFontFace: DECK_FONT_PPT.mono,
        catAxisLabelFontSize: 12,
        valAxisLabelFontSize: 12,
        catAxisLineColor: DECK_HEX.line,
        valAxisLineShow: false,
      },
    );
    return;
  }
  if (el.t === "table") {
    slide.addTable(
      el.cells.map((row, ri) =>
        row.map((cell) => ({
          text: cell.runs.map((r) => ({
            text: r.text,
            options: { color: hex(r.color ?? cell.color ?? "ink-2"), bold: r.bold ?? cell.bold },
          })),
          options: {
            fontFace: DECK_FONT_PPT[cell.font ?? "sans"],
            fontSize: pt(cell.size ?? 22),
            valign: "top" as const,
            border: [
              { type: "none" as const },
              { type: "none" as const },
              { pt: (cell.border ?? 1) / 2, color: ri === 0 ? DECK_HEX["ink-3"] : DECK_HEX.line },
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
        rowH: inch(el.rowHeight),
        margin: [0.14, 0.18, 0.12, 0.18],
        fill: { color: DECK_HEX.bg },
      },
    );
    return;
  }
  // rect / oval — with the paper-language looks (torn note, marker strip)
  if (el.t === "rect" && el.note) {
    const tooth = 8;
    const teeth = Math.max(4, Math.round(el.w / 90));
    const tw = el.w / teeth;
    const paper = { color: hex(el.fill ?? "surface") };
    slide.addShape(pptx.ShapeType.roundRect, {
      x: inch(el.x),
      y: inch(el.y),
      w: inch(el.w),
      h: inch(el.h),
      rectRadius: inch(6),
      fill: { color: hex(el.fill ?? "surface") },
      line: { type: "none" },
      shadow: { type: "outer", color: "201D17", blur: 7, offset: 2, angle: 90, opacity: 0.13 },
    });
    // serrated top/bottom edges: small paper teeth biting outward
    for (let k = 0; k < teeth; k++) {
      slide.addShape(pptx.ShapeType.triangle, {
        x: inch(el.x + k * tw),
        y: inch(el.y - tooth + 2),
        w: inch(tw),
        h: inch(tooth),
        fill: paper,
        line: { type: "none" },
      });
      slide.addShape(pptx.ShapeType.triangle, {
        x: inch(el.x + k * tw),
        y: inch(el.y + el.h - 2),
        w: inch(tw),
        h: inch(tooth),
        fill: paper,
        line: { type: "none" },
        rotate: 180,
      });
    }
    return;
  }
  if (el.t === "rect" && el.mark) {
    // marker strip: tilted rounded wash laid under the text element
    slide.addShape(pptx.ShapeType.roundRect, {
      x: inch(el.x),
      y: inch(el.y),
      w: inch(el.w),
      h: inch(el.h),
      rectRadius: inch(el.h / 6),
      fill: { color: hex(el.fill ?? "soft"), transparency: el.alpha },
      line: { type: "none" },
      rotate: el.rotate ?? -0.5,
    });
    return;
  }
  const s = el as ShapeStyle & { t: string; x: number; y: number; w: number; h: number };
  const shape =
    el.t === "oval" ? pptx.ShapeType.ellipse : s.radius === undefined ? pptx.ShapeType.rect : pptx.ShapeType.roundRect;
  slide.addShape(shape, {
    x: inch(s.x),
    y: inch(s.y),
    w: inch(s.w),
    h: inch(s.h),
    ...shapeOpts(s),
  });
}

// pptxgenjs writes one <a:pPr> per run inside a paragraph, which violates the
// OOXML schema (pPr? (r|br|fld)* endParaRPr?) — LibreOffice shrugs, PowerPoint
// re-lays-out the paragraph. Keep the first pPr per <a:p>, drop the rest.
function dedupePPr(xml: string): string {
  return xml.replace(/<a:p>([\s\S]*?)<\/a:p>/g, (_m, inner: string) => {
    let seen = false;
    const cleaned = inner.replace(/<a:pPr(?:[^>]*)?(?:\/>|>[\s\S]*?<\/a:pPr>)/g, (p) => {
      if (seen) return "";
      seen = true;
      return p;
    });
    return `<a:p>${cleaned}</a:p>`;
  });
}

/** Build the .pptx from the spec and hand it to the browser as a download. */
export async function downloadDeckPptx(): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "ZJDesign";
  pptx.title = "ZJDesign 演示模板";
  pptx.defineSlideMaster({ title: "PAPER", background: { color: DECK_HEX.bg } });
  pptx.defineSlideMaster({ title: "PLATE", background: { color: DECK_HEX.plate } });

  for (const [i, slide] of SLIDES.entries()) {
    const s = pptx.addSlide({ masterName: slide.surface === "plate" ? "PLATE" : "PAPER" });
    for (const el of slide.els) drawEl(pptx, s, el, slide.surface === "plate");
    // chrome (brandline + foot) mirrors SpecStage's Chrome
    if (slide.chrome !== "none") {
      s.addText(
        [
          {
            text: "ZJDesign",
            options: { color: slide.surface === "plate" ? DECK_HEX["plate-ink"] : DECK_HEX["ink-3"] },
          },
          { text: ".", options: { color: slide.surface === "plate" ? DECK_HEX["plate-gold"] : DECK_HEX.gold } },
        ],
        {
          x: inch(132),
          y: inch(56),
          w: inch(400),
          h: inch(44),
          margin: 0,
          fontFace: DECK_FONT_PPT["latin-serif"],
          fontSize: pt(slide.chrome === "cover" ? 30 : 24),
          bold: true,
        },
      );
    }
    s.addText(`LAYOUT · ${slide.layout}`, {
      x: inch(132),
      y: inch(1008),
      w: inch(600),
      h: inch(30),
      margin: 0,
      fontFace: DECK_FONT_PPT.mono,
      fontSize: pt(17),
      color: DECK_HEX[slide.surface === "plate" ? "plate-faint" : "ink-3"],
      charSpacing: 1.2,
    });
    s.addText(`${String(i + 1).padStart(2, "0")} / ${String(SLIDES.length).padStart(2, "0")}`, {
      x: inch(1288),
      y: inch(1008),
      w: inch(500),
      h: inch(30),
      margin: 0,
      align: "right",
      fontFace: DECK_FONT_PPT.mono,
      fontSize: pt(17),
      color: DECK_HEX[slide.surface === "plate" ? "plate-muted" : "ink-2"],
    });
    s.addNotes(slide.notes);
  }

  const buffer = (await pptx.write({ outputType: "arraybuffer" })) as ArrayBuffer;
  const zip = await JSZip.loadAsync(buffer);
  for (const file of Object.keys(zip.files)) {
    if (!/^ppt\/(slides|notesSlides)\/[^/]+\.xml$/.test(file)) continue;
    const entry = zip.files[file];
    if (!entry) continue;
    zip.file(file, dedupePPr(await entry.async("string")));
  }
  const out = await zip.generateAsync({ type: "blob", compression: "DEFLATE" });
  const url = URL.createObjectURL(out);
  const a = document.createElement("a");
  a.href = url;
  a.download = "ZJDesign-deck-template.pptx";
  a.click();
  URL.revokeObjectURL(url);
}

// DECK_W is exported for parity checks (spec px canvas vs the pptx inch grid).
export const DECK_CANVAS_PX = DECK_W;
