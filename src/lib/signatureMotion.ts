import { animate, type JSAnimation } from "animejs/animation";
import { spring } from "animejs/easings";
import { stagger } from "animejs/utils";
import { registerTweenFlight } from "./motionEngine.ts";
import { isMotionAllowedNow, motionSpeedFactor } from "./motionGate.ts";

function suppressTransitions(els: readonly (Element | null)[]): void {
  for (const el of els) {
    if (el instanceof HTMLElement || el instanceof SVGElement) el.style.transition = "none";
  }
}

function releaseElements(els: readonly (Element | null)[]): void {
  for (const el of els) {
    if (el instanceof HTMLElement || el instanceof SVGElement) {
      el.style.transform = "";
      el.style.transition = "";
    }
  }
}

function watchFlight(anim: JSAnimation): () => void {
  const unregister = registerTweenFlight(anim);
  return () => {
    unregister();
    anim.revert(false);
  };
}

/** Checkbox stamp imprint: check presses wide & low like a square ink pad; uncheck releases with an elastic pop. */
export function animateStampImprint(el: HTMLElement | null, checked = true): () => void {
  if (!el || !isMotionAllowedNow()) return () => {};
  suppressTransitions([el]);
  const rebound = spring({ mass: 1, stiffness: checked ? 560 : 600, damping: checked ? 23 : 25 }).stretch(360);
  const sx = checked ? 1.22 : 0.84;
  const sy = checked ? 0.8 : 1.14;
  let release: () => void = () => {};
  const anim: JSAnimation = animate(el, {
    scaleX: { from: sx, to: 1, ease: rebound },
    scaleY: { from: sy, to: 1, ease: rebound },
    playbackRate: motionSpeedFactor(),
    onComplete: () => {
      release();
      releaseElements([el]);
    },
  });
  release = watchFlight(anim);
  return () => {
    release();
    releaseElements([el]);
  };
}

/** Radio ink-drop bloom: gold dot swells with liquid spring overshoot while outer ring ripples once. */
export function animateInkDrop(dot: HTMLElement | null, ring: HTMLElement | null): () => void {
  if (!dot || !isMotionAllowedNow()) return () => {};
  const els = [dot, ring];
  suppressTransitions(els);
  const dropEase = spring({ mass: 1, stiffness: 540, damping: 21 }).stretch(400);
  const ringEase = spring({ mass: 1, stiffness: 480, damping: 20 }).stretch(380);
  let releaseDot: () => void = () => {};
  let releaseRing: () => void = () => {};
  const dotAnim: JSAnimation = animate(dot, {
    scaleX: { from: 0.25, to: 1, ease: dropEase },
    scaleY: { from: 0.25, to: 1, ease: dropEase },
    playbackRate: motionSpeedFactor(),
    onComplete: () => {
      releaseDot();
      releaseElements([dot]);
    },
  });
  releaseDot = watchFlight(dotAnim);
  let ringAnim: JSAnimation | null = null;
  if (ring) {
    ringAnim = animate(ring, {
      scaleX: { from: 1.18, to: 1, ease: ringEase },
      scaleY: { from: 1.18, to: 1, ease: ringEase },
      playbackRate: motionSpeedFactor(),
      onComplete: () => {
        releaseRing();
        releaseElements([ring]);
      },
    });
    releaseRing = watchFlight(ringAnim);
  }
  return () => {
    releaseDot();
    releaseRing();
    releaseElements(els);
  };
}

/** Chip stamp press (`ToggleGroup` / `Tabs pill`): pressed capsule squashes along x, stretches y, rebounds. */
export function animateChipStamp(el: HTMLElement | null): () => void {
  if (!el || !isMotionAllowedNow()) return () => {};
  suppressTransitions([el]);
  const chipSpring = spring({ mass: 1, stiffness: 580, damping: 24 }).stretch(360);
  let release: () => void = () => {};
  const anim: JSAnimation = animate(el, {
    scaleX: { from: 1.1, to: 1, ease: chipSpring },
    scaleY: { from: 0.88, to: 1, ease: chipSpring },
    playbackRate: motionSpeedFactor(),
    onComplete: () => {
      release();
      releaseElements([el]);
    },
  });
  release = watchFlight(anim);
  return () => {
    release();
    releaseElements([el]);
  };
}

/** Pigment pad pick (`ColorSwatches`): picked swatch lifts from 0.76 and settles into its gold ring. */
export function animateSwatchPick(el: HTMLElement | null): () => void {
  if (!el || !isMotionAllowedNow()) return () => {};
  suppressTransitions([el]);
  const pickSpring = spring({ mass: 1, stiffness: 520, damping: 20 }).stretch(380);
  let release: () => void = () => {};
  const anim: JSAnimation = animate(el, {
    scaleX: { from: 0.76, to: 1, ease: pickSpring },
    scaleY: { from: 0.76, to: 1, ease: pickSpring },
    playbackRate: motionSpeedFactor(),
    onComplete: () => {
      release();
      releaseElements([el]);
    },
  });
  release = watchFlight(anim);
  return () => {
    release();
    releaseElements([el]);
  };
}

/** Rating star wave (`Rate`): lit stars pop in a golden staggered wave on anime spring. */
export function animateStarWave(stars: HTMLElement[]): () => void {
  if (stars.length === 0 || !isMotionAllowedNow()) return () => {};
  suppressTransitions(stars);
  const waveSpring = spring({ mass: 1, stiffness: 560, damping: 20 }).stretch(400);
  let release: () => void = () => {};
  const anim: JSAnimation = animate(stars, {
    scaleX: [0.68, 1],
    scaleY: [0.68, 1],
    delay: stagger(30),
    ease: waveSpring,
    playbackRate: motionSpeedFactor(),
    onComplete: () => {
      release();
      releaseElements(stars);
    },
  });
  release = watchFlight(anim);
  return () => {
    release();
    releaseElements(stars);
  };
}
