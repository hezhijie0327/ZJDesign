import {
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  useEffect,
  useMemo,
  useRef,
} from "react";

import { Button } from "../atoms/Button/Button.tsx";
import { Divider } from "../atoms/Divider/Divider.tsx";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { GLASS } from "../styles/fragments.ts";
import type { TouchpadEvent, TouchpadState } from "./gestures.ts";
import { createInitialTouchpadState, createTouchpadHandlers } from "./gestures.ts";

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
  /** Render without the outer `GLASS` shell for embedding inside an existing
   *  glass window (FloatingTouchpad) — draws an opaque recessed `bg-surface-2`
   *  matte tray instead so glass never stacks on glass. Default false. */
  bare?: boolean;
  className?: string;
}

function safeCapture(el: HTMLElement, pointerId: number): void {
  try {
    el.setPointerCapture(pointerId);
  } catch {
    // jsdom / synthetic pointer without active capture support
  }
}

function safeReleaseCapture(el: HTMLElement, pointerId: number): void {
  try {
    if (typeof el.releasePointerCapture === "function") {
      el.releasePointerCapture(pointerId);
    }
  } catch {
    // already released
  }
}

/** One physical click bar (left/right): pointer capture + guarded release on
 *  pointerup / pointercancel / lostpointercapture / pointerleave / blur, plus
 *  keyboard Enter/Space press-release — a press can never stick a mouse button. */
function ClickBarButton({
  button,
  label,
  onMouse,
}: {
  button: 0 | 2;
  label: string;
  onMouse: (event: TouchpadEvent) => void;
}) {
  const heldRef = useRef<"pointer" | "keyboard" | null>(null);

  const press = (source: "pointer" | "keyboard") => {
    if (heldRef.current !== null) return;
    heldRef.current = source;
    onMouse({ type: "button", button, down: true });
  };
  const release = (source?: "pointer" | "keyboard") => {
    if (heldRef.current === null) return;
    if (source && heldRef.current !== source) return;
    heldRef.current = null;
    onMouse({ type: "button", button, down: false });
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    if (!event.repeat) press("keyboard");
  };
  const onKeyUp = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    release("keyboard");
  };

  return (
    <Button
      aria-label={label}
      className={cn(
        "h-12 flex-1 rounded-none bg-surface-2 select-none touch-none",
        "transition-colors dur-fast hover:bg-surface",
        "active:bg-accent-strong",
      )}
      onBlur={() => release()}
      onKeyDown={onKeyDown}
      onKeyUp={onKeyUp}
      onPointerCancel={() => release("pointer")}
      onPointerDown={(event: ReactPointerEvent<HTMLButtonElement>) => {
        event.preventDefault();
        safeCapture(event.currentTarget, event.pointerId);
        press("pointer");
      }}
      onPointerLeave={() => release("pointer")}
      onPointerUp={(event: ReactPointerEvent<HTMLButtonElement>) => {
        safeReleaseCapture(event.currentTarget, event.pointerId);
        release("pointer");
      }}
      variant="bare"
    />
  );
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
  bare = false,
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

  const padRef = useRef<HTMLElement>(null);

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

  // Keyboard cursor + click on the focusable application pad
  const padKeyRef = useRef(false);
  const onPadKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    const step = event.shiftKey ? 24 : 8;
    const moves: Record<string, { dx: number; dy: number }> = {
      ArrowLeft: { dx: -step, dy: 0 },
      ArrowRight: { dx: step, dy: 0 },
      ArrowUp: { dx: 0, dy: -step },
      ArrowDown: { dx: 0, dy: step },
    };
    const move = moves[event.key];
    if (move) {
      event.preventDefault();
      onMouseRef.current({ type: "move", ...move });
      return;
    }
    if ((event.key === "Enter" || event.key === " ") && !padKeyRef.current && !event.repeat) {
      event.preventDefault();
      padKeyRef.current = true;
      onMouseRef.current({ type: "button", button: 0, down: true });
    }
  };
  const onPadKeyUp = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if ((event.key === "Enter" || event.key === " ") && padKeyRef.current) {
      event.preventDefault();
      padKeyRef.current = false;
      onMouseRef.current({ type: "button", button: 0, down: false });
    }
  };

  const rootAria = bare ? {} : { role: "group", "aria-label": title };

  return (
    <div
      {...rootAria}
      className={
        bare
          ? cn("rounded-card border border-line bg-surface-2 p-1.5 select-none shadow-pressed", className)
          : cn("rounded-panel p-2 select-none", GLASS, className)
      }
    >
      <div className="overflow-hidden rounded-[calc(var(--radius-panel)-0.5rem)] bg-surface-2">
        <Button
          variant="bare"
          ref={(el) => {
            padRef.current = el;
          }}
          role="application"
          aria-label={title}
          tabIndex={0}
          onKeyDown={onPadKeyDown}
          onKeyUp={onPadKeyUp}
          onBlur={() => {
            if (padKeyRef.current) {
              padKeyRef.current = false;
              onMouseRef.current({ type: "button", button: 0, down: false });
            }
            handlers.handlePointerCancel();
          }}
          // touch-none keeps the browser gestures off the pad; the handlers own it
          className={cn(
            "relative h-44 w-full touch-none select-none bg-surface-2",
            "cursor-grab outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/35",
          )}
          onPointerDown={(e) => {
            e.preventDefault();
            safeCapture(e.currentTarget, e.pointerId);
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
        </Button>
        {clickBar && (
          <div className="flex border-t border-line">
            <ClickBarButton button={0} label={leftLabel} onMouse={onMouse} />
            <Divider orientation="vertical" />
            <ClickBarButton button={2} label={rightLabel} onMouse={onMouse} />
          </div>
        )}
      </div>
    </div>
  );
}
