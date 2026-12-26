// React preview of the deck spec: renders the same SlideSpec data the pptx
// exporter consumes, so the two never drift. Token keys resolve to CSS
// variables (light/dark/black cross-fade stays live); ink plates are fixed
// physical values. Geometry is design px scaled to the container width.

import { useLayoutEffect, useRef, useState } from "react";
import { DECK_CSS, DECK_FONT_CSS, DECK_H, DECK_W } from "./tokens.ts";
import type { DeckColor, DeckEl, DeckRun, ShapeStyle, SlideSpec, TextEl } from "./types.ts";

const css = (c: DeckColor) => DECK_CSS[c];
const fam = (f: keyof typeof DECK_FONT_CSS) => DECK_FONT_CSS[f];

const paint = (c: DeckColor, alpha?: number) =>
  alpha === undefined ? css(c) : `color-mix(in srgb, ${css(c)} ${100 - alpha}%, transparent)`;

function Runs({ runs }: { runs: DeckRun[] }) {
  return (
    <>
      {runs.map((r, i) => {
        const style = {
          color: r.color ? css(r.color) : undefined,
          fontWeight: r.bold ? 700 : undefined,
          fontFamily: r.font ? fam(r.font) : undefined,
          fontSize: r.size,
        };
        const key = `${i}-${r.text}`;
        const text = (
          <span key={key} style={style}>
            {r.text}
          </span>
        );
        const marked = r.highlight ? (
          <span key={`${key}-mark`} className="mark-highlight" style={style}>
            {r.text}
          </span>
        ) : (
          text
        );
        return r.break ? [marked, <br key={`${key}-br`} />] : marked;
      })}
    </>
  );
}

function shapeCss(s: ShapeStyle) {
  return {
    background: s.fill ? paint(s.fill, s.alpha) : undefined,
    border: s.line ? `${s.line.width}px ${s.line.dash ? "dashed" : "solid"} ${css(s.line.color)}` : undefined,
    borderRadius: s.radius ?? undefined,
    boxShadow: s.shadow ? "var(--shadow-card)" : undefined,
    transform: s.rotate ? `rotate(${s.rotate}deg)` : undefined,
  };
}

