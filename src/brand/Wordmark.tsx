import type { ReactNode } from "react";

import { cn } from "../styles/cn.ts";
import { BRAND_DOT } from "../styles/fragments.ts";

/** Family wordmark: serif logotype + the gold full stop (em-relative dot,
 *  scales with the wordmark font size — the family signature). The default
 *  typography IS the navigation-bar scale; pass a size class only to deviate
 *  (e.g. larger page headers). */
export interface WordmarkProps {
  children: ReactNode;
  /** Extra typography on the logotype; the default is the nav-bar scale
   *  (`text-xl sm:text-2xl`, non-wrapping) — pass a size class to deviate */
  className?: string;
  dotClassName?: string;
}

export function Wordmark({ children, className, dotClassName }: WordmarkProps) {
  return (
    <span className={cn("whitespace-nowrap font-serif text-xl font-semibold tracking-tight sm:text-2xl", className)}>
      {children}
      <span aria-hidden="true" className={cn(BRAND_DOT, dotClassName)} />
    </span>
  );
}
