import { act, cleanup, renderHook } from "@testing-library/react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useDragPosition } from "../src/hooks/index.ts";

/** Drive the hook's pointerdown handler with a synthetic React-ish event,
 *  then push window pointermove/pointerup through. */
function press(handle: (event: ReactPointerEvent<HTMLElement>) => void, x: number, y: number) {
  act(() => {
    handle({ clientX: x, clientY: y, preventDefault: () => {} } as unknown as ReactPointerEvent<HTMLElement>);
  });
}
function move(x: number, y: number) {
  act(() => {
    window.dispatchEvent(new MouseEvent("pointermove", { clientX: x, clientY: y }));
  });
}
function up() {
  act(() => {
    window.dispatchEvent(new MouseEvent("pointerup"));
  });
}

afterEach(() => {
  cleanup();
});

describe("useDragPosition", () => {
  it("reports the snapshot + pointer delta with the live element size and stops at pointerup", () => {
    const onMove = vi.fn();
    const onEnd = vi.fn();
    const getSize = vi.fn(() => ({ width: 200, height: 80 }));
    const getPos = vi.fn(() => ({ x: 40, y: 10 }));
    const { result } = renderHook(() => useDragPosition({ getPos, getSize, onMove, onEnd }));

    press(result.current, 100, 50);
    move(130, 70);
    expect(onMove).toHaveBeenCalledWith({ x: 70, y: 30 }, { width: 200, height: 80 });
    expect(getSize).toHaveBeenCalled();

    up();
    expect(onEnd).toHaveBeenCalledTimes(1);

    move(140, 90);
    expect(onMove).toHaveBeenCalledTimes(1);
  });

  it("accumulates moves on the pointerdown snapshot, not the live position", () => {
    // a real app commits every onMove into its store — the snapshot must not
    // follow it, or each event re-adds the total delta and the element flies
    const store = { x: 0, y: 0 };
    const getPos = vi.fn(() => store);
    const onMove = vi.fn((pos: { x: number; y: number }) => {
      store.x = pos.x;
      store.y = pos.y;
    });
    const { result } = renderHook(() =>
      useDragPosition({ getPos, getSize: () => ({ width: 10, height: 10 }), onMove }),
    );

    press(result.current, 0, 0);
    move(10, 0);
    move(20, 0);
    expect(onMove).toHaveBeenLastCalledWith({ x: 20, y: 0 }, { width: 10, height: 10 });
    expect(getPos).toHaveBeenCalledTimes(1);
  });

  it("skips the press when shouldIgnore returns true", () => {
    const onMove = vi.fn();
    const { result } = renderHook(() =>
      useDragPosition({
        getPos: () => ({ x: 0, y: 0 }),
        getSize: () => ({ width: 10, height: 10 }),
        onMove,
        shouldIgnore: () => true,
      }),
    );

    press(result.current, 5, 5);
    move(50, 50);
    expect(onMove).not.toHaveBeenCalled();
  });

  it("removes the window listeners when unmounted mid-drag", () => {
    const onMove = vi.fn();
    const { result, unmount } = renderHook(() =>
      useDragPosition({ getPos: () => ({ x: 0, y: 0 }), getSize: () => ({ width: 1, height: 1 }), onMove }),
    );

    press(result.current, 0, 0);
    unmount();
    move(30, 30);
    expect(onMove).not.toHaveBeenCalled();
  });
});
