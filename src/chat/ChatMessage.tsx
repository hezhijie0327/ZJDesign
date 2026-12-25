import type { ReactNode } from "react";

import { Badge } from "../atoms/Badge/Badge.tsx";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { MESSAGE_ACTIONS_REVEAL, META } from "../styles/fragments.ts";
import type { BubblePlacement, BubbleTone } from "./Bubble.tsx";
import { Bubble } from "./Bubble.tsx";

export interface ChatMessageProps {
  /** start = the assistant's row; end = the user's (mirrored) */
  placement?: BubblePlacement;
  /** identity disc slot (an <Avatar /> or any node) */
  avatar?: ReactNode;
  name?: string;
  /** formatted timestamp / model tag node on the META line */
  time?: ReactNode;
  /** show the "Edited" tag on the META line (independent of name/time) */
  edited?: boolean;
  /** override for the edited tag text (defaults to t("chat.edited")) */
  editedLabel?: string;
  /** trailing slot on the META line (always shown when present) */
  headerExtra?: ReactNode;
  /** bubble = the message body sits in a Bubble; plain = full-width open
   *  editorial prose (assistant answers, wire rows, think folds) */
  variant?: "bubble" | "plain";
  tone?: BubbleTone;
  /** node rendered above the body block (attachments, context chips) */
  aboveMessage?: ReactNode;
  /** extra node at the tail of the body container (hidden while editing) */
  bodyExtra?: ReactNode;
  /** hover-revealed actions row (a <ChatActions />) — always visible on
   *  coarse pointers so touch users never hunt for invisible controls */
  actions?: ReactNode;
  /** version switcher / branch control rendered beside actions */
  branch?: ReactNode;
  /** keep branch outside the hover-reveal wrapper (default true) */
  branchAlwaysVisible?: boolean;
  /** hover = reveal on row hover/focus/open popover (default); always = always visible */
  actionsReveal?: "hover" | "always";
  /** hides hover actions and bodyExtra while the message editor is open */
  editing?: boolean;
  /** node rendered below the body + actions area (follow-ups, citations, error bars) */
  belowMessage?: ReactNode;
  /** bubble body overrides / plain-row classes */
  bodyClassName?: string;
  children: ReactNode;
  className?: string;
}

/** One message row on the conversation spine: optional identity disc +
 *  META line + bubble/plain body + branch/hover-revealed actions + trailing
 *  slot. A pure composition — content rendering stays with the caller. */
export function ChatMessage({
  placement = "start",
  avatar,
  name,
  time,
  edited = false,
  editedLabel,
  headerExtra,
  variant = "bubble",
  tone,
  aboveMessage,
  bodyExtra,
  actions,
  branch,
  branchAlwaysVisible = true,
  actionsReveal = "hover",
  editing = false,
  belowMessage,
  bodyClassName,
  children,
  className,
}: ChatMessageProps) {
  const t = useZjT();
  const end = placement === "end";
  const plain = variant === "plain";
  const showMeta = Boolean(name || time || edited || headerExtra);
  const showInlineActions = Boolean(actions) && !editing;
  const showInlineBranch = Boolean(branch) && !branchAlwaysVisible;
  const showRevealBox = showInlineActions || showInlineBranch;
  return (
    <div className={cn("group flex min-w-0 gap-2", end && "flex-row-reverse", plain && "w-full", className)}>
      {avatar ? <div className="shrink-0 pt-0.5">{avatar}</div> : null}
      <div
        className={cn("flex min-w-0 flex-col gap-1.5", plain ? "w-full flex-1" : "", end ? "items-end" : "items-start")}
      >
        {showMeta ? (
          <div className={cn(META, "flex flex-wrap items-center gap-2")}>
            {name ? <span className="font-medium text-ink-2">{name}</span> : null}
            {time ? <span>{time}</span> : null}
            {edited ? (
              <Badge size="xs" variant="soft">
                {editedLabel ?? t("chat.edited")}
              </Badge>
            ) : null}
            {headerExtra}
          </div>
        ) : null}
        {aboveMessage ? aboveMessage : null}
        {plain ? (
          <div className={cn("w-full max-w-none min-w-0 text-base leading-relaxed text-ink", bodyClassName)}>
            {children}
            {!editing && bodyExtra ? bodyExtra : null}
          </div>
        ) : (
          <Bubble className={bodyClassName} placement={placement} tone={tone}>
            {children}
            {!editing && bodyExtra ? bodyExtra : null}
          </Bubble>
        )}
        {branch || showRevealBox ? (
          <div className={cn("mt-0.5 flex min-w-0 flex-wrap items-center gap-2", end && "justify-end")}>
            {branch && branchAlwaysVisible ? branch : null}
            {showRevealBox ? (
              <div
                className={cn(
                  "flex min-w-0 flex-wrap items-center gap-1.5",
                  actionsReveal === "always" ? undefined : MESSAGE_ACTIONS_REVEAL,
                )}
              >
                {showInlineBranch ? branch : null}
                {showInlineActions ? actions : null}
              </div>
            ) : null}
          </div>
        ) : null}
        {belowMessage ? <div className="flex w-full min-w-0 flex-col gap-2">{belowMessage}</div> : null}
      </div>
    </div>
  );
}
