/** The family chart internals: the gold ladder and the shared projection.
 *  (Split out of the original Charts.tsx so each chart composes them.) */

/** The series ramp: `chart-gold` leads (slot 0, the primary chart line
 *  color), then the seven muted chart companions in slots 1..7, `accent-strong`
 *  at slot 8, `iris` at slot 9, and the accent + ink neutral for reference
 *  series (slots 10–11). Twelve slots keep multi-series and categorical
 *  charts distinguishable in every palette without a color input. */
export const CHART_SERIES = [
  "var(--chart-gold)",
  "var(--chart-blue)",
  "var(--chart-teal)",
  "var(--chart-rust)",
  "var(--chart-plum)",
  "var(--chart-green)",
  "var(--chart-slate)",
  "var(--chart-clay)",
  "var(--accent-strong)",
  "var(--chart-iris)",
  "var(--accent)",
  "var(--ink-3)",
] as const;

/** The sequential ramp for density surfaces (heatmaps, Tracker cells,
 *  weight strips): the secondary surface filling up to the fill accent.
 *  Interpolate in oklab between the two stops. */
export const CHART_HEAT = ["var(--surface-2)", "var(--accent-strong)"] as const;

/** Diverging pair (gains/losses, above/below): teal sinks, rust climbs. */
export const CHART_DIVERGING = { neg: "var(--chart-teal)", pos: "var(--chart-rust)" } as const;

/** Single-step density color on the `CHART_HEAT` sequential ramp (0..1 in,
 *  solid oklab mix out — never layered with extra element opacity). */
export function heatColor(value: number): string {
  const clamped = Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;
  return `color-mix(in oklab, ${CHART_HEAT[1]} ${Math.round(clamped * 100)}%, ${CHART_HEAT[0]})`;
}

/** Shared 0–100 SVG projection for the overlay charts: min→max mapped with
 *  an 8% bleed so strokes and endpoint labels never clip. `extra` values
 *  join the domain (a reference line) so overlays and polylines agree on
 *  the vertical mapping. Exported so callers can align their own overlay
 *  layers (crosshairs, reference lines, tags) with the chart components. */
export function makeChartScale(values: number[], extra: number[] = []) {
  const all = [...values, ...extra].filter((v) => Number.isFinite(v));
  const min = all.length > 0 ? Math.min(...all) : 0;
  const max = all.length > 0 ? Math.max(...all) : 1;
  const span = max - min || 1;
  return {
    xPct: (idx: number) => (values.length < 2 ? 0 : (idx / (values.length - 1)) * 100),
    yPct: (value: number) => ((max + span * 0.08 - value) / (span * 1.16)) * 100,
  };
}
