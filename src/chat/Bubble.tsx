import type { ReactNode } from "react";

import { BUBBLE, BUBBLE_ACCENT, BUBBLE_END, BUBBLE_PAPER, BUBBLE_START, cn } from "../styles/index.ts";

export type BubblePlacement = "start" | "end";
export type BubbleTone = "accent" | "paper";

export interface BubbleProps {
  /** start = the assistant's side (corner notch bottom-left); end = the
   *  user's side (right-aligned, notch bottom-right) */
  placement?: BubblePlacement;
  /** accent = the user's face (accent-soft ground); paper = the assistant's
   *  answer (hairline + page ground) */
  tone?: BubbleTone;
  children: ReactNode;
  className?: string;
}

/** The chat bubble: the family conversation face — rounded-2xl shell whose
 *  single straight corner marks which side spoke (placement), on the
 *  accent-soft or paper ground (tone). Width caps at 88%; wire rows that
 *  need the full spine render without one. */
export function Bubble({ placement = "start", tone = "paper", children, className }: BubbleProps) {
  return (
    <div
      className={cn(
        BUBBLE,
        placement === "end" ? BUBBLE_END : BUBBLE_START,
        tone === "accent" ? cn(BUBBLE_ACCENT, "leading-relaxed") : BUBBLE_PAPER,
        "break-words",
        className,
      )}
      dir="auto"
    >
      {children}
    </div>
  );
}
