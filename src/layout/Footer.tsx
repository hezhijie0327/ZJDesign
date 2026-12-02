import type { ReactNode } from "react";

import { cn } from "../styles/index.ts";

export interface FooterProps {
  children: ReactNode;
  className?: string;
}

/** The single family footer: a hairline-topped band on `bg-bg` with centered
 *  ink-3 copyright/meta copy and safe-area clearance. */
export function Footer({ children, className }: FooterProps) {
  return (
    <footer className={cn("border-line/80 border-t bg-bg pb-[env(safe-area-inset-bottom)]", className)}>
      <div className="container mx-auto px-4 py-8 text-center text-xs text-ink-3">{children}</div>
    </footer>
  );
}
