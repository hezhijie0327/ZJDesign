import type { ReactNode } from "react";

import { cn } from "../styles/cn.ts";
import { MEASURE } from "../styles/fragments.ts";

export interface FooterProps {
  /** Standard family copyright holder — `© {year} Zhijie Online` by default;
   *  pass a custom holder string or `null` for an empty band body. A custom
   *  `children` body replaces the copyright line either way. */
  copyright?: string | null;
  /** Custom footer body (replaces the copyright line) */
  children?: ReactNode;
  className?: string;
}

/** The single family footer: a hairline-topped band on `bg-bg` with centered
 *  ink-3 copyright/meta copy and safe-area clearance, content aligned to the
 *  NavBar's max-width. One density family-wide — the page-end band. */
export function Footer({ children, className, copyright = "Zhijie Online" }: FooterProps) {
  return (
    <footer className={cn("border-line/80 border-t bg-bg pb-[env(safe-area-inset-bottom)]", className)}>
      <div className={cn(MEASURE, "py-8 text-center text-xs text-ink-3")}>
        {children ??
          (copyright !== null ? (
            <p suppressHydrationWarning>
              © {new Date().getFullYear()} {copyright}
            </p>
          ) : null)}
      </div>
    </footer>
  );
}
