import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ChatList } from "../src/chat/ChatList.tsx";
import type { TailFollowOptions } from "../src/hooks/useTailFollow.ts";
import { useTailFollow } from "../src/hooks/useTailFollow.ts";
import { ThinkPane } from "../src/matter/run/ThinkPane.tsx";

const setupResizeObserver = globalThis.ResizeObserver;

type TailFollowValue = ReturnType<typeof useTailFollow<HTMLDivElement>>;

type ResizeCallback = (entries: ResizeObserverEntry[], observer: ResizeObserver) => void;

class MockResizeObserver implements ResizeObserver {
  static instances: MockResizeObserver[] = [];
  readonly callback: ResizeCallback;
  readonly observed: Element[] = [];

  constructor(callback: ResizeCallback) {
    this.callback = callback;
    MockResizeObserver.instances.push(this);
  }

  observe(target: Element): void {
    if (!this.observed.includes(target)) this.observed.push(target);
  }

  unobserve(target: Element): void {
    const index = this.observed.indexOf(target);
    if (index >= 0) this.observed.splice(index, 1);
  }

  disconnect(): void {
    this.observed.length = 0;
  }

  trigger(): void {
    this.callback([], this);
  }
}

function useResizeObserverMock(): void {
  globalThis.ResizeObserver = MockResizeObserver as unknown as typeof ResizeObserver;
}

function setBoxMetrics(el: HTMLElement, geo: { scrollHeight: number; clientHeight: number }): void {
  Object.defineProperty(el, "scrollHeight", { configurable: true, get: () => geo.scrollHeight });
  Object.defineProperty(el, "clientHeight", { configurable: true, get: () => geo.clientHeight });
}

interface ProbeProps {
  active: boolean;
  options?: TailFollowOptions;
  capture: (value: TailFollowValue) => void;
  children?: ReactNode;
}

function HookProbe({ active, options, capture, children }: ProbeProps) {
  const value = useTailFollow<HTMLDivElement>(active, options);
  capture(value);
  return (
    <div data-testid="scroller" onScroll={value.onScroll} ref={value.ref}>
      <div data-testid="inner">{children}</div>
    </div>
  );
}

beforeEach(() => {
  MockResizeObserver.instances = [];
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  globalThis.ResizeObserver = setupResizeObserver;
});

describe("useTailFollow — ThinkPane compatibility", () => {
  it("works with ThinkPane's { onScroll, ref } destructure and snaps to the tail while active", () => {
    const { container, rerender } = render(<ThinkPane active={true} text="alpha" />);
    const scroller = container.querySelector<HTMLDivElement>("div.overflow-y-auto");
    expect(scroller).not.toBeNull();
    if (!scroller) return;

    const geo = { scrollHeight: 500, clientHeight: 100 };
    setBoxMetrics(scroller, geo);

    rerender(<ThinkPane active={true} text="alpha beta" />);
    expect(scroller.scrollTop).toBe(400);

    // Late programmatic echo arriving after growth must not un-follow.
    geo.scrollHeight = 700;
    fireEvent.scroll(scroller);
    rerender(<ThinkPane active={true} text="alpha beta gamma" />);
    expect(scroller.scrollTop).toBe(600);

    // Inactive ThinkPane is left alone by render passes.
    scroller.scrollTop = 120;
    rerender(<ThinkPane active={false} text="alpha beta gamma delta" />);
    expect(scroller.scrollTop).toBe(120);
  });
});

