import { cn } from "../../styles/index.ts";

export interface GaugeChartProps {
  /** Current reading 0–1 */
  value: number;
  /** Dial caption (the metric name) */
  label: string;
  /** Unit line under the number */
  unit?: string;
  /** Determistic tick count on the arc */
  ticks?: number;
  className?: string;
}

/** GaugeChart: the half-dial — a hairline arc with tick marks, the gold
 *  sweep covering the 0–1 reading, the serif value seated in the center.
 *  The meter face (API quota, disk use). */
export function GaugeChart({ value, label, unit, ticks = 10, className }: GaugeChartProps) {
  const v = Math.max(0, Math.min(1, value));
  const r = 40;
  // start at the left baseline (180°), sweep clockwise over the top to the
  // reading angle π(1-v) — the arc flags flip at the halfway point (SVG
  // large-arc), and frac=1 degenerates to the full semicircle path
  const arc = (frac: number) => {
    if (frac >= 0.999) {
      return `M ${(50 - r).toFixed(2)} 52 A ${r} ${r} 0 0 1 ${(50 + r).toFixed(2)} 52`;
    }
    const a1 = Math.PI * (1 - frac);
    const x1 = (50 + r * Math.cos(a1)).toFixed(2);
    const y1 = (52 - r * Math.sin(a1)).toFixed(2);
    // sweeping clockwise over the top from the left baseline: travel is
    // π·frac ≤ π, so the large-arc flag is always 0
    return `M ${(50 - r).toFixed(2)} 52 A ${r} ${r} 0 0 1 ${x1} ${y1}`;
  };
  return (
    <figure aria-label={label} className={cn("mx-auto w-56 max-w-full text-center", className)} role="img">
      <svg className="w-full" viewBox="0 0 100 58">
        <path d={arc(1)} fill="none" stroke="var(--line)" strokeLinecap="round" strokeWidth="6" />
        <path d={arc(v)} fill="none" stroke="var(--accent-strong)" strokeLinecap="round" strokeWidth="6" />
        {Array.from({ length: ticks + 1 }, (_, i) => {
          const angle = Math.PI - (Math.PI * i) / ticks;
          const x1 = 50 + (r - 7) * Math.cos(angle);
          const y1 = 52 - (r - 7) * Math.sin(angle);
          const x2 = 50 + (r - 10) * Math.cos(angle);
          const y2 = 52 - (r - 10) * Math.sin(angle);
          return (
            <line
              key={i}
              stroke="var(--ink-3)"
              strokeWidth="0.75"
              vectorEffect="non-scaling-stroke"
              x1={x1}
              x2={x2}
              y1={y1}
              y2={y2}
            />
          );
        })}
      </svg>
      <p className="-mt-8 font-serif text-2xl font-bold tabular-nums text-ink">{Math.round(v * 100)}%</p>
      <p className="mt-1 font-mono text-[11px] text-ink-3">
        {label}
        {unit ? ` · ${unit}` : ""}
      </p>
    </figure>
  );
}
