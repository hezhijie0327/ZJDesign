import type { ReactNode } from "react";

import { cn } from "../styles/cn.ts";
import { BUBBLE, BUBBLE_ACCENT, BUBBLE_END, BUBBLE_NEUTRAL, BUBBLE_PAPER, BUBBLE_START } from "../styles/fragments.ts";

export type BubblePlacement = "start" | "end";
export type BubbleTone = "accent" | "paper" | "neutral";

export interface BubbleProps {
  /** start = the assistant's side (corner notch bottom-left unless neutral); end = the user's side */
  placement?: BubblePlacement;
  /** accent = amber-soft user face; paper = hairline page face; neutral = quiet warm-grey face
   *  with symmetric rounded-2xl corners (the reference user bubble) */
  tone?: BubbleTone;
  children: ReactNode;
  className?: string;
}

/** The chat bubble: content-only rounded face (actions live OUTSIDE in
 *  ChatMessage's dedicated slots, never inside the bubble). */
export function Bubble({ placement = "start", tone = "neutral", children, className }: BubbleProps) {
  const cornerClass =
    tone === "neutral" ? (placement === "end" ? "ml-auto" : "") : placement === "end" ? BUBBLE_END : BUBBLE_START;
  return (
    <div
      className={cn(
        BUBBLE,
        cornerClass,
        tone === "accent" ? cn(BUBBLE_ACCENT, "leading-relaxed") : tone === "neutral" ? BUBBLE_NEUTRAL : BUBBLE_PAPER,
        "break-words",
        className,
      )}
      dir="auto"
    >
      {children}
    </div>
  );
}
