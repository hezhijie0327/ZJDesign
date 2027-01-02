import { type RefObject, useEffect, useRef } from "react";

import { useMotionAllowed } from "../../hooks/motion.ts";
import { bakeImpactStrain, bakeSpringCurve, LIQUID_PRESETS, liquidDeformationFromVelocity } from "../../lib/liquid.ts";
import { type MotionHandle, playWaaPi } from "../../lib/motionEngine.ts";

export interface SwitchThumbDeformation {
  scaleX: number;
  scaleY: number;
  skewDeg: number;
}

interface ActiveThumbFlight {
  anim: MotionHandle;
  durationMs: number;
  startTime: number;
  keyframes: Keyframe[];
}

const TOTAL_DURATION_MS = 300;
const FLIGHT_SAMPLE_MS = 10;
const FLIGHT_VELOCITY_WINDOW_MS = 165;
const FLIGHT_TRAVEL_FALLBACK_PX = 20;
const IMPACT_START_OFFSET = 0.52;
const BLEND_START_OFFSET = 0.44;
const BLEND_END_OFFSET = 0.56;
/** Fraction of the flight over which an interrupted thumb blends from its
 *  current visual matrix into the new curve (no pop to identity). */
const INTERRUPT_BLEND_SPAN = 0.35;

const DEFORM_OPTIONS = { velocityFullStretch: 240, maxStretch: 0.22, maxSkewDeg: 6 };

const VELOCITY_CURVE = bakeSpringCurve(0, 1, 0, {
  config: LIQUID_PRESETS.meniscus.lead,
  minDurationMs: 150,
  maxDurationMs: 300,
});
const VELOCITY_DURATION_MS = VELOCITY_CURVE[VELOCITY_CURVE.length - 1]?.timeMs ?? 160;

const IMPACT_CURVE = bakeImpactStrain(700, { maxStrain: 0.14, maxDurationMs: 240 });
const IMPACT_DURATION_MS = IMPACT_CURVE[IMPACT_CURVE.length - 1]?.timeMs ?? 200;

function smoothstep(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function round(value: number, digits: number): number {
  return Number(value.toFixed(digits));
}

function velocityAtTime(timeMs: number): number {
  if (timeMs <= 0) return 0;
  for (let i = 1; i < VELOCITY_CURVE.length; i += 1) {
    const b = VELOCITY_CURVE[i]!;
    if (timeMs <= b.timeMs) {
      const a = VELOCITY_CURVE[i - 1]!;
      const span = b.timeMs - a.timeMs;
      return lerp(a.velocity, b.velocity, span > 0 ? (timeMs - a.timeMs) / span : 1);
    }
  }
  return 0;
}

function impactStrainAtOffset(offset: number): number {
  const targetMs = Math.max(0, Math.min(1, offset)) * IMPACT_DURATION_MS;
  for (let i = 1; i < IMPACT_CURVE.length; i += 1) {
    const b = IMPACT_CURVE[i]!;
    if (targetMs <= b.timeMs) {
      const a = IMPACT_CURVE[i - 1]!;
      const span = b.timeMs - a.timeMs;
      return lerp(a.value, b.value, span > 0 ? (targetMs - a.timeMs) / span : 1);
    }
  }
  return 0;
}

function readVisualDeformation(thumb: HTMLElement): SwitchThumbDeformation {
  if (typeof getComputedStyle !== "function") return { scaleX: 1, scaleY: 1, skewDeg: 0 };
  const raw = getComputedStyle(thumb).transform?.trim() ?? "";
  const match = /^matrix\(([^)]+)\)$/.exec(raw);
  if (!match) return { scaleX: 1, scaleY: 1, skewDeg: 0 };
  const parts = match[1]!.split(",").map((part) => Number.parseFloat(part.trim()));
  if (parts.length !== 6 || parts.some((n) => !Number.isFinite(n))) {
    return { scaleX: 1, scaleY: 1, skewDeg: 0 };
  }
  const a = parts[0]!;
  const c = parts[2]!;
  const d = parts[3]!;
  if (a < 0.2 || a > 5 || d < 0.2 || d > 5) return { scaleX: 1, scaleY: 1, skewDeg: 0 };
  const skewDeg = (Math.atan2(c, a) * 180) / Math.PI;
  if (!Number.isFinite(skewDeg)) return { scaleX: 1, scaleY: 1, skewDeg: 0 };
  return { scaleX: a, scaleY: d, skewDeg: Math.max(-30, Math.min(30, skewDeg)) };
}

/** One continuous droplet trajectory: launch stretch along travel velocity →
 *  in-flight relax → end-stop cushion squash (`scaleX < 1`, `scaleY = 1/scaleX`)
 *  → gentle rebound → exact identity. Skew leans with physical travel early
 *  and decays to 0 by landing. */
