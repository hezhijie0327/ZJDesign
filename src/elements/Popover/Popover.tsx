import type { KeyboardEvent as ReactKeyboardEvent, RefObject } from "react";
import { type CSSProperties, type ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useExitPresence } from "../../hooks/useExitPresence.ts";
import { useScrollCue } from "../../hooks/useScrollCue.ts";
import {
  clampViewportX,
  FLOAT_MARGIN,
  fixedStyleInContainer,
  getClippingAncestors,
  isAnchorInView,
} from "../../lib/float.ts";
import { getFocusableElements, useOverlayLayer } from "../../lib/overlayStack.ts";
import { cn } from "../../styles/cn.ts";
import { GLASS, MENU } from "../../styles/fragments.ts";
import { useOverlayMenuHost, useOverlayPanel } from "../Drawer/overlayPanel.ts";
import { PanelHeader } from "../PanelHeader/PanelHeader.tsx";

export interface PopoverProps {
  open: boolean;
  onClose: () => void;
  /** Which edge of the anchor the panel attaches to. "auto" (default) flips
   *  above the anchor when there is not enough room below it. */
  side?: "auto" | "bottom" | "top";
  align?: "center" | "start" | "end";
  /** Glass material for headerless menus: "strong" (92% glass, MENU shell — default)
   *  or "glass" (78%). A titled panel is always opaque `bg-surface` paper. */
  variant?: "glass" | "strong";
  /** Match the panel width to the anchor's live width */
  matchAnchorWidth?: boolean;
  /** Optional element id on the floating panel */
  id?: string;
  /** Explicit ARIA role on the panel (e.g. "dialog" when trigger uses
   *  aria-haspopup="dialog"); omitted keeps a role-less panel wrapper. */
  role?: string;
  /** Optional sticky PanelHeader title at the top (renders close button);
   *  switches the panel to an opaque surface/paper shell for settings/forms. */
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

/** Anchored floating panel: headerless menu rides the strong-glass `MENU` shell
 *  (or `GLASS` for variant="glass"); a `title` settings/form panel rides opaque
 *  `bg-surface` + matte `paper-optics` with matching header and bottom fade so
 *  reading text never sits on glass. Escape rides the shared overlay stack so
 *  only the topmost open overlay closes. Intentional dismissal: outside
 *  pointerdown, genuine outside wheel/touch pan, resize, or the anchor leaving
 *  its viewport / clipping-ancestor rect close it; panel-internal scroll and
 *  programmatic/smooth outer scroll never dismiss on their own (the panel
 *  tracks its anchor via coalesced rAF and closes only when the anchor leaves). */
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
  const setPanelRef = useCallback((el: HTMLDivElement | null) => {
    panelRef.current = el;
    setPanelEl(el);
  }, []);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const overlayMenuHost = useOverlayMenuHost();
  const overlayPanel = useOverlayPanel();
  const portalHost =
    container ?? overlayMenuHost ?? overlayPanel ?? (typeof document !== "undefined" ? document.body : null);
  const portalHostRef = useRef<HTMLElement | null>(portalHost);
  portalHostRef.current = portalHost;
  const { render, closing } = useExitPresence(open);
  const panelCue = useScrollCue(bodyRef, open && !closing);
  const [pos, setPos] = useState<CSSProperties | null>(null);
  const [pinned, setPinned] = useState(false);
  const [placedBelow, setPlacedBelow] = useState(true);
  const posKeyRef = useRef<string>("");
  const clippingAncestorsRef = useRef<HTMLElement[]>([]);
  const syncRafRef = useRef<number | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const preOpenFocusRef = useRef<HTMLElement | null>(null);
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

  const cancelPendingSync = useCallback(() => {
    if (syncRafRef.current !== null) {
      window.cancelAnimationFrame(syncRafRef.current);
      syncRafRef.current = null;
    }
  }, []);

