import { cn } from "../../styles/index.ts";

export interface AreaChartProps {
  /** Numeric series (svg area, 0..100 viewBox) */
  data: number[];
  className?: string;
  /** Accessible label (the trend it shows) */
  label: string;
}

/** Minimal area chart (the sparkline with a filled body): single-series
 *  trend over a bounded window — request volume, stream rate. The fill is
 *  the soft accent tier so the stroke stays legible on top. */
export function AreaChart({ data, label, className }: AreaChartProps) {
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const span = max - min || 1;
  const step = 100 / Math.max(data.length - 1, 1);
  const points = data.map((v, i) => `${(i * step).toFixed(2)},${(100 - ((v - min) / span) * 90 - 5).toFixed(2)}`);
  const area = `0,100 ${points.join(" ")} 100,100`;
  return (
    <svg
      aria-label={label}
      className={cn("h-12 w-full", className)}
      preserveAspectRatio="none"
      role="img"
      viewBox="0 0 100 100"
    >
      <polygon fill="var(--accent-soft)" points={area} />
      <polyline
        fill="none"
        points={points.join(" ")}
        stroke="var(--chart-gold)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