describe("useTailFollow — active input intent and reattach", () => {
  it("detaches immediately on upward wheel even inside the pin band and ignores growth until reattached", () => {
    useResizeObserverMock();
    let latest: TailFollowValue | undefined;
    const { getByTestId } = render(<HookProbe active={true} capture={(v) => (latest = v)} />);
    const scroller = getByTestId("scroller");
    const geo = { scrollHeight: 1000, clientHeight: 200 };
    setBoxMetrics(scroller, geo);

    const ro = MockResizeObserver.instances[0];
    expect(ro).toBeDefined();
    if (!ro) return;

    act(() => ro.trigger());
    expect(scroller.scrollTop).toBe(800);
    expect(latest?.following).toBe(true);

    // Upward wheel inside the 24px bottom band still detaches immediately.
    fireEvent.wheel(scroller, { deltaY: -8 });
    expect(latest?.following).toBe(false);
    expect(latest?.pinned).toBe(false);

    // The browser's own 2px scroll from that wheel must not re-attach it.
    scroller.scrollTop = 798;
    fireEvent.scroll(scroller);
    expect(latest?.following).toBe(false);

    // Content growth while detached never drags the reader back.
    geo.scrollHeight = 1300;
    act(() => ro.trigger());
    expect(scroller.scrollTop).toBe(798);

    // Wheeling down back into the bottom band re-engages following.
    fireEvent.wheel(scroller, { deltaY: 40 });
    scroller.scrollTop = 1090; // 10px from the new bottom (1100)
    fireEvent.scroll(scroller);
    expect(latest?.following).toBe(true);

    geo.scrollHeight = 1500;
    act(() => ro.trigger());
    expect(scroller.scrollTop).toBe(1300);
  });

  it("reattaches on a manual scroll back into the bottom band and honors reattachThreshold", () => {
    useResizeObserverMock();
    let latest: TailFollowValue | undefined;
    const { getByTestId, rerender } = render(
      <HookProbe
        active={false}
        options={{ reattachThreshold: 40, bottomThreshold: 24 }}
        capture={(v) => (latest = v)}
      />,
    );
    const scroller = getByTestId("scroller");
    const geo = { scrollHeight: 1000, clientHeight: 200 };
    setBoxMetrics(scroller, geo);

    fireEvent.wheel(scroller, { deltaY: -20 });
    scroller.scrollTop = 600;
    fireEvent.scroll(scroller);
    expect(latest?.following).toBe(false);

    // Distance 30: outside bottomThreshold (24) but inside reattachThreshold (40),
    // reached by moving the caret DOWN (not an upward gesture).
    scroller.scrollTop = 770;
    fireEvent.scroll(scroller);
    expect(latest?.distanceFromBottom).toBe(30);
    expect(latest?.pinned).toBe(false);
    expect(latest?.following).toBe(true);
    expect(scroller.scrollTop).toBe(770);

    // Re-engaged while active: the render pass pulls the tail all the way in.
    rerender(
      <HookProbe
        active={true}
        options={{ reattachThreshold: 40, bottomThreshold: 24 }}
        capture={(v) => (latest = v)}
      />,
    );
    expect(scroller.scrollTop).toBe(800);
    expect(latest?.pinned).toBe(true);
    expect(latest?.distanceFromBottom).toBe(0);
  });

  it("ignores ArrowUp/Home/PageUp inside inputs or contenteditable but detaches on scroller keys and touchmove", () => {
    let latest: TailFollowValue | undefined;
    const { getByTestId } = render(
      <HookProbe active={true} capture={(v) => (latest = v)}>
        <input data-testid="field" />
      </HookProbe>,
    );
    const scroller = getByTestId("scroller");
    const input = getByTestId("field");

    for (const key of ["ArrowUp", "PageUp", "Home"]) {
      fireEvent.keyDown(input, { key });
      expect(latest?.following).toBe(true);
    }

    fireEvent.keyDown(scroller, { key: "ArrowUp" });
    expect(latest?.following).toBe(false);

    act(() => {
      latest?.scrollToBottom();
    });
    expect(latest?.following).toBe(true);

    const editable = document.createElement("div");
    editable.setAttribute("contenteditable", "true");
    scroller.appendChild(editable);
    fireEvent.keyDown(editable, { key: "PageUp" });
    expect(latest?.following).toBe(true);

    fireEvent.keyDown(scroller, { key: "Home" });
    expect(latest?.following).toBe(false);

    act(() => {
      latest?.scrollToBottom();
    });
    expect(latest?.following).toBe(true);
    fireEvent.touchMove(scroller);
    expect(latest?.following).toBe(false);
  });

  it("scrollToBottom() re-pins instantly and clears active-input detach state", () => {
    let latest: TailFollowValue | undefined;
    const { getByTestId } = render(<HookProbe active={false} capture={(v) => (latest = v)} />);
    const scroller = getByTestId("scroller");
    const geo = { scrollHeight: 2000, clientHeight: 500 };
    setBoxMetrics(scroller, geo);

    fireEvent.wheel(scroller, { deltaY: -30 });
    scroller.scrollTop = 1200;
    fireEvent.scroll(scroller);
    expect(latest?.following).toBe(false);
    expect(latest?.distanceFromBottom).toBe(300);

    act(() => {
      latest?.scrollToBottom();
    });
    expect(scroller.scrollTop).toBe(1500);
    expect(latest?.following).toBe(true);
    expect(latest?.pinned).toBe(true);
    expect(latest?.distanceFromBottom).toBe(0);
  });
});

