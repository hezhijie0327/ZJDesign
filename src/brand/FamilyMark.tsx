import { useId } from "react";

import { cn } from "../styles/index.ts";

/** The family brand-mark frame (SKILL.md golden-ratio spec — the same
 *  geometry the favicons/ artwork uses): viewBox `0 0 100 100` with the
 *  15% safe area, the glyph inked at stroke-width 13 with round caps, the
 *  gold gradient `#F6C84C → #E2A318` across the diagonal, and the
 *  signature anchor dot — solid #E2A318 at (81,81) r=8 — bottom-right.
 *  Product glyphs plug in as a `d` path; `hideDot` renders the glyph
 *  alone. */

export interface FamilyMarkProps {
  /** SVG path `d` for the product glyph (stroke, not fill) */
  glyph: string;
  /** Rendered square size in px (viewBox scales proportionally) */
  size?: number;
  /** Accessible label (aria-hidden when omitted — decorative) */
  label?: string;
  /** Hide the signature anchor dot (glyph-only lockup) */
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
      viewBox="0 0 100 100"
      width={size}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#F6C84C" />
          <stop offset="100%" stopColor="#E2A318" />
        </linearGradient>
      </defs>
      <path d={glyph} stroke={`url(#${gradientId})`} strokeLinecap="round" strokeLinejoin="round" strokeWidth="13" />
      {!hideDot && <circle cx="81" cy="81" fill="#E2A318" r="8" />}
    </svg>
  );
}

/** Product glyphs (the favicon artwork's stroke paths — the ZJBlog Z is
 *  the reference). */
export const FAMILY_GLYPHS = {
  /** ZJBlog: the single-stroke Z */
  blog: "M 22 22 H 76 L 22 74 H 56",
} as const;
