import type { PointerEvent as ReactPointerEvent } from "react";
import { useEffect, useRef } from "react";

export interface DragPos {
  x: number;
  y: number;
}

export interface DragSize {
  width: number;
  height: number;
}

interface DragPositionOptions {
  /** The dragged element's current position — snapshotted ONCE at pointerdown.
   *  Reading the live position per move would re-add the accumulated pointer
   *  delta on every event and send the element flying off-screen. */
  getPos: () => DragPos;
  /** The sized element feeds the caller's clamping — the handle is often
   *  smaller than the window it moves. Re-read on every move. */
  getSize: () => DragSize;
  /** Fired when the drag actually starts (pointer captured). */
  onStart?: () => void;
  /** Absolute tentative position (pointerdown snapshot + pointer delta) and
   *  the current element size; the caller clamps against its viewport policy. */
  onMove: (pos: DragPos, size: DragSize) => void;
  /** Fired on pointerup — persist the final position here. */
  onEnd?: () => void;
  /** Return true to skip this pointerdown (wrong button, presses on nested
   *  buttons, disabled modes). */
  shouldIgnore?: (event: ReactPointerEvent<HTMLElement>) => boolean;
}

/** Shared pointer-drag for floating chrome (toolbar pill, virtual keyboard
 *  window): snapshots the element position at pointerdown, reports each move
 *  as snapshot + pointer delta with the live element size so the caller
 *  clamps, and owns the window listener lifecycle — a mid-drag unmount must
 *  not leave the listeners hanging until the next pointerup. */
/** Clamp a floating surface against the viewport (8px gutters, a top
 *  clearance for the fixed chrome) — the shared policy of the draggable
 *  chrome (VirtualKeyboard, FloatingTouchpad, FloatPanel). */
export function clampToViewport(pos: DragPos, width: number, height: number, topClearance: number): DragPos {
  return {
    x: Math.max(8, Math.min(window.innerWidth - width - 8, pos.x)),
    y: Math.max(topClearance, Math.min(window.innerHeight - height - 8, pos.y)),
  };
}

export function useDragPosition({ getPos, getSize, onStart, onMove, onEnd, shouldIgnore }: DragPositionOptions) {
  const cleanupRef = useRef<(() => void) | null>(null);
  const optionsRef = useRef({ getPos, getSize, onStart, onMove, onEnd, shouldIgnore });
  optionsRef.current = { getPos, getSize, onStart, onMove, onEnd, shouldIgnore };

  useEffect(() => () => cleanupRef.current?.(), []);

  return (event: ReactPointerEvent<HTMLElement>) => {
    const options = optionsRef.current;
    if (options.shouldIgnore?.(event)) return;
    event.preventDefault();
    options.onStart?.();
    // a copy: the caller's store may mutate its position object in place
    const origin = { ...options.getPos() };
    const startX = event.clientX;
    const startY = event.clientY;

    const onPointerMove = (move: PointerEvent) => {
      options.onMove(
        { x: origin.x + (move.clientX - startX), y: origin.y + (move.clientY - startY) },
        options.getSize(),
      );
    };
    const onPointerUp = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      cleanupRef.current = null;
      options.onEnd?.();
    };
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    cleanupRef.current = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  };
}
