import type { ReactNode } from "react";

import { cn } from "../../styles/cn.ts";
import { CARD_TITLE, PAPER_CARD } from "../../styles/fragments.ts";

export interface GuideCardProps {
  /** The guide headline */
  title: ReactNode;
  /** The intro line */
  lead?: ReactNode;
  /** Numbered guidance rows */
  steps: readonly ReactNode[];
  className?: string;
}

/** GuideCard: the how-to card on straight cotton paper (`PAPER_CARD`) —
 *  numbered steps separated by clean rhythm, hairline-free and unruled. */
export function GuideCard({ title, lead, steps, className }: GuideCardProps) {
  const seen = new Map<string, number>();
  const keyedSteps = steps.map((step, i) => {
    const label = typeof step === "string" ? step : `step-${i}`;
    const n = (seen.get(label) ?? 0) + 1;
    seen.set(label, n);
    return { key: `${label}#${n}`, num: i + 1, step };
  });
  return (
    <article className={cn(PAPER_CARD, "p-6", className)}>
      <h3 className={CARD_TITLE}>{title}</h3>
      {lead ? <p className="mt-1 text-control leading-relaxed text-ink-2">{lead}</p> : null}
      <ol className="mt-4 space-y-2.5">
        {keyedSteps.map(({ key, num, step }) => (
          <li className="flex items-baseline gap-3 text-sm leading-relaxed text-ink" key={key}>
            <span aria-hidden="true" className="font-mono text-xs text-accent">
              {String(num).padStart(2, "0")}
            </span>
            <span className="min-w-0">{step}</span>
          </li>
        ))}
      </ol>
    </article>
  );
}
