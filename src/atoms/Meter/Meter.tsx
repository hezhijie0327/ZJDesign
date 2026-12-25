// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { cn } from "../../styles/cn.ts";

export interface MeterProps {
  value: number;
  max: number;
  /** Tailwind classes for the track: height + width (fixed or flex-1/w-full) */
  trackClassName?: string;
  fillClassName?: string;
  /** Accessible name for the track role */
  ariaLabel?: string;
  /** Minimum visible fill percentage (default 0 — a 0 value paints 0%, never
   *  a fake gold sliver; pass e.g. 3 only for minimum-dot chart styling). */
  minFill?: number;
  /** progressbar (task/stream progress, default) or meter (static gauge) */
  role?: "progressbar" | "meter";
}

/** Proportion bar on a surface-2 track. Fill animates `transform: scaleX`
 *  (compositor-only, zero per-frame layout reflow) from the logical start edge.
 *  A non-positive max renders nothing unless `allowEmpty` callers handle it. */
export function Meter({
  value,
  max,
  trackClassName = "h-1.5 w-24",
  fillClassName = "bg-accent-strong",
  ariaLabel,
  minFill = 0,
  role = "progressbar",
}: MeterProps) {
  if (max <= 0) {
    return null;
  }
  const clamped = Math.min(max, Math.max(0, value));
  const ratio = Math.min(1, Math.max(minFill / 100, clamped / max));
  const ariaProps = {
    role,
    "aria-valuemax": max,
    "aria-valuemin": 0,
    "aria-valuenow": clamped,
    ...(ariaLabel ? { "aria-label": ariaLabel } : {}),
  };
  return (
    <span {...ariaProps} className={cn("block overflow-hidden rounded-full bg-surface-2", trackClassName)}>
      <span
        className={cn(
          "block h-full w-full origin-left rounded-full transition-transform dur-base ease-standard rtl:origin-right",
          fillClassName,
        )}
        style={{ transform: `scaleX(${ratio})` }}
      />
    </span>
  );
}
