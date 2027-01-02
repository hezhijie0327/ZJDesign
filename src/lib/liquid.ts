/** Liquid state-transfer physics (DESIGN.md §6 / §10 — Paper + Ink + Glass + Liquid).
 *
 * Liquid is the continuity medium between states, never a new color or an SVG
 * gooey filter. Two physical invariants govern every liquid transition:
 *  1. Velocity continuity on interruption: all motion is evaluated from the
 *     closed-form damped harmonic oscillator (`solveAnimeSpring` (anime.js `spring` solver)), so cutting a
 *     transition mid-flight re-targets from exact position AND velocity without
 *     rAF frame loops or Euler drift.
 *  2. Volume conservation: a moving droplet stretches along its velocity vector
 *     and thins across it (`scaleY = 1 / scaleX`); a bridge between two targets
 *     pulls its leading edge with less resistance than its trailing edge so the
 *     span necks open and coalesces into the exact target size at rest.
 *
 * Pure math only: no DOM, no timers, no React. Rendering drivers (WAAPI FLIP,
 * CSS individual transform properties) bake these samples into compositor
 * keyframes and stop cleanly at exact target geometry. */

import type { SpringConfig } from "./spring.ts";
import { solveAnimeSpring } from "./springEase.ts";

export interface LiquidEdgePairConfig {
  lead: SpringConfig;
  trail: SpringConfig;
}

export const LIQUID_PRESETS: Record<"flow" | "meniscus" | "settle", LiquidEdgePairConfig> = {
  /** Sliding indicator / tab bar: leading edge pulls ahead, trailing edge necks and catches up. */
  flow: {
    lead: { stiffness: 560, mass: 1, dampingRatio: 0.88 },
    trail: { stiffness: 370, mass: 1, dampingRatio: 0.92 },
  },
  /** Short capillary wetting stroke (underlines, check strokes, switch knob relaxation). */
  meniscus: {
    lead: { stiffness: 680, mass: 1, dampingRatio: 0.86 },
    trail: { stiffness: 500, mass: 1, dampingRatio: 0.9 },
  },
  /** Symmetric single-body point travel without lateral bridge lag. */
  settle: {
    lead: { stiffness: 520, mass: 1, dampingRatio: 0.9 },
    trail: { stiffness: 520, mass: 1, dampingRatio: 0.9 },
  },
};

export interface LiquidCurveSample {
  timeMs: number;
  offset: number;
  value: number;
  velocity: number;
}

export interface LiquidBakeOptions {
  config?: SpringConfig;
  frameMs?: number;
  minDurationMs?: number;
  maxDurationMs?: number;
  positionEpsilon?: number;
  velocityEpsilon?: number;
}

const DEFAULT_FRAME_MS = 1000 / 60;

function settleDuration(
  positionAt: (tMs: number) => { value: number; velocity: number },
  target: number,
  minDurationMs: number,
  maxDurationMs: number,
  positionEpsilon: number,
  velocityEpsilon: number,
): number {
  const coarseMs = 4;
  let settledHits = 0;
  for (let t = 0; t <= maxDurationMs; t += coarseMs) {
    if (t < minDurationMs) continue;
    const state = positionAt(t);
    const settled = Math.abs(state.value - target) <= positionEpsilon && Math.abs(state.velocity) <= velocityEpsilon;
    if (settled) {
      settledHits += 1;
      if (settledHits >= 3) return t - (settledHits - 1) * coarseMs;
    } else {
      settledHits = 0;
    }
  }
  return maxDurationMs;
}

/** Bake an exact closed-form spring trajectory into evenly spaced samples plus
 *  an exact terminal sample (`value = to`, `velocity = 0`, `offset = 1`) so a
 *  compositor animation with `easing: "linear"` lands on exact target geometry. */
