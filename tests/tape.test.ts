import { describe, expect, it } from "vitest";

import { tapePhysics } from "../src/atoms/Tape/index.ts";

describe("tapePhysics (DESIGN.md §7 seed spec)", () => {
  it("is deterministic for a given seed", () => {
    expect(tapePhysics("demo")).toStrictEqual(tapePhysics("demo"));
    expect(tapePhysics("post-42", "center")).toStrictEqual(tapePhysics("post-42", "center"));
  });

  it("matches the djb2 spec values for seed 'demo' (side composition)", () => {
    // hand-computed from the spec: h=2090181002 → top=-8, rotate=+4, side=start, inset=24
    expect(tapePhysics("demo")).toStrictEqual({
      insetInlineStart: "24px",
      top: "-8px",
      transform: "rotate(4deg)",
    });
  });

  it("keeps rotation within the ±4..7° range across many seeds", () => {
    const seeds = Array.from({ length: 200 }, (_, i) => `seed-${i}`);
    for (const seed of seeds) {
      const style = tapePhysics(seed);
      const match = /rotate\((-?\d+(?:\.\d+)?)deg\)/.exec(style.transform ?? "");
      expect(match).not.toBeNull();
      const deg = Math.abs(Number(match?.[1] ?? "0"));
      expect(deg).toBeGreaterThanOrEqual(4);
      expect(deg).toBeLessThanOrEqual(7);
    }
  });

  it("top stays within -6..-9px for side compositions", () => {
    const seeds = Array.from({ length: 100 }, (_, i) => `k${i}`);
    for (const seed of seeds) {
      const style = tapePhysics(seed, "start");
      const top = Number.parseInt(String(style.top ?? ""), 10);
      expect(top).toBeGreaterThanOrEqual(-9);
      expect(top).toBeLessThanOrEqual(-6);
    }
  });

  it("center composition centers with drift within ±12px", () => {
    const style = tapePhysics("wide-paper", "center");
    const left = String(style.left ?? "");
    expect(left).toMatch(/^calc\(50% \+ -?\d+px\)$/);
    const drift = Number.parseInt(/calc\(50% \+ (-?\d+)px\)/.exec(left)?.[1] ?? "0", 10);
    expect(Math.abs(drift)).toBeLessThanOrEqual(12);
    expect(style.transform).toContain("translateX(-50%)");
  });
});
