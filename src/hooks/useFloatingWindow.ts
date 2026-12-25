import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { DragPos } from "./useDragPosition.ts";
import { clampToViewport, useDragPosition } from "./useDragPosition.ts";

export interface UseFloatingWindowOptions {
  /** Controlled position (pass `position` + `onPositionChange`) or omit for uncontrolled. */
  position?: DragPos | null;
  onPositionChange?: (pos: DragPos) => void;
  /** Viewport-top clearance for the clamp (sticky app bar height + margin). Default 64. */
  topClearance?: number;
  /** Whether floating window placement/drag/resize clamp are active (false on mobile sheet mode). Default true. */
  enabled?: boolean;
  /** Opt-in bounded release momentum coast on header drags. Default true. */
  inertia?: boolean;
  /** Extra pointerdown ignore predicate (composed with built-in button/primary-button guards). */
  shouldIgnoreDrag?: (event: ReactPointerEvent<HTMLElement>) => boolean;
  /** Close on Escape (opt-in). Pauses while `closing` or when `event.defaultPrevented`. */
  closeOnEscape?: boolean;
  onClose?: () => void;
  closing?: boolean;
}

export interface FloatingWindowState {
  pos: DragPos | null;
  panelRef: RefObject<HTMLDivElement | null>;
  commitPos: (next: DragPos) => void;
  onHeaderPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
  windowStyle: CSSProperties;
}

/** Shared draggable floating-window lifecycle for VirtualKeyboard and
 *  FloatingTouchpad: controlled/uncontrolled position, bottom-center initial
 *  placement, viewport resize clamp, drag commit (with bounded inertia coast),
 *  and opt-in non-swallowing Escape close. */
export function useFloatingWindow({
  position,
  onPositionChange,
  topClearance = 64,
  enabled = true,
  inertia = true,
  shouldIgnoreDrag,
  closeOnEscape = false,
  onClose,
  closing = false,
}: UseFloatingWindowOptions): FloatingWindowState {
  const [innerPos, setInnerPos] = useState<DragPos | null>(null);
  const pos = position !== undefined ? position : innerPos;
  const posRef = useRef<DragPos | null>(pos);
  posRef.current = pos;
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;
  const onPositionChangeRef = useRef(onPositionChange);
  onPositionChangeRef.current = onPositionChange;
  const topClearanceRef = useRef(topClearance);
  topClearanceRef.current = topClearance;
  const shouldIgnoreRef = useRef(shouldIgnoreDrag);
  shouldIgnoreRef.current = shouldIgnoreDrag;
  const panelRef = useRef<HTMLDivElement | null>(null);

  const controlled = position !== undefined;
  const commitPos = useCallback(
    (next: DragPos) => {
      const cur = posRef.current;
      if (cur && cur.x === next.x && cur.y === next.y) return;
      if (controlled) {
        onPositionChangeRef.current?.(next);
      } else {
        setInnerPos(next);
      }
    },
    [controlled],
  );

  useLayoutEffect(() => {
    if (!enabled || !panelRef.current) return;
    const el = panelRef.current;
    const saved = posRef.current;
    const fresh = {
      x: Math.round((window.innerWidth - el.offsetWidth) / 2),
      y: Math.max(8, window.innerHeight - el.offsetHeight - 48),
    };
    commitPos(clampToViewport(saved ?? fresh, el.offsetWidth, el.offsetHeight, topClearanceRef.current));
  }, [enabled, commitPos]);

  useEffect(() => {
    if (!enabled) return;
    const onResize = () => {
      const el = panelRef.current;
      if (!el || !posRef.current) return;
      commitPos(clampToViewport(posRef.current, el.offsetWidth, el.offsetHeight, topClearanceRef.current));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [enabled, commitPos]);

  const onHeaderPointerDown = useDragPosition({
    getPos: () => posRef.current ?? { x: 0, y: 0 },
    getSize: () => {
      const el = panelRef.current;
      return { width: el?.offsetWidth ?? 0, height: el?.offsetHeight ?? 0 };
    },
    shouldIgnore: (event) =>
      !enabledRef.current ||
      !posRef.current ||
      event.button !== 0 ||
      (event.target instanceof HTMLElement && event.target.closest("button") !== null) ||
      Boolean(shouldIgnoreRef.current?.(event)),
    onMove: (next, { width, height }) => {
      commitPos(clampToViewport(next, width, height, topClearanceRef.current));
    },
    onEnd: () => {
      if (posRef.current) onPositionChangeRef.current?.(posRef.current);
    },
    inertia,
  });

  useEffect(() => {
    if (!closeOnEscape || closing || !onClose) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [closeOnEscape, closing, onClose]);

  return {
    pos,
    panelRef,
    commitPos,
    onHeaderPointerDown,
    windowStyle: enabled ? { left: pos?.x ?? -9999, top: pos?.y ?? -9999, opacity: pos ? 1 : 0 } : {},
  };
}
