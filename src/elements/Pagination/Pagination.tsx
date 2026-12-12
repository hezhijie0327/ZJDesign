import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn, META, PAGER_BTN, PAGER_BTN_ON } from "../../styles/index.ts";

export interface PaginationProps {
  /** 1-based current page */
  page: number;
  pageCount: number;
  onPageChange?: (page: number) => void;
  /** How many numeric buttons flank the current page before collapsing */
  siblings?: number;
  className?: string;
  /** Accessible nav label */
  label?: string;
}

/** Page numbers collapsed with ellipses when long: `1 … 4 5 6 … 20`. The
 *  current page wears the gold pill; arrows ride the disabled contract. */
export function Pagination({ page, pageCount, onPageChange, siblings = 1, className, label }: PaginationProps) {
  const t = useZjT();
  if (pageCount <= 1) return null;
  const window = 2 * siblings + 1;
  const pages: (number | "gap")[] = [];
  if (pageCount <= window + 4) {
    for (let n = 1; n <= pageCount; n++) pages.push(n);
  } else {
    const lo = Math.max(2, page - siblings);
    const hi = Math.min(pageCount - 1, page + siblings);
    pages.push(1);
    if (lo > 2) pages.push("gap");
    for (let n = lo; n <= hi; n++) pages.push(n);
    if (hi < pageCount - 1) pages.push("gap");
    pages.push(pageCount);
  }
  const btn = PAGER_BTN;
  return (
    <nav aria-label={label ?? t("pagination.nav")} className={cn("flex flex-wrap items-center gap-1", className)}>
      <button
        aria-label={t("previous_page")}
        className={cn(btn, "text-ink-2 hover:bg-surface-2 hover:text-ink")}
        disabled={page <= 1}
        onClick={() => onPageChange?.(page - 1)}
        type="button"
      >
        <ChevronLeft aria-hidden="true" className="size-4" />
      </button>
      {pages.map((p, i) =>
        p === "gap" ? (
          <span aria-hidden="true" className={cn(META, "px-1")} key={`gap-${i}`}>
            …
          </span>
        ) : (
          <button
            aria-current={p === page ? "page" : undefined}
            className={cn(btn, p === page ? PAGER_BTN_ON : "text-ink-2 hover:bg-surface-2 hover:text-ink")}
            key={p}
            onClick={() => onPageChange?.(p)}
            type="button"
          >
            {p}
          </button>
        ),
      )}
      <button
        aria-label={t("next_page")}
        className={cn(btn, "text-ink-2 hover:bg-surface-2 hover:text-ink")}
        disabled={page >= pageCount}
        onClick={() => onPageChange?.(page + 1)}
        type="button"
      >
        <ChevronRight aria-hidden="true" className="size-4" />
      </button>
    </nav>
  );
}

import { useZjT } from "../../i18n/index.ts";
