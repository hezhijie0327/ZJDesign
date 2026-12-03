import type { ReactNode } from "react";

import { cn } from "../styles/index.ts";

export interface FooterProps {
  children: ReactNode;
  className?: string;
  /** App density: half the vertical padding for console/app shells whose
   *  footer body is a single line (the default stays the blog's page-end band) */
  compact?: boolean;
}

/** The single family footer: a hairline-topped band on `bg-bg` with centered
 *  ink-3 copyright/meta copy and safe-area clearance, content aligned to the
 *  NavBar's max-width. */
export function Footer({ children, className, compact = false }: FooterProps) {
  return (
    <footer className={cn("border-line/80 border-t bg-bg pb-[env(safe-area-inset-bottom)]", className)}>
      <div className={cn("mx-auto w-full max-w-7xl px-4 text-center text-xs text-ink-3", compact ? "py-4" : "py-8")}>
        {children}
      </div>
    </footer>
  );
}
