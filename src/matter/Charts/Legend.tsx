import type { ReactNode } from "react";

import { cn } from "../../styles/cn.ts";
import { CHART_SERIES } from "./series.ts";

export interface LegendItem {
  label: ReactNode;
  value?: ReactNode;
  hint?: ReactNode;
  color?: string;
}

export interface LegendProps {
  /** Series labels (string shorthand) or rich items with optional value/hint/color;
   *  default colors ride the CHART_SERIES order */
  items: readonly (string | LegendItem)[];
  /** Reverse the color order (right-axis series) */
  reversed?: boolean;
  className?: string;
}

/** Legend: the ONE chart key — color dot + label (+ optional mono value/hint)
 *  riding the CHART_SERIES ladder order unless `color` overrides. Horizontal
 *  wrap by default; callers can pass `flex-col items-stretch` for list form. */
export function Legend({ items, reversed, className }: LegendProps) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-x-4 gap-y-1", className)}>
      {items.map((raw, i) => {
        const item: LegendItem = typeof raw === "string" ? { label: raw } : raw;
        const fallbackColor = reversed ? CHART_SERIES[items.length - 1 - i] : CHART_SERIES[i % CHART_SERIES.length];
        return (
          <li className="flex items-center gap-1.5 text-xs text-ink-2" key={`legend-${i}`}>
            <span
              aria-hidden="true"
              className="inline-block size-2.5 shrink-0 rounded-full"
              style={{ background: item.color ?? fallbackColor }}
            />
            <span className="min-w-0 truncate">{item.label}</span>
            {item.value !== undefined ? <span className="font-mono tabular-nums text-ink">{item.value}</span> : null}
            {item.hint !== undefined ? <span className="font-mono tabular-nums text-ink-3">{item.hint}</span> : null}
          </li>
        );
      })}
    </ul>
  );
}
