// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * Jitter-buffer streaming reveal (the anti-stutter law, DESIGN.md §6).
 *
 * Unlike legacy typewriter pacing (fixed 36 cps → backlog grows for seconds
 * and keeps typing after the wire ends), the reveal spreads arriving bursts
 * over a small adaptive window (~70ms target) and NEVER lets any character
 * wait longer than 120ms (hard maximum visual lag) behind its arrival.
 *
 * - Hybrid requestAnimationFrame + short-timeout ticks (~20ms): timeout
 *   keeps rAF-suspended webviews flowing; rAF aligns to frame boundaries.
 * - A FIFO of arrival chunks gives the exact age of the oldest unrevealed
 *   characters — not a heuristic on total text length — so the deadline
 *   pace engages only when real characters are about to exceed the lag cap.
 * - settled / "realtime" preset / MotionProvider off / prefers-reduced-motion
 *   / non-prefix replacement all return full verbatim text immediately.
 * - Mounting with pre-existing text snaps to it (reconnect replay never
 *   re-types already-delivered history).
 */

import { useEffect, useRef, useState } from "react";

import { useMotionAllowed } from "../hooks/motion.ts";
import { type SmoothPreset, settleRevealBound } from "./smoothText.ts";

export type { SmoothPreset } from "./smoothText.ts";

export const STREAM_REVEAL = {
  targetWindowMs: 70,
  silkyWindowMs: 96,
  maxLagMs: 120,
  tickMs: 20,
} as const;

/** Pure release controller: given the currently visible backlog length, the
 *  age of the oldest unrevealed character, and elapsed ms since last tick,
 *  return how many characters to reveal now. Guaranteed to drain before the
 *  120ms deadline because the deadline term divides by remaining budget. */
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

  targetRef.current = text;

  // arrival accounting: pure text delta appends to the FIFO; a replaced or
  // shrunk string (regenerate / reset / clear) snaps straight to verbatim.
  useEffect(() => {
    const prev = prevTextRef.current;
    prevTextRef.current = text;
    if (!enabled) {
      queueRef.current = [];
      shownRef.current = text.length;
      setShown((cur) => (cur === text.length ? cur : text.length));
      return;
    }
    if (!text.startsWith(prev) || text.length < prev.length) {
      queueRef.current = [];
      shownRef.current = text.length;
      setShown((cur) => (cur === text.length ? cur : text.length));
      return;
    }
    const delta = text.length - prev.length;
    if (delta > 0) {
      queueRef.current.push({ n: delta, t: performance.now() });
    }
  }, [text, enabled]);

  // persistent hybrid ticker while the stream is open: never tied to `text`
  // identity so bursts arriving faster than the tick interval cannot starve
  // or perpetually reset the timer. Idle ticks do no React work.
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
        return;
      }
      const backlog = target.length - cur;
      const head = queueRef.current[0];
      const oldestAge = head ? Math.max(0, now - head.t) : STREAM_REVEAL.maxLagMs;
      const pace: Exclude<SmoothPreset, "realtime"> = preset === "silky" ? "silky" : "balanced";
      const count = computeRevealCount(backlog, oldestAge, dt, pace);
      let next = Math.min(target.length, cur + count);
      next = Math.max(cur, Math.min(next, settleRevealBound(target, next)));
      if (next < target.length) {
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
