import { reducedMotion } from "../../hooks/index.ts";
import { cn } from "../../styles/index.ts";

/** Top-of-page loading bar: 2px accent strip. Without `value` it rides the
 *  `progress` keyframes — a sliding chunk in a transparent track (the route
 *  transport); with `value` (0–100) it is a determinate strip (the
 *  screening/print transports use this form). Reduced motion collapses the
 *  slide to a full-width solid strip.  Z-100, ABOVE the NavBar's z-50:
 *  both anchor to the viewport top and the chassis renders the strip
 *  BEFORE the header -- at a tied level the glass bar painted over it. */
export function ProgressBar({ value, className }: { value?: number; className?: string }) {
  if (value !== undefined) {
    return (
      <div
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={Math.round(value)}
        className={cn("fixed inset-x-0 top-0 z-100 h-0.5 bg-line", className)}
        role="progressbar"
      >
        <span
          className="block h-full bg-accent-strong transition-[width] dur-base"
          style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        />
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      className={cn("fixed inset-x-0 top-0 z-100 h-0.5 overflow-hidden", className)}
      role="presentation"
    >
      <span
        className={
          reducedMotion()
            ? "block h-full w-full bg-accent-strong"
            : "block h-full w-1/3 animate-progress rounded-full bg-accent-strong"
        }
      />
    </div>
  );
}
