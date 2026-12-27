/** The floating-layer viewport contract (Popover / Dropdown / FloatPanel):
 *  one margin from the viewport edges and one clamp for a panel of a known
 *  width. Floating engines anchor to the DOM (following the anchor on
 *  programmatic scroll and dismissing once the anchor leaves its visible clip
 *  region) or to a pointer position — the viewport math is shared. */

/** The gap every floating panel keeps from the viewport edges. */
export const FLOAT_MARGIN = 8;

/** Clamp a desired panel X so a panel of `width` never spills the viewport
 *  (within `FLOAT_MARGIN`). The math Popover's margin-shift, Dropdown's
 *  fixed left and useFloatPanel's x all ride. */
export function clampViewportX(desired: number, width: number, margin: number = FLOAT_MARGIN): number {
  return Math.min(Math.max(desired, margin), Math.max(margin, window.innerWidth - margin - width));
}

const OVERFLOW_CLIP_RE = /auto|scroll|hidden|overlay|clip/;

/** Overflow clipping ancestors of `anchor` (excludes body / root — window
 *  viewport bounds are checked separately). Call ONCE on open and cache the
 *  result: callers must never walk `getComputedStyle` per scroll frame. */
export function getClippingAncestors(anchor: HTMLElement | null): HTMLElement[] {
  const clips: HTMLElement[] = [];
  if (!anchor || typeof window === "undefined" || typeof window.getComputedStyle !== "function") {
    return clips;
  }
  const doc = anchor.ownerDocument;
  let parent = anchor.parentElement;
  while (parent && parent !== doc.body && parent !== doc.documentElement) {
    const cs = window.getComputedStyle(parent);
    if (
      OVERFLOW_CLIP_RE.test(cs.overflow || "") ||
      OVERFLOW_CLIP_RE.test(cs.overflowX || "") ||
      OVERFLOW_CLIP_RE.test(cs.overflowY || "")
    ) {
      clips.push(parent);
    }
    parent = parent.parentElement;
  }
  return clips;
}

/** True while the anchor rect is connected-sized and still intersects BOTH the
 *  window viewport (Wave 1 vertical FLOAT_MARGIN bounds) and every connected
 *  cached clipping ancestor's visible clip rect. Reads bounding rects only
 *  (zero getComputedStyle / layout-tree walks per rAF). */
export function isAnchorInView(rect: DOMRect, clippingAncestors: readonly HTMLElement[]): boolean {
  if (typeof window === "undefined") return false;
  if (
    (rect.width === 0 && rect.height === 0) ||
    rect.bottom <= FLOAT_MARGIN ||
    rect.top >= window.innerHeight - FLOAT_MARGIN
  ) {
    return false;
  }
  for (const clip of clippingAncestors) {
    if (!clip.isConnected) continue;
    const cr = clip.getBoundingClientRect();
    if (rect.bottom <= cr.top || rect.top >= cr.bottom || rect.right <= cr.left || rect.left >= cr.right) {
      return false;
    }
  }
  return true;
}