function buildDeformationKeyframes(
  thumb: HTMLSpanElement,
  checked: boolean,
  from: SwitchThumbDeformation | null,
): Keyframe[] {
  const track = thumb.parentElement;
  const measuredTravel = track ? track.clientWidth - thumb.offsetWidth - 4 : 0;
  const travelPx = measuredTravel > 0 ? measuredTravel : FLIGHT_TRAVEL_FALLBACK_PX;
  const direction = track && typeof getComputedStyle === "function" ? getComputedStyle(track).direction : "ltr";
  // Logical travel (+1 inline-end, -1 inline-start) mapped to physical screen x.
  const physicalSign = (checked ? 1 : -1) * (direction === "rtl" ? -1 : 1);

  const keyframes: Keyframe[] = [];
  for (let tMs = 0; tMs <= TOTAL_DURATION_MS; tMs += FLIGHT_SAMPLE_MS) {
    const isLast = tMs === TOTAL_DURATION_MS;
    const offset = isLast ? 1 : tMs / TOTAL_DURATION_MS;
    if (isLast) {
      keyframes.push({ offset: 1, transform: "scale(1, 1) skewX(0deg)" });
      break;
    }

    const sampleMs = Math.min(1, tMs / FLIGHT_VELOCITY_WINDOW_MS) * VELOCITY_DURATION_MS;
    const velocityPxPerSec = velocityAtTime(sampleMs) * travelPx * physicalSign;
    const flight = liquidDeformationFromVelocity(velocityPxPerSec, DEFORM_OPTIONS);

    const impactOffset = (offset - IMPACT_START_OFFSET) / (1 - IMPACT_START_OFFSET);
    const strain = offset <= IMPACT_START_OFFSET ? 0 : impactStrainAtOffset(impactOffset);
    const impactScaleX = 1 + strain;

    const impactMix =
      offset <= BLEND_START_OFFSET
        ? 0
        : offset >= BLEND_END_OFFSET
          ? 1
          : smoothstep((offset - BLEND_START_OFFSET) / (BLEND_END_OFFSET - BLEND_START_OFFSET));

    let scaleX = lerp(flight.scaleX, impactScaleX, impactMix);
    let scaleY = 1 / scaleX;
    let skewDeg = lerp(flight.skewDeg, 0, impactMix);

    if (from && offset < INTERRUPT_BLEND_SPAN) {
      const blend = smoothstep(offset / INTERRUPT_BLEND_SPAN);
      scaleX = lerp(from.scaleX, scaleX, blend);
      scaleY = lerp(from.scaleY, scaleY, blend);
      skewDeg = lerp(from.skewDeg, skewDeg, blend);
    }

    keyframes.push({
      offset,
      transform: `scale(${round(scaleX, 4)}, ${round(scaleY, 4)}) skewX(${round(skewDeg, 3)}deg)`,
    });
  }

  return keyframes;
}

/** Drives liquid droplet launch/flight/landing-cushion deformation on a switch
 *  thumb via WAAPI `transform` ONLY. Center travel stays on the CSS `translate`
 *  property and fine-pointer hover stays on the CSS `scale` property, so the
 *  three never double-translate or fight `.switch-knob`. Skips mount, never
 *  uses frame loops, and blends smoothly across mid-flight re-toggles. */
export function useLiquidSwitchThumb(thumbRef: RefObject<HTMLSpanElement | null>, checked: boolean): void {
  const motionAllowed = useMotionAllowed();
  const prevCheckedRef = useRef(checked);
  const activeRef = useRef<ActiveThumbFlight | null>(null);
  const activeTokenRef = useRef<object | null>(null);

  useEffect(() => {
    return () => {
      activeRef.current?.anim.cancel();
      activeRef.current = null;
    };
  }, []);

  useEffect(() => {
    const changed = prevCheckedRef.current !== checked;
    prevCheckedRef.current = checked;

    const previous = activeRef.current;
    activeRef.current = null;

    const thumb = thumbRef.current;
    if (!changed || !motionAllowed || !thumb) {
      previous?.anim.cancel();
      return;
    }

    // Read live visual deformation BEFORE cancelling the old flight so the
    // new keyframes start from the exact on-screen squash/skew.
    const from = previous ? readVisualDeformation(thumb) : null;
    previous?.anim.cancel();

    const keyframes = buildDeformationKeyframes(thumb, checked, from);
    const token = {};
    activeTokenRef.current = token;
    const anim = playWaaPi(thumb, keyframes, {
      duration: TOTAL_DURATION_MS,
      easing: "linear",
      onComplete: () => {
        if (activeTokenRef.current === token) {
          activeTokenRef.current = null;
          activeRef.current = null;
        }
      },
    });
    activeRef.current = { anim, durationMs: TOTAL_DURATION_MS, startTime: performance.now(), keyframes };
  }, [checked, motionAllowed, thumbRef]);
}
