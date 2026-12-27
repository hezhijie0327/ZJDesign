import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { usePointerSheen } from "../src/hooks/usePointerSheen.ts";
import { SpotlightCard } from "../src/matter/SpotlightCard/SpotlightCard.tsx";

const HERE = dirname(fileURLToPath(import.meta.url));

interface MediaState {
  fineHover: boolean;
  reducedMotion: boolean;
}

let mediaState: MediaState;
let originalMatchMedia: typeof window.matchMedia;
let rafPending: Map<number, FrameRequestCallback>;
let rafNextId: number;
let rafScheduledCount: number;
let clock: number;

function installRafHarness() {
  rafPending = new Map();
  rafNextId = 1;
  rafScheduledCount = 0;
  clock = performance.now();
  vi.spyOn(performance, "now").mockImplementation(() => clock);
  vi.stubGlobal(
    "requestAnimationFrame",
    vi.fn((cb: FrameRequestCallback) => {
      const id = rafNextId++;
      rafPending.set(id, cb);
      rafScheduledCount++;
      return id;
    }),
  );
  vi.stubGlobal(
    "cancelAnimationFrame",
    vi.fn((id: number) => {
      rafPending.delete(id);
    }),
  );
}

function stepFrame(dtMs = 1000 / 60) {
  clock += dtMs;
  const batch = Array.from(rafPending.values());
  rafPending.clear();
  for (const cb of batch) cb(clock);
}

function makePointer(type: string, opts: { clientX?: number; clientY?: number; pointerType?: string } = {}) {
  const ev = new MouseEvent(type, {
    bubbles: type !== "pointerleave" && type !== "pointerenter",
    cancelable: true,
    clientX: opts.clientX ?? 0,
    clientY: opts.clientY ?? 0,
  });
  Object.defineProperty(ev, "pointerType", { value: opts.pointerType ?? "mouse" });
  return ev;
}

function mockRect(el: HTMLElement, rect: { left: number; top: number; width: number; height: number }) {
  const spy = vi.fn(
    () =>
      ({
        ...rect,
        x: rect.left,
        y: rect.top,
        right: rect.left + rect.width,
        bottom: rect.top + rect.height,
        toJSON: () => ({}),
      }) as DOMRect,
  );
  el.getBoundingClientRect = spy;
  return spy;
}

function SheenHarness({ moveOnly = false }: { moveOnly?: boolean }) {
  const sheen = usePointerSheen<HTMLDivElement>();
  return (
    <div>
      <div data-testid="card" className="card-sheen" {...(moveOnly ? { onPointerMove: sheen.onPointerMove } : sheen)} />
      <div data-testid="unwired" className="card-sheen" />
      <div data-testid="glass-unwired" className="glass-sheen" />
    </div>
  );
}

function LiveToggle({ off }: { off: boolean }) {
  return (
    <MotionProvider enabled={!off}>
      <SheenHarness />
    </MotionProvider>
  );
}

beforeEach(() => {
  mediaState = { fineHover: true, reducedMotion: false };
  originalMatchMedia = window.matchMedia;
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches:
      query === "(hover: hover) and (pointer: fine)"
        ? mediaState.fineHover
        : query === "(prefers-reduced-motion: reduce)"
          ? mediaState.reducedMotion
          : false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
  installRafHarness();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.matchMedia = originalMatchMedia;
  document.documentElement.removeAttribute("data-motion");
  vi.restoreAllMocks();
});

