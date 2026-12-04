import { cn } from "../../styles/index.ts";
import { CHART_SERIES } from "./series.ts";

export interface PieChartProps {
  /** Slices: label + value (share is computed); 0-value slices are dropped */
  data: Array<{ label: string; value: number }>;
  className?: string;
  /** Accessible label (what the chart shows) */
  label: string;
}

/** Minimal pie chart (the donut's solid sibling): filled wedges from the
 *  center, same gold ladder and legend rhythm. */
export function PieChart({ data, className, label }: PieChartProps) {
  const slices = data.filter((d) => d.value > 0);
  const total = slices.reduce((sum, d) => sum + d.value, 0) || 1;
  const CX = 50;
  const CY = 50;
  const R = 42;
  let angle = -90; // 12 o'clock start, clockwise
  const wedges = slices.map((slice, i) => {
    const sweep = (slice.value / total) * 360;
    const a0 = (angle * Math.PI) / 180;
    const a1 = ((angle + sweep) * Math.PI) / 180;
    angle += sweep;
    const x0 = CX + R * Math.cos(a0);
    const y0 = CY + R * Math.sin(a0);
    const x1 = CX + R * Math.cos(a1);
    const y1 = CY + R * Math.sin(a1);
    const large = sweep > 180 ? 1 : 0;
    return (
      <path
        className="transition-all"
        d={`M ${CX} ${CY} L ${x0.toFixed(2)} ${y0.toFixed(2)} A ${R} ${R} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`}
        fill={CHART_SERIES[i % CHART_SERIES.length]}
        key={slice.label}
      >
        <title>{`${slice.label}: ${slice.value.toLocaleString()} (${((slice.value / total) * 100).toFixed(1)}%)`}</title>
      </path>
    );
  });
  return (
    <div className={cn("flex items-center gap-6", className)}>
      <svg className="size-36 shrink-0" aria-label={label} role="img" viewBox="0 0 100 100">
        {wedges}
      </svg>
      <ul className="min-w-0 flex-1 space-y-1.5">
        {slices.map((slice, i) => {
          const pct = (slice.value / total) * 100;
          return (
            <li className="flex items-center gap-2 text-sm" key={slice.label}>
              <span
                aria-hidden="true"
                className="size-2.5 shrink-0 rounded-full"
                style={{ background: CHART_SERIES[i % CHART_SERIES.length] }}
              />
              <span className="min-w-0 flex-1 truncate text-ink-2">{slice.label}</span>
              <span className="font-mono text-xs tabular-nums text-ink">{slice.value.toLocaleString()}</span>
              <span className="w-11 text-end font-mono text-xs tabular-nums text-ink-3">{pct.toFixed(0)}%</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
