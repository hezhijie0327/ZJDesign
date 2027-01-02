import { describe, expect, it } from "vitest";
import {
  bakeImpactStrain,
  bakeSpringCurve,
  LIQUID_PRESETS,
  liquidDeformationFromVelocity,
  rubberBandDistance,
  sampleLiquidSpanFrames,
} from "../src/lib/liquid.ts";
import { solveSpring } from "../src/lib/spring.ts";

describe("liquid physics kernel", () => {
  it("bakes closed-form spring curves with exact target landing and no rAF accumulation drift", () => {
    const frames = bakeSpringCurve(0, 100, 0, { frameMs: 16 });
    expect(frames.length).toBeGreaterThan(8);
    expect(frames[0]).toMatchObject({ timeMs: 0, offset: 0, value: 0, velocity: 0 });
    const last = frames[frames.length - 1]!;
    expect(last).toEqual({ timeMs: last.timeMs, offset: 1, value: 100, velocity: 0 });

    const probe = bakeSpringCurve(0, 100, 0, { frameMs: 37 }).find((f) => f.timeMs > 40 && f.timeMs < 120)!;
    const exact = solveSpring(0, 0, 100, probe.timeMs, LIQUID_PRESETS.settle.lead);
    expect(probe.value).toBeCloseTo(exact.value, 10);
    expect(probe.velocity).toBeCloseTo(exact.velocity, 10);
  });

  it("preserves position and velocity continuity when interrupted mid-flight", () => {
    const first = bakeSpringCurve(0, 200, 0, { frameMs: 16, config: LIQUID_PRESETS.settle.lead });
    const cutSample = first[Math.floor(first.length * 0.3)]!;
    const remaining = bakeSpringCurve(cutSample.value, 40, cutSample.velocity, {
      frameMs: 16,
      config: LIQUID_PRESETS.settle.lead,
    });
    expect(remaining[0]!.value).toBeCloseTo(cutSample.value, 10);
    expect(remaining[0]!.velocity).toBeCloseTo(cutSample.velocity, 10);
    expect(remaining[remaining.length - 1]!.value).toBe(40);
  });

  it("opens a liquid bridge in both LTR and RTL travel and coalesces to exact target span", () => {
    for (const [from, to] of [
      [
        { start: 0, end: 40 },
        { start: 140, end: 196 },
      ],
      [
        { start: 140, end: 196 },
        { start: 0, end: 40 },
      ],
    ] as const) {
      const { frames } = sampleLiquidSpanFrames(from, to, { minSize: 4 });
      const targetSize = to.end - to.start;
      const maxSize = Math.max(...frames.map((f) => f.size));
      expect(maxSize).toBeGreaterThan(targetSize + 8);
      expect(maxSize).toBeLessThan(targetSize + Math.abs(to.start - from.start) + 20);
      for (const frame of frames) {
        expect(frame.size).toBeGreaterThanOrEqual(4);
        expect(Number.isFinite(frame.x)).toBe(true);
      }
      const last = frames[frames.length - 1]!;
      expect(last.x).toBe(to.start);
      expect(last.size).toBe(targetSize);
      expect(last.offset).toBe(1);
    }
  });

  it("conserves droplet volume across velocity and returns exact identity at rest", () => {
    expect(liquidDeformationFromVelocity(0)).toEqual({ scaleX: 1, scaleY: 1, skewDeg: 0 });
    const positive = liquidDeformationFromVelocity(600);
    const negative = liquidDeformationFromVelocity(-600);
    expect(positive.scaleX).toBeGreaterThan(1);
    expect(positive.scaleX * positive.scaleY).toBeCloseTo(1, 10);
    expect(negative.scaleX).toBeCloseTo(positive.scaleX, 10);
    expect(negative.skewDeg).toBeCloseTo(-positive.skewDeg, 10);
  });

  it("models Apple-style rubber-band resistance with bounded asymptote and identity near lip", () => {
    expect(rubberBandDistance(0, 320)).toBe(0);
    expect(rubberBandDistance(10, 320)).toBeGreaterThan(5);
    expect(rubberBandDistance(10, 320)).toBeLessThan(10);
    expect(rubberBandDistance(-40, 320)).toBeCloseTo(-rubberBandDistance(40, 320), 10);
    const huge = rubberBandDistance(100_000, 320);
    expect(huge).toBeLessThanOrEqual(320);
    expect(huge).toBeGreaterThan(310);
  });

  it("bakes end-stop impact strain as area-preserving squash then gentle rebound to exact rest", () => {
    const samples = bakeImpactStrain(500);
    const strains = samples.map((s) => s.value);
    // Positive impact along travel compresses along X first (negative strain), then rebounds positive.
    expect(Math.min(...strains)).toBeLessThan(-0.03);
    expect(Math.max(...strains)).toBeGreaterThan(0.01);
    expect(Math.min(...strains)).toBeGreaterThanOrEqual(-0.16);
    expect(strains[strains.length - 1]).toBe(0);
    for (const strain of strains) {
      const scaleX = 1 + strain;
      const scaleY = 1 / scaleX;
      expect(scaleX).toBeGreaterThan(0.8);
      expect(scaleX * scaleY).toBeCloseTo(1, 10);
    }
  });
});
