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

/** The article reading pane composed over `PageFrame` (`width="reading"`,
 *  `asideSide="end"` with a 72ch inner text measure so Latin lines stay near
 *  65–75 characters and CJK lines near 34–40 glyphs, capped by 48rem): the TOC
 *  rail docks on `lg+` and the `TableOfContents` collapse FAB serves smaller
 *  viewports. With or without an outline the outer `PageFrame` measure stays
 *  identical — arriving headings never swap the page shell. */
export function Reader({ children, toc, tocLabel, className }: ReaderProps) {
  const items = toc ?? [];
  const hasToc = items.length > 0;
  return (
    <>
      <PageFrame
        aside={hasToc ? <TableOfContents items={items} label={tocLabel} /> : undefined}
        asideSide="end"
        width="reading"
      >
        <div className={cn("w-full min-w-0 max-w-[72ch] lg:ml-auto", className)}>{children}</div>
      </PageFrame>
      {hasToc ? (
        <div className="lg:hidden">
          <TableOfContents items={items} label={tocLabel} variant="collapse" />
        </div>
      ) : null}
    </>
  );
}