function El({ el }: { el: DeckEl }) {
  if (el.t === "text") {
    const e = el as TextEl;
    return (
      <div
        style={{
          position: "absolute",
          left: e.x,
          top: e.y,
          width: e.w,
          height: e.h,
          display: "flex",
          alignItems: e.valign === "middle" ? "center" : "flex-start",
          transform: e.rotate ? `rotate(${e.rotate}deg)` : undefined,
        }}
      >
        <div
          style={{
            width: "100%",
            textAlign: e.align ?? "left",
            fontSize: e.size,
            fontWeight: e.bold ? 700 : undefined,
            fontFamily: fam(e.font ?? "sans"),
            color: css(e.color ?? "ink"),
            lineHeight: e.lineHeight ? `${e.lineHeight}px` : 1.35,
            letterSpacing: e.charSpacing ? `${e.charSpacing}em` : undefined,
            whiteSpace: "pre-wrap",
          }}
        >
          <Runs runs={e.runs} />
        </div>
      </div>
    );
  }
  if (el.t === "line") {
    return (
      <div
        style={{
          position: "absolute",
          left: el.x,
          top: el.y,
          width: el.w || Math.max(el.width, 1),
          height: el.h || Math.max(el.width, 1),
          borderTop: el.h === 0 ? `${el.width}px ${el.dash ? "dashed" : "solid"} ${css(el.color)}` : undefined,
          borderLeft: el.h !== 0 ? `${el.width}px ${el.dash ? "dashed" : "solid"} ${css(el.color)}` : undefined,
          transform: el.rotate ? `rotate(${el.rotate}deg)` : undefined,
        }}
      />
    );
  }
  if (el.t === "chart") {
    const pad = { l: 64, b: 56, t: 16 };
    const plotW = el.w - pad.l - 16;
    const plotH = el.h - pad.t - pad.b;
    const baseY = pad.t + plotH;
    const groupW = plotW / el.labels.length;
    const barW = groupW / (el.series.length + 1);
    return (
      <svg style={{ position: "absolute", left: el.x, top: el.y }} width={el.w} height={el.h} role="img">
        <title>{el.labels.join(" / ")}</title>
        {[0, 0.25, 0.5, 0.75, 1].map((f) => {
          const y = baseY - f * plotH;
          return (
            <g key={`grid-${f}`}>
              <line
                x1={pad.l}
                x2={pad.l + plotW}
                y1={y}
                y2={y}
                stroke={css("line")}
                strokeWidth={f === 1 ? 1.5 : 1}
                strokeDasharray={f === 1 ? undefined : "3 7"}
              />
              <text
                key={`v${f}`}
                x={pad.l - 12}
                y={y + 7}
                textAnchor="end"
                style={{ fontFamily: fam("mono"), fontSize: 19, fill: css("ink-3") }}
              >
                {Math.round(f * el.max)}
              </text>
            </g>
          );
        })}
        {el.labels.map((label, g) => (
          <text
            key={label}
            x={pad.l + groupW * (g + 0.5)}
            y={baseY + 34}
            textAnchor="middle"
            style={{ fontFamily: fam("mono"), fontSize: 19, fill: css("ink-3") }}
          >
            {label}
          </text>
        ))}
        {el.series.map((s, si) =>
          s.values.map((v, g) => {
            const bh = (v / el.max) * plotH;
            const bx = pad.l + groupW * g + barW * (si + 0.5) + barW * 0.12;
            return (
              <rect
                key={`${s.name}-${v}-${bx}`}
                x={bx}
                y={baseY - bh}
                width={barW * 0.76}
                height={bh}
                rx={7}
                fill={css(s.color)}
              />
            );
          }),
        )}
      </svg>
    );
  }
  if (el.t === "table") {
    return (
      <table
        style={{
          position: "absolute",
          left: el.x,
          top: el.y,
          width: el.w,
          borderCollapse: "collapse",
          tableLayout: "fixed",
          fontFamily: fam("sans"),
          fontSize: 22,
          textAlign: "left",
        }}
      >
        <colgroup>
          {el.colWidths.map((w) => (
            <col key={`col-${w}`} style={{ width: w }} />
          ))}
        </colgroup>
        <tbody>
          {el.cells.map((row, ri) => (
            <tr key={row.map((c) => c.runs[0]?.text ?? "").join("|")}>
              {row.map((cell) => (
                <td
                  key={cell.runs[0]?.text ?? ""}
                  style={{
                    padding: "18px 30px",
                    verticalAlign: "top",
                    borderBottom: `${cell.border ?? 1}px solid ${ri === 0 ? css("ink-3") : css("line")}`,
                    color: cell.color ? css(cell.color) : undefined,
                    fontWeight: cell.bold ? 600 : undefined,
                    fontSize: cell.size,
                    fontFamily: cell.font ? fam(cell.font) : undefined,
                    lineHeight: 1.55,
                  }}
                >
                  <Runs runs={cell.runs} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  // rect / oval — with the paper-language looks (torn note, marker strip)
  if (el.t === "rect" && el.note) {
    return (
      <div
        className="paper-note paper-note--blank"
        style={{ position: "absolute", left: el.x, top: el.y, width: el.w, height: el.h, borderRadius: 6 }}
      />
    );
  }
  if (el.t === "rect" && el.mark) {
    return (
      <span
        className="marker-strip"
        style={{
          position: "absolute",
          display: "block",
          left: el.x,
          top: el.y,
          width: el.w,
          height: el.h,
          background: paint(el.fill ?? "soft", el.alpha),
          transform: `rotate(${el.rotate ?? -0.5}deg)`,
        }}
      />
    );
  }
  const s = el as ShapeStyle & { t: string; x: number; y: number; w: number; h: number };
  return (
    <div
      style={{
        position: "absolute",
        left: s.x,
        top: s.y,
        width: s.w,
        height: s.h,
        ...(el.t === "oval" ? { borderRadius: 9999 } : {}),
        ...shapeCss(s),
      }}
    />
  );
}

function Chrome({ slide, index, total }: { slide: SlideSpec; index: number; total: number }) {
  const plate = slide.surface === "plate";
  const brandColor = plate ? "plate-ink" : "ink";
  const dotColor = plate ? "plate-gold" : "gold";
  const tagColor = plate ? "plate-faint" : "ink-3";
  const pageColor = plate ? "plate-muted" : "ink-2";
  const ruleColor = plate ? "plate-hairline" : "line";
  if (slide.chrome === "none") {
    return (
      <div
        style={{
          position: "absolute",
          left: 132,
          right: 132,
          bottom: 44,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: fam("mono"),
          fontSize: 17,
          color: css(tagColor),
          pointerEvents: "none",
        }}
      >
        <span>{`LAYOUT · ${slide.layout}`}</span>
        <span
          style={{ color: css(pageColor) }}
        >{`${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`}</span>
      </div>
    );
  }
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 132,
          top: 56,
          whiteSpace: "nowrap",
          fontFamily: fam("latin-serif"),
          fontWeight: 600,
          fontSize: slide.chrome === "cover" ? 30 : 24,
          color: css(slide.chrome === "cover" ? "plate-ink" : brandColor),
          letterSpacing: "-0.01em",
        }}
      >
        ZJDesign<span style={{ color: plate ? css(dotColor) : "var(--brand-period)" }}>.</span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 132,
          right: 132,
          bottom: 44,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: fam("mono"),
          fontSize: 17,
          color: css(tagColor),
          pointerEvents: "none",
        }}
      >
        <span style={{ display: "inline-flex", alignItems: "center", gap: 14, letterSpacing: "0.08em" }}>
          <span aria-hidden style={{ width: 34, height: 1, background: css(ruleColor) }} />
          {`LAYOUT · ${slide.layout}`}
        </span>
        <span
          style={{ color: css(pageColor) }}
        >{`${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`}</span>
      </div>
    </>
  );
}

/** One slide at fixed 1920×1080 design px (no scaling — wrap in FitStage). */
export function SpecStage({ slide, index, total }: { slide: SlideSpec; index: number; total: number }) {
  const plate = slide.surface === "plate";
  return (
    <div
      data-deck-canvas
      className={plate ? "slide-plate" : undefined}
      style={{
        position: "relative",
        width: DECK_W,
        height: DECK_H,
        overflow: "hidden",
        background: plate ? DECK_CSS.plate : DECK_CSS.bg,
        color: plate ? DECK_CSS["plate-ink"] : DECK_CSS.ink,
        fontFamily: fam("sans"),
      }}
    >
      <Chrome slide={slide} index={index} total={total} />
      {slide.els.map((el) => (
        <El key={`${el.t}-${el.x}-${el.y}`} el={el} />
      ))}
      {slide.title ? <El el={slide.title} /> : null}
    </div>
  );
}

/** FitStage: scales the 1920×1080 canvas to its container width (16:9). */
export function FitStage({ slide, index, total }: { slide: SlideSpec; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / DECK_W);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="w-full overflow-hidden" style={{ aspectRatio: "16 / 9", opacity: scale ? 1 : 0 }}>
      <div style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: DECK_W, height: DECK_H }}>
        <SpecStage slide={slide} index={index} total={total} />
      </div>
    </div>
  );
}
