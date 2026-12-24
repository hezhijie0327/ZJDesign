import { X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { GripDots } from "../atoms/GripDots/GripDots.tsx";
import { IconButton } from "../atoms/IconButton/index.ts";
import { clampToViewport, type DragPos, useDragPosition } from "../hooks/index.ts";
import { useZjT } from "../i18n/index.ts";
import { cn, EYEBROW, GLASS_STRONG } from "../styles/index.ts";
import type { TouchpadEvent } from "./gestures.ts";
import { Touchpad } from "./Touchpad.tsx";

export interface FloatingTouchpadLabels {
  title?: string;
  close?: string;
}

export interface FloatingTouchpadProps {
  /** Gesture sink: relative cursor moves, synthesized button presses and
   *  two-finger wheel reports. The host owns the transport. */
  onMouse: (event: TouchpadEvent) => void;
  /** Floating window position. Controlled: pass `position` and persist it
   *  from `onPositionChange`; uncontrolled when omitted. */
  position?: DragPos | null;
  onPositionChange?: (pos: DragPos) => void;
  labels?: FloatingTouchpadLabels;
  /** Viewport-top clearance for the clamp — the sticky app bar height plus
   *  a margin. Default 64. */
  topClearance?: number;
  onClose?: () => void;
  /** Wheel delta sign (the host's natural-scroll preference) */
  wheelDirection?: number;
  /** Minimum ms between wheel reports */
  wheelInterval?: number;
  /** Exit phase (pair with `useExitPresence`): plays `glass-out` and makes
   *  the board inert + click-transparent until the host unmounts it. */
  closing?: boolean;
  /** Close on Escape while open (default false — opt-in so global hotkeys
   *  never collide with an embedded host). Calls `onClose` and pauses during
   *  `closing`. */
  closeOnEscape?: boolean;
}

const clampPos = clampToViewport;

/** The touchpad as a draggable floating glass window (grip header, close) —
 *  the same chrome idiom as the keyboard. The gesture surface inside comes
 *  from `Touchpad`; the host maps `onMouse` onto its own transport. */
export function FloatingTouchpad({
  onMouse,
  position,
  onPositionChange,
  labels,
  topClearance = 64,
  onClose,
  wheelDirection,
  wheelInterval,
  closing = false,
  closeOnEscape = false,
}: FloatingTouchpadProps) {
  const t = useZjT();
  const title = labels?.title ?? t("touchpad.title");
  const close = labels?.close ?? t("keyboard.close");
  const panelRef = useRef<HTMLDivElement>(null);

  /* Floating window position. Controlled when `position` is passed;
     uncontrolled otherwise. null = not measured yet — the layout effect
     places a fresh window bottom-center and clamps saved ones. */
  const [innerPos, setInnerPos] = useState<DragPos | null>(null);
  const pos = position !== undefined ? position : innerPos;
  const posRef = useRef<DragPos | null>(pos);
  posRef.current = pos;
  /* Host callbacks ride refs — see VirtualKeyboard; unstable identities in
     the placement/clamp effects would loop controlled updates. */
  const onPositionChangeRef = useRef(onPositionChange);
  onPositionChangeRef.current = onPositionChange;
  const topClearanceRef = useRef(topClearance);
  topClearanceRef.current = topClearance;

  const commitPos = (next: DragPos) => {
    const cur = posRef.current;
    if (cur && cur.x === next.x && cur.y === next.y) return;
    if (position !== undefined) onPositionChangeRef.current?.(next);
    else setInnerPos(next);
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: mount-scoped placement — commitPos rides refs
  useLayoutEffect(() => {
    if (!panelRef.current) return;
    const el = panelRef.current;
    const saved = posRef.current;
    const fresh = {
      x: Math.round((window.innerWidth - el.offsetWidth) / 2),
      y: Math.max(8, window.innerHeight - el.offsetHeight - 48),
    };
    commitPos(clampPos(saved ?? fresh, el.offsetWidth, el.offsetHeight, topClearanceRef.current));
  }, []);

  /* Keep the window inside a reshaped viewport. */
  // biome-ignore lint/correctness/useExhaustiveDependencies: mount-scoped — the resize listener rides refs
  useEffect(() => {
    const onResize = () => {
      const el = panelRef.current;
      if (!el || !posRef.current) return;
      commitPos(clampPos(posRef.current, el.offsetWidth, el.offsetHeight, topClearanceRef.current));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!closeOnEscape || closing || !onClose) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [closeOnEscape, closing, onClose]);

  const onHeaderPointerDown = useDragPosition({
    getPos: () => pos ?? { x: 0, y: 0 },
    getSize: () => {
      const el = panelRef.current;
      return { width: el?.offsetWidth ?? 0, height: el?.offsetHeight ?? 0 };
    },
    shouldIgnore: (event) =>
      !posRef.current ||
      event.button !== 0 ||
      (event.target instanceof HTMLElement && event.target.closest("button") !== null),
    onMove: (next, { width, height }) => {
      commitPos(clampPos(next, width, height, topClearanceRef.current));
    },
    onEnd: () => {
      if (posRef.current) onPositionChangeRef.current?.(posRef.current);
    },
  });

  return (
    <div
      ref={panelRef}
      className={cn(
        "fixed z-90 w-80 max-w-[calc(100vw-1rem)] rounded-panel select-none",
        GLASS_STRONG,
        closing ? "animate-glass-out pointer-events-none" : "animate-glass-in",
      )}
      inert={closing}
      style={{ left: pos?.x ?? -9999, top: pos?.y ?? -9999, opacity: pos ? 1 : 0 }}
      role="group"
      aria-label={title}
    >
      {/* Header doubles as the drag handle */}
      <div
        className="flex cursor-grab touch-none items-center justify-between px-4 pt-2 active:cursor-grabbing"
        onPointerDown={onHeaderPointerDown}
      >
        <p className={cn(EYEBROW, "flex items-center gap-2")}>
          <span aria-hidden="true" className="inline-block text-ink-3">
            <GripDots />
          </span>
          {title}
        </p>
        {onClose && (
          <IconButton label={close} onClick={onClose} className="size-8">
            <X aria-hidden="true" className="size-4" />
          </IconButton>
        )}
      </div>

      <div className="px-3 pb-3 pt-1">
        <Touchpad wheelDirection={wheelDirection} wheelInterval={wheelInterval} onMouse={onMouse} labels={{ title }} />
      </div>
    </div>
  );
}
