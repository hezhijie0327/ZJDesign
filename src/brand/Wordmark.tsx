import type { ReactNode } from "react";

import { BRAND_DOT, cn } from "../styles/index.ts";

/** Family wordmark: serif logotype + the gold full stop (em-relative dot,
 *  scales with the wordmark font size — the family signature). */
export function Wordmark({
  children,
  className,
  dotClassName,
}: {
  children: ReactNode;
  /** Typography on the logotype (size etc.); the family default is the
   *  navigation-bar scale — pass e.g. "text-xl" for compact bars */
  className?: string;
  dotClassName?: string;
}) {
  return (
    <span className={cn("font-serif text-2xl font-semibold tracking-tight", className)}>
      {children}
      <span aria-hidden="true" className={cn(BRAND_DOT, dotClassName)} />
    </span>
  );
}
