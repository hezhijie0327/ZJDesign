import { useEffect, useMemo, useRef } from "react";

import { useZjT } from "../i18n/index.ts";
import { cn, GLASS } from "../styles/index.ts";
import {
  createInitialTouchpadState,
  createTouchpadHandlers,
  type TouchpadEvent,
  type TouchpadState,
} from "./gestures.ts";

export interface TouchpadLabels {
  title?: string;
  leftClick?: string;
  rightClick?: string;
}

export interface TouchpadProps {
  /** Gesture sink: relative cursor moves, synthesized button presses and
   *  two-finger wheel reports. The host owns the transport. */
  onMouse: (event: TouchpadEvent) => void;
  labels?: TouchpadLabels;
  /** Two-finger scroll throttle (ms). Default 50. */
  wheelInterval?: number;
  /** +1 = dragging down scrolls down. Default 1. */
  wheelDirection?: number;
  /** Render the physical left/right click bar under the surface. */
  clickBar?: boolean;
  className?: string;
}

/** The family virtual touchpad: a laptop-style gesture surface. Drag moves
 *  the cursor, tap clicks, two fingers scroll, long-press right-clicks (with
 *  a haptic tick); an optional click bar adds physical left/right buttons.
 *  The host maps `onMouse` events onto its own pointer transport. */
export function Touchpad({
  onMouse,
  labels,
  wheelInterval = 50,
  wheelDirection = 1,
  clickBar = true,
  className,
}: TouchpadProps) {
  const t = useZjT();
  const title = labels?.title ?? t("touchpad.title");
  const leftLabel = labels?.leftClick ?? t("touchpad.left");
  const rightLabel = labels?.rightClick ?? t("touchpad.right");

  const stateRef = useRef<TouchpadState>(createInitialTouchpadState());
  const onMouseRef = useRef(onMouse);
  onMouseRef.current = onMouse;

  const handlers = useMemo(
    () =>
      createTouchpadHandlers(stateRef.current, {
        onEvent: (event) => onMouseRef.current(event),
        wheelInterval,
        wheelDirection,
      }),
    [wheelInterval, wheelDirection],
  );

  const padRef = useRef<HTMLDivElement>(null);

  /* Physical wheels over the surface also scroll — React's wheel listener is
     passive, and the pad must not hand the delta to the page scroller. */
  useEffect(() => {
    const pad = padRef.current;
    if (!pad) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      handlers.handleWheel(e.deltaY);
    };
    pad.addEventListener("wheel", onWheel, { passive: false });
    return () => pad.removeEventListener("wheel", onWheel);
  }, [handlers]);

  useEffect(() => () => handlers.cleanup(), [handlers]);

  const clickButton = (button: 0 | 2) => ({
    type: "button" as const,
    "aria-label": button === 0 ? leftLabel : rightLabel,
    // Windows virtual touchpad idiom: two seamless half-width button areas
    // sharing the pad's material, split by a hairline — no visible text.
    className: cn(
      "flex-1 h-12 bg-surface-2 select-none touch-none",
      "transition-colors dur-fast hover:bg-surface",
      "active:bg-accent-strong",
    ),
    onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => {
      e.preventDefault();
      onMouse({ type: "button", button, down: true });
    },
    onPointerUp: () => onMouse({ type: "button", button, down: false }),
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  });

  return (
    <div className={cn("rounded-panel p-2 select-none", GLASS, className)} role="group" aria-label={title}>
      <div className="overflow-hidden rounded-[calc(var(--radius-panel)-0.5rem)] bg-surface-2">
        <div
          ref={padRef}
          role="application"
          aria-label={title}
          // touch-none keeps the browser gestures off the pad; the handlers own it
          className={cn(
            "relative h-44 w-full touch-none select-none bg-surface-2",
            "cursor-grab active:cursor-grabbing",
          )}
          onPointerDown={(e) => {
            e.preventDefault();
            e.currentTarget.setPointerCapture(e.pointerId);
            handlers.handlePointerDown(e.nativeEvent);
          }}
          onPointerMove={(e) => handlers.handlePointerMove(e.nativeEvent)}
          onPointerUp={(e) => handlers.handlePointerUp(e.nativeEvent)}
          onPointerCancel={(e) => {
            e.preventDefault();
            handlers.handlePointerCancel();
          }}
          onContextMenu={(e) => e.preventDefault()}
        >
          {/* trackpad tick marks: a faint center dot, purely decorative */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-line"
          />
        </div>
        {clickBar && (
          <div className="flex border-t border-line">
            <button {...clickButton(0)} />
            <div aria-hidden="true" className="w-px bg-line" />
            <button {...clickButton(2)} />
          </div>
        )}
      </div>
    </div>
  );
}
