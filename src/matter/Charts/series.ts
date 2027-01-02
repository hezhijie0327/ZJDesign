/** The family chart internals: the gold ladder and the shared projection.
 *  (Split out of the original Charts.tsx so each chart composes them.) */

/** The series ramp: 10 chromatic slots then 2 neutral reference slots.
 *  Slot 0 leads with `chart-gold` (deep antique gold, >5:1 on paper) and slot 8 is
 *  `accent-strong`; slots 1–7 and 10 draw the remaining mineral pigments in a
 *  prefix-optimized order so EVERY 2..10 series subset stays pairwise separated
 *  in OKLab (light & dark) and adjacent slices never collide on pie/donut rings.
 *  Slots 9–12 (`ink-3`, `slate`, `ink-2` at indices 9, 10, 11) add a muted secondary
 *  plus two neutral reference tones without placing two grays side by side, and
 *  never route text-only `--accent` into large fills. */
export const CHART_SERIES = [
  "var(--chart-gold)",
  "var(--chart-iris)",
  "var(--chart-green)",
  "var(--chart-rust)",
  "var(--chart-teal)",
  "var(--chart-plum)",
  "var(--chart-clay)",
  "var(--chart-blue)",
  "var(--accent-strong)",
  "var(--ink-3)",
  "var(--chart-slate)",
  "var(--ink-2)",
] as const;

/** The sequential ramp for density surfaces (heatmaps, Tracker cells,
 *  weight strips): the secondary surface filling up to the fill accent.
 *  Interpolate in oklab between the two stops. */
export const CHART_HEAT = ["var(--surface-2)", "var(--accent-strong)"] as const;

/** Diverging pair (gains/losses, above/below): teal sinks, rust climbs. */
export const CHART_DIVERGING = { neg: "var(--chart-teal)", pos: "var(--chart-rust)" } as const;

/** Single-step density color on the `CHART_HEAT` sequential ramp (0..1 in,
 *  solid oklab mix out — never layered with extra element opacity). */
const HEAT_PHI_EXPONENT = 1.618034;

export function heatColor(value: number): string {
  const clamped = Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;
  // Golden-ratio response curve (t^φ): gentle paper warmth at low densities, rich amber depth near 1
  const curved = clamped ** HEAT_PHI_EXPONENT;
  return `color-mix(in oklab, ${CHART_HEAT[1]} ${Math.round(curved * 100)}%, ${CHART_HEAT[0]})`;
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
