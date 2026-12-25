// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { ReactNode } from "react";

import { cn } from "../styles/cn.ts";
import { PageFrame } from "./PageFrame.tsx";
import type { TocItem } from "./TableOfContents.tsx";
import { TableOfContents } from "./TableOfContents.tsx";

export interface ReaderProps {
  /** The article body (a rendered markdown tree) */
  children: ReactNode;
  /** The heading outline — renders the sticky right rail on wide screens */
  toc?: TocItem[];
  /** The rail's accessible label / eyebrow */
  tocLabel?: string;
  className?: string;
}

/** The article reading pane composed over `PageFrame` (`asideSide="end"`,
 *  reading width + `72ch` prose measure): the sticky TOC rail docks on `lg+`
 *  and the `TableOfContents` collapse FAB serves smaller viewports. Without
 *  an outline the body renders as one centered reading column. */
export function Reader({ children, toc, tocLabel, className }: ReaderProps) {
  if (!toc || toc.length === 0) {
    return <div className={cn("mx-auto w-full min-w-0 max-w-[72ch]", className)}>{children}</div>;
  }
  return (
    <>
      <PageFrame
        aside={<TableOfContents items={toc} label={tocLabel} />}
        asideSide="end"
        mainClassName="max-w-[72ch]"
        width="reading"
      >
        <div className={cn("min-w-0", className)}>{children}</div>
      </PageFrame>
      <div className="lg:hidden">
        <TableOfContents items={toc} label={tocLabel} variant="collapse" />
      </div>
    </>
  );
}
