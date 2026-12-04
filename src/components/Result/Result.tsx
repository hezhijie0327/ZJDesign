import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

export interface ResultProps {
  /** The leading visual (icon disc, illustration slot) */
  icon?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  /** The trailing actions row */
  actions?: ReactNode;
  /** Render the full-height centered page face (the 404 composition) */
  full?: boolean;
  className?: string;
}

/** Result: the outcome face — icon disc, headline, one muted line, ONE
 *  action row. The family empty/composition language (EmptyState is the
 *  list-empty sibling; Result carries explicit outcomes: errors, gates,
 *  done states). */
export function Result({ icon, title, subtitle, actions, full, className }: ResultProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center text-center", full && "min-h-[50vh]", className)}>
      {icon ? (
        <div className="mb-4 grid size-14 place-items-center rounded-full bg-accent-soft text-accent [&>svg]:size-7">
          {icon}
        </div>
      ) : null}
      <h2 className="font-serif text-xl font-bold text-ink">{title}</h2>
      {subtitle ? <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-2">{subtitle}</p> : null}
      {actions ? <div className="mt-6 flex flex-wrap items-center justify-center gap-3">{actions}</div> : null}
    </div>
  );
}