describe("useTailFollow — ResizeObserver growth and settling window", () => {
  it("observes scroller and inner content, follows growth while active, and never pulls idle inactive panes", () => {
    useResizeObserverMock();
    let latest: TailFollowValue | undefined;
    const { getByTestId, rerender } = render(<HookProbe active={true} capture={(v) => (latest = v)} />);
    const scroller = getByTestId("scroller");
    const inner = getByTestId("inner");
    const geo = { scrollHeight: 1000, clientHeight: 200 };
    setBoxMetrics(scroller, geo);

    const ro = MockResizeObserver.instances[0];
    expect(ro?.observed).toContain(scroller);
    expect(ro?.observed).toContain(inner);
    if (!ro) return;

    act(() => ro.trigger());
    expect(scroller.scrollTop).toBe(800);

    geo.scrollHeight = 1600;
    act(() => ro.trigger());
    expect(scroller.scrollTop).toBe(1400);

    // Non-active and outside settling: manual detach keeps reader position on growth.
    fireEvent.wheel(scroller, { deltaY: -10 });
    scroller.scrollTop = 300;
    fireEvent.scroll(scroller);
    rerender(<HookProbe active={false} capture={(v) => (latest = v)} />);
    geo.scrollHeight = 2000;
    act(() => ro.trigger());
    expect(scroller.scrollTop).toBe(300);

    // Even when still following, inactive idle panes do not get pulled by RO.
    act(() => {
      latest?.scrollToBottom();
    });
    expect(scroller.scrollTop).toBe(1800);
    scroller.scrollTop = 250;
    fireEvent.scroll(scroller);
    act(() => {
      ro.trigger();
    });
    expect(scroller.scrollTop).toBe(250);
  });

  it("follows late growth during the post-active settle quiet window and resets it on snap, then stops", () => {
    vi.useFakeTimers();
    useResizeObserverMock();
    let latest: TailFollowValue | undefined;
    const { getByTestId, rerender } = render(<HookProbe active={true} capture={(v) => (latest = v)} />);
    const scroller = getByTestId("scroller");
    const geo = { scrollHeight: 1000, clientHeight: 200 };
    setBoxMetrics(scroller, geo);

    const ro = MockResizeObserver.instances[0];
    if (!ro) return;
    act(() => ro.trigger());
    expect(scroller.scrollTop).toBe(800);

    rerender(<HookProbe active={false} capture={(v) => (latest = v)} />);

    // 1000ms into the 1500ms quiet window: still settling.
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    geo.scrollHeight = 1200;
    act(() => ro.trigger());
    expect(scroller.scrollTop).toBe(1000);

    // 1000ms since the last snap (2000ms since active=false): timer was reset by the snap.
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    geo.scrollHeight = 1500;
    act(() => ro.trigger());
    expect(scroller.scrollTop).toBe(1300);

    // Full quiet window elapses without growth: settling ends, non-active RO no longer pulls.
    act(() => {
      vi.advanceTimersByTime(1500);
    });
    geo.scrollHeight = 1800;
    act(() => ro.trigger());
    expect(scroller.scrollTop).toBe(1300);
  });

  it("settleQuietMs: 0 disables post-active settling", () => {
    vi.useFakeTimers();
    useResizeObserverMock();
    let latest: TailFollowValue | undefined;
    const { getByTestId, rerender } = render(
      <HookProbe active={true} options={{ settleQuietMs: 0 }} capture={(v) => (latest = v)} />,
    );
    const scroller = getByTestId("scroller");
    const geo = { scrollHeight: 1000, clientHeight: 200 };
    setBoxMetrics(scroller, geo);

    const ro = MockResizeObserver.instances[0];
    if (!ro) return;
    act(() => ro.trigger());
    expect(scroller.scrollTop).toBe(800);

    rerender(<HookProbe active={false} options={{ settleQuietMs: 0 }} capture={(v) => (latest = v)} />);
    geo.scrollHeight = 1200;
    act(() => ro.trigger());
    expect(scroller.scrollTop).toBe(800);
  });
});

