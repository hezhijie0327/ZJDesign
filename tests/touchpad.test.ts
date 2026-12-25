import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { TouchpadEvent } from "../src/touchpad/index.ts";
import { createInitialTouchpadState, createTouchpadHandlers } from "../src/touchpad/index.ts";

/** jsdom has no PointerEvent — a minimal stand-in carrying pointerId. */
class PointerEventPoly extends MouseEvent {
  pointerId: number;
  constructor(type: string, init: PointerInit = {}) {
    super(type, init);
    this.pointerId = init.pointerId ?? 1;
  }
}
interface PointerInit extends MouseEventInit {
  pointerId?: number;
}
(globalThis as Record<string, unknown>).PointerEvent ??= PointerEventPoly;

function makeHandlers(onEvent: (event: TouchpadEvent) => void) {
  const state = createInitialTouchpadState();
  const handlers = createTouchpadHandlers(state, { onEvent, wheelInterval: 0 });
  const fire = (type: "down" | "move" | "up" | "cancel", x: number, y: number, pointerId = 1) => {
    // the polyfill lacks the full PointerEvent surface — narrow the cast
    const event = new (globalThis.PointerEvent as typeof PointerEventPoly)(type, {
      clientX: x,
      clientY: y,
      pointerId,
      bubbles: true,
    }) as unknown as PointerEvent;
    if (type === "down") handlers.handlePointerDown(event);
    else if (type === "move") handlers.handlePointerMove(event);
    else if (type === "up") handlers.handlePointerUp(event);
    else handlers.handlePointerCancel();
  };
  return { state, handlers, fire };
}

describe("touchpad gestures", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("a tap emits a clean left click", () => {
    const events: TouchpadEvent[] = [];
    const { fire } = makeHandlers((e) => events.push(e));
    fire("down", 0, 0);
    fire("up", 2, 2); // within the TAP threshold
    expect(events[0]).toEqual({ type: "button", button: 0, down: true });
    // the synthesized release rides a 50 ms timer
    vi.advanceTimersByTime(100);
    expect(events).toEqual([
      { type: "button", button: 0, down: true },
      { type: "button", button: 0, down: false },
    ]);
  });

  it("a drag holds the left button and streams relative deltas", () => {
    const events: TouchpadEvent[] = [];
    const { fire } = makeHandlers((e) => events.push(e));
    fire("down", 0, 0);
    fire("move", 20, 10); // past the DRAG threshold
    fire("move", 40, 25);
    fire("up", 40, 25);

    expect(events[0]).toEqual({ type: "button", button: 0, down: true });
    const moves = events.filter((e) => e.type === "move");
    expect(moves[0]).toEqual({ type: "move", dx: 20, dy: 10 });
    expect(moves[1]).toEqual({ type: "move", dx: 20, dy: 15 });
    expect(events.at(-1)).toEqual({ type: "button", button: 0, down: false });
  });

  it("a long press holds the right button and a move rides it", () => {
    const events: TouchpadEvent[] = [];
    const { fire } = makeHandlers((e) => events.push(e));
    fire("down", 0, 0);
    vi.advanceTimersByTime(850);
    expect(events).toContainEqual({ type: "button", button: 2, down: true });

    fire("move", 10, 0);
    expect(events).toContainEqual({ type: "move", dx: 10, dy: 0 });

    fire("up", 10, 0);
    expect(events.at(-1)).toEqual({ type: "button", button: 2, down: false });
  });

  it("two pointers scroll: the second pointer's vertical travel emits wheel", () => {
    const events: TouchpadEvent[] = [];
    const { fire } = makeHandlers((e) => events.push(e));
    fire("down", 0, 0, 1);
    fire("down", 0, 0, 2);
    fire("move", 0, 30, 2); // second pointer drags down
    expect(events).toContainEqual({ type: "wheel", deltaY: 1 });

    fire("move", 0, 5, 2); // drags up
    expect(events).toContainEqual({ type: "wheel", deltaY: -1 });
  });

  it("a fast short flick still starts a drag (velocity tier)", () => {
    const events: TouchpadEvent[] = [];
    const { fire } = makeHandlers((e) => events.push(e));
    fire("down", 0, 0);
    vi.advanceTimersByTime(10); // 9px in 10ms = 0.9 px/ms — above VELOCITY
    fire("move", 9, 0);
    expect(events[0]).toEqual({ type: "button", button: 0, down: true });
  });
});
