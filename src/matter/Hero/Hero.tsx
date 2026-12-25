import type { ReactNode } from "react";
import { cn } from "../../styles/cn.ts";
import { EYEBROW } from "../../styles/fragments.ts";

export interface HeroProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

/** Hero: the landing head — eyebrow, big serif title, one lead line, the
 *  action row; the ruled ground rides GridBackground outside. */
export function Hero({ eyebrow, title, lead, actions, className }: HeroProps) {
  return (
    <section className={cn("py-16 text-center sm:py-24", className)}>
      {eyebrow ? <p className={EYEBROW}>{eyebrow}</p> : null}
      <h1 className="mx-auto mt-4 max-w-3xl font-serif text-4xl font-bold leading-tight text-ink sm:text-6xl">
        {title}
      </h1>
      {lead ? <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-2">{lead}</p> : null}
      {actions ? <div className="mt-8 flex flex-wrap items-center justify-center gap-3">{actions}</div> : null}
    </section>
  );
}
