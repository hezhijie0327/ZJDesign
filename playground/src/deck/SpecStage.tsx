// React renderer for the deck spec: SpecStage renders SlideSpec at fixed
// 1920×1080 design px, FitStage scales it to a 16:9 container, and
// SpecDeckPrintRoot renders all 14 slides into fixed 1280×720 print sheets
// (scale = 2/3) on physical white paper. Same SlideSpec + geometry helpers as
// lib/deckPptx.ts: text runs, rects, lines, tables, native images and charts.

import { useLayoutEffect, useRef, useState } from "react";
import {
  CHART_TICK_SIZE,
  CHART_TICKS,
  cellLineHeight,
  chartPlot,
  shapeRotate,
  tableMetrics,
  textLineHeight,
  textWeight,
} from "./grid.ts";
import { DECK_IMAGES } from "./plates.ts";
import { DECK_CSS, DECK_FONT_CSS, DECK_H, DECK_HEX, DECK_W } from "./tokens.ts";
import type {
  ChartEl,
  DeckColor,
  DeckEl,
  DeckRun,
  ImageEl,
  ShapeStyle,
  SlideSpec,
  TableCell,
  TableEl,
  TextEl,
} from "./types.ts";

const css = (c: DeckColor): string => DECK_CSS[c];
const fam = (f: keyof typeof DECK_FONT_CSS): string => DECK_FONT_CSS[f];

const paint = (c: DeckColor, alpha?: number): string =>
  alpha === undefined ? css(c) : `color-mix(in srgb, ${css(c)} ${100 - alpha}%, transparent)`;

const PRINT_STAGE_VARS = `
  --deck-bg: #ffffff;
  --deck-plate: #ffffff;
  --deck-plate-ink: var(--ink);
  --deck-plate-muted: var(--ink-2);
  --deck-plate-faint: var(--ink-3);
  --deck-plate-gold: var(--accent);
  --deck-plate-hairline: var(--line);
  --deck-ghost: var(--surface-2);
`;

function paperHygiene(scope: string): string {
  return `
${scope} .zj-spec-stage {
  ${PRINT_STAGE_VARS}
  background-color: #ffffff !important;
  background-image: none !important;
  box-shadow: none !important;
}
${scope} .zj-spec-stage,
${scope} .zj-spec-stage * {
  animation: none !important;
  transition: none !important;
  box-shadow: none !important;
  text-shadow: none !important;
}
${scope} .zj-spec-stage .paper-optics,
${scope} .zj-spec-stage .ink-stamp,
${scope} .zj-spec-stage [data-deck-shape] {
  background-image: none !important;
}
`;
}

export const SPEC_DECK_STYLE_ID = "zjs-spec-deck-css";

export const SPEC_DECK_CSS = `
@page zj-spec-deck { size: 1280px 720px; margin: 0; }

.zj-spec-stage {
  --deck-bg: var(--bg);
  --deck-plate: #${DECK_HEX.plate};
  --deck-plate-ink: #${DECK_HEX["plate-ink"]};
  --deck-plate-muted: #${DECK_HEX["plate-muted"]};
  --deck-plate-faint: #${DECK_HEX["plate-faint"]};
  --deck-plate-gold: var(--accent-strong);
  --deck-plate-hairline: #${DECK_HEX["plate-hairline"]};
  --deck-ghost: #${DECK_HEX.ghost};
}
.zj-spec-stage--plate {
  background-image: radial-gradient(
    150% 140% at 0% 0%,
    color-mix(in oklab, var(--light-specular) calc(var(--specular-k, 1) * 3.2%), transparent) 0%,
    transparent 72%
  );
}
.black .zj-spec-stage--plate {
  box-shadow: inset 0 0 0 1px var(--paper-rim);
}

.zj-spec-native-print { margin: 0; padding: 0; background: #ffffff; }
.zj-spec-sheet {
  position: relative;
  width: 1280px;
  height: 720px;
  margin: 0;
  padding: 0;
  overflow: hidden;
  background: #ffffff;
  break-inside: avoid;
  page-break-inside: avoid;
  break-after: page;
  page-break-after: always;
  page: zj-spec-deck;
}
.zj-spec-sheet:last-child { break-after: auto; page-break-after: auto; }
.zj-spec-sheet-scale {
  width: 1920px;
  height: 1080px;
  transform: scale(0.6666666666666666);
  transform-origin: top left;
}

@media screen {
  .zj-spec-native-print { display: none; }
}
@media print {
  html:has(> body > .zj-spec-native-print),
  body:has(> .zj-spec-native-print) {
    background: #ffffff !important;
    margin: 0 !important;
    padding: 0 !important;
  }
  body:has(> .zj-spec-native-print):not(.zjs-print-view) > *:not(.zj-spec-native-print) {
    display: none !important;
  }
${paperHygiene(".zj-spec-native-print")}
${paperHygiene("#zjs-print-view-root")}
}
${paperHygiene(".zjs-print-preview")}
`;

