/** Physical spring & inertia kernel (DESIGN.md §6 / §10).
 *
 * Springs solve the damped harmonic oscillator analytically (closed-form
 * displacement & velocity for the elapsed interval) instead of integrating
 * Euler steps — trajectories are therefore frame-rate independent: 30Hz,
 * 60Hz, 120Hz and dropped frames land on the exact same position and
 * velocity for the same physical time. Under / critical / over-damped
 * regimes are all exact, and converged springs snap to their target so
 * rAF drivers can stop scheduling frames on a settled surface.
 *
 * Pure math only: no DOM, no timers, no React — SSR and tests call `advance`
 * directly. Motion gating (`useMotionAllowed` / `reducedMotion`) belongs to
 * the calling hook, which snaps (`snap` / `immediate`) when motion is off. */

export interface SpringConfig {
  /** Spring constant k (force per unit displacement, for unit mass=1) */
  stiffness: number;
  /** Mass m */
  mass: number;
  /** Damping ratio ζ (0 = undamped, 1 = critically damped, <1 gentle overshoot) */
  dampingRatio: number;
}

/** Material spring voices — optical `light` is critically damped (zero overshoot);
 *  mechanical voices stay within ~1.6% gentle detent overshoot. */
export const SPRING_PRESETS: Record<"press" | "settle" | "lift" | "light" | "boundary", SpringConfig> = {
  /** Ink stamp: crisp press-in / mechanical detent release (~1.1% overshoot). */
  press: { stiffness: 540, mass: 1, dampingRatio: 0.8 },
  /** Anchored glass chrome: near-critical expansion from its anchor (~0.4% overshoot). */
  settle: { stiffness: 360, mass: 1, dampingRatio: 0.88 },
  /** Opaque paper lift: weighted settle without squash (~1.6% overshoot). */
  lift: { stiffness: 280, mass: 1, dampingRatio: 0.8 },
  /** Optical observer/view response: critically damped (ζ = 1, zero overshoot). */
  light: { stiffness: 1080, mass: 1, dampingRatio: 1 },
  /** Boundary rubber-band return (rubber-sheet resistance settles into the stop). */
  boundary: { stiffness: 420, mass: 1, dampingRatio: 0.8 },
};

export interface SpringStep {
  value: number;
  velocity: number;
  settled: boolean;
}

/** Exact displacement/velocity of a spring released at `value`/`velocity` and
 *  advancing `dtMs` milliseconds toward `target`. Non-positive dt is a no-op. */
export function solveSpring(
  value: number,
  velocity: number,
  target: number,
  dtMs: number,
  config: SpringConfig,
): { value: number; velocity: number } {
  if (dtMs <= 0) return { value, velocity };
  const t = dtMs / 1000;
  const { stiffness, mass, dampingRatio: zeta } = config;
  const omega0 = Math.sqrt(stiffness / mass);
  const alpha = zeta * omega0; // damping coefficient c/(2m)
  const u0 = value - target;

  if (Math.abs(zeta - 1) < 1e-6) {
    // Critically damped: u(t) = e^(-αt) (u0 + (v0 + αu0)t)
    const decay = Math.exp(-alpha * t);
    const b = velocity + alpha * u0;
    return {
      value: target + decay * (u0 + b * t),
      velocity: decay * (velocity - alpha * b * t),
    };
  }

  if (zeta < 1) {
    // Underdamped: harmonic decay with ωd = ω0√(1-ζ²)
    const omegaD = omega0 * Math.sqrt(1 - zeta * zeta);
    const decay = Math.exp(-alpha * t);
    const cos = Math.cos(omegaD * t);
    const sin = Math.sin(omegaD * t) / omegaD;
    return {
      value: target + decay * (u0 * cos + (velocity + alpha * u0) * sin),
      velocity: decay * (velocity * cos - ((alpha * velocity + omega0 * omega0 * u0) * Math.sin(omegaD * t)) / omegaD),
    };
  }

  // Overdamped: two distinct real decay rates r1, r2 (< 0)
  const root = omega0 * Math.sqrt(zeta * zeta - 1);
  const r1 = -alpha + root;
  const r2 = -alpha - root;
  const e1 = Math.exp(r1 * t);
  const e2 = Math.exp(r2 * t);
  // u(t) = c1 e^{r1 t} + c2 e^{r2 t}, u(0)=u0, u'(0)=v0
  const c2 = (velocity - r1 * u0) / (r2 - r1);
  const c1 = u0 - c2;
  return {
    value: target + c1 * e1 + c2 * e2,
    velocity: c1 * r1 * e1 + c2 * r2 * e2,
  };
}

export interface Spring {
  set(target: number): void;
  target(): number;
  value(): number;
  velocity(): number;
  snap(value: number): void;
  impulse(deltaVelocity: number): void;
  /** Advance by dtMs; returns settled=true once snapped to target (caller stops rAF). */
  advance(dtMs: number): SpringStep;
}