export function bakeSpringCurve(
  from: number,
  to: number,
  initialVelocity = 0,
  options: LiquidBakeOptions = {},
): LiquidCurveSample[] {
  const config = options.config ?? LIQUID_PRESETS.settle.lead;
  const frameMs = options.frameMs ?? DEFAULT_FRAME_MS;
  const minDurationMs = options.minDurationMs ?? 120;
  const maxDurationMs = options.maxDurationMs ?? 560;
  const positionEpsilon = options.positionEpsilon ?? 0.15;
  const velocityEpsilon = options.velocityEpsilon ?? 8;

  const durationMs =
    from === to && initialVelocity === 0
      ? minDurationMs
      : settleDuration(
          (tMs) => solveAnimeSpring(config, from, initialVelocity, to, tMs),
          to,
          minDurationMs,
          maxDurationMs,
          positionEpsilon,
          velocityEpsilon,
        );

  const times: number[] = [];
  for (let t = 0; t < durationMs; t += frameMs) times.push(t);
  times.push(durationMs);

  return times.map((timeMs, index) => {
    const last = index === times.length - 1;
    if (last) return { timeMs: durationMs, offset: 1, value: to, velocity: 0 };
    const state = solveAnimeSpring(config, from, initialVelocity, to, timeMs);
    return { timeMs, offset: durationMs > 0 ? timeMs / durationMs : 1, value: state.value, velocity: state.velocity };
  });
}

export interface LiquidSpan {
  start: number;
  end: number;
  startVelocity?: number;
  endVelocity?: number;
}

export interface LiquidSpanFrame {
  timeMs: number;
  offset: number;
  /** Physical leading coordinate of the span (`left` in x, `top` in y). */
  x: number;
  /** Current span length — stretches mid-flight and returns to exact target size. */
  size: number;
}

export interface LiquidSpanBakeOptions {
  preset?: LiquidEdgePairConfig;
  minSize?: number;
  frameMs?: number;
  minDurationMs?: number;
  maxDurationMs?: number;
}

/** Two-endpoint viscoelastic span: endpoints advance on closed-form springs with
 *  the LEADING edge (in the direction of travel) on `lead` and the trailing edge
 *  on `trail`. Mid-flight the span opens into a liquid bridge; on arrival both
 *  converge to exact target bounds with zero overshoot beyond epsilon. */
export function sampleLiquidSpanFrames(
  from: LiquidSpan,
  to: { start: number; end: number },
  options: LiquidSpanBakeOptions = {},
): { durationMs: number; frames: LiquidSpanFrame[] } {
  const preset = options.preset ?? LIQUID_PRESETS.flow;
  const minSize = Math.max(0, options.minSize ?? 2);
  const frameMs = options.frameMs ?? DEFAULT_FRAME_MS;
  const minDurationMs = options.minDurationMs ?? 150;
  const maxDurationMs = options.maxDurationMs ?? 600;

  const targetStart = Math.min(to.start, to.end);
  const targetEnd = Math.max(to.start, to.end);
  const fromLeft = Math.min(from.start, from.end);
  const fromRight = Math.max(from.start, from.end);
  const rawStartV = from.startVelocity ?? 0;
  const rawEndV = from.endVelocity ?? 0;
  const fromLeftV = from.start <= from.end ? rawStartV : rawEndV;
  const fromRightV = from.start <= from.end ? rawEndV : rawStartV;

  const movingRight = (targetStart + targetEnd) / 2 >= (fromLeft + fromRight) / 2;
  const leftConfig = movingRight ? preset.trail : preset.lead;
  const rightConfig = movingRight ? preset.lead : preset.trail;

  const durationMs = settleDuration(
    (tMs) => {
      const l = solveAnimeSpring(leftConfig, fromLeft, fromLeftV, targetStart, tMs);
      return { value: l.value, velocity: l.velocity };
    },
    targetStart,
    minDurationMs,
    maxDurationMs,
    0.2,
    10,
  );
  const bothDuration = settleDuration(
    (tMs) => {
      const r = solveAnimeSpring(rightConfig, fromRight, fromRightV, targetEnd, tMs);
      return { value: r.value, velocity: r.velocity };
    },
    targetEnd,
    minDurationMs,
    maxDurationMs,
    0.2,
    10,
  );
  const spanDuration = Math.max(durationMs, bothDuration);

  const times: number[] = [];
  for (let t = 0; t < spanDuration; t += frameMs) times.push(t);
  times.push(spanDuration);

  const frames = times.map((timeMs, index) => {
    if (index === times.length - 1) {
      const size = Math.max(minSize, targetEnd - targetStart);
      return { timeMs: spanDuration, offset: 1, x: targetStart, size };
    }
    const l = solveAnimeSpring(leftConfig, fromLeft, fromLeftV, targetStart, timeMs).value;
    const r = solveAnimeSpring(rightConfig, fromRight, fromRightV, targetEnd, timeMs).value;
    const size = Math.max(minSize, r - l);
    const x = (l + r - size) / 2;
    return {
      timeMs,
      offset: spanDuration > 0 ? timeMs / spanDuration : 1,
      x,
      size,
    };
  });

  return { durationMs: spanDuration, frames };
}

