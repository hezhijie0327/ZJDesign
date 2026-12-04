import { cn } from "../styles/index.ts";

export interface LoadingDotsProps {
  className?: string;
  /** Accessible label (default "loading") */
  label?: string;
}

/** LoadingDots: the three-dot typing pulse (the chat pending face) —
 *  activity-conditional by nature; render only while waiting. */
export function LoadingDots({ className, label }: LoadingDotsProps) {
  return (
    <span aria-label={label ?? "loading"} className={cn("inline-flex items-center gap-1", className)} role="status">
      {[0, 1, 2].map((i) => (
        <span
          className="size-1.5 animate-pulse-soft rounded-full bg-ink-3"
          key={i}
          style={{ animationDelay: `${i * 0.24}s` }}
        />
      ))}
    </span>
  );
}
