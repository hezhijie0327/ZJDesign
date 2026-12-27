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

/** Passive keycap hint (`rounded-field` + hairline + `bg-surface` key stock and
 *  token `shadow-keycap` bottom-lip/contact depth, mono text-xs). Quiet matte
 *  face only: never hover/active press motion (the interactive HID keycap lives
 *  in `./keyboard` Keycap). `bare` drops the cap shell for keys that sit INSIDE
 *  a combo frame (the frame carries the border; the keys are separated names). */
export function Kbd({ children, className, bare = false, as = "span" }: KbdProps) {
  const Tag = as;
  return (
    <Tag
      className={cn(
        bare ? "font-mono text-xs text-ink-2" : MONO_CHIP,
        !bare && "rounded-field bg-surface px-1.5 shadow-keycap",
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
