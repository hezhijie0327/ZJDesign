import { cn } from "../../styles/cn.ts";
import { Legend } from "./Legend.tsx";
import { CHART_SERIES } from "./series.ts";
import { describeSlicePath } from "./sliceArc.ts";

export interface PieChartProps {
  /** Slices: label + value (share is computed); 0-value slices are dropped */
  data: Array<{ label: string; value: number }>;
  className?: string;
  /** Accessible label (what the chart shows) */
  label: string;
}

/** Minimal pie chart (the donut's solid sibling, `innerRadius = 0` on the
 *  shared slice geometry): filled wedges + `<Legend>` list with shares. */
export function PieChart({ data, className, label }: PieChartProps) {
  const slices = data.filter((d) => d.value > 0);
  const total = slices.reduce((sum, d) => sum + d.value, 0) || 1;
  let angle = -90; // 12 o'clock start, clockwise
  const wedges = slices.map((slice, i) => {
    const sweep = (slice.value / total) * 360;
    const d = describeSlicePath(50, 50, 42, 0, angle, sweep);
    angle += sweep;
    const pct = (slice.value / total) * 100;
    return (
      <path d={d} fill={CHART_SERIES[i % CHART_SERIES.length]} key={`${slice.label}-${i}`}>
        <title>{`${slice.label}: ${slice.value.toLocaleString()} (${pct.toFixed(1)}%)`}</title>
      </path>
    );
  });
  return (
    <div className={cn("flex items-center gap-6", className)}>
      <svg aria-label={label} className="size-36 shrink-0" role="img" viewBox="0 0 100 100">
        {wedges}
      </svg>
      <Legend
        className="min-w-0 flex-1 flex-col items-stretch gap-y-1.5"
        items={slices.map((slice, i) => ({
          label: slice.label,
          value: slice.value.toLocaleString(),
          hint: `${((slice.value / total) * 100).toFixed(0)}%`,
          color: CHART_SERIES[i % CHART_SERIES.length],
        }))}
      />
    </div>
  );
}
