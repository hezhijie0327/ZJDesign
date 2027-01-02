/** Dependency-free global motion gate shared by MotionProvider and the anime.js engine.
 *  Owns BOTH the reference-counted `<html data-motion="off">` attribute (CSS gates) and
 *  JS timer gating — kept free of anime imports so MotionProvider adds ~zero engine bytes. */

let disabledCount = 0;
const listeners = new Set<() => void>();

function syncDomAttribute(): void {
  if (typeof document === "undefined") return;
  if (disabledCount > 0) document.documentElement.setAttribute("data-motion", "off");
  else document.documentElement.removeAttribute("data-motion");
}

function notify(): void {
  for (const cb of listeners) cb();
}

export function enterMotionDisabled(): void {
  disabledCount += 1;
  syncDomAttribute();
  notify();
}

export function leaveMotionDisabled(): void {
  disabledCount = Math.max(0, disabledCount - 1);
  syncDomAttribute();
  notify();
}

export function motionGateEnabled(): boolean {
  return disabledCount === 0;
}

export function prefersReducedMotionNow(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isMotionAllowedNow(): boolean {
  return motionGateEnabled() && !prefersReducedMotionNow();
}

export function subscribeMotionGate(cb: () => void): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

let speedFactor = 1;

export function setMotionSpeedFactor(speed: number): void {
  const next = Number.isFinite(speed) && speed > 0 ? speed : 1;
  if (next === speedFactor) return;
  speedFactor = next;
  notify();
}

export function motionSpeedFactor(): number {
  return speedFactor;
}
