/** The family motion contract (tokens.css @theme is the single CSS source
 *  for durations, easings and keyframes; these constants mirror the exact
 *  values for JS-driven timers and tweens — exit windows, collapse fold and
 *  signature smooth scroll — so JS timers finish WITH the CSS animation).
 *
 *  - EASE_OUT is the family signature deceleration (`--ease-enter`).
 *  - DUR mirrors the φ duration ladder (150ms × φⁿ, press = fast/φ):
 *    press 93 / fast 150 / base 243 / slow 393 / elaborate 635 ms.
 *  - Reduced motion: behaviors.css collapses CSS; JS callers consume
 *    useMotionAllowed() / reducedMotion() from hooks/motion.ts. */

/** The family signature easing (`--ease-enter: cubic-bezier(0.16, 1, 0.3, 1)`) */
export const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
export const EASE_EXIT = "cubic-bezier(0.4, 0, 1, 1)";
export const EASE_STANDARD = "cubic-bezier(0, 0, 0.2, 1)";
export const EASE_SPRING = "cubic-bezier(0.32, 1.28, 0.64, 1)";

export const DUR = {
  /** --dur-press: pointer/touch-down compression (150/φ ≈ 93ms) */
  press: 93,
  /** --dur-fast: all exit animations / useExitPresence default window */
  fast: 150,
  /** --dur-base: default transitions, glass enters, drawers, Collapse fold */
  base: 243,
  /** --dur-slow: paper/content entrances (paper-in, fade-up) */
  slow: 393,
  /** --dur-elaborate: staged scene reveals */
  elaborate: 635,
} as const;
