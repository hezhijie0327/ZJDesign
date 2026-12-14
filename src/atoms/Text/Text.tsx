import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

/** The family type scale for component text (12px meta floor per §4). */
export type TextSize = "xs" | "sm" | "base" | "lg" | "xl";
/** Semantic colors from the token set (never raw colors). */
export type TextTone = "ink" | "ink-2" | "ink-3" | "accent" | "accent-hover" | "danger" | "warning" | "ok";

const SIZES: Record<TextSize, string> = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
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

export interface TextProps {
  children: ReactNode;
  /** Type scale (family §4: xs = the 12px meta floor) */
  size?: TextSize;
  /** Token-driven tone */
  tone?: TextTone;
  /** Font track: sans (UI) / serif (editorial) / mono (meta & code) */
  font?: "sans" | "serif" | "mono";
  as?: "p" | "span" | "div";
  className?: string;
}

/** Family text primitive: the size/tone/font triad over token classes. */
export function Text({ children, size = "sm", tone = "ink", font = "sans", as = "span", className }: TextProps) {
  const Tag = as;
  return (
    <Tag
      className={cn(
        SIZES[size],
        TONES[tone],
        font === "serif" && "font-serif",
        font === "mono" && "font-mono",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
