import { describe, expect, it } from "vitest";
import { createSpring, SPRING_PRESETS, solveSpring, stepCoast } from "../src/lib/spring.ts";

describe("physical spring kernel (analytical damped harmonic oscillator)", () => {
  it("is frame-rate independent across 30 / 60 / 120Hz and irregular dropped frames", () => {
    const run = (dts: number[]) => {
      let x = 0;
      let v = 0;
      for (const dt of dts) {
        const next = solveSpring(x, v, 100, dt, SPRING_PRESETS.lift);
        x = next.value;
        v = next.velocity;
      }
      return { x, v };
    };
    const weights = [11, 43, 7, 29, 16, 61, 8, 33, 12, 24, 50, 19, 15, 42, 31, 9, 38, 22, 14, 46, 25, 36, 17, 13];
    const wSum = weights.reduce((a, b) => a + b, 0);
    const irregularDts = weights.map((w) => (w / wSum) * 1000);
    const s30 = run(Array(30).fill(1000 / 30));
    const s60 = run(Array(60).fill(1000 / 60));
    const s120 = run(Array(120).fill(1000 / 120));
    const irregular = run(irregularDts);
    for (const s of [s30, s120, irregular]) {
      expect(s.x).toBeCloseTo(s60.x, 9);
      expect(s.v).toBeCloseTo(s60.v, 8);
    }
    expect(s60.x).toBeCloseTo(100, 3);
  });

  it("keeps material presets within gentle overshoot (never rubbery 1.56-class bounce)", () => {
    for (const [name, config] of Object.entries(SPRING_PRESETS)) {
      const spring = createSpring(0, config, 0.0001);
      spring.set(1);
      let peak = 1;
      let steps = 0;
      for (let i = 0; i < 300; i++) {
        const s = spring.advance(1000 / 60);
        peak = Math.max(peak, s.value);
        steps++;
        if (s.settled) break;
      }
      const overshoot = peak - 1;
      expect(overshoot, `${name} overshoot`).toBeGreaterThanOrEqual(0);
      expect(overshoot, `${name} max overshoot`).toBeLessThan(0.035);
      expect(steps, `${name} settles within 5s`).toBeLessThan(300);
      expect(spring.value()).toBe(1);
      expect(spring.velocity()).toBe(0);
    }
  });

  it("handles exact initial conditions, zero dt and critical/over-damped closed forms", () => {
    for (const zeta of [0.4, 1, 2.2]) {
      const cfg = { stiffness: 200, mass: 1.5, dampingRatio: zeta };
      const start = solveSpring(10, -25, 30, 0, cfg);
      expect(start).toEqual({ value: 10, velocity: -25 });
      // semi-group property: 30ms + 30ms === 60ms in one call
      const a = solveSpring(10, -25, 30, 30, cfg);
      const b = solveSpring(a.value, a.velocity, 30, 30, cfg);
      const direct = solveSpring(10, -25, 30, 60, cfg);
      expect(b.value).toBeCloseTo(direct.value, 10);
      expect(b.velocity).toBeCloseTo(direct.velocity, 9);
    }
  });

  it("coast friction stops in finite time and never reverses direction", () => {
    let pos = 0;
    let v = 600;
    let prev = 0;
    let frames = 0;
    for (; frames < 240; frames++) {
      const s = stepCoast(pos, v, 1000 / 60);
      pos = s.value;
      v = s.velocity;
      expect(pos).toBeGreaterThanOrEqual(prev);
      prev = pos;
      if (s.done) break;
    }
    expect(v).toBe(0);
    expect(frames).toBeLessThan(120); // stops within 2s, not an infinite tail
    expect(pos).toBeGreaterThan(50);
    expect(pos).toBeLessThan(250);
  });
});
