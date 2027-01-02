import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Accordion } from "../src/elements/Accordion/Accordion.tsx";
import { Collapse } from "../src/elements/Collapse/Collapse.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { Steps } from "../src/elements/Steps/Steps.tsx";
import { TabButton } from "../src/elements/TabButton/TabButton.tsx";
import { Tabs } from "../src/elements/Tabs/Tabs.tsx";
import { PhaseStrip, type PhaseStripState } from "../src/matter/run/PhaseStrip.tsx";
import { DUR } from "../src/motion.ts";

const navTabs = [
  { id: "a", label: "Alpha" },
  { id: "b", label: "Beta" },
  { id: "c", label: "Gamma" },
];

const originalAnimateDescriptor = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "animate");

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  if (originalAnimateDescriptor) {
    Object.defineProperty(HTMLElement.prototype, "animate", originalAnimateDescriptor);
  } else {
    delete (HTMLElement.prototype as Partial<HTMLElement>).animate;
  }
});

interface RecordedFlight {
  el: HTMLElement;
  keyframes: Array<{ offset?: number; transform?: string; opacity?: number }>;
  options: KeyframeAnimationOptions;
  cancel: ReturnType<typeof vi.fn>;
}

function installTabGeometryAndWaaapi(opts?: { rowBreakIndex?: number }) {
  const flights: RecordedFlight[] = [];
  const animateSpy = vi.fn(function (
    this: HTMLElement,
    keyframes: Keyframe[] | PropertyIndexedKeyframes,
    options?: KeyframeAnimationOptions | number,
  ) {
    let expanded: RecordedFlight["keyframes"] = [];
    if (Array.isArray(keyframes)) {
      expanded = keyframes as RecordedFlight["keyframes"];
    } else if (keyframes) {
      const rec = keyframes as Record<string, unknown[]>;
      const keys = Object.keys(rec);
      const firstArr = keys.length > 0 ? rec[keys[0]!] : undefined;
      const len = Array.isArray(firstArr) ? firstArr.length : 0;
      expanded = Array.from({ length: len }, (_, i) => {
        const frame: Record<string, unknown> = { offset: len > 1 ? i / (len - 1) : 1 };
        for (const k of keys) {
          const vals = rec[k];
          frame[k] = Array.isArray(vals) ? vals[i] : vals;
        }
        return frame as { offset?: number; transform?: string; opacity?: number };
      });
    }
    const entry: RecordedFlight = {
      el: this,
      keyframes: expanded,
      options: (typeof options === "object" && options ? options : {}) as KeyframeAnimationOptions,
      cancel: vi.fn(),
    };
    flights.push(entry);
    return {
      cancel: entry.cancel,
      onfinish: null,
    } as unknown as Animation;
  });
  Object.defineProperty(HTMLElement.prototype, "animate", {
    configurable: true,
    writable: true,
    value: animateSpy,
  });
  const rowBreak = opts?.rowBreakIndex ?? Number.POSITIVE_INFINITY;
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
    if (this.getAttribute("role") === "tablist") {
      return new DOMRect(0, 0, 360, 96);
    }
    const indexAttr = this.getAttribute("data-tab-index");
    if (indexAttr !== null) {
      const index = Number(indexAttr);
      const row = index >= rowBreak ? 1 : 0;
      const col = row === 1 ? index - rowBreak : index;
      return new DOMRect(col * 120, row * 48, 120, 36);
    }
    return new DOMRect(0, 0, 0, 0);
  });
  return { flights, animateSpy };
}

