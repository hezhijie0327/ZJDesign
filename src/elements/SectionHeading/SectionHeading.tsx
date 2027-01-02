import type { ReactNode } from "react";
import { cn } from "../../styles/cn.ts";
import { EYEBROW, META } from "../../styles/fragments.ts";

export interface SectionHeadingProps {
  /** Anchor id (scroll-margin applied on the Heading in both variants) */
  id?: string;
  /** Mono index / eyebrow ("01") — the gold-brown number (same skin in both variants) */
  eyebrow?: string;
  /** Heading text (localized) */
  title: ReactNode;
  /** Small English eyebrow (mono; an accent in the zh UI, duplicated in the
   *  en UI — pass empty to hide) */
  en?: string;
  /** Small muted meta node beside the header (never inside <Heading> accessible name) */
  hint?: ReactNode;
  /** One muted line under the title (plain variant) */
  description?: ReactNode;
  /** Trailing actions (plain variant; buttons/pills beside the title) */
  actions?: ReactNode;
  /** 1 = the page title (h1, bold 700 weight), 2 = a section heading (semibold 600, default) */
  level?: 1 | 2;
  /** Element to render; defaults to the heading matching level — keeps the
   *  visual recipe while moving the semantic level (a block nested under
   *  the page's own h2 renders its sections as h3; a decorative title
   *  renders as plain text) */
  as?: "h1" | "h2" | "h3" | "p";
  /** "rule" (default) runs a hairline to the edge (compact showcase rhythm);
   *  "plain" is the list-page heading block (larger density step, optional description + actions) */
  variant?: "rule" | "plain";
  /** Extra classes on the outer root wrapper in BOTH variants */
  className?: string;
}

/** SectionHeading — ONE shared heading core with two same-DNA variants:
 *  both render the exact same `<Heading>` (level-driven serif recipe: `font-serif
 *  tracking-tight text-ink`, `font-bold` level 1 / `font-semibold` level 2,
 *  `scroll-mt-20` anchor offset, accessible name = `title` ONLY), the same
 *  gold-brown mono `eyebrow` index, `EYEBROW` `en` label and `META` `hint` outside
 *  the heading element. Variants differ ONLY in outer layout rhythm and density
 *  (`rule` compact flex-1 hairline row vs `plain` list-page block with optional
 *  `description` and `actions`), and `className` merges onto the outer root in
 *  BOTH variants. */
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

  const titleClass =
    level === 1
      ? "font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl"
      : variant === "plain"
        ? "font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
        : "font-serif text-xl font-semibold tracking-tight text-ink sm:text-2xl";

  const headingNode = (
    <Heading id={id} className={cn("scroll-mt-20", titleClass)}>
      {title}
    </Heading>
  );
  const eyebrowNode = eyebrow ? <span className="font-mono text-sm font-medium text-accent">{eyebrow}</span> : null;
  const enNode = en ? <span className={EYEBROW}>{en}</span> : null;

  if (variant === "plain") {
    return (
      <div className={cn("mb-10 flex flex-wrap items-end justify-between gap-4", className)}>
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            {eyebrowNode}
            {headingNode}
            {enNode}
          </div>
          {description && <p className="mt-1 max-w-2xl text-sm text-ink-2">{description}</p>}
        </div>
        {(actions || hint) && (
          <div className="flex flex-wrap items-center gap-2">
            {hint ? <span className={META}>{hint}</span> : null}
            {actions}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn("mb-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 first:mt-0 mt-[var(--section-gap)]", className)}
    >
      {eyebrowNode}
      {headingNode}
      {enNode}
      <span aria-hidden="true" className="h-px min-w-8 flex-1 bg-line" />
      {hint ? <span className={META}>{hint}</span> : null}
    </div>
  );
}
