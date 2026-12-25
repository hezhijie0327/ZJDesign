import { cn } from "../../styles/cn.ts";
import { ChartGrid } from "./ChartGrid.tsx";
import { Legend } from "./Legend.tsx";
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
 *  the group riding the CHART_SERIES ladder. `preserveAspectRatio="none"`
 *  stretches marks to full width while visible axis labels render in a
 *  crisp HTML row below (never stretched by the SVG viewBox). */
export function BarChart({ labels, series, className, label }: BarChartProps) {
  const max = Math.max(1, ...series.flatMap((s) => s.values));
  const groupGap = 4;
  const barW = 100 / Math.max(labels.length, 1);
  const n = Math.max(series.length, 1);
  const innerW = Math.max(barW - groupGap, 0);
  const w = innerW / n;
  return (
    <div className={cn("min-w-0", className)}>
      {series.length > 1 ? (
        <Legend
          className="mb-2"
          items={series.map((s, si) => ({
            label: s.name,
            color: CHART_SERIES[si % CHART_SERIES.length],
          }))}
        />
      ) : null}
      <svg aria-label={label} className="h-56 w-full" preserveAspectRatio="none" role="img" viewBox="0 0 100 100">
        <ChartGrid baselineY={98} />
        {labels.map((labelText, gi) => (
          <g key={`${labelText}-${gi}`}>
            {series.map((s, si) => {
              const v = s.values[gi] ?? 0;
              const h = Math.max((Math.max(0, v) / max) * 88, v > 0 ? 0.6 : 0);
              return (
                <rect
                  fill={CHART_SERIES[si % CHART_SERIES.length]}
                  height={h}
                  key={`${s.name}-${gi}`}
                  width={Math.max(w - 0.8, 0.4)}
                  x={gi * barW + (barW - innerW) / 2 + si * w}
                  y={98 - h}
                >
                  <title>{`${labelText} · ${s.name}: ${v}`}</title>
                </rect>
              );
            })}
          </g>
        ))}
      </svg>
      {labels.length > 0 ? (
        <div className="mt-1 flex gap-1 font-mono text-xs text-ink-3">
          {labels.map((labelText, i) => (
            <span className="min-w-0 flex-1 truncate text-center" key={`${labelText}-${i}`}>
              {labelText}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
