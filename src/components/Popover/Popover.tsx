import type { RefObject } from "react";
import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";

import { useExitPresence } from "../../hooks/index.ts";
import { CARD, cn } from "../../styles/index.ts";

export interface PopoverProps {
  open: boolean;
  onClose: () => void;
  /** Which edge of the anchor the panel attaches to. "auto" (the default)
   *  measures the viewport and flips above the anchor when there is no room
   *  below it. */
  side?: "auto" | "bottom" | "top";
  align?: "center" | "start" | "end";
  className?: string;
  children: ReactNode;
  /** The trigger element; outside clicks on it do not close the panel. */
  anchorRef: RefObject<HTMLElement | null>;
}

/** Anchored floating panel (CARD, fade-up, fade-out exit). Closes on outside
 *  pointerdown and Escape; one instance per trigger — the caller owns the
 *  open state; the exit window rides useExitPresence (the motion contract). */
export function Popover({
  open,
  onClose,
  side = "auto",
  align = "center",
  className,
  children,
  anchorRef,
}: PopoverProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const { render, closing } = useExitPresence(open);
  const [resolvedSide, setResolvedSide] = useState<"bottom" | "top">(side === "top" ? "top" : "bottom");

  // Auto placement: flip above the anchor when the panel cannot fit below it.
  // A layout effect settles the side before the first paint — no flicker.
  useLayoutEffect(() => {
    if (!open) return;
    if (side !== "auto") {
      setResolvedSide(side);
      return;
    }
    const anchor = anchorRef.current;
    const panel = panelRef.current;
    if (!anchor || !panel) return;
    const rect = anchor.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const needed = panel.offsetHeight + 8; // the mt-2/mb-2 gap
    setResolvedSide(spaceBelow >= needed || spaceBelow >= spaceAbove ? "bottom" : "top");
  }, [open, side, anchorRef]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target) || anchorRef.current?.contains(target)) {
        return;
      }
      onClose();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      }
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKey, true);
    };
  }, [open, onClose, anchorRef]);

  if (!render) return null;

  const alignClass = align === "center" ? "left-1/2 -translate-x-1/2" : align === "start" ? "left-0" : "right-0";
  const sideClass = resolvedSide === "bottom" ? "top-full mt-2" : "bottom-full mb-2";

  return (
    <div
      ref={panelRef}
      inert={closing || undefined}
      className={cn(
        CARD,
        closing ? "animate-fade-out" : "animate-fade-up",
        "absolute z-90 w-76 overflow-y-auto overscroll-contain shadow-pop",
        "max-h-[min(calc(100dvh-9rem),24rem)] max-w-[calc(100vw-1.5rem)]",
        sideClass,
        alignClass,
        className,
      )}
    >
      {children}
    </div>
  );
}
