/** Unified family spring voices (pure data — SSR / generator / test safe).
 *  Every voice is expressed in one physical vocabulary `{ stiffness k, mass m, dampingRatio ζ }`
 *  plus an optional settling window `stretchMs` retuned via anime.js `spring().stretch()`.
 *  Both CSS `linear(...)` curves and anime.js JS/WAAPI spring easings derive from these specs. */

export interface MotionSpringSpec {
  stiffness: number;
  mass: number;
  dampingRatio: number;
  /** Optional retuned settling duration in ms via anime.js spring().stretch (must exceed 200ms rest window). */
  stretchMs?: number;
  /** Optional physical playback window in ms — evaluates unstretched s.solve(t * durationMs/1000)
   *  at true physical time without rescaling stiffness (timer stops cleanly at durationMs). */
  durationMs?: number;
}

export const MOTION_SPRINGS = {
  /** Icon morph signature voice — exact MorphIcons snappy physical constants (k=420, c=30 at m=1 → ζ≈0.732)
   *  UNSTRETCHED so physical stiffness & timing stay true: ~150ms main morph, ~3.4% overshoot peak at ~225ms,
   *  clean settle. Driven by anime.js `spring` native solver. */
  snappy: { stiffness: 420, mass: 1, dampingRatio: 30 / (2 * Math.sqrt(420)), durationMs: 480 },
  /** Mechanical spring voice shared verbatim with CSS `--ease-spring` (k=420, ζ=0.82, stretch=420:
   *  ~1.1% gentle detent overshoot, ~0.22px on a 20px Switch travel — crisp, never rubbery). */
  press: { stiffness: 420, mass: 1, dampingRatio: 0.82, stretchMs: 420 },
  /** Anchored floating chrome settle (~0.4% overshoot). */
  settle: { stiffness: 360, mass: 1, dampingRatio: 0.88, stretchMs: 380 },
  /** Paper surface lift (~1.6% overshoot). */
  lift: { stiffness: 280, mass: 1, dampingRatio: 0.8, stretchMs: 380 },
  /** Optical chase / pointer sheen (critically damped ζ=1 — zero overshoot, liquid smooth). */
  light: { stiffness: 1080, mass: 1, dampingRatio: 1, stretchMs: 260 },
  /** Liquid surface flow (meniscus bridge glide). */
  liquid: { stiffness: 370, mass: 1, dampingRatio: 0.88, stretchMs: 460 },
  /** Streaming open-tail liquid float-up (gentle capillary settle, physical window 420ms). */
  streamFloat: { stiffness: 280, mass: 1, dampingRatio: 0.86, durationMs: 420 },
} as const satisfies Record<string, MotionSpringSpec>;

/** Canonical family easing token tuples — single source for CSS `cubic-bezier(...)` tokens
 *  and anime.js `cubicBezier(...)` easing functions. */
export const MOTION_EASE_TUPLES = {
  enter: [0.16, 1, 0.3, 1],
  exit: [0.4, 0, 1, 1],
  standard: [0, 0, 0.2, 1],
  /** φ-symmetric S-curve for <color> crossfades: control x1 = 1/φ², x2 = 1/φ (sum = 1 exact →
   *  passes through (0.5, 0.5), zero velocity kink at t=0, zero overshoot so colors never ring). */
  color: [0.381966, 0, 0.618034, 1],
} as const;

export type MotionEaseName = keyof typeof MOTION_EASE_TUPLES;
