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
   *  (`text-xl sm:text-2xl`, non-wrapping) — any font-size class replaces the
   *  whole default scale at all breakpoints */
  className?: string;
  dotClassName?: string;
}

export function Wordmark({ children, className, dotClassName }: WordmarkProps) {
  // Honor the documented override contract: any size class in className replaces
  // the default `text-xl sm:text-2xl` at EVERY breakpoint (bare `text-base` must not
  // leave `sm:text-2xl` active on sm+). Color-only overrides keep the default scale.
  const hasSizeClass =
    /\b(?:[a-z0-9-]+:)?!?text-(?:xs|sm|base|lg|xl|\d+xl|control|chip|micro|caption|label|body|lead|subtitle|title|display)\b/.test(
      className ?? "",
    );
  return (
    <span
      className={cn(
        "whitespace-nowrap font-serif font-semibold tracking-tight",
        !hasSizeClass && "text-xl sm:text-2xl",
        className,
      )}
    >
      {children}
      <span aria-hidden="true" className={cn(BRAND_DOT, dotClassName)} />
    </span>
  );
}
