import { cn } from "../../styles/index.ts";

/** Top-of-page loading bar: 2px accent strip. Without `value` it rides the
 *  `progress` keyframes (indeterminate); with `value` (0–100) it is a
 *  determinate strip (the screening/print transports use this form). */
export function ProgressBar({ value, className }: { value?: number; className?: string }) {
  if (value !== undefined) {
    return (
      <div
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={Math.round(value)}
        className={cn("fixed inset-x-0 top-0 z-50 h-0.5 bg-line", className)}
        role="progressbar"
      >
        <span
          className="block h-full bg-accent-strong transition-[width] duration-300"
          style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        />
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      role="presentation"
      className={cn("animate-progress fixed inset-x-0 top-0 z-50 h-0.5 bg-accent-strong", className)}
    />
  );
}
