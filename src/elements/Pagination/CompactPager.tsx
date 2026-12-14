import { ChevronLeft, ChevronRight } from "lucide-react";

import { useZjT } from "../../i18n/index.ts";
import { cn, PAGER_BTN } from "../../styles/index.ts";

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
    <div className="flex items-center justify-center gap-4 py-4 text-control text-ink-3">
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