export function createSpring(initial: number, config: SpringConfig = SPRING_PRESETS.settle, precision = 0.05): Spring {
  let x = initial;
  let v = 0;
  let target = initial;
  const restSpeed = precision * 24; // px/s (or unit/s) — below visible motion per frame

  return {
    set(nextTarget: number) {
      target = nextTarget;
    },
    target: () => target,
    value: () => x,
    velocity: () => v,
    snap(nextValue: number) {
      x = nextValue;
      target = nextValue;
      v = 0;
    },
    impulse(deltaVelocity: number) {
      v += deltaVelocity;
    },
    advance(dtMs: number): SpringStep {
      if (dtMs <= 0) {
        return { value: x, velocity: v, settled: x === target && v === 0 };
      }
      const next = solveSpring(x, v, target, dtMs, config);
      if (Math.abs(next.value - target) <= precision && Math.abs(next.velocity) <= restSpeed) {
        x = target;
        v = 0;
        return { value: x, velocity: v, settled: true };
      }
      x = next.value;
      v = next.velocity;
      return { value: x, velocity: v, settled: false };
    },
  };
}

/** Optical light tracking spring (SPRING_PRESETS.light, critically damped ζ=1):
 *  1. Critically damped closed-form step toward `target` via `solveSpring`.
 *  2. Max-lag leash (`maxLag`, default 22px < 32px budget) enforced in `set` as well
 *     as `advance`: the optical locus never trails (or leads) the pointer by more
 *     than `maxLag`, even between rAF ticks during an arbitrarily fast sweep.
 *  3. Critical non-overshoot velocity governor: for critical damping ζ=1, motion
 *     toward target never crosses target while `|v| <= ω0 * |target - x|`. Keeping
 *     velocity consistent with actual displacement and bounded by that invariant
 *     guarantees ZERO overshoot for every dt and velocity history while gliding
 *     from the leashed offset to exact convergence in ~150–170ms after stop. */
export function createLightSpring(initial = 0, precision = 0.4, maxLag = 22): Spring {
  let x = initial;
  let v = 0;
  let target = initial;
  const config = SPRING_PRESETS.light;
  const omega0 = Math.sqrt(config.stiffness / config.mass);
  const restSpeed = precision * 24;

  const applyLeash = (value: number) => {
    if (value < target - maxLag) return target - maxLag;
    if (value > target + maxLag) return target + maxLag;
    return value;
  };

  return {
    set(nextTarget: number) {
      target = nextTarget;
      x = applyLeash(x);
    },
    target: () => target,
    value: () => x,
    velocity: () => v,
    snap(nextValue: number) {
      x = nextValue;
      target = nextValue;
      v = 0;
    },
    impulse(deltaVelocity: number) {
      v += deltaVelocity;
    },
    advance(dtMs: number): SpringStep {
      if (dtMs <= 0) {
        return { value: x, velocity: v, settled: x === target && v === 0 };
      }
      const prevX = x;
      const next = solveSpring(x, v, target, dtMs, config);
      let nx = applyLeash(next.value);
      let nv: number;

      // Never step across the target in one frame relative to this step's origin.
      if ((target - prevX > 0 && nx > target) || (target - prevX < 0 && nx < target)) {
        nx = target;
        nv = 0;
      } else {
        // Velocity consistent with actual position displacement, bounded by the
        // critically damped non-overshoot invariant ω0 * remainingDistance.
        const limit = omega0 * Math.abs(target - nx);
        nv = Math.min(Math.max((nx - prevX) / (dtMs / 1000), -limit), limit);
      }

      if (Math.abs(nx - target) <= precision && Math.abs(nv) <= restSpeed) {
        x = target;
        v = 0;
        return { value: x, velocity: v, settled: true };
      }
      x = nx;
      v = nv;
      return { value: x, velocity: v, settled: false };
    },
  };
}

export interface CoastStep {
  value: number;
  velocity: number;
  done: boolean;
}

/** Momentum release on a real desk: viscous drag + Coulomb sliding friction
 *  decelerate velocity to an exact stop within finite time/distance (no
 *  infinite exponential tail). `value` is the accumulated displacement from
 *  the release origin. */
export function stepCoast(
  value: number,
  velocity: number,
  dtMs: number,
  dragPerSec = 5.2,
  frictionPxPerSec2 = 900,
  minSpeed = 14,
): CoastStep {
  if (dtMs <= 0) return { value, velocity, done: false };
  const dt = dtMs / 1000;
  const speed = Math.abs(velocity);
  if (speed <= minSpeed) return { value, velocity: 0, done: true };
  const dir = Math.sign(velocity);
  const damped = speed * Math.exp(-dragPerSec * dt);
  const nextSpeed = Math.max(0, damped - frictionPxPerSec2 * dt);
  if (nextSpeed <= minSpeed) return { value: value + dir * speed * dt * 0.5, velocity: 0, done: true };
  const nextVelocity = dir * nextSpeed;
  const stepDistance = dir * ((speed + nextSpeed) / 2) * dt;
  return { value: value + stepDistance, velocity: nextVelocity, done: false };
}
