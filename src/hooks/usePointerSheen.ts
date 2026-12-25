import { type PointerEvent as ReactPointerEvent, useCallback, useEffect, useRef } from "react";

import { useMotionAllowed } from "./motion.ts";

const FINE_HOVER = "(hover: hover) and (pointer: fine)";

/**
 * Pointer-tracked specular sheen driver for `card-sheen` / `glass-sheen`.
 * Writes `--spot-x` / `--spot-y` straight to the host's inline style inside
 * one rAF per frame (zero React re-renders on the pointer hot path).
 * Skips coarse/touch pointers and respects MotionProvider + reduced motion;
 * on leave the CSS utility fades `--sheen-alpha` out at the exit point.
 */
export function usePointerSheen<T extends HTMLElement = HTMLElement>() {
  const allowed = useMotionAllowed();
  const frameRef = useRef<number | null>(null);
  const pendingRef = useRef<{ host: T; x: number; y: number } | null>(null);

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<T>) => {
      if (!allowed || event.pointerType === "touch") return;
      if (typeof window === "undefined" || !window.matchMedia(FINE_HOVER).matches) return;
      const host = event.currentTarget;
      pendingRef.current = { host, x: event.clientX, y: event.clientY };
      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = null;
        const pending = pendingRef.current;
        if (!pending?.host.isConnected) return;
        const rect = pending.host.getBoundingClientRect();
        pending.host.style.setProperty("--spot-x", `${(pending.x - rect.left).toFixed(1)}px`);
        pending.host.style.setProperty("--spot-y", `${(pending.y - rect.top).toFixed(1)}px`);
      });
    },
    [allowed],
  );

  return { onPointerMove };
}
