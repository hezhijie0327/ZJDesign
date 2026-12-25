import type { ReactNode } from "react";

import { cn } from "../../styles/cn.ts";
import { META_ROW } from "../../styles/fragments.ts";

export interface DetailHeaderProps {
  title: string;
  /** Cover slot rendered above the title row (the project hero) */
  cover?: ReactNode;
  /** Right-side actions (ExportActions); wrapped in the print-hide flex */
  actions?: ReactNode;
  /** Lede paragraph under the title row */
  description?: string;
  /** Meta row content (date · stats · chips) on the META_ROW line */
  meta?: ReactNode;
  /** Tag row slot (TagList) */
  tags?: ReactNode;
  /** Trailing slot at the end of the header (the CTA block) */
  children?: ReactNode;
  className?: string;
}

/** Detail-page header (§6 shared title edge): bordered header block with the
 *  serif display title, optional cover / actions / lede / meta row / tag
 *  row / trailing slot. Site-wide detail titles share one left edge. */
export function DetailHeader({
  title,
  cover,
  actions,
  description,
  meta,
  tags,
  children,
  className,
}: DetailHeaderProps) {
  return (
    <header className={cn("mb-10 mt-8 border-b border-line pb-8", className)}>
      {cover}
      <div className="flex items-start justify-between gap-4">
        <h1 className="font-serif text-3xl font-bold leading-tight tracking-editorial text-ink sm:text-4xl">{title}</h1>
        {actions && <div className="flex shrink-0 items-center gap-1 pt-1 print-hide">{actions}</div>}
      </div>
      {description && <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-2">{description}</p>}
      {meta && <div className={META_ROW}>{meta}</div>}
      {tags}
      {children}
    </header>
  );
}
