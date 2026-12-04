import type { ReactNode } from "react";

import { cn, MONO_CHIP } from "../../styles/index.ts";

/** Mono chip for keys / states. `bare` drops the chip shell for keys that
 *  sit INSIDE a combo frame (the frame carries the border; the keys are
 *  separated names) — the standalone chip face stays the default. */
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
    <span className={cn(bare ? "font-mono text-xs text-ink-2" : MONO_CHIP, !bare && "px-1.5 py-0", className)}>
      {children}
    </span>
  );
}

/** Single-line panel row label (text-sm) — the standard row label inside
 *  toolbar panels. Never wraps: narrow rows scale via column layout instead. */
export const ROW_LABEL = "shrink-0 whitespace-nowrap text-sm text-ink";
