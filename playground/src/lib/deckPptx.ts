// The pptxgenjs exporter: consumes the SAME SlideSpec data as the React
// preview, so the downloaded .pptx can never drift from what the demo shows.
// Geometry: design px -> inches at 144 px/in; font sizes: px -> pt at 2 px/pt.

import JSZip from "jszip";
import PptxGenJS from "pptxgenjs-plus";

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
      ? { type: "outer" as const, color: hex("ink"), blur: 7, offset: 2, angle: 90, opacity: 0.13 }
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
        // the fork expects labels as levels: string[][] (one level = single axis)
        labels: [el.labels],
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
      line: { color: DECK_HEX.line, width: 0.75 },
      shadow: { type: "outer", color: hex("ink"), blur: 9, offset: 3, angle: 90, opacity: 0.2 },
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
    // marker strip: tilted wash with torn nubs at both ends, laid under text
    const wash = { color: hex(el.fill ?? "soft"), transparency: el.alpha };
    slide.addShape(pptx.ShapeType.roundRect, {
      x: inch(el.x),
      y: inch(el.y),
      w: inch(el.w),
      h: inch(el.h),
      rectRadius: inch(el.h / 6),
      fill: wash,
      line: { type: "none" },
      rotate: el.rotate ?? -0.5,
    });
    slide.addShape(pptx.ShapeType.roundRect, {
      x: inch(el.x - el.h * 0.12),
      y: inch(el.y + el.h * 0.16),
      w: inch(el.h * 0.42),
      h: inch(el.h * 0.62),
      rectRadius: inch(el.h / 5),
      fill: wash,
      line: { type: "none" },
      rotate: (el.rotate ?? -0.5) + 2.5,
    });
    slide.addShape(pptx.ShapeType.roundRect, {
      x: inch(el.x + el.w - el.h * 0.3),
      y: inch(el.y + el.h * 0.2),
      w: inch(el.h * 0.42),
      h: inch(el.h * 0.6),
      rectRadius: inch(el.h / 5),
      fill: wash,
      line: { type: "none" },
      rotate: (el.rotate ?? -0.5) - 2.5,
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

// Decorative elements (shapes only — no text/chart/table) are promoted into
// the slide master so new slides added inside PowerPoint inherit the full
// chrome: rules, washes, torn notes, marker strips, rails, frames, teeth.
type MasterObject = NonNullable<PptxGenJS.SlideMasterProps["objects"]>[number];

function isDecor(el: DeckEl): boolean {
  // ovals cannot be represented in a pptxgenjs master — they stay on the slide
  return el.t === "rect" || el.t === "line";
}

function decorObject(el: DeckEl): MasterObject {
  const s = el as ShapeStyle & {
    t: string;
    x: number;
    y: number;
    w: number;
    h: number;
    note?: boolean;
    mark?: boolean;
  };
  if (el.t === "line") {
    return {
      line: {
        x: inch(el.x),
        y: inch(el.y),
        w: inch(el.w),
        h: inch(el.h),
        line: {
          color: hex(el.color),
          width: el.width / 2,
          dashType: el.dash ? "dash" : "solid",
        },
        rotate: el.rotate,
      },
    };
  }
  return {
    rect: {
      x: inch(s.x),
      y: inch(s.y),
      w: inch(s.w),
      h: inch(s.h),
      fill: s.fill ? { color: hex(s.fill), transparency: s.alpha } : { type: "none" },
      line: s.line
        ? { color: hex(s.line.color), width: s.line.width / 2, dashType: s.line.dash ? "dash" : "solid" }
        : { type: "none" },
      rectRadius: s.radius !== undefined ? inch(s.radius) : undefined,
      rotate: s.rotate,
      shadow: s.shadow ? { type: "outer", color: hex("ink"), blur: 7, offset: 2, angle: 90, opacity: 0.13 } : undefined,
    },
  };
}

function decorObjects(els: DeckEl[]): MasterObject[] {
  return els.filter(isDecor).map(decorObject);
}

// Title placeholder box per layout (design px) — undefined = no placeholder.
const TITLE_BOX: Record<string, { x: number; y: number; w: number; h: number } | undefined> = {
  COVER: { x: 132, y: 348, w: 1170, h: 260 },
  AGENDA: { x: 132, y: 180, w: 1036, h: 92 },
  CHAPTER: { x: 132, y: 420, w: 1000, h: 116 },
  CONTENT: { x: 132, y: 180, w: 1036, h: 92 },
  "TWO-COL": { x: 132, y: 180, w: 1036, h: 92 },
  CARDS: { x: 132, y: 180, w: 1036, h: 92 },
  STATS: { x: 132, y: 180, w: 1036, h: 92 },
  CHART: { x: 132, y: 180, w: 1036, h: 92 },
  CODE: { x: 132, y: 180, w: 1036, h: 92 },
  TIMELINE: { x: 132, y: 180, w: 1036, h: 92 },
  COMPARE: { x: 132, y: 180, w: 1036, h: 92 },
  QUOTE: { x: 132, y: 352, w: 1584, h: 130 },
  CTA: { x: 132, y: 352, w: 1584, h: 130 },
  END: undefined,
};

// Body placeholder box per layout (design px) — undefined = free-form page
// (cards grid / end keep no body box over their composed decor).
const BODY_BOX: Record<string, { x: number; y: number; w: number; h: number } | undefined> = {
  COVER: { x: 132, y: 648, w: 1090, h: 130 },
  AGENDA: { x: 132, y: 318, w: 1656, h: 660 },
  CHAPTER: { x: 132, y: 641, w: 820, h: 110 },
  CONTENT: { x: 132, y: 322, w: 700, h: 560 },
  "TWO-COL": { x: 132, y: 330, w: 850, h: 620 },
  STATS: { x: 132, y: 396, w: 1656, h: 380 },
  CHART: { x: 1320, y: 358, w: 466, h: 320 },
  CODE: { x: 132, y: 310, w: 1008, h: 518 },
  TIMELINE: { x: 132, y: 446, w: 1656, h: 370 },
  COMPARE: { x: 132, y: 330, w: 1656, h: 520 },
  QUOTE: { x: 132, y: 514, w: 1510, h: 84 },
  CTA: { x: 132, y: 518, w: 1330, h: 90 },
  CARDS: undefined,
  END: undefined,
};

/** ZJ palette + type ramp straight into the Office theme, so colors and
 *  fonts picked inside PowerPoint are on-brand by default. */
function injectTheme(xml: string): string {
  const clrScheme =
    '<a:clrScheme name="ZJDesign">' +
    `<a:dk1><a:srgbClr val="${DECK_HEX.ink}"/></a:dk1>` +
    `<a:lt1><a:srgbClr val="${DECK_HEX.bg}"/></a:lt1>` +
    `<a:dk2><a:srgbClr val="${DECK_HEX.ink}"/></a:dk2>` +
    `<a:lt2><a:srgbClr val="${DECK_HEX["surface-2"]}"/></a:lt2>` +
    `<a:accent1><a:srgbClr val="${DECK_HEX.gold}"/></a:accent1>` +
    `<a:accent2><a:srgbClr val="${DECK_HEX.accent}"/></a:accent2>` +
    `<a:accent3><a:srgbClr val="${DECK_HEX.slate}"/></a:accent3>` +
    `<a:accent4><a:srgbClr val="${DECK_HEX.ok}"/></a:accent4>` +
    `<a:accent5><a:srgbClr val="${DECK_HEX.rust}"/></a:accent5>` +
    `<a:accent6><a:srgbClr val="${DECK_HEX.plum}"/></a:accent6>` +
    `<a:hlink><a:srgbClr val="${DECK_HEX.accent}"/></a:hlink>` +
    `<a:folHlink><a:srgbClr val="${DECK_HEX["ink-3"]}"/></a:folHlink>`;
  ("</a:clrScheme>");
  const fontScheme =
    '<a:fontScheme name="ZJDesign">' +
    '<a:majorFont><a:latin typeface="Georgia"/><a:ea typeface="宋体"/><a:cs typeface=""/></a:majorFont>' +
    '<a:minorFont><a:latin typeface="Microsoft YaHei"/><a:ea typeface="微软雅黑"/><a:cs typeface=""/></a:minorFont>' +
    "</a:fontScheme>";
  return xml
    .replace(/<a:clrScheme[\s\S]*?<\/a:clrScheme>/, clrScheme)
    .replace(/<a:fontScheme[\s\S]*?<\/a:fontScheme>/, fontScheme);
}

/** Build the .pptx from the spec and hand it to the browser as a download.
 *  Every layout is a real slide master (background + brandline + layout tag +
 *  title placeholder), so slides added inside PowerPoint inherit the chrome. */
export async function downloadDeckPptx(): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "ZJDesign";
  pptx.title = "ZJDesign 演示模板";

  // table frame for the compare layout (native table is added per slide)
  const compareDecor = SLIDES.find((s2) => s2.layout === "COMPARE");
  const tableFrame = compareDecor
    ? [
        {
          rect: {
            x: inch(132 / 144),
            y: inch(330 / 144),
            w: inch(1656 / 144),
            h: inch(524 / 144),
            fill: { color: DECK_HEX.bg },
            line: { color: DECK_HEX.line, width: 0.5 },
          },
        },
      ]
    : [];

  // MEDIA layout: picture + title (pptxgenjs pic placeholder)
  pptx.defineSlideMaster({
    title: "MEDIA",
    background: { color: DECK_HEX.bg },
    objects: [
      {
        text: {
          text: "ZJDesign",
          options: {
            x: inch(132 / 144),
            y: inch(56 / 144),
            w: inch(400 / 144),
            h: inch(44 / 144),
            margin: 0,
            fontFace: DECK_FONT_PPT["latin-serif"],
            fontSize: 12,
            bold: true,
            color: DECK_HEX.ink,
            wrap: false,
          },
        },
      },
      {
        text: {
          text: ".",
          options: {
            x: inch(300 / 144),
            y: inch(58 / 144),
            w: inch(30 / 144),
            h: inch(40 / 144),
            margin: 0,
            fontFace: DECK_FONT_PPT["latin-serif"],
            fontSize: 12,
            bold: true,
            color: DECK_HEX.gold,
            wrap: false,
          },
        },
      },
      {
        text: {
          text: "LAYOUT · MEDIA",
          options: {
            x: inch(132 / 144),
            y: inch(1008 / 144),
            w: inch(600 / 144),
            h: inch(30 / 144),
            margin: 0,
            fontFace: DECK_FONT_PPT.mono,
            fontSize: 8.5,
            color: DECK_HEX["ink-3"],
            charSpacing: 1.2,
          },
        },
      },
      {
        placeholder: {
          options: {
            name: "pic",
            type: "pic",
            x: inch(370 / 144),
            y: inch(200 / 144),
            w: inch(1180 / 144),
            h: inch(620 / 144),
          },
          text: "",
        },
      },
      {
        placeholder: {
          options: {
            name: "title",
            type: "title",
            x: inch(132 / 144),
            y: inch(860 / 144),
            w: inch(1584 / 144),
            h: inch(110 / 144),
            align: "left",
            fontFace: DECK_FONT_PPT.serif,
            fontSize: 31,
            color: DECK_HEX.ink,
          },
          text: "",
        },
      },
    ],
  });

  for (const layout of SLIDES) {
    const plate = layout.surface === "plate";
    const objects: NonNullable<PptxGenJS.SlideMasterProps["objects"]> = [
      {
        text: {
          text: "ZJDesign",
          options: {
            x: inch(132),
            y: inch(56),
            w: inch(400),
            h: inch(44),
            margin: 0,
            fontFace: DECK_FONT_PPT["latin-serif"],
            fontSize: pt(layout.chrome === "cover" ? 30 : 24),
            bold: true,
            color: plate ? DECK_HEX["plate-ink"] : DECK_HEX.ink,
            wrap: false,
          },
        },
      },
      {
        text: {
          text: ".",
          options: {
            x: inch(132 + (layout.chrome === "cover" ? 168 : 122)),
            y: inch(58),
            w: inch(30),
            h: inch(40),
            margin: 0,
            fontFace: DECK_FONT_PPT["latin-serif"],
            fontSize: pt(layout.chrome === "cover" ? 30 : 24),
            bold: true,
            color: plate ? DECK_HEX["plate-gold"] : DECK_HEX.gold,
            wrap: false,
          },
        },
      },
      {
        text: {
          text: ".",
          options: {
            x: inch(252),
            y: inch(56),
            w: inch(30),
            h: inch(44),
            margin: 0,
            fontFace: DECK_FONT_PPT["latin-serif"],
            fontSize: pt(layout.chrome === "cover" ? 30 : 24),
            bold: true,
            color: plate ? DECK_HEX["plate-gold"] : DECK_HEX.gold,
          },
        },
      },
      {
        text: {
          text: `LAYOUT · ${layout.layout}`,
          options: {
            x: inch(132),
            y: inch(1008),
            w: inch(600),
            h: inch(30),
            margin: 0,
            fontFace: DECK_FONT_PPT.mono,
            fontSize: pt(17),
            color: DECK_HEX[plate ? "plate-faint" : "ink-3"],
            charSpacing: 1.2,
          },
        },
      },
    ];
    const body = BODY_BOX[layout.layout];
    if (body) {
      objects.push({
        placeholder: {
          options: {
            name: "body",
            type: "body",
            x: inch(body.x),
            y: inch(body.y),
            w: inch(body.w),
            h: inch(body.h),
            fontFace: DECK_FONT_PPT.sans,
            fontSize: pt(26),
            color: plate ? DECK_HEX["plate-ink"] : DECK_HEX["ink-2"],
          },
          text: "",
        },
      });
    }
    const box = TITLE_BOX[layout.layout];
    if (box) {
      objects.push({
        placeholder: {
          options: {
            name: "title",
            type: "title",
            x: inch(box.x),
            y: inch(box.y),
            w: inch(box.w),
            h: inch(box.h),
            align: "left",
            fontFace: DECK_FONT_PPT.serif,
            fontSize: pt(62),
            color: plate ? DECK_HEX["plate-ink"] : DECK_HEX.ink,
          },
          text: "",
        },
      });
    }
    pptx.defineSlideMaster({
      title: layout.layout,
      background: { color: plate ? DECK_HEX.plate : DECK_HEX.bg },
      objects: [...objects, ...decorObjects(layout.els), ...(layout.layout === "COMPARE" ? tableFrame : [])],
    });
  }

  for (const [i, slide] of SLIDES.entries()) {
    const s = pptx.addSlide({ masterName: slide.layout });
    for (const el of slide.els) {
      if (isDecor(el)) continue; // inherited from the layout master
      drawEl(pptx, s, el, slide.surface === "plate");
    }
    if (slide.title) {
      const e = slide.title;
      s.addText(
        e.runs.map((r: DeckRun) => ({
          text: r.text,
          options: {
            breakLine: r.break,
            color: hex(r.color ?? e.color ?? "ink"),
            bold: r.bold ?? e.bold,
            fontFace: DECK_FONT_PPT[r.font ?? e.font ?? "serif"],
            fontSize: pt(r.size ?? e.size ?? 62),
          },
        })),
        {
          placeholder: "title",
          x: inch(e.x),
          y: inch(e.y),
          w: inch(e.w),
          h: inch(e.h),
          margin: 0,
          align: e.align ?? "left",
          fontFace: DECK_FONT_PPT[e.font ?? "serif"],
          fontSize: pt(e.size ?? 62),
          color: hex(e.color ?? "ink"),
          bold: e.bold,
          lineSpacing: e.lineHeight ? pt(e.lineHeight) : undefined,
        },
      );
    }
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

  // paper kit: copy-paste source shapes for the paper language (users delete
  // this page before presenting). polaroid / band / row-dot were added after
  // the first real deck (2026-12) proved the recipes in production use.
  pptx.defineSlideMaster({ title: "KIT", background: { color: DECK_HEX.bg } });
  const kit = pptx.addSlide({ masterName: "KIT" });
  kit.addText("纸元素库 · 选中复制到需要的页面 · 交付前删除本页", {
    x: inch(132),
    y: inch(96),
    w: inch(1200),
    h: inch(44),
    margin: 0,
    fontFace: DECK_FONT_PPT.mono,
    fontSize: pt(24),
    color: DECK_HEX["ink-3"],
  });
  const kitEls: DeckEl[] = [
    { t: "rect", x: 220, y: 300, w: 430, h: 260, note: true },
    { t: "rect", x: 800, y: 380, w: 400, h: 84, fill: "soft", mark: true, rotate: -0.5 },
    { t: "rect", x: 1360, y: 350, w: 210, h: 56, fill: "soft", alpha: 10, rotate: -4 },
    { t: "rect", x: 1400, y: 316, w: 160, h: 48, fill: "soft", alpha: 10, rotate: 3 },
    { t: "oval", x: 1660, y: 300, w: 190, h: 190, line: { color: "ink-3", width: 1.5, dash: true }, rotate: -8 },
    { t: "oval", x: 1684, y: 324, w: 142, h: 142, line: { color: "ink-3", width: 1 }, rotate: -8 },
    {
      t: "text",
      x: 1660,
      y: 300,
      w: 190,
      h: 190,
      runs: [
        { text: "SEALED", color: "ink-3", size: 18, break: true },
        { text: "2026.12", color: "ink-3", size: 18 },
      ],
      font: "mono",
      align: "center",
      valign: "middle",
      charSpacing: 0.1,
      rotate: -8,
    },
    {
      t: "text",
      x: 220,
      y: 590,
      w: 430,
      h: 40,
      runs: [{ text: "撕边纸 · paper-note", color: "ink-3" }],
      font: "mono",
      size: 18,
    },
    {
      t: "text",
      x: 800,
      y: 490,
      w: 400,
      h: 40,
      runs: [{ text: "荧光条 · mark-strip", color: "ink-3" }],
      font: "mono",
      size: 18,
    },
    {
      t: "text",
      x: 1360,
      y: 430,
      w: 300,
      h: 40,
      runs: [{ text: "胶带 · tape", color: "ink-3" }],
      font: "mono",
      size: 18,
    },
    {
      t: "text",
      x: 1660,
      y: 520,
      w: 220,
      h: 40,
      runs: [{ text: "邮戳 · postmark", color: "ink-3" }],
      font: "mono",
      size: 18,
    },
    // row 2 — recipes proven in the first real deck: photo polaroid, full-bleed
    // band, leading gold dot
    { t: "rect", x: 300, y: 636, w: 130, h: 30, fill: "soft", alpha: 10, rotate: -4 },
    { t: "rect", x: 220, y: 660, w: 280, h: 280, fill: "surface", shadow: true, rotate: -2 },
    { t: "rect", x: 242, y: 682, w: 236, h: 200, line: { color: "ink-3", width: 1, dash: true }, rotate: -2 },
    {
      t: "text",
      x: 242,
      y: 892,
      w: 236,
      h: 26,
      runs: [{ text: "PHOTO · 2026.12", color: "ink-3" }],
      font: "mono",
      size: 15,
      align: "center",
      rotate: -2,
    },
    {
      t: "text",
      x: 220,
      y: 948,
      w: 480,
      h: 40,
      runs: [{ text: "拍立得 · polaroid", color: "ink-3" }],
      font: "mono",
      size: 18,
    },
    { t: "rect", x: 600, y: 640, w: 560, h: 96, fill: "soft" },
    {
      t: "text",
      x: 600,
      y: 756,
      w: 560,
      h: 40,
      runs: [{ text: "色带 · band(x:0 · w:1920 通栏)", color: "ink-3" }],
      font: "mono",
      size: 18,
    },
    { t: "oval", x: 1300, y: 664, w: 12, h: 12, fill: "gold" },
    {
      t: "text",
      x: 1324,
      y: 646,
      w: 430,
      h: 48,
      runs: [
        { text: "金色小圆点", color: "ink", bold: true },
        { text: " + 加粗引导 + 灰正文", color: "ink-2" },
      ],
      font: "sans",
      size: 22,
    },
    {
      t: "text",
      x: 1300,
      y: 756,
      w: 460,
      h: 40,
      runs: [{ text: "行首金点 · dot(列表行首)", color: "ink-3" }],
      font: "mono",
      size: 18,
    },
  ];
  for (const el of kitEls) drawEl(pptx, kit, el, false);

  const buffer = (await pptx.write({ outputType: "arraybuffer" })) as ArrayBuffer;
  const zip = await JSZip.loadAsync(buffer);
  {
    const master = zip.file("ppt/slideMasters/slideMaster1.xml");
    if (master) {
      zip.file(
        "ppt/slideMasters/slideMaster1.xml",
        (await master.async("string")).replace("<p:cSld>", '<p:cSld name="ZJDesign">'),
      );
    }
  }
  for (const file of Object.keys(zip.files)) {
    if (/^ppt\/theme\/theme1\.xml$/.test(file)) {
      const theme = zip.files[file];
      if (theme) zip.file(file, injectTheme(await theme.async("string")));
      continue;
    }
    if (/^ppt\/slideLayouts\/slideLayout\d+\.xml$/.test(file)) {
      // pptxgenjs drops the type from pic placeholders — restore it so the
      // MEDIA layout shows the picture icon in PowerPoint
      const layout = zip.files[file];
      if (!layout) continue;
      const xml = await layout.async("string");
      zip.file(
        file,
        xml.includes('name="MEDIA"') && !xml.includes('type="pic"')
          ? xml.replace(/(<p:ph[^>]*idx="103"[^>]*\/>)/, '<p:ph type="pic" idx="103" />')
          : xml,
      );
      continue;
    }
    if (!/^ppt\/(slides|notesSlides)\/[^/]+\.xml$/.test(file)) continue;
    const entry = zip.files[file];
    if (!entry) continue;
    zip.file(file, dedupePPr(await entry.async("string")));
  }
  // template format (.potx): opening it creates an unnamed copy, never
  // overwriting the template itself
  const types = zip.file("[Content_Types].xml");
  if (types) {
    zip.file(
      "[Content_Types].xml",
      (await types.async("string")).replace("presentationml.presentation.main", "presentationml.template.main"),
    );
  }
  const out = await zip.generateAsync({ type: "blob", compression: "DEFLATE" });
  const url = URL.createObjectURL(out);
  const a = document.createElement("a");
  a.href = url;
  a.download = "ZJDesign-deck-template.potx";
  a.click();
  URL.revokeObjectURL(url);
}

// DECK_W is exported for parity checks (spec px canvas vs the pptx inch grid).
export const DECK_CANVAS_PX = DECK_W;
