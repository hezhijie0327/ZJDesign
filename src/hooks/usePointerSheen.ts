import { type PointerEvent as ReactPointerEvent, useCallback, useEffect, useRef, useState } from "react";

import { createLightSpring } from "../lib/spring.ts";
import { useMotionAllowed } from "./motion.ts";

const FINE_HOVER = "(hover: hover) and (pointer: fine)";

interface Geometry {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Observer-as-view optical sheen driver for `card-sheen` / `glass-sheen`.
 *
 * Pointer movement moves the OBSERVER, not the key light (fixed top-left ~135°).
 * The hook drives two coordinate families on the host via direct `style.setProperty`
 * (zero React renders per pointer frame, zero per-frame layout reads):
 *   - `--spot-x` / `--spot-y` (px): spring-smoothed local gaze locus on the host;
 *   - `--view-x` / `--view-y` (unitless, -1..1): normalized observer offset across
 *     the cached host box, consumed by the sheen grazing/refraction layers.
 * (Legacy dead `--light-x` / `--light-y` writes are gone.)
 *
 * Geometry (`getBoundingClientRect`) is read ONCE on pointer entry and refreshed
 * only on window resize, scroll (capture — nested scrollers included) or host
 * resize via ResizeObserver — never `clientWidth`/`clientHeight` per animation frame.
 *
 * Activation is explicit via `data-sheen="active"` so UNWIRED `card-sheen` /
 * `glass-sheen` fragments never show a fake default-position hotspot on `:hover`.
 * Native `pointerleave` / `pointercancel` listeners are attached while active in
 * addition to returning `onPointerLeave`, so callers that only forward
 * `onPointerMove` never stick an active sheen. Leaving removes `data-sheen` while
 * keeping the resting `--spot-x`/`--spot-y`, so CSS fades `--sheen-alpha` out where
 * the view last rested over the untouched static material layers.
 *
 * Motion model: `createLightSpring` (critically damped ζ=1 + max-lag leash +
 * non-overshoot velocity governor) snaps on entry/re-entry, never overshoots,
 * converges to the exact target in ~120–180ms after the pointer stops and stops
 * scheduling rAF frames once settled. Coarse/touch pointers, `prefers-reduced-motion`
 * and `MotionProvider enabled={false}` are gated off.
 */
export function usePointerSheen<T extends HTMLElement = HTMLElement>() {
  const allowed = useMotionAllowed();
  const frameRef = useRef<number | null>(null);
  const [sx] = useState(() => createLightSpring(0));
  const [sy] = useState(() => createLightSpring(0));
  const hostRef = useRef<T | null>(null);
  const geometryRef = useRef<Geometry | null>(null);
  const cleanupSessionRef = useRef<(() => void) | null>(null);

  const cancelLoop = useCallback(() => {
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  }, []);

  const measure = useCallback((host: T) => {
    const rect = host.getBoundingClientRect();
    const g: Geometry = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
    geometryRef.current = g;
    return g;
  }, []);

  const stopTracking = useCallback(() => {
    cancelLoop();
    cleanupSessionRef.current?.();
    cleanupSessionRef.current = null;
    const host = hostRef.current;
    hostRef.current = null;
    geometryRef.current = null;
    if (host?.hasAttribute("data-sheen")) host.removeAttribute("data-sheen");
  }, [cancelLoop]);

  // Stop loop, detach listeners and clear state on unmount or when motion turns off.
  useEffect(() => stopTracking, [stopTracking]);
  useEffect(() => {
    if (!allowed) stopTracking();
  }, [allowed, stopTracking]);

  const writeAt = useCallback((host: T, px: number, py: number) => {
    host.style.setProperty("--spot-x", `${px.toFixed(1)}px`);
    host.style.setProperty("--spot-y", `${py.toFixed(1)}px`);
    const g = geometryRef.current;
    if (g && g.width > 0 && g.height > 0) {
      const vx = Math.max(-1, Math.min(1, (px / g.width - 0.5) * 2));
      const vy = Math.max(-1, Math.min(1, (py / g.height - 0.5) * 2));
      host.style.setProperty("--view-x", vx.toFixed(4));
      host.style.setProperty("--view-y", vy.toFixed(4));
    }
  }, []);

  const startLoop = useCallback(() => {
    if (frameRef.current !== null || typeof window === "undefined") return;
    let lastTime = performance.now();
    const tick = (now: number) => {
      frameRef.current = null;
      const dt = now - lastTime;
      lastTime = now;
      const host = hostRef.current;
      if (!host?.isConnected) {
        stopTracking();
        return;
      }
      const ax = sx.advance(dt);
      const ay = sy.advance(dt);
      writeAt(host, ax.value, ay.value);
      if (host.getAttribute("data-sheen") !== "active") host.setAttribute("data-sheen", "active");
      if (!ax.settled || !ay.settled) {
        frameRef.current = window.requestAnimationFrame(tick);
      }
    };
    frameRef.current = window.requestAnimationFrame(tick);
  }, [sx, stopTracking, sy, writeAt]);

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<T>) => {
      if (!allowed || event.pointerType === "touch") return;
      if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
      if (!window.matchMedia(FINE_HOVER).matches) return;
      const host = event.currentTarget;

      if (hostRef.current !== host) {
        // Entering or re-entering: snap AT the entry point (never flies in from an
        // old resting spot) and cache geometry once for the whole hover session.
        stopTracking();
        hostRef.current = host;
        const g = measure(host);

        const onNativeLeave = () => stopTracking();
        const onViewportChange = () => {
          if (hostRef.current === host && host.isConnected) measure(host);
        };
        host.addEventListener("pointerleave", onNativeLeave);
        host.addEventListener("pointercancel", onNativeLeave);
        window.addEventListener("resize", onViewportChange, { passive: true });
        window.addEventListener("scroll", onViewportChange, { passive: true, capture: true });
        const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => onViewportChange()) : null;
        ro?.observe(host);
        cleanupSessionRef.current = () => {
          host.removeEventListener("pointerleave", onNativeLeave);
          host.removeEventListener("pointercancel", onNativeLeave);
          window.removeEventListener("resize", onViewportChange);
          window.removeEventListener("scroll", onViewportChange, { capture: true } as EventListenerOptions);
          ro?.disconnect();
        };

        const px = event.clientX - g.left;
        const py = event.clientY - g.top;
        sx.snap(px);
        sy.snap(py);
        writeAt(host, px, py);
        if (host.getAttribute("data-sheen") !== "active") host.setAttribute("data-sheen", "active");
        return;
      }

      if (!geometryRef.current) measure(host);
      const g = geometryRef.current as Geometry;
      sx.set(event.clientX - g.left);
      sy.set(event.clientY - g.top);
      // Publish the leashed spring position immediately on every pointermove so
      // --spot-x/--spot-y never sit stale between rAF ticks during a fast sweep.
      writeAt(host, sx.value(), sy.value());
      if (host.getAttribute("data-sheen") !== "active") host.setAttribute("data-sheen", "active");
      startLoop();
    },
    [allowed, measure, startLoop, stopTracking, sx, sy, writeAt],
  );

  const onPointerLeave = useCallback(() => {
    stopTracking();
  }, [stopTracking]);

  return { onPointerMove, onPointerLeave };
}
