// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Children, type ReactNode, useLayoutEffect, useRef, useState } from "react";

import { CapChip } from "../elements/CapList/CapChip.tsx";
import { cn } from "../styles/cn.ts";
import { CHIP_META_OUTLINE } from "../styles/fragments.ts";

/** Never show more than this many chips on the collapsed row — a long run
 *  folds its tail behind `+N` even when the text would still fit. */
const MAX_VISIBLE_CHIPS = 6;

export interface FoldedChipsProps {
  children: ReactNode;
  className?: string;
}

/** One-line chip row that folds to what fits and reveals the rest behind a
 *  `+N` CapChip. Expanded it wraps in place (the card grows on user action);
 *  collapsed it never clips or scrolls horizontally. */
export function FoldedChips({ children, className }: FoldedChipsProps) {
  const items = Children.toArray(children);
  const rowRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [visibleCount, setVisibleCount] = useState(items.length);

  useLayoutEffect(() => {
    const row = rowRef.current;
    const box = measureRef.current;
    if (!row || !box || items.length === 0) {
      return;
    }
    const measure = () => {
      const available = row.clientWidth;
      if (available <= 0) {
        return;
      }
      const kids = [...box.children] as HTMLElement[];
      const gap = 4;
      const capWidth = 34;
      let used = 0;
      let count = 0;
      const limit = Math.min(kids.length, MAX_VISIBLE_CHIPS);
      for (let i = 0; i < limit; i++) {
        const width = kids[i]?.getBoundingClientRect().width ?? 0;
        const next = used + (count > 0 ? gap : 0) + width;
        const reserve = i < kids.length - 1 ? capWidth + gap : 0;
        if (count === 0 || next + reserve <= available) {
          used = next;
          count += 1;
        } else {
          break;
        }
      }
      setVisibleCount(count >= kids.length ? kids.length : Math.max(1, count));
    };
    measure();
    if (typeof ResizeObserver === "undefined") {
      return;
    }
    const ro = new ResizeObserver(measure);
    ro.observe(row);
    ro.observe(box);
    return () => ro.disconnect();
  }, [items.length]);

  const shown = expanded ? items : items.slice(0, visibleCount);
  const hidden = items.length - shown.length;
  return (
    <div className={cn("relative flex min-w-0 flex-wrap items-center gap-1 text-xs", className)} ref={rowRef}>
      {shown}
      {hidden > 0 ? (
        <CapChip
          className={cn(CHIP_META_OUTLINE, "shrink-0")}
          expanded={false}
          hidden={hidden}
          onToggle={() => {
            setExpanded(true);
          }}
        />
      ) : null}
      {expanded && items.length > visibleCount ? (
        <CapChip
          className={cn(CHIP_META_OUTLINE, "shrink-0")}
          expanded
          hidden={Math.max(1, items.length - visibleCount)}
          onToggle={() => {
            setExpanded(false);
          }}
        />
      ) : null}
      <div aria-hidden="true" className="pointer-events-none invisible absolute inset-0 overflow-hidden">
        <div className="flex w-max gap-1" ref={measureRef}>
          {items}
        </div>
      </div>
    </div>
  );
}