export function ensureSpecDeckCss(doc?: Document): HTMLStyleElement | null {
  const target = doc ?? (typeof document !== "undefined" ? document : undefined);
  if (!target) return null;
  const existing = target.getElementById(SPEC_DECK_STYLE_ID);
  if (existing instanceof HTMLStyleElement) return existing;
  const style = target.createElement("style");
  style.id = SPEC_DECK_STYLE_ID;
  style.textContent = SPEC_DECK_CSS;
  (target.head ?? target.documentElement).appendChild(style);
  return style;
}

function Runs({ runs }: { runs: DeckRun[] }) {
  const items = runs.map((r, i) => ({ key: `run-${i}-${r.text.slice(0, 24)}`, r }));
  return (
    <>
      {items.map(({ key, r }) => (
        <span
          key={key}
          style={{
            color: r.color ? css(r.color) : undefined,
            fontWeight: r.weight ?? (r.bold !== undefined ? (r.bold ? 700 : 400) : undefined),
            fontFamily: r.font ? fam(r.font) : undefined,
            fontSize: r.size,
            backgroundColor: r.highlight ? css(r.highlight) : undefined,
            boxDecorationBreak: r.highlight ? ("clone" as const) : undefined,
          }}
        >
          {r.text}
          {r.break ? <br /> : null}
        </span>
      ))}
    </>
  );
}

function TextBox({ e }: { e: TextEl }) {
  const size = e.size ?? 28;
  const color = e.color ?? "ink";
  return (
    <div
      data-deck-text=""
      style={{
        position: "absolute",
        left: e.x,
        top: e.y,
        width: e.w,
        height: e.h,
        transform: e.rotate ? `rotate(${e.rotate}deg)` : undefined,
        transformOrigin: "50% 50%",
      }}
    >
      <div
        style={{
          width: "100%",
          height: e.h,
          display: "flex",
          flexDirection: "column",
          justifyContent: e.valign === "middle" ? "center" : "flex-start",
        }}
      >
        <div
          data-deck-text-content=""
          style={{
            width: "100%",
            textAlign: e.align ?? "left",
            fontSize: size,
            fontWeight: textWeight(e),
            fontFamily: fam(e.font ?? "sans"),
            fontSynthesis: "weight",
            color: css(color),
            lineHeight: `${textLineHeight(e)}px`,
            letterSpacing: e.charSpacing !== undefined ? `${e.charSpacing}em` : undefined,
            whiteSpace: e.nowrap ? "nowrap" : "pre-wrap",
            overflowWrap: "break-word",
            wordBreak: "normal",
            lineBreak: "strict",
          }}
        >
          <Runs runs={e.runs} />
        </div>
      </div>
    </div>
  );
}

function LineBox({ el }: { el: Extract<DeckEl, { t: "line" }> }) {
  const vertical = el.w === 0 && el.h !== 0;
  return (
    <div
      data-deck-line=""
      aria-hidden="true"
      style={{
        position: "absolute",
        left: vertical ? el.x - el.width / 2 : el.x,
        top: vertical ? el.y : el.y - el.width / 2,
        width: vertical ? 0 : el.w,
        height: vertical ? el.h : 0,
        borderLeft: vertical ? `${el.width}px ${el.dash ? "dashed" : "solid"} ${css(el.color)}` : undefined,
        borderTop: vertical ? undefined : `${el.width}px ${el.dash ? "dashed" : "solid"} ${css(el.color)}`,
        transform: el.rotate ? `rotate(${el.rotate}deg)` : undefined,
        transformOrigin: "0 0",
      }}
    />
  );
}

