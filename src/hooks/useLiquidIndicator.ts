import { type RefObject, useEffect, useLayoutEffect, useRef } from "react";

import { LIQUID_PRESETS, type LiquidSpan, sampleLiquidSpanFrames } from "../lib/liquid.ts";
import { type MotionHandle, playWaaPi } from "../lib/motionEngine.ts";
import type { SpringConfig } from "../lib/spring.ts";
import { solveAnimeSpring } from "../lib/springEase.ts";
import { DUR, EASE_OUT } from "../motion.ts";
import { useMotionAllowed } from "./motion.ts";

export interface LiquidIndicatorOptions {
  /** Positioned (`relative`) tablist / strip container that hosts the indicator span. */
  containerRef: RefObject<HTMLElement | null>;
  /** Current target item element, or null when no item is selected. */
  getTarget: () => HTMLElement | null;
  /** Explicit re-measure triggers (selection value, item count, size, variant). */
  deps: readonly unknown[];
  enabled?: boolean;
  /** Motion axis: `"x"` horizontal bar/underline (default) or `"y"` vertical rail
   *  marker (bar flows along Y with fixed X at `insetX` and thickness `height`). */
  axis?: "x" | "y";
  /** For `axis="x"`: horizontal inset inside target rect (`underline`) or offset (`cover`).
   *  For `axis="y"`: fixed X offset of the rail bar inside container (default 16). */
  insetX?: number;
  /** Bar thickness in px for horizontal bars / vertical markers (default 2px). */
  height?: number;
  /** `axis="x"` underline: vertical offset below target bottom; `axis="y"`: top/bottom inset inside target. */
  offsetY?: number;
  /** For `axis="x"`: cover target's full box instead of underline below it. */
  placement?: "underline" | "cover";
  /** Max cross-axis travel before falling back to a local fade instead of flying
   *  diagonally across wrapped rows (default 12px). */
  maxCrossAxisJump?: number;
}

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface ActiveFlight {
  t0: number;
  /** Span bounds along the motion axis (start edge uses start config below). */
  from: LiquidSpan;
  to: { start: number; end: number };
  /** Spring config of `from.start` edge (matches edge semantics in span bake). */
  leadEdgeConfig: SpringConfig;
  /** Spring config of `from.end` edge. */
  trailEdgeConfig: SpringConfig;
  /** Position along the cross axis (y for horizontal bars, x for vertical bars). */
  crossFrom: number;
  crossVy: number;
  crossTo: number;
  anim: MotionHandle;
}

const CROSS_CONFIG = LIQUID_PRESETS.settle.lead;

/** Shared liquid indicator geometry (DESIGN.md §6/§10): ONE indicator bar/pill
 *  flows from its previous rect to the selected item via a two-endpoint liquid
 *  span baked into transform-only WAAPI keyframes (on `axis` or `y`). Interruptions
 *  read exact position + velocity from closed-form springs at `performance.now()`,
 *  never from a lagging React render. Cross-axis jumps fade locally instead of
 *  flying diagonally; jsdom / unmeasured boxes / motion-off snap cleanly. */
