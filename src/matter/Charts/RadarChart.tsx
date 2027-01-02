import { cn } from "../../styles/cn.ts";
import { Legend } from "./Legend.tsx";
import { CHART_SERIES } from "./series.ts";

export interface RadarSeries {
  name: string;
  /** One value per axis, all normalized 0–1 (the caller owns the scale) */
  values: number[];
}

export interface RadarChartProps {
  /** Axis names (one per spoke) */
  axes: readonly string[];
  series: readonly RadarSeries[];
  className?: string;
  label: string;
}

/** RadarChart: the web — one polygon per series over the axis spokes,
 *  0–1 normalized values, with a shared `<Legend>` key. */
export function RadarChart({ axes, series, className, label }: RadarChartProps) {
  const cx = 50;
  const cy = 50;
  const r = 42;
  const spokePoint = (i: number, radius: number) => {
    const angle = (Math.PI * 2 * i) / Math.max(axes.length, 1) - Math.PI / 2;
    return { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) };
  };
  const spoke = (i: number, radius: number) => {
    const p = spokePoint(i, radius);
    return `${p.x.toFixed(2)},${p.y.toFixed(2)}`;
  };
  const rings = [0.25, 0.5, 0.75, 1];
  return (
    <div className={cn("flex flex-col items-center gap-4 sm:flex-row", className)}>
      <svg aria-label={label} className="h-56 w-56 max-w-full shrink-0" role="img" viewBox="0 0 100 100">
        {rings.map((ring) => (
          <polygon
            fill="none"
            key={ring}
            points={axes.map((_, i) => spoke(i, r * ring)).join(" ")}
            stroke="var(--line)"
            strokeWidth="0.5"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {axes.map((axis, i) => {
          const p = spokePoint(i, r);
          return (
            <line
              key={`${axis}-${i}`}
              stroke="var(--line)"
              strokeWidth="0.5"
              vectorEffect="non-scaling-stroke"
              x1={cx}
              x2={p.x}
              y1={cy}
              y2={p.y}
            />
          );
        })}
        {series.map((s, si) => (
          <polygon
            fill={CHART_SERIES[si % CHART_SERIES.length]}
            fillOpacity="0.18"
            key={s.name}
            points={s.values.map((v, i) => spoke(i, r * Math.max(0, Math.min(1, v)))).join(" ")}
            stroke={CHART_SERIES[si % CHART_SERIES.length]}
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          >
            <title>{s.name}</title>
          </polygon>
        ))}
      </svg>
      <div className="w-full max-w-56 min-w-0 sm:w-auto sm:min-w-24">
        <Legend
          className="flex-col items-start"
          items={series.map((s, si) => ({
            label: s.name,
            color: CHART_SERIES[si % CHART_SERIES.length],
          }))}
        />
        <p className="mt-2 border-t border-line/60 pt-2 break-words font-mono text-micro leading-relaxed text-ink-3">
          {axes.join(" · ")}
        </p>
      </div>
    </div>
  );
}
