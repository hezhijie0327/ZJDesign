import { cn } from "../../styles/index.ts";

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
