import type { ReactNode } from "react";

import { cn, MONO_CHIP } from "../../styles/index.ts";

/** Physical keycap hint (`rounded-field` + hairline + surface-2 stock and
 *  card shadow, mono text-xs). `bare` drops the cap shell for keys that sit
 *  INSIDE a combo frame (the frame carries the border; the keys are
 *  separated names). */
export function Kbd({
  children,
  className,
  bare = false,
}: {
  children: ReactNode;
  className?: string;
  bare?: boolean;
}) {
  return (
    <span
      className={cn(
        bare ? "font-mono text-xs text-ink-2" : MONO_CHIP,
        !bare && "rounded-field bg-surface-2 px-1.5 shadow-card",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Single-line panel row label (text-sm) — the standard row label inside
 *  toolbar panels. Never wraps: narrow rows scale via column layout instead. */
export const ROW_LABEL = "shrink-0 whitespace-nowrap text-sm text-ink";
