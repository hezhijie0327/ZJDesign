/** The family motion contract (tokens.css is the single source for
 *  keyframes and the animate-* utility classes; these constants mirror the
 *  same φ-scale values for JS-driven animation — e.g. exit windows and
 *  canvas/3D surfaces that cannot ride CSS classes).
 *
 *  - EASE_OUT is the family signature curve (every enter animation,
 *    `--ease-enter` in tokens.css).
 *  - DURations mirror the --dur-* φ ladder (DESIGN.md §9.3): 160 / 260 /
 *    420 / 680 ms.
 *  - Reduced motion: the global stylesheet gate collapses CSS animation;
 *    JS callers must check reducedMotion() themselves (hooks). */

/** The family signature easing (cubic-bezier(0.22, 1, 0.36, 1)) */
export const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";

export const DUR = {
  /** --dur-fast: fade-out / exits / the useExitPresence window */
  fast: 160,
  /** --dur-base: standard transitions, overlay slides */
  base: 260,
  /** --dur-slow: fade-up / primary enters */
  slow: 420,
  /** --dur-elaborate: staged reveals */
  elaborate: 680,
} as const;
