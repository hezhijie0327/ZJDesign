import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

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
 *  ink, on a hairline grid. The document/fact-sheet face. Column tiers key
 *  off the container the ledger actually gets (it embeds inside cards,
 *  sheets and split panes), not the viewport. */
export function Descriptions({ items, columns = 2, bordered = true, className }: DescriptionsProps) {
  return (
    <dl
      className={cn(
        "@container grid gap-x-8",
        columns === 1 && "grid-cols-1",
        columns === 2 && "@sm:grid-cols-2",
        columns === 3 && "@sm:grid-cols-2 @lg:grid-cols-3",
        bordered && "overflow-hidden rounded-xl border border-line",
        bordered ? "divide-y divide-line/70" : "gap-y-3",
        className,
      )}
    >
      {items.map((item, i) => (
        <div
          className={cn(
            "flex items-baseline gap-3 px-4 py-2.5",
            bordered && i % 2 === 1 && "@sm:border-l @sm:border-line/70",
          )}
          key={i}
        >
          <dt className="shrink-0 text-xs text-ink-3">{item.label}</dt>
          <dd className="min-w-0 flex-1 text-right text-sm text-ink @sm:text-left">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