describe("Tabs liquid shared underline", () => {
  it("renders ONE shared tablist indicator instead of per-tab bars, keeping standalone TabButton's own indicator", () => {
    const { container } = render(<Tabs ariaLabel="Sections" selected="a" tabs={navTabs} onSelect={() => {}} />);
    const tablist = container.querySelector('[role="tablist"]') as HTMLElement;
    expect(tablist.className).toContain("relative");
    const bars = tablist.querySelectorAll("[data-tabs-indicator]");
    expect(bars).toHaveLength(1);
    expect(bars[0]!.parentElement).toBe(tablist);
    expect(bars[0]!.className).toContain("liquid-indicator");
    expect(bars[0]!.className).not.toContain("bg-accent-soft");
    for (const tab of tablist.querySelectorAll('[role="tab"]')) {
      expect(tab.querySelector(".liquid-indicator")).toBeNull();
      expect(tab.querySelector(".inset-x-4")).toBeNull();
      expect(tab.className).toContain("transition-colors");
    }

    const touchView = render(
      <Tabs ariaLabel="touch" selected="a" tabs={navTabs} onSelect={() => {}} variant="touch" />,
    );
    expect(touchView.container.querySelector("[data-tabs-indicator]")).toBeNull();
    expect(touchView.container.querySelector("[data-tabs-pill-indicator]")).toBeNull();
    touchView.unmount();

    const solo = render(<TabButton label="Filter" selected onClick={() => {}} />);
    const soloBar = solo.container.querySelector("button span.inset-x-4");
    expect(soloBar).not.toBeNull();
    expect(soloBar!.className).toContain("bg-accent-strong");
    expect(soloBar!.className).toContain("opacity-100");
  });

  it("travels the shared bar via transform-only WAAPI keyframes on selection change and cancels interrupted flights", () => {
    const { animateSpy, flights } = installTabGeometryAndWaaapi();
    const { container, rerender } = render(
      <Tabs ariaLabel="Sections" selected="a" tabs={navTabs} onSelect={() => {}} variant="underline" />,
    );
    const bar = container.querySelector("[data-tabs-indicator]") as HTMLElement;
    // Initial mount snaps to the selected tab's underline box (inset-x-4 = 16px, h-0.5 = 2px).
    expect(bar.style.left).toBe("16px");
    expect(bar.style.width).toBe("88px");
    expect(bar.style.top).toBe("36px");
    expect(bar.style.height).toBe("2px");
    expect(bar.style.opacity).toBe("1");
    expect(animateSpy).not.toHaveBeenCalled();

    rerender(<Tabs ariaLabel="Sections" selected="b" tabs={navTabs} onSelect={() => {}} variant="underline" />);
    expect(animateSpy).toHaveBeenCalledTimes(1);
    expect(flights[0]!.el).toBe(bar);
    const frames = flights[0]!.keyframes;
    expect(frames.length).toBeGreaterThan(2);
    expect(frames[frames.length - 1]).toMatchObject({
      offset: 1,
      transform: "translate3d(0px, 0px, 0px) scaleX(1)",
    });
    expect(
      frames.some((f) => f.transform !== undefined && f.transform !== "translate3d(0px, 0px, 0px) scaleX(1)"),
    ).toBe(true);
    expect(flights[0]!.options).toMatchObject({ easing: "linear" });
    expect(bar.style.left).toBe("136px");
    expect(bar.style.width).toBe("88px");
    expect(bar.style.transform).toBe("none");

    // Rapid interruption mid-flight cancels the running WAAPI flight and re-targets.
    rerender(<Tabs ariaLabel="Sections" selected="c" tabs={navTabs} onSelect={() => {}} variant="underline" />);
    expect(flights[0]!.cancel).toHaveBeenCalled();
    expect(animateSpy).toHaveBeenCalledTimes(2);
    expect(bar.style.left).toBe("256px");
  });

  it("snaps the shared underline without WAAPI when MotionProvider disables motion", () => {
    const { animateSpy } = installTabGeometryAndWaaapi();
    const { container, rerender } = render(
      <MotionProvider enabled={false}>
        <Tabs ariaLabel="Sections" selected="a" tabs={navTabs} onSelect={() => {}} variant="underline" />
      </MotionProvider>,
    );
    const bar = container.querySelector("[data-tabs-indicator]") as HTMLElement;
    expect(bar.style.opacity).toBe("1");
    rerender(
      <MotionProvider enabled={false}>
        <Tabs ariaLabel="Sections" selected="b" tabs={navTabs} onSelect={() => {}} variant="underline" />
      </MotionProvider>,
    );
    expect(animateSpy).not.toHaveBeenCalled();
    expect(bar.style.left).toBe("136px");
    expect(bar.style.width).toBe("88px");
    expect(bar.style.transform).toBe("none");
  });

  it("pill keeps the family solid amber ink-stamp DNA with PRESS stamp physics (no soft-chip re-skin)", () => {
    const { container } = render(
      <Tabs ariaLabel="Pills" selected="b" tabs={navTabs} onSelect={() => {}} variant="pill" />,
    );
    const tablist = container.querySelector('[role="tablist"]') as HTMLElement;
    expect(tablist.querySelector("[data-tabs-indicator]")).toBeNull();
    expect(tablist.querySelector("[data-tabs-pill-indicator]")).toBeNull();
    const buttons = [...tablist.querySelectorAll('[role="tab"]')] as HTMLElement[];
    expect(buttons).toHaveLength(3);
    expect(buttons[1]!.className).toContain("bg-accent-strong");
    expect(buttons[1]!.className).toContain("text-accent-contrast");
    expect(buttons[1]!.className).toContain("press-motion");
    expect(buttons[1]!.className).not.toContain("transition-colors");
    expect(buttons[0]!.className).toContain("border-line");
    expect(buttons[0]!.className).not.toContain("bg-accent-soft");

    const touch = render(<Tabs ariaLabel="Touch" selected="a" tabs={navTabs} onSelect={() => {}} variant="touch" />);
    expect(touch.container.querySelector('[role="tab"][aria-selected="true"]')!.className).toContain(
      "bg-accent-strong",
    );
  });

  it("preserves original active-only font-medium hierarchy across Tabs variants", () => {
    for (const variant of ["underline", "pill", "touch"] as const) {
      const { container } = render(
        <Tabs ariaLabel={variant} selected="a" tabs={navTabs} onSelect={() => {}} variant={variant} />,
      );
      const buttons = [...container.querySelectorAll('[role="tab"]')] as HTMLElement[];
      expect(buttons[0]!.className).toContain("font-medium");
      expect(buttons[1]!.className).not.toContain("font-medium");
      expect(buttons[1]!.className).toContain("text-ink-2");
    }
  });
});

