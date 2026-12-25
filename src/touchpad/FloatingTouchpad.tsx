import { X } from "lucide-react";

import { GripDots } from "../atoms/GripDots/GripDots.tsx";
import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import type { DragPos } from "../hooks/useDragPosition.ts";
import { useFloatingWindow } from "../hooks/useFloatingWindow.ts";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { EYEBROW, GLASS_STRONG } from "../styles/fragments.ts";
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

/** The touchpad as ONE draggable glass window (`GLASS_STRONG` shell + grip
 *  header + close) wrapping a single opaque recessed matte tray (`Touchpad
 *  bare`) — never glass-on-glass blur stacking. Position/drag/inertia/Escape
 *  come from the shared `useFloatingWindow` hook. */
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

  const { panelRef, onHeaderPointerDown, windowStyle } = useFloatingWindow({
    position,
    onPositionChange,
    topClearance,
    enabled: true,
    inertia: true,
    closeOnEscape,
    onClose,
    closing,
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
      style={windowStyle}
      role="group"
      aria-label={title}
    >
      {/* Header doubles as the drag handle */}
      <div
        className="flex cursor-grab touch-none items-center justify-between px-4 pt-2.5 active:cursor-grabbing"
        onPointerDown={onHeaderPointerDown}
      >
        <p className={cn(EYEBROW, "flex items-center gap-2")}>
          <span aria-hidden="true" className="inline-block text-ink-3">
            <GripDots />
          </span>
          {title}
        </p>
        {onClose && (
          <IconButton label={close} onClick={onClose} className="size-8" size="sm">
            <X aria-hidden="true" className="size-4" />
          </IconButton>
        )}
      </div>

      <div className="px-3 pt-1.5 pb-3">
        <Touchpad
          bare
          wheelDirection={wheelDirection}
          wheelInterval={wheelInterval}
          onMouse={onMouse}
          labels={{ title }}
        />
      </div>
    </div>
  );
}
