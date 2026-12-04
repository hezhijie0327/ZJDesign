import { cn } from "../../styles/index.ts";
import { makeChartScale } from "./series.ts";

export interface RangeLineProps {
  series: number[];
  /** Stroke class for the line; default the family accent */
  strokeClass?: string;
  /** Fill class for the body under the line; default accent-soft */
  areaClass?: string;
  className?: string;
}

/** Range line: a single-tone area + stroke for one series over a bounded
 *  window (the multi-range view beside SegmentLine). Sits absolutely
 *  inside a positioned container — ALWAYS wrap it in
 *  `<div className="relative h-32">` (or your own sized stage): bare, it
 *  fills the nearest positioned ancestor (usually the page). */
export function RangeLine({
  series,
  strokeClass = "stroke-accent",
  areaClass = "fill-accent-soft",
  className,
}: RangeLineProps) {
  const first = series[0];
  const last = series[series.length - 1];
  if (first === undefined || last === undefined || series.length < 2) {
    return null;
  }
  const { xPct, yPct } = makeChartScale(series);
  const line = series.map((v, i) => `${xPct(i).toFixed(2)},${yPct(v).toFixed(2)}`).join(" ");
  const firstY = yPct(first).toFixed(2);
  const lastY = yPct(last).toFixed(2);
  return (
    <svg
      aria-hidden="true"
      className={cn("absolute inset-0 h-full w-full", className)}
      preserveAspectRatio="none"
      viewBox="0 0 100 100"
    >
      <path className={areaClass} d={`M0 ${firstY} L${line} L100 ${lastY} L100 100 L0 100 Z`} />
      <polyline className={strokeClass} fill="none" points={line} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