function ChartSvg({ el }: { el: ChartEl }) {
  const { plotX, plotW, plotH, baseY, groupW } = chartPlot(el);
  const seriesCount = Math.max(1, el.series.length);
  const barSlot = groupW / seriesCount;
  const barW = barSlot * 0.68;
  const barOffset = (barSlot - barW) / 2;
  return (
    <svg
      data-deck-chart=""
      style={{ position: "absolute", left: el.x, top: el.y, overflow: "visible" }}
      width={el.w}
      height={el.h}
      role="img"
      aria-label={el.series.map((s) => s.name).join(" / ")}
    >
      {CHART_TICKS.map((f) => {
        const y = baseY - f * plotH;
        return (
          <g key={`grid-${f}`}>
            <line x1={plotX} x2={plotX + plotW} y1={y} y2={y} stroke={css("line")} strokeWidth={f === 0 ? 2 : 1} />
            <text
              x={plotX - 12}
              y={y + 7}
              textAnchor="end"
              style={{ fontFamily: fam("mono"), fontSize: CHART_TICK_SIZE, fill: css("ink-3") }}
            >
              {Math.round(f * el.max)}
            </text>
          </g>
        );
      })}
      {el.labels
        .map((label, g) => ({ label, g, key: `axis-${label}-${g}` }))
        .map(({ label, g, key }) => (
          <text
            key={key}
            x={plotX + groupW * (g + 0.5)}
            y={baseY + 36}
            textAnchor="middle"
            style={{ fontFamily: fam("mono"), fontSize: CHART_TICK_SIZE, fill: css("ink-3") }}
          >
            {label}
          </text>
        ))}
      {el.series
        .flatMap((s, si) =>
          s.values.map((v, g) => {
            const bh = Math.max(0, Math.min(plotH, (v / el.max) * plotH));
            const bx = plotX + groupW * g + barOffset + si * barSlot;
            return { key: `bar-${s.name}-${g}-${v}`, bx, bh, v, fill: css(s.color) };
          }),
        )
        .map(({ key, bx, bh, fill }) => (
          <rect key={key} x={bx} y={baseY - bh} width={barW} height={bh} fill={fill} />
        ))}
    </svg>
  );
}

function CellText({ cell }: { cell: TableCell }) {
  const items = cell.runs.map((r, i) => ({ key: `cell-run-${i}-${r.text.slice(0, 24)}`, r }));
  return (
    <>
      {items.map(({ key, r }) => (
        <span key={key}>
          <span
            style={{
              color: r.color ? css(r.color) : undefined,
              fontWeight: r.weight ?? (r.bold !== undefined ? (r.bold ? 700 : 400) : undefined),
              fontFamily: r.font ? fam(r.font) : undefined,
              fontSize: r.size,
            }}
          >
            {r.text}
          </span>
          {r.break ? <br /> : null}
        </span>
      ))}
    </>
  );
}

function TableBox({ el }: { el: TableEl }) {
  const { padX, padY } = tableMetrics(el);
  const headerRows = el.headerRows ?? 1;
  const cellStyle = (cell: TableCell) => ({
    padding: `${padY}px ${padX}px`,
    verticalAlign: "middle" as const,
    textAlign: cell.align ?? "left",
    borderBottom: (cell.border ?? 1) > 0 ? `${cell.border ?? 1}px solid ${css(cell.borderColor ?? "line")}` : "none",
    backgroundColor: cell.fill ? css(cell.fill) : undefined,
    color: css(cell.color ?? "ink-2"),
    fontWeight: cell.weight ?? (cell.bold ? 700 : 400),
    fontSize: cell.size ?? 24,
    fontFamily: fam(cell.font ?? "sans"),
    fontSynthesis: "weight" as const,
    lineHeight: `${cellLineHeight(cell)}px`,
    height: el.rowHeight,
    overflowWrap: "break-word" as const,
    wordBreak: "normal" as const,
    lineBreak: "strict" as const,
    boxSizing: "border-box" as const,
  });
  let colAcc = 0;
  const cols = el.colWidths.map((w) => {
    const offset = colAcc;
    colAcc += w;
    return { key: `col-${offset}-${w}`, w };
  });
  const rows = el.cells.map((cells, ri) => ({
    key: `row-${ri}-${cells.map((c) => c.runs.map((r) => r.text).join("")).join("|")}`,
    header: ri < headerRows,
    cells: cells.map((cell, ci) => ({ key: `cell-${ri}-${ci}`, cell })),
  }));
  const renderRow = (row: (typeof rows)[number]) =>
    row.header ? (
      <tr key={row.key} style={{ height: el.rowHeight }}>
        {row.cells.map(({ key, cell }) => (
          <th key={key} scope="col" style={cellStyle(cell)}>
            <CellText cell={cell} />
          </th>
        ))}
      </tr>
    ) : (
      <tr key={row.key} style={{ height: el.rowHeight }}>
        {row.cells.map(({ key, cell }) => (
          <td key={key} style={cellStyle(cell)}>
            <CellText cell={cell} />
          </td>
        ))}
      </tr>
    );
  return (
    <table
      data-deck-table=""
      style={{
        position: "absolute",
        left: el.x,
        top: el.y,
        width: el.w,
        borderCollapse: "separate",
        borderSpacing: 0,
        tableLayout: "fixed",
      }}
    >
      <colgroup>
        {cols.map((c) => (
          <col key={c.key} style={{ width: c.w }} />
        ))}
      </colgroup>
      <thead>{rows.filter((r) => r.header).map(renderRow)}</thead>
      <tbody>{rows.filter((r) => !r.header).map(renderRow)}</tbody>
    </table>
  );
}

