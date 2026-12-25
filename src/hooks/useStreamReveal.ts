// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * Jitter-buffer streaming reveal hook (lives in ./hooks so chat thinking panes
 * and ./ai surfaces share the exact same anti-stutter engine without pulling
 * markdown into ./chat's static graph).
 *
 * v2 pacing pairs a fractional-carry rate accumulator with a hard 120ms lag cap:
 * - Steady bursts release at a continuous fractional character rate (fractional
 *   remainders carry to the next tick instead of `ceil()` burst-jumping).
 * - The deadline solver dominates only when characters age toward 120ms.
 * - Hidden / background tabs flush straight to target (background timer
 *   throttling never causes a slow-motion replay when returning to the tab).
 * - settled / "realtime" / MotionProvider off / prefers-reduced-motion / non-prefix
 *   replacement all return full verbatim text immediately.
 */

import { useEffect, useRef, useState } from "react";

import type { SmoothPreset } from "../markdown/smoothText.ts";
import { useMotionAllowed } from "./motion.ts";

export type { SmoothPreset } from "../markdown/smoothText.ts";

export const STREAM_REVEAL = {
  targetWindowMs: 80,
  silkyWindowMs: 96,
  maxLagMs: 120,
  tickMs: 16,
} as const;

/** Deadline-budget release: guarantees characters never exceed 120ms visual
 *  lag by accelerating as the oldest unrevealed chunk approaches the cap. */
export function computeRevealCount(
  backlog: number,
  oldestAgeMs: number,
  dtMs: number,
  preset: Exclude<SmoothPreset, "realtime"> = "balanced",
): number {
  if (backlog <= 0) return 0;
  const dt = Math.min(60, Math.max(4, dtMs));
  const targetMs = preset === "silky" ? STREAM_REVEAL.silkyWindowMs : STREAM_REVEAL.targetWindowMs;
  const targetCount = (backlog * dt) / targetMs;
  const budgetLeftMs = Math.max(dt * 0.5, STREAM_REVEAL.maxLagMs - oldestAgeMs);
  const deadlineCount = (backlog * dt) / budgetLeftMs;
  return Math.min(backlog, Math.max(1, Math.ceil(Math.max(targetCount, deadlineCount))));
}

export interface SmoothRevealStep {
  count: number;
  carry: number;
}

/** Smooth fractional release for one tick over a target spread window while
 *  never letting characters age past the 120ms hard lag budget. */
export function computeSmoothRevealStep(
  backlog: number,
  oldestAgeMs: number,
  dtMs: number,
  carryIn: number,
  preset: Exclude<SmoothPreset, "realtime"> = "balanced",
): SmoothRevealStep {
  if (backlog <= 0) return { count: 0, carry: 0 };
  const dt = Math.min(50, Math.max(4, dtMs));
  const windowMs = preset === "silky" ? STREAM_REVEAL.silkyWindowMs : STREAM_REVEAL.targetWindowMs;
  const smoothRaw = (backlog * dt) / windowMs + Math.max(0, Math.min(1, carryIn));
  const smoothCount = Math.min(backlog, Math.floor(smoothRaw));
  const nextCarry = smoothRaw - smoothCount;
  const deadlineCount = computeRevealCount(backlog, oldestAgeMs, dt, preset);
  if (deadlineCount > smoothCount) {
    return { count: Math.min(backlog, deadlineCount), carry: 0 };
  }
  return { count: smoothCount, carry: nextCarry };
}

interface ArrivalChunk {
  n: number;
  t: number;
}

export function useStreamReveal(text: string, settled: boolean, preset: SmoothPreset = "balanced"): string {
  const motionAllowed = useMotionAllowed();
  const enabled = !settled && preset !== "realtime" && motionAllowed;
  const [shown, setShown] = useState(() => text.length);
  const shownRef = useRef(shown);
  const targetRef = useRef(text);
  const prevTextRef = useRef(text);
  const queueRef = useRef<ArrivalChunk[]>([]);
  const carryRef = useRef(0);

  targetRef.current = text;

  useEffect(() => {
    const prev = prevTextRef.current;
    prevTextRef.current = text;
    if (!enabled) {
      queueRef.current = [];
      carryRef.current = 0;
      shownRef.current = text.length;
      setShown((cur) => (cur === text.length ? cur : text.length));
      return;
    }
    if (!text.startsWith(prev) || text.length < prev.length) {
      queueRef.current = [];
      carryRef.current = 0;
      shownRef.current = text.length;
      setShown((cur) => (cur === text.length ? cur : text.length));
      return;
    }
    const delta = text.length - prev.length;
    if (delta > 0) {
      queueRef.current.push({ n: delta, t: performance.now() });
    }
  }, [text, enabled]);

  useEffect(() => {
    if (!enabled) return;
    let stopped = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let raf: number | null = null;
    let lastTs = performance.now();

    const tick = () => {
      const now = performance.now();
      const dt = Math.max(1, now - lastTs);
      lastTs = now;
      const target = targetRef.current;
      const cur = shownRef.current;
      if (cur >= target.length) {
        if (queueRef.current.length) queueRef.current = [];
        carryRef.current = 0;
        return;
      }
      const backlog = target.length - cur;
      const head = queueRef.current[0];
      const oldestAge = head ? Math.max(0, now - head.t) : STREAM_REVEAL.maxLagMs;
      const pace: Exclude<SmoothPreset, "realtime"> = preset === "silky" ? "silky" : "balanced";
      const hidden = typeof document !== "undefined" && document.visibilityState === "hidden";
      let next: number;
      if (hidden) {
        next = target.length;
        carryRef.current = 0;
      } else {
        const step = computeSmoothRevealStep(backlog, oldestAge, dt, carryRef.current, pace);
        carryRef.current = step.carry;
        next = Math.min(target.length, cur + step.count);
      }
      // Never split a UTF-16 surrogate pair (a cut emoji renders U+FFFD)
      if (next < target.length && next > 0) {
        const code = target.charCodeAt(next - 1);
        if (code >= 0xd800 && code <= 0xdbff) {
          next = Math.min(target.length, next + 1);
        }
      }
      let toConsume = next - cur;
      const q = queueRef.current;
      while (toConsume > 0 && q.length > 0) {
        const h = q[0] as ArrivalChunk;
        const take = Math.min(toConsume, h.n);
        h.n -= take;
        toConsume -= take;
        if (h.n <= 0) q.shift();
      }
      if (next > cur) {
        shownRef.current = next;
        setShown((prev) => (prev === next ? prev : next));
      }
    };

    const fire = (fromRaf: boolean) => {
      if (stopped) return;
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }
      if (!fromRaf && raf !== null) cancelAnimationFrame(raf);
      raf = null;
      tick();
      schedule();
    };

    const schedule = () => {
      if (stopped) return;
      timer = setTimeout(() => fire(false), STREAM_REVEAL.tickMs);
      if (typeof requestAnimationFrame === "function") {
        raf = requestAnimationFrame(() => fire(true));
      }
    };

    schedule();
    return () => {
      stopped = true;
      if (timer !== null) clearTimeout(timer);
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, [enabled, preset]);

  if (!enabled) return text;
  return shown >= text.length ? text : text.slice(0, shown);
}
