import { animate, type JSAnimation } from "animejs/animation";
import type { Spring } from "animejs/easings";
import { type RefObject, useEffect, useLayoutEffect, useRef } from "react";
import { registerTweenFlight } from "../lib/motionEngine.ts";
import { isMotionAllowedNow, motionSpeedFactor } from "../lib/motionGate.ts";
import { createMotionSpring } from "../lib/springEase.ts";
import { useMotionAllowed } from "./motion.ts";

interface StampBox {
  x: number;
  y: number;
  w: number;
  h: number;
  isWrapped: boolean;
  radius: string;
}

interface UseLiquidStampThumbOptions {
  containerRef: RefObject<HTMLElement | null>;
  thumbRef: RefObject<HTMLElement | null>;
  targetSelector: string;
  valueKey: string | number | null;
  enabled?: boolean;
  /** Measure multi-row wrap fallback (default true; false for strictly nowrap tracks) */
  checkWrap?: boolean;
  /** Reel the selected option horizontally inside a narrow overflow track */
  reelIntoView?: boolean;
  deps?: readonly unknown[];
}

/** Physical window (ms) shared by travel and droplet wobble — long enough to
 *  read the flow (~26% at 50ms, ~64% at 100ms, ~2.4% capillary swell at ~260ms),
 *  never a 50ms front-loaded snap. */
const PHYS_DUR_MS = 520;
const GLIDE_SPRING = createMotionSpring({ stiffness: 340, mass: 1, dampingRatio: 0.76 });
const WIDTH_SPRING = createMotionSpring({ stiffness: 340, mass: 1, dampingRatio: 0.86 });
const DROPLET_SPRING = createMotionSpring({ stiffness: 380, mass: 1, dampingRatio: 0.36 });
const SKEW_SPRING = createMotionSpring({ stiffness: 340, mass: 1, dampingRatio: 0.65 });

const windowed = (s: Spring) => (t: number) => (t === 0 ? 0 : t === 1 ? 1 : s.solve((t * PHYS_DUR_MS) / 1000));
const GLIDE_EASE = windowed(GLIDE_SPRING);
const WIDTH_EASE = windowed(WIDTH_SPRING);
const DROPLET_EASE = windowed(DROPLET_SPRING);
const SKEW_EASE = windowed(SKEW_SPRING);

/** Internal non-barrel liquid stamp thumb driver shared by `Segmented` and
 *  `Tabs` `touch`. ONE shared amber ink-stamp capsule flows to the selected
 *  segment on an anime.js unstretched spring while droplet stretch + directional
 *  lean wobble relax on elastic springs with strict volume conservation
 *  (`scaleY = 1 / scaleX`). Imperative DOM writes (zero React commits on measure
 *  or resize, zero ResizeObserver instances created). SSR, zero-rect jsdom,
 *  wrapped rows (when `checkWrap`) or disabled state fall back to native face. */
