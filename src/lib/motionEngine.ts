import { animate, type JSAnimation } from "animejs/animation";
import type { Spring } from "animejs/easings";
import { type WAAPIAnimation, waapi } from "animejs/waapi";

import { isMotionAllowedNow, motionSpeedFactor, subscribeMotionGate } from "./motionGate.ts";
import type { MotionSpringSpec } from "./motionPresets.ts";
import { createMotionSpring } from "./springEase.ts";

export { createMotionSpring, sampleSpringLinear } from "./springEase.ts";

export interface MotionWaapiPlayOptions {
  duration?: number;
  easing?: string;
  onComplete?: () => void;
}

interface ActiveNumberFlight {
  anim: JSAnimation;
  snapToTarget: () => void;
}

const activeWaapiNative = new Set<Animation>();
const activeWaapiWrappers = new Set<WAAPIAnimation>();
const activeNumbers = new Set<ActiveNumberFlight>();
const activeTickers = new Set<{ syncSpeed: () => void; pause: () => void }>();
const activeLoops = new Set<JSAnimation>();
const activeTweens = new Set<JSAnimation>();

function trackNativeWaapi(nativeList: Animation[]): () => void {
  for (const anim of nativeList) activeWaapiNative.add(anim);
  return () => {
    for (const anim of nativeList) activeWaapiNative.delete(anim);
  };
}

// Global gate listener for package-owned flights only (never pauses or retunes a
// host's own anime.js instances). Speed changes update playback rate live on
// running flights; disabling motion snaps scalar flights to exact target,
// cancels WAAPI flights, and pauses continuous tickers.
subscribeMotionGate(() => {
  if (!isMotionAllowedNow()) {
    for (const flight of [...activeNumbers]) {
      flight.anim.revert(false);
      flight.snapToTarget();
    }
    activeNumbers.clear();
    activeWaapiNative.clear();
    for (const w of [...activeWaapiWrappers]) w.cancel();
    activeWaapiWrappers.clear();
    for (const t of activeTickers) t.pause();
    for (const anim of [...activeLoops]) anim.revert(false);
    activeLoops.clear();
    for (const anim of [...activeTweens]) anim.revert(false);
    activeTweens.clear();
    return;
  }
  const speed = motionSpeedFactor();
  for (const anim of activeLoops) anim.speed = speed;
  for (const anim of activeTweens) anim.speed = speed;
  for (const flight of activeNumbers) flight.anim.speed = speed;
  for (const w of activeWaapiWrappers) w.speed = speed;
  for (const anim of activeWaapiNative) anim.playbackRate = speed;
  for (const t of activeTickers) t.syncSpeed();
});

export interface MotionHandle {
  cancel: () => void;
}

export interface MotionTicker {
  start: () => void;
  stop: () => void;
  dispose: () => void;
}

const NOOP_HANDLE: MotionHandle = { cancel() {} };

/** Compositor WAAPI playback through anime.js `waapi.animate` for pre-baked spring
 *  keyframes (`useLiquidIndicator`, `useLiquidSwitchThumb`). Converts `Keyframe[]`
 *  into anime's property-keyed form; anime drives native WAAPI on the compositor
 *  and manages interruption cleanup (`commitStyles` + release on replacement).
 *  Tracked in the package motion registry so global `MotionProvider` disable cancels
 *  flights and `MotionProvider` `speed` retunes `playbackRate` live. */