export function useLiquidIndicator({
  containerRef,
  getTarget,
  deps,
  enabled = true,
  axis = "x",
  insetX = 16,
  height = 2,
  offsetY = 0,
  placement = "underline",
  maxCrossAxisJump = 12,
}: LiquidIndicatorOptions): RefObject<HTMLSpanElement | null> {
  const indicatorRef = useRef<HTMLSpanElement | null>(null);
  const motionAllowed = useMotionAllowed();
  const flightRef = useRef<ActiveFlight | null>(null);
  const flightTokenRef = useRef<object | null>(null);
  const lastBoxRef = useRef<Box | null>(null);
  const lastContainerRef = useRef<HTMLElement | null>(null);
  const hasMeasuredRef = useRef(false);
  const getTargetRef = useRef(getTarget);
  getTargetRef.current = getTarget;
  const latestRef = useRef<{
    sync: (allowAnimate: boolean) => void;
    readEffectiveBox: () => Box | null;
  } | null>(null);
  const roRef = useRef<ResizeObserver | null>(null);
  const roContainerRef = useRef<HTMLElement | null>(null);
  const roTargetRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    return () => {
      flightRef.current?.anim.cancel();
      flightRef.current = null;
      roRef.current?.disconnect();
      roRef.current = null;
      roContainerRef.current = null;
      roTargetRef.current = null;
    };
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: caller passes explicit selection/geometry deps
  useLayoutEffect(() => {
    const container = containerRef.current;
    const indicator = indicatorRef.current;
    if (!container || !indicator) return;

    // Container identity swap (e.g. variant rail <-> collapse popover wrapper):
    // never fly from stale coordinates captured in the previous container.
    if (lastContainerRef.current !== container) {
      lastContainerRef.current = container;
      hasMeasuredRef.current = false;
      lastBoxRef.current = null;
      flightRef.current?.anim.cancel();
      flightRef.current = null;
    }

    const applyBox = (box: Box) => {
      indicator.style.left = `${box.x}px`;
      indicator.style.top = `${box.y}px`;
      indicator.style.width = `${box.width}px`;
      indicator.style.height = `${box.height}px`;
      indicator.style.transformOrigin = "0px 0px";
    };

    const readBox = (): Box | null => {
      const target = getTargetRef.current();
      if (!target) return null;
      const targetRect = target.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      if (targetRect.width <= 0 || targetRect.height <= 0) return null;
      // Absolute children live in the container's unscrolled padding-box space:
      // subtract client border offset and add back current scroll offsets so a
      // scrolled strip never double-scrolls its indicator away from its target.
      const originX = containerRect.left + container.clientLeft - container.scrollLeft;
      const originY = containerRect.top + container.clientTop - container.scrollTop;
      if (axis === "y") {
        return {
          x: insetX,
          y: targetRect.top - originY + offsetY,
          width: height,
          height: Math.max(0, targetRect.height - offsetY * 2),
        };
      }
      const x = targetRect.left - originX + (placement === "cover" ? 0 : insetX);
      const width = Math.max(0, targetRect.width - (placement === "cover" ? 0 : insetX * 2));
      const y = placement === "cover" ? targetRect.top - originY : targetRect.bottom - originY + offsetY;
      const h = placement === "cover" ? targetRect.height : height;
      return { x, y, width, height: h };
    };

    const snapTo = (box: Box | null) => {
      flightRef.current?.anim.cancel();
      flightRef.current = null;
      if (!box || box.width <= 0 || box.height <= 0) {
        indicator.style.opacity = "0";
        lastBoxRef.current = null;
        return;
      }
      applyBox(box);
      indicator.style.transform = "none";
      indicator.style.opacity = "1";
      lastBoxRef.current = box;
    };

    const sync = (allowAnimate: boolean) => {
      const next = enabled ? readBox() : null;
      const prevBox = lastBoxRef.current;
      const animate = allowAnimate && hasMeasuredRef.current && motionAllowed && typeof HTMLElement !== "undefined";
      hasMeasuredRef.current = true;
      if (!animate) {
        snapTo(next);
        return;
      }
      if (!next || (axis === "y" ? next.height <= 0 : next.width <= 0)) {
        snapTo(next);
        return;
      }

      const now = performance.now();
      const prevFlight = flightRef.current;
      let fromSpan: LiquidSpan;
      let crossFrom = axis === "y" ? (prevBox ? prevBox.x : next.x) : prevBox ? prevBox.y : next.y;
      let crossVy = 0;

      if (prevFlight) {
        const elapsed = Math.max(0, now - prevFlight.t0);
        const l = solveAnimeSpring(
          prevFlight.leadEdgeConfig,
          prevFlight.from.start,
          prevFlight.from.startVelocity ?? 0,
          prevFlight.to.start,
          elapsed,
        );
        const r = solveAnimeSpring(
          prevFlight.trailEdgeConfig,
          prevFlight.from.end,
          prevFlight.from.endVelocity ?? 0,
          prevFlight.to.end,
          elapsed,
        );
        const crossState = solveAnimeSpring(
          CROSS_CONFIG,
          prevFlight.crossFrom,
          prevFlight.crossVy,
          prevFlight.crossTo,
          elapsed,
        );
        fromSpan = { start: l.value, end: r.value, startVelocity: l.velocity, endVelocity: r.velocity };
        crossFrom = crossState.value;
        crossVy = crossState.velocity;
        prevFlight.anim.cancel();
        flightRef.current = null;
      } else if (prevBox) {
        fromSpan =
          axis === "y"
            ? { start: prevBox.y, end: prevBox.y + prevBox.height }
            : { start: prevBox.x, end: prevBox.x + prevBox.width };
        crossFrom = axis === "y" ? prevBox.x : prevBox.y;
      } else {
        snapTo(next);
        return;
      }

      const targetCross = axis === "y" ? next.x : next.y;
      applyBox(next);
      indicator.style.transform = "none";
      indicator.style.opacity = "1";
      lastBoxRef.current = next;

      if (Math.abs(targetCross - crossFrom) > maxCrossAxisJump) {
        playWaaPi(indicator, [{ opacity: 0.2 }, { opacity: 1 }], { duration: DUR.fast, easing: EASE_OUT });
        return;
      }

      const preset = LIQUID_PRESETS.flow;
      const targetStart = axis === "y" ? next.y : next.x;
      const targetEnd = axis === "y" ? next.y + next.height : next.x + next.width;
      const movingForward = (targetStart + targetEnd) / 2 >= (fromSpan.start + fromSpan.end) / 2;
      const leadEdgeConfig = movingForward ? preset.lead : preset.trail;
      const trailEdgeConfig = movingForward ? preset.trail : preset.lead;
      const { durationMs, frames } = sampleLiquidSpanFrames(
        fromSpan,
        { start: targetStart, end: targetEnd },
        { preset },
      );

      const keyframes = frames.map((frame) => {
        if (frame.offset === 1) {
          return {
            offset: 1,
            transform: axis === "y" ? "translate3d(0px, 0px, 0px) scaleY(1)" : "translate3d(0px, 0px, 0px) scaleX(1)",
          };
        }
        const crossNow = solveAnimeSpring(CROSS_CONFIG, crossFrom, crossVy, targetCross, frame.timeMs).value;
        if (axis === "y") {
          const dy = frame.x - next.y;
          const dx = crossNow - next.x;
          const sy = next.height > 0 ? frame.size / next.height : 1;
          return { offset: frame.offset, transform: `translate3d(${dx}px, ${dy}px, 0px) scaleY(${sy})` };
        }
        const dx = frame.x - next.x;
        const sx = next.width > 0 ? frame.size / next.width : 1;
        const dy = crossNow - next.y;
        return { offset: frame.offset, transform: `translate3d(${dx}px, ${dy}px, 0px) scaleX(${sx})` };
      });

      const token = {};
      flightTokenRef.current = token;
      const anim = playWaaPi(indicator, keyframes, {
        duration: durationMs,
        easing: "linear",
        onComplete: () => {
          if (flightTokenRef.current === token) {
            flightTokenRef.current = null;
            flightRef.current = null;
            indicator.style.transform = "none";
          }
        },
      });
      flightRef.current = {
        t0: now,
        from: fromSpan,
        to: { start: targetStart, end: targetEnd },
        leadEdgeConfig,
        trailEdgeConfig,
        crossFrom,
        crossVy,
        crossTo: targetCross,
        anim,
      };
    };

    latestRef.current = {
      sync,
      readEffectiveBox: () => (enabled ? readBox() : null),
    };
    sync(true);

    // ONE persistent ResizeObserver for the hook's lifetime: never recreate it on
    // selection changes (a fresh observer fires an initial delivery next frame,
    // which used to call sync(false) and cancel/snap the flight that just began!).
    // Re-reporting an unchanged target box is ignored; real geometry changes
    // retarget smoothly with closed-form velocity continuity via sync(true).
    if (typeof ResizeObserver !== "undefined") {
      if (!roRef.current) {
        roRef.current = new ResizeObserver(() => {
          const cur = latestRef.current;
          if (!cur) return;
          const next = cur.readEffectiveBox();
          const prev = lastBoxRef.current;
          const unchanged =
            (next === null && prev === null) ||
            (next !== null &&
              prev !== null &&
              Math.abs(next.x - prev.x) < 0.5 &&
              Math.abs(next.y - prev.y) < 0.5 &&
              Math.abs(next.width - prev.width) < 0.5 &&
              Math.abs(next.height - prev.height) < 0.5);
          if (unchanged) return;
          cur.sync(true);
        });
      }
      const ro = roRef.current;
      if (roContainerRef.current !== container) {
        if (roContainerRef.current) ro.unobserve(roContainerRef.current);
        ro.observe(container);
        roContainerRef.current = container;
      }
      const target = enabled ? getTargetRef.current() : null;
      if (roTargetRef.current !== target) {
        if (roTargetRef.current) ro.unobserve(roTargetRef.current);
        if (target) ro.observe(target);
        roTargetRef.current = target;
      }
    }
  }, [...deps, enabled, axis, motionAllowed, insetX, height, offsetY, placement, maxCrossAxisJump]);

  return indicatorRef;
}
