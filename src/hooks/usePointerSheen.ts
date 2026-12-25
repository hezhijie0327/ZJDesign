import { type PointerEvent as ReactPointerEvent, useCallback, useEffect, useRef } from "react";

import { createSpring, SPRING_PRESETS } from "../lib/spring.ts";
import { useMotionAllowed } from "./motion.ts";

const FINE_HOVER = "(hover: hover) and (pointer: fine)";

/**
 * Pointer-tracked specular sheen driver for `card-sheen` / `glass-sheen`.
 * The light spot has physical inertia: `--spot-x` / `--spot-y` are driven by
 * two analytical `light` springs (zero React re-renders, direct `style.setProperty`
 * inside rAF) and the rAF loop STOPS scheduling frames once both springs
 * settle. Entering (or re-entering) a surface snaps to the entry point so the
 * highlight never flies in from an old corner; on leave, CSS fades
 * `--sheen-alpha` where the light last rested. Skips coarse/touch pointers
 * and respects MotionProvider + reduced motion (static sheen alpha handled
 * by CSS; the hook never starts a loop).
 */
export function usePointerSheen<T extends HTMLElement = HTMLElement>() {
  const allowed = useMotionAllowed();
  const frameRef = useRef<number | null>(null);
  const sxRef = useRef(createSpring(0, SPRING_PRESETS.light, 0.2));
  const syRef = useRef(createSpring(0, SPRING_PRESETS.light, 0.2));
  const hostRef = useRef<T | null>(null);
  const lastRef = useRef<{ x: number; y: number } | null>(null);

  const writeAt = useCallback((host: T, px: number, py: number) => {
    host.style.setProperty("--spot-x", `${px.toFixed(1)}px`);
    host.style.setProperty("--spot-y", `${py.toFixed(1)}px`);
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (w > 0 && h > 0) {
      host.style.setProperty("--light-x", ((px / w - 0.5) * 2).toFixed(3));
      host.style.setProperty("--light-y", ((py / h - 0.5) * 2).toFixed(3));
    }
  }, []);

  const cancelLoop = useCallback(() => {
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  }, []);

  useEffect(() => cancelLoop, [cancelLoop]);

  const startLoop = useCallback(() => {
    if (frameRef.current !== null || typeof window === "undefined") return;
    let lastTime = performance.now();
    const tick = (now: number) => {
      frameRef.current = null;
      const dt = now - lastTime;
      lastTime = now;
      const host = hostRef.current;
      if (!host?.isConnected) return;
      const sx = sxRef.current.advance(dt);
      const sy = syRef.current.advance(dt);
      writeAt(host, sx.value, sy.value);
      if (!sx.settled || !sy.settled) {
        frameRef.current = window.requestAnimationFrame(tick);
      }
    };
    frameRef.current = window.requestAnimationFrame(tick);
  }, [writeAt]);

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<T>) => {
      if (!allowed || event.pointerType === "touch") return;
      if (typeof window === "undefined" || !window.matchMedia(FINE_HOVER).matches) return;
      const host = event.currentTarget;
      const rect = host.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      const last = lastRef.current;
      const jumped = last ? Math.hypot(event.clientX - last.x, event.clientY - last.y) > 96 : false;
      lastRef.current = { x: event.clientX, y: event.clientY };

      if (hostRef.current !== host || jumped) {
        // Entering a surface (or re-entering after a leave): light appears AT
        // the entry point, never flying in from the previous resting spot.
        hostRef.current = host;
        cancelLoop();
        sxRef.current.snap(px);
        syRef.current.snap(py);
        writeAt(host, px, py);
        return;
      }

      sxRef.current.set(px);
      syRef.current.set(py);
      startLoop();
    },
    [allowed, cancelLoop, startLoop, writeAt],
  );

  const onPointerLeave = useCallback(() => {
    hostRef.current = null;
    lastRef.current = null;
    cancelLoop();
  }, [cancelLoop]);

  return { onPointerMove, onPointerLeave };
}
