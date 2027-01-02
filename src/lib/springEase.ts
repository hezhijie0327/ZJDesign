import { cubicBezier, type Spring, spring } from "animejs/easings";

import { MOTION_EASE_TUPLES, type MotionEaseName, type MotionSpringSpec } from "./motionPresets.ts";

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

/** Format a tuple as exact CSS `cubic-bezier(a, b, c, d)` string matching tokens.css. */
export function formatEaseToken(name: MotionEaseName): string {
  return `cubic-bezier(${MOTION_EASE_TUPLES[name].join(", ")})`;
}

/** anime.js cubicBezier easing function from the same canonical tuple. */
export function createAnimeEase(name: MotionEaseName) {
  const [a, b, c, d] = MOTION_EASE_TUPLES[name];
  return cubicBezier(a, b, c, d);
}

export interface AnimeSpringConfig {
  stiffness: number;
  mass: number;
  dampingRatio: number;
}

export interface AnimeSpringSample {
  value: number;
  velocity: number;
}

const springInstanceCache = new Map<string, Spring>();

function cachedSpring(config: AnimeSpringConfig, vNorm: number): Spring {
  const key = `${config.stiffness}|${config.mass}|${config.dampingRatio}|${Math.round(vNorm * 10000) / 10000}`;
  const hit = springInstanceCache.get(key);
  if (hit) return hit;
  const damping = 2 * config.dampingRatio * Math.sqrt(config.stiffness * config.mass);
  const s = spring({ mass: config.mass, stiffness: config.stiffness, damping, velocity: vNorm });
  if (springInstanceCache.size >= 512) {
    const oldest = springInstanceCache.keys().next().value;
    if (oldest !== undefined) springInstanceCache.delete(oldest);
  }
  springInstanceCache.set(key, s);
  return s;
}

/** Exact position & velocity of an anime.js `spring()` curve released at `value`/`velocity`
 *  toward `target` after `timeMs` ms. Evaluates anime's own closed-form `Spring.solve`
 *  plus the analytical derivative of that curve — zero Euler integration, frame-rate
 *  independent, identical to 1e-13 across damping regimes. Pure math (SSR / Node safe). */
function springNormDerivative(s: Spring, t: number): number {
  const { zeta, w0, wd, b } = s;
  const decay = Math.exp(-t * zeta * w0);
  if (zeta < 1) {
    return (
      decay *
      (zeta * w0 * (Math.cos(wd * t) + b * Math.sin(wd * t)) + wd * Math.sin(wd * t) - b * wd * Math.cos(wd * t))
    );
  }
  if (zeta === 1) {
    return (w0 * (1 + b * t) - b) * decay;
  }
  return -(
    ((1 + b) * (-zeta * w0 + wd) * Math.exp((-zeta * w0 + wd) * t) +
      (1 - b) * (-zeta * w0 - wd) * Math.exp((-zeta * w0 - wd) * t)) /
    2
  );
}

export function solveAnimeSpring(
  config: AnimeSpringConfig,
  value: number,
  velocity: number,
  target: number,
  timeMs: number,
): AnimeSpringSample {
  if (timeMs <= 0) return { value, velocity };
  const t = timeMs / 1000;
  const span = target - value;
  if (span === 0) {
    if (velocity === 0) return { value, velocity: 0 };
    // Unit-impulse homogeneous response from two anime spring curves: (s1 - s0) has
    // value(0)=0, derivative(0)=1, limit(∞)=0 and satisfies the same linear ODE.
    const s1 = cachedSpring(config, 1);
    const s0 = cachedSpring(config, 0);
    return {
      value: value + velocity * (s1.solve(t) - s0.solve(t)),
      velocity: velocity * (springNormDerivative(s1, t) - springNormDerivative(s0, t)),
    };
  }
  const s = cachedSpring(config, velocity / span);
  return { value: value + span * s.solve(t), velocity: span * springNormDerivative(s, t) };
}
