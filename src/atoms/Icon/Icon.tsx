import type { ReactNode } from "react";

import { cn } from "../../styles/cn.ts";

/** The family icon size ladder (lucide size-4 default): 12/14/16/18/20. */
export type IconSize = 3 | 3.5 | 4 | 4.5 | 5;

const ICON_SIZES: Record<IconSize, string> = {
  3: "size-3",
  3.5: "size-3.5",
  4: "size-4",
  4.5: "size-4.5",
  5: "size-5",
};

export interface IconProps {
  children: ReactNode;
  size?: IconSize;
  className?: string;
  /** Accessible label; omit for decorative icons (aria-hidden is applied) */
  label?: string;
}

/** Wraps a lucide icon element with the family size ladder — the inner <svg>
 *  is constrained to the square box (`[&>svg]:size-full` + flex center) so a
 *  24px-default lucide svg never gets width-squeezed into a non-square glyph. */
export function Icon({ children, size = 4, className, label }: IconProps) {
  const box = cn("inline-flex shrink-0 items-center justify-center [&>svg]:size-full", ICON_SIZES[size], className);
  if (label) {
    return (
      <span aria-label={label} className={box} role="img">
        {children}
      </span>
    );
  }
  return (
    <span aria-hidden={true} className={box}>
      {children}
    </span>
  );
}
