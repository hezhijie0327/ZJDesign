import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

/** The family icon size ladder (lucide size-4 default): 12/14/16/18/20. */
export type IconSize = 3 | 3.5 | 4 | 4.5 | 5;

const ICON_SIZES: Record<IconSize, string> = {
  3: "size-3",
  3.5: "size-3.5",
  4: "size-4",
  4.5: "size-4.5",
  5: "size-5",
};

/** Wraps a lucide icon element with the family size ladder — pass any
 *  lucide component as `children` (it inherits currentColor). */
export function Icon({
  children,
  size = 4,
  className,
  label,
}: {
  children: ReactNode;
  size?: IconSize;
  className?: string;
  /** Accessible label; omit for decorative icons (aria-hidden is applied) */
  label?: string;
}) {
  if (label) {
    return (
      <span aria-label={label} className={cn("inline-flex", ICON_SIZES[size], className)} role={"img"}>
        {children}
      </span>
    );
  }
  return (
    <span aria-hidden={true} className={cn("inline-flex", ICON_SIZES[size], className)}>
      {children}
    </span>
  );
}
