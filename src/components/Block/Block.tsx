import type { ReactNode } from "react";

import { CARD, cn } from "../../styles/index.ts";

export interface BlockProps {
  children: ReactNode;
  /** Section title (the mono eyebrow above the body) */
  title?: ReactNode;
  /** Trailing title row slot (actions) */
  extra?: ReactNode;
  /** Drop the card shell (bare block) */
  bare?: boolean;
  /** Extra padding class (default p-5) */
  padding?: string;
  className?: string;
}

/** Block: the content section card — title row + padded body. The generic
 *  section shell for panel/dashboard composition (CARD face). */
export function Block({ children, title, extra, bare, padding = "p-5", className }: BlockProps) {
  return (
    <section className={cn(!bare && CARD, "overflow-hidden", className)}>
      {title ? (
        <div
          className={cn("flex items-center justify-between gap-3", bare ? "mb-3" : "border-b border-line/70 px-5 py-3")}
        >
          <h3
            className={cn(
              bare ? "font-mono text-xs uppercase tracking-[0.15em] text-ink-3" : "text-sm font-medium text-ink",
            )}
          >
            {title}
          </h3>
          {extra}
        </div>
      ) : null}
      <div className={cn(padding, !title && !bare && "pt-5")}>{children}</div>
    </section>
  );
}
