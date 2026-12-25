import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

/** The family type scale for component text (DESIGN.md §9.1 φ ladder + named tiers). */
export type TextSize =
  "micro" | "chip" | "xs" | "control" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl";
/** Semantic colors from the token set (never raw colors). */
export type TextTone = "ink" | "ink-2" | "ink-3" | "accent" | "accent-hover" | "danger" | "warning" | "ok";
/** Font weight on the 400/500/600/700 ladder (unset = inherit). */
export type TextWeight = "normal" | "medium" | "semibold" | "bold";

const SIZES: Record<TextSize, string> = {
  micro: "text-micro",
  chip: "text-chip",
  xs: "text-xs",
  control: "text-control",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
  "4xl": "text-4xl",
  "5xl": "text-5xl",
  "6xl": "text-6xl",
};

const TONES: Record<TextTone, string> = {
  ink: "text-ink",
  "ink-2": "text-ink-2",
  "ink-3": "text-ink-3",
  accent: "text-accent",
  "accent-hover": "text-accent-hover",
  danger: "text-danger",
  warning: "text-warning",
  ok: "text-ok",
};

const WEIGHTS: Record<TextWeight, string> = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
};

export interface TextProps {
  children: ReactNode;
  /** Type scale (§9.1: xs = the 12px info floor) */
  size?: TextSize;
  /** Token-driven tone */
  tone?: TextTone;
  /** Font weight (unset keeps inherited weight) */
  weight?: TextWeight;
  /** Font track: sans (UI) / serif (editorial) / mono (meta & code) */
  font?: "sans" | "serif" | "mono";
  /** Italic emphasis (true italic faces on Latin; CJK never synthesizes slant) */
  italic?: boolean;
  as?: "p" | "span" | "div";
  className?: string;
}

/** Family text primitive: size / tone / font (+ weight & italic) over token classes. */
export function Text({
  children,
  size = "sm",
  tone = "ink",
  weight,
  font = "sans",
  italic = false,
  as = "span",
  className,
}: TextProps) {
  const Tag = as;
  return (
    <Tag
      className={cn(
        SIZES[size],
        TONES[tone],
        weight && WEIGHTS[weight],
        font === "serif" && "font-serif",
        font === "mono" && "font-mono",
        italic && "italic",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
