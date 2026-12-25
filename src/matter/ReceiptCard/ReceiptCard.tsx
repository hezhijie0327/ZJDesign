import type { ReactNode } from "react";

import { Tape } from "../../atoms/Tape/Tape.tsx";
import type { PaperTapeProps } from "../../elements/PaperSheet/PaperSheet.tsx";
import { cn } from "../../styles/cn.ts";
import { CARD_TITLE_SM, RECEIPT_LEADER } from "../../styles/fragments.ts";

export interface ReceiptLine {
  label: ReactNode;
  value: ReactNode;
  muted?: boolean;
  /** Optional leading slot before the label (item thumbnail, icon); rows
   *  carrying a leading slot centre-align instead of baseline-aligning */
  leading?: ReactNode;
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
  /** Optional mono note on the left of the stamp row (ticket serial / no.) */
  stampNote?: ReactNode;
  /** Optional washi Tape pressed over the receipt's top edge — rendered as a
   *  SIBLING of `.paper-contour` inside one outer relative group so the
   *  sawtooth mask never cuts the tape; omitted keeps the bare contour root */
  tape?: PaperTapeProps;
  className?: string;
}

/** ReceiptCard: the till receipt — the punched serrated paper IS the card
 *  (`.paper-receipt` carries the sawtooth mask inside an UNCLIPPED outer
 *  `.paper-contour` wrapper so the drop-shadow follows the sawtooth alpha
 *  rather than a rectangular box-shadow), mono line items on dotted leaders,
 *  the bold total, and the in-flow stamp slot at the foot. Everything mono,
 *  the way real receipts print. */
export function ReceiptCard({
  className,
  lines,
  meta,
  stamp,
  stampNote,
  tape,
  title,
  total,
  totalLabel,
}: ReceiptCardProps) {
  const sheet = (
    <div className={cn("paper-contour max-w-full", tape ? "w-full" : cn("w-fit", className))}>
      <article className="paper-receipt relative px-6 py-7 font-mono text-sm text-ink">
        <header className="border-b border-dashed border-line pb-3 text-center">
          <h3 className={cn(CARD_TITLE_SM, "tracking-wide")}>{title}</h3>
          {meta ? <p className="mt-1 text-xs tracking-[0.15em] text-ink-3">{meta}</p> : null}
        </header>
        <dl className="space-y-2.5 py-4">
          {lines.map((line, i) => (
            <div
              className={cn(
                "flex justify-between gap-3",
                line.leading ? "items-center" : "items-baseline",
                line.muted && "text-ink-3",
              )}
              key={i}
            >
              {line.leading ? <span className="shrink-0">{line.leading}</span> : null}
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
        {stamp || stampNote ? (
          <div className={cn("mt-5 flex", stampNote ? "items-center justify-between gap-3" : "justify-end")}>
            {stampNote ? <span className="font-mono text-xs tracking-wider text-ink-3">{stampNote}</span> : null}
            {stamp}
          </div>
        ) : null}
      </article>
    </div>
  );

  if (!tape) {
    return sheet;
  }
  return (
    <div className={cn("relative w-full", className)}>
      <Tape className={cn("w-28 bg-accent-soft/80", tape.className)} corner={tape.corner} seed={tape.seed} />
      {sheet}
    </div>
  );
}
