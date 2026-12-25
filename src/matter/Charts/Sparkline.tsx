import { cn } from "../../styles/cn.ts";

export type SparklineVariant = "line" | "area" | "bars";

export interface SparklineProps {
  /** Numeric series (svg marks on a 0..100 viewBox) */
  data: number[];
  className?: string;
  /** Accessible label (the trend it shows) */
  label: string;
  /** "line" (default polyline), "area" (polyline + soft accent polygon fill),
   *  or "bars" (micro vertical bars on the shared scale) */
  variant?: SparklineVariant;
}

/** Minimal svg sparkline for dashboard tiles — no chart library, token
 *  stroke/fill on the 0..100 box. `line` (default), `area` and `bars` share
 *  ONE geometry/scale renderer (AreaChart and DataBars delegate here). */
export function Sparkline({ data, label, className, variant = "line" }: SparklineProps) {
  const max = variant === "bars" ? Math.max(...data, 0.0001) : Math.max(...data, 1);
  const min = variant === "bars" ? Math.min(0, ...data) : Math.min(...data, 0);
  const span = max - min || 1;
  const step = 100 / Math.max(data.length - 1, 1);
  const points = data.map((v, i) => `${(i * step).toFixed(2)},${(100 - ((v - min) / span) * 90 - 5).toFixed(2)}`);

  if (variant === "bars") {
    const n = Math.max(data.length, 1);
    const slot = 100 / n;
    const barW = Math.max(slot * 0.62, 0.6);
    return (
      <svg
        aria-label={label}
        className={cn("h-12 w-full", className)}
        preserveAspectRatio="none"
        role="img"
        viewBox="0 0 100 100"
      >
        {data.map((v, i) => {
          const ratio = Math.max(0, Math.min(1, (v - min) / span));
          const h = ratio * 100;
          return (
            <rect
              fill="var(--accent-strong)"
              height={h}
              key={`bar-${i}`}
              width={barW}
              x={i * slot + (slot - barW) / 2}
              y={100 - h}
            />
          );
        })}
      </svg>
    );
  }

  const joined = points.join(" ");
  return (
    <svg
      aria-label={label}
      className={cn("h-12 w-full", className)}
      preserveAspectRatio="none"
      role="img"
      viewBox="0 0 100 100"
    >
      {variant === "area" ? <polygon fill="var(--accent-soft)" points={`0,100 ${joined} 100,100`} /> : null}
      <polyline
        fill="none"
        points={joined}
        stroke="var(--chart-gold)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={variant === "area" ? 2.5 : 3}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
