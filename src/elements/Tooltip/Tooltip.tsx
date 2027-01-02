import {
  type CSSProperties,
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

import { useExitPresence } from "../../hooks/useExitPresence.ts";
import { clampViewportX, FLOAT_MARGIN } from "../../lib/float.ts";
import { cn } from "../../styles/cn.ts";
import { GLASS_STRONG } from "../../styles/fragments.ts";

export type TooltipSide = "top" | "bottom" | "left" | "right";

export interface TooltipProps {
  /** The tip content (plain text or nodes) */
  content: ReactNode;
  side?: TooltipSide;
  children: ReactNode;
  /** Render the tip even without hover/focus (forced visibility) */
  always?: boolean;
  /** Portal host (defaults to document.body; pass a native <dialog> in the top layer) */
  container?: HTMLElement | null;
  className?: string;
}

const ORIGIN: Record<TooltipSide, string> = {
  top: "origin-bottom",
  bottom: "origin-top",
  left: "origin-right",
  right: "origin-left",
};

/** Glass tooltip: a strong-glass floating card portaled to the body (`z-90`),
 *  opened by hover and by focus (keyboard parity) with a 180 ms intent delay,
 *  linked to the trigger via `aria-describedby` while open. Exits play
 *  `glass-out` over the default `useExitPresence` window (150 ms). */
export function Tooltip({ content, side = "top", children, always, container, className }: TooltipProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const show = Boolean(always || open);
  const { render, closing } = useExitPresence(show);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<number | null>(null);
  const [pos, setPos] = useState<CSSProperties>({ visibility: "hidden" });

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  useLayoutEffect(() => {
    if (!render) return;
    const anchor = wrapRef.current;
    const tip = tipRef.current;
    if (!anchor || !tip) return;
    const rect = anchor.getBoundingClientRect();
    const tipW = tip.offsetWidth || 120;
    const tipH = tip.offsetHeight || 28;
    let left = rect.left + rect.width / 2 - tipW / 2;
    let top = rect.top - tipH - 8;
    if (side === "bottom") {
      top = rect.bottom + 8;
    } else if (side === "left") {
      left = rect.left - tipW - 8;
      top = rect.top + rect.height / 2 - tipH / 2;
    } else if (side === "right") {
      left = rect.right + 8;
      top = rect.top + rect.height / 2 - tipH / 2;
    }
    left = clampViewportX(left, tipW, FLOAT_MARGIN);
    top = Math.max(FLOAT_MARGIN, Math.min(top, window.innerHeight - FLOAT_MARGIN - tipH));
    setPos({ left: Math.round(left), top: Math.round(top), visibility: "visible" });
  }, [render, side]);

  const enter = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      timer.current = null;
      setOpen(true);
    }, 180);
  };
  const leave = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    setOpen(false);
  };

  const childDescribedBy = isValidElement<{ "aria-describedby"?: string }>(children)
    ? children.props["aria-describedby"]
    : undefined;
  const describedBy = show ? (childDescribedBy ? `${childDescribedBy} ${id}` : id) : childDescribedBy;

  const glassVars =
    side === "top"
      ? ({ "--glass-in-x": "0px", "--glass-in-y": "0.25rem" } as CSSProperties)
      : side === "bottom"
        ? ({ "--glass-in-x": "0px", "--glass-in-y": "-0.25rem" } as CSSProperties)
        : side === "left"
          ? ({ "--glass-in-x": "0.25rem", "--glass-in-y": "0px" } as CSSProperties)
          : ({ "--glass-in-x": "-0.25rem", "--glass-in-y": "0px" } as CSSProperties);

  const trigger = isValidElement(children) ? (
    cloneElement(children as ReactElement<{ "aria-describedby"?: string }>, { "aria-describedby": describedBy })
  ) : (
    <span className="inline-flex" aria-describedby={describedBy}>
      {children}
    </span>
  );

  return (
    <span
      ref={wrapRef}
      className={cn("relative inline-flex", className)}
      data-zjs-escape-local={open ? "" : undefined}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onFocusCapture={enter}
      onBlurCapture={leave}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open && !event.defaultPrevented) {
          event.preventDefault();
          event.stopPropagation();
          leave();
        }
      }}
    >
      {trigger}
      {render && typeof document !== "undefined"
        ? createPortal(
            <span
              ref={tipRef}
              id={id}
              role="tooltip"
              inert={closing || undefined}
              style={{ ...pos, ...glassVars }}
              className={cn(
                GLASS_STRONG,
                "pointer-events-none fixed z-90 w-max max-w-64 rounded-field px-2.5 py-1.5 text-xs leading-relaxed text-ink",
                ORIGIN[side],
                closing ? "animate-glass-out" : "animate-glass-in",
              )}
            >
              {content}
            </span>,
            container ?? document.body,
          )
        : null}
    </span>
  );
}
