import { ArrowDown } from "lucide-react";
import type { ReactNode } from "react";

import { useTailFollow } from "../hooks/useTailFollow.ts";
import { useZjT } from "../i18n/index.ts";
import { cn, PANEL } from "../styles/index.ts";

export interface ChatEntry {
  /** stable entry identity (the app's message/wire id) */
  id: string;
}

export interface ChatListLabels {
  backToBottom?: string;
}

export interface ChatListProps {
  entries: readonly ChatEntry[];
  renderEntry: (entry: ChatEntry, index: number) => ReactNode;
  /** a run is streaming — the list tail-follows (pin to bottom while the
   *  content grows, scroll-back unpins, the back-to-bottom pill re-pins) */
  active?: boolean;
  /** rendered instead of the spine when entries is empty */
  empty?: ReactNode;
  labels?: ChatListLabels;
  className?: string;
}

/** The conversation scroll spine: tail-follow via useTailFollow while
 *  `active`, the back-to-bottom pill floating once the reader has scrolled
 *  away. Entry rendering is fully the caller's (kind-keyed dispatch lives
 *  app-side — the design system owns scroll behavior, not the protocol). */
export function ChatList({ entries, renderEntry, active = false, empty, labels, className }: ChatListProps) {
  const t = useZjT();
  const { onScroll, ref, pinned, scrollToBottom } = useTailFollow<HTMLDivElement>(active);
  return (
    <div className={cn("relative flex min-h-0 flex-1 flex-col", className)}>
      <div ref={ref} className="min-h-0 flex-1 overflow-y-auto overscroll-contain" onScroll={onScroll}>
        <div className="flex flex-col gap-2 py-2">{entries.length === 0 ? empty : entries.map(renderEntry)}</div>
      </div>
      {!pinned && entries.length > 0 && (
        <button
          className={cn(
            PANEL,
            "absolute right-3 bottom-3 z-10 flex h-8 animate-fade-in items-center gap-1.5 px-3 text-xs text-ink-2 shadow-pop transition-colors hover:text-ink",
          )}
          type="button"
          onClick={scrollToBottom}
        >
          <ArrowDown aria-hidden="true" className="size-3.5" />
          {labels?.backToBottom ?? t("chat.backToBottom")}
        </button>
      )}
    </div>
  );
}