describe("Steps liquid orientations and channels", () => {
  const items = [
    { title: "Plan", description: "Scope question" },
    { title: "Research", description: "Gather sources" },
    { title: "Draft", description: "Write answer" },
    { title: "Verify", description: "Check facts" },
  ];

  it("defaults to vertical md layout with aria-current on only the active disc and crossfaded check glyphs", () => {
    const { container } = render(<Steps current={1} items={items} />);
    const list = container.querySelector("ol") as HTMLElement;
    expect(list.className).toContain("flex-col");
    const lis = list.querySelectorAll(":scope > li");
    expect(lis).toHaveLength(4);
    const currents = list.querySelectorAll('[aria-current="step"]');
    expect(currents).toHaveLength(1);
    expect(lis[1]!.contains(currents[0]!)).toBe(true);

    const activeDisc = currents[0] as HTMLElement;
    expect(activeDisc.className).toContain("size-8");
    expect(activeDisc.className).toContain("transition-[background-color,border-color,color,box-shadow]");
    const activeNum = activeDisc.querySelector("span") as HTMLElement;
    expect(activeNum.textContent).toBe("2");
    expect(activeNum.className).toContain("scale-100");
    expect(activeNum.className).toContain("transition-[opacity,scale]");
    const activeCheck = activeDisc.querySelector("svg") as SVGElement;
    expect(activeCheck.getAttribute("class")).toContain("opacity-0");
    expect(activeCheck.getAttribute("class")).toContain("size-4");

    const firstDisc = lis[0]!.querySelector('[class*="rounded-full"]') as HTMLElement;
    expect(firstDisc.querySelector("span")!.className).toContain("opacity-0");
    expect(firstDisc.querySelector("svg")!.getAttribute("class")).toContain("opacity-100");
  });

  it("wets vertical connector channels via scaleY driven by current", () => {
    const { container, rerender } = render(<Steps current={2} items={items} />);
    const fillsOf = () => [...container.querySelectorAll(".origin-top")].map((el) => el.className);
    expect(fillsOf()).toHaveLength(3);
    expect(fillsOf()[0]).toContain("scale-y-100");
    expect(fillsOf()[1]).toContain("scale-y-100");
    rerender(<Steps current={0} items={items} />);
    for (const cls of fillsOf()) {
      expect(cls).toContain("scale-y-0");
      expect(cls).not.toContain("scale-y-100");
      expect(cls).toContain("dur-slow");
    }
  });

  it("supports horizontal equal-column strips with disc-centered capillary connectors and sm compact discs", () => {
    const { container } = render(<Steps current={2} items={items} orientation="horizontal" size="sm" />);
    const list = container.querySelector("ol") as HTMLElement;
    expect(list.className).toContain("flex-row");
    expect(list.className).toContain("w-full");
    expect(list.className).not.toContain("flex-col");
    const lis = [...list.querySelectorAll(":scope > li")] as HTMLElement[];
    expect(lis).toHaveLength(4);

    // Connector after items 0 and 1 is lit (i < current); connector after item 2 is not; item 3 has none.
    const fills = list.querySelectorAll(".scale-x-100, .scale-x-0");
    expect(fills).toHaveLength(3);
    expect(fills[0]!.className).toContain("scale-x-100");
    expect(fills[1]!.className).toContain("scale-x-100");
    expect(fills[2]!.className).toContain("scale-x-0");
    expect(fills[2]!.className).not.toContain("scale-x-100");
    expect(lis[3]!.querySelector(".bg-line")).toBeNull();

    const currents = list.querySelectorAll('[aria-current="step"]');
    expect(currents).toHaveLength(1);
    expect(lis[2]!.contains(currents[0]!)).toBe(true);
    const smDisc = currents[0] as HTMLElement;
    expect(smDisc.className).toContain("size-6");
    expect(smDisc.className).toContain("text-xs");
    expect(smDisc.querySelector("svg")!.getAttribute("class")).toContain("size-3");
    expect(lis[0]!.querySelector("p")!.className).toContain("text-xs");
  });
});

