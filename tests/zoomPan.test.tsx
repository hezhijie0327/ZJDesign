import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { type CSSProperties, type ReactNode, StrictMode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import type { ZoomPanOptions } from "../src/hooks/useZoomPan.ts";
import { useZoomPan, ZOOM_MAX, ZOOM_MIN } from "../src/hooks/useZoomPan.ts";

type ZoomPanResult = ReturnType<typeof useZoomPan>;

const ZOOM_STEP = 1.15;

let rafQueue = new Map<number, FrameRequestCallback>();
let nextRafId = 1;
let simulatedNow = 0;
let reducedMotionPref = false;

function installMatchMediaStub() {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: reducedMotionPref && query.includes("prefers-reduced-motion"),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );
}

beforeEach(() => {
  rafQueue = new Map();
  nextRafId = 1;
  simulatedNow = 0;
  reducedMotionPref = false;
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
    const id = nextRafId++;
    rafQueue.set(id, cb);
    return id;
  });
  vi.stubGlobal("cancelAnimationFrame", (id: number) => {
    rafQueue.delete(id);
  });
  vi.spyOn(performance, "now").mockImplementation(() => simulatedNow);
  installMatchMediaStub();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  // Restore the default matchMedia stub from tests/setup.ts for other suites.
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );
});

function stepFrame(dtMs = 16) {
  simulatedNow += dtMs;
  const batch = [...rafQueue.values()];
  rafQueue.clear();
  act(() => {
    for (const cb of batch) {
      cb(simulatedNow);
    }
  });
}

function flushUntilIdle(maxFrames = 2000) {
  let frames = 0;
  while (rafQueue.size > 0 && frames < maxFrames) {
    stepFrame(16);
    frames++;
  }
  expect(rafQueue.size).toBe(0);
}

function Probe({ options, holder }: { options: ZoomPanOptions; holder: { current: ZoomPanResult | null } }) {
  const zp = useZoomPan(options);
  holder.current = zp;
  return (
    <div ref={zp.stageRef} data-testid="stage">
      <div ref={zp.contentRef} data-testid="content" {...zp.contentProps} />
    </div>
  );
}

function mountZoomPan(options: ZoomPanOptions = {}, wrapper?: (children: ReactNode) => ReactNode) {
  const holder: { current: ZoomPanResult | null } = { current: null };
  const tree = <Probe options={options} holder={holder} />;
  const rendered = render(wrapper ? wrapper(tree) : tree);
  const api = (): ZoomPanResult => {
    const current = holder.current;
    if (!current) {
      throw new Error("useZoomPan did not mount");
    }
    return current;
  };
  return {
    ...rendered,
    api,
    stage: rendered.getByTestId("stage"),
    content: rendered.getByTestId("content"),
  };
}

function mockBox(el: HTMLElement, width: number, height: number, left = 0, top = 0) {
  Object.defineProperty(el, "clientWidth", { value: width, configurable: true });
  Object.defineProperty(el, "clientHeight", { value: height, configurable: true });
  el.getBoundingClientRect = () =>
    ({
      x: left,
      y: top,
      left,
      top,
      width,
      height,
      right: left + width,
      bottom: top + height,
      toJSON: () => ({}),
    }) as DOMRect;
}

function readOffset(transform: string | undefined): { x: number; y: number } {
  const match = /translate\(([-0-9.e]+)px, ([-0-9.e]+)px\) scale\(([-0-9.e]+)\)/.exec(transform ?? "");
  if (!match) {
    throw new Error(`unexpected transform string: ${transform}`);
  }
  return { x: Number(match[1]), y: Number(match[2]) };
}

function offsetOf(style: CSSProperties): { x: number; y: number } {
  return readOffset(style.transform);
}

