/** Trackpad gesture recognizer: single pointer drag = move the cursor,
 *  tap = left click, two-finger vertical drag = wheel, long-press (800 ms)
 *  = right button with a haptic tick. Pointer-Events based, so mouse /
 *  touch / pen all drive the same state machine. Ported from the ZJKVM
 *  absolute touchpad, reworked for relative deltas. */

export type TouchpadEvent =
  | { type: "move"; dx: number; dy: number }
  | { type: "button"; button: 0 | 1 | 2; down: boolean }
  | { type: "wheel"; deltaY: number };

export const TOUCHPAD_THRESHOLDS = {
  TAP: 8, // px of travel under which a press counts as a tap
  DRAG: 10, // px of travel that starts a drag
  VELOCITY: 0.3, // px/ms — fast small movements also start a drag
  LONG_PRESS: 800, // ms hold for the right button
} as const;

export interface TouchpadOptions {
  onEvent: (event: TouchpadEvent) => void;
  /** Two-finger scroll throttle (ms between wheel reports). Default 50. */
  wheelInterval?: number;
  /** +1 = dragging down scrolls down. Default 1. */
  wheelDirection?: number;
}

export interface TouchpadState {
  startTime: number;
  startPos: { x: number; y: number };
  lastPos: { x: number; y: number };
  longPressTimer: ReturnType<typeof setTimeout> | null;
  isLongPress: boolean;
  hasMoved: boolean;
  isDragging: boolean;
  pressedButton: 0 | 1 | 2 | null;
  pointerIds: number[];
  scrollPointerId: number | null;
  lastScrollY: number;
  lastScrollTime: number;
}

export function createInitialTouchpadState(): TouchpadState {
  return {
    startTime: 0,
    startPos: { x: 0, y: 0 },
    lastPos: { x: 0, y: 0 },
    longPressTimer: null,
    isLongPress: false,
    hasMoved: false,
    isDragging: false,
    pressedButton: null,
    pointerIds: [],
    scrollPointerId: null,
    lastScrollY: 0,
    lastScrollTime: 0,
  };
}

export function createTouchpadHandlers(state: TouchpadState, options: TouchpadOptions) {
  const { onEvent } = options;
  const wheelInterval = options.wheelInterval ?? 50;
  const wheelDirection = options.wheelDirection ?? 1;

  function clearLongPress(): void {
    if (state.longPressTimer) {
      clearTimeout(state.longPressTimer);
      state.longPressTimer = null;
    }
  }

  function releaseHeld(): void {
    if (state.pressedButton !== null) {
      onEvent({ type: "button", button: state.pressedButton, down: false });
      state.pressedButton = null;
    }
  }

  function resetGesture(): void {
    clearLongPress();
    state.isLongPress = false;
    state.hasMoved = false;
    state.isDragging = false;
    state.pressedButton = null;
  }

  function handlePointerDown(e: PointerEvent): void {
    state.pointerIds.push(e.pointerId);

    // Second pointer down: leave tap/drag mode, enter two-finger scroll.
    if (state.pointerIds.length > 1) {
      clearLongPress();
      releaseHeld();
      state.isDragging = false;
      state.isLongPress = false;
      state.scrollPointerId = e.pointerId;
      state.lastScrollY = e.clientY;
      state.lastScrollTime = Date.now();
      return;
    }

    state.startTime = Date.now();
    state.startPos = { x: e.clientX, y: e.clientY };
    state.lastPos = { x: e.clientX, y: e.clientY };
    state.isLongPress = false;
    state.hasMoved = false;
    state.isDragging = false;
    state.pressedButton = null;
    state.scrollPointerId = null;

    state.longPressTimer = setTimeout(() => {
      state.isLongPress = true;
      state.pressedButton = 2 satisfies 0 | 1 | 2;
      navigator.vibrate?.(50);
      onEvent({ type: "button", button: 2 satisfies 0 | 1 | 2, down: true });
    }, TOUCHPAD_THRESHOLDS.LONG_PRESS);
  }

  function handlePointerMove(e: PointerEvent): void {
    // Two-finger scroll: the scroll pointer's vertical travel emits wheel.
    if (state.scrollPointerId === e.pointerId) {
      const now = Date.now();
      if (now - state.lastScrollTime < wheelInterval) return;
      const deltaY = (e.clientY - state.lastScrollY > 0 ? 1 : -1) * wheelDirection;
      if (e.clientY === state.lastScrollY) return;
      onEvent({ type: "wheel", deltaY });
      state.lastScrollY = e.clientY;
      state.lastScrollTime = now;
      return;
    }

    // Only the tracking (first) pointer drives move/drag.
    if (state.pointerIds[0] !== e.pointerId) return;
    if (state.pointerIds.length > 1) return;

    const dx = e.clientX - state.startPos.x;
    const dy = e.clientY - state.startPos.y;
    const distance = Math.hypot(dx, dy);
    const timeDelta = Date.now() - state.startTime;
    const velocity = timeDelta > 0 ? distance / timeDelta : 0;

    const shouldStartDrag =
      distance > TOUCHPAD_THRESHOLDS.DRAG ||
      (distance > TOUCHPAD_THRESHOLDS.TAP && velocity > TOUCHPAD_THRESHOLDS.VELOCITY);

    if (shouldStartDrag && !state.isDragging && !state.isLongPress) {
      state.hasMoved = true;
      clearLongPress();
      if (state.pressedButton === null) {
        state.isDragging = true;
        state.pressedButton = 0 satisfies 0 | 1 | 2;
        onEvent({ type: "button", button: 0, down: true });
      }
    }

    if (distance > TOUCHPAD_THRESHOLDS.TAP && !state.hasMoved) {
      state.hasMoved = true;
    }

    if (state.isDragging || state.isLongPress) {
      const stepX = e.clientX - state.lastPos.x;
      const stepY = e.clientY - state.lastPos.y;
      if (stepX !== 0 || stepY !== 0) {
        onEvent({ type: "move", dx: stepX, dy: stepY });
        state.lastPos = { x: e.clientX, y: e.clientY };
      }
    }
  }

  function handlePointerUp(e: PointerEvent): void {
    state.pointerIds = state.pointerIds.filter((id) => id !== e.pointerId);

    // A scroll pointer lifting: drop two-finger mode entirely (the remaining
    // finger starts a fresh gesture on its next press).
    if (state.scrollPointerId === e.pointerId) {
      state.scrollPointerId = null;
      state.pointerIds = [];
      resetGesture();
      return;
    }

    clearLongPress();

    // Tap: no real travel and no long-press — a clean left click.
    if (!state.hasMoved && !state.isLongPress && state.pressedButton === null) {
      onEvent({ type: "button", button: 0, down: true });
      setTimeout(() => {
        onEvent({ type: "button", button: 0, down: false });
      }, 50);
    } else {
      releaseHeld();
    }

    if (state.pointerIds.length === 0) resetGesture();
  }

  function handlePointerCancel(): void {
    clearLongPress();
    releaseHeld();
    state.pointerIds = [];
    state.scrollPointerId = null;
    resetGesture();
  }

  function handleWheel(deltaY: number): void {
    onEvent({ type: "wheel", deltaY: (deltaY > 0 ? 1 : -1) * wheelDirection });
  }

  function cleanup(): void {
    clearLongPress();
  }

  return { handlePointerDown, handlePointerMove, handlePointerUp, handlePointerCancel, handleWheel, cleanup };
}
