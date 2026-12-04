import { cn } from "../../styles/index.ts";
import { CHART_SERIES } from "./series.ts";

export interface LegendProps {
  /** Series labels (colors ride CHART_SERIES order) */
  items: readonly string[];
  /** Reverse the color order (right-axis series) */
  reversed?: boolean;
  className?: string;
}

/** Legend: the chart key — color dot + label rows riding the CHART_SERIES
 *  ladder order. Horizontal by default, wraps on narrow widths. */
export function Legend({ items, reversed, className }: LegendProps) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-x-4 gap-y-1", className)}>
      {items.map((item, i) => (
        <li className="flex items-center gap-1.5 text-xs text-ink-2" key={item}>
          <span
            aria-hidden="true"
            className="inline-block size-2.5 rounded-full"
            style={{
              background: reversed ? CHART_SERIES[items.length - 1 - i] : CHART_SERIES[i % CHART_SERIES.length],
            }}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}
