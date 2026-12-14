import { Check } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

export interface StepItem {
  title: ReactNode;
  description?: ReactNode;
}

export interface StepsProps {
  items: readonly StepItem[];
  /** 0-based index of the active step; steps before it render complete */
  current: number;
  className?: string;
}

/** Steps: the numbered waypoint strip — complete steps carry the gold check
 *  disc, the active one the hollow ink ring, pending stay muted; a hairline
 *  connector runs behind the discs. Vertical when narrow (caller switches
 *  via className if needed — default row). */
export function Steps({ items, current, className }: StepsProps) {
  return (
    <ol className={cn("flex flex-col gap-0", className)}>
      {items.map((item, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li className="flex gap-3 pb-6 last:pb-0 sm:gap-4" key={i}>
            <div className="flex flex-col items-center">
              <span
                aria-current={active ? "step" : undefined}
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full border text-control font-medium transition-colors",
                  done && "border-accent-strong bg-accent-strong text-accent-contrast",
                  active && "border-ink bg-surface text-ink",
                  !done && !active && "border-line bg-surface text-ink-3",
                )}
              >
                {done ? <Check aria-hidden="true" className="size-4" /> : i + 1}
              </span>
              {i < items.length - 1 ? (
                <span
                  aria-hidden="true"
                  className={cn("mt-1 w-px flex-1 border-l border-dashed", done ? "border-accent/50" : "border-line")}
                />
              ) : null}
            </div>
            <div className="pb-2 pt-1">
              <p
                className={cn(
                  "text-sm font-medium leading-6",
                  active ? "text-ink" : done ? "text-ink-2" : "text-ink-3",
                )}
              >
                {item.title}
              </p>
              {item.description ? <p className="mt-1 text-xs leading-relaxed text-ink-3">{item.description}</p> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
