import { Lightbulb } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "../../styles/cn.ts";

export interface RunIntentRowProps {
  children: ReactNode;
  icon?: ReactNode;
  /** dimmed reading for superseded / discarded notes */
  muted?: boolean;
  className?: string;
}

/** The process intent / narration row from ZJSearch's research timeline:
 *  Lightbulb lead + compact 13px ink-2 prose on open paper (never answer-tier
 *  16px ink). Shared by research timelines and chat process steps. */
export function RunIntentRow({ children, icon, muted = false, className }: RunIntentRowProps) {
  return (
    <div className={cn("flex items-start gap-1.5 px-1 py-0.5", className)}>
      {icon ?? (
        <Lightbulb aria-hidden="true" className={cn("mt-1 size-3 shrink-0 text-ink-3", muted && "opacity-50")} />
      )}
      <div
        className={cn("min-w-0 flex-1 text-control leading-relaxed", muted ? "text-ink-3" : "text-ink-2")}
        dir="auto"
      >
        {children}
      </div>
    </div>
  );
}
