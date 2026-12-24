import type { ReactNode } from "react";

import { CARD_TITLE_SM, cn } from "../styles/index.ts";

export interface ChatHeaderProps {
  /** Serif conversation title (omit for an actions-only bar) */
  title?: ReactNode;
  /** The muted second line (model name, context) */
  subtitle?: ReactNode;
  /** Muted live status text ("Online", "Streaming…") beside subtitle */
  status?: ReactNode;
  /** Leading avatar/agent disc slot */
  avatar?: ReactNode;
  /** Leading icon slot (used when avatar is omitted) */
  icon?: ReactNode;
  /** Trailing actions (close, menu) */
  actions?: ReactNode;
  /** Extra trailing slot rendered after actions */
  trailing?: ReactNode;
  className?: string;
}

/** ChatHeader: the conversation's top bar — avatar/icon, serif title +
 *  muted subtitle/status line, trailing actions, hairline bottom. */
export function ChatHeader({ title, subtitle, status, avatar, icon, actions, trailing, className }: ChatHeaderProps) {
  return (
    <header className={cn("flex shrink-0 items-center gap-3 border-b border-line bg-bg px-4 py-3", className)}>
      {avatar ?? icon}
      <div className="min-w-0 flex-1">
        {title ? <p className={cn(CARD_TITLE_SM, "truncate")}>{title}</p> : null}
        {subtitle || status ? (
          <div className="flex items-center gap-2 text-xs text-ink-3">
            {subtitle ? <span className="truncate">{subtitle}</span> : null}
            {status ? <span className="shrink-0 truncate">{status}</span> : null}
          </div>
        ) : null}
      </div>
      {actions || trailing ? (
        <div className="flex shrink-0 items-center gap-1">
          {actions}
          {trailing}
        </div>
      ) : null}
    </header>
  );
}
