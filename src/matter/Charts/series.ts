/** The family chart internals: the gold ladder and the shared projection.
 *  (Split out of the original Charts.tsx so each chart composes them.) */

/** The series ramp: gold leads, then the nine muted chart companions
 *  (blue / teal / rust / plum / green / slate / gold / clay / iris — all
 *  registered in tokens.css with dark-tier lifts), then the accent + the
 *  ink neutral for reference series. Twelve slots keep multi-series and
 *  categorical charts distinguishable in every palette without a color
 *  input. */
export const CHART_SERIES = [
  "var(--accent-strong)",
  "var(--chart-blue)",
  "var(--chart-teal)",
  "var(--chart-rust)",
  "var(--chart-plum)",
  "var(--chart-green)",
  "var(--chart-slate)",
  "var(--chart-gold)",
  "var(--chart-clay)",
  "var(--chart-iris)",
  "var(--accent)",
  "var(--ink-3)",
] as const;

/** The sequential ramp for density surfaces (heatmaps, Tracker cells,
 *  weight strips): the secondary surface filling up to the fill accent.
 *  Interpolate in oklab between the two stops. */
export const CHART_HEAT = ["var(--surface-2)", "var(--accent-strong)"] as const;

/** The diverging pair (gains/losses, above/below): teal sinks, rust
 *  climbs — both reuse existing companions, no extra tokens. */
export const CHART_DIVERGING = { neg: "var(--chart-teal)", pos: "var(--chart-rust)" } as const;

/** Shared 0–100 SVG projection for the overlay charts: min→max mapped with
 *  an 8% bleed so strokes and endpoint labels never clip. `extra` values
 *  join the domain (a reference line) so overlays and polylines agree on
 *  the vertical mapping. Exported so callers can align their own overlay
 *  layers (crosshairs, reference lines, tags) with the chart components. */
export function makeChartScale(values: number[], extra: number[] = []) {
  const all = [...values, ...extra];
  const min = Math.min(...all);
  const max = Math.max(...all);
  const span = max - min || 1;
  return {
    xPct: (idx: number) => (values.length < 2 ? 0 : (idx / (values.length - 1)) * 100),
    yPct: (value: number) => ((max + span * 0.08 - value) / (span * 1.16)) * 100,
  };
}
