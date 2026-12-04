import { cn } from "../../styles/index.ts";
import { CHART_SERIES } from "./series.ts";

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

/** Minimal donut chart (token ring + inline legend): share-of-total at a
 *  glance — category mix, storage split, record-type distribution. Zero
 *  chart library; slices sit on a stroke-dasharray circle with the family
 *  gold ladder (CHART_SERIES). */
export function DonutChart({ data, centerValue, centerLabel, className, label }: DonutChartProps) {
  const slices = data.filter((d) => d.value > 0);
  const total = slices.reduce((sum, d) => sum + d.value, 0) || 1;
  // circumference 100 (r 15.9155 in a 42-box) — dasharray units ARE percent
  let offset = 25; // start at 12 o'clock (dasharray runs from 3 o'clock)
  const ring = slices.map((slice, i) => {
    const pct = (slice.value / total) * 100;
    const dash = `${pct} ${100 - pct}`;
    const dashoffset = offset;
    offset -= pct;
    return (
      <circle
        className="transition-all"
        cx="21"
        cy="21"
        fill="none"
        key={slice.label}
        r="15.9155"
        stroke={CHART_SERIES[i % CHART_SERIES.length]}
        strokeDasharray={dash}
        strokeDashoffset={dashoffset}
        strokeWidth="6"
      >
        <title>{`${slice.label}: ${slice.value.toLocaleString()} (${pct.toFixed(1)}%)`}</title>
      </circle>
    );
  });
  return (
    <div className={cn("flex items-center gap-6", className)}>
      <div className="relative size-36 shrink-0" role="img" aria-label={label}>
        <svg role="presentation" viewBox="0 0 42 42">
          <circle cx="21" cy="21" fill="none" r="15.9155" stroke="var(--surface-2)" strokeWidth="6" />
          {ring}
        </svg>
        {centerValue ? (
          <div className="absolute inset-0 grid place-content-center text-center">
            <p className="font-mono text-lg font-semibold tabular-nums text-ink">{centerValue}</p>
            {centerLabel ? <p className="text-[11px] text-ink-3">{centerLabel}</p> : null}
          </div>
        ) : null}
      </div>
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
