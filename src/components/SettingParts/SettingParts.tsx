import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

/** The panel furniture shared by the slide-in panels (preferences,
 *  knowledge, stats — the ZJSearch panels, family-wide): sectioned cards,
 *  section bands and the icon-tile setting rows. One source of truth —
 *  tuning a radius or a hover tint here retunes every panel at once. */

function IconTile({ children }: { children: ReactNode }) {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">{children}</span>
  );
}

export interface SettingRowProps {
  icon: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** The right-side control (or the stacked content below the row) */
  children?: ReactNode;
  /** Stack the control under the title (mobile rows) */
  stacked?: boolean;
}

/** One settings row: icon tile + title/description on the left, control on
 *  the right. */
export function SettingRow({ icon, title, description, children, stacked }: SettingRowProps) {
  if (stacked) {
    return (
      <div className="px-5 py-5 transition-colors hover:bg-surface-2/40 sm:px-6">
        <div className="flex items-center gap-4">
          <IconTile>{icon}</IconTile>
          <div className="min-w-0">
            <p className="text-sm font-medium text-ink">{title}</p>
            {description ? <p className="mt-0.5 text-xs leading-relaxed text-ink-3">{description}</p> : null}
          </div>
        </div>
        {children ? <div className="mt-4 sm:ps-14">{children}</div> : null}
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-3 px-5 py-5 transition-colors hover:bg-surface-2/40 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-6">
      <div className="flex min-w-0 items-center gap-4">
        <IconTile>{icon}</IconTile>
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink">{title}</p>
          {description ? <p className="mt-0.5 text-xs leading-relaxed text-ink-3">{description}</p> : null}
        </div>
      </div>
      {children ? <div className="shrink-0">{children}</div> : null}
    </div>
  );
}

/** The sectioned card: divide-y rows inside one rounded surface. */
export function SettingsCard({ children }: { children: ReactNode }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface animate-fade-up">
      {children}
    </div>
  );
}

export interface CompactPagerProps {
  onPage: (page: number) => void;
  page: number;
  pages: number;
  /** Accessible labels for the chevrons (defaults: Previous / Next) */
  labels?: { prev?: string; next?: string };
}

/** The compact slice pager for client-side lists (per-kind listings): a
 *  chevron circle pair around an n / m readout — renders nothing while one
 *  page holds everything. */
export function CompactPager({ onPage, page, pages, labels }: CompactPagerProps) {
  if (pages <= 1) {
    return null;
  }
  const prev = labels?.prev ?? "Previous";
  const next = labels?.next ?? "Next";
  return (
    <div className="flex items-center justify-center gap-4 py-4 text-[13px] text-ink-3">
      <button
        aria-label={prev}
        className="grid size-8 place-items-center rounded-full transition-colors hover:bg-surface-2 hover:text-ink disabled:opacity-40"
        disabled={page === 0}
        onClick={() => onPage(page - 1)}
        type="button"
      >
        <ChevronLeft aria-hidden="true" className="size-4" />
      </button>
      <span className="font-mono text-xs tabular-nums">
        {page + 1} / {pages}
      </span>
      <button
        aria-label={next}
        className="grid size-8 place-items-center rounded-full transition-colors hover:bg-surface-2 hover:text-ink disabled:opacity-40"
        disabled={page >= pages - 1}
        onClick={() => onPage(page + 1)}
        type="button"
      >
        <ChevronRight aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}

export interface SectionLabelProps {
  label: string;
  /** Right-side slot (a "manage all" link, a toggle) */
  actions?: ReactNode;
}

/** Section header inside a SettingsCard — the card's divide-y draws the
 *  separators, so a fragment of header + rows works as one group. */
export function SectionLabel({ actions, label }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-2 bg-surface-2/60 px-5 py-2.5 sm:px-6">
      <p className="min-w-0 flex-1 text-xs font-medium text-ink-3">{label}</p>
      {actions}
    </div>
  );
}

/** The search panels' name for SettingsCard. */
export { SettingsCard as Card } from "./SettingParts.tsx";
