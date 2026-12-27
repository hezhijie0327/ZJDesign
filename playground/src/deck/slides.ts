// The 14-slide geometry templates. Geometry is defined ONCE here as a function of
// (content preset copy, seed physics); createSlides() combines a DeckCopy preset
// and a seed string into pure SlideSpec data. Both SpecStage (React preview &
// native print sheets) and lib/deckPptx.ts (native PPTX export) consume the exact
// same returned objects — chrome included — so layout, bounds, colors and text
// cannot drift between media.

import {
  BODY_Y,
  BRAND_H,
  BRAND_Y,
  CW,
  EYEBROW_Y,
  FOOT_TEXT_H,
  FOOT_TEXT_Y,
  FOOTER_RULE_Y,
  GUTTER,
  lineHeightFor,
  M,
  PHI,
  TITLE_Y,
  TYPE,
} from "./grid.ts";
import type { DeckContentPreset, DeckCopy } from "./presets.ts";
import { DECK_CONTENT, LAYOUT_IDS } from "./presets.ts";
import type { SeedPhysics } from "./seed.ts";
import { DEFAULT_DECK_SEED, seedPhysics } from "./seed.ts";
import type {
  ChartEl,
  DeckColor,
  DeckEl,
  DeckRun,
  ImageEl,
  RectEl,
  ShapeStyle,
  SlideSpec,
  TableCell,
  TableEl,
  TextEl,
} from "./types.ts";

export type { DeckContentPreset, DeckLayoutId } from "./presets.ts";
export { DECK_CONTENT_PRESETS, LAYOUT_IDS } from "./presets.ts";
export type { DeckSeedPreset } from "./seed.ts";
export { DECK_SEEDS, DEFAULT_DECK_SEED } from "./seed.ts";

type TextExtra = Partial<
  Pick<
    TextEl,
    | "size"
    | "font"
    | "color"
    | "weight"
    | "align"
    | "bold"
    | "lineHeight"
    | "charSpacing"
    | "valign"
    | "rotate"
    | "nowrap"
    | "ariaHidden"
  >
>;
type ShapeExtra = Partial<ShapeStyle>;

const txt = (x: number, y: number, w: number, h: number, runs: DeckRun[], extra: TextExtra = {}): TextEl => ({
  t: "text",
  x,
  y,
  w,
  h,
  runs,
  size: TYPE.body,
  lineHeight: lineHeightFor(TYPE.body, 1.4),
  // Explicit <br> / breakLine is the single line-break authority; nowrap stops
  // CSS and PowerPoint soft-break heuristics from disagreeing inside a TextEl.
  nowrap: true,
  ...extra,
});

const rect = (x: number, y: number, w: number, h: number, extra: ShapeExtra = {}): RectEl => ({
  t: "rect",
  x,
  y,
  w,
  h,
  ...extra,
});

const oval = (x: number, y: number, w: number, h: number, extra: ShapeExtra = {}): DeckEl => ({
  t: "oval",
  x,
  y,
  w,
  h,
  ...extra,
});

const rule = (x: number, y: number, w: number, color: DeckColor, width = 1): DeckEl => ({
  t: "line",
  x,
  y,
  w,
  h: 0,
  color,
  width,
});

const vrule = (x: number, y: number, h: number, color: DeckColor, width = 1): DeckEl => ({
  t: "line",
  x,
  y,
  w: 0,
  h,
  color,
  width,
});

const lines = (items: readonly string[], color: DeckColor, extra: Partial<DeckRun> = {}): DeckRun[] =>
  items.map((text, i) => ({ text, color, break: i < items.length - 1, ...extra }));

const pad2 = (n: number): string => String(n).padStart(2, "0");

const eyebrowRuns = (label: string, plate: boolean): DeckRun[] => [
  { text: "§ ", color: plate ? "plate-gold" : "accent", bold: true },
  { text: label, color: plate ? "plate-muted" : "ink-3" },
];

function header(c: { title: string; eyebrow: string; meta?: string }): { title: TextEl; els: DeckEl[] } {
  return {
    title: txt(M, TITLE_Y, CW, 80, [{ text: c.title, color: "ink" }], {
      font: "serif",
      size: TYPE.title,
      weight: 700,
      lineHeight: 64,
    }),
    els: [
      txt(M, EYEBROW_Y, 1000, 28, eyebrowRuns(c.eyebrow, false), {
        font: "mono",
        size: TYPE.meta,
        lineHeight: 28,
        charSpacing: 0.08,
      }),
      ...(c.meta
        ? [
            txt(1132, EYEBROW_Y, 656, 28, [{ text: c.meta, color: "ink-3" }], {
              font: "mono",
              size: TYPE.meta,
              lineHeight: 28,
              align: "right",
            }),
          ]
        : []),
    ],
  };
}

/** Native chrome baked into `els`: one wordmark text box (dot run in --brand-period),
 *  footer hairline, layout tag and page number. Rendered by SpecStage and drawn by
 *  deckPptx in identical order and geometry — no duplicate master text objects. */
function chromeEls(
  meta: { layout: string; surface: "paper" | "plate"; chrome: SlideSpec["chrome"] },
  index: number,
  total: number,
): DeckEl[] {
  const plate = meta.surface === "plate";
  const out: DeckEl[] = [];
  if (meta.chrome !== "none") {
    out.push(
      txt(
        M,
        BRAND_Y,
        420,
        BRAND_H,
        [
          { text: "ZJDesign", color: plate ? "plate-ink" : "ink", bold: true, font: "latin-serif" },
          { text: ".", color: "brand-period", bold: true, font: "latin-serif" },
        ],
        {
          font: "latin-serif",
          size: meta.chrome === "cover" ? 28 : 24,
          lineHeight: 32,
          charSpacing: -0.01,
          valign: "middle",
        },
      ),
    );
  }
  out.push(
    rule(M, FOOTER_RULE_Y, CW, plate ? "plate-hairline" : "line", 1),
    txt(
      M,
      FOOT_TEXT_Y,
      980,
      FOOT_TEXT_H,
      [{ text: `LAYOUT · ${meta.layout}`, color: plate ? "plate-muted" : "ink-3" }],
      {
        font: "mono",
        size: TYPE.meta,
        lineHeight: 28,
        charSpacing: 0.06,
        valign: "middle",
      },
    ),
    txt(
      1188,
      FOOT_TEXT_Y,
      600,
      FOOT_TEXT_H,
      [{ text: `${pad2(index + 1)} / ${pad2(total)}`, color: plate ? "plate-muted" : "ink-2" }],
      {
        font: "mono",
        size: TYPE.meta,
        lineHeight: 28,
        align: "right",
        valign: "middle",
      },
    ),
  );
  return out;
}

