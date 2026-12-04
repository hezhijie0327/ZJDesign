import { cn } from "../../styles/index.ts";
import { makeChartScale } from "./series.ts";

export interface SegmentLineProps {
  series: number[];
  /** The reference the segments color against */
  reference: number;
  /** Stroke classes per side; defaults to the family ok/danger tokens.
   *  Locale conventions that flip the reading (zh red-up) pass the classes
   *  swapped. */
  bullStroke?: string;
  bearStroke?: string;
  className?: string;
}

/** Segment line (Yahoo style): the series drawn as connected runs, stroked
 *  in the bullish class above the reference and the bearish one below —
 *  one line, two readings. Sits absolutely inside a positioned container
 *  (an overlay layer, like the grid lines behind it) — ALWAYS wrap it in
 *  `<div className="relative h-32">` (or your own sized stage): bare, it
 *  fills the nearest positioned ancestor (usually the page). */
export function SegmentLine({
  series,
  reference,
  bullStroke = "stroke-ok",
  bearStroke = "stroke-danger",
  className,
}: SegmentLineProps) {
  const { xPct, yPct } = makeChartScale(series, [reference]);

  const runs: Array<{ above: boolean; points: string[] }> = [];
  let current: { above: boolean; points: string[] } | null = null;
  series.forEach((v, i) => {
    const above = v >= reference;
    const point = `${xPct(i).toFixed(2)},${yPct(v).toFixed(2)}`;
    if (current && current.above === above) {
      current.points.push(point);
      return;
    }
    // start the new run from the previous run's last point so the line
    // stays connected across the reference
    const previous = current?.points[current.points.length - 1];
    current = { above, points: previous ? [previous, point] : [point] };
    runs.push(current);
  });

  // runs alternate above/below strictly, so the index IS the stable identity
  return (
    <svg
      aria-hidden="true"
      className={cn("absolute inset-0 h-full w-full", className)}
      preserveAspectRatio="none"
      viewBox="0 0 100 100"
    >
      {runs.map((run) => (
        <polyline
          className={run.above ? bullStroke : bearStroke}
          fill="none"
          key={run.points.join(" ")}
          points={run.points.join(" ")}
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
