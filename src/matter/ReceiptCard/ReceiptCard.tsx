import type { ReactNode } from "react";

import { CARD_TITLE_SM, cn, RECEIPT_LEADER } from "../../styles/index.ts";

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
 *  (`.paper-receipt` carries the sawtooth mask inside an UNCLIPPED outer
 *  `.paper-contour` wrapper so the drop-shadow follows the sawtooth alpha
 *  rather than a rectangular box-shadow), mono line items on dotted leaders,
 *  the bold total, and the in-flow stamp slot at the foot. Everything mono,
 *  the way real receipts print. */
export function ReceiptCard({ title, meta, lines, total, totalLabel, stamp, className }: ReceiptCardProps) {
  return (
    <div className={cn("paper-contour w-fit max-w-full", className)}>
      <article className="paper-receipt relative px-6 py-7 font-mono text-sm text-ink">
        <header className="border-b border-dashed border-line pb-3 text-center">
          <h3 className={cn(CARD_TITLE_SM, "tracking-wide")}>{title}</h3>
          {meta ? <p className="mt-1 text-xs tracking-[0.15em] text-ink-3">{meta}</p> : null}
        </header>
        <dl className="space-y-2.5 py-4">
          {lines.map((line, i) => (
            <div className={cn("flex items-baseline justify-between gap-3", line.muted && "text-ink-3")} key={i}>
              <dt className="min-w-0 max-w-[60%] truncate text-control">{line.label}</dt>
              <span aria-hidden="true" className={RECEIPT_LEADER} />
              <dd className="shrink-0 tabular-nums">{line.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex items-baseline justify-between gap-3 border-t border-dashed border-line pt-3.5">
          <span className="text-control font-medium text-ink">{totalLabel}</span>
          <span className="font-serif text-lg font-bold tabular-nums text-accent">{total}</span>
        </div>
        {stamp ? <div className="mt-5 flex justify-end">{stamp}</div> : null}
      </article>
    </div>
  );
}