  /** Recompute fixed placement from the live anchor rect, deduped so repeated
   *  scroll frames with unchanged geometry never re-render. */
  const positionPanel = useCallback(
    (panelOverride?: HTMLDivElement | null) => {
      const anchor = anchorRef.current;
      const panel = panelOverride ?? panelRef.current;
      if (!anchor || !panel) return;
      const rect = anchor.getBoundingClientRect();
      const bar = anchor.closest("[data-zj-bar]");
      const barRect = bar instanceof HTMLElement ? bar.getBoundingClientRect() : null;
      const baseBottom = barRect ? barRect.bottom : rect.bottom;
      const baseTop = barRect ? barRect.top : rect.top;
      const width = matchAnchorWidth ? Math.round(rect.width) : panel.offsetWidth || 304;
      // Keep one viewport width basis with clampViewportX and CSS 100vw (clientWidth subtracts classic scrollbars).
      const vw = window.innerWidth;

      let nextPos: CSSProperties;
      let nextPinned = false;
      if (!matchAnchorWidth && width >= vw - FLOAT_MARGIN * 2) {
        const roomBelow = window.innerHeight - FLOAT_MARGIN - baseBottom;
        const roomAbove = baseTop - FLOAT_MARGIN;
        const below = side === "top" ? false : side === "bottom" ? true : roomBelow >= 160 || roomBelow >= roomAbove;
        nextPinned = true;
        nextPos = below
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
            };
        const localPos = fixedStyleInContainer(nextPos, portalHostRef.current);
        const key = JSON.stringify([localPos, nextPinned, below]);
        if (key !== posKeyRef.current) {
          posKeyRef.current = key;
          setPinned(nextPinned);
          setPlacedBelow(below);
          setPos(localPos);
        }
        return;
      }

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
      nextPos = {
        left: Math.round(left),
        top: below ? Math.round(baseBottom + 8) : undefined,
        bottom: below ? undefined : Math.round(window.innerHeight - baseTop + 8),
        // Respect the 24rem (384px) design ceiling (style prop below still overrides).
        maxHeight: Math.min(384, Math.max(120, Math.round((below ? roomBelow : roomAbove) - 8))),
        maxWidth: vw - FLOAT_MARGIN * 2,
        width: matchAnchorWidth ? width : undefined,
        visibility: "visible",
      };
      const localPos = fixedStyleInContainer(nextPos, portalHostRef.current);
      const key = JSON.stringify([localPos, nextPinned, below]);
      if (key !== posKeyRef.current) {
        posKeyRef.current = key;
        setPinned(nextPinned);
        setPlacedBelow(below);
        setPos(localPos);
      }
    },
    [align, anchorRef, matchAnchorWidth, side],
  );

  // `panelEl` state guarantees a post-commit layout pass after ancestor anchorRef
  // host refs are attached (child layout effects run before ancestor host refs attach).
  useLayoutEffect(() => {
    if (!open || !render) return;
    portalHostRef.current = portalHost;
    clippingAncestorsRef.current = getClippingAncestors(anchorRef.current);
    positionPanel(panelEl);
  }, [open, render, positionPanel, anchorRef, panelEl, portalHost]);

  // Track the pre-open focused element while closed: child autoFocus (e.g.
  // ModelSelect's lazy ChatFieldEditor fallback textarea) fires before this
  // parent's passive effect, and unmounts on close.
  useEffect(() => {
    if (open) return;
    if (document.activeElement instanceof HTMLElement) {
      preOpenFocusRef.current = document.activeElement;
    }
    const onFocusIn = (event: FocusEvent) => {
      if (event.target instanceof HTMLElement) preOpenFocusRef.current = event.target;
    };
    document.addEventListener("focusin", onFocusIn);
    return () => document.removeEventListener("focusin", onFocusIn);
  }, [open]);

  // Focus return & optional focus-in (remember trigger BEFORE moving focus)
  useEffect(() => {
    if (open && render) {
      if (!wasOpenRef.current) {
        const active = document.activeElement;
        returnFocusRef.current =
          anchorRef.current ??
          preOpenFocusRef.current ??
          (active instanceof HTMLElement && !panelRef.current?.contains(active) ? active : null);
      }
      wasOpenRef.current = true;
      if (focusOnOpen && panelRef.current && !panelRef.current.contains(document.activeElement)) {
        const first = getFocusableElements(panelRef.current)[0];
        (first ?? panelRef.current).focus({ preventScroll: true });
      }
      return;
    }
    if (!wasOpenRef.current) return;
    wasOpenRef.current = false;
    const target = returnFocusRef.current;
    returnFocusRef.current = null;
    const current = document.activeElement;
    if (target?.isConnected && (current === null || current === document.body || panelRef.current?.contains(current))) {
      target.focus({ preventScroll: true });
    }
  }, [open, render, focusOnOpen, anchorRef]);

  useEffect(() => {
    if (!open) return;

    clippingAncestorsRef.current = getClippingAncestors(anchorRef.current);
    positionPanel(); // passive post-ref fallback (deduped by posKeyRef when layout pass already placed it)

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
      cancelPendingSync();
      onCloseRef.current();
    };
    const scheduleAnchorSync = () => {
      if (syncRafRef.current !== null) return;
      syncRafRef.current = window.requestAnimationFrame(() => {
        syncRafRef.current = null;
        const anchor = anchorRef.current;
        if (!anchor?.isConnected || !isAnchorInView(anchor.getBoundingClientRect(), clippingAncestorsRef.current)) {
          onCloseRef.current();
          return;
        }
        positionPanel();
      });
    };
    const onScroll = (event: Event) => {
      const target = event.target;
      if (target instanceof Node && panelRef.current?.contains(target)) {
        return; // panel/body scrolling inside the popover never closes it
      }
      scheduleAnchorSync();
    };
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || (event.deltaX === 0 && event.deltaY === 0)) return; // pinch-zoom / zero-delta noise
      const target = event.target as Node | null;
      if (target && panelRef.current?.contains(target)) return; // wheel inside popover body
      cancelPendingSync();
      onCloseRef.current();
    };
    const onTouchMove = (event: TouchEvent) => {
      const target = event.target as Node | null;
      if (target && panelRef.current?.contains(target)) return;
      cancelPendingSync();
      onCloseRef.current();
    };
    const onResize = () => {
      cancelPendingSync();
      onCloseRef.current();
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelPendingSync();
      document.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("scroll", onScroll, { capture: true } as EventListenerOptions);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("resize", onResize);
    };
  }, [open, anchorRef, positionPanel, cancelPendingSync]);

  if (!render || !portalHost) return null;

  const glassStyle = {
    "--glass-in-x": "0px",
    "--glass-in-y": placedBelow ? "-0.25rem" : "0.25rem",
  } as CSSProperties;

  // Intersect the viewport-room cap from positioning with caller style.maxHeight
  // via CSS min() so neither silently drops the other (never exceeds room and
  // never exceeds caller's cap). In browsers getComputedStyle resolves min() to px.
  const toCssSize = (v: string | number) => (typeof v === "number" ? `${v}px` : v);
  const roomCap = pos?.maxHeight;
  const callerCap = style?.maxHeight;
  const mergedMaxHeight =
    roomCap !== undefined && callerCap !== undefined
      ? `min(${toCssSize(roomCap)}, ${toCssSize(callerCap)})`
      : (callerCap ?? roomCap);

  return createPortal(
    // biome-ignore lint/a11y/noStaticElementInteractions: optional composite-widget key driver on panel (caller passes role for menu/dialog)
    <div
      ref={setPanelRef}
      id={id}
      {...(role ? { role } : {})}
      tabIndex={focusOnOpen ? -1 : undefined}
      onKeyDown={onKeyDown}
      inert={closing || undefined}
      style={{
        ...(pos ?? { visibility: "hidden" }),
        ...glassStyle,
        ...style,
        ...(mergedMaxHeight !== undefined ? { maxHeight: mergedMaxHeight } : {}),
      }}
      className={cn(
        title
          ? "rounded-menu border border-line bg-surface paper-optics p-0 shadow-pop"
          : variant === "strong"
            ? MENU
            : cn("rounded-menu", GLASS),
        "fixed z-90 flex flex-col overflow-hidden overscroll-contain",
        align === "end"
          ? placedBelow
            ? "origin-top-right"
            : "origin-bottom-right"
          : align === "start"
            ? placedBelow
              ? "origin-top-left"
              : "origin-bottom-left"
            : placedBelow
              ? "origin-top"
              : "origin-bottom",
        !pinned && !matchAnchorWidth && "w-76",
        title
          ? closing
            ? "pointer-events-none animate-paper-out"
            : "animate-paper-in"
          : closing
            ? "pointer-events-none animate-glass-out"
            : "animate-glass-in",
        !pinned && "max-h-[min(calc(100dvh-9rem),24rem)]",
        className,
      )}
    >
      {title ? <PanelHeader className="shrink-0" title={title} onClose={onClose} /> : null}
      <div ref={bodyRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {children}
        {panelCue ? (
          <span
            aria-hidden="true"
            className={cn(
              "sticky bottom-0 block h-5 bg-gradient-to-t to-transparent",
              title ? "from-surface via-surface/40" : "from-glass-strong via-glass-strong/40",
            )}
          />
        ) : null}
      </div>
    </div>,
    portalHost,
  );
}