describe("ChatList — back-to-bottom threshold and bottomInset", () => {
  const entries = [{ id: "m1" }, { id: "m2" }];
  const renderEntry = (entry: { id: string }) => <p key={entry.id}>{entry.id}</p>;

  function getScroller(container: HTMLElement): HTMLDivElement {
    const el = container.querySelector<HTMLDivElement>(".overflow-y-auto");
    if (!el) throw new Error("scroller not found");
    return el;
  }

  it("shows the pill past backToBottomThreshold (not merely unpinned) and returns focus on click", () => {
    vi.useFakeTimers();
    const { container } = render(
      <ChatList entries={entries} labels={{ backToBottom: "Back to bottom" }} renderEntry={renderEntry} />,
    );
    const scroller = getScroller(container);
    expect(scroller.getAttribute("tabindex")).toBe("-1");

    const geo = { scrollHeight: 2000, clientHeight: 500 };
    setBoxMetrics(scroller, geo);

    // 200px from the bottom (> 160 threshold): pill visible.
    scroller.scrollTop = 1300;
    fireEvent.scroll(scroller);
    const pill = screen.getByRole("button", { name: "Back to bottom" });
    expect(pill.className).toContain("animate-glass-in");

    // 50px from the bottom (> bottomThreshold 24 but < 160): pill exits via glass-out.
    scroller.scrollTop = 1450;
    fireEvent.scroll(scroller);
    const closingPill = screen.getByTitle("Back to bottom");
    expect(closingPill.className).toContain("animate-glass-out");
    expect(closingPill.hasAttribute("inert")).toBe(true);
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(screen.queryByTitle("Back to bottom")).toBeNull();

    // At scrollTop 0 (far from bottom): pill shows again.
    scroller.scrollTop = 0;
    fireEvent.scroll(scroller);
    const topPill = screen.getByRole("button", { name: "Back to bottom" });
    fireEvent.click(topPill);

    // Smooth back-to-bottom rides animateScroll (§6): animates over frames
    // (never a native smooth jump that no-ops in webviews) and lands at bottom.
    expect(document.activeElement).toBe(scroller);
    act(() => {
      vi.advanceTimersByTime(900);
    });
    expect(scroller.scrollTop).toBe(1500);
    expect(screen.queryByTitle("Back to bottom")).toBeNull();
    expect(document.activeElement).toBe(scroller);
  });

  it("hides the pill when entries is empty and respects a custom backToBottomThreshold", () => {
    const { container, rerender } = render(
      <ChatList
        backToBottomThreshold={40}
        empty={<p>Empty</p>}
        entries={entries}
        labels={{ backToBottom: "Back to bottom" }}
        renderEntry={renderEntry}
      />,
    );
    const scroller = getScroller(container);
    const geo = { scrollHeight: 2000, clientHeight: 500 };
    setBoxMetrics(scroller, geo);

    scroller.scrollTop = 1450; // 50px from bottom > custom 40px threshold: shows
    fireEvent.scroll(scroller);
    expect(screen.queryByTitle("Back to bottom")).not.toBeNull();

    scroller.scrollTop = 1470; // 30px from bottom < 40 → hides
    fireEvent.scroll(scroller);
    expect(screen.getByTitle("Back to bottom").className).toContain("animate-glass-out");

    rerender(
      <ChatList
        backToBottomThreshold={40}
        empty={<p>Empty</p>}
        entries={[]}
        labels={{ backToBottom: "Back to bottom" }}
        renderEntry={renderEntry}
      />,
    );
    fireEvent.scroll(scroller);
    expect(screen.getByTitle("Back to bottom").className).toContain("animate-glass-out");
  });

  it("applies bottomInset to the pill offset and inner bottom padding", () => {
    const { container, rerender } = render(
      <ChatList
        bottomInset={64}
        entries={entries}
        labels={{ backToBottom: "Back to bottom" }}
        renderEntry={renderEntry}
      />,
    );
    const scroller = getScroller(container);
    const geo = { scrollHeight: 2000, clientHeight: 500 };
    setBoxMetrics(scroller, geo);
    scroller.scrollTop = 1000;
    fireEvent.scroll(scroller);

    const pill = screen.getByRole("button", { name: "Back to bottom" });
    expect(pill.style.bottom).toBe("76px");

    const inner = scroller.firstElementChild as HTMLElement;
    expect(inner.className).toContain("py-4");
    expect(inner.style.paddingBottom).toBe("80px");

    rerender(<ChatList entries={entries} labels={{ backToBottom: "Back to bottom" }} renderEntry={renderEntry} />);
    expect(pill.style.bottom).toBe("12px");
    expect(inner.style.paddingBottom).toBe("");
  });
});
