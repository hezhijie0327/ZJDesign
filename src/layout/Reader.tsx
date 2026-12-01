import type { ReactNode } from "react";

import { cn } from "../styles/index.ts";
import { TableOfContents, type TocItem } from "./TableOfContents.tsx";

export interface ReaderProps {
  /** The article body (a rendered markdown tree) */
  children: ReactNode;
  /** The heading outline — renders the sticky right rail when present */
  toc?: TocItem[];
  /** The rail's accessible label / eyebrow */
  tocLabel?: string;
  className?: string;
}

/** The article reading pane (the ZJBlog post layout, family-wide): the
 *  body column at reading width with the TOC rail pinned beside it on
 *  wide screens; the rail drops away (single column) without an outline. */
export function Reader({ children, toc, tocLabel, className }: ReaderProps) {
  const body = <div className={cn("min-w-0 max-w-[72ch] flex-1", className)}>{children}</div>;
  if (!toc || toc.length === 0) {
    return body;
  }
  return (
    <div className="mx-auto flex w-full items-start justify-center gap-10">
      {body}
      <TableOfContents items={toc} label={tocLabel} />
    </div>
  );
}
