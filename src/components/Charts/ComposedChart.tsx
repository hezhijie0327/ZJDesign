import { cn } from "../../styles/index.ts";
import { CHART_SERIES, makeChartScale } from "./series.ts";

export interface ComposedChartProps {
  labels: readonly string[];
  /** Bar series (drawn first, the ground) */
  bars: readonly { name: string; values: number[] }[];
  /** Line series (drawn over the bars) */
  lines: readonly { name: string; values: number[] }[];
  className?: string;
  label: string;
}

/** ComposedChart: bars as the ground, lines over them — volume bars with
 *  the trend line on top, one shared domain. The volume-vs-rate face. */
export function ComposedChart({ labels, bars, lines, className, label }: ComposedChartProps) {
  const all = [...bars.flatMap((s) => s.values), ...lines.flatMap((s) => s.values)];
  const scale = makeChartScale(all);
  const points = labels.length;
  const xPct = (i: number) => (points < 2 ? 0 : (i / (points - 1)) * 100);
  const barW = 100 / Math.max(points, 1);
  const maxBar = Math.max(1, ...bars.flatMap((s) => s.values));
  return (
    <svg aria-label={label} className={cn("h-56 w-full", className)} role="img" viewBox="0 0 100 100">
      {[0, 25, 50, 75].map((y) => (
        <line
          key={y}
          stroke="var(--line)"
          strokeDasharray="2 3"
          strokeWidth="0.5"
          vectorEffect="non-scaling-stroke"
          x1="0"
          x2="100"
          y1={y}
          y2={y}
        />
      ))}
      <line stroke="var(--line)" strokeWidth="0.75" vectorEffect="non-scaling-stroke" x1="0" x2="100" y1="98" y2="98" />
      {bars.map((s, si) =>
        s.values.map((v, i) => (
          <rect
            fill={CHART_SERIES[si % CHART_SERIES.length]}
            height={(v / maxBar) * 88}
            key={`${s.name}-${i}`}
            opacity="0.55"
            rx="1"
            width={Math.max(barW - 3, 1)}
            x={i * barW + 1.5}
            y={98 - (v / maxBar) * 88}
          >
            <title>{`${labels[i]} · ${s.name}: ${v}`}</title>
          </rect>
        )),
      )}
      {lines.map((s, si) => (
        <polyline
          fill="none"
          key={s.name}
          points={s.values.map((v, i) => `${xPct(i).toFixed(2)},${scale.yPct(v).toFixed(2)}`).join(" ")}
          stroke={CHART_SERIES[(si + bars.length) % CHART_SERIES.length]}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