export function useLiquidStampThumb({
  containerRef,
  thumbRef,
  targetSelector,
  valueKey,
  enabled = true,
  checkWrap = true,
  reelIntoView = false,
  deps = [],
}: UseLiquidStampThumbOptions): void {
  const motionAllowed = useMotionAllowed();
  const lastValueRef = useRef<string | number | null>(valueKey);
  const targetBoxRef = useRef<StampBox | null>(null);
  const drawnRef = useRef<{ x: number; w: number; sx: number } | null>(null);
  const flightCancelRef = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    const group = containerRef.current;
    const thumb = thumbRef.current;
    if (!group || !thumb) return;

    const cancelFlight = () => {
      flightCancelRef.current?.();
      flightCancelRef.current = null;
    };

    const readBox = (): StampBox | null => {
      const target = group.querySelector<HTMLElement>(targetSelector);
      if (!target) return null;
      const gr = group.getBoundingClientRect();
      const tr = target.getBoundingClientRect();
      if (gr.height <= 0 || tr.width <= 0 || tr.height <= 0) return null;
      const cs = window.getComputedStyle(group);
      const padY = (Number.parseFloat(cs.paddingTop) || 0) + (Number.parseFloat(cs.paddingBottom) || 0);
      const borderY = (Number.parseFloat(cs.borderTopWidth) || 0) + (Number.parseFloat(cs.borderBottomWidth) || 0);
      return {
        x: tr.left - gr.left - group.clientLeft + group.scrollLeft,
        y: tr.top - gr.top - group.clientTop + group.scrollTop,
        w: tr.width,
        h: tr.height,
        isWrapped: checkWrap ? gr.height - borderY > tr.height + padY + 1 : false,
        radius: window.getComputedStyle(target).borderRadius || "9999px",
      };
    };

    const reel = (box: StampBox) => {
      const viewL = group.scrollLeft;
      const viewW = group.clientWidth;
      if (viewW <= 0) return;
      let nextL = viewL;
      if (box.x < viewL + 4) nextL = Math.max(0, box.x - 4);
      else if (box.x + box.w > viewL + viewW - 4) nextL = box.x + box.w - viewW + 4;
      if (nextL !== viewL) group.scrollLeft = nextL;
    };

    const writeStatic = (box: StampBox) => {
      thumb.style.left = `${box.x}px`;
      thumb.style.top = `${box.y}px`;
      thumb.style.width = `${box.w}px`;
      thumb.style.height = `${box.h}px`;
      thumb.style.borderRadius = box.radius;
      thumb.style.transform = "none";
      thumb.style.opacity = "1";
      drawnRef.current = { x: box.x, w: box.w, sx: 1 };
    };

    const deactivate = () => {
      cancelFlight();
      group.removeAttribute("data-stamp-thumb");
      thumb.style.opacity = "0";
    };

    const sameTarget = (a: StampBox, b: StampBox) =>
      Math.abs(a.x - b.x) < 0.5 &&
      Math.abs(a.y - b.y) < 0.5 &&
      Math.abs(a.w - b.w) < 0.5 &&
      Math.abs(a.h - b.h) < 0.5 &&
      a.isWrapped === b.isWrapped;

    const sync = (allowFly: boolean) => {
      const box = readBox();
      if (!enabled || !box || box.isWrapped) {
        targetBoxRef.current = box;
        lastValueRef.current = valueKey;
        deactivate();
        return;
      }

      const prevTarget = targetBoxRef.current;
      const prevDrawn = drawnRef.current;
      const valueChanged = lastValueRef.current !== valueKey;

      if (!allowFly && prevTarget && sameTarget(prevTarget, box) && group.getAttribute("data-stamp-thumb") === "true") {
        return; // unchanged geometry on resize: never cancel/snap an active flight
      }

      if (reelIntoView) reel(box);

      group.setAttribute("data-stamp-thumb", "true");
      targetBoxRef.current = box;
      lastValueRef.current = valueKey;

      if (!allowFly || !prevTarget || !valueChanged || !motionAllowed || !isMotionAllowedNow()) {
        cancelFlight();
        writeStatic(box);
        return;
      }

      cancelFlight();
      const fromX = prevDrawn ? prevDrawn.x : prevTarget.x;
      const fromW = prevDrawn ? prevDrawn.w : prevTarget.w;
      const prevSx = prevDrawn ? prevDrawn.sx : 1;
      const dx = box.x - fromX;
      const dist = Math.abs(dx);
      if (dist < 0.4 && Math.abs(fromW - box.w) < 0.4) {
        writeStatic(box);
        return;
      }

      const stretch = Math.max(prevSx, 1 + Math.min(0.18, dist / 620));
      const lean = Math.sign(dx || 1) * Math.min(6, Math.max(dist, Math.abs(box.w - fromW)) / 28);
      const proxy = { x: fromX, w: fromW, sx: stretch, skew: lean };

      const writeFrame = () => {
        const sy = 1 / proxy.sx;
        thumb.style.left = `${box.x}px`;
        thumb.style.top = `${box.y}px`;
        thumb.style.width = `${proxy.w.toFixed(3)}px`;
        thumb.style.height = `${box.h}px`;
        thumb.style.borderRadius = box.radius;
        thumb.style.transform = `translate3d(${(proxy.x - box.x).toFixed(3)}px, 0px, 0px) scale(${proxy.sx.toFixed(4)}, ${sy.toFixed(4)}) skewX(${proxy.skew.toFixed(3)}deg)`;
        drawnRef.current = { x: proxy.x, w: proxy.w, sx: proxy.sx };
      };
      thumb.style.opacity = "1";
      writeFrame();

      let done = false;
      let landTimer: ReturnType<typeof setTimeout> | undefined;
      const clearLandTimer = () => {
        if (landTimer !== undefined) {
          clearTimeout(landTimer);
          landTimer = undefined;
        }
      };
      const finish = () => {
        if (done) return;
        done = true;
        clearLandTimer();
        anim.cancel();
        untrack();
        if (flightCancelRef.current === cancelThis) flightCancelRef.current = null;
        writeStatic(box);
      };
      const anim: JSAnimation = animate(proxy, {
        x: { to: box.x, ease: GLIDE_EASE },
        w: { to: box.w, ease: WIDTH_EASE },
        sx: { to: 1, ease: DROPLET_EASE },
        skew: { to: 0, ease: SKEW_EASE },
        duration: PHYS_DUR_MS,
        playbackRate: motionSpeedFactor(),
        onUpdate: writeFrame,
        onComplete: finish,
      });
      const untrack = registerTweenFlight(anim);
      const cancelThis = () => {
        if (done) return;
        done = true;
        clearLandTimer();
        untrack();
        anim.revert(false);
      };
      flightCancelRef.current = cancelThis;
      // One-shot wall-clock landing guarantee (never an interval): a starved rAF /
      // occluded tab still lands exact target and clears inline transform on time.
      landTimer = setTimeout(finish, PHYS_DUR_MS / Math.max(motionSpeedFactor(), 0.05) + 120);
    };

    sync(true);

    const onWindowResize = () => sync(false);
    window.addEventListener("resize", onWindowResize, { passive: true });

    return () => {
      window.removeEventListener("resize", onWindowResize);
      cancelFlight();
      group.removeAttribute("data-stamp-thumb");
    };
  }, [containerRef, thumbRef, targetSelector, valueKey, enabled, checkWrap, reelIntoView, motionAllowed, ...deps]);

  useEffect(
    () => () => {
      flightCancelRef.current?.();
      flightCancelRef.current = null;
    },
    [],
  );
}
