import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

export interface StatisticProps {
  /** The headline value (string keeps full control, number rides AnimatedNumber) */
  value: ReactNode;
  label?: ReactNode;
  /** The mono unit beside the value */
  unit?: ReactNode;
  /** Small delta line under the value (trend chips) */
  delta?: ReactNode;
  /** Value tint (default ink; `accent` for the gold face) */
  tone?: "ink" | "accent";
  className?: string;
}

/** Statistic: the headline-number face — serif big value, mono unit beside,
 *  muted label under. The pure display sibling of StatCard (which carries
 *  sparklines). */
export function Statistic({ value, label, unit, delta, tone = "ink", className }: StatisticProps) {
  return (
    <div className={cn("min-w-0", className)}>
      <p
        className={cn(
          "font-serif text-3xl font-bold leading-tight tabular-nums",
          tone === "accent" ? "text-accent" : "text-ink",
        )}
      >
        {value}
        {unit ? <span className="ms-1 font-mono text-sm font-normal text-ink-3">{unit}</span> : null}
      </p>
      {delta ? <p className="mt-1 text-xs">{delta}</p> : null}
      {label ? <p className="mt-1.5 text-xs text-ink-3">{label}</p> : null}
    </div>
  );
}
