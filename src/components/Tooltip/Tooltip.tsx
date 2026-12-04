import { type ReactNode, useId, useRef, useState } from "react";

import { cn } from "../../styles/index.ts";

export type TooltipSide = "top" | "bottom" | "left" | "right";

const SIDE: Record<TooltipSide, string> = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 me-2",
  right: "left-full top-1/2 -translate-y-1/2 ms-2",
};

export interface TooltipProps {
  /** The tip content (plain text or nodes) */
  content: ReactNode;
  side?: TooltipSide;
  children: ReactNode;
  /** Render the tip even without hover/focus (forced visibility) */
  always?: boolean;
  className?: string;
}

/** Paper tooltip: a small surface card floating over the trigger, opened by
 *  hover and by focus (keyboard parity), fading in on a short spring. The
 *  tip is a sibling of the trigger inside one inline wrapper — no portal,
 *  no measuring, one position per side. */
export function Tooltip({ content, side = "top", children, always, className }: TooltipProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const timer = useRef<number | null>(null);
  const enter = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(true), 180);
  };
  const leave = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    setOpen(false);
  };
  const show = always || open;
  return (
    <span
      className={cn("relative inline-flex", className)}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onFocusCapture={enter}
      onBlurCapture={leave}
    >
      {children}
      <span
        aria-hidden={!show}
        id={id}
        className={cn(
          "pointer-events-none absolute z-90 w-max max-w-64 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs leading-relaxed text-ink shadow-pop",
          "transition-all duration-150",
          show ? "animate-fade-in opacity-100" : "opacity-0",
          SIDE[side],
        )}
        role="tooltip"
      >
        {content}
      </span>
    </span>
  );
}
