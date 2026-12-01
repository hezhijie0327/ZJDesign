import { useId } from "react";

import { cn } from "../styles/index.ts";

/** The family brand-mark frame (ICON-FAMILY.md contract, golden geometry):
 *  viewBox `-8 -8 116 116` (≈15% optical margin), the glyph inked at
 *  stroke-width 14 with round caps inside the 10..92 optical box, the gold
 *  gradient `#F6C84C → #E2A318` shared across the diagonal (10,10)-(92,92),
 *  and the family full stop — a solid circle at (85,85) r=7 — bottom-right.
 *  Product glyphs plug in as a `d` path (ZJBlog's single-stroke Z is the
 *  reference); `hideDot` renders the glyph alone. */

export interface FamilyMarkProps {
  /** SVG path `d` for the product glyph (stroke, not fill) */
  glyph: string;
  /** Rendered square size in px (viewBox scales proportionally) */
  size?: number;
  /** Accessible label (aria-hidden when omitted — decorative) */
  label?: string;
  /** Hide the family full stop (glyph-only lockup) */
  hideDot?: boolean;
  className?: string;
}

export function FamilyMark({ glyph, size = 30, label, hideDot = false, className }: FamilyMarkProps) {
  const gradientId = useId();
  return (
    <svg
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={cn("shrink-0", className)}
      fill="none"
      height={size}
      role={label ? "img" : undefined}
      viewBox="-8 -8 116 116"
      width={size}
    >
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id={gradientId} x1="10" x2="92" y1="10" y2="92">
          <stop offset="0" stopColor="#F6C84C" />
          <stop offset="1" stopColor="#E2A318" />
        </linearGradient>
      </defs>
      <path d={glyph} stroke={`url(#${gradientId})`} strokeLinecap="round" strokeLinejoin="round" strokeWidth="14" />
      {!hideDot && <circle cx="85" cy="85" fill={`url(#${gradientId})`} r="7" />}
    </svg>
  );
}

/** Product glyphs registered per ICON-FAMILY.md (the family frame inverts:
 *  every product draws its letter inside the same optical box). */
export const FAMILY_GLYPHS = {
  /** ZJBlog: the single-stroke Z (reference glyph) */
  blog: "M17 17 H72 L17 72 H72",
} as const;
