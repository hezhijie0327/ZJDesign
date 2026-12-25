import type { ReactNode } from "react";

import { Meter } from "../../atoms/Meter/Meter.tsx";
import { cn } from "../../styles/cn.ts";

export interface BarRowProps {
  label: ReactNode;
  /** Current value in `max` units */
  value: number;
  /** Scale maximum (values <= 0 fall back to max 1 so Meter still paints its track) */
  max: number;
  /** Trailing preformatted readout (defaults to nothing; 0 renders when passed) */
  valueLabel?: ReactNode;
  /** Optional target tick marker in `max` units */
  target?: number;
  /** Minimum visible fill % for tiny non-zero values (passed to Meter minFill) */
  minFill?: number;
  leading?: ReactNode;
  labelClassName?: string;
  trackClassName?: string;
  fillClassName?: string;
  valueClassName?: string;
  className?: string;
}

/** Internal horizontal label + `Meter` track + optional target tick +
 *  trailing mono value row shared by BarList, AccuracyBarChart, FunnelChart
 *  and BenchmarkRankingChart. Fill rides Meter scaleX (no width animations). */
export function BarRow({
  label,
  value,
  max,
  valueLabel,
  target,
  minFill,
  leading,
  labelClassName,
  trackClassName,
  fillClassName,
  valueClassName,
  className,
}: BarRowProps) {
  const safeMax = max > 0 ? max : 1;
  const targetPct = target !== undefined ? Math.min(100, Math.max(0, (target / safeMax) * 100)) : undefined;
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {leading}
      {label !== undefined && label !== null ? (
        <span className={cn("w-28 shrink-0 truncate text-xs text-ink-2", labelClassName)}>{label}</span>
      ) : null}
      <div className="relative min-w-0 flex-1">
        <Meter
          ariaLabel={typeof label === "string" ? label : undefined}
          fillClassName={cn("bg-accent-strong", fillClassName)}
          max={safeMax}
          minFill={minFill}
          role="meter"
          trackClassName={cn("h-4 w-full", trackClassName)}
          value={value}
        />
        {targetPct !== undefined ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-0.5 rounded-full bg-ink-2"
            style={{ insetInlineStart: `calc(${targetPct}% - 1px)` }}
          />
        ) : null}
      </div>
      {valueLabel !== undefined ? (
        <span className={cn("w-12 shrink-0 text-end font-mono text-xs tabular-nums text-ink-3", valueClassName)}>
          {valueLabel}
        </span>
      ) : null}
    </div>
  );
}
