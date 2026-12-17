import { ChevronLeft, ChevronRight } from "lucide-react";
import { useZjT } from "../../i18n/index.ts";
import { cn, META, OUTLINE_PILL, PAGER_BTN, PAGER_BTN_ON } from "../../styles/index.ts";

export interface PaginationLabels {
  prev?: string;
  next?: string;
}

export interface PaginationProps {
  /** 1-based current page */
  page: number;
  /** Total pages; omit when the backend cannot know it — the window then
   *  slides unbounded and `hasNext` gates the next arrow */
  pageCount?: number;
  /** Whether more pages exist past `page` (only read when `pageCount` is
   *  unknown — server pagination's contract) */
  hasNext?: boolean;
  onPageChange?: (page: number) => void;
  /** How many numeric buttons flank the current page before collapsing
   *  (the known-total ellipsis window) */
  siblings?: number;
  /** "compact" (default — chevron arrows, the data-panel face) or
   *  "labeled" (outlined prev/next pills carrying their text labels from
   *  `sm:` up, the server-pager face) */
  variant?: "compact" | "labeled";
  labels?: PaginationLabels;
  className?: string;
  /** Accessible nav label */
  label?: string;
}

/** The one pager: numbers collapsed with ellipses when the total is known
 *  (`1 … 4 5 6 … 20`), an 11-page sliding window when it is not. The
 *  current page wears the gold pill; the compact face rides disabled
 *  chevrons, the labeled face outlined text pills. Renders nothing while
 *  page 1 holds everything. */
export function Pagination({
  page,
  pageCount,
  hasNext,
  onPageChange,
  siblings = 1,
  variant = "compact",
  labels,
  className,
  label,
}: PaginationProps) {
  const t = useZjT();
  const known = pageCount !== undefined;
  const hasPrev = page > 1;
  const more = known ? page < pageCount : (hasNext ?? false);
  if (known ? pageCount <= 1 : !hasPrev && !more) {
    return null;
  }
  const nav = label ?? t("pagination.nav");
  const prev = labels?.prev ?? t("previous_page");
  const next = labels?.next ?? t("next_page");

  // The page list: the ellipsis collapse when the total is known, the
  // 11-page window (re-anchored so the far end fills) when it is not.
  const pages: (number | "gap")[] = [];
  if (known) {
    const window = 2 * siblings + 1;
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
  } else {
    const start = Math.max(1, page - 4);
    const end = Math.max(page + 6, start + 10);
    for (let n = start; n <= end; n += 1) pages.push(n);
  }

  if (variant === "labeled") {
    return (
      <nav aria-label={nav} className={cn("flex flex-wrap items-center justify-center gap-1.5", className)}>
        {hasPrev ? (
          <button
            aria-label={prev}
            className={cn(OUTLINE_PILL, "h-9 bg-surface py-0 hover:border-accent hover:text-accent")}
            onClick={() => onPageChange?.(page - 1)}
            type="button"
          >
            <ChevronLeft aria-hidden="true" className="size-3.5" />
            <span className="hidden sm:inline">{prev}</span>
          </button>
        ) : null}
        {pages.map((p, i) =>
          p === "gap" ? (
            <span aria-hidden="true" className={cn(META, "px-1")} key={`gap-${i}`}>
              …
            </span>
          ) : (
            <button
              aria-current={p === page ? "page" : undefined}
              className={cn(
                PAGER_BTN,
                "size-9",
                p === page
                  ? PAGER_BTN_ON
                  : "border border-line bg-surface text-ink-2 hover:border-accent hover:text-accent",
              )}
              key={p}
              onClick={() => {
                if (p !== page) {
                  onPageChange?.(p);
                }
              }}
              type="button"
            >
              {p}
            </button>
          ),
        )}
        {more ? (
          <button
            aria-label={next}
            className={cn(OUTLINE_PILL, "h-9 bg-surface py-0 hover:border-accent hover:text-accent")}
            onClick={() => onPageChange?.(page + 1)}
            type="button"
          >
            <span className="hidden sm:inline">{next}</span>
            <ChevronRight aria-hidden="true" className="size-3.5" />
          </button>
        ) : null}
      </nav>
    );
  }
  return (
    <nav aria-label={nav} className={cn("flex flex-wrap items-center gap-1", className)}>
      <button
        aria-label={prev}
        className={cn(PAGER_BTN, "text-ink-2 hover:bg-surface-2 hover:text-ink")}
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
            className={cn(PAGER_BTN, p === page ? PAGER_BTN_ON : "text-ink-2 hover:bg-surface-2 hover:text-ink")}
            key={p}
            onClick={() => onPageChange?.(p)}
            type="button"
          >
            {p}
          </button>
        ),
      )}
      <button
        aria-label={next}
        className={cn(PAGER_BTN, "text-ink-2 hover:bg-surface-2 hover:text-ink")}
        disabled={known ? page >= pageCount : !more}
        onClick={() => onPageChange?.(page + 1)}
        type="button"
      >
        <ChevronRight aria-hidden="true" className="size-4" />
      </button>
    </nav>
  );
}
