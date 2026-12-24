import { ArrowDown } from "lucide-react";
import type { ReactNode } from "react";

import { useExitPresence } from "../hooks/useExitPresence.ts";
import { useTailFollow } from "../hooks/useTailFollow.ts";
import { useZjT } from "../i18n/index.ts";
import { cn, GLASS_STRONG } from "../styles/index.ts";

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
  /** overrides the inner entries column wrapper classes */
  contentClassName?: string;
  /** rendered inside the scrollable column after the entries (e.g. follow-up chips) */
  footer?: ReactNode;
}

/** The conversation scroll spine: tail-follow via useTailFollow while
 *  `active`, the strong-glass back-to-bottom pill floating with glass-in /
 *  glass-out presence once the reader has scrolled away. Entry rendering
 *  is fully the caller's (kind-keyed dispatch lives app-side). */
export function ChatList({
  entries,
  renderEntry,
  active = false,
  empty,
  labels,
  className,
  contentClassName,
  footer,
}: ChatListProps) {
  const t = useZjT();
  const { onScroll, ref, pinned, scrollToBottom } = useTailFollow<HTMLDivElement>(active);
  const showPill = !pinned && entries.length > 0;
  const { render: pillRender, closing: pillClosing } = useExitPresence(showPill);
  return (
    <div className={cn("relative flex min-h-0 flex-1 flex-col", className)}>
      <div ref={ref} className="min-h-0 flex-1 overflow-y-auto overscroll-contain" onScroll={onScroll}>
        <div className={cn("flex flex-col gap-3 py-4", contentClassName)}>
          {entries.length === 0 ? empty : entries.map(renderEntry)}
          {entries.length > 0 ? footer : null}
        </div>
      </div>
      {pillRender && (
        <button
          className={cn(
            GLASS_STRONG,
            "absolute right-3 bottom-3 z-20 flex h-8 items-center gap-1.5 rounded-full px-3 text-xs text-ink-2 transition-colors hover:text-ink",
            pillClosing ? "pointer-events-none animate-glass-out" : "animate-glass-in",
          )}
          inert={pillClosing || undefined}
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
