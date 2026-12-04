import type { ReactNode } from "react";

import { CARD, cn } from "../../styles/index.ts";

export interface ReceiptLine {
  label: ReactNode;
  value: ReactNode;
  muted?: boolean;
}

export interface ReceiptCardProps {
  /** The receipt head (merchant, order id) */
  title: ReactNode;
  /** Mono meta under the title (date, number) */
  meta?: ReactNode;
  lines: readonly ReceiptLine[];
  /** The final total line (bold, accent) */
  total: ReactNode;
  totalLabel?: ReactNode;
  /** The trailing stamp slot (paid badge, seal) */
  stamp?: ReactNode;
  className?: string;
}

/** ReceiptCard: the till receipt — mono dashed line items, the bold total,
 *  and the stamp slot (a paper-postmark "PAID" seal). Everything mono, the
 *  way real receipts print. */
export function ReceiptCard({ title, meta, lines, total, totalLabel, stamp, className }: ReceiptCardProps) {
  return (
    <article className={cn(CARD, "relative p-5 font-mono text-sm", className)}>
      <header className="border-b border-dashed border-line pb-3 text-center">
        <h3 className="font-serif text-base font-bold text-ink">{title}</h3>
        {meta ? <p className="mt-1 text-[11px] text-ink-3">{meta}</p> : null}
      </header>
      <dl className="space-y-2 py-3">
        {lines.map((line, i) => (
          <div className={cn("flex items-baseline justify-between gap-3", line.muted && "text-ink-3")} key={i}>
            <dt className="min-w-0 truncate text-[13px]">{line.label}</dt>
            <dd className="shrink-0 tabular-nums">{line.value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex items-baseline justify-between gap-3 border-t border-dashed border-line pt-3">
        <span className="text-[13px] font-medium text-ink">{totalLabel}</span>
        <span className="text-base font-bold tabular-nums text-accent">{total}</span>
      </div>
      {stamp ? <div className="mt-4 flex justify-end">{stamp}</div> : null}
    </article>
  );
}
