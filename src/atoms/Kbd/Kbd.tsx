import type { ReactNode } from "react";

import { cn } from "../../styles/cn.ts";
import { MONO_CHIP } from "../../styles/fragments.ts";

export interface KbdProps {
  children: ReactNode;
  className?: string;
  /** Drop the keycap shell for keys inside a combo frame */
  bare?: boolean;
  /** "span" (default) or semantic "kbd" element (same recipe) */
  as?: "span" | "kbd";
}

/** Physical keycap hint (`rounded-field` + hairline + surface-2 stock and
 *  card shadow, mono text-xs). `bare` drops the cap shell for keys that sit
 *  INSIDE a combo frame (the frame carries the border; the keys are
 *  separated names). */
export function Kbd({ children, className, bare = false, as = "span" }: KbdProps) {
  const Tag = as;
  return (
    <Tag
      className={cn(
        bare ? "font-mono text-xs text-ink-2" : MONO_CHIP,
        !bare && "rounded-field bg-surface-2 px-1.5 shadow-card",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Single-line panel row label (text-sm) — the standard row label inside
 *  toolbar panels. Never wraps: narrow rows scale via column layout instead. */
export const ROW_LABEL = "shrink-0 whitespace-nowrap text-sm text-ink";
