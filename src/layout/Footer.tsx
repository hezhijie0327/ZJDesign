import type { ReactNode } from "react";

import { cn } from "../styles/index.ts";

export interface FooterProps {
  children: ReactNode;
  className?: string;
}

/** The family footer: a single centered line (copyright / meta) on the ink-3
 *  tier, safe-area cleared. */
export function Footer({ children, className }: FooterProps) {
  return (
    <footer
      className={cn(
        "container mx-auto flex h-9 items-center justify-center px-4 pb-[env(safe-area-inset-bottom)] text-xs text-ink-3",
        className,
      )}
    >
      {children}
    </footer>
  );
}
