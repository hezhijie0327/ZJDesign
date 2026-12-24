import type { ReactNode } from "react";

import { CARD_HOVER_LIFT, CARD_TITLE, cn, META } from "../../styles/index.ts";

export interface EventCardProps {
  /** The day face (the paper-postmark disc): e.g. "24", "DEC" */
  day: ReactNode;
  /** The small month/weekday under the day */
  month?: ReactNode;
  title: ReactNode;
  /** One muted line */
  description?: ReactNode;
  /** Meta chips row (time, place) */
  meta?: ReactNode;
  /** Clicking the whole card */
  onClick?: () => void;
  className?: string;
}

/** EventCard: the calendar-invitation card — a paper-postmark date disc,
 *  title + one-liner, meta chips. The agenda face composed from the atoms. */
export function EventCard({ day, month, title, description, meta, onClick, className }: EventCardProps) {
  return (
    <article
      className={cn(CARD_HOVER_LIFT, "flex gap-4 p-4", onClick && "cursor-pointer", className)}
      onClick={onClick}
    >
      {/* Date disc carries real day/month info — exposed to AT (never aria-hidden) */}
      <div className="paper-postmark size-14 shrink-0 text-center text-ink">
        <span className="leading-none">
          <span className="block font-serif text-lg font-bold text-ink">{day}</span>
          {month ? <span className="mt-0.5 block font-mono text-micro uppercase text-ink-3">{month}</span> : null}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <h3 className={cn(CARD_TITLE, "truncate")}>{title}</h3>
        {description ? <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-2">{description}</p> : null}
        {meta ? <div className={cn(META, "mt-2 flex flex-wrap gap-x-3 gap-y-1")}>{meta}</div> : null}
      </div>
    </article>
  );
}
