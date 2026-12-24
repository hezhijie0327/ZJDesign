// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * Proportion bar on a surface-2 track — result counts (stats page), engine
 * timings (meta-line engine strip, engine tables). The track's size and the
 * fill colour come from the caller so tables and tiles keep their rhythm;
 * a non-positive max renders nothing (no data to proportion against).
 */
import { cn } from "../../styles/index.ts";

export interface MeterProps {
  value: number;
  max: number;
  /** Tailwind classes for the track: height + width (fixed or flex-1) */
  trackClassName?: string;
  fillClassName?: string;
  /** Accessible name for the role="progressbar" track */
  ariaLabel?: string;
}

export function Meter({
  value,
  max,
  trackClassName = "h-1.5 w-24",
  fillClassName = "bg-accent-strong",
  ariaLabel,
}: MeterProps) {
  if (max <= 0) {
    return null;
  }
  return (
    <span
      aria-label={ariaLabel}
      aria-valuemax={max}
      aria-valuemin={0}
      aria-valuenow={value}
      className={cn("overflow-hidden rounded-full bg-surface-2", trackClassName)}
      role="progressbar"
    >
      <span
        className={cn("block h-full rounded-full", fillClassName)}
        style={{ width: `${Math.max(2, Math.min(100, (value / max) * 100))}%` }}
      />
    </span>
  );
}
