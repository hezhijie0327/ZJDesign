/** The floating-layer viewport contract (Popover / Dropdown / FloatPanel):
 *  one margin from the viewport edges and one clamp for a panel of a known
 *  width. The four floating engines keep their placement strategies —
 *  Popover/ContextMenu anchor to the DOM (they scroll with the trigger),
 *  Dropdown/FloatPanel portal fixed (clipping ancestors cannot reach them),
 *  ContextMenu rides the pointer — but the viewport math is shared. */

/** The gap every floating panel keeps from the viewport edges. */
export const FLOAT_MARGIN = 8;

/** Clamp a desired panel X so a panel of `width` never spills the viewport
 *  (within `FLOAT_MARGIN`). The math Popover's margin-shift, Dropdown's
 *  fixed left and useFloatPanel's x all ride. */
export function clampViewportX(desired: number, width: number, margin: number = FLOAT_MARGIN): number {
  return Math.min(Math.max(desired, margin), Math.max(margin, window.innerWidth - margin - width));
}
