import type { ReactNode } from "react";

import { cn } from "../styles/cn.ts";
import { CARD_TITLE_SM, PANEL_HEADER } from "../styles/fragments.ts";

export interface ChatHeaderProps {
  /** Serif conversation title (omit for an actions-only or subtitle-only bar) */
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
 *  muted subtitle/status line, trailing actions, hairline bottom. Renders
 *  subtitle/status without injecting a fallback title when title is omitted. */
export function ChatHeader({ title, subtitle, status, avatar, icon, actions, trailing, className }: ChatHeaderProps) {
  return (
    <header className={cn(PANEL_HEADER, "flex-wrap bg-bg py-3", className)}>
      {avatar ?? icon}
      <div className="min-w-24 flex-1">
        {title ? <h2 className={cn(CARD_TITLE_SM, "truncate")}>{title}</h2> : null}
        {subtitle || status ? (
          <div className="flex min-w-0 items-center gap-2 text-xs text-ink-3">
            {subtitle ? <span className="min-w-0 truncate">{subtitle}</span> : null}
            {status ? <span className="shrink-0 truncate">{status}</span> : null}
          </div>
        ) : null}
      </div>
      {actions || trailing ? (
        <div className="ms-auto flex shrink-0 items-center gap-1">
          {actions}
          {trailing}
        </div>
      ) : null}
    </header>
  );
}
