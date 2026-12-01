import { cn } from "../../styles/index.ts";

/** Top-of-page loading bar: 2px accent strip riding the `progress` keyframes
 *  (tokens.css). Mount while a route/stream is loading; the bar has no end
 *  state — unmount to stop it. */
export function ProgressBar({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      role="presentation"
      className={cn("animate-progress fixed inset-x-0 top-0 z-60 h-0.5 bg-accent-strong", className)}
    />
  );
}
