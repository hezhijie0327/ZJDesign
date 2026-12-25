import type { ReactNode } from "react";
import { cn } from "../../styles/cn.ts";
import { EYEBROW, META } from "../../styles/fragments.ts";

export interface SectionHeadingProps {
  /** Anchor id (scroll-margin applied) */
  id?: string;
  /** Mono index / eyebrow ("01") — the gold-brown number */
  eyebrow?: string;
  /** Heading text (localized) */
  title: ReactNode;
  /** Small English eyebrow (mono; an accent in the zh UI, duplicated in the
   *  en UI — pass empty to hide) */
  en?: string;
  /** Right-side hint (a count, a meta line) */
  hint?: ReactNode;
  /** One muted line under the title (plain variant) */
  description?: ReactNode;
  /** Trailing actions (plain variant; buttons/pills beside the title) */
  actions?: ReactNode;
  /** 1 = the page title (h1, bold 700 weight), 2 = a section heading (default) */
  level?: 1 | 2;
  /** Element to render; defaults to the heading matching level — keeps the
   *  visual recipe while moving the semantic level (a block nested under
   *  the page's own h2 renders its sections as h3; a decorative title
   *  renders as plain text) */
  as?: "h1" | "h2" | "h3" | "p";
  /** "rule" (default) runs a hairline to the edge (the showcase rhythm);
   *  "plain" is the list-page heading block (no rule, baseline-aligned) */
  variant?: "rule" | "plain";
  className?: string;
}

/** Section heading, two family rhythms: the rule variant (mono index +
 *  serif title + hairline running to the edge) and the plain variant (the
 *  ZJBlog list-page heading block with the optional English eyebrow, a
 *  right-side hint, and the console page-head slots: description +
 *  trailing actions). */
export function SectionHeading({
  id,
  eyebrow,
  title,
  en,
  hint,
  description,
  actions,
  level = 2,
  as,
  variant = "rule",
  className,
}: SectionHeadingProps) {
  const Heading = as ?? (level === 1 ? "h1" : "h2");

  if (variant === "plain") {
    return (
      <div className={cn("mb-10 flex flex-wrap items-end justify-between gap-4", className)}>
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            {eyebrow && <span className="font-mono text-sm font-medium text-accent">{eyebrow}</span>}
            <Heading
              id={id}
              className={
                level === 1
                  ? "font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl"
                  : "font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
              }
            >
              {title}
            </Heading>
            {en && <span className={cn(EYEBROW, "hidden sm:inline")}>{en}</span>}
          </div>
          {description && <p className="mt-1 max-w-2xl text-sm text-ink-2">{description}</p>}
        </div>
        {(actions || hint) && (
          <div className="flex flex-wrap items-center gap-2">
            {hint && <span className={META}>{hint}</span>}
            {actions}
          </div>
        )}
      </div>
    );
  }
  return (
    <Heading
      id={id}
      className={cn("mb-5 flex scroll-mt-20 items-baseline gap-3 first:mt-0 mt-[var(--section-gap)]", className)}
    >
      {eyebrow && <span className={META}>{eyebrow}</span>}
      <span className={cn("font-serif font-bold text-ink", level === 1 ? "text-3xl" : "text-xl")}>{title}</span>
      {en && <span className={cn(EYEBROW, "hidden sm:inline")}>{en}</span>}
      <span className="h-px flex-1 bg-line" />
      {hint && <span className={META}>{hint}</span>}
    </Heading>
  );
}
