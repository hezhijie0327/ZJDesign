import { Legend } from "./Legend.tsx";
import type { ScatterPlotDot } from "./ScatterPlot.tsx";
import { ScatterPlot } from "./ScatterPlot.tsx";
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
 *  CHART_SERIES ladder, `<Legend>` for multi-series, HTML axis captions. */
export function ScatterChart({ series, xLabel, yLabel, className, label }: ScatterChartProps) {
  const dots: ScatterPlotDot[] = series.flatMap((s, si) =>
    s.points.map((p) => ({
      x: p.x,
      y: p.y,
      color: CHART_SERIES[si % CHART_SERIES.length],
      title: `${s.name}${p.name ? ` · ${p.name}` : ""}: (${p.x}, ${p.y})`,
    })),
  );
  return (
    <div className="min-w-0">
      {series.length > 1 ? (
        <Legend
          className="mb-2"
          items={series.map((s, si) => ({
            label: s.name,
            color: CHART_SERIES[si % CHART_SERIES.length],
          }))}
        />
      ) : null}
      <ScatterPlot label={label} points={dots} svgClassName={className} xLabel={xLabel} yLabel={yLabel} />
    </div>
  );
}
