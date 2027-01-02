import { cn } from "../../styles/cn.ts";

export interface RingProgressProps {
  /** Current value (0..max) */
  value: number;
  /** Ceiling (default 100) */
  max?: number;
  /** Rendered pixel box (default 16); CSS size utilities on className override it */
  size?: number;
  /** Ring thickness in viewBox units (default 2.5) */
  strokeWidth?: number;
  /** Track stroke class (default "stroke-surface-2") */
  trackClassName?: string;
  /** Fill arc stroke class (default "stroke-accent-strong") */
  fillClassName?: string;
  /** When provided, renders role="progressbar" with this accessible name; else decorative */
  ariaLabel?: string;
  className?: string;
}

/** Circular ring gauge atom: an SVG arc on `pathLength=100` so the dash
 *  offset is a plain percentage. Shared by context meters, todo progress
 *  and compact status triggers. */
export function RingProgress({
  value,
  max = 100,
  size = 16,
  strokeWidth = 2.5,
  trackClassName = "stroke-surface-2",
  fillClassName = "stroke-accent-strong",
  ariaLabel,
  className,
}: RingProgressProps) {
  const safeMax = max > 0 ? max : 1;
  const pct = Math.min(100, Math.max(0, (value / safeMax) * 100));
  const radius = 11 - strokeWidth / 2;
  const track = (
    <svg aria-hidden="true" className={cn("shrink-0", className)} height={size} viewBox="0 0 24 24" width={size}>
      <circle className={trackClassName} cx="12" cy="12" fill="none" r={radius} strokeWidth={strokeWidth} />
      <circle
        className={cn("transition-[stroke-dashoffset] dur-base ease-standard", fillClassName)}
        cx="12"
        cy="12"
        fill="none"
        pathLength={100}
        r={radius}
        strokeDasharray="100"
        strokeDashoffset={100 - pct}
        strokeLinecap={pct > 0 ? "round" : "butt"}
        strokeWidth={strokeWidth}
        transform="rotate(-90 12 12)"
      />
    </svg>
  );
  if (!ariaLabel) return track;
  return (
    <span
      aria-label={ariaLabel}
      aria-valuemax={max}
      aria-valuemin={0}
      aria-valuenow={Math.round(Math.min(max, Math.max(0, value)))}
      className="inline-flex shrink-0"
      role="progressbar"
    >
      {track}
    </span>
  );
}
