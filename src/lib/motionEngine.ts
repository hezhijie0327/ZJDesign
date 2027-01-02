import { createAnimatable } from "animejs/animatable";
import { animate, type JSAnimation } from "animejs/animation";
import type { Spring } from "animejs/easings";
import { type WAAPIAnimation, waapi } from "animejs/waapi";

import { isMotionAllowedNow, motionSpeedFactor, subscribeMotionGate } from "./motionGate.ts";
import type { MotionSpringSpec } from "./motionPresets.ts";
import { createMotionSpring } from "./springEase.ts";

export { createMotionSpring, sampleSpringLinear } from "./springEase.ts";

// Narrow structural WAAPI params (`animejs/types` is internal-only in package exports).
export type MotionWaapiParams = Record<string, unknown> & {
  ease?: unknown;
  duration?: number;
  onComplete?: (self: WAAPIAnimation) => void;
};

interface ActiveNumberFlight {
  anim: JSAnimation;
  snapToTarget: () => void;
}

const activeWaapi = new Set<Animation>();
const activeNumbers = new Set<ActiveNumberFlight>();

// Global gate listener for package-owned flights only (never pauses a host's
// unrelated anime.js engine timers). Disabling motion snaps scalar flights to
// exact target and cancels WAAPI flights (hooks hold final layout geometry inline).
subscribeMotionGate(() => {
  if (isMotionAllowedNow()) return;
  for (const flight of [...activeNumbers]) {
    flight.anim.revert(false);
    flight.snapToTarget();
  }
  activeNumbers.clear();
  for (const anim of activeWaapi) anim.cancel();
  activeWaapi.clear();
});

export interface MotionHandle {
  cancel: () => void;
}

const NOOP_HANDLE: MotionHandle = { cancel() {} };

/** Unified WAAPI playback entry for keyframe drivers (liquid indicators, switch
 *  droplet deformation, overlays). Routes through `target.animate` and tracks
 *  in-flight animations so a global motion-off gate cancels all of them at once. */
export function playWaaPi(target: HTMLElement, keyframes: Keyframe[], options: KeyframeAnimationOptions): Animation {
  if (!isMotionAllowedNow() || typeof target.animate !== "function") {
    return {
      cancel() {},
      finish() {},
      pause() {},
      play() {},
    } as unknown as Animation;
  }
  const anim = target.animate(keyframes, options);
  anim.playbackRate = motionSpeedFactor();
  activeWaapi.add(anim);
  const cleanup = () => activeWaapi.delete(anim);
  if (typeof anim.addEventListener === "function") {
    anim.addEventListener("finish", cleanup, { once: true });
    anim.addEventListener("cancel", cleanup, { once: true });
  }
  return anim;
}

/** Drive a scalar from -> to on an anime.js spring easing and report values via callback.
 *  Pure DOM-free callbacks (never touches React state directly -> no act warnings).
 *  Motion-off or SSR snaps to exact `to` synchronously with zero timers/rAF. */
export function animateNumber(opts: {
  from: number;
  to: number;
  spec: MotionSpringSpec;
  onUpdate: (value: number) => void;
  onComplete?: () => void;
}): MotionHandle {
  const { from, to, spec, onUpdate, onComplete } = opts;
  if (!isMotionAllowedNow()) {
    onUpdate(to);
    onComplete?.();
    return NOOP_HANDLE;
  }
  const proxy = { v: from };
  const springInstance = createMotionSpring(spec.durationMs !== undefined ? { ...spec, stretchMs: undefined } : spec);
  const ease: Spring | ((t: number) => number) =
    spec.durationMs !== undefined
      ? (t: number) => (t === 0 ? 0 : t === 1 ? 1 : springInstance.solve((t * spec.durationMs!) / 1000))
      : springInstance;
  let done = false;
  const flight: ActiveNumberFlight = {
    anim: null as unknown as JSAnimation,
    snapToTarget: () => {
      onUpdate(to);
      onComplete?.();
    },
  };
  const anim: JSAnimation = animate(proxy, {
    playbackRate: motionSpeedFactor(),
    v: to,
    ...(spec.durationMs !== undefined ? { duration: spec.durationMs } : {}),
    ease,
    onUpdate: () => {
      if (!done) onUpdate(proxy.v);
    },
    onComplete: () => {
      if (done) return;
      done = true;
      activeNumbers.delete(flight);
      onUpdate(to);
      onComplete?.();
    },
  });
  flight.anim = anim;
  activeNumbers.add(flight);
  return {
    cancel: () => {
      if (done) return;
      done = true;
      activeNumbers.delete(flight);
      anim.revert(false);
    },
  };
}

/** Compositor WAAPI flight through anime.js `waapi.animate` with an anime.js spring ease.
 *  Falls back to synchronous `snap()` when motion is off or DOM `animate` is unavailable (jsdom). */
export function animateWaapi(
  target: HTMLElement | SVGElement,
  params: MotionWaapiParams,
  opts: { spec?: MotionSpringSpec; snap?: () => void; onComplete?: () => void } = {},
): MotionHandle {
  const { spec, snap, onComplete } = opts;
  if (!isMotionAllowedNow() || typeof target.animate !== "function") {
    snap?.();
    onComplete?.();
    return NOOP_HANDLE;
  }
  const ease = spec ? createMotionSpring(spec) : ((params.ease as string | undefined) ?? "linear");
  const anim: WAAPIAnimation = waapi.animate(target, {
    ...params,
    ease,
    onComplete: () => onComplete?.(),
  });
  let cancelled = false;
  return {
    cancel: () => {
      if (cancelled) return;
      cancelled = true;
      anim.cancel();
    },
  };
}

export interface ValueAnimatable {
  set: (to: number) => void;
  revert: () => void;
  get: () => number;
}

/** Continuous single-value setter backed by anime.js `createAnimatable` (spring voice).
 *  Ideal for pointer-chased or rapidly re-targeted values with velocity carry-over. */
export function createNumberAnimatable(
  initial: number,
  spec: MotionSpringSpec,
  onValue: (v: number) => void,
): ValueAnimatable {
  if (!isMotionAllowedNow()) {
    let cur = initial;
    return {
      set(to: number) {
        cur = to;
        onValue(to);
      },
      revert() {},
      get: () => cur,
    };
  }
  const proxy = { v: initial };
  const dur = createMotionSpring(spec).settlingDuration;
  const ease = createMotionSpring(spec);
  const anim = createAnimatable(proxy, {
    v: { unit: "", duration: dur, ease },
    autoplay: true,
    onUpdate: () => onValue(proxy.v),
  } as Parameters<typeof createAnimatable>[1]) as ReturnType<typeof createAnimatable> & { v: (to: number) => unknown };
  return {
    set(to: number) {
      anim.v(to);
    },
    revert() {
      anim.revert();
    },
    get: () => proxy.v,
  };
}
