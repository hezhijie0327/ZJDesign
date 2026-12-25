import { type ReactNode, useEffect, useState } from "react";

import { usePointerSheen } from "../../hooks/usePointerSheen.ts";

import { cn } from "../../styles/cn.ts";
import { GLASS_SHEEN, MEASURE } from "../../styles/fragments.ts";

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

/** The family top bar: sticky optical glass (safe-area aware via .app-bar
 *  from base.css) with scroll elevation — calm hairline at the top of the
 *  page, `glass-line` border + `shadow-glass` once the page scrolls. */
export function NavBar({ children, actions, center, centerClass = "hidden md:block", className }: NavBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const sheen = usePointerSheen<HTMLElement>();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 4);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-zj-bar
      className={cn(
        GLASS_SHEEN,
        "app-bar sticky top-0 z-50 border-b border-x-0 border-t-0",
        scrolled ? "border-glass-line shadow-glass" : "border-glass-line/60 shadow-none",
        className,
      )}
      {...sheen}
    >
      <div className={cn(MEASURE, "flex h-14 items-center justify-between gap-3")}>
        <div className="flex min-w-0 items-center">{children}</div>
        {center ? <div className={centerClass}>{center}</div> : null}
        <div className="flex shrink-0 items-center gap-0.5">{actions}</div>
      </div>
    </header>
  );
}
