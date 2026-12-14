import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

export interface GuideCardProps {
  /** The guide headline */
  title: ReactNode;
  /** The intro line */
  lead?: ReactNode;
  /** Numbered guidance rows */
  steps: readonly ReactNode[];
  className?: string;
}

/** GuideCard: the how-to note on ruled paper — numbered steps over a
 *  .paper-note ground (the family paper language, torn edge). */
export function GuideCard({ title, lead, steps, className }: GuideCardProps) {
  return (
    <article className={cn("paper-note p-6", className)}>
      <h3 className="font-serif text-base font-bold text-ink">{title}</h3>
      {lead ? <p className="mt-1 text-control leading-relaxed text-ink-2">{lead}</p> : null}
      <ol className="mt-4 space-y-2.5">
        {steps.map((step, i) => (
          <li className="flex items-baseline gap-3 text-sm leading-relaxed text-ink" key={i}>
            <span aria-hidden="true" className="font-mono text-xs text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0">{step}</span>
          </li>
        ))}
      </ol>
    </article>
  );
}
