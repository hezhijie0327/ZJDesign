import type { ReactNode } from "react";

import { META } from "../../styles/index.ts";

/** Section heading: mono eyebrow number + serif title + a hairline running
 *  to the edge — the ZJBlog section-separator rhythm, reused across the
 *  family showcase and document surfaces. */
export function SectionHeading({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return (
    <h2 id={id} className="mb-5 mt-14 flex scroll-mt-20 items-baseline gap-3 first:mt-0">
      <span className={META}>{eyebrow}</span>
      <span className="font-serif text-xl font-bold text-ink">{title}</span>
      <span className="h-px flex-1 bg-line" />
    </h2>
  );
}

export interface EmptyStateProps {
  /** Eyebrow line above the title */
  eyebrow?: string;
  title: ReactNode;
  /** Supporting copy under the title */
  children?: ReactNode;
  /** Call-to-action slot (button / paper strip) */
  action?: ReactNode;
  className?: string;
}

/** The family empty state: torn-edge note paper (`.paper-note`) carrying a
 *  centered serif title, copy and an optional action — the ZJBlog empty
 *  recipe, family-wide. */
export function EmptyState({ eyebrow, title, children, action, className }: EmptyStateProps) {
  return (
    <section className={cn("paper-note relative px-6 py-14 text-center", className)}>
      {eyebrow ? <p className="mb-2 font-mono text-xs tracking-[0.2em] text-ink-3">{eyebrow}</p> : null}
      <h3 className="font-serif text-2xl font-bold text-ink">{title}</h3>
      {children ? <div className="mx-auto mt-3 max-w-md text-sm text-ink-2">{children}</div> : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </section>
  );
}

import { cn } from "../../styles/index.ts";
