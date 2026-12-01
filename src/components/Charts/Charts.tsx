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
        stroke="var(--accent)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export interface BarListProps {
  /** Ordered bars: label + normalized 0..1 weight */
  items: Array<{ label: string; weight: number }>;
  className?: string;
}

/** Minimal bar list (label + token bar): the dashboard list rhythm without
 *  a chart library. */
export function BarList({ items, className }: BarListProps) {
  const max = Math.max(...items.map((i) => i.weight), 0.000001);
  return (
    <ul className={cn("space-y-2", className)}>
      {items.map((item) => (
        <li className="flex items-center gap-3 text-sm" key={item.label}>
          <span className="w-32 shrink-0 truncate text-ink-2">{item.label}</span>
          <span className="h-4 min-w-0 flex-1 overflow-hidden rounded-full bg-surface-2">
            <span
              className="block h-full rounded-full bg-accent-strong transition-[width]"
              style={{ width: `${(item.weight / max) * 100}%` }}
            />
          </span>
          <span className="w-12 shrink-0 text-end font-mono text-xs tabular-nums text-ink-3">
            {item.weight.toLocaleString()}
          </span>
        </li>
      ))}
    </ul>
  );
}
