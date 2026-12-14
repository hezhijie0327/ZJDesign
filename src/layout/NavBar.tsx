import type { ReactNode } from "react";

import { cn, FRAME } from "../styles/index.ts";

export interface NavBarProps {
  /** Left zone: the wordmark / brand (rendered before the actions) */
  children?: ReactNode;
  /** Right action area: icon buttons, toggles, menus */
  actions?: ReactNode;
  /** Center zone (optional; absolutely centered like the family bar) */
  center?: ReactNode;
  /** The center zone's visibility classes (default "hidden md:block" — the
   *  family bar keeps the middle empty on phones) */
  centerClass?: string;
  className?: string;
}

/** The family top bar: sticky glass (safe-area aware via .app-bar from
 *  base.css), hairline bottom edge, serif wordmark zone on the left and the
 *  icon-button action area on the right. */
export function NavBar({ children, actions, center, centerClass = "hidden md:block", className }: NavBarProps) {
  return (
    <header
      data-zj-bar
      className={cn("app-bar sticky top-0 z-50 border-b border-glass-line bg-glass backdrop-blur-md", className)}
    >
      <div className={cn(FRAME, "flex h-14 items-center justify-between gap-3")}>
        <div className="flex min-w-0 items-baseline">{children}</div>
        {center ? <div className={centerClass}>{center}</div> : null}
        <div className="flex shrink-0 items-center gap-0.5">{actions}</div>
      </div>
    </header>
  );
}
