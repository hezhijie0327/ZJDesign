import type { KeyboardEvent as ReactKeyboardEvent, RefObject } from "react";
import { type CSSProperties, type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useExitPresence } from "../../hooks/useExitPresence.ts";
import { useScrollCue } from "../../hooks/useScrollCue.ts";
import { clampViewportX, FLOAT_MARGIN } from "../../lib/float.ts";
import { getFocusableElements, useOverlayLayer } from "../../lib/overlayStack.ts";
import { cn } from "../../styles/cn.ts";
import { GLASS, MENU } from "../../styles/fragments.ts";
import { PanelHeader } from "../PanelHeader/PanelHeader.tsx";

export interface PopoverProps {
  open: boolean;
  onClose: () => void;
  /** Which edge of the anchor the panel attaches to. "auto" (default) flips
   *  above the anchor when there is not enough room below it. */
  side?: "auto" | "bottom" | "top";
  align?: "center" | "start" | "end";
  /** Glass material: "strong" (92% glass, MENU shell — default) or "glass" (78%). */
  variant?: "glass" | "strong";
  /** Match the panel width to the anchor's live width */
  matchAnchorWidth?: boolean;
  /** Optional element id on the floating panel */
  id?: string;
  /** Explicit ARIA role on the panel (e.g. "dialog" when trigger uses
   *  aria-haspopup="dialog"); omitted keeps a role-less panel wrapper. */
  role?: string;
  /** Optional sticky PanelHeader title at the top (renders close button). */
  title?: ReactNode;
  /** Portal host (defaults to document.body; pass a native <dialog> or overlay
   *  panel so the popover shares that stacking / browser top-layer context). */
  container?: HTMLElement | null;
  className?: string;
  /** Extra inline styles merged after computed placement (e.g. maxHeight cap) */
  style?: CSSProperties;
  children: ReactNode;
  /** The trigger element; outside clicks on it do not close the panel. */
  anchorRef: RefObject<HTMLElement | null>;
  /** Move focus into the panel on open (first focusable child, or the panel).
   *  Focus returns to the trigger on close as before. */
  focusOnOpen?: boolean;
  /** React keydown handler attached on the panel (menu Arrow key drivers). */
  onKeyDown?: (event: ReactKeyboardEvent<HTMLDivElement>) => void;
}

/** Anchored floating panel (strong glass MENU shell by default, glass-in/out).
 *  Escape rides the shared overlay stack so only the topmost open overlay
 *  closes (a popover open over a Modal never closes the Modal behind it).
 *  Closes on outside pointerdown and page scroll/resize. */
