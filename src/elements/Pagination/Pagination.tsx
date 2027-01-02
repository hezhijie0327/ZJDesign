import { ChevronLeft, ChevronRight } from "lucide-react";
import type { MouseEvent, ReactNode } from "react";
import { BareLink } from "../../atoms/BareLink/BareLink.tsx";
import { Button } from "../../atoms/Button/Button.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { META, OUTLINE_PILL, PAGER_BTN, PAGER_BTN_ON } from "../../styles/fragments.ts";

export interface PaginationLabels {
  prev?: string;
  next?: string;
}

export interface PaginationProps {
  /** 1-based current page */
  page: number;
  /** Total pages; omit when the backend cannot know it — the window then
   *  shows only known past neighbours plus page + 1 when `hasNext` */
  pageCount?: number;
  /** Whether more pages exist past `page` (only read when `pageCount` is
   *  unknown — server pagination's contract) */
  hasNext?: boolean;
  onPageChange?: (page: number) => void;
  /** Optional link builder (e.g. GET search pages): items render `<a href>`
   *  so users can open pages in new tabs; plain left clicks still call
   *  `onPageChange` for SPA navigation */
  hrefFor?: (page: number) => string;
  /** How many numeric buttons flank the current page before collapsing
   *  (the known-total ellipsis window) */
  siblings?: number;
  /** "compact" (default — numbered window with chevrons, the data-panel face),
   *  "labeled" (outlined prev/next pills carrying their text labels from
   *  `sm:` up, the server-pager face), or "arrows" (chevron circle pair around
   *  an `n / m` mono readout — the client slice pager face) */
  variant?: "compact" | "labeled" | "arrows";
  labels?: PaginationLabels;
  className?: string;
  /** Accessible nav label */
  label?: string;
}

interface PagerItemProps {
  target: number;
  hrefFor?: (page: number) => string;
  onSelect?: (page: number) => void;
  current?: boolean;
  disabled?: boolean;
  className: string;
  ariaLabel?: string;
  children: ReactNode;
}

/** One pager item: a real `<a href>` when `hrefFor` is supplied (plain
 *  clicks intercepted for SPA navigation, modifier clicks left to the
 *  browser), otherwise a `<button>`. */
function PagerItem({ target, hrefFor, onSelect, current, disabled, className, ariaLabel, children }: PagerItemProps) {
  if (hrefFor) {
    if (disabled) {
      return (
        <span aria-disabled="true" aria-label={ariaLabel} className={cn(className, "pointer-events-none opacity-40")}>
          {children}
        </span>
      );
    }
    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
      event.preventDefault();
      if (!current) {
        onSelect?.(target);
      }
    };
    return (
      <BareLink
        aria-current={current ? "page" : undefined}
        aria-label={ariaLabel}
        className={className}
        href={hrefFor(target)}
        onClick={handleClick}
      >
        {children}
      </BareLink>
    );
  }
  return (
    <Button
      variant="bare"
      aria-current={current ? "page" : undefined}
      aria-label={ariaLabel}
      className={className}
      disabled={disabled}
      onClick={() => {
        if (!current && !disabled) {
          onSelect?.(target);
        }
      }}
      type="button"
    >
      {children}
    </Button>
  );
}

/** The one pager: numbers collapsed with ellipses when the total is known
 *  (`1 … 4 5 6 … 20`); when it is not, only VERIFIED neighbours render —
 *  past pages down to `max(1, page - 4)` and `page + 1` only while
 *  `hasNext` is true, never speculative future numbers. The current page
 *  wears the gold disc; `hrefFor` upgrades items to crawlable/openable
 *  links. Renders nothing while page 1 holds everything. */
