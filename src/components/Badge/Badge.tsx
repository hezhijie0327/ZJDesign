import type { ReactNode } from "react";

import {
  BADGE,
  BADGE_OUTLINE_ACCENT,
  BADGE_OUTLINE_DANGER,
  BADGE_OUTLINE_NEUTRAL,
  BADGE_OUTLINE_OK,
  BADGE_OUTLINE_WARNING,
  BADGE_SOFT_ACCENT,
  BADGE_SOFT_DANGER,
  BADGE_SOFT_NEUTRAL,
  BADGE_SOFT_OK,
  BADGE_SOFT_WARNING,
  BADGE_SOLID_ACCENT,
  BADGE_SOLID_DANGER,
  BADGE_SOLID_NEUTRAL,
  BADGE_SOLID_OK,
  BADGE_SOLID_WARNING,
  cn,
} from "../../styles/index.ts";

export type BadgeTone = "neutral" | "accent" | "ok" | "danger" | "warning";
export type BadgeVariant = "soft" | "solid" | "outline";

const TONES: Record<BadgeVariant, Record<BadgeTone, string>> = {
  soft: {
    neutral: BADGE_SOFT_NEUTRAL,
    accent: BADGE_SOFT_ACCENT,
    ok: BADGE_SOFT_OK,
    danger: BADGE_SOFT_DANGER,
    warning: BADGE_SOFT_WARNING,
  },
  solid: {
    neutral: BADGE_SOLID_NEUTRAL,
    accent: BADGE_SOLID_ACCENT,
    ok: BADGE_SOLID_OK,
    danger: BADGE_SOLID_DANGER,
    warning: BADGE_SOLID_WARNING,
  },
  outline: {
    neutral: BADGE_OUTLINE_NEUTRAL,
    accent: BADGE_OUTLINE_ACCENT,
    ok: BADGE_OUTLINE_OK,
    danger: BADGE_OUTLINE_DANGER,
    warning: BADGE_OUTLINE_WARNING,
  },
};

export interface BadgeProps {
  tone?: BadgeTone;
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

/** The status chip: reads state, not action (interactive pills stay in the
 *  Button / CHIP_* families). Tone × variant over the badge matrix in
 *  fragments.ts. */
export function Badge({ tone = "neutral", variant = "soft", children, className }: BadgeProps) {
  return <span className={cn(BADGE, TONES[variant][tone], className)}>{children}</span>;
}
