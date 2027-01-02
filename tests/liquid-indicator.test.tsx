import { cleanup, render } from "@testing-library/react";
import { useRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { useLiquidIndicator } from "../src/hooks/useLiquidIndicator.ts";

interface AnimCall {
  keyframes: Keyframe[];
  options: KeyframeAnimationOptions | undefined;
}

let restoreAnimate: (() => void) | null = null;

function expandKeyframes(keyframes: Keyframe[] | PropertyIndexedKeyframes | null): Keyframe[] {
  if (!keyframes) return [];
  if (Array.isArray(keyframes)) return keyframes;
  const keys = Object.keys(keyframes) as (keyof PropertyIndexedKeyframes)[];
  const firstKey = keys[0];
  const arr = firstKey ? (keyframes[firstKey] as unknown[] | undefined) : undefined;
  const len = Array.isArray(arr) ? arr.length : 0;
  return Array.from({ length: len }, (_, i) => {
    const frame: Record<string, unknown> = { offset: len > 1 ? i / (len - 1) : 1 };
    for (const k of keys) {
      const vals = keyframes[k] as unknown[] | undefined;
      frame[k] = Array.isArray(vals) ? vals[i] : vals;
    }
    return frame as Keyframe;
  });
}

function installFakeAnimate() {
  const calls: AnimCall[] = [];
  const hadAnimate = Object.hasOwn(HTMLElement.prototype, "animate");
  const original = HTMLElement.prototype.animate;
  const impl = function (
    this: HTMLElement,
    keyframes: Keyframe[] | PropertyIndexedKeyframes | null,
    options?: number | KeyframeAnimationOptions,
  ) {
    calls.push({
      keyframes: expandKeyframes(keyframes),
      options: typeof options === "object" ? options : undefined,
    });
    const anim: Record<string, unknown> = {
      playState: "running",
      currentTime: 0,
      playbackRate: 1,
      onfinish: null,
      oncancel: null,
      finished: Promise.resolve(),
      commitStyles() {},
      cancel() {
        anim.playState = "idle";
      },
    };
    return anim as unknown as Animation;
  };
  Object.defineProperty(HTMLElement.prototype, "animate", { configurable: true, writable: true, value: impl });
  restoreAnimate = () => {
    if (hadAnimate) {
      Object.defineProperty(HTMLElement.prototype, "animate", { configurable: true, writable: true, value: original });
    } else {
      delete (HTMLElement.prototype as { animate?: unknown }).animate;
    }
  };
  return calls;
}

function installKeyedRects(boxes: Record<string, [number, number, number, number]>) {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
    const key = this.getAttribute("data-key");
    if (key && boxes[key]) {
      const [x, y, w, h] = boxes[key];
      return new DOMRect(x, y, w, h);
    }
    if (this.hasAttribute("data-testid")) return new DOMRect(0, 0, 300, 100);
    return new DOMRect(0, 0, 0, 0);
  });
}

function InnerList({ selected, maxCrossAxisJump }: { selected: string; maxCrossAxisJump: number }) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const indicatorRef = useLiquidIndicator({
    containerRef: rowRef,
    getTarget: () => rowRef.current?.querySelector<HTMLElement>(`[data-key="${selected}"]`) ?? null,
    deps: [selected],
    maxCrossAxisJump,
  });
  return (
    <div ref={rowRef} className="relative flex" data-testid="row">
      <button type="button" data-key="a">
        A
      </button>
      <button type="button" data-key="b">
        B
      </button>
      <span ref={indicatorRef} data-testid="ind" className="liquid-indicator bg-accent-strong opacity-0" />
    </div>
  );
}

function List({
  selected,
  motion,
  maxCrossAxisJump = 12,
}: {
  selected: string;
  motion: boolean;
  maxCrossAxisJump?: number;
}) {
  return (
    <MotionProvider enabled={motion}>
      <InnerList selected={selected} maxCrossAxisJump={maxCrossAxisJump} />
    </MotionProvider>
  );
}

afterEach(() => {
  cleanup();
  restoreAnimate?.();
  restoreAnimate = null;
  vi.restoreAllMocks();
});

function RailIndicator({ selected }: { selected: string }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const indRef = useLiquidIndicator({
    containerRef: wrapRef,
    getTarget: () => wrapRef.current?.querySelector<HTMLElement>(`[data-key="${selected}"]`) ?? null,
    deps: [selected],
    axis: "y",
    insetX: 0,
    height: 2,
    offsetY: 2,
  });
  return (
    <div ref={wrapRef} className="relative" data-testid="row">
      <a data-key="a" href="#a">
        A
      </a>
      <a data-key="b" href="#b">
        B
      </a>
      <span ref={indRef} data-testid="ind" className="liquid-indicator opacity-0" />
    </div>
  );
}

