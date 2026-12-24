import type { ReactNode } from "react";

import { cn, META } from "../styles/index.ts";
import { Bubble, type BubblePlacement, type BubbleTone } from "./Bubble.tsx";

export interface ChatMessageProps {
  /** start = the assistant's row; end = the user's (mirrored) */
  placement?: BubblePlacement;
  /** identity disc slot (an <Avatar /> or any node) */
  avatar?: ReactNode;
  name?: string;
  /** formatted timestamp / model tag on the META line */
  time?: string;
  /** bubble = the message body sits in a Bubble; plain = full-width open
   *  editorial prose (assistant answers, wire rows, think folds) */
  variant?: "bubble" | "plain";
  tone?: BubbleTone;
  /** hover-revealed actions row (a <ChatActions />) — always visible on
   *  coarse pointers so touch users never hunt for invisible controls */
  actions?: ReactNode;
  /** bubble body overrides / plain-row classes */
  bodyClassName?: string;
  children: ReactNode;
  className?: string;
}

/** One message row on the conversation spine: optional identity disc +
 *  META line + bubble/plain body + hover-revealed actions. A pure
 *  composition — content rendering (markdown / wire rows) stays with the
 *  caller. */
export function ChatMessage({
  placement = "start",
  avatar,
  name,
  time,
  variant = "bubble",
  tone,
  actions,
  bodyClassName,
  children,
  className,
}: ChatMessageProps) {
  const end = placement === "end";
  const plain = variant === "plain";
  return (
    <div className={cn("group flex min-w-0 gap-2", end && "flex-row-reverse", plain && "w-full", className)}>
      {avatar ? <div className="shrink-0 pt-0.5">{avatar}</div> : null}
      <div
        className={cn("flex min-w-0 flex-col gap-1.5", plain ? "w-full flex-1" : "", end ? "items-end" : "items-start")}
      >
        {name || time ? (
          <div className={cn(META, "flex items-center gap-2")}>
            {name ? <span className="font-medium text-ink-2">{name}</span> : null}
            {time ? <span>{time}</span> : null}
          </div>
        ) : null}
        {plain ? (
          <div className={cn("w-full max-w-none min-w-0 text-base leading-relaxed text-ink", bodyClassName)}>
            {children}
          </div>
        ) : (
          <Bubble className={bodyClassName} placement={placement} tone={tone}>
            {children}
          </Bubble>
        )}
        {actions ? (
          <div className="opacity-0 transition-opacity dur-base group-focus-within:opacity-100 group-hover:opacity-100 [@media(pointer:coarse)]:opacity-100">
            {actions}
          </div>
        ) : null}
      </div>
    </div>
  );
}
