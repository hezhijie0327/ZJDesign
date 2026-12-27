/**
 * The conversation scroll spine.
 * Tail-follow rides `useTailFollow`: active upward wheel / touch / key intent
 * detaches immediately, scrolling back inside `reattachThreshold` (or the
 * family BackToTop button) re-engages, and the `settleQuietMs` window catches
 * post-run layout growth without disturbing idle readers. The back-to-bottom
 * control is the family icon-only glass disc (`BackToTop` with position="absolute"
 * and controlled `visible`), shown when `distanceFromBottom` exceeds
 * `backToBottomThreshold` (default 160px) and entries exist.
 */

import type { ReactNode } from "react";
import { BackToTop } from "../elements/BackToTop/BackToTop.tsx";
import type { TailFollowOptions } from "../hooks/useTailFollow.ts";
import { useTailFollow } from "../hooks/useTailFollow.ts";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";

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
   *  content grows, active scroll-back unpins, the back-to-bottom pill re-pins) */
  active?: boolean;
  /** rendered instead of the spine when entries is empty */
  empty?: ReactNode;
  labels?: ChatListLabels;
  className?: string;
  /** overrides the inner entries column wrapper classes */
  contentClassName?: string;
  /** rendered inside the scrollable column after the entries (e.g. follow-up chips) */
  footer?: ReactNode;
  /** px distance from bottom above which the back-to-bottom pill shows (default 160) */
  backToBottomThreshold?: number;
  /** passthrough options for useTailFollow (bottom/reattach bands, settle quiet ms) */
  followOptions?: TailFollowOptions;
  /** extra bottom space in px for a floating tray above the composer (default 0) */
  bottomInset?: number;
}

export function ChatList({
  entries,
  renderEntry,
  active = false,
  empty,
  labels,
  className,
  contentClassName,
  footer,
  backToBottomThreshold = 160,
  followOptions,
  bottomInset = 0,
}: ChatListProps) {
  const t = useZjT();
  const { onScroll, ref, distanceFromBottom, scrollToBottom } = useTailFollow<HTMLDivElement>(active, followOptions);
  const showPill = distanceFromBottom > backToBottomThreshold && entries.length > 0;
  return (
    <div className={cn("relative flex min-h-56 flex-1 flex-col", className)}>
      <div ref={ref} className="min-h-0 flex-1 overflow-y-auto overscroll-contain" onScroll={onScroll} tabIndex={-1}>
        <div
          className={cn("flex flex-col gap-3 py-4", contentClassName)}
          style={{ paddingBottom: bottomInset > 0 ? bottomInset + 16 : undefined }}
        >
          {entries.length === 0 ? empty : entries.map(renderEntry)}
          {entries.length > 0 ? footer : null}
        </div>
      </div>
      <BackToTop
        className="end-3"
        direction="bottom"
        label={labels?.backToBottom ?? t("chat.backToBottom")}
        position="absolute"
        style={{ bottom: 12 + bottomInset }}
        visible={showPill}
        onJump={() => {
          scrollToBottom(active ? { smooth: false } : { smooth: true });
          ref.current?.focus({ preventScroll: true });
        }}
      />
    </div>
  );
}
