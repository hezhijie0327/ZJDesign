import type { ComponentType, ReactNode } from "react";

import { cn } from "../../styles/index.ts";

/** The run card's ONE section language: icon + title + count header over a
 *  body. Six cards hand-rolling this chrome (one with a drifted flex-wrap)
 *  is how the drift started — the header lives here, so a run section can
 *  only drift in its body. */
export function RunHeader({
  icon: Icon,
  title,
  count,
  trailing,
  className,
}: {
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
  title: ReactNode;
  count?: string | number;
  /** extra live content pinned to the row's end (a countdown, a done chip) */
  trailing?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2 px-1", className)}>
      <Icon aria-hidden="true" className="size-4.5 shrink-0 text-ink-3" />
      <h3 className="text-base font-semibold text-ink">{title}</h3>
      {count !== undefined && count !== "" ? (
        <span className="shrink-0 text-xs tabular-nums text-ink-3">{count}</span>
      ) : null}
      {trailing}
    </div>
  );
}