export function Popover({
  open,
  onClose,
  side = "auto",
  align = "center",
  variant = "strong",
  matchAnchorWidth = false,
  id,
  role,
  title,
  container,
  className,
  style,
  children,
  anchorRef,
  focusOnOpen = false,
  onKeyDown,
}: PopoverProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [panelEl, setPanelEl] = useState<HTMLDivElement | null>(null);
  const { render, closing } = useExitPresence(open);
  const panelCue = useScrollCue(panelRef, open && !closing);
  const [pos, setPos] = useState<CSSProperties | null>(null);
  const [pinned, setPinned] = useState(false);
  const [placedBelow, setPlacedBelow] = useState(true);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Overlay stack layer (above any enclosing Modal layer): Escape handled here
  useOverlayLayer({
    active: Boolean(render && open && !closing),
    getNode: () => panelRef.current,
    trapFocus: false,
    onEscape: () => onCloseRef.current(),
    escapeEnabled: true,
  });

  useLayoutEffect(() => {
    if (!open || !render) return;
    const anchor = anchorRef.current;
    const panel = panelEl ?? panelRef.current;
    if (!anchor || !panel) return;
    const rect = anchor.getBoundingClientRect();
    const bar = anchor.closest("[data-zj-bar]");
    const barRect = bar instanceof HTMLElement ? bar.getBoundingClientRect() : null;
    const baseBottom = barRect ? barRect.bottom : rect.bottom;
    const baseTop = barRect ? barRect.top : rect.top;
    const width = matchAnchorWidth ? Math.round(rect.width) : panel.offsetWidth || 304;
    // Keep one viewport width basis with clampViewportX and CSS 100vw (clientWidth subtracts classic scrollbars).
    const vw = window.innerWidth;

    if (!matchAnchorWidth && width >= vw - FLOAT_MARGIN * 2) {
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
              maxHeight: Math.min(384, Math.max(120, Math.round(roomBelow - 8))),
              visibility: "visible",
            }
          : {
              left: FLOAT_MARGIN,
              right: FLOAT_MARGIN,
              bottom: Math.round(window.innerHeight - baseTop + 8),
              maxHeight: Math.min(384, Math.max(120, Math.round(roomAbove - 8))),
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
      // Respect the 24rem (384px) design ceiling (style prop below still overrides).
      maxHeight: Math.min(384, Math.max(120, Math.round((below ? roomBelow : roomAbove) - 8))),
      maxWidth: vw - FLOAT_MARGIN * 2,
      width: matchAnchorWidth ? width : undefined,
      visibility: "visible",
    });
  }, [open, render, side, align, anchorRef, matchAnchorWidth, panelEl]);

  // Focus return & optional focus-in (remember trigger BEFORE moving focus)
  useEffect(() => {
    if (open && render) {
      if (!wasOpenRef.current && document.activeElement instanceof HTMLElement) {
        returnFocusRef.current = document.activeElement;
      }
      wasOpenRef.current = true;
      if (focusOnOpen && panelRef.current && !panelRef.current.contains(document.activeElement)) {
        const first = getFocusableElements(panelRef.current)[0];
        (first ?? panelRef.current).focus();
      }
      return;
    }
    wasOpenRef.current = false;
    if (returnFocusRef.current) {
      returnFocusRef.current.focus?.();
      returnFocusRef.current = null;
    }
  }, [open, render, focusOnOpen]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target) || anchorRef.current?.contains(target)) {
        return;
      }
      // Only exempt a listbox OWNED by this popover (aria-controls linkage or
      // anchored combobox) — never exempt unrelated listboxes page-wide.
      if (target instanceof Element) {
        const listbox = target.closest('[role="listbox"]');
        const lbId = listbox?.getAttribute("id");
        if (listbox && lbId) {
          const escId = typeof CSS !== "undefined" && CSS.escape ? CSS.escape(lbId) : lbId;
          const ownedByPanel = Boolean(panelRef.current?.querySelector(`[aria-controls="${escId}"]`));
          const ownedByAnchor = anchorRef.current?.getAttribute("aria-controls") === lbId;
          const ownedByMenuId = anchorRef.current?.closest(`#${escId}`) !== null;
          if (ownedByPanel || ownedByAnchor || ownedByMenuId) return;
        }
      }
      onCloseRef.current();
    };
    const onMove = (event: Event) => {
      const target = event.target;
      if (target instanceof Node && panelRef.current?.contains(target)) {
        return;
      }
      onCloseRef.current();
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("scroll", onMove, true);
    window.addEventListener("resize", onMove);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("scroll", onMove, true);
      window.removeEventListener("resize", onMove);
    };
  }, [open, anchorRef]);

  if (!render) return null;

  const glassStyle = {
    "--glass-in-x": "0px",
    "--glass-in-y": placedBelow ? "-0.25rem" : "0.25rem",
  } as CSSProperties;

  return createPortal(
    // biome-ignore lint/a11y/noStaticElementInteractions: optional composite-widget key driver on panel (caller passes role for menu/dialog)
    <div
      ref={(el) => {
        panelRef.current = el;
        setPanelEl(el);
      }}
      id={id}
      {...(role ? { role } : {})}
      tabIndex={focusOnOpen ? -1 : undefined}
      onKeyDown={onKeyDown}
      inert={closing || undefined}
      style={{ ...(pos ?? { visibility: "hidden" }), ...glassStyle, ...style }}
      className={cn(
        variant === "strong"
          ? title
            ? "rounded-menu border border-line bg-surface p-0 shadow-pop"
            : MENU
          : cn("rounded-menu", GLASS),
        "fixed z-90 flex flex-col overflow-hidden overscroll-contain",
        placedBelow ? "origin-top" : "origin-bottom",
        !pinned && !matchAnchorWidth && "w-76",
        closing ? "pointer-events-none animate-glass-out" : "animate-glass-in",
        !pinned && "max-h-[min(calc(100dvh-9rem),24rem)]",
        className,
      )}
    >
      {title ? <PanelHeader className="shrink-0" title={title} onClose={onClose} /> : null}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {children}
        {panelCue ? (
          <span
            aria-hidden="true"
            className="sticky bottom-0 block h-5 bg-gradient-to-t from-glass-strong via-glass-strong/40 to-transparent"
          />
        ) : null}
      </div>
    </div>,
    container ?? document.body,
  );
}
