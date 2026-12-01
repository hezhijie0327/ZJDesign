import type { ReactNode } from "react";

import { cn } from "../styles/index.ts";

export interface NavBarProps {
  /** Left zone: the wordmark / brand (rendered before the actions) */
  children?: ReactNode;
  /** Right action area: icon buttons, toggles, menus */
  actions?: ReactNode;
  /** Center zone (optional; absolutely centered on md+ like the family bar) */
  center?: ReactNode;
  className?: string;
}

/** The family top bar: sticky glass (safe-area aware via .app-bar from
 *  base.css), hairline bottom edge, serif wordmark zone on the left and the
 *  icon-button action area on the right. */
export function NavBar({ children, actions, center, className }: NavBarProps) {
  return (
    <header className={cn("app-bar sticky top-0 z-50 border-b border-line/80 bg-bg/80 backdrop-blur-md", className)}>
      <div className="container mx-auto flex h-14 items-center justify-between gap-3 px-4">
        <div className="flex min-w-0 items-baseline">{children}</div>
        {center ? <div className="hidden md:block">{center}</div> : null}
        <div className="flex shrink-0 items-center gap-0.5">{actions}</div>
      </div>
    </header>
  );
}
