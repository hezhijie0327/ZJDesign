import { ChevronLeft, ChevronRight } from "lucide-react";

import { useZjT } from "../../i18n/index.ts";
import { cn, OUTLINE_PILL, PAGER_BTN, PAGER_BTN_ON } from "../../styles/index.ts";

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
  return (
    <nav aria-label={t.nav} className={cn("flex flex-wrap items-center justify-center gap-1.5", className)}>
      {hasPrev ? (
        <button
          aria-label={t.prev}
          className={cn(OUTLINE_PILL, "h-9 bg-surface py-0 hover:border-accent hover:text-accent")}
          onClick={() => onPage(page - 1)}
          type="button"
        >
          <ChevronLeft aria-hidden="true" className="size-3.5" />
          <span className="hidden sm:inline">{t.prev}</span>
        </button>
      ) : null}
      {visible.map((n) => (
        <button
          aria-current={n === page ? "page" : undefined}
          className={cn(
            PAGER_BTN,
            "size-9",
            n === page
              ? PAGER_BTN_ON
              : "border border-line bg-surface text-ink-2 hover:border-accent hover:text-accent",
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
        <button
          aria-label={t.next}
          className={cn(OUTLINE_PILL, "h-9 bg-surface py-0 hover:border-accent hover:text-accent")}
          onClick={() => onPage(page + 1)}
          type="button"
        >
          <span className="hidden sm:inline">{t.next}</span>
          <ChevronRight aria-hidden="true" className="size-3.5" />
        </button>
      ) : null}
    </nav>
  );
}
