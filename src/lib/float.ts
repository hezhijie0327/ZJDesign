import type { CSSProperties } from "react";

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

const FIXED_CB_CONTAIN_RE = /\b(?:paint|layout|strict|content)\b/;

function nonNone(value: string | undefined): boolean {
  return Boolean(value && value !== "none");
}

function isFixedCbStyle(cs: CSSStyleDeclaration): boolean {
  if (
    nonNone(cs.transform) ||
    nonNone(cs.translate) ||
    nonNone(cs.scale) ||
    nonNone(cs.rotate) ||
    nonNone(cs.perspective) ||
    nonNone(cs.filter) ||
    nonNone(cs.backdropFilter)
  ) {
    return true;
  }
  if (FIXED_CB_CONTAIN_RE.test(cs.contain || "")) return true;
  return /(?:transform|perspective|filter)/.test(cs.willChange || "");
}

/** Nearest ancestor of `el` (starting at `el` itself, for portal containers) that
 *  establishes a non-viewport containing block for `position: fixed` descendants
 *  (transform / translate / scale / rotate / perspective / filter / backdrop-filter /
 *  layout-paint containment / will-change). Null when fixed positioning is viewport-relative. */
export function getFixedContainingBlock(el: HTMLElement | null): HTMLElement | null {
  if (!el || typeof window === "undefined" || typeof window.getComputedStyle !== "function") {
    return null;
  }
  let node: HTMLElement | null = el;
  while (node) {
    try {
      if (isFixedCbStyle(window.getComputedStyle(node))) return node;
    } catch {
      return null;
    }
    node = node.parentElement;
  }
  return null;
}

function numericLength(v: CSSProperties[keyof CSSProperties]): number | null {
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  if (typeof v === "string" && v.trim() !== "") {
    const n = Number.parseFloat(v);
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

/** Convert viewport-space `fixed` offsets (`left`/`top`/`right`/`bottom` and, when
 *  scaled, box lengths) into the local CSS coordinate space of a menu portaled
 *  directly into `host`. When `host` has no non-viewport fixed containing block
 *  this returns `style` unchanged (identity — body and untransformed portals keep
 *  exact viewport coordinates and custom-container / native dialog behavior). */
export function fixedStyleInContainer(style: CSSProperties, host: HTMLElement | null): CSSProperties {
  const cb = getFixedContainingBlock(host);
  if (!cb || typeof window === "undefined") return style;

  const cs = window.getComputedStyle(cb);
  const rect = cb.getBoundingClientRect();
  const bl = Number.parseFloat(cs.borderLeftWidth) || 0;
  const br = Number.parseFloat(cs.borderRightWidth) || 0;
  const bt = Number.parseFloat(cs.borderTopWidth) || 0;
  const bb = Number.parseFloat(cs.borderBottomWidth) || 0;

  let scaleX = cb.offsetWidth > 0 ? rect.width / cb.offsetWidth : 1;
  let scaleY = cb.offsetHeight > 0 ? rect.height / cb.offsetHeight : 1;
  if (!Number.isFinite(scaleX) || scaleX <= 0) scaleX = 1;
  if (!Number.isFinite(scaleY) || scaleY <= 0) scaleY = 1;

  // Padding-box origin & visual size of the fixed containing block in viewport px.
  const originX = rect.left + bl * scaleX;
  const originY = rect.top + bt * scaleY;
  const cbW = Math.max(0, rect.width - (bl + br) * scaleX);
  const cbH = Math.max(0, rect.height - (bt + bb) * scaleY);

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const out: CSSProperties = { ...style };

  const left = numericLength(style.left);
  if (left !== null) out.left = (left - originX) / scaleX;
  const top = numericLength(style.top);
  if (top !== null) out.top = (top - originY) / scaleY;
  const right = numericLength(style.right);
  if (right !== null) out.right = (right - (vw - (originX + cbW))) / scaleX;
  const bottom = numericLength(style.bottom);
  if (bottom !== null) out.bottom = (bottom - (vh - (originY + cbH))) / scaleY;

  if (scaleX !== 1) {
    for (const key of ["width", "minWidth", "maxWidth"] as const) {
      const n = numericLength(style[key]);
      if (n !== null) out[key] = n / scaleX;
    }
  }
  if (scaleY !== 1) {
    const mh = numericLength(style.maxHeight);
    if (mh !== null) out.maxHeight = mh / scaleY;
  }
  return out;
}
