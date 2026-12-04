import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

export interface ChartFrameProps {
  /** Chart title (serif, the card head) */
  title: ReactNode;
  /** Muted subtitle line (units, period) */
  subtitle?: ReactNode;
  /** The chart body (any of the chart components) */
  children: ReactNode;
  /** Footer meta (source, as-of) */
  footer?: ReactNode;
  /** Right-aligned head slot (Legend, actions) */
  extra?: ReactNode;
  className?: string;
}

/** ChartFrame: the chart card shell — head row (title + subtitle + extra
 *  slot), body, footer meta. Every chart presentation rides the CARD face
 *  with one consistent rhythm. */
export function ChartFrame({ title, subtitle, children, footer, extra, className }: ChartFrameProps) {
  return (
    <figure className={cn("rounded-2xl border border-line bg-surface p-5 shadow-card", className)}>
      <figcaption className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-serif text-base font-bold text-ink">{title}</h3>
          {subtitle ? <p className="mt-0.5 text-xs text-ink-3">{subtitle}</p> : null}
        </div>
        {extra}
      </figcaption>
      {children}
      {footer ? <p className="mt-3 border-t border-line/60 pt-2 font-mono text-[11px] text-ink-3">{footer}</p> : null}
    </figure>
  );
}