describe("useZoomPan", () => {
  it("keeps exports, return fields, pct and zoomed semantics and drops CSS transition", () => {
    expect(ZOOM_MIN).toBe(0.5);
    expect(ZOOM_MAX).toBe(5);
    const { api } = mountZoomPan();
    expect(api().zoom).toBe(1);
    expect(api().pct).toBe("100");
    expect(api().zoomed).toBe(false);
    expect(api().contentProps.style.transform).toBe("translate(0px, 0px) scale(1)");
    expect(api().contentProps.style.transition).toBeUndefined();
    expect(api().contentProps.style.touchAction).toBeUndefined();
  });

  it("snaps immediately with zero rAF under MotionProvider enabled={false}", () => {
    const { api, content } = mountZoomPan({}, (children) => (
      <MotionProvider enabled={false}>{children}</MotionProvider>
    ));

    act(() => {
      api().zoomBy(1);
    });
    expect(api().zoom).toBe(1.15);
    expect(api().pct).toBe("115");
    expect(api().zoomed).toBe(true);
    expect(rafQueue.size).toBe(0);
    expect(api().contentProps.style.transition).toBeUndefined();
    expect(content.style.transition).toBe("");
    expect(content.style.transition ?? "").not.toContain("0.15s");

    act(() => {
      api().zoomBy(-1);
    });
    expect(api().zoom).toBe(1);
    expect(rafQueue.size).toBe(0);

    act(() => {
      api().zoomBy(1);
    });
    expect(api().zoom).toBe(1.15);
    act(() => {
      api().resetZoom();
    });
    expect(api().zoom).toBe(1);
    expect(api().pct).toBe("100");
    expect(rafQueue.size).toBe(0);
  });

  it("snaps immediately for prefers-reduced-motion even with MotionProvider enabled", () => {
    reducedMotionPref = true;
    const { api } = mountZoomPan();
    act(() => {
      api().zoomBy(1);
    });
    expect(api().zoom).toBe(1.15);
    expect(rafQueue.size).toBe(0);
  });

  it("animates zoomBy via rAF spring, then settles exactly and stops scheduling frames", () => {
    const { api, content } = mountZoomPan();
    expect(rafQueue.size).toBe(0);

    act(() => {
      api().zoomBy(1);
    });
    expect(rafQueue.size).toBe(1);
    expect(api().zoom).toBe(1);

    stepFrame(16);
    const midZoom = api().zoom;
    expect(midZoom).toBeGreaterThan(1);
    expect(midZoom).toBeLessThan(1.15);
    expect(content.style.transition).toBe("");

    flushUntilIdle();
    expect(api().zoom).toBe(1.15);
    expect(api().pct).toBe("115");
    expect(rafQueue.size).toBe(0);

    // Once settled, stepping time schedules nothing new and state stays exact.
    stepFrame(50);
    expect(rafQueue.size).toBe(0);
    expect(api().zoom).toBe(1.15);
  });

  it("respects min/max bounds across wheel and button zoom", () => {
    const { api, stage } = mountZoomPan({ min: 0.5, max: 2 });
    mockBox(stage, 200, 200);

    for (let i = 0; i < 10; i++) {
      act(() => {
        api().zoomBy(1);
      });
      flushUntilIdle();
    }
    expect(api().zoom).toBe(2);

    for (let i = 0; i < 10; i++) {
      act(() => {
        stage.dispatchEvent(new WheelEvent("wheel", { deltaY: 100, bubbles: true, cancelable: true }));
      });
      flushUntilIdle();
    }
    expect(api().zoom).toBe(0.5);
    expect(api().pct).toBe("50");
    expect(api().zoomed).toBe(false);
  });

  it("keeps the cursor point anchored throughout the wheel spring and settles on the anchor formula", () => {
    const { api, stage, content } = mountZoomPan({ clamp: true, cursorAnchor: true });
    mockBox(stage, 200, 200, 0, 0);
    mockBox(content, 800, 600, 0, 0);

    const clientX = 160;
    const clientY = 130;
    const px = clientX - 100;
    const py = clientY - 100;
    const prevZoom = 1;
    const prevOffset = offsetOf(api().contentProps.style);

    let prevented = false;
    act(() => {
      const event = new WheelEvent("wheel", { deltaY: -100, clientX, clientY, bubbles: true, cancelable: true });
      prevented = !stage.dispatchEvent(event);
    });
    expect(prevented).toBe(true);
    expect(rafQueue.size).toBeGreaterThan(0);

    const u0x = (px - prevOffset.x) / prevZoom;
    const u0y = (py - prevOffset.y) / prevZoom;
    let sawIntermediate = false;
    while (rafQueue.size > 0) {
      stepFrame(16);
      const z = api().zoom;
      if (z < 1.15) {
        sawIntermediate = true;
        // Read the hook's full-precision transform string (CSSOM rounds to 4 decimals).
        const off = offsetOf(api().contentProps.style);
        // The content coordinate currently under the cursor never moves.
        expect(Math.abs((px - off.x) / z - u0x)).toBeLessThan(1e-9);
        expect(Math.abs((py - off.y) / z - u0y)).toBeLessThan(1e-9);
      }
    }
    expect(sawIntermediate).toBe(true);

    const nextZoom = Math.min(5, Math.max(0.5, Math.round(1 * ZOOM_STEP * 100) / 100));
    expect(api().zoom).toBe(nextZoom);
    expect(api().pct).toBe("115");
    const finalOff = readOffset(content.style.transform);
    const expectedX = (px * (prevZoom - nextZoom)) / prevZoom + prevOffset.x;
    const expectedY = (py * (prevZoom - nextZoom)) / prevZoom + prevOffset.y;
    expect(Math.abs(finalOff.x - expectedX)).toBeLessThan(0.5);
    expect(Math.abs(finalOff.y - expectedY)).toBeLessThan(0.5);
    expect(rafQueue.size).toBe(0);
  });

  it("clamps pan 1:1 inside bounds, rubber-bands overshoot and settles inside bounds on release", () => {
    const { api, stage, content } = mountZoomPan({ clamp: true, doubleClickFactor: 2 });
    mockBox(stage, 200, 200);
    mockBox(content, 200, 200); // maxX = maxY = (200 * 2 - 200) / 2 = 100 at zoom 2

    act(() => {
      api().contentProps.onDoubleClick();
    });
    flushUntilIdle();
    expect(api().zoom).toBe(2);
    expect(api().zoomed).toBe(true);
    expect(api().contentProps.style.touchAction).toBe("none");

    fireEvent.pointerDown(content, { clientX: 0, clientY: 0, pointerId: 7 });
    expect(api().contentProps.style.cursor).toBe("grabbing");

    simulatedNow += 20;
    fireEvent.pointerMove(content, { clientX: 60, clientY: 10, pointerId: 7 });
    let off = offsetOf(api().contentProps.style);
    expect(off.x).toBe(60); // 1:1 inside [-100, 100]
    expect(off.y).toBe(10);

    simulatedNow += 20;
    fireEvent.pointerMove(content, { clientX: 1000, clientY: 0, pointerId: 7 });
    off = offsetOf(api().contentProps.style);
    expect(off.x).toBeGreaterThan(100); // rubber-band stretch allowed
    expect(off.x).toBeLessThan(400); // but far below raw 1000

    fireEvent.pointerUp(content, { pointerId: 7 });
    expect(api().contentProps.style.cursor).toBe("grab");
    expect(rafQueue.size).toBeGreaterThan(0); // inertia + boundary return scheduled

    flushUntilIdle();
    off = offsetOf(api().contentProps.style);
    expect(off.x).toBeLessThanOrEqual(100.5);
    expect(off.x).toBeGreaterThanOrEqual(-100.5);
    expect(off.y).toBeLessThanOrEqual(100.5);
    expect(off.y).toBeGreaterThanOrEqual(-100.5);
    expect(api().zoom).toBe(2);
  });

  it("releases cleanly on pointercancel and settles inside bounds", () => {
    const { api, stage, content } = mountZoomPan({ clamp: true, doubleClickFactor: 2 });
    mockBox(stage, 200, 200);
    mockBox(content, 200, 200);

    act(() => {
      api().contentProps.onDoubleClick();
    });
    flushUntilIdle();
    expect(api().zoom).toBe(2);

    fireEvent.pointerDown(content, { clientX: 0, clientY: 0, pointerId: 3 });
    simulatedNow += 16;
    fireEvent.pointerMove(content, { clientX: -1000, clientY: -500, pointerId: 3 });
    const stretched = offsetOf(api().contentProps.style);
    expect(stretched.x).toBeLessThan(-100);
    expect(stretched.x).toBeGreaterThan(-400);

    fireEvent.pointerCancel(content, { pointerId: 3 });
    expect(api().contentProps.style.cursor).toBe("grab");
    flushUntilIdle();

    const settled = offsetOf(api().contentProps.style);
    expect(settled.x).toBeLessThanOrEqual(100.5);
    expect(settled.x).toBeGreaterThanOrEqual(-100.5);
    expect(settled.y).toBeLessThanOrEqual(100.5);
    expect(settled.y).toBeGreaterThanOrEqual(-100.5);
    expect(rafQueue.size).toBe(0);
  });

  it("never throws on pointer capture and preserves {0,0} offset when clamp is false", () => {
    const { api, stage, content } = mountZoomPan({ clamp: false, doubleClickFactor: 2 });
    mockBox(stage, 200, 200);
    mockBox(content, 200, 200);

    Object.defineProperty(content, "setPointerCapture", {
      configurable: true,
      value: () => {
        throw new Error("synthetic pointer not active");
      },
    });

    act(() => {
      api().contentProps.onDoubleClick();
    });
    flushUntilIdle();
    expect(api().zoom).toBe(2);

    fireEvent.pointerDown(content, { clientX: 0, clientY: 0, pointerId: 99 });
    fireEvent.pointerMove(content, { clientX: 500, clientY: 300, pointerId: 99 });
    expect(offsetOf(api().contentProps.style)).toEqual({ x: 0, y: 0 });
    fireEvent.pointerUp(content, { pointerId: 99 });
    flushUntilIdle();
    expect(offsetOf(api().contentProps.style)).toEqual({ x: 0, y: 0 });
  });

  it("springs back from rubber-band overshoot on a slow release and stops rAF", () => {
    const { api, stage, content } = mountZoomPan({ clamp: true, doubleClickFactor: 2 });
    mockBox(stage, 200, 200);
    mockBox(content, 200, 200);

    act(() => {
      api().contentProps.onDoubleClick();
    });
    flushUntilIdle();
    expect(api().zoom).toBe(2);

    fireEvent.pointerDown(content, { clientX: 0, clientY: 0, pointerId: 5 });
    fireEvent.pointerMove(content, { clientX: 700, clientY: 0, pointerId: 5 });
    expect(offsetOf(api().contentProps.style).x).toBeGreaterThan(100);

    // Hold past the velocity staleness cutoff so release velocity is zero.
    simulatedNow += 200;
    fireEvent.pointerUp(content, { pointerId: 5 });
    flushUntilIdle();
    const settled = offsetOf(api().contentProps.style);
    expect(settled.x).toBe(100);
    expect(rafQueue.size).toBe(0);
  });

  it("snaps drag release straight to clamped offset with zero coast frames when motion is disabled", () => {
    const { api, stage, content } = mountZoomPan({ clamp: true, doubleClickFactor: 2 }, (children) => (
      <MotionProvider enabled={false}>{children}</MotionProvider>
    ));
    mockBox(stage, 200, 200);
    mockBox(content, 200, 200);

    act(() => {
      api().contentProps.onDoubleClick();
    });
    expect(api().zoom).toBe(2);
    expect(rafQueue.size).toBe(0);

    fireEvent.pointerDown(content, { clientX: 0, clientY: 0, pointerId: 1 });
    fireEvent.pointerMove(content, { clientX: 1000, clientY: 0, pointerId: 1 });
    expect(offsetOf(api().contentProps.style).x).toBeGreaterThan(100);

    fireEvent.pointerUp(content, { pointerId: 1 });
    // Clamped immediately (before any frame runs), with zero rAF queued.
    expect(offsetOf(api().contentProps.style).x).toBe(100);
    expect(rafQueue.size).toBe(0);
    expect(api().contentProps.style.cursor).toBe("grab");
  });

  it("toggles doubleClickFactor on double-click and resets when unset", () => {
    const { api } = mountZoomPan({ doubleClickFactor: 2 });
    act(() => {
      api().contentProps.onDoubleClick();
    });
    flushUntilIdle();
    expect(api().zoom).toBe(2);

    act(() => {
      api().contentProps.onDoubleClick();
    });
    flushUntilIdle();
    expect(api().zoom).toBe(1);

    cleanup();
    rafQueue.clear();
    const plain = mountZoomPan();
    act(() => {
      plain.api().zoomBy(1);
    });
    flushUntilIdle();
    expect(plain.api().zoom).toBe(1.15);
    act(() => {
      plain.api().contentProps.onDoubleClick();
    });
    flushUntilIdle();
    expect(plain.api().zoom).toBe(1);
  });

  it("is StrictMode-safe and cancels scheduled rAF on unmount", () => {
    const strict = mountZoomPan({ clamp: true, cursorAnchor: true }, (children) => <StrictMode>{children}</StrictMode>);
    mockBox(strict.stage, 200, 200);
    mockBox(strict.content, 800, 600);

    act(() => {
      strict.api().zoomBy(1);
    });
    expect(rafQueue.size).toBeGreaterThan(0);
    flushUntilIdle();
    expect(strict.api().zoom).toBe(1.15);

    act(() => {
      strict.api().resetZoom();
    });
    flushUntilIdle();
    expect(strict.api().zoom).toBe(1);

    act(() => {
      strict.api().zoomBy(1);
    });
    expect(rafQueue.size).toBe(1);
    strict.unmount();
    expect(rafQueue.size).toBe(0);
    expect(() => stepFrame(16)).not.toThrow();
  });
});
