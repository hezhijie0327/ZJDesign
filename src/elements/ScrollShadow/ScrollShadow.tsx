import type { CSSProperties, ReactNode, UIEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

import { cn } from "../../styles/cn.ts";
import { SCROLLBAR_NONE } from "../../styles/fragments.ts";

const THIN_SCROLLBAR = "[scrollbar-width:thin] [scrollbar-color:var(--line)_transparent]";

export interface ScrollShadowProps {
  children: ReactNode;
  /** Scroll axis (default "vertical"); horizontal fades inline start/end */
  orientation?: "vertical" | "horizontal";
  /** Max height driving the scroll (CSS value; vertical orientation) */
  maxHeight?: string;
  /** Hide the scrollbar (content still scrolls) */
  scrollbarNone?: boolean;
  /** Fires on scroll when the user comes within 24px of the end along the
   *  active axis (bottom vertically, inline end horizontally) */
  onReachBottom?: () => void;
  /** Edge fade size in px along the scroll axis (default 14) */
  fade?: number;
  className?: string;
}

/** ScrollShadow: a scrolling region whose cut edges fade out via CSS
 *  `mask-image` directly on the scrolling container — alpha-only mask stops
 *  (`transparent` / `black`) that never smudge an opaque `bg` stripe over
 *  `bg-paper` cards or glass surfaces, and sit on edges that actually have
 *  hidden overflow. ResizeObserver watches BOTH the scroller and an inner
 *  content wrapper so content growth refreshes the edge flags. */
export function ScrollShadow({
  children,
  orientation = "vertical",
  maxHeight,
  scrollbarNone,
  onReachBottom,
  fade = 14,
  className,
}: ScrollShadowProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: false, end: false, rtl: false });

  const readEdges = useCallback(
    (el: HTMLDivElement) => {
      if (orientation === "horizontal") {
        const offset = Math.abs(el.scrollLeft);
        const maxOffset = Math.max(0, el.scrollWidth - el.clientWidth);
        return {
          start: offset > 4,
          end: maxOffset - offset > 4,
          rtl: getComputedStyle(el).direction === "rtl",
        };
      }
      return {
        start: el.scrollTop > 4,
        end: el.scrollTop + el.clientHeight < el.scrollHeight - 4,
        rtl: false,
      };
    },
    [orientation],
  );

  const measure = useCallback(() => {
    const el = scrollerRef.current;
    if (el) setEdges(readEdges(el));
  }, [readEdges]);

  useEffect(() => {
    // maxHeight re-runs the measurement when the container cap changes
    void maxHeight;
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    if (scrollerRef.current) observer.observe(scrollerRef.current);
    if (contentRef.current) observer.observe(contentRef.current);
    return () => observer.disconnect();
  }, [measure, maxHeight]);

  const onScroll = (event: UIEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    setEdges(readEdges(el));
    if (onReachBottom) {
      const reachedEnd =
        orientation === "horizontal"
          ? Math.max(0, el.scrollWidth - el.clientWidth) - Math.abs(el.scrollLeft) <= 24
          : el.scrollTop + el.clientHeight >= el.scrollHeight - 24;
      if (reachedEnd) onReachBottom();
    }
  };

  const direction = orientation === "horizontal" ? (edges.rtl ? "to left" : "to right") : "to bottom";
  const maskImage =
    edges.start || edges.end
      ? `linear-gradient(${direction}, ${
          edges.start ? `transparent 0, black ${fade}px` : "black 0"
        }, ${edges.end ? `black calc(100% - ${fade}px), transparent 100%` : "black 100%"})`
      : undefined;

  return (
    <div
      className={cn(
        orientation === "horizontal" ? "overflow-x-auto overflow-y-hidden" : "overflow-y-auto",
        scrollbarNone ? SCROLLBAR_NONE : THIN_SCROLLBAR,
        className,
      )}
      onScroll={onScroll}
      ref={scrollerRef}
      style={
        {
          maxHeight,
          maskImage,
          WebkitMaskImage: maskImage,
        } as CSSProperties
      }
    >
      <div ref={contentRef} className={orientation === "horizontal" ? "w-max" : undefined}>
        {children}
      </div>
    </div>
  );
}
