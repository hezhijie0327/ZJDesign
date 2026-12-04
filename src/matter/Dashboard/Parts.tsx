import { Info } from "lucide-react";
import type { ReactNode } from "react";
import type { SideNavItem } from "../../elements/SideNav/index.ts";
import { SideNav } from "../../elements/SideNav/index.ts";
import { reducedMotion } from "../../hooks/index.ts";
import { CARD_FLAT, cn, EYEBROW, META } from "../../styles/index.ts";

/** The dashboard/console furniture family (lobe's dashboard tier, paper
 *  redrawn): the page-shell pieces an admin surface composes from. */

/** Surface: the flat page-panel (CARD_FLAT face) — the console section
 *  ground; compose header rows and grids inside it. */
export function Surface({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn(CARD_FLAT, "p-5", className)}>{children}</section>;
}

/** PageHeader: the console page head — eyebrow, serif title, one muted
 *  line, trailing actions. */
export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("flex flex-wrap items-end justify-between gap-3", className)}>
      <div className="min-w-0">
        {eyebrow ? <p className={cn(EYEBROW, "mb-1")}>{eyebrow}</p> : null}
        <h1 className="font-serif text-2xl font-black text-ink">{title}</h1>
        {description ? <p className="mt-1 max-w-2xl text-sm text-ink-2">{description}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </header>
  );
}

/** PageTabs: the page-scoped tab strip (underline language, not pills). */
export function PageTabs({
  tabs,
  value,
  onValueChange,
  className,
}: {
  tabs: readonly { key: string; label: ReactNode }[];
  value: string;
  onValueChange?: (key: string) => void;
  className?: string;
}) {
  return (
    <div className={cn("flex gap-5 border-b border-line", className)} role="tablist">
      {tabs.map((tab) => {
        const on = tab.key === value;
        return (
          <button
            aria-selected={on}
            className={cn(
              "-mb-px border-b-2 px-1 pb-2.5 text-[13px] transition-colors",
              on ? "border-accent-strong font-medium text-ink" : "border-transparent text-ink-3 hover:text-ink",
            )}
            key={tab.key}
            onClick={() => onValueChange?.(tab.key)}
            role="tab"
            type="button"
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

/** RouteProgress: the route-change loading hairline — a fixed 2px accent
 *  bar at the very top, driven by the host's pending flag. */
export function RouteProgress({ pending, className }: { pending: boolean; className?: string }) {
  if (!pending) return null;
  return (
    <div
      aria-hidden="true"
      className={cn("fixed inset-x-0 top-0 z-50 h-0.5 overflow-hidden bg-transparent", className)}
      role="progressbar"
    >
      <div
        className="h-full w-1/3 animate-progress rounded-full bg-accent-strong"
        style={reducedMotion() ? { width: "100%" } : undefined}
      />
    </div>
  );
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
          <div className="zjs-skeleton h-20 rounded-xl" key={i} />
        ))}
      </div>
      <div className="zjs-skeleton h-64 rounded-2xl" />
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
}: {
  nav: readonly SideNavItem[];
  activeId?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto flex w-full max-w-7xl gap-8 px-4 py-8", className)}>
      <aside className="sticky top-8 hidden w-56 shrink-0 lg:block">
        <SideNav items={nav} activeId={activeId} label="console" />
      </aside>
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
