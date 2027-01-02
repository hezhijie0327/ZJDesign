import { type Spring, spring } from "animejs/easings";

import type { MotionSpringSpec } from "./motionPresets.ts";

/** Pure spring curve factory & CSS sampler (only depends on anime.js `spring` solver —
 *  zero DOM, SSR / Node / build-script safe). Shared by CSS tokens and runtime engine. */

export function createMotionSpring(spec: MotionSpringSpec): Spring {
  const s = spring({
    mass: spec.mass,
    stiffness: spec.stiffness,
    damping: 2 * spec.dampingRatio * Math.sqrt(spec.stiffness * spec.mass),
  });
  if (spec.stretchMs !== undefined) s.stretch(spec.stretchMs);
  return s;
}

/** Sample an anime.js spring curve into a native CSS `linear(...)` timing function.
 *  Endpoints are exact 0 and 1 so CSS transitions land on exact resting geometry. */
export function sampleSpringLinear(spec: MotionSpringSpec, samples = 50): string {
  const s = createMotionSpring(spec);
  const vals: string[] = [];
  for (let i = 0; i <= samples; i++) {
    if (i === 0) {
      vals.push("0");
      continue;
    }
    if (i === samples) {
      vals.push("1");
      continue;
    }
    vals.push(String(Math.round(s.ease(i / samples) * 10000) / 10000));
  }
  return `linear(${vals.join(", ")})`;
}