export function Pagination({
  page,
  pageCount,
  hasNext,
  onPageChange,
  hrefFor,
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

  // The page list: the ellipsis collapse when the total is known; bounded
  // by what is actually known when it is not.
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
    const end = more ? page + 1 : page;
    if (start > 2) {
      pages.push(1);
      pages.push("gap");
    } else if (start === 2) {
      pages.push(1);
    }
    for (let n = start; n <= end; n += 1) pages.push(n);
  }

  // ONE numeric-cell core shared by compact and labeled: constant border box
  // (no layout shift when `current` fills or hover draws a hairline) and the
  // same amber disc fill; variants differ only in diameter and resting rim.
  const renderPageCell = (p: number | "gap", i: number) =>
    p === "gap" ? (
      <span aria-hidden="true" className={cn(META, "px-1")} key={`gap-${i}`}>
        …
      </span>
    ) : (
      <PagerItem
        ariaLabel={`${p}`}
        className={cn(
          PAGER_BTN,
          "border tabular-nums",
          variant === "labeled" && "size-9",
          p === page
            ? cn(PAGER_BTN_ON, "border-accent-strong")
            : variant === "labeled"
              ? "border-line bg-surface text-ink-2 hover:border-accent hover:text-accent"
              : "border-transparent text-ink-2 hover:border-line hover:bg-surface-2 hover:text-ink",
        )}
        current={p === page}
        hrefFor={hrefFor}
        key={p}
        onSelect={onPageChange}
        target={p}
      >
        {p}
      </PagerItem>
    );

  if (variant === "arrows") {
    return (
      <nav
        aria-label={nav}
        className={cn("flex items-center justify-center gap-4 py-4 text-control text-ink-3", className)}
      >
        <PagerItem
          ariaLabel={prev}
          className={cn(
            PAGER_BTN,
            "border border-transparent text-ink-2 hover:border-line hover:bg-surface-2 hover:text-ink",
          )}
          disabled={!hasPrev}
          hrefFor={hrefFor}
          onSelect={onPageChange}
          target={page - 1}
        >
          <ChevronLeft aria-hidden="true" className="size-4" />
        </PagerItem>
        <span className="font-mono text-xs tabular-nums">
          {page} / {pageCount ?? "?"}
        </span>
        <PagerItem
          ariaLabel={next}
          className={cn(
            PAGER_BTN,
            "border border-transparent text-ink-2 hover:border-line hover:bg-surface-2 hover:text-ink",
          )}
          disabled={!more}
          hrefFor={hrefFor}
          onSelect={onPageChange}
          target={page + 1}
        >
          <ChevronRight aria-hidden="true" className="size-4" />
        </PagerItem>
      </nav>
    );
  }

  if (variant === "labeled") {
    return (
      <nav aria-label={nav} className={cn("flex flex-wrap items-center justify-center gap-1.5", className)}>
        {hasPrev ? (
          <PagerItem
            className={cn(OUTLINE_PILL, "h-9 bg-surface py-0 hover:border-accent hover:text-accent")}
            hrefFor={hrefFor}
            onSelect={onPageChange}
            target={page - 1}
            ariaLabel={prev}
          >
            <ChevronLeft aria-hidden="true" className="size-3.5" />
            <span className="hidden sm:inline">{prev}</span>
          </PagerItem>
        ) : null}
        {pages.map(renderPageCell)}
        {more ? (
          <PagerItem
            ariaLabel={next}
            className={cn(OUTLINE_PILL, "h-9 bg-surface py-0 hover:border-accent hover:text-accent")}
            hrefFor={hrefFor}
            onSelect={onPageChange}
            target={page + 1}
          >
            <span className="hidden sm:inline">{next}</span>
            <ChevronRight aria-hidden="true" className="size-3.5" />
          </PagerItem>
        ) : null}
      </nav>
    );
  }
  return (
    <nav aria-label={nav} className={cn("flex flex-wrap items-center justify-center gap-1", className)}>
      <PagerItem
        ariaLabel={prev}
        className={cn(
          PAGER_BTN,
          "border border-transparent text-ink-2 hover:border-line hover:bg-surface-2 hover:text-ink",
        )}
        disabled={!hasPrev}
        hrefFor={hrefFor}
        onSelect={onPageChange}
        target={page - 1}
      >
        <ChevronLeft aria-hidden="true" className="size-4" />
      </PagerItem>
      {pages.map(renderPageCell)}
      <PagerItem
        ariaLabel={next}
        className={cn(
          PAGER_BTN,
          "border border-transparent text-ink-2 hover:border-line hover:bg-surface-2 hover:text-ink",
        )}
        disabled={!more}
        hrefFor={hrefFor}
        onSelect={onPageChange}
        target={page + 1}
      >
        <ChevronRight aria-hidden="true" className="size-4" />
      </PagerItem>
    </nav>
  );
}
