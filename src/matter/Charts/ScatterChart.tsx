import { cn } from "../../styles/index.ts";
import { CHART_SERIES } from "./series.ts";

export interface ScatterPoint {
  x: number;
  y: number;
  /** Point label (hover title) */
  name?: string;
}

export interface ScatterSeries {
  name: string;
  points: readonly ScatterPoint[];
}

export interface ScatterChartProps {
  series: readonly ScatterSeries[];
  /** Axis captions */
  xLabel?: string;
  yLabel?: string;
  className?: string;
  label: string;
}

/** ScatterChart: the dot cloud — one dot per (x,y), series colors from the
 *  CHART_SERIES ladder, hover names each dot. The correlation face. */
export function ScatterChart({ series, xLabel, yLabel, className, label }: ScatterChartProps) {
  const all = series.flatMap((s) => s.points);
  const xs = all.map((p) => p.x);
  const ys = all.map((p) => p.y);
  const xMin = Math.min(...xs);
  const xMax = Math.max(...xs);
  const yMin = Math.min(...ys);
  const yMax = Math.max(...ys);
  const xSpan = xMax - xMin || 1;
  const ySpan = yMax - yMin || 1;
  const px = (x: number) => 4 + ((x - xMin) / xSpan) * 92;
  const py = (y: number) => 96 - 4 - ((y - yMin) / ySpan) * 88;
  return (
    <svg aria-label={label} className={cn("h-56 w-full", className)} role="img" viewBox="0 0 100 100">
      <line stroke="var(--line)" strokeWidth="0.75" vectorEffect="non-scaling-stroke" x1="2" x2="98" y1="94" y2="94" />
      <line stroke="var(--line)" strokeWidth="0.75" vectorEffect="non-scaling-stroke" x1="2" x2="2" y1="6" y2="94" />
      {series.map((s, si) =>
        s.points.map((p, pi) => (
          <circle
            cx={px(p.x)}
            cy={py(p.y)}
            fill={CHART_SERIES[si % CHART_SERIES.length]}
            fillOpacity="0.8"
            key={`${s.name}-${pi}`}
            r="1.6"
          >
            <title>{`${s.name}${p.name ? ` · ${p.name}` : ""}: (${p.x}, ${p.y})`}</title>
          </circle>
        )),
      )}
      {xLabel ? (
        <text fill="var(--ink-3)" fontSize="4" textAnchor="end" x="98" y="99">
          {xLabel}
        </text>
      ) : null}
      {yLabel ? (
        <text fill="var(--ink-3)" fontSize="4" x="3" y="5">
          {yLabel}
        </text>
      ) : null}
    </svg>
  );
}
