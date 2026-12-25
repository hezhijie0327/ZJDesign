import type { ReactNode } from "react";

import { cn } from "../../styles/cn.ts";
import { BarRow } from "./BarRow.tsx";

export interface BarListProps {
  /** Ordered bars: label + weight (normalized to the list max on render);
   *  optional preformatted `valueLabel` overrides the raw weight readout */
  items: Array<{ label: ReactNode; weight: number; valueLabel?: ReactNode }>;
  className?: string;
}

/** Minimal bar list (label + `Meter` bar + value): 0 weights keep their row
 *  and `0` readout (never vanish), bars fill via compositor scaleX. */
export function BarList({ items, className }: BarListProps) {
  const max = Math.max(0, ...items.map((i) => Math.max(0, i.weight)));
  return (
    <ul className={cn("space-y-2", className)}>
      {items.map((item, i) => (
        <li key={`${typeof item.label === "string" ? item.label : "row"}-${i}`}>
          <BarRow
            label={item.label}
            labelClassName="w-32 text-sm"
            max={max > 0 ? max : 1}
            value={item.weight}
            valueLabel={item.valueLabel ?? item.weight.toLocaleString()}
            valueClassName="w-12"
          />
        </li>
      ))}
    </ul>
  );
}