describe("useLiquidIndicator", () => {
  it("positions without animating from origin and bakes transform-only liquid span frames on selection change", () => {
    const calls = installFakeAnimate();
    installKeyedRects({ a: [0, 0, 80, 36], b: [100, 0, 90, 36] });
    const view = render(<List selected="a" motion />);
    const ind = view.getByTestId("ind") as HTMLSpanElement;
    expect(calls).toHaveLength(0);
    expect(ind.style.left).toBe("16px");
    expect(ind.style.width).toBe(`${80 - 32}px`);
    expect(ind.style.opacity).toBe("1");

    view.rerender(<List selected="b" motion />);
    expect(calls.length).toBeGreaterThanOrEqual(1);
    const travel = calls[calls.length - 1]!;
    expect(travel.options?.easing).toBe("linear");
    expect(travel.options?.fill).toBe("both");
    expect(travel.keyframes[travel.keyframes.length - 1]).toEqual({
      offset: 1,
      transform: "translate3d(0px, 0px, 0px) scaleX(1)",
    });
    const mid = travel.keyframes[Math.floor(travel.keyframes.length / 2)] as { transform: string };
    expect(mid.transform).not.toBe("translate3d(0px, 0px, 0px) scaleX(1)");
    expect(ind.style.left).toBe(`${100 + 16}px`);
    expect(ind.style.width).toBe(`${90 - 32}px`);
  });

  it("snaps without WAAPI when motion is disabled", () => {
    const calls = installFakeAnimate();
    installKeyedRects({ a: [0, 0, 80, 36], b: [100, 0, 90, 36] });
    const view = render(<List selected="a" motion={false} />);
    view.rerender(<List selected="b" motion={false} />);
    const ind = view.getByTestId("ind") as HTMLSpanElement;
    expect(calls).toHaveLength(0);
    expect(ind.style.transform).toBe("none");
    expect(ind.style.opacity).toBe("1");
  });

  it("fades locally instead of flying diagonally when cross-row jump exceeds threshold", () => {
    const calls = installFakeAnimate();
    installKeyedRects({ a: [0, 0, 80, 36], b: [40, 44, 90, 36] });
    const view = render(<List selected="a" motion maxCrossAxisJump={10} />);
    view.rerender(<List selected="b" motion maxCrossAxisJump={10} />);
    const last = calls[calls.length - 1]!;
    expect(last.keyframes[0]).toHaveProperty("opacity");
    expect(last.options?.duration).toBe(150);
    expect(last.options?.easing).toBe("cubic-bezier(0.16, 1, 0.3, 1)");
    expect(JSON.stringify(last.keyframes)).not.toContain("scaleX");
  });

  it("positions indicator in unscrolled padding-box space inside a scrolled container", () => {
    const calls = installFakeAnimate();
    installKeyedRects({ a: [0, 0, 80, 36], b: [160, 0, 80, 36] });
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
      const key = this.getAttribute("data-key");
      if (key === "a") return new DOMRect(-120, 0, 80, 36);
      if (key === "b") return new DOMRect(-20, 0, 80, 36);
      if (this.hasAttribute("data-testid")) return new DOMRect(0, 0, 300, 100);
      return new DOMRect(0, 0, 0, 0);
    });
    const view = render(<List selected="b" motion={false} />);
    const row = view.getByTestId("row");
    Object.defineProperty(row, "scrollLeft", { value: 100, configurable: true });
    Object.defineProperty(row, "clientLeft", { value: 2, configurable: true });
    view.rerender(<List selected="a" motion={false} />);
    const ind = view.getByTestId("ind") as HTMLSpanElement;
    expect(calls).toHaveLength(0);
    expect(ind.style.left).toBe("-6px");
  });

  it("retargets mid-flight from the live spring position instead of snapping back to origin or old target", () => {
    const calls = installFakeAnimate();
    installKeyedRects({ a: [0, 0, 80, 36], b: [100, 0, 90, 36] });
    const nowSpy = vi.spyOn(performance, "now").mockReturnValue(1000);
    const view = render(<List selected="a" motion />);
    expect(calls).toHaveLength(0);

    view.rerender(<List selected="b" motion />);
    expect(calls).toHaveLength(1);

    // Cut flight at 90ms and reverse back toward a.
    nowSpy.mockReturnValue(1090);
    view.rerender(<List selected="a" motion />);
    expect(calls.length).toBe(2);
    const reverse = calls[1]!;
    const firstTransform = (reverse.keyframes[0] as { transform: string }).transform;
    // Final layout box is a (x=16): a current position still travelling toward b sits to the right of x=16,
    // so initial translate3d x is positive (> 0) — proving continuity from mid-flight position, not origin/target snap.
    const match = /^translate3d\(([-\d.]+)px/.exec(firstTransform);
    expect(match).not.toBeNull();
    expect(Number(match![1])).toBeGreaterThan(0);
    expect(reverse.keyframes[reverse.keyframes.length - 1]).toEqual({
      offset: 1,
      transform: "translate3d(0px, 0px, 0px) scaleX(1)",
    });
  });

  it("supports vertical axis='y' rail markers with scaleY span frames and fixed rail X", () => {
    const calls = installFakeAnimate();
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
      const key = this.getAttribute("data-key");
      if (key === "a") return new DOMRect(0, 10, 160, 28);
      if (key === "b") return new DOMRect(0, 48, 160, 32);
      if (this.hasAttribute("data-testid")) return new DOMRect(0, 0, 200, 200);
      return new DOMRect(0, 0, 0, 0);
    });
    const view = render(<RailIndicator selected="a" />);
    const ind = view.getByTestId("ind") as HTMLSpanElement;
    expect(calls).toHaveLength(0);
    expect(ind.style.left).toBe("0px");
    expect(ind.style.width).toBe("2px");
    expect(ind.style.top).toBe("12px");
    expect(ind.style.height).toBe("24px");

    view.rerender(<RailIndicator selected="b" />);
    expect(calls.length).toBe(1);
    const kf = calls[0]!.keyframes as Array<{ transform: string }>;
    expect(kf[kf.length - 1]!.transform).toBe("translate3d(0px, 0px, 0px) scaleY(1)");
    expect(kf.some((k) => k.transform.includes("scaleY(") && !k.transform.endsWith("scaleY(1)"))).toBe(true);
    expect(ind.style.top).toBe("50px");
    expect(ind.style.height).toBe("28px");
  });
});
