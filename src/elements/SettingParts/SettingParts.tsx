import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { ROW_LABEL } from "../../atoms/Kbd/index.ts";
import { useZjT } from "../../i18n/index.ts";
import {
  CARD_FLAT,
  cn,
  ICON_TILE_SOFT,
  PAGER_BTN,
  PAGER_BTN_ON,
  PANEL_ROW,
  PANEL_STATE_CHIP,
  STATUS_CHIP,
} from "../../styles/index.ts";

/** The panel furniture shared by the slide-in panels (preferences,
 *  knowledge, stats — the ZJSearch panels, family-wide): sectioned cards,
 *  section bands and the icon-tile setting rows. One source of truth —
 *  tuning a radius or a hover tint here retunes every panel at once. */

function IconTile({ children }: { children: ReactNode }) {
  return <span className={cn(ICON_TILE_SOFT, "size-10 rounded-xl")}>{children}</span>;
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
  return <div className={cn(CARD_FLAT, "divide-y divide-line overflow-hidden animate-fade-up")}>{children}</div>;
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
  const t = useZjT();
  if (pages <= 1) {
    return null;
  }
  const prev = labels?.prev ?? t("previous_page");
  const next = labels?.next ?? t("next_page");
  return (
    <div className="flex items-center justify-center gap-4 py-4 text-[13px] text-ink-3">
      <button
        aria-label={prev}
        className={cn(PAGER_BTN, "text-ink-2 hover:bg-surface-2 hover:text-ink")}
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
        className={cn(PAGER_BTN, "text-ink-2 hover:bg-surface-2 hover:text-ink")}
        disabled={page >= pages - 1}
        onClick={() => onPage(page + 1)}
        type="button"
      >
        <ChevronRight aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}

export interface NumberPagerLabels {
  /** The nav landmark's aria-label (defaults: "Pagination") */
  nav?: string;
  prev?: string;
  next?: string;
}

export interface NumberPagerProps {
  /** The current page — 1-based (server pagination's natural contract,
   *  unlike CompactPager's 0-based client slices) */
  page: number;
  /** Total pages; omit when the backend cannot know it — the window then
   *  slides unbounded and `hasNext` gates the next arrow */
  pages?: number;
  /** Whether more pages exist past `page` (only read when `pages` is
   *  unknown) */
  hasNext?: boolean;
  onPage: (page: number) => void;
  labels?: NumberPagerLabels;
  className?: string;
}

/** The numbered sliding-window pager for server pagination (an 11-page
 *  window that starts sliding after page 5): the outlined prev/next pills
 *  carry their text labels from `sm:` up, the current page reads as the
 *  solid accent circle. Renders nothing while page 1 holds everything. */
export function NumberPager({ page, pages, hasNext, onPage, labels, className }: NumberPagerProps) {
  const hasPrev = page > 1;
  const more = pages !== undefined ? page < pages : (hasNext ?? false);
  const zjT = useZjT();
  if (!hasPrev && !more) {
    return null;
  }
  const t = {
    nav: labels?.nav ?? zjT("pagination.nav"),
    prev: labels?.prev ?? zjT("previous_page"),
    next: labels?.next ?? zjT("next_page"),
  };
  // The window: up to 11 numbered pages containing `page`, clamped to the
  // known total and re-anchored so the far end always fills the window.
  const start = Math.max(1, page - 4);
  const end = Math.min(pages ?? Number.POSITIVE_INFINITY, Math.max(page + 6, start + 10));
  const first = pages !== undefined ? Math.max(1, Math.min(start, end - 10)) : start;
  const visible: number[] = [];
  for (let n = first; n <= end; n += 1) {
    visible.push(n);
  }
  const pageBtn =
    "inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 font-medium text-ink-2 transition-colors hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-40";
  return (
    <nav aria-label={t.nav} className={cn("flex flex-wrap items-center justify-center gap-1.5", className)}>
      {hasPrev ? (
        <button aria-label={t.prev} className={cn(pageBtn, "h-9")} onClick={() => onPage(page - 1)} type="button">
          <ChevronLeft aria-hidden="true" className="size-3.5" />
          <span className="hidden sm:inline">{t.prev}</span>
        </button>
      ) : null}
      {visible.map((n) => (
        <button
          aria-current={n === page ? "page" : undefined}
          className={cn(
            cn(
              PAGER_BTN,
              "size-9",
              n === page
                ? PAGER_BTN_ON
                : "border border-line bg-surface text-ink-2 hover:border-accent hover:text-accent",
            ),
          )}
          key={n}
          onClick={() => {
            if (n !== page) {
              onPage(n);
            }
          }}
          type="button"
        >
          {n}
        </button>
      ))}
      {more ? (
        <button aria-label={t.next} className={cn(pageBtn, "h-9")} onClick={() => onPage(page + 1)} type="button">
          <span className="hidden sm:inline">{t.next}</span>
          <ChevronRight aria-hidden="true" className="size-3.5" />
        </button>
      ) : null}
    </nav>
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

/** How one hardware link reads right now. */
export type StatusTone = "ok" | "pending" | "demo" | "idle" | "danger";

const CHIP_TONE: Record<StatusTone, string> = {
  ok: "border-ok/60 text-ok",
  demo: "border-accent/60 text-accent",
  pending: "text-ink-3",
  idle: "text-ink-3",
  danger: "border-danger/60 text-danger",
};

const DOT_TONE: Record<StatusTone, string> = {
  ok: "bg-ok",
  demo: "bg-accent-strong",
  pending: "bg-warning",
  idle: "bg-line",
  danger: "bg-danger",
};

/** The panel status chip: a dot + text readout of one link's state,
 *  assembled from the family fragments once instead of per row. `compact`
 *  drops to the 11px mono STATUS_CHIP tier for dense readouts (status
 *  strips, card footers) while keeping the same dot language. */
export function StatusChip({
  tone,
  text,
  size = "default",
}: {
  tone: StatusTone;
  text: string;
  size?: "default" | "compact";
}) {
  return (
    <span
      role="img"
      aria-label={text}
      className={cn(size === "compact" ? STATUS_CHIP : PANEL_STATE_CHIP, CHIP_TONE[tone])}
    >
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", DOT_TONE[tone])} />
      {text}
    </span>
  );
}

export interface StatusRowProps {
  label: string;
  tone: StatusTone;
  text: string;
  /** Optional action buttons riding next to the chip. */
  children?: ReactNode;
}

/** A device-panel row: label on the left, status chip + optional actions on
 *  the right (SERIAL / VIDEO / PERMISSIONS rows all share this shape). */
export function StatusRow({ label, tone, text, children }: StatusRowProps) {
  return (
    <div className={PANEL_ROW}>
      <span className={ROW_LABEL}>{label}</span>
      <span className="flex items-center gap-1.5">
        <StatusChip tone={tone} text={text} />
        {children}
      </span>
    </div>
  );
}
