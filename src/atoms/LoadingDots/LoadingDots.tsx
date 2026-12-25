import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";

export interface LoadingDotsProps {
  className?: string;
  /** Accessible label (default: t("chat.loadingResponse")) */
  label?: string;
}

const DELAYS = ["0ms", "150ms", "300ms"] as const;

/** LoadingDots: the three-dot typing wave (animate-typing, staggered
 *  0/150/300ms delays; the global reduced-motion gate collapses it).
 *  Activity-conditional by nature; render only while waiting. */
export function LoadingDots({ className, label }: LoadingDotsProps) {
  const t = useZjT();
  return (
    <span
      aria-label={label ?? t("chat.loadingResponse")}
      className={cn("inline-flex items-center gap-1", className)}
      role="status"
    >
      {DELAYS.map((delay) => (
        <span
          aria-hidden="true"
          className="size-1.5 animate-typing rounded-full bg-ink-3"
          key={delay}
          style={{ animationDelay: delay }}
        />
      ))}
    </span>
  );
}
