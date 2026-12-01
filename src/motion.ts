/** The family motion contract (tokens.css is the single source for
 *  keyframes and the animate-* utility classes; these constants mirror the
 *  same values for JS-driven animation — e.g. canvas/3D surfaces that
 *  cannot ride CSS classes).
 *
 *  - EASE_OUT is the family signature curve (every enter animation).
 *  - DURations mirror the --animate-* set (fade-up 0.35 / fade-in 0.2 /
 *    fade-out 0.16).
 *  - Reduced motion: the global stylesheet gate collapses CSS animation;
 *    JS callers must check reducedMotion() themselves (hooks). */

/** The family signature easing (cubic-bezier(0.22, 1, 0.36, 1)) */
export const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
/** Standard ease-out for quick fades */
export const EASE_OUT_SOFT = "ease-out";

export const DUR = {
  /** fade-out / exits */
  fast: 160,
  /** fade-in / quick reveals */
  mid: 200,
  /** fade-up / primary enters */
  slow: 350,
} as const;

/** Inline fade-up style (canvas overlays, imperative mounts). */
export const fadeUpStyle: Record<string, string> = {
  animation: `fade-up ${DUR.slow}ms ${EASE_OUT} both`,
};

/** Inline fade-in style. */
export const fadeInStyle: Record<string, string> = {
  animation: `fade-in ${DUR.mid}ms ${EASE_OUT_SOFT} both`,
};
