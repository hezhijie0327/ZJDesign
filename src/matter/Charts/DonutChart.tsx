import { cn } from "../../styles/cn.ts";
import { Legend } from "./Legend.tsx";
import { CHART_SERIES } from "./series.ts";
import { describeSlicePath } from "./sliceArc.ts";

export interface DonutChartProps {
  /** Slices: label + value (share is computed); 0-value slices are dropped */
  data: Array<{ label: string; value: number }>;
  /** Center headline (the total, a ratio) — the ring's middle slot */
  centerValue?: string;
  /** Caption under the center value */
  centerLabel?: string;
  className?: string;
  /** Accessible label (what the chart shows) */
  label: string;
}

/** Minimal donut chart (token ring + `<Legend>`): share-of-total at a glance
 *  — category mix, storage split, record-type distribution. Ring sectors
 *  ride the shared slice geometry (`innerRadius > 0`) on the gold ladder. */
export function DonutChart({ data, centerValue, centerLabel, className, label }: DonutChartProps) {
  const slices = data.filter((d) => d.value > 0);
  const total = slices.reduce((sum, d) => sum + d.value, 0) || 1;
  let angle = -90; // 12 o'clock start, clockwise
  const ring = slices.map((slice, i) => {
    const pct = (slice.value / total) * 100;
    const sweep = (slice.value / total) * 360;
    const d = describeSlicePath(21, 21, 18.9155, 12.9155, angle, sweep);
    angle += sweep;
    return (
      <path d={d} fill={CHART_SERIES[i % CHART_SERIES.length]} key={`${slice.label}-${i}`}>
        <title>{`${slice.label}: ${slice.value.toLocaleString()} (${pct.toFixed(1)}%)`}</title>
      </path>
    );
  });
  return (
    <div className={cn("flex items-center gap-6", className)}>
      <div aria-label={label} className="relative size-36 shrink-0" role="img">
        <svg className="block size-full" role="presentation" viewBox="0 0 42 42">
          {ring}
        </svg>
        {centerValue ? (
          <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
            <p className="font-mono text-lg font-semibold tabular-nums text-ink">{centerValue}</p>
            {centerLabel ? <p className="text-xs text-ink-3">{centerLabel}</p> : null}
          </div>
        ) : null}
      </div>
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