export function playWaaPi(
  target: HTMLElement,
  keyframes: Keyframe[],
  options: MotionWaapiPlayOptions = {},
): MotionHandle {
  const first = keyframes[0];
  if (!isMotionAllowedNow() || typeof target.animate !== "function" || !first) {
    options.onComplete?.();
    return NOOP_HANDLE;
  }
  const params: Record<string, unknown> = {
    duration: options.duration ?? 243,
    ease: options.easing ?? "linear",
    playbackRate: motionSpeedFactor(),
  };
  for (const key of Object.keys(first)) {
    if (key === "offset" || key === "easing") continue;
    params[key] = keyframes.map((frame) => frame[key as keyof Keyframe]);
  }
  let wrapper: WAAPIAnimation | null = null;
  let untrackNative: () => void = () => {};
  let finished = false;
  const cleanup = () => {
    if (finished) return;
    finished = true;
    activeWaapiWrappers.delete(wrapper!);
    untrackNative();
  };
  const w = waapi.animate(target, {
    ...params,
    onComplete: () => {
      if (finished) return;
      cleanup();
      options.onComplete?.();
    },
  } as Parameters<typeof waapi.animate>[1]);
  wrapper = w;
  activeWaapiWrappers.add(w);
  untrackNative = trackNativeWaapi(w.animations);

  return {
    cancel: () => {
      if (finished) return;
      cleanup();
      w.cancel();
    },
  };
}

/** Scalar spring flight on an anime.js `JSAnimation` (anime `spring` solver).
 *  Motion-off or SSR snaps to exact `to` synchronously with zero timers/rAF.
 *  Tracked for live speed updates and global motion-off snap-to-target. */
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
      if (done) return;
      done = true;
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

/** Continuous per-frame ticker on the anime.js unified engine clock (`JSAnimation`
 *  playhead with `onUpdate`). Replaces hand-rolled `requestAnimationFrame` / `setInterval`
 *  animation loops: no timers of our own, `playbackRate` follows `MotionProvider` `speed`
 *  live, and `stop()` pauses the anime instance so idle periods cost zero frames.
 *  `dtMs` passed to `onTick` is engine elapsed time already scaled by playback rate. */
export function createEngineTicker(onTick: (dtMs: number) => void): MotionTicker {
  const nowMs = () => (typeof performance !== "undefined" ? performance.now() : Date.now());
  let lastWall = 0;
  let running = false;
  const proxy = { t: 0 };
  // anime.js drives every tick; dtMs uses real monotonic wall elapsed time (scaled by
  // anim.speed) rather than anime's per-frame clamped currentTime so starved frames on
  // slow devices / background returns never strand stream reveal or typewriter buffers.
  const anim: JSAnimation = animate(proxy, {
    t: 1,
    duration: 86_400_000,
    ease: "linear",
    autoplay: false,
    playbackRate: motionSpeedFactor(),
    onUpdate: () => {
      if (!running) return;
      const now = nowMs();
      const wallDt = lastWall > 0 ? Math.max(0, Math.min(1000, now - lastWall)) : 0;
      lastWall = now;
      const dt = wallDt * anim.speed;
      if (dt > 0) onTick(dt);
    },
  });

  const entry = {
    syncSpeed: () => {
      anim.speed = motionSpeedFactor();
    },
    pause: () => {
      running = false;
      anim.pause();
    },
  };
  activeTickers.add(entry);

  return {
    start: () => {
      if (running || !isMotionAllowedNow()) return;
      running = true;
      lastWall = nowMs();
      anim.speed = motionSpeedFactor();
      anim.play();
    },
    stop: () => {
      if (!running) return;
      entry.pause();
    },
    dispose: () => {
      activeTickers.delete(entry);
      running = false;
      anim.revert(false);
    },
  };
}

/** Track a continuous anime.js `loop: true` flight in the package motion registry
 *  so `MotionProvider` `speed` retunes it live and `enabled={false}` reverts its
 *  inline styles immediately. Returns an unregister function (call on cleanup). */
export function registerLoopFlight(anim: JSAnimation): () => void {
  activeLoops.add(anim);
  return () => {
    activeLoops.delete(anim);
  };
}

/** Track a finite anime.js `JSAnimation` in the package motion registry so
 *  `MotionProvider` `speed` retunes it live and `enabled={false}` reverts inline
 *  styles immediately (CSS resting state = exact target). Returns unregister. */
export function registerTweenFlight(anim: JSAnimation): () => void {
  activeTweens.add(anim);
  return () => {
    activeTweens.delete(anim);
  };
}
