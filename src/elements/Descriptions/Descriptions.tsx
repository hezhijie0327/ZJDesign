import type { ReactNode } from "react";

import { cn } from "../../styles/cn.ts";

export interface DescriptionsItem {
  label: ReactNode;
  value: ReactNode;
}

export interface DescriptionsProps {
  items: readonly DescriptionsItem[];
  /** Columns at sm+ (default 2) */
  columns?: 1 | 2 | 3;
  /** Bordered grid (default on — the ledger look) */
  bordered?: boolean;
  className?: string;
}

/** Descriptions: the key–value ledger — label column muted, value column
 *  ink, on a hairline grid. Column tiers key off the container (`@sm` / `@lg`)
 *  the ledger actually gets, and row hairlines use column-aware `nth-child`
 *  first-row resets instead of `divide-y` + `i % 2` (which sliced a hairline
 *  across half the first row and used physical `border-l`). Logical
 *  `text-end` / `text-start` only. */
export function Descriptions({ items, columns = 2, bordered = true, className }: DescriptionsProps) {
  const firstRowReset =
    columns === 1
      ? "[&>*:first-child]:border-t-0"
      : columns === 2
        ? "@sm:[&>*:nth-child(-n+2)]:border-t-0 [&>*:first-child]:border-t-0"
        : "@sm:[&>*:nth-child(-n+2)]:border-t-0 @lg:[&>*:nth-child(-n+3)]:border-t-0 [&>*:first-child]:border-t-0";

  // `@container` sits on the outer w-full block, never on `<dl>` itself: an inline-size
  // query container's own intrinsic inline size is 0, which collapsed flex-item `<dl>`
  // to width 0 while its columns overflowed (and left `<dd>` querying a 0px container).
  return (
    <div className="w-full min-w-0 @container">
      <dl
        className={cn(
          "grid grid-cols-1 gap-x-8",
          columns === 1 && "grid-cols-1",
          columns === 2 && "@sm:grid-cols-2",
          columns === 3 && "@sm:grid-cols-2 @lg:grid-cols-3",
          bordered && "overflow-hidden rounded-xl border border-line",
          bordered ? firstRowReset : "gap-y-3",
          className,
        )}
      >
        {items.map((item, i) => (
          <div
            className={cn("flex min-w-0 items-baseline gap-3 px-4 py-2.5", bordered && "border-t border-line/70")}
            key={i}
          >
            <dt className="shrink-0 text-xs text-ink-3">{item.label}</dt>
            <dd className="min-w-0 flex-1 break-words text-end text-sm text-ink @sm:text-start">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