describe("PhaseStrip continuous liquid spine", () => {
  const segments = [
    { key: "plan", label: "Plan" },
    { key: "research", label: "Research" },
    { key: "write", label: "Write" },
  ];

  it("returns null without current or segments", () => {
    const a = render(<PhaseStrip segments={segments} state="done" />);
    expect(a.container.firstChild).toBeNull();
    a.unmount();
    const b = render(<PhaseStrip current="plan" segments={[]} />);
    expect(b.container.firstChild).toBeNull();
  });

  it("marks the connector entering a halted stage bg-warning and falls back to stage 0 on unknown current keys", () => {
    const { container, rerender } = render(<PhaseStrip current="research" segments={segments} state="error" />);
    const warningFill = container.querySelectorAll(".w-5 > .bg-warning");
    expect(warningFill).toHaveLength(1);
    expect(warningFill[0]!.className).toContain("scale-x-100");

    rerender(<PhaseStrip current="research" segments={segments} state="stopped" />);
    expect(container.querySelectorAll(".w-5 > .bg-warning")).toHaveLength(1);

    // Unknown current key never masquerades as an all-pending unstarted run: active falls back to index 0.
    rerender(<PhaseStrip current="not-a-real-key" segments={segments} state="streaming" />);
    expect(screen.getByText("Plan").className).toContain("text-accent");
    expect(screen.getByText("Research").className).toContain("text-ink-3");
    for (const fill of container.querySelectorAll(".w-5 > span")) {
      expect(fill.className).toContain("scale-x-0");
    }
  });

  it("keeps constant label wrapper geometry across streaming, done, stopped and error and never leaves hidden pings running", () => {
    const { container, rerender } = render(<PhaseStrip current="research" segments={segments} state="streaming" />);
    const states: PhaseStripState[] = ["streaming", "done", "stopped", "error"];
    for (const state of states) {
      rerender(<PhaseStrip current="research" segments={segments} state={state} />);
      const strip = container.querySelector('[role="status"]') as HTMLElement;
      expect(strip.className).toContain("flex-wrap");
      expect(strip.className).not.toContain("-my-0.5");

      for (const label of ["Plan", "Research", "Write"]) {
        const labelEl = screen.getByText(label);
        const wrapper = labelEl.parentElement as HTMLElement;
        expect(wrapper.className).toContain("px-2");
        expect(wrapper.className).toContain("py-0.5");
        expect(wrapper.className).toContain("leading-4");
        expect(wrapper.className).toContain("rounded-full");
        expect(labelEl.className).toContain("relative");
        // Soft pill paint layer sits BEFORE text in DOM order and is absolute.
        const bgLayer = wrapper.firstElementChild as HTMLElement;
        expect(bgLayer.className).toContain("absolute inset-0");
        expect(bgLayer.className).toContain("bg-accent-soft");
        expect(bgLayer.nextElementSibling).toBeTruthy();
        expect(bgLayer).not.toBe(labelEl);
      }

      // Fixed icon slot inside every label wrapper.
      for (const wrapper of strip.querySelectorAll(".px-2.py-0\\.5")) {
        const slot = wrapper.querySelector(".size-3\\.5.grid");
        expect(slot).not.toBeNull();
      }

      if (state === "streaming") {
        expect(strip.querySelectorAll(".animate-ping")).toHaveLength(1);
        expect(screen.getByText("Research").className).toContain("text-accent");
      } else {
        // Even though the active icon layer stays mounted for fade-out, it must never keep animate-ping alive.
        expect(strip.querySelectorAll(".animate-ping")).toHaveLength(0);
      }
      if (state === "done") {
        expect(strip.querySelectorAll("svg.text-ok")).toHaveLength(3);
        expect(strip.querySelectorAll(".bg-accent-soft.opacity-100")).toHaveLength(0);
      }
      if (state === "stopped" || state === "error") {
        expect(strip.querySelector(".text-warning")).not.toBeNull();
        expect(screen.getByText("Research").className).toContain("text-warning");
      }
    }
  });

  it("flows connector fill via inner scale-x layers while outer tracks stay bg-line", () => {
    const { container, rerender } = render(<PhaseStrip current="write" segments={segments} state="streaming" />);
    const strip = container.querySelector('[role="status"]') as HTMLElement;
    const tracks = strip.querySelectorAll(":scope > span > .w-5");
    expect(tracks).toHaveLength(2);
    for (const track of tracks) {
      expect(track.className).toContain("bg-line");
      expect(track.className).toContain("overflow-hidden");
      const fill = track.firstElementChild as HTMLElement;
      expect(fill.className).toContain("transition-transform");
      expect(fill.className).toContain("dur-slow");
      expect(fill.className).toContain("scale-x-100");
    }

    // current="research" (index 1): connector before research lit, connector before write not yet lit.
    rerender(<PhaseStrip current="research" segments={segments} state="streaming" />);
    const inner = [...strip.querySelectorAll(":scope > span > .w-5 > span")] as HTMLElement[];
    expect(inner[0]!.className).toContain("scale-x-100");
    expect(inner[1]!.className).toContain("scale-x-0");
  });
});

