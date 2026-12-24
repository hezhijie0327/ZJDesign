import { createContext, useContext, useSyncExternalStore } from "react";

/** Master motion context (provided by MotionProvider in elements/Block). */
export const MotionContext = createContext(true);

/** Non-hook reduced-motion check (SSR-safe: returns false on the server). */
export function reducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeReducedMotion(onStoreChange: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", onStoreChange);
  return () => mql.removeEventListener("change", onStoreChange);
}

function getReducedSnapshot(): boolean {
  return reducedMotion();
}

function getServerSnapshot(): boolean {
  return false;
}

/** Reactive `prefers-reduced-motion` hook (hydration-safe via useSyncExternalStore). */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribeReducedMotion, getReducedSnapshot, getServerSnapshot);
}

/** Master MotionProvider switch (`MotionContext`, default true). */
export function useMotionEnabled(): boolean {
  return useContext(MotionContext);
}

/** True when JS motion (enter/exit timers, smooth reveal, programmatic scroll)
 *  is allowed: MotionProvider enabled AND user has not asked for reduced motion. */
export function useMotionAllowed(): boolean {
  const enabled = useMotionEnabled();
  const reduced = useReducedMotion();
  return enabled && !reduced;
}
