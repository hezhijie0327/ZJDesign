import type { ReactNode } from "react";

import { cn } from "../styles/index.ts";

export interface ChatHeaderProps {
  title: ReactNode;
  /** The muted second line (status, model name) */
  subtitle?: ReactNode;
  /** Leading avatar/agent disc slot */
  avatar?: ReactNode;
  /** Trailing actions (close, menu) */
  actions?: ReactNode;
  className?: string;
}

/** ChatHeader: the conversation's top bar — avatar, title + status line,
 *  trailing actions, hairline bottom. */
export function ChatHeader({ title, subtitle, avatar, actions, className }: ChatHeaderProps) {
  return (
    <header className={cn("flex items-center gap-3 border-b border-line/70 px-4 py-3", className)}>
      {avatar}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-ink">{title}</p>
        {subtitle ? <p className="truncate text-xs text-ink-3">{subtitle}</p> : null}
      </div>
      {actions}
    </header>
  );
}