describe("usePointerSheen — observer/view model, cached geometry and activation contract", () => {
  it("snaps on entry, writes --spot-x/--spot-y and --view-x/--view-y without --light-x/--light-y, and stops rAF on settle", () => {
    const { getByTestId } = render(<SheenHarness />);
    const el = getByTestId("card") as HTMLElement;
    const rectSpy = mockRect(el, { left: 100, top: 50, width: 200, height: 100 });
    const cwSpy = vi.fn(() => 200);
    const chSpy = vi.fn(() => 100);
    Object.defineProperty(el, "clientWidth", { get: cwSpy, configurable: true });
    Object.defineProperty(el, "clientHeight", { get: chSpy, configurable: true });

    fireEvent(el, makePointer("pointermove", { clientX: 130, clientY: 70 }));
    // Entry snaps AT the entry point (30, 20 in local coords), no rAF needed to land
    expect(el.style.getPropertyValue("--spot-x")).toBe("30.0px");
    expect(el.style.getPropertyValue("--spot-y")).toBe("20.0px");
    expect(Number(el.style.getPropertyValue("--view-x"))).toBeCloseTo(-0.7, 4);
    expect(Number(el.style.getPropertyValue("--view-y"))).toBeCloseTo(-0.6, 4);
    expect(el.getAttribute("data-sheen")).toBe("active");
    expect(el.style.getPropertyValue("--light-x")).toBe("");
    expect(el.style.getPropertyValue("--light-y")).toBe("");
    expect(rafPending.size).toBe(0);

    // Move within the card: target (120, 60) — rAF spring starts and glides monotonically
    fireEvent(el, makePointer("pointermove", { clientX: 220, clientY: 110 }));
    expect(rafPending.size).toBe(1);

    let ticks = 0;
    let prevSpot = 30;
    while (rafPending.size > 0 && ticks < 120) {
      stepFrame(1000 / 60);
      ticks++;
      const spot = Number.parseFloat(el.style.getPropertyValue("--spot-x"));
      expect(spot).toBeGreaterThanOrEqual(prevSpot - 1e-6);
      expect(spot).toBeLessThanOrEqual(120);
      prevSpot = spot;
    }
    // Step jump from rest settles promptly (~150–210ms window) and rAF loop stops
    expect(ticks).toBeGreaterThanOrEqual(8);
    expect(ticks).toBeLessThanOrEqual(13);
    expect(rafPending.size).toBe(0);
    expect(el.style.getPropertyValue("--spot-x")).toBe("120.0px");
    expect(el.style.getPropertyValue("--spot-y")).toBe("60.0px");
    expect(Number(el.style.getPropertyValue("--view-x"))).toBeCloseTo(0.2, 4);
    expect(Number(el.style.getPropertyValue("--view-y"))).toBeCloseTo(0.2, 4);

    const rafAfterSettle = rafScheduledCount;
    fireEvent(el, makePointer("pointermove", { clientX: 220, clientY: 110 })); // same coords
    stepFrame(1000 / 60);
    expect(rafScheduledCount).toBeLessThanOrEqual(rafAfterSettle + 1);

    // Geometry was cached on entry — never re-read per move/frame, clientWidth never read
    expect(rectSpy.mock.calls.length).toBe(1);
    expect(cwSpy).not.toHaveBeenCalled();
    expect(chSpy).not.toHaveBeenCalled();
  });

  it("fades out at rest on leave (keeps --spot-x/--spot-y) and re-snaps cleanly on re-entry", () => {
    const { getByTestId } = render(<SheenHarness />);
    const el = getByTestId("card") as HTMLElement;
    mockRect(el, { left: 0, top: 0, width: 200, height: 100 });

    fireEvent(el, makePointer("pointermove", { clientX: 40, clientY: 30 }));
    fireEvent(el, makePointer("pointermove", { clientX: 90, clientY: 50 }));
    for (let i = 0; i < 30 && rafPending.size > 0; i++) stepFrame();
    const restedX = el.style.getPropertyValue("--spot-x");
    expect(restedX).toBe("90.0px");

    // Native pointerleave on host removes data-sheen immediately, preserves resting spot vars
    fireEvent(el, makePointer("pointerleave", { clientX: 90, clientY: 50 }));
    expect(el.hasAttribute("data-sheen")).toBe(false);
    expect(el.style.getPropertyValue("--spot-x")).toBe("90.0px");
    expect(rafPending.size).toBe(0);

    // Re-entry on the SAME element snaps AT the new entry point (does not fly from 90)
    fireEvent(el, makePointer("pointermove", { clientX: 160, clientY: 80 }));
    expect(el.getAttribute("data-sheen")).toBe("active");
    expect(el.style.getPropertyValue("--spot-x")).toBe("160.0px");
    expect(el.style.getPropertyValue("--spot-y")).toBe("80.0px");
    expect(rafPending.size).toBe(0);
  });

  it("cleans up via native pointerleave/pointercancel even if caller forwards only onPointerMove (AgentSkillCard shape)", () => {
    const { getByTestId } = render(<SheenHarness moveOnly />);
    const el = getByTestId("card") as HTMLElement;
    mockRect(el, { left: 10, top: 20, width: 100, height: 80 });

    fireEvent(el, makePointer("pointermove", { clientX: 60, clientY: 50 }));
    fireEvent(el, makePointer("pointermove", { clientX: 80, clientY: 60 }));
    expect(rafPending.size).toBe(1);
    expect(el.getAttribute("data-sheen")).toBe("active");

    // Native pointercancel (e.g. touch/pen interruption) stops loop and clears active flag
    fireEvent(el, makePointer("pointercancel", { clientX: 80, clientY: 60 }));
    expect(el.hasAttribute("data-sheen")).toBe(false);
    expect(rafPending.size).toBe(0);

    fireEvent(el, makePointer("pointermove", { clientX: 30, clientY: 40 }));
    expect(el.getAttribute("data-sheen")).toBe("active");
    el.dispatchEvent(makePointer("pointerleave", { clientX: 200, clientY: 200 }));
    expect(el.hasAttribute("data-sheen")).toBe(false);
    expect(rafPending.size).toBe(0);
  });

  it("updates cached geometry on window resize/scroll invalidation without per-move rect reads", () => {
    const { getByTestId } = render(<SheenHarness />);
    const el = getByTestId("card") as HTMLElement;
    let current = { left: 100, top: 50, width: 200, height: 100 };
    const rectSpy = vi.fn(
      () =>
        ({
          ...current,
          right: current.left + current.width,
          bottom: current.top + current.height,
          x: current.left,
          y: current.top,
          toJSON: () => ({}),
        }) as DOMRect,
    );
    el.getBoundingClientRect = rectSpy;

    fireEvent(el, makePointer("pointermove", { clientX: 120, clientY: 70 }));
    expect(el.style.getPropertyValue("--spot-x")).toBe("20.0px");
    expect(rectSpy).toHaveBeenCalledTimes(1);

    // Page scrolls by 40px (rect.top moves from 50 → 10) → scroll invalidates cache
    current = { left: 100, top: 10, width: 200, height: 100 };
    fireEvent(el, makePointer("pointermove", { clientX: 150, clientY: 80 }));
    // Cached rect still used during the move event itself (1 rect read so far)
    expect(rectSpy).toHaveBeenCalledTimes(1);
    window.dispatchEvent(new Event("scroll"));
    expect(rectSpy).toHaveBeenCalledTimes(2);

    // Leave + re-enter after layout shift snaps relative to fresh rect
    fireEvent(el, makePointer("pointerleave"));
    current = { left: 50, top: 100, width: 200, height: 100 };
    fireEvent(el, makePointer("pointermove", { clientX: 90, clientY: 140 }));
    expect(el.style.getPropertyValue("--spot-x")).toBe("40.0px");
    expect(el.style.getPropertyValue("--spot-y")).toBe("40.0px");
  });

  it("skips touch, coarse-pointer media, prefers-reduced-motion and MotionProvider disabled", () => {
    // Touch pointer on fine media is skipped
    const first = render(<SheenHarness />);
    const el1 = first.getByTestId("card") as HTMLElement;
    mockRect(el1, { left: 0, top: 0, width: 100, height: 100 });
    fireEvent(el1, makePointer("pointermove", { clientX: 30, clientY: 30, pointerType: "touch" }));
    expect(el1.hasAttribute("data-sheen")).toBe(false);
    expect(el1.style.getPropertyValue("--spot-x")).toBe("");
    first.unmount();

    // Coarse pointer media skipped
    mediaState.fineHover = false;
    const second = render(<SheenHarness />);
    const el2 = second.getByTestId("card") as HTMLElement;
    mockRect(el2, { left: 0, top: 0, width: 100, height: 100 });
    fireEvent(el2, makePointer("pointermove", { clientX: 30, clientY: 30 }));
    expect(el2.hasAttribute("data-sheen")).toBe(false);
    second.unmount();

    // Reduced motion preferred: no tracking, no rAF
    mediaState.fineHover = true;
    mediaState.reducedMotion = true;
    const third = render(<SheenHarness />);
    const el3 = third.getByTestId("card") as HTMLElement;
    mockRect(el3, { left: 0, top: 0, width: 100, height: 100 });
    fireEvent(el3, makePointer("pointermove", { clientX: 30, clientY: 30 }));
    expect(el3.hasAttribute("data-sheen")).toBe(false);
    expect(rafScheduledCount).toBe(0);
    third.unmount();

    // MotionProvider enabled={false}: no tracking and live disable mid-hover stops active loop
    mediaState.reducedMotion = false;
    const fourth = render(
      <MotionProvider enabled={false}>
        <SheenHarness />
      </MotionProvider>,
    );
    const el4 = fourth.getByTestId("card") as HTMLElement;
    mockRect(el4, { left: 0, top: 0, width: 100, height: 100 });
    fireEvent(el4, makePointer("pointermove", { clientX: 30, clientY: 30 }));
    expect(el4.hasAttribute("data-sheen")).toBe(false);
    fourth.unmount();

    const live = render(<LiveToggle off={false} />);
    const el5 = live.getByTestId("card") as HTMLElement;
    mockRect(el5, { left: 0, top: 0, width: 100, height: 100 });
    fireEvent(el5, makePointer("pointermove", { clientX: 30, clientY: 30 }));
    expect(el5.getAttribute("data-sheen")).toBe("active");
    live.rerender(<LiveToggle off />);
    expect(el5.hasAttribute("data-sheen")).toBe(false);
    expect(rafPending.size).toBe(0);
  });

  it("SpotlightCard forwards pointer-leave for both href and onClick faces while passive card stays plain", () => {
    const { container } = render(
      <div>
        <SpotlightCard href="#/docs">go</SpotlightCard>
        <SpotlightCard onClick={() => {}}>act</SpotlightCard>
        <SpotlightCard>passive</SpotlightCard>
      </div>,
    );
    const link = container.querySelector("a") as HTMLAnchorElement;
    const button = container.querySelector("button") as HTMLButtonElement;
    const passive = container.querySelector("div div div") as HTMLDivElement;

    for (const el of [link, button]) {
      expect(el.classList.contains("card-sheen")).toBe(true);
      mockRect(el, { left: 0, top: 0, width: 200, height: 80 });
      fireEvent(el, makePointer("pointermove", { clientX: 40, clientY: 20 }));
      expect(el.getAttribute("data-sheen")).toBe("active");
      // React onPointerLeave path (fires via pointerout in React)
      fireEvent.pointerOut(el, { clientX: 250, clientY: 20, pointerType: "mouse" });
      expect(el.hasAttribute("data-sheen")).toBe(false);
      // And direct pointerleave forwarding works too
      fireEvent(el, makePointer("pointermove", { clientX: 80, clientY: 30 }));
      expect(el.getAttribute("data-sheen")).toBe("active");
      fireEvent(el, makePointer("pointerleave", { clientX: 80, clientY: 30 }));
      expect(el.hasAttribute("data-sheen")).toBe(false);
    }

    const allCards = container.querySelectorAll(".card-sheen");
    expect(allCards).toHaveLength(2);
    expect(passive === null || !passive.classList.contains("card-sheen")).toBe(true);
  });

  it("CSS contract: unwired card-sheen/glass-sheen never activate sheen on :hover and view vars are consumed", () => {
    const paperCss = readFileSync(join(HERE, "..", "src", "tokens", "paper.css"), "utf8");
    const hookSrc = readFileSync(join(HERE, "..", "src", "hooks", "usePointerSheen.ts"), "utf8");
    expect(hookSrc).not.toContain('"--light-x"');
    expect(hookSrc).not.toContain('"--light-y"');
    expect(paperCss).not.toContain("--light-x");
    expect(paperCss).not.toContain("--light-y");

    for (const name of ["card-sheen", "glass-sheen"]) {
      const start = paperCss.indexOf(`@utility ${name} {`);
      expect(start).toBeGreaterThan(0);
      const nextRule = paperCss.indexOf("@utility ", start + 10);
      const layerEnd = paperCss.indexOf("@layer utilities", start);
      const end = nextRule > start ? nextRule : layerEnd;
      const block = paperCss.slice(start, end);
      expect(block).toContain('data-sheen="active"');
      expect(block).toContain("@media (hover: hover) and (pointer: fine)");
      expect(block).not.toMatch(/&:hover\s*\{\s*--sheen-alpha:\s*1/);
      expect(block).toContain("var(--view-x");
      expect(block).toContain("var(--view-y");
      expect(block).toContain("var(--spot-x");
      expect(block).toContain("var(--spot-y");
    }
  });
});
