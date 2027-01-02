import { readFileSync } from "node:fs";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MorphIcon } from "../src/elements/MorphIcon/MorphIcon.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { CopyLinkButton } from "../src/elements/ShareSheet/ShareActionButtons.tsx";
import { canonicalIconD, createMorphBuffers, morphDAt } from "../src/lib/morphGeometry.ts";
import { MORPH_GLYPHS } from "../src/lib/morphGlyphs.ts";
import { animateNumber, playWaaPi, sampleSpringLinear } from "../src/lib/motionEngine.ts";
import {
  enterMotionDisabled,
  isMotionAllowedNow,
  leaveMotionDisabled,
  motionSpeedFactor,
} from "../src/lib/motionGate.ts";
import { MOTION_SPRINGS } from "../src/lib/motionPresets.ts";
import { createAnimeEase, formatEaseToken } from "../src/lib/springEase.ts";
import { LockScreen } from "../src/matter/LockScreen/LockScreen.tsx";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Unified motion engine on anime.js", () => {
  it("keeps CSS --ease-spring generated verbatim from the shared anime.js spring preset", () => {
    const css = readFileSync("src/tokens/tokens.css", "utf8");
    const m = css.match(/\s*--ease-spring:\s*([^;]+);/);
    const nums = (s: string) => s.match(/-?\d+(?:\.\d+)?/g)?.join("|");
    expect(nums(m?.[1] ?? "")).toBe(nums(sampleSpringLinear(MOTION_SPRINGS.press, 50)));
    expect(m?.[1]?.trim()).toMatch(/^linear\(\s*0,/);
    expect(m?.[1]).toContain("1.0111");

    // Canonical cubic-bezier tuples match CSS tokens AND anime.js cubicBezier easing curves
    for (const name of ["enter", "exit", "standard", "color"] as const) {
      const tok = css.match(new RegExp(`\\s*--ease-${name}:\\s*([^;]+);`))?.[1]?.trim();
      expect(tok).toBe(formatEaseToken(name));
      const fn = createAnimeEase(name);
      expect(fn(0)).toBeCloseTo(0, 5);
      expect(fn(1)).toBeCloseTo(1, 5);
      expect(fn(0.5)).toBeGreaterThan(0);
    }
  });

  it("MotionProvider syncs reference-counted CSS/JS gate and global flight speed factor", () => {
    enterMotionDisabled();
    try {
      expect(document.documentElement.getAttribute("data-motion")).toBe("off");
      expect(isMotionAllowedNow()).toBe(false);
      const nested = render(
        <MotionProvider enabled={false} speed={2}>
          <span>inner</span>
        </MotionProvider>,
      );
      expect(motionSpeedFactor()).toBe(2);
      nested.unmount();
      expect(motionSpeedFactor()).toBe(1);
      expect(document.documentElement.getAttribute("data-motion")).toBe("off");
    } finally {
      leaveMotionDisabled();
    }
    expect(document.documentElement.hasAttribute("data-motion")).toBe(false);
    expect(isMotionAllowedNow()).toBe(true);
  });

  it("animateNumber snaps to exact target synchronously when motion is off and global disable snaps live flights", () => {
    const updates: number[] = [];
    const onComplete = vi.fn();
    enterMotionDisabled();
    try {
      animateNumber({ from: 0, to: 1, spec: MOTION_SPRINGS.snappy, onUpdate: (v) => updates.push(v), onComplete });
    } finally {
      leaveMotionDisabled();
    }
    expect(updates).toEqual([1]);
    expect(onComplete).toHaveBeenCalledTimes(1);

    // Live flight under motion allowed gets snapped to exact target when MotionProvider disables globally
    const live: number[] = [];
    const liveHandle = animateNumber({ from: 0, to: 1, spec: MOTION_SPRINGS.snappy, onUpdate: (v) => live.push(v) });
    // Trigger global gate off via enterMotionDisabled (same signal MotionProvider dispatches)
    enterMotionDisabled();
    expect(isMotionAllowedNow()).toBe(false);
    leaveMotionDisabled();
    // handle.cancel after global snap is safe no-op
    liveHandle.cancel();
    expect(live[live.length - 1]).toBe(1);
  });

  it("playWaaPi cancels all tracked in-flight animations on global motion disable", () => {
    const cancel = vi.fn();
    const fakeAnim = {
      cancel,
      commitStyles: vi.fn(),
      playState: "running",
      currentTime: 0,
      playbackRate: 1,
      onfinish: null,
      oncancel: null,
    } as unknown as Animation;
    Object.defineProperty(HTMLElement.prototype, "animate", {
      configurable: true,
      writable: true,
      value: vi.fn(() => fakeAnim),
    });
    const restoreAnimate = () => {
      delete (HTMLElement.prototype as { animate?: unknown }).animate;
    };

    const el = document.createElement("div");
    document.body.appendChild(el);
    playWaaPi(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: "linear" });
    expect(cancel).not.toHaveBeenCalled();

    enterMotionDisabled();
    expect(cancel).toHaveBeenCalledTimes(1);
    expect(fakeAnim.playbackRate).toBe(1);
    leaveMotionDisabled();
    el.remove();
    restoreAnimate();
  });
});

