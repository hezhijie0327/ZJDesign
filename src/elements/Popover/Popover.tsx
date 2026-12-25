import type { RefObject } from "react";
import { type CSSProperties, type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useExitPresence, useScrollCue } from "../../hooks/index.ts";
import { clampViewportX, FLOAT_MARGIN } from "../../lib/float.ts";
import { cn, GLASS, MENU } from "../../styles/index.ts";
import { PanelHeader } from "../PanelHeader/index.ts";

export interface PopoverProps {
  open: boolean;
  onClose: () => void;
  /** Which edge of the anchor the panel attaches to. "auto" (the default)
   *  measures the viewport and flips above the anchor when there is no room
   *  below it. */
  side?: "auto" | "bottom" | "top";
  align?: "center" | "start" | "end";
  /** Glass material: "strong" (92% glass, MENU shell — text-dense menus and
   *  forms, the default) or "glass" (78% optical glass card). */
  variant?: "glass" | "strong";
  /** Match the panel width to the anchor's live width */
  matchAnchorWidth?: boolean;
  /** Optional element id on the floating panel */
  id?: string;
  /** Optional sticky PanelHeader title at the top of the popover (renders a
   *  close button wired to `onClose`); omit for headerless menu popovers. */
  title?: ReactNode;
  /** Portal host (defaults to document.body; pass a native <dialog> shown
   *  via showModal() so the panel shares the browser top layer) */
  container?: HTMLElement | null;
  className?: string;
  children: ReactNode;
  /** The trigger element; outside clicks on it do not close the panel. */
  anchorRef: RefObject<HTMLElement | null>;
}

/** Anchored floating panel (strong glass MENU shell by default, glass-in
 *  entrance from the anchor edge and glass-out exit on --dur-fast). Closes on
 *  outside pointerdown, Escape, and page scroll; one instance per trigger —
 *  the caller owns the open state; the exit window rides useExitPresence
 *  (default 150 ms). */
export function Popover({
  open,
  onClose,
  side = "auto",
  align = "center",
  variant = "strong",
  matchAnchorWidth = false,
  id,
  title,
  container,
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
  const [placedBelow, setPlacedBelow] = useState(true);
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
    const width = matchAnchorWidth ? Math.round(rect.width) : panel.offsetWidth || 304;
    const vw = document.documentElement.clientWidth;

    if (!matchAnchorWidth && width >= vw - FLOAT_MARGIN * 2) {
      // Pin: side alignment has no room. Fixed at the viewport margins,
      // vertically following the anchor with the same flip, height capped
      // to the room found.
      const roomBelow = window.innerHeight - FLOAT_MARGIN - baseBottom;
      const roomAbove = baseTop - FLOAT_MARGIN;
      const below = side === "top" ? false : side === "bottom" ? true : roomBelow >= 160 || roomBelow >= roomAbove;
      setPinned(true);
      setPlacedBelow(below);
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
    if (!matchAnchorWidth && align === "end") desired = rect.right - width;
    else if (!matchAnchorWidth && align === "center") desired = rect.left + rect.width / 2 - width / 2;
    const left = clampViewportX(desired, width);
    const roomBelow = window.innerHeight - FLOAT_MARGIN - baseBottom;
    const roomAbove = baseTop - FLOAT_MARGIN;
    const below =
      side === "top"
        ? false
        : side === "bottom"
          ? true
          : roomBelow >= (panel.offsetHeight || 40) + 8 || roomBelow >= roomAbove;
    setPlacedBelow(below);
    setPos({
      left: Math.round(left),
      top: below ? Math.round(baseBottom + 8) : undefined,
      bottom: below ? undefined : Math.round(window.innerHeight - baseTop + 8),
      maxHeight: Math.max(120, Math.round((below ? roomBelow : roomAbove) - 8)),
      maxWidth: vw - FLOAT_MARGIN * 2,
      width: matchAnchorWidth ? width : undefined,
      visibility: "visible",
    });
  }, [open, render, side, align, anchorRef, matchAnchorWidth]);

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
      const target = event.target;
      if (target instanceof Node && panelRef.current?.contains(target)) {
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

  const glassStyle = {
    "--glass-in-x": "0px",
    "--glass-in-y": placedBelow ? "-0.25rem" : "0.25rem",
  } as CSSProperties;

  return createPortal(
    <div
      ref={panelRef}
      id={id}
      inert={closing || undefined}
      style={{ ...(pos ?? { visibility: "hidden" }), ...glassStyle }}
      className={cn(
        variant === "strong" ? MENU : cn("rounded-menu", GLASS),
        "fixed z-90 overflow-y-auto overscroll-contain",
        placedBelow ? "origin-top" : "origin-bottom",
        !pinned && !matchAnchorWidth && "w-76",
        closing ? "pointer-events-none animate-glass-out" : "animate-glass-in",
        !pinned && "max-h-[min(calc(100dvh-9rem),24rem)]",
        className,
      )}
    >
      {title ? <PanelHeader className="sticky top-0 z-10" title={title} onClose={onClose} /> : null}
      {children}
      {panelCue ? (
        <span
          aria-hidden="true"
          className="sticky bottom-0 -mb-5 block h-5 bg-gradient-to-t from-glass-strong via-glass-strong/40 to-transparent"
        />
      ) : null}
    </div>,
    container ?? document.body,
  );
}