function ImageBox({ el }: { el: ImageEl }) {
  const img = DECK_IMAGES[el.asset];
  return (
    <div
      data-deck-image-box=""
      style={{
        position: "absolute",
        left: el.x,
        top: el.y,
        width: el.w,
        height: el.h,
        overflow: "hidden",
        borderRadius: el.radius,
        border: el.line ? `${el.line.width}px solid ${css(el.line.color)}` : undefined,
        boxSizing: "border-box",
        boxShadow: el.shadow ? "var(--shadow-card)" : undefined,
        backgroundColor: css("surface-2"),
      }}
    >
      <img
        src={img.src}
        alt={el.alt}
        data-deck-image=""
        draggable={false}
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          objectFit: el.fit ?? "cover",
          objectPosition: "50% 50%",
        }}
      />
    </div>
  );
}

function El({ el }: { el: DeckEl }) {
  if (el.t === "text") return <TextBox e={el} />;
  if (el.t === "line") return <LineBox el={el} />;
  if (el.t === "chart") return <ChartSvg el={el} />;
  if (el.t === "table") return <TableBox el={el} />;
  if (el.t === "image") return <ImageBox el={el} />;

  const s = el as ShapeStyle & { x: number; y: number; w: number; h: number };
  const fill = s.fill ? paint(s.fill, s.alpha) : s.note ? css("paper") : undefined;
  const radius = el.t === "oval" ? 9999 : s.mark ? (s.radius ?? 3) : (s.radius ?? (s.note ? 10 : undefined));
  const border = s.line
    ? `${s.line.width}px ${s.line.dash ? "dashed" : "solid"} ${css(s.line.color)}`
    : s.note
      ? `1px solid ${css("line")}`
      : undefined;
  const classNames = [
    "zj-spec-shape",
    s.stamp ? "ink-stamp" : "",
    (s.optics || s.note) && !s.mark && !s.stamp ? "paper-optics" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div
      className={classNames || undefined}
      data-deck-shape={el.t}
      aria-hidden="true"
      style={{
        position: "absolute",
        left: s.x,
        top: s.y,
        width: s.w,
        height: s.h,
        backgroundColor: fill,
        border,
        borderRadius: radius,
        boxShadow: s.shadow && !s.mark ? "var(--shadow-card)" : undefined,
        transform: shapeRotate(s) ? `rotate(${shapeRotate(s)}deg)` : undefined,
        transformOrigin: "50% 50%",
      }}
    />
  );
}

/** One slide at fixed 1920×1080 design px (wrap in FitStage for fluid screen stages). */
export function SpecStage({
  slide,
  className,
}: {
  slide: SlideSpec;
  index?: number;
  total?: number;
  className?: string;
}) {
  useLayoutEffect(() => {
    ensureSpecDeckCss();
  }, []);
  const plate = slide.surface === "plate";
  const classes = [plate ? "zj-spec-stage zj-spec-stage--plate" : "zj-spec-stage paper-optics", className]
    .filter(Boolean)
    .join(" ");
  return (
    <div
      data-deck-canvas=""
      data-layout={slide.layout}
      data-surface={slide.surface}
      className={classes}
      style={{
        position: "relative",
        width: DECK_W,
        height: DECK_H,
        overflow: "hidden",
        backgroundColor: plate ? css("plate") : css("bg"),
        color: plate ? css("plate-ink") : css("ink"),
        fontFamily: fam("sans"),
      }}
    >
      {slide.els.map((el, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: spec elements are z-ordered positional layers
        <El key={`el-${i}-${el.t}-${el.x}-${el.y}`} el={el} />
      ))}
      {slide.title ? <El el={slide.title} /> : null}
    </div>
  );
}

/** FitStage: scales the 1920×1080 canvas to its container width (always 16:9). */
export function FitStage({
  slide,
  className,
}: {
  slide: SlideSpec;
  index?: number;
  total?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fitStage = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / DECK_W);
    };
    fitStage();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(fitStage);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", fitStage);
    return () => window.removeEventListener("resize", fitStage);
  }, []);
  return (
    <div
      ref={ref}
      className={className ? `w-full overflow-hidden ${className}` : "w-full overflow-hidden"}
      style={{ aspectRatio: "16 / 9", position: "relative", opacity: scale > 0 ? 1 : 0 }}
      data-fit-stage={slide.layout}
    >
      <div style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: DECK_W, height: DECK_H }}>
        <SpecStage slide={slide} />
      </div>
    </div>
  );
}

/** Bare 1280×720 sheet list (no display:none wrapper — safe to clone into printDocument). */
export function SpecPrintSheetList({ slides }: { slides: readonly SlideSpec[] }) {
  return (
    <>
      {slides.map((slide, i) => (
        <div className="zj-spec-sheet" data-print-sheet={slide.layout} key={slide.layout}>
          <div className="zj-spec-sheet-scale">
            <SpecStage slide={slide} index={i} total={slides.length} />
          </div>
        </div>
      ))}
    </>
  );
}
