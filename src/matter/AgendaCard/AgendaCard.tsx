import type { ReactNode } from "react";

import { cn } from "../../styles/cn.ts";
import { CARD, CARD_TITLE } from "../../styles/fragments.ts";

export interface AgendaSlot {
  /** The time cell (mono): "09:00" */
  time: ReactNode;
  title: ReactNode;
  /** The muted second line */
  description?: ReactNode;
  /** Extra chips (room, track) */
  meta?: ReactNode;
  /** Current slot (gold face) */
  active?: boolean;
  /** Past slot (muted) */
  past?: boolean;
}

export interface AgendaCardProps {
  title?: ReactNode;
  slots: readonly AgendaSlot[];
  className?: string;
}

/** AgendaCard: the day schedule — mono time gutter, title rows, the active
 *  slot on the accent-soft ground. The program face. */
export function AgendaCard({ title, slots, className }: AgendaCardProps) {
  return (
    <article className={cn(CARD, "overflow-hidden", className)}>
      {title ? <h3 className={cn("border-b border-line/70 px-5 py-3", CARD_TITLE)}>{title}</h3> : null}
      <ul className="divide-y divide-line/60">
        {slots.map((slot, i) => (
          <li
            className={cn(
              "relative flex gap-4 px-5 py-3 transition-colors dur-base ease-standard",
              slot.active && "bg-accent-soft",
            )}
            key={i}
          >
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-y-0 start-0 w-0.5 origin-center bg-accent transition-[scale,opacity] dur-base ease-standard",
                slot.active ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0",
              )}
            />
            <span
              className={cn(
                "w-12 shrink-0 pt-0.5 font-mono text-xs tabular-nums transition-colors dur-base ease-standard",
                slot.active ? "font-medium text-accent" : "text-ink-3",
              )}
            >
              {slot.time}
            </span>
            <div className="min-w-0 flex-1">
              <p
                className={cn(
                  "text-sm font-medium transition-colors dur-base ease-standard",
                  slot.active ? "text-accent" : slot.past ? "text-ink-3" : "text-ink",
                )}
              >
                {slot.title}
              </p>
              {slot.description ? (
                <p className={cn("mt-0.5 text-xs leading-relaxed", slot.past ? "text-ink-3" : "text-ink-2")}>
                  {slot.description}
                </p>
              ) : null}
              {slot.meta ? <div className="mt-1.5 flex flex-wrap gap-1.5">{slot.meta}</div> : null}
            </div>
          </li>
        ))}
      </ul>
    </article>
  );
}
