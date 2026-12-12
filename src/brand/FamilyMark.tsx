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
  /** Stroke weight (the golden-ratio spec's 13; composite-detail glyphs
   *  that pack more line work — ZJStudio's magnet — pass a lighter 10) */
  strokeWidth?: number;
  className?: string;
}

export function FamilyMark({ glyph, size = 30, label, hideDot = false, strokeWidth = 13, className }: FamilyMarkProps) {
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
      <path
        d={glyph}
        stroke={`url(#${gradientId})`}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
      />
      {!hideDot && <circle cx="81" cy="81" fill="#E2A318" r="8" />}
    </svg>
  );
}

/** Product glyphs (the favicon artwork's stroke paths, redrawn inside the
 *  same optical box — the ZJBlog Z is the reference). ZJStudio's magnet
 *  reproduces the shipped 2026-11 "fridge magnet" face (tile + mountain +
 *  sun) as one stroked path at weight 10; ZJKVM keeps its device face. */
export const FAMILY_GLYPHS = {
  /** ZJBlog: the single-stroke Z */
  blog: "M 22 22 H 76 L 22 74 H 56",
  /** ZJKVM: container + play symbol */
  kvm: "M 78 55 V 27 A 11 11 0 0 0 67 16 H 26 A 11 11 0 0 0 15 27 V 63 A 11 11 0 0 0 26 74 H 60 M 32 37 L 45 45 L 32 53",
  /** ZJSearch: the magnifier lens + handle */
  search: "M51 16 A35 35 0 1 0 51.01 16 M64 60 L82 78",
  /** ZJStudio: the fridge magnet (tile frame + generated picture + sun) */
  studio:
    "M25 15 H64 A10 10 0 0 1 74 25 V64 A10 10 0 0 1 64 74 H25 A10 10 0 0 1 15 64 V25 A10 10 0 0 1 25 15 Z M74 54.5 L64 44.5 A6.5 6.5 0 0 0 55 44.5 L25 74 M60 27 A5 5 0 1 0 60.01 27",
  /** ZJDesign: the bento panels */
  design: "M18 18 H60 V82 H18 Z M70 18 H84 V62 H70 Z",
} as const;
