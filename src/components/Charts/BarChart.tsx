import { cn } from "../../styles/index.ts";
import { CHART_SERIES } from "./series.ts";

export interface BarSeries {
  name: string;
  values: number[];
}

export interface BarChartProps {
  /** One bar-group per label; multiple series group within the label */
  labels: readonly string[];
  series: readonly BarSeries[];
  className?: string;
  label: string;
}

/** BarChart: the vertical bar groups — one group per label, series within
 *  the group riding the CHART_SERIES ladder, values as hover titles. The
 *  clean count face for categorical comparison. */
export function BarChart({ labels, series, className, label }: BarChartProps) {
  const max = Math.max(1, ...series.flatMap((s) => s.values));
  const groupGap = 4;
  const barW = 100 / Math.max(labels.length, 1);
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
      {labels.map((labelText, gi) => {
        const innerW = barW - (groupGap * 2) / 1;
        const n = series.length;
        const w = innerW / n;
        return (
          <g key={labelText}>
            {series.map((s, si) => {
              const v = s.values[gi] ?? 0;
              const h = (v / max) * 88;
              return (
                <rect
                  fill={CHART_SERIES[si % CHART_SERIES.length]}
                  height={Math.max(h, 0.5)}
                  key={s.name}
                  rx="1"
                  width={Math.max(w - 1, 0.8)}
                  x={gi * barW + groupGap / 2 + si * w}
                  y={98 - h}
                >
                  <title>{`${labelText} · ${s.name}: ${v}`}</title>
                </rect>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