describe("Collapse fold physics and Accordion chevron timing", () => {
  let rafMap = new Map<number, FrameRequestCallback>();
  let nextRafId = 0;
  let rafSpy: ReturnType<typeof vi.fn>;

  const flushOneRafFrame = () => {
    act(() => {
      const batch = [...rafMap.entries()];
      for (const [id] of batch) rafMap.delete(id);
      for (const [, cb] of batch) cb(performance.now());
    });
  };

  beforeEach(() => {
    vi.useFakeTimers();
    rafMap = new Map();
    nextRafId = 0;
    rafSpy = vi.fn((cb: FrameRequestCallback) => {
      nextRafId += 1;
      rafMap.set(nextRafId, cb);
      return nextRafId;
    });
    vi.stubGlobal("requestAnimationFrame", rafSpy);
    vi.stubGlobal(
      "cancelAnimationFrame",
      vi.fn((id: number) => {
        rafMap.delete(id);
      }),
    );
  });

  it("first open from closed mounts at 0fr then expands to 1fr over double-rAF", () => {
    const { container, rerender } = render(
      <Collapse open={false}>
        <p>panel body</p>
      </Collapse>,
    );
    expect(container.querySelector("[data-collapse]")).toBeNull();

    rerender(
      <Collapse open>
        <p>panel body</p>
      </Collapse>,
    );
    const panel = container.querySelector("[data-collapse]") as HTMLElement;
    expect(panel).not.toBeNull();
    expect(panel.style.gridTemplateRows).toBe("0fr");
    expect(panel.getAttribute("data-collapse")).toBe("open");
    expect(panel.getAttribute("aria-hidden")).toBe("false");
    expect(panel.hasAttribute("inert")).toBe(false);
    expect(screen.getByText("panel body")).not.toBeNull();

    // Only ONE outer rAF scheduled by the open effect (no present-dep self-cancellation/restart).
    expect(rafSpy).toHaveBeenCalledTimes(1);
    flushOneRafFrame();
    expect(panel.style.gridTemplateRows).toBe("0fr");
    expect(rafSpy).toHaveBeenCalledTimes(2);
    flushOneRafFrame();
    expect(panel.style.gridTemplateRows).toBe("1fr");
    expect(rafSpy).toHaveBeenCalledTimes(2);
    act(() => {
      vi.advanceTimersByTime(DUR.base);
    });
    expect(panel.style.gridTemplateRows).toBe("1fr");
    expect(rafSpy).toHaveBeenCalledTimes(2);
  });

  it("unmounts after DUR.base on close and every reopen after unmount starts at 0fr", () => {
    const { container, rerender } = render(
      <Collapse open unmountAfterHide>
        <p>fold me</p>
      </Collapse>,
    );
    const initialPanel = container.querySelector("[data-collapse]") as HTMLElement;
    expect(initialPanel.style.gridTemplateRows).toBe("1fr");

    rerender(
      <Collapse open={false} unmountAfterHide>
        <p>fold me</p>
      </Collapse>,
    );
    const closingPanel = container.querySelector("[data-collapse]") as HTMLElement;
    expect(closingPanel).not.toBeNull();
    expect(closingPanel.getAttribute("data-collapse")).toBe("closed");
    expect(closingPanel.getAttribute("aria-hidden")).toBe("true");
    expect(closingPanel.hasAttribute("inert")).toBe(true);
    expect(closingPanel.style.gridTemplateRows).toBe("0fr");

    act(() => {
      vi.advanceTimersByTime(DUR.base - 2);
    });
    expect(container.querySelector("[data-collapse]")).not.toBeNull();
    act(() => {
      vi.advanceTimersByTime(4);
    });
    expect(container.querySelector("[data-collapse]")).toBeNull();

    rerender(
      <Collapse open unmountAfterHide>
        <p>fold me</p>
      </Collapse>,
    );
    const reopened = container.querySelector("[data-collapse]") as HTMLElement;
    expect(reopened.style.gridTemplateRows).toBe("0fr");
    flushOneRafFrame();
    flushOneRafFrame();
    expect(reopened.style.gridTemplateRows).toBe("1fr");
  });

  it("cancels pending unmount timer when reopened mid-close and falls back to DUR.fast timeout if rAF stalls", () => {
    const { container, rerender } = render(
      <Collapse open unmountAfterHide>
        <p>steady</p>
      </Collapse>,
    );
    rerender(
      <Collapse open={false} unmountAfterHide>
        <p>steady</p>
      </Collapse>,
    );
    act(() => {
      vi.advanceTimersByTime(DUR.base - 10);
    });
    rerender(
      <Collapse open unmountAfterHide>
        <p>steady</p>
      </Collapse>,
    );
    const panel = container.querySelector("[data-collapse]") as HTMLElement;
    expect(panel.style.gridTemplateRows).toBe("0fr");
    // Do NOT flush rAF — advance past DUR.fast fallback and past original unmount deadline.
    act(() => {
      vi.advanceTimersByTime(DUR.fast + 10);
    });
    expect(panel.style.gridTemplateRows).toBe("1fr");
    act(() => {
      vi.advanceTimersByTime(DUR.base);
    });
    expect(container.querySelector("[data-collapse]")).not.toBeNull();
  });

  it("keeps initially-open default panels expanded immediately, and gates initial reveal on animateOnMount", () => {
    const plain = render(
      <Collapse open>
        <p>already open</p>
      </Collapse>,
    );
    expect((plain.container.querySelector("[data-collapse]") as HTMLElement).style.gridTemplateRows).toBe("1fr");
    expect(rafSpy).not.toHaveBeenCalled();
    plain.unmount();

    const anim = render(
      <Collapse open animateOnMount>
        <p>mount reveal</p>
      </Collapse>,
    );
    const panel = anim.container.querySelector("[data-collapse]") as HTMLElement;
    expect(panel.style.gridTemplateRows).toBe("0fr");
    flushOneRafFrame();
    flushOneRafFrame();
    expect(panel.style.gridTemplateRows).toBe("1fr");
  });

  it("MotionProvider enabled={false} opens expanded immediately without rAF and unmounts immediately on close", () => {
    const wrap = (open: boolean): ReactNode => (
      <MotionProvider enabled={false}>
        <Collapse open={open} unmountAfterHide>
          <p>instant</p>
        </Collapse>
      </MotionProvider>
    );
    const { container, rerender } = render(wrap(false));
    expect(container.textContent).toBe("");
    rerender(wrap(true));
    const panel = container.querySelector("[data-collapse]") as HTMLElement;
    expect(panel.style.gridTemplateRows).toBe("1fr");
    expect(rafMap.size).toBe(0);
    rerender(wrap(false));
    expect(container.querySelector("[data-collapse]")).toBeNull();
    expect(screen.queryByText("instant")).toBeNull();
  });

  it("Accordion chevron rides token timing and its Collapse panel animates open on click", () => {
    const { container } = render(
      <Accordion
        defaultValue=""
        items={[
          { id: "a", title: "First", content: "Body A" },
          { id: "b", title: "Second", content: "Body B" },
        ]}
      />,
    );
    const secondHeader = screen.getByRole("button", { name: "Second" });
    expect(secondHeader.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(secondHeader);
    expect(secondHeader.getAttribute("aria-expanded")).toBe("true");
    const chevron = secondHeader.querySelector("svg") as SVGElement;
    expect(chevron.getAttribute("class")).toContain("transition-transform");
    expect(chevron.getAttribute("class")).toContain("dur-base");
    expect(chevron.getAttribute("class")).toContain("ease-standard");
    expect(chevron.getAttribute("class")).toContain("rotate-180");

    const panelId = secondHeader.getAttribute("aria-controls") as string;
    const panel = container.querySelector(`#${CSS.escape(panelId)}`) as HTMLElement;
    expect(panel.getAttribute("data-collapse")).toBe("open");
    expect(panel.style.gridTemplateRows).toBe("0fr");
    flushOneRafFrame();
    flushOneRafFrame();
    expect(panel.style.gridTemplateRows).toBe("1fr");
  });
});