function postmarkEls(
  x: number,
  y: number,
  size: number,
  colors: { ring: DeckColor; text: DeckColor; date: DeckColor },
  stamp: { top: string; date: string; bottom: string },
  angle: number,
): DeckEl[] {
  const innerInset = Math.round(size * 0.1);
  const innerSize = size - innerInset * 2;
  return [
    oval(x, y, size, size, { line: { color: colors.ring, width: 2, dash: true }, rotate: angle }),
    oval(x + innerInset, y + innerInset, innerSize, innerSize, {
      line: { color: colors.ring, width: 1 },
      rotate: angle,
    }),
    txt(
      x,
      y,
      size,
      size,
      [
        { text: stamp.top, size: TYPE.meta, color: colors.text, break: true },
        { text: stamp.date, size: TYPE.small, color: colors.date, bold: true, font: "latin-serif", break: true },
        { text: stamp.bottom, size: TYPE.meta, color: colors.text },
      ],
      {
        font: "mono",
        size: TYPE.meta,
        lineHeight: 28,
        align: "center",
        valign: "middle",
        rotate: angle,
      },
    ),
  ];
}

function buildSlides(copy: DeckCopy, seed: string): SlideSpec[] {
  const ph: SeedPhysics = seedPhysics(seed);
  const specs: SlideSpec[] = [];
  const push = (spec: SlideSpec) => specs.push(spec);

  // ── 01 COVER · hero (ink plate) ─────────────────────────────────────────
  {
    const { left: L, right: R } = { left: { x: M, w: 994 }, right: { x: 1174, w: 614 } };
    push({
      kind: "封面",
      layout: "COVER",
      archetype: "hero",
      surface: "plate",
      chrome: "cover",
      notes: copy.cover.notes,
      title: txt(
        M,
        284,
        L.w,
        232,
        [
          { text: copy.cover.titleLine1, color: "plate-ink", break: true },
          { text: copy.cover.titleAccent, color: "contrast", highlight: "gold" },
        ],
        { font: "serif", size: TYPE.hero, weight: 700, lineHeight: 112 },
      ),
      els: [
        {
          t: "image",
          x: R.x,
          y: 324,
          w: R.w,
          h: 380,
          asset: copy.cover.image,
          alt: copy.cover.imageAlt,
          fit: "cover",
          radius: 10,
          line: { color: "plate-hairline", width: 1 },
          shadow: true,
        },
        ...postmarkEls(
          1560,
          112,
          176,
          { ring: "plate-muted", text: "plate-muted", date: "plate-ink" },
          copy.stamp,
          ph.postmarkRotate,
        ),
        txt(M, 236, L.w, 28, eyebrowRuns(copy.cover.eyebrow, true), {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
          charSpacing: 0.08,
        }),
        txt(M, 548, L.w, 104, lines(copy.cover.lede, "plate-muted"), {
          font: "serif",
          size: TYPE.lead,
          lineHeight: 48,
        }),
        rect(M, 692, 88, 4, { fill: "plate-gold" }),
        txt(M, 916, L.w, 32, [{ text: copy.cover.footnote, color: "plate-faint" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
        }),
        txt(R.x, 724, R.w, 36, [{ text: copy.cover.imageCaption, color: "plate-muted" }], {
          font: "serif",
          size: TYPE.small,
          lineHeight: 32,
        }),
        txt(R.x, 768, R.w, 28, [{ text: copy.cover.imageTag, color: "plate-faint" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
        }),
        rule(R.x, 824, R.w, "plate-hairline", 1),
        txt(R.x, 844, R.w, 108, lines(copy.cover.specLines, "plate-muted"), {
          font: "sans",
          size: TYPE.small,
          lineHeight: 36,
        }),
      ],
    });
  }

  // ── 02 AGENDA · inverse φ ledger ────────────────────────────────────────
  {
    const h = header({ title: copy.agenda.title, eyebrow: copy.agenda.eyebrow, meta: copy.agenda.meta });
    const lw = 614;
    const rx = M + lw + GUTTER; // 794
    const rw = CW - lw - GUTTER; // 994
    const phiMajor = Math.round(lw / PHI);
    push({
      kind: "目录",
      layout: "AGENDA",
      archetype: "agenda",
      surface: "paper",
      chrome: "default",
      notes: copy.agenda.notes,
      title: h.title,
      els: [
        ...h.els,
        txt(M, BODY_Y, lw, 152, lines(copy.agenda.lede, "ink-2"), { font: "serif", size: TYPE.lead, lineHeight: 48 }),
        rect(M, 500, lw, 264, { fill: "surface", line: { color: "line", width: 1 }, radius: 10, optics: true }),
        txt(M + 32, 530, lw - 64, 44, [{ text: copy.agenda.cardTitle, color: "ink" }], {
          font: "serif",
          size: TYPE.body,
          weight: 700,
          lineHeight: 40,
        }),
        txt(M + 32, 586, lw - 64, 120, lines(copy.agenda.cardBody, "ink-2"), {
          font: "sans",
          size: TYPE.small,
          lineHeight: 36,
        }),
        rect(M, 856, phiMajor, 56, { fill: "gold", radius: 6 }),
        txt(M, 856, phiMajor, 56, [{ text: "61.8%", color: "contrast" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
          weight: 700,
          align: "center",
          valign: "middle",
        }),
        rect(M + phiMajor + 8, 856, lw - phiMajor - 8, 56, { fill: "surface-2", radius: 6 }),
        txt(M + phiMajor + 8, 856, lw - phiMajor - 8, 56, [{ text: "38.2%", color: "ink-3" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
          align: "center",
          valign: "middle",
        }),
        txt(M, 924, lw, 28, [{ text: "φ = 1.618034 · GOLDEN SECTION", color: "ink-3" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
        }),
        ...copy.agenda.items.flatMap((item, i): DeckEl[] => {
          const y = BODY_Y + i * 108;
          return [
            txt(rx, y, 72, 56, [{ text: pad2(i + 1), color: i === 0 ? "accent" : "ink-3" }], {
              font: "mono",
              size: TYPE.body,
              weight: 700,
              lineHeight: 36,
              valign: "middle",
            }),
            txt(rx + 88, y, 380, 56, [{ text: item.title, color: "ink" }], {
              font: "serif",
              size: TYPE.lead,
              weight: 700,
              lineHeight: 44,
              valign: "middle",
            }),
            txt(rx + 480, y, rw - 480, 56, [{ text: item.desc, color: "ink-2" }], {
              font: "sans",
              size: TYPE.small,
              lineHeight: 32,
              align: "right",
              valign: "middle",
            }),
            rule(rx, y + 96, rw, "line", 1),
          ];
        }),
      ],
    });
  }

  // ── 03 CHAPTER · section (ink plate) ────────────────────────────────────
  {
    const chapterTitle = txt(M, 336, 1120, 120, [{ text: copy.chapter.title, color: "plate-ink" }], {
      font: "serif",
      size: TYPE.hero,
      weight: 700,
      lineHeight: 108,
    });
    push({
      kind: "章节",
      layout: "CHAPTER",
      archetype: "section",
      surface: "plate",
      chrome: "default",
      notes: copy.chapter.notes,
      title: chapterTitle,
      els: [
        txt(M, 276, 1000, 28, eyebrowRuns(copy.chapter.eyebrow, true), {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
          charSpacing: 0.08,
        }),
        rect(M, 492, 112, 5, { fill: "plate-gold" }),
        txt(M, 540, 1080, 112, lines(copy.chapter.lede, "plate-muted"), {
          font: "serif",
          size: TYPE.lead,
          lineHeight: 48,
        }),
        ...copy.chapter.points.flatMap((pt, i): DeckEl[] => {
          const x = M + i * 376;
          return [
            txt(x, 728, 328, 28, [{ text: `0${i + 1}`, color: "plate-gold" }], {
              font: "mono",
              size: TYPE.meta,
              lineHeight: 28,
            }),
            txt(x, 768, 328, 36, [{ text: pt, color: "plate-ink" }], {
              font: "sans",
              size: TYPE.small,
              lineHeight: 32,
            }),
          ];
        }),
        txt(1188, 236, 600, 520, [{ text: copy.chapter.number, color: "ghost" }], {
          font: "latin-serif",
          size: 360,
          weight: 700,
          lineHeight: 400,
          align: "right",
          valign: "middle",
          ariaHidden: true,
        }),
        rect(1756, 796, 32, 32, { fill: "gold" }),
      ],
    });
  }

  // ── 04 CONTENT · image + text (inverse φ) ───────────────────────────────
  {
    const h = header({ title: copy.imageText.title, eyebrow: copy.imageText.eyebrow, meta: copy.imageText.meta });
    const lw = 614;
    const rx = M + lw + GUTTER; // 794
    const rw = CW - lw - GUTTER; // 994
    push({
      kind: "内容",
      layout: "CONTENT",
      archetype: "image-text",
      surface: "paper",
      chrome: "default",
      notes: copy.imageText.notes,
      title: h.title,
      els: [
        ...h.els,
        txt(M, BODY_Y, lw, 152, lines(copy.imageText.lede, "ink"), {
          font: "serif",
          size: TYPE.lead,
          lineHeight: 48,
        }),
        ...copy.imageText.points.flatMap((pt, i): DeckEl[] => {
          const y = 492 + i * 140;
          return [
            txt(M, y, 44, 32, [{ text: `0${i + 1}`, color: "accent" }], {
              font: "mono",
              size: TYPE.meta,
              weight: 700,
              lineHeight: 28,
            }),
            txt(M + 56, y - 4, lw - 56, 40, [{ text: pt.lead, color: "ink" }], {
              font: "sans",
              size: TYPE.body,
              weight: 600,
              lineHeight: 36,
            }),
            txt(M + 56, y + 42, lw - 56, 76, lines(pt.body, "ink-2"), {
              font: "sans",
              size: TYPE.small,
              lineHeight: 36,
            }),
          ];
        }),
        ...copy.imageText.chips.flatMap((chip, i): DeckEl[] => {
          const cx = M + i * 316;
          const cw = 284;
          return [
            rect(cx, 912, cw, 48, { fill: "soft", radius: 999 }),
            txt(cx, 912, cw, 48, [{ text: chip, color: "accent" }], {
              font: "mono",
              size: TYPE.meta,
              lineHeight: 28,
              align: "center",
              valign: "middle",
            }),
          ];
        }),
        {
          t: "image",
          x: rx,
          y: BODY_Y,
          w: rw,
          h: 552,
          asset: copy.imageText.image,
          alt: copy.imageText.imageAlt,
          fit: "cover",
          radius: 10,
          line: { color: "line", width: 1 },
          shadow: true,
        } satisfies ImageEl,
        txt(rx, 878, rw, 38, [{ text: copy.imageText.caption, color: "ink" }], {
          font: "serif",
          size: TYPE.small,
          lineHeight: 32,
        }),
        txt(rx, 924, rw, 28, [{ text: copy.imageText.captionMeta, color: "ink-3" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
        }),
      ],
    });
  }

  // ── 05 TWO-COL · steps + paper checklist (φ major/minor) ────────────────
  {
    const h = header({ title: copy.split.title, eyebrow: copy.split.eyebrow, meta: copy.split.meta });
    const rw = 614;
    const rx = M + CW - rw; // 1174
    const lw = CW - rw - GUTTER; // 994
    const tapeW = 156;
    const tapeX = ph.tapeSide === "start" ? rx + ph.tapeInset : rx + rw - ph.tapeInset - tapeW;
    push({
      kind: "双栏",
      layout: "TWO-COL",
      archetype: "split",
      surface: "paper",
      chrome: "default",
      notes: copy.split.notes,
      title: h.title,
      els: [
        ...h.els,
        vrule(M + 31, 340, 448, "line", 2),
        ...copy.split.steps.flatMap((st, i): DeckEl[] => {
          const y = 312 + i * 208;
          const hot = i === 0;
          return [
            oval(M, y, 64, 64, { fill: hot ? "gold" : "surface", line: { color: hot ? "gold" : "line", width: 2 } }),
            txt(M, y, 64, 64, [{ text: String(i + 1), color: hot ? "contrast" : "ink" }], {
              font: "mono",
              size: TYPE.lead,
              weight: 700,
              lineHeight: 36,
              align: "center",
              valign: "middle",
            }),
            txt(M + 96, y - 2, lw - 96, 44, [{ text: st.title, color: "ink" }], {
              font: "serif",
              size: TYPE.lead,
              weight: 700,
              lineHeight: 44,
            }),
            txt(M + 96, y + 52, lw - 96, 84, lines(st.body, "ink-2"), {
              font: "sans",
              size: TYPE.small,
              lineHeight: 36,
            }),
          ];
        }),
        txt(M, 916, lw, 28, [{ text: copy.split.leftFoot, color: "ink-3" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
        }),
        rect(rx, 312, rw, 632, {
          note: true,
          fill: "paper",
          radius: 10,
          optics: true,
          shadow: true,
          line: { color: "line", width: 1 },
        }),
        rect(tapeX, 300, tapeW, 32, { fill: "gold", alpha: 48, radius: 2, rotate: ph.tapeRotate }),
        txt(rx + 40, 356, rw - 80, 44, [{ text: copy.split.noteTitle, color: "ink" }], {
          font: "serif",
          size: TYPE.lead,
          weight: 700,
          lineHeight: 40,
        }),
        txt(rx + 40, 410, rw - 80, 28, [{ text: copy.split.noteMeta, color: "ink-3" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
        }),
        rule(rx + 40, 456, rw - 80, "line"),
        ...copy.split.checks.flatMap((ck, i): DeckEl[] => {
          const y = 492 + i * 88;
          return [
            rect(rx + 40, y + 4, 36, 36, {
              fill: ck.done ? "soft" : "surface",
              radius: 6,
              line: { color: ck.done ? "ok" : "ink-3", width: ck.done ? 2 : 1.5 },
            }),
            ...(ck.done
              ? [
                  txt(rx + 40, y + 4, 36, 36, [{ text: "✓", color: "ok" }], {
                    font: "sans",
                    size: TYPE.small,
                    weight: 700,
                    lineHeight: 32,
                    align: "center",
                    valign: "middle",
                  }),
                ]
              : []),
            txt(rx + 96, y, rw - 136, 44, [{ text: ck.text, color: "ink-2" }], {
              font: "sans",
              size: TYPE.small,
              lineHeight: 32,
              valign: "middle",
            }),
            rule(rx + 40, y + 68, rw - 80, "line", 1),
          ];
        }),
        txt(rx + 40, 864, rw - 80, 32, [{ text: copy.split.noteFoot, color: "accent" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
        }),
      ],
    });
  }

  // ── 06 CARDS · gallery (2 image plates + 2 live material specimens) ─────
  {
    const h = header({ title: copy.gallery.title, eyebrow: copy.gallery.eyebrow, meta: copy.gallery.meta });
    const cw = 396;
    const stride = 420;
    push({
      kind: "卡片网格",
      layout: "CARDS",
      archetype: "gallery",
      surface: "paper",
      chrome: "default",
      notes: copy.gallery.notes,
      title: h.title,
      els: [
        ...h.els,
        ...copy.gallery.cards.flatMap((c, i): DeckEl[] => {
          const x = M + i * stride;
          const slotX = x + 16;
          const slotY = 320;
          const slotW = cw - 32; // 364
          const slotH = 224;
          let art: DeckEl[];
          if (c.visual === "image" && c.image) {
            art = [
              {
                t: "image",
                x: slotX,
                y: slotY,
                w: slotW,
                h: slotH,
                asset: c.image,
                alt: c.imageAlt ?? c.title,
                fit: "cover",
                radius: 4,
              } satisfies ImageEl,
            ];
          } else if (c.visual === "note") {
            art = [
              rect(x + 44, 350, slotW - 56, 164, {
                note: true,
                fill: "paper",
                radius: 6,
                optics: true,
                shadow: true,
                line: { color: "line", width: 1 },
              }),
              rule(x + 76, 402, slotW - 120, "line", 1),
              rule(x + 76, 438, slotW - 120, "line", 1),
              rule(x + 76, 474, slotW - 168, "line", 1),
              rect(x + 72, 338, 112, 24, { fill: "gold", alpha: 48, radius: 2, rotate: ph.tapeRotate }),
              rect(x + 236, 340, 96, 24, { fill: "gold", alpha: 48, radius: 2, rotate: -ph.tapeRotate }),
            ];
          } else if (c.visual === "mark") {
            art = [
              rect(x + 62, 428, slotW - 124, 36, { fill: "highlight", mark: true, radius: 3, rotate: ph.markRotate }),
              txt(x + 16, 404, slotW, 84, [{ text: c.specimenWord ?? "琥珀金", color: "ink" }], {
                font: "serif",
                size: 44,
                weight: 700,
                lineHeight: 56,
                align: "center",
                valign: "middle",
              }),
            ];
          } else {
            art = [
              ...postmarkEls(
                x + 104,
                338,
                188,
                { ring: "ink-3", text: "ink-3", date: "ink" },
                { top: "SEALED", date: copy.stamp.date.length <= 7 ? copy.stamp.date : "2026.12", bottom: "VERIFIED" },
                ph.postmarkRotate,
              ),
            ];
          }
          return [
            rect(x, 304, cw, 640, {
              fill: "surface",
              line: { color: "line", width: 1 },
              radius: 10,
              optics: true,
              shadow: true,
            }),
            ...art,
            rule(x + 28, 572, cw - 56, "line", 1),
            txt(x + 28, 594, cw - 56, 44, [{ text: c.title, color: "ink" }], {
              font: "serif",
              size: TYPE.lead,
              weight: 700,
              lineHeight: 44,
            }),
            txt(x + 28, 648, cw - 56, 148, lines(c.body, "ink-2"), {
              font: "sans",
              size: TYPE.small,
              lineHeight: 36,
            }),
            rect(x + 28, 868, cw - 56, 48, { fill: "soft", radius: 6 }),
            txt(x + 28, 868, cw - 56, 48, [{ text: c.tag, color: "accent" }], {
              font: "mono",
              size: TYPE.meta,
              lineHeight: 28,
              align: "center",
              valign: "middle",
            }),
          ];
        }),
      ],
    });
  }

  // ── 07 STATS · hero metric + secondary stack (φ) ────────────────────────
  {
    const h = header({ title: copy.stats.title, eyebrow: copy.stats.eyebrow, meta: copy.stats.meta });
    const lw = 994;
    const rx = 1174;
    const rw = 614;
    push({
      kind: "数据",
      layout: "STATS",
      archetype: "data",
      surface: "paper",
      chrome: "default",
      notes: copy.stats.notes,
      title: h.title,
      els: [
        ...h.els,
        rule(M, 312, CW, "line"),
        txt(
          M,
          340,
          lw,
          176,
          [
            { text: copy.stats.hero.value, color: "ink", size: TYPE.numeral, font: "latin-serif", weight: 700 },
            { text: ` ${copy.stats.hero.unit}`, color: "accent", size: TYPE.sub },
          ],
          { font: "serif", size: TYPE.numeral, lineHeight: 152, valign: "middle" },
        ),
        txt(M, 536, lw, 44, [{ text: copy.stats.hero.label, color: "ink" }], {
          font: "sans",
          size: TYPE.lead,
          weight: 700,
          lineHeight: 44,
        }),
        txt(M, 596, 880, 100, lines(copy.stats.hero.body, "ink-2"), {
          font: "sans",
          size: TYPE.body,
          lineHeight: 44,
        }),
        rect(M, 748, 96, 6, { fill: "gold" }),
        txt(M, 776, lw, 32, [{ text: copy.stats.hero.tag, color: "ink-3" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
        }),
        vrule(1150, 336, 540, "line", 1),
        ...copy.stats.secondary.flatMap((s, i): DeckEl[] => {
          const y = 328 + i * 188;
          return [
            txt(
              rx,
              y,
              rw,
              92,
              [
                { text: s.value, color: "ink", size: TYPE.quote, font: "latin-serif", weight: 700 },
                { text: ` ${s.unit}`, color: "accent", size: TYPE.body },
              ],
              { font: "serif", size: TYPE.quote, lineHeight: 88, valign: "middle" },
            ),
            txt(rx, y + 96, rw, 36, [{ text: s.label, color: "ink-2" }], {
              font: "sans",
              size: TYPE.small,
              lineHeight: 32,
            }),
            ...(i < 2 ? [rule(rx, y + 164, rw, "line", 1)] : []),
          ];
        }),
        rule(M, 904, CW, "line"),
        txt(M, 928, CW, 28, [{ text: copy.stats.source, color: "ink-3" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
        }),
      ],
    });
  }

  // ── 08 CHART · native chart + reading notes (φ) ─────────────────────────
  {
    const h = header({ title: copy.chart.title, eyebrow: copy.chart.eyebrow, meta: copy.chart.meta });
    const lw = 994;
    const rx = 1174;
    const rw = 614;
    const chart: ChartEl = {
      t: "chart",
      x: M,
      y: 348,
      w: lw,
      h: 548,
      max: 100,
      labels: [...copy.chart.labels],
      series: [
        { name: copy.chart.primaryName, color: "gold", values: [...copy.chart.primary] },
        { name: copy.chart.secondaryName, color: "slate", values: [...copy.chart.secondary] },
      ],
    };
    push({
      kind: "图表",
      layout: "CHART",
      archetype: "chart",
      surface: "paper",
      chrome: "default",
      notes: copy.chart.notes,
      title: h.title,
      els: [
        ...h.els,
        rect(M, 304, 24, 24, { fill: "gold", radius: 4 }),
        txt(M + 36, 300, 260, 32, [{ text: copy.chart.primaryName, color: "ink" }], {
          font: "sans",
          size: TYPE.small,
          lineHeight: 32,
        }),
        rect(M + 316, 304, 24, 24, { fill: "slate", radius: 4 }),
        txt(M + 352, 300, 300, 32, [{ text: copy.chart.secondaryName, color: "ink" }], {
          font: "sans",
          size: TYPE.small,
          lineHeight: 32,
        }),
        chart,
        txt(M, 920, lw, 28, [{ text: copy.chart.source, color: "ink-3" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
        }),
        txt(rx, 308, rw, 28, [{ text: copy.chart.asideEyebrow, color: "accent" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
        }),
        ...copy.chart.takeaways.flatMap((t, i): DeckEl[] => {
          const y = 364 + i * 192;
          const swatch: RectEl =
            i === 0
              ? rect(rx, y + 4, 20, 20, { fill: "gold", radius: 4 })
              : i === 1
                ? rect(rx, y + 4, 20, 20, { fill: "slate", radius: 4 })
                : rect(rx, y + 4, 20, 20, {
                    fill: "surface-2",
                    radius: 4,
                    line: { color: "ink-3", width: 1, dash: true },
                  });
          return [
            swatch,
            txt(rx + 36, y - 4, rw - 36, 40, [{ text: t.title, color: "ink" }], {
              font: "sans",
              size: TYPE.body,
              weight: 600,
              lineHeight: 36,
            }),
            txt(rx + 36, y + 44, rw - 36, 112, lines(t.body, "ink-2"), {
              font: "sans",
              size: TYPE.small,
              lineHeight: 36,
            }),
          ];
        }),
      ],
    });
  }

  // ── 09 CODE · mono code panel + keycaps & commands (φ) ──────────────────
  {
    const h = header({ title: copy.code.title, eyebrow: copy.code.eyebrow, meta: copy.code.meta });
    const lw = 994;
    const rx = 1174;
    const rw = 614;
    const codeRuns: DeckRun[] = [];
    copy.code.lines.forEach((lineRuns, li) => {
      lineRuns.forEach((r, ri) => {
        const isLastOnLine = ri === lineRuns.length - 1;
        codeRuns.push({ ...r, break: isLastOnLine && li < copy.code.lines.length - 1 });
      });
    });
    push({
      kind: "代码",
      layout: "CODE",
      archetype: "code",
      surface: "paper",
      chrome: "default",
      notes: copy.code.notes,
      title: h.title,
      els: [
        ...h.els,
        rect(M, 304, lw, 600, { fill: "code-bg", line: { color: "line", width: 1 }, radius: 10, shadow: true }),
        txt(M + 32, 322, lw - 224, 28, [{ text: copy.code.file, color: "ink-2" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
        }),
        txt(M + lw - 184, 322, 152, 28, [{ text: copy.code.langTag, color: "ink-3" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
          align: "right",
        }),
        rule(M, 364, lw, "line"),
        txt(M + 32, 384, lw - 64, 500, codeRuns, {
          font: "mono",
          size: TYPE.small,
          lineHeight: 40,
          color: "code-fg",
        }),
        txt(M, 924, lw, 28, [{ text: copy.code.caption, color: "ink-3" }], {
          font: "sans",
          size: TYPE.meta,
          lineHeight: 28,
        }),
        ...copy.code.keys.flatMap((kr, rowIdx): DeckEl[] => {
          const y = 312 + rowIdx * 72;
          let kx = rx + 96;
          const keyEls = kr.keys.flatMap((k): DeckEl[] => {
            const kw = Math.max(56, k.length * 14 + 28);
            const els: DeckEl[] = [
              rect(kx, y, kw, 48, { fill: "surface-2", line: { color: "line", width: 1 }, radius: 6 }),
              txt(kx, y, kw, 48, [{ text: k, color: "ink" }], {
                font: "mono",
                size: TYPE.small,
                weight: 600,
                lineHeight: 32,
                align: "center",
                valign: "middle",
              }),
            ];
            kx += kw + 16;
            return els;
          });
          return [
            txt(rx, y, 88, 48, [{ text: kr.label, color: "ink-2" }], {
              font: "sans",
              size: TYPE.small,
              lineHeight: 32,
              valign: "middle",
            }),
            ...keyEls,
          ];
        }),
        txt(rx, 484, rw, 28, [{ text: copy.code.cmdTitle, color: "accent" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
          charSpacing: 0.1,
        }),
        ...copy.code.commands.flatMap((cmd, i): DeckEl[] => {
          const y = 528 + i * 64;
          return [
            rect(rx, y, rw, 52, { fill: "soft", radius: 6 }),
            txt(
              rx + 24,
              y,
              rw - 48,
              52,
              [
                { text: "$ ", color: "ink-3" },
                { text: cmd, color: "accent" },
              ],
              { font: "mono", size: TYPE.small, lineHeight: 32, valign: "middle" },
            ),
          ];
        }),
        txt(rx, 808, rw, 112, lines(copy.code.codeNote, "ink-2"), {
          font: "sans",
          size: TYPE.small,
          lineHeight: 36,
        }),
      ],
    });
  }

  // ── 10 TIMELINE · 5-stage release/process rail ──────────────────────────
  {
    const h = header({ title: copy.timeline.title, eyebrow: copy.timeline.eyebrow, meta: copy.timeline.meta });
    const colW = 304;
    const stride = 338; // 5*304 + 4*34 = 1656
    push({
      kind: "时间线",
      layout: "TIMELINE",
      archetype: "timeline",
      surface: "paper",
      chrome: "default",
      notes: copy.timeline.notes,
      title: h.title,
      els: [
        ...h.els,
        rule(M, 424, CW, "line", 2),
        ...copy.timeline.items.flatMap((it, i): DeckEl[] => {
          const x = M + i * stride;
          const last = i === copy.timeline.items.length - 1;
          const chipW = Math.min(colW, Math.max(160, Math.round(it.cmd.length * 13 + 36)));
          return [
            oval(x, 396, 56, 56, { fill: last ? "gold" : "bg", line: { color: last ? "gold" : "accent", width: 2 } }),
            txt(x, 396, 56, 56, [{ text: String(i + 1), color: last ? "contrast" : "accent" }], {
              font: "mono",
              size: TYPE.small,
              weight: 700,
              lineHeight: 32,
              align: "center",
              valign: "middle",
            }),
            txt(x, 480, colW, 28, [{ text: it.gate, color: "ink-3" }], {
              font: "mono",
              size: TYPE.meta,
              lineHeight: 28,
              charSpacing: 0.08,
            }),
            txt(x, 520, colW, 52, [{ text: it.name, color: "ink" }], {
              font: "serif",
              size: TYPE.sub,
              weight: 700,
              lineHeight: 52,
            }),
            txt(x, 592, colW, 152, lines(it.body, "ink-2"), {
              font: "sans",
              size: TYPE.small,
              lineHeight: 36,
            }),
            rect(x, 776, chipW, 52, { fill: "soft", radius: 6 }),
            txt(x, 776, chipW, 52, [{ text: it.cmd, color: "accent" }], {
              font: "mono",
              size: TYPE.meta,
              lineHeight: 28,
              align: "center",
              valign: "middle",
            }),
            txt(x, 848, colW, 28, [{ text: it.meta, color: "ink-3" }], {
              font: "mono",
              size: TYPE.meta,
              lineHeight: 28,
            }),
          ];
        }),
        txt(M, 928, CW, 28, [{ text: copy.timeline.footer, color: "ink-3" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
        }),
      ],
    });
  }

  // ── 11 COMPARE · native ledger table + column summaries ─────────────────
  {
    const h = header({ title: copy.compare.title, eyebrow: copy.compare.eyebrow, meta: copy.compare.meta });
    const col1 = 216;
    const colW = (CW - col1) / 2; // 720
    const cell = (
      text: string,
      opts: { head?: boolean; mono?: boolean; color?: DeckColor; bold?: boolean; size?: number },
    ): TableCell => ({
      runs: [{ text, color: opts.color ?? (opts.head ? "ink" : "ink-2"), bold: opts.bold, size: opts.size }],
      font: opts.mono ? "mono" : "sans",
      color: opts.color ?? (opts.head ? "ink" : "ink-2"),
      size: opts.size ?? (opts.mono ? TYPE.meta : TYPE.small),
      bold: opts.bold ?? opts.head,
      fill: opts.head ? "surface-2" : "bg",
      border: opts.head ? 2 : 1,
      borderColor: opts.head ? "ink" : "line",
    });
    const table: TableEl = {
      t: "table",
      x: M,
      y: BODY_Y,
      w: CW,
      colWidths: [col1, colW, colW],
      rowHeight: 108,
      padX: 24,
      padY: 16,
      headerRows: 1,
      cells: [
        [
          cell(copy.compare.head[0], { head: true }),
          cell(copy.compare.head[1], { head: true, color: "ok" }),
          cell(copy.compare.head[2], { head: true, color: "danger" }),
        ],
        ...copy.compare.rows.map((r, i) => {
          const isResult = i === copy.compare.rows.length - 1;
          return [
            cell(r.step, { mono: true, color: "ink-3" }),
            cell(r.good, isResult ? { color: "ok", bold: true } : {}),
            cell(r.bad, isResult ? { color: "danger", bold: true } : {}),
          ];
        }),
      ],
    };
    push({
      kind: "对比",
      layout: "COMPARE",
      archetype: "comparison",
      surface: "paper",
      chrome: "default",
      notes: copy.compare.notes,
      title: h.title,
      els: [
        ...h.els,
        table,
        txt(
          M + col1,
          884,
          colW - 32,
          56,
          [
            { text: "→ ", color: "ok", bold: true },
            { text: copy.compare.summaryGood, color: "ink", bold: true },
          ],
          { font: "sans", size: TYPE.small, lineHeight: 32, valign: "middle" },
        ),
        txt(
          M + col1 + colW,
          884,
          colW,
          56,
          [
            { text: "→ ", color: "danger", bold: true },
            { text: copy.compare.summaryBad, color: "ink-2" },
          ],
          { font: "sans", size: TYPE.small, lineHeight: 32, valign: "middle" },
        ),
      ],
    });
  }

  // ── 12 QUOTE · golden-axis pull quote ───────────────────────────────────
  {
    const quoteTitle = txt(
      M,
      284,
      CW,
      184,
      [
        { text: copy.quote.line1, color: "ink", break: true },
        { text: copy.quote.line2Before, color: "ink" },
        { text: copy.quote.highlight, color: "ink", highlight: "highlight" },
        { text: copy.quote.line2After, color: "ink" },
      ],
      { font: "serif", size: TYPE.quote, weight: 600, lineHeight: 88 },
    );
    push({
      kind: "引用",
      layout: "QUOTE",
      archetype: "quote",
      surface: "paper",
      chrome: "default",
      notes: copy.quote.notes,
      title: quoteTitle,
      els: [
        txt(M, 168, 900, 28, eyebrowRuns(copy.quote.eyebrow, false), {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
          charSpacing: 0.08,
        }),
        rect(M, 248, 96, 6, { fill: "gold" }),
        txt(M, 504, 1400, 96, lines(copy.quote.sub, "ink-2"), {
          font: "serif",
          size: TYPE.lead,
          lineHeight: 48,
        }),
        oval(M, 668, 88, 88, { fill: "gold" }),
        txt(M, 668, 88, 88, [{ text: copy.quote.initial, color: "contrast" }], {
          font: "latin-serif",
          size: TYPE.sub,
          weight: 700,
          lineHeight: 48,
          align: "center",
          valign: "middle",
        }),
        txt(248, 672, 1100, 40, [{ text: copy.quote.author, color: "ink" }], {
          font: "sans",
          size: TYPE.body,
          weight: 600,
          lineHeight: 40,
        }),
        txt(248, 720, 1200, 32, [{ text: copy.quote.source, color: "ink-3" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
        }),
        rule(M, 836, 994, "line", 1),
        txt(M, 860, 1400, 28, [{ text: copy.quote.provenance, color: "ink-3" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
        }),
      ],
    });
  }

  // ── 13 CTA · next action + rollout list (φ) ─────────────────────────────
  {
    const lw = 994;
    const rx = 1174;
    const rw = 614;
    push({
      kind: "行动",
      layout: "CTA",
      archetype: "closing",
      surface: "paper",
      chrome: "default",
      notes: copy.cta.notes,
      title: txt(
        M,
        272,
        lw,
        232,
        [
          { text: copy.cta.titleLine1, color: "ink", break: true },
          { text: copy.cta.titleAccent, color: "accent" },
          { text: copy.cta.titleTail, color: "ink" },
        ],
        { font: "serif", size: TYPE.hero, weight: 700, lineHeight: 112 },
      ),
      els: [
        txt(M, 216, lw, 28, eyebrowRuns(copy.cta.eyebrow, false), {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
          charSpacing: 0.08,
        }),
        txt(M, 536, lw, 100, lines(copy.cta.lede, "ink-2"), {
          font: "sans",
          size: TYPE.body,
          lineHeight: 44,
        }),
        rect(M, 692, 336, 88, { fill: "gold", radius: 17, stamp: true, shadow: true }),
        txt(M, 692, 336, 88, [{ text: copy.cta.primary, color: "contrast" }], {
          font: "sans",
          size: TYPE.body,
          weight: 600,
          lineHeight: 40,
          align: "center",
          valign: "middle",
        }),
        rect(M + 364, 692, 336, 88, { fill: "surface", line: { color: "line", width: 2 }, radius: 17 }),
        txt(M + 364, 692, 336, 88, [{ text: copy.cta.secondary, color: "ink" }], {
          font: "sans",
          size: TYPE.small,
          weight: 500,
          lineHeight: 36,
          align: "center",
          valign: "middle",
        }),
        txt(M, 844, lw, 32, [{ text: copy.cta.footMeta, color: "ink-3" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
        }),
        rect(rx, 272, rw, 632, { fill: "surface", line: { color: "line", width: 1 }, radius: 17, optics: true }),
        txt(rx + 40, 316, rw - 80, 28, [{ text: copy.cta.sideTitle, color: "accent" }], {
          font: "mono",
          size: TYPE.meta,
          lineHeight: 28,
          charSpacing: 0.08,
        }),
        rule(rx + 40, 364, rw - 80, "line"),
        ...copy.cta.sideItems.flatMap((item, i): DeckEl[] => {
          const y = 404 + i * 112;
          return [
            txt(rx + 40, y, 48, 32, [{ text: pad2(i + 1), color: "accent" }], {
              font: "mono",
              size: TYPE.meta,
              weight: 700,
              lineHeight: 28,
            }),
            txt(rx + 96, y - 4, rw - 136, 44, [{ text: item, color: "ink" }], {
              font: "sans",
              size: TYPE.small,
              lineHeight: 32,
              valign: "top",
            }),
            rule(rx + 40, y + 76, rw - 80, "line", 1),
          ];
        }),
      ],
    });
  }
  push({
    kind: "结尾",
    layout: "END",
    archetype: "colophon",
    surface: "plate",
    chrome: "none",
    notes: copy.end.notes,
    title: txt(
      M,
      300,
      CW,
      240,
      [
        { text: "ZJDesign", color: "plate-ink", font: "latin-serif" },
        { text: ".", color: "brand-period", font: "latin-serif" },
      ],
      { font: "latin-serif", size: TYPE.display, weight: 700, lineHeight: 196, charSpacing: -0.02, valign: "middle" },
    ),
    els: [
      txt(M, 236, 1000, 28, eyebrowRuns(copy.end.eyebrow, true), {
        font: "mono",
        size: TYPE.meta,
        lineHeight: 28,
        charSpacing: 0.08,
      }),
      txt(M, 564, 1400, 52, [{ text: copy.end.closing, color: "plate-muted" }], {
        font: "serif",
        size: TYPE.lead,
        lineHeight: 48,
      }),
      rule(M, 668, CW, "plate-hairline", 1),
      txt(M, 712, 760, 28, [{ text: "LICENSE", color: "plate-faint" }], {
        font: "mono",
        size: TYPE.meta,
        lineHeight: 28,
        charSpacing: 0.12,
      }),
      txt(
        M,
        756,
        760,
        80,
        [
          { text: copy.end.license.replace(/^LICENSE · /, ""), color: "plate-ink", size: TYPE.small, break: true },
          { text: copy.end.pkgLine, color: "plate-muted", size: TYPE.small },
        ],
        { font: "mono", size: TYPE.small, lineHeight: 40 },
      ),
      txt(1040, 712, 748, 28, [{ text: copy.end.familyLabel, color: "plate-faint" }], {
        font: "mono",
        size: TYPE.meta,
        lineHeight: 28,
        charSpacing: 0.12,
        align: "right",
      }),
      txt(1040, 756, 748, 80, lines([copy.end.familyLine, copy.end.editionLine], "plate-muted"), {
        font: "mono",
        size: TYPE.meta,
        lineHeight: 36,
        align: "right",
      }),
    ],
  });

  if (specs.length !== LAYOUT_IDS.length || specs.some((s, i) => s.layout !== LAYOUT_IDS[i])) {
    throw new Error("deck template invariant: 14 layouts in canonical order");
  }

  // Bake native chrome at the end of els so SpecStage and PPTX share exact DOM/
  // shape order; slide.title renders last on top of any marker wash.
  return specs.map((spec, i) => ({ ...spec, els: [...spec.els, ...chromeEls(spec, i, specs.length)] }));
}

export interface CreateSlidesOptions {
  content?: DeckContentPreset;
  seed?: string;
}

/** Build all 14 slides for a content preset + seed. Pure and deterministic. */
export function createSlides(options: CreateSlidesOptions = {}): SlideSpec[] {
  const preset: DeckContentPreset = options.content ?? "brand";
  const seed = options.seed ?? DEFAULT_DECK_SEED;
  return buildSlides(DECK_CONTENT[preset] ?? DECK_CONTENT.brand, seed);
}

/** Default 14-layout spec — kept as a named export for existing consumers. */
export const SLIDES: SlideSpec[] = createSlides();
