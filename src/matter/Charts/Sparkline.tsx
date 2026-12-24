import { cn } from "../../styles/index.ts";

export interface SparklineProps {
  /** Numeric series (svg polyline, 0..100 viewBox) */
  data: number[];
  className?: string;
  /** Accessible label (the trend it shows) */
  label: string;
}

/** Minimal svg sparkline for dashboard tiles — no chart library, token
 *  stroke, scales the series into the 0..100 box. */
export function Sparkline({ data, label, className }: SparklineProps) {
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const span = max - min || 1;
  const step = 100 / Math.max(data.length - 1, 1);
  const points = data.map((v, i) => `${i * step},${100 - ((v - min) / span) * 90 - 5}`).join(" ");
  return (
    <svg
      aria-label={label}
      className={cn("h-12 w-full", className)}
      preserveAspectRatio="none"
      role="img"
      viewBox="0 0 100 100"
    >
      <polyline
        fill="none"
        points={points}
        stroke="var(--chart-gold)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
