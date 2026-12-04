import type { ReactNode } from "react";

import { CARD, cn, META } from "../../styles/index.ts";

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
      className={cn(CARD, "flex gap-4 p-4", onClick && "cursor-pointer transition-shadow hover:shadow-pop", className)}
      onClick={onClick}
    >
      <div
        aria-hidden="true"
        className="paper-postmark grid size-14 shrink-0 place-items-center rounded-full text-center"
      >
        <span className="leading-none">
          <span className="block font-serif text-lg font-bold text-ink">{day}</span>
          {month ? <span className="block font-mono text-[10px] uppercase text-ink-3">{month}</span> : null}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-medium text-ink">{title}</h3>
        {description ? <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-2">{description}</p> : null}
        {meta ? <div className={cn(META, "mt-2 flex flex-wrap gap-x-3 gap-y-1")}>{meta}</div> : null}
      </div>
    </article>
  );
}