export const LIQUID_STRAIN_SPRING: SpringConfig = { stiffness: 620, mass: 1, dampingRatio: 0.46 };

/** Viscoelastic strain response to an impact at a boundary (end-stop cushion):
 *  the droplet strikes a wall with `impactVelocityPxPerSec` (signed along travel);
 *  positive velocity compresses it along travel (`scaleX < 1`, `scaleY > 1`),
 *  then surface tension rebounds it through one gentle damped oscillation back
 *  to exact identity. Returns transform-only keyframe values for WAAPI. */
export function bakeImpactStrain(
  impactVelocityPxPerSec: number,
  options: { maxStrain?: number; referenceVelocity?: number; maxDurationMs?: number } = {},
): LiquidCurveSample[] {
  const maxStrain = options.maxStrain ?? 0.16;
  const referenceVelocity = options.referenceVelocity ?? 700;
  const normalizedImpact = Math.max(-1, Math.min(1, impactVelocityPxPerSec / referenceVelocity));
  const initialStrainVelocity = -normalizedImpact * maxStrain * 26;
  const curve = bakeSpringCurve(0, 0, initialStrainVelocity, {
    config: LIQUID_STRAIN_SPRING,
    minDurationMs: 160,
    maxDurationMs: options.maxDurationMs ?? 360,
    positionEpsilon: 0.0015,
    velocityEpsilon: 0.02,
  });
  return curve.map((s, index) => {
    if (index === curve.length - 1) return { timeMs: s.timeMs, offset: 1, value: 0, velocity: 0 };
    const strain = Math.max(-maxStrain, Math.min(maxStrain, s.value));
    return { timeMs: s.timeMs, offset: s.offset, value: strain, velocity: s.velocity };
  });
}

/** Apple UIScrollView rubber-band boundary resistance curve: overscroll beyond a
 *  boundary of physical dimension `dimensionPx` has slope `constant` (0.55) at the
 *  lip and yields diminishing additional displacement asymptoting at
 *  `dimensionPx` — infinite pull never escapes the container. */
export function rubberBandDistance(overshootPx: number, dimensionPx: number, constant = 0.55): number {
  const abs = Math.abs(overshootPx);
  if (abs === 0 || dimensionPx <= 0) return 0;
  const resisted = (constant * dimensionPx * abs) / (dimensionPx + constant * abs);
  return Math.sign(overshootPx) * resisted;
}

export interface LiquidDeformation {
  scaleX: number;
  scaleY: number;
  skewDeg: number;
}

/** Volume-conserving droplet deformation for a given instantaneous velocity:
 *  stretches along travel, thins across it (`scaleY = 1 / scaleX`), and leans
 *  slightly with inertia via `skewDeg`. Zero velocity = exact rest circle. */
export function liquidDeformationFromVelocity(
  velocityPxPerSec: number,
  options: { velocityFullStretch?: number; maxStretch?: number; maxSkewDeg?: number } = {},
): LiquidDeformation {
  const velocityFullStretch = options.velocityFullStretch ?? 1100;
  const maxStretch = options.maxStretch ?? 0.22;
  const maxSkewDeg = options.maxSkewDeg ?? 7;
  const ratio = Math.min(1, Math.abs(velocityPxPerSec) / velocityFullStretch);
  const stretch = ratio * maxStretch;
  const scaleX = 1 + stretch;
  const scaleY = 1 / scaleX;
  const skewDeg = Math.max(-maxSkewDeg, Math.min(maxSkewDeg, (velocityPxPerSec / velocityFullStretch) * maxSkewDeg));
  return { scaleX, scaleY, skewDeg };
}
