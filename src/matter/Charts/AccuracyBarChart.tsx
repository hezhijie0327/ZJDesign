import { cn } from "../../styles/index.ts";

export interface AccuracyBar {
  name: string;
  /** Achieved score 0–1 */
  score: number;
  /** The reference/target 0–1 (dashed marker) */
  target?: number;
}

export interface AccuracyBarChartProps {
  items: readonly AccuracyBar[];
  className?: string;
  label: string;
}

/** AccuracyBarChart: score bars against a dashed target mark — bar filled
 *  to the score, the target as a tick line the bar crosses or reaches for.
 *  The model-quality face. */
export function AccuracyBarChart({ items, className, label }: AccuracyBarChartProps) {
  return (
    <div aria-label={label} className={cn("space-y-2.5", className)} role="img">
      {items.map((item) => (
        <div className="flex items-center gap-3" key={item.name}>
          <span className="w-28 shrink-0 truncate text-xs text-ink-2">{item.name}</span>
          <div className="relative h-5 min-w-0 flex-1 rounded-md bg-surface-2">
            <div
              className="h-full rounded-md bg-accent-strong transition-all"
              style={{ width: `${Math.max(item.score * 100, 3)}%`, opacity: 0.9 }}
            />
            {item.target !== undefined ? (
              <span
                aria-hidden="true"
                className="absolute inset-y-[-3px] w-0.5 rounded bg-ink-2"
                style={{ left: `${item.target * 100}%` }}
              />
            ) : null}
            <span className="absolute inset-y-0 right-2 flex items-center font-mono text-[10px] text-ink-2">
              {(item.score * 100).toFixed(1)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
