import type { ReactNode, UIEvent } from "react";

import { cn, SCROLLBAR_NONE } from "../../styles/index.ts";

export interface ScrollAreaProps {
  children: ReactNode;
  className?: string;
  maxHeight?: string;
  /** Hide the scrollbar (content still scrolls) */
  scrollbarNone?: boolean;
  /** Fires when the user scrolls to within 24px of the bottom (infinite
   *  scroll triggers) */
  onReachBottom?: () => void;
}

/** ScrollArea: the styled scrolling region — thin warm scrollbar (or none),
 *  bottom-reach callback for infinite lists. */
export function ScrollArea({ children, className, maxHeight, scrollbarNone, onReachBottom }: ScrollAreaProps) {
  const onScroll = (event: UIEvent<HTMLDivElement>) => {
    if (!onReachBottom) return;
    const el = event.currentTarget;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 24) onReachBottom();
  };
  return (
    <div
      className={cn(
        "overflow-y-auto",
        scrollbarNone ? SCROLLBAR_NONE : "[scrollbar-width:thin] [scrollbar-color:var(--line)_transparent]",
        className,
      )}
      onScroll={onScroll}
      style={maxHeight ? { maxHeight } : undefined}
    >
      {children}
    </div>
  );
}
