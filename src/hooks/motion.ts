/** True when the user prefers reduced motion (the global stylesheet gate
 *  collapses animations to 0.01ms, so callers should skip exit windows and
 *  transitions entirely). */
export function reducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
