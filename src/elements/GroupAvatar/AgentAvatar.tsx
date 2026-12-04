import { Bot } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

export interface AgentAvatarProps {
  size?: "sm" | "md";
  /** Agent glyph override (defaults to the bot mark) */
  icon?: ReactNode;
  className?: string;
}

/** AgentAvatar: the AI-agent disc — accent-soft ground, gold bot mark. The
 *  assistant-side face beside bubbles and rows. */
export function AgentAvatar({ size = "md", icon, className }: AgentAvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-full bg-accent-soft text-accent",
        size === "sm" ? "size-6" : "size-8",
        className,
      )}
    >
      {icon ?? <Bot className={size === "sm" ? "size-3.5" : "size-4.5"} />}
    </span>
  );
}
