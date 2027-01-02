import { animate, type JSAnimation } from "animejs/animation";
import { registerLoopFlight } from "./motionEngine.ts";
import { isMotionAllowedNow, motionSpeedFactor } from "./motionGate.ts";
import { MOTION_SPRINGS } from "./motionPresets.ts";
import { createMotionSpring } from "./springEase.ts";

function stopAnime(anim: JSAnimation, unregister?: () => void): void {
  unregister?.();
  anim.revert(false);
}

/** One-shot liquid float-up for a newly mounted open-tail block or newly committed
 *  sentence preview. Runs on an anime.js spring curve (`MOTION_SPRINGS.streamFloat`)
 *  with global speed factor; reduced motion / MotionProvider off renders statically. */
export function playStreamFloat(el: Element | null): () => void {
  if (!el || !isMotionAllowedNow()) return () => {};
  const spec = MOTION_SPRINGS.streamFloat;
  const s = createMotionSpring({ stiffness: spec.stiffness, mass: spec.mass, dampingRatio: spec.dampingRatio });
  const dur = spec.durationMs ?? 420;
  const anim: JSAnimation = animate(el, {
    opacity: [0, 1],
    translateY: [5, 0],
    duration: dur,
    ease: (t: number) => (t === 0 ? 0 : t === 1 ? 1 : s.solve((t * dur) / 1000)),
    playbackRate: motionSpeedFactor(),
  });
  return () => stopAnime(anim);
}

/** Streaming liquid meniscus caret breathing loop on an anime.js timeline loop.
 *  `self` animates transform scaleY + opacity on a real caret element;
 *  `vars` animates `--stream-caret-scale` and `--stream-caret-alpha` custom
 *  properties (inherited by `::after` tail carets). Cleanup reverts inline styles
 *  so idle exit CSS transitions run cleanly from the resting state. */
export function startStreamCaretLoop(el: HTMLElement | null, mode: "self" | "vars"): () => void {
  if (!el || !isMotionAllowedNow()) return () => {};
  const props: Record<string, number[]> =
    mode === "self"
      ? { scaleY: [1, 0.85], opacity: [1, 0.75] }
      : { "--stream-caret-scale": [1, 0.85], "--stream-caret-alpha": [1, 0.75] };
  const anim: JSAnimation = animate(el, {
    ...(props as Parameters<typeof animate>[1]),
    duration: 800,
    loop: true,
    alternate: true,
    ease: "inOutSine",
    playbackRate: motionSpeedFactor(),
  });
  const unregister = registerLoopFlight(anim);
  return () => stopAnime(anim, unregister);
}

/** Active status / thinking label sheen loop on anime.js (replaces CSS keyframe loop). */
export function startTextSheenLoop(el: HTMLElement | null): () => void {
  if (!el || !isMotionAllowedNow()) return () => {};
  const anim: JSAnimation = animate(el, {
    backgroundPosition: ["120% 0%", "-120% 0%"],
    duration: 2200,
    loop: true,
    ease: "linear",
    playbackRate: motionSpeedFactor(),
  });
  const unregister = registerLoopFlight(anim);
  return () => stopAnime(anim, unregister);
}
