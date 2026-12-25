import { MoreHorizontal } from "lucide-react";
import { type ReactNode, useId, useRef, useState } from "react";

import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { Tooltip } from "../elements/Tooltip/Tooltip.tsx";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import type { ChatMenuItem } from "./ChatMenu/ChatMenu.tsx";
import { ChatMenu, resolveChatMenuItems } from "./ChatMenu/ChatMenu.tsx";

export type ChatAction = ChatMenuItem;

export interface ChatActionsProps {
  items: readonly ChatAction[];
  /** shown inline before the overflow fold (default 2 — the lobehub
   *  discipline: the common two stay visible, the rest live in the menu) */
  visibleCount?: number;
  /** explicit items placed inside the "..." menu instead of slicing `items` */
  overflowItems?: readonly ChatAction[];
  /** the overflow button's label (fallback: the built-in catalog) */
  moreLabel?: string;
  /** notified whenever the overflow menu open state changes */
  onOpenChange?: (open: boolean) => void;
  /** Optional header block inside the overflow ChatMenu (e.g. regenerate
   *  suggestion input). Function form receives a close callback for the menu. */
  overflowHeader?: ReactNode | ((close: () => void) => ReactNode);
  className?: string;
}

/** Back-compat alias of the unified menu tree cleaner (same reference). */
export const resolveChatActions = resolveChatMenuItems;

/** The message actions row: IconButton size="sm" discs, hover-revealed by
 *  the message row's group (ChatMessage applies the reveal — render this
 *  under a `group` container), with the tail folding into the shared
 *  ChatMenu ("..." overflow) with icon rows, dividers and submenus. */
export function ChatActions({
  items,
  visibleCount,
  overflowItems,
  moreLabel,
  onOpenChange,
  overflowHeader,
  className,
}: ChatActionsProps) {
  const t = useZjT();
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLButtonElement | null>(null);
  const menuId = useId();

  const setMenuOpen = (next: boolean) => {
    setMoreOpen(next);
    onOpenChange?.(next);
  };

  const start = Math.max(0, visibleCount ?? 2);
  const visible =
    overflowItems !== undefined
      ? (visibleCount !== undefined ? items.slice(0, Math.max(0, visibleCount)) : items).filter(
          (item) => item.type !== "divider",
        )
      : items.slice(0, start).filter((item) => item.type !== "divider");
  const overflow =
    overflowItems !== undefined ? resolveChatMenuItems(overflowItems) : resolveChatMenuItems(items.slice(start));

  if (visible.length === 0 && overflow.length === 0) return null;

  const resolvedMoreLabel = moreLabel ?? t("chat.more");
  return (
    <div
      aria-label={t("chat.actions")}
      className={cn("flex items-center gap-0.5", className)}
      data-popup-open={moreOpen ? "" : undefined}
      role="toolbar"
    >
      {visible.map((item) =>
        item.render ? (
          <span className="inline-flex items-center" key={item.key}>
            {item.render()}
          </span>
        ) : (
          <Tooltip content={item.label} key={item.key}>
            <IconButton
              active={item.active ? true : undefined}
              className={cn(item.danger && "text-danger hover:bg-danger-soft hover:text-danger")}
              disabled={item.disabled}
              label={item.label}
              size="sm"
              title=""
              onClick={item.onClick}
            >
              {item.icon}
            </IconButton>
          </Tooltip>
        ),
      )}
      {overflow.length > 0 ? (
        <>
          <Tooltip content={resolvedMoreLabel}>
            <IconButton
              ref={moreRef}
              active={moreOpen ? true : undefined}
              aria-controls={moreOpen ? menuId : undefined}
              aria-haspopup="menu"
              className={cn(moreOpen && "bg-surface-2 text-ink hover:bg-surface-2 hover:text-ink")}
              expanded={moreOpen}
              label={resolvedMoreLabel}
              size="sm"
              title=""
              onClick={() => setMenuOpen(!moreOpen)}
            >
              <MoreHorizontal aria-hidden="true" className="size-4" />
            </IconButton>
          </Tooltip>
          <ChatMenu
            align="end"
            anchorRef={moreRef}
            ariaLabel={resolvedMoreLabel}
            header={typeof overflowHeader === "function" ? overflowHeader(() => setMenuOpen(false)) : overflowHeader}
            id={menuId}
            items={overflow}
            onClose={() => setMenuOpen(false)}
            open={moreOpen}
          />
        </>
      ) : null}
    </div>
  );
}
