import { cn } from "../../styles/cn.ts";
import { BarRow } from "./BarRow.tsx";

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

/** AccuracyBarChart: score bars against a target tick — composed on shared
 *  `BarRow` (`Meter` scaleX fill + static target hairline, no width transition). */
export function AccuracyBarChart({ items, className, label }: AccuracyBarChartProps) {
  return (
    <div aria-label={label} className={cn("space-y-2.5", className)} role="img">
      {items.map((item) => (
        <BarRow
          key={item.name}
          label={item.name}
          max={1}
          minFill={3}
          target={item.target}
          trackClassName="h-5 rounded-md"
          fillClassName="rounded-md bg-accent-strong"
          value={item.score}
          valueLabel={(item.score * 100).toFixed(1)}
          valueClassName="text-ink-2"
        />
      ))}
    </div>
  );
}
