import type { PointerEvent as ReactPointerEvent } from "react";
import { useCallback, useEffect, useRef } from "react";

import { stepCoast } from "../lib/spring.ts";
import { useMotionAllowed } from "./motion.ts";

export interface DragPos {
  x: number;
  y: number;
}

export interface DragSize {
  width: number;
  height: number;
}

interface DragPositionOptions {
  /** The dragged element's current position — snapshotted ONCE at pointerdown. */
  getPos: () => DragPos;
  /** The sized element feeds the caller's clamping — re-read on every move. */
  getSize: () => DragSize;
  /** Fired when the drag actually starts (pointer captured). */
  onStart?: () => void;
  /** Absolute tentative position (snapshot + pointer delta during drag, plus
   *  bounded momentum coast on release when `inertia` is enabled) and live size. */
  onMove: (pos: DragPos, size: DragSize) => void;
  /** Fired once drag + any inertia coast finishes (persist final position here). */
  onEnd?: () => void;
  /** Return true to skip this pointerdown (wrong button, nested buttons, disabled). */
  shouldIgnore?: (event: ReactPointerEvent<HTMLElement>) => boolean;
  /** Opt-in release momentum: velocity sampled from the last ~90ms of motion
   *  coasts out under viscous + Coulomb friction (bounded to <=32px extra travel
   *  and <=260ms, since the caller clamps via onMove). Default false (1:1 stop).
   *  Collapses to an immediate stop when motion is disallowed. */
  inertia?: boolean;
}

export function clampToViewport(pos: DragPos, width: number, height: number, topClearance: number): DragPos {
  return {
    x: Math.max(8, Math.min(window.innerWidth - width - 8, pos.x)),
    y: Math.max(topClearance, Math.min(window.innerHeight - height - 8, pos.y)),
  };
}

export function useDragPosition({
  getPos,
  getSize,
  onStart,
  onMove,
  onEnd,
  shouldIgnore,
  inertia = false,
}: DragPositionOptions) {
  const cleanupRef = useRef<(() => void) | null>(null);
  const optionsRef = useRef({ getPos, getSize, onStart, onMove, onEnd, shouldIgnore, inertia });
  optionsRef.current = { getPos, getSize, onStart, onMove, onEnd, shouldIgnore, inertia };
  const motionAllowed = useMotionAllowed();
  const motionAllowedRef = useRef(motionAllowed);
  motionAllowedRef.current = motionAllowed;

  const stopAll = useCallback(() => {
    cleanupRef.current?.();
    cleanupRef.current = null;
  }, []);

  useEffect(() => stopAll, [stopAll]);

  return useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      // A new press cancels any in-flight momentum coast immediately
      stopAll();
      const options = optionsRef.current;
      if (options.shouldIgnore?.(event)) return;
      if (event.button !== undefined && event.button !== 0) return;
      event.preventDefault();
      options.onStart?.();
      const origin = { ...options.getPos() };
      const startX = event.clientX;
      const startY = event.clientY;
      const samples: Array<{ x: number; y: number; t: number }> = [{ x: startX, y: startY, t: performance.now() }];
      let lastPos: DragPos = origin;

      const onPointerMove = (move: PointerEvent) => {
        const t = performance.now();
        samples.push({ x: move.clientX, y: move.clientY, t });
        while (samples.length > 2 && t - (samples[0]?.t ?? t) > 90) samples.shift();
        lastPos = { x: origin.x + (move.clientX - startX), y: origin.y + (move.clientY - startY) };
        optionsRef.current.onMove(lastPos, optionsRef.current.getSize());
      };

      const onPointerUp = () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", onPointerUp);
        cleanupRef.current = null;

        const opts = optionsRef.current;
        const now = performance.now();
        const recent = samples.filter((s) => now - s.t <= 120);
        const first = recent[0] ?? samples[0]!;
        const last = recent[recent.length - 1] ?? samples[samples.length - 1]!;
        const spanSec = Math.max(0.016, (last.t - first.t) / 1000);
        const rawVx = (last.x - first.x) / spanSec;
        const rawVy = (last.y - first.y) / spanSec;
        const maxSpeed = 1100;
        const speedScale = Math.min(1, maxSpeed / Math.max(1, Math.hypot(rawVx, rawVy)));
        const vx0 = opts.inertia && motionAllowedRef.current ? rawVx * speedScale : 0;
        const vy0 = opts.inertia && motionAllowedRef.current ? rawVy * speedScale : 0;

        if (Math.hypot(vx0, vy0) < 30) {
          opts.onEnd?.();
          return;
        }

        // Bounded coast integrated from release origin (never drifts past 32px
        // of extra travel so viewport-clamping callers cannot lose the window)
        let dx = 0;
        let dy = 0;
        let vx = vx0;
        let vy = vy0;
        let lastFrame = performance.now();
        let raf = 0;
        const startPos = { ...lastPos };

        const finish = () => {
          window.cancelAnimationFrame(raf);
          cleanupRef.current = null;
          optionsRef.current.onEnd?.();
        };

        const tick = (tNow: number) => {
          const dt = Math.min(50, Math.max(1, tNow - lastFrame));
          lastFrame = tNow;
          const sx = stepCoast(dx, vx, dt, 7.5, 1600, 14);
          const sy = stepCoast(dy, vy, dt, 7.5, 1600, 14);
          dx = sx.value;
          dy = sy.value;
          vx = sx.velocity;
          vy = sy.velocity;
          const dist = Math.hypot(dx, dy);
          if (dist > 32) {
            dx *= 32 / dist;
            dy *= 32 / dist;
            opts.onMove({ x: startPos.x + dx, y: startPos.y + dy }, optionsRef.current.getSize());
            finish();
            return;
          }
          opts.onMove({ x: startPos.x + dx, y: startPos.y + dy }, optionsRef.current.getSize());
          if (sx.done && sy.done) {
            finish();
          } else {
            raf = window.requestAnimationFrame(tick);
          }
        };
        raf = window.requestAnimationFrame(tick);
        cleanupRef.current = () => {
          window.cancelAnimationFrame(raf);
        };
      };

      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("pointercancel", onPointerUp);
      cleanupRef.current = () => {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("pointercancel", onPointerUp);
      };
    },
    [stopAll],
  );
}
