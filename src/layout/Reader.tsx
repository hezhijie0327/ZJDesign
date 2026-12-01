import type { ReactNode } from "react";

import { cn } from "../styles/index.ts";
import { TableOfContents, type TocItem } from "./TableOfContents.tsx";

export interface ReaderProps {
  /** The article body (a rendered markdown tree) */
  children: ReactNode;
  /** The heading outline — renders the sticky right rail on wide screens */
  toc?: TocItem[];
  /** The rail's accessible label / eyebrow */
  tocLabel?: string;
  className?: string;
}

/** The article reading pane (the ZJBlog post layout, family-wide): the
 *  body column at reading width, the TOC rail pinned beside it from `lg`
 *  up (below that the page is single-column — the rail is a wide-screen
 *  affordance); without an outline the body simply centers. */
export function Reader({ children, toc, tocLabel, className }: ReaderProps) {
  const body = <div className={cn("min-w-0 max-w-[72ch] flex-1", className)}>{children}</div>;
  if (!toc || toc.length === 0) {
    return body;
  }
  return (
    <div className="mx-auto flex w-full items-start justify-center gap-10">
      {body}
      <div className="hidden shrink-0 lg:block">
        <TableOfContents items={toc} label={tocLabel} />
      </div>
    </div>
  );
}
