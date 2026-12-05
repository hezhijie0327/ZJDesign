import type { ReactNode } from "react";

import { cn, RECEIPT_LEADER } from "../../styles/index.ts";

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

/** ReceiptCard: the till receipt — the punched serrated paper IS the card
 *  (paper-receipt carries the shape; a till slip never sits in a frame),
 *  mono line items on dotted leaders, the bold total, and the stamp slot
 *  (a paper-postmark "PAID" seal). Everything mono, the way real receipts
 *  print. */
export function ReceiptCard({ title, meta, lines, total, totalLabel, stamp, className }: ReceiptCardProps) {
  return (
    <article className={cn("w-fit font-mono text-sm drop-shadow-[0_10px_18px_rgb(0_0_0/0.08)]", className)}>
      <div className="paper-receipt relative px-6 py-7">
        <header className="border-b border-dashed border-line pb-3 text-center">
          <h3 className="font-serif text-base font-bold tracking-wide text-ink">{title}</h3>
          {meta ? <p className="mt-1 text-[11px] tracking-[0.15em] text-ink-3">{meta}</p> : null}
        </header>
        <dl className="space-y-2.5 py-4">
          {lines.map((line, i) => (
            <div className={cn("flex items-baseline justify-between gap-3", line.muted && "text-ink-3")} key={i}>
              <dt className="min-w-0 max-w-[60%] truncate text-[13px]">{line.label}</dt>
              <span aria-hidden="true" className={RECEIPT_LEADER} />
              <dd className="shrink-0 tabular-nums">{line.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex items-baseline justify-between gap-3 border-t border-dashed border-line pt-3.5">
          <span className="text-[13px] font-medium text-ink">{totalLabel}</span>
          <span className="font-serif text-lg font-bold tabular-nums text-accent">{total}</span>
        </div>
        {stamp ? (
          <div className="mt-5 flex rotate-[-4deg] justify-end transition-transform duration-300 hover:rotate-0">
            {stamp}
          </div>
        ) : null}
      </div>
    </article>
  );
}
