import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

export interface SkeletonProps {
  className?: string;
  children?: ReactNode;
}

/** The loading-ghost bar: the `.zjs-skeleton` shimmer surface (the CSS
 *  primitive rides `@hezhijie0327/zjdesign/tokens` — the class name is the
 *  ZJSearch server shell's streamed contract). Geometry is the caller's:
 *  pass the slot shape via className (`h-3 w-24`, a grid cell…); the
 *  default is a full-width 1rem bar. Decorative — aria-hidden stays on. */
export function Skeleton({ className, children }: SkeletonProps) {
  return (
    <span aria-hidden="true" className={cn("zjs-skeleton block h-4 w-full", className)}>
      {children}
    </span>
  );
}
