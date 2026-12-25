import type { ComponentType, ReactNode } from "react";

import { cn } from "../../styles/cn.ts";

/** The run card's ONE section language: icon + title + count header over a
 *  body. Six cards hand-rolling this chrome (one with a drifted flex-wrap)
 *  is how the drift started — the header lives here, so a run section can
 *  only drift in its body. */
export interface RunHeaderProps {
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
  title: ReactNode;
  count?: string | number;
  /** extra live content pinned to the row's end (a countdown, a done chip) */
  trailing?: ReactNode;
  className?: string;
  /** Semantic heading tag (default h3 inside h2-headed runs; pass 2 for a
      top-level card directly under a page h1 to keep heading order valid) */
  headingLevel?: 2 | 3 | 4;
}

export function RunHeader({ icon: Icon, title, count, trailing, className, headingLevel = 3 }: RunHeaderProps) {
  const Tag = headingLevel === 2 ? "h2" : headingLevel === 4 ? "h4" : "h3";
  return (
    <div className={cn("flex items-center gap-2 px-1", className)}>
      <Icon aria-hidden="true" className="size-4 shrink-0 text-ink-3" />
      <Tag className="text-sm font-semibold text-ink">{title}</Tag>
      {count !== undefined && count !== "" ? (
        <span className="shrink-0 font-mono text-xs tabular-nums text-ink-3">{count}</span>
      ) : null}
      {trailing}
    </div>
  );
}
