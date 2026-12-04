import { cn } from "../../styles/index.ts";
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
 *  0–1 normalized values (paper style: hairline web, gold fills at low
 *  opacity so overlaps stay readable). */
export function RadarChart({ axes, series, className, label }: RadarChartProps) {
  const cx = 50;
  const cy = 50;
  const r = 42;
  const spoke = (i: number, radius: number) => {
    const angle = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
    return `${(cx + radius * Math.cos(angle)).toFixed(2)},${(cy + radius * Math.sin(angle)).toFixed(2)}`;
  };
  const rings = [0.25, 0.5, 0.75, 1];
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <svg aria-label={label} className="h-56 w-56 max-w-full" role="img" viewBox="0 0 100 100">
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
        {axes.map((axis, i) => (
          <line
            key={axis}
            stroke="var(--line)"
            strokeWidth="0.5"
            vectorEffect="non-scaling-stroke"
            x1={cx}
            x2={spoke(i, r).split(",")[0]}
            y1={cy}
            y2={spoke(i, r).split(",")[1]}
          />
        ))}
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
      <ul className="min-w-24 space-y-1.5">
        {series.map((s, si) => (
          <li className="flex items-center gap-2 text-xs text-ink-2" key={s.name}>
            <span
              aria-hidden="true"
              className="inline-block size-2.5 rounded-full"
              style={{ background: CHART_SERIES[si % CHART_SERIES.length] }}
            />
            {s.name}
          </li>
        ))}
        <li className="mt-2 border-t border-line/60 pt-2 font-mono text-[10px] leading-relaxed text-ink-3">
          {axes.map((axis) => axis).join(" · ")}
        </li>
      </ul>
    </div>
  );
}
