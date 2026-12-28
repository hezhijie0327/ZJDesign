// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { type ReactNode, useEffect, useMemo } from "react";

import { cn } from "../styles/cn.ts";
import { PageFrame } from "./PageFrame.tsx";
import { PageNavDock } from "./PageNavDock.tsx";
import { PageNavProvider, usePageNav } from "./pageNavContext.ts";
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
 *  rail docks on `lg+` and shares `PageNavContext` with the shell's unified
 *  `PageNavDock` (which handles both desktop rail hide/show and the popover on
 *  smaller viewports, so `Reader` never adds a second floating FAB). Standalone
 *  `Reader` usage outside `AppShell` wraps itself in a `PageNavProvider` and
 *  mounts one `PageNavDock` itself. With or without an outline the outer
 *  `PageFrame` measure classes stay identical. */
export function Reader({ children, toc, tocLabel, className }: ReaderProps) {
  const nav = usePageNav();
  const body = (
    <ReaderBody className={className} standalone={!nav} toc={toc} tocLabel={tocLabel}>
      {children}
    </ReaderBody>
  );
  return nav ? body : <PageNavProvider>{body}</PageNavProvider>;
}

function ReaderBody({ children, toc, tocLabel, className, standalone }: ReaderProps & { standalone: boolean }) {
  const nav = usePageNav();
  const items = useMemo(() => toc ?? [], [toc]);
  const hasToc = items.length > 0;
  const railOpen = nav?.railOpen ?? true;
  const registerRail = nav?.registerRail;
  const setTocItems = nav?.setTocItems;

  useEffect(() => {
    if (!hasToc || !registerRail) return;
    return registerRail();
  }, [hasToc, registerRail]);

  useEffect(() => {
    if (!setTocItems) return;
    setTocItems(hasToc ? items : null);
    return () => setTocItems(null);
  }, [hasToc, items, setTocItems]);

  return (
    <>
      <PageFrame
        aside={hasToc && railOpen ? <TableOfContents items={items} label={tocLabel} /> : undefined}
        asideSide="end"
        width="reading"
      >
        <div className={cn("w-full min-w-0 max-w-[72ch] lg:ml-auto", className)}>{children}</div>
      </PageFrame>
      {standalone && hasToc ? <PageNavDock label={tocLabel} toc={items} /> : null}
    </>
  );
}
