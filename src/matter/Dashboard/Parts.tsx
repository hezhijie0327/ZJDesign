import { Info } from "lucide-react";
import type { ReactNode } from "react";
import type { SideNavItem } from "../../elements/SideNav/index.ts";
import { SideNav } from "../../elements/SideNav/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { CARD_FLAT, cn, FRAME, META } from "../../styles/index.ts";

/** The dashboard/console furniture family (lobe's dashboard tier, paper
 *  redrawn): the page-shell pieces an admin surface composes from. */

/** Surface: the flat page-panel (CARD_FLAT face) — the console section
 *  ground; compose header rows and grids inside it. */
export function Surface({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn(CARD_FLAT, "p-5", className)}>{children}</section>;
}

/** LabelWithKey: a form label whose shortcut hint rides the right. */
export function LabelWithKey({
  label,
  keys,
  className,
}: {
  label: ReactNode;
  keys: readonly string[];
  className?: string;
}) {
  return (
    <span className={cn("flex items-center justify-between gap-3", className)}>
      <span className="text-sm font-medium text-ink">{label}</span>
      <span className={META}>{keys.join(" + ")}</span>
    </span>
  );
}

/** TitleWithTips: a heading with the info tooltip (Title/Tooltip pairing
 *  for dense console rows). */
export function TitleWithTips({ title, tips, className }: { title: ReactNode; tips: ReactNode; className?: string }) {
  return (
    <span
      className={cn("group inline-flex items-center gap-1.5", className)}
      title={typeof tips === "string" ? tips : undefined}
    >
      <span className="text-sm font-medium text-ink">{title}</span>
      <Info aria-hidden="true" className="size-3.5 text-ink-3" />
    </span>
  );
}

/** PageSkeleton: the console page ghost — header bar + a stat row + a
 *  panel block, shimmer face. */
export function PageSkeleton({ className }: { className?: string }) {
  return (
    <div aria-busy="true" className={cn("space-y-6", className)}>
      <div className="space-y-2">
        <div className="zjs-skeleton h-3 w-24 rounded" />
        <div className="zjs-skeleton h-8 w-64 rounded-lg" />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div className="zjs-skeleton h-20 rounded-card" key={i} />
        ))}
      </div>
      <div className="zjs-skeleton h-64 rounded-card" />
    </div>
  );
}

/** ConsoleShell: the admin page shell — fixed sidebar rail + content
 *  column; the rail folds below lg (render it yourself there). */
export function ConsoleShell({
  nav,
  activeId,
  children,
  className,
  as = "main",
  label,
}: {
  nav: readonly SideNavItem[];
  activeId?: string;
  children: ReactNode;
  className?: string;
  /** Content element tag — pass "div" when rendered inside AppShell's <main> */
  as?: "main" | "div";
  /** Sidebar accessible label (defaults to the package nav catalog label) */
  label?: string;
}) {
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
