import type { RefObject } from "react";
import { type CSSProperties, type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useExitPresence, useScrollCue } from "../../hooks/index.ts";
import { clampViewportX, FLOAT_MARGIN } from "../../lib/float.ts";
import { cn, GLASS } from "../../styles/index.ts";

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

/** Anchored floating panel (glass, pop entrance, fade-out exit). Closes on
 *  outside pointerdown, Escape, and page scroll; one instance per trigger —
 *  the caller owns the open state; the exit window rides useExitPresence
 *  (the motion contract).
 *
 *  The panel PORTALS to the body and places itself FIXED from the anchor's
 *  live rect (the same engine as Dropdown): clamped to the viewport on the
 *  x axis, flipped above the anchor when the room below is short, and
 *  height-capped to the room it actually gets. A panel at least as wide as
 *  the viewport minus its margins drops side alignment entirely and pins
 *  at FLOAT_MARGIN from each edge — a narrow phone never sees a panel
 *  spill an edge or slide under a bar. DOM-anchored positioning (with its
 *  containing-block and over-constrained-margin traps) is gone. An anchor
 *  inside a family bar (NavBar, marked data-zj-bar) measures the BAR's
 *  edge as its vertical baseline — the panel clears the chrome, not the
 *  centered control. */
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
  // same contract as Dropdown: the hidden-scrollbar panel shows a bottom
  // fade while content hides below the fold
  const panelCue = useScrollCue(panelRef, open && !closing);
  const [pos, setPos] = useState<CSSProperties | null>(null);
  const [pinned, setPinned] = useState(false);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  // Placement settles in a layout effect before the first paint — the panel
  // mounts hidden, is measured, and unhides placed. Re-measured per open.
  useLayoutEffect(() => {
    if (!open || !render) return;
    const anchor = anchorRef.current;
    const panel = panelRef.current;
    if (!anchor || !panel) return;
    const rect = anchor.getBoundingClientRect();
    // When the anchor rides inside a family bar (NavBar marks itself
    // data-zj-bar), the panel clears the BAR's edge, not the button's — an
    // 8px offset from a control vertically centered in the 56px bar lands
    // flush on the bar's hairline (zero visible gap).
    const bar = anchor.closest("[data-zj-bar]");
    const barRect = bar instanceof HTMLElement ? bar.getBoundingClientRect() : null;
    const baseBottom = barRect ? barRect.bottom : rect.bottom;
    const baseTop = barRect ? barRect.top : rect.top;
    const width = panel.offsetWidth || 304; // the w-76 default, pre-measure
    const vw = document.documentElement.clientWidth;

    if (width >= vw - FLOAT_MARGIN * 2) {
      // Pin: side alignment has no room. Fixed at the viewport margins,
      // vertically following the anchor with the same flip, height capped
      // to the room found.
      const roomBelow = window.innerHeight - FLOAT_MARGIN - baseBottom;
      const roomAbove = baseTop - FLOAT_MARGIN;
      const below = side === "top" ? false : side === "bottom" ? true : roomBelow >= 160 || roomBelow >= roomAbove;
      setPinned(true);
      setPos(
        below
          ? {
              left: FLOAT_MARGIN,
              right: FLOAT_MARGIN,
              top: Math.round(baseBottom + 8),
              maxHeight: Math.max(120, Math.round(roomBelow - 8)),
              visibility: "visible",
            }
          : {
              left: FLOAT_MARGIN,
              right: FLOAT_MARGIN,
              bottom: Math.round(window.innerHeight - baseTop + 8),
              maxHeight: Math.max(120, Math.round(roomAbove - 8)),
              visibility: "visible",
            },
      );
      return;
    }

    setPinned(false);
    let desired = rect.left;
    if (align === "end") desired = rect.right - width;
    else if (align === "center") desired = rect.left + rect.width / 2 - width / 2;
    const left = clampViewportX(desired, width);
    const roomBelow = window.innerHeight - FLOAT_MARGIN - baseBottom;
    const roomAbove = baseTop - FLOAT_MARGIN;
    const below =
      side === "top"
        ? false
        : side === "bottom"
          ? true
          : roomBelow >= (panel.offsetHeight || 40) + 8 || roomBelow >= roomAbove;
    setPos({
      left: Math.round(left),
      top: below ? Math.round(baseBottom + 8) : undefined,
      bottom: below ? undefined : Math.round(window.innerHeight - baseTop + 8),
      maxHeight: Math.max(120, Math.round((below ? roomBelow : roomAbove) - 8)),
      maxWidth: vw - FLOAT_MARGIN * 2,
      visibility: "visible",
    });
  }, [open, render, side, align, anchorRef]);

  useEffect(() => {
    if (open) {
      // remember where focus came from; Escape/scrim closes hand it back
      if (document.activeElement instanceof HTMLElement) {
        returnFocusRef.current = document.activeElement;
      }
      return;
    }
    returnFocusRef.current?.focus?.();
    returnFocusRef.current = null;
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target) || anchorRef.current?.contains(target)) {
        return;
      }
      // a portaled menu (Dropdown/Combobox listbox) belongs to the panel's
      // interaction even though it lives outside the DOM subtree
      if (target instanceof Element && target.closest('[role="listbox"]')) {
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
    // a fixed panel cannot follow its trigger — close on page scroll/resize,
    // but let the panel itself scroll (touch users browsing long panels)
    const onMove = (event: Event) => {
      if (panelRef.current?.contains(event.target as Node)) {
        return;
      }
      onClose();
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKey, true);
    window.addEventListener("scroll", onMove, true);
    window.addEventListener("resize", onMove);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKey, true);
      window.removeEventListener("scroll", onMove, true);
      window.removeEventListener("resize", onMove);
    };
  }, [open, onClose, anchorRef]);

  if (!render) return null;

  const panel = createPortal(
    <div
      ref={panelRef}
      inert={closing || undefined}
      style={pos ?? { visibility: "hidden" }}
      className={cn(
        GLASS,
        "rounded-xl",
        "fixed z-90 overflow-y-auto overscroll-contain shadow-pop",
        pinned ? "" : "w-76",
        closing ? "animate-fade-out" : "animate-pop",
        pinned ? "" : "max-h-[min(calc(100dvh-9rem),24rem)]",
        className,
      )}
    >
      {children}
      {panelCue ? (
        <span
          aria-hidden="true"
          className="sticky bottom-0 -mb-5 block h-5 bg-gradient-to-t from-surface/95 via-surface/40 to-transparent"
        />
      ) : null}
    </div>,
    document.body,
  );
  return panel;
}
