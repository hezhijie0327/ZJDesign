import type { ReactNode } from "react";

import { cn } from "../styles/index.ts";

export interface FooterProps {
  children: ReactNode;
  /** The bordered page-footer block (default — the blog's shape: a
   *  hairline-topped band, the copyright line centred inside). false keeps
   *  the bare single centered line. */
  bordered?: boolean;
  className?: string;
}

/** The family footer: a single centered line (copyright / meta) on the
 *  ink-3 tier, safe-area cleared. The bordered variant is the page footer
 *  the blog renders at the end of every route. */
export function Footer({ children, bordered = true, className }: FooterProps) {
  if (bordered) {
    return (
      <footer className={cn("border-line/80 border-t bg-bg", className)}>
        <div className="container mx-auto px-4 py-8">{children}</div>
      </footer>
    );
  }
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