describe("Morphicons pure geometry + anime.js spring morphing", () => {
  it("computes canonical endpoint paths and non-collapsing intermediate paths", () => {
    const fromD = canonicalIconD(MORPH_GLYPHS.copy);
    const toD = canonicalIconD(MORPH_GLYPHS.check);
    expect(fromD.length).toBeGreaterThan(20);
    expect(toD.length).toBeGreaterThan(10);
    expect(fromD).not.toBe(toD);

    const buf = createMorphBuffers(fromD, MORPH_GLYPHS.check);
    const mid = morphDAt(buf, fromD, toD, 0.5);
    expect(mid.startsWith("M")).toBe(true);
    expect(mid).not.toBe(fromD);
    expect(mid).not.toBe(toD);

    // Overshoot t > 1 produces valid finite coordinates without NaN
    const overshoot = morphDAt(buf, fromD, toD, 1.02);
    expect(overshoot).not.toContain("NaN");
    expect(overshoot.startsWith("M")).toBe(true);

    // Settled state returns exact canonical target (real curves, no polygon loss)
    expect(morphDAt(buf, fromD, toD, 1, true)).toBe(toD);
    expect(morphDAt(buf, fromD, toD, 0, false)).toBe(fromD);
  });

  it("MorphIcon renders exact target d on mount and snaps on rerender when motion is off", () => {
    const { container, rerender } = render(
      <MotionProvider enabled={false}>
        <MorphIcon icon={MORPH_GLYPHS.copy} />
      </MotionProvider>,
    );
    const path = container.querySelector("path")!;
    expect(path.getAttribute("d")).toBe(canonicalIconD(MORPH_GLYPHS.copy));

    rerender(
      <MotionProvider enabled={false}>
        <MorphIcon icon={MORPH_GLYPHS.check} />
      </MotionProvider>,
    );
    expect(path.getAttribute("d")).toBe(canonicalIconD(MORPH_GLYPHS.check));
  });

  it("LockScreen eye reveal and CopyLinkButton copy↔check morph on ONE persistent <svg>", () => {
    const { container, rerender } = render(
      <MotionProvider enabled={false}>
        <LockScreen onSubmit={async () => true} seed="test" />
      </MotionProvider>,
    );
    const eyeSvg = container.querySelector("svg.lucide-eye") as SVGSVGElement;
    expect(eyeSvg).not.toBeNull();
    const revealBtn = eyeSvg.closest("button")!;
    expect(eyeSvg.querySelector("path")!.getAttribute("d")).toBe(canonicalIconD(MORPH_GLYPHS.eye));

    fireEvent.click(revealBtn);
    const afterSvg = revealBtn.querySelector("svg") as SVGSVGElement;
    expect(afterSvg).toBe(eyeSvg); // same <svg> DOM node, no crossfade/remount
    expect(afterSvg.classList.contains("lucide-eye-off")).toBe(true);
    expect(afterSvg.querySelector("path")!.getAttribute("d")).toBe(canonicalIconD(MORPH_GLYPHS.eyeOff));

    rerender(
      <MotionProvider enabled={false}>
        <CopyLinkButton copied={false} label="Copy" copiedLabel="Copied" onClick={() => {}} />
      </MotionProvider>,
    );
    const copySvg = container.querySelector("svg.lucide-copy") as SVGSVGElement;
    expect(copySvg).not.toBeNull();
    const copyBtn = copySvg.closest("button")!;
    rerender(
      <MotionProvider enabled={false}>
        <CopyLinkButton copied label="Copy" copiedLabel="Copied" onClick={() => {}} />
      </MotionProvider>,
    );
    const checkSvg = copyBtn.querySelector("svg") as SVGSVGElement;
    expect(checkSvg).toBe(copySvg);
    expect(checkSvg.classList.contains("lucide-check")).toBe(true);
    expect(checkSvg.querySelector("path")!.getAttribute("d")).toBe(canonicalIconD(MORPH_GLYPHS.check));
  });
});
