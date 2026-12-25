import type { ReactNode } from "react";
import type { SideNavItem } from "../../elements/SideNav/SideNav.tsx";
import { SideNav } from "../../elements/SideNav/SideNav.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { FRAME } from "../../styles/fragments.ts";

export interface ConsoleShellProps {
  nav: readonly SideNavItem[];
  activeId?: string;
  children: ReactNode;
  className?: string;
  /** Content element tag — pass "div" when rendered inside AppShell's <main> */
  as?: "main" | "div";
  /** Sidebar accessible label (defaults to the package nav catalog label) */
  label?: string;
}

/** ConsoleShell: the admin page shell — fixed sidebar rail + content
 *  column; the rail folds below lg (render it yourself there). */
export function ConsoleShell({ nav, activeId, children, className, as = "main", label }: ConsoleShellProps) {
  const t = useZjT();
  const ContentTag = as;
  return (
    <div className={cn(FRAME, "flex gap-8 py-8", className)}>
      <aside className="sticky top-8 hidden w-56 shrink-0 lg:block">
        <SideNav items={nav} activeId={activeId} label={label ?? t("nav.mobileNav")} />
      </aside>
      <ContentTag className="min-w-0 flex-1">{children}</ContentTag>
    </div>
  );
}
