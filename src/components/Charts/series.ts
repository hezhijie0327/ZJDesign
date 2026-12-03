/** The family chart internals: the gold ladder and the shared projection.
 *  (Split out of the original Charts.tsx so each chart composes them.) */

/** The series ramp: the family gold ladder on the light tier and the same
 *  tokens' dark adaptations — segments stay distinguishable in every
 *  palette without a color input. */
export const CHART_SERIES = [
  "var(--accent-strong)",
  "var(--accent)",
  "var(--accent-soft)",
  "var(--ink-3)",
  "var(--line)",
] as const;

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
