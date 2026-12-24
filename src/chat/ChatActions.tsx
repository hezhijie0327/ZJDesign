import { MoreHorizontal } from "lucide-react";
import type { ReactNode } from "react";
import { useRef, useState } from "react";

import { IconButton } from "../atoms/IconButton/index.ts";
import { Popover } from "../elements/Popover/index.ts";
import { useZjT } from "../i18n/index.ts";
import { cn, MENU_ROW } from "../styles/index.ts";

export interface ChatAction {
  /** stable action key (copy / regenerate / edit…) */
  key: string;
  /** accessible label + menu text */
  label: string;
  icon: ReactNode;
  onClick?: () => void;
  /** selected toggle face (e.g. active thumbs-up feedback) */
  active?: boolean;
  disabled?: boolean;
  danger?: boolean;
}

export interface ChatActionsProps {
  items: ChatAction[];
  /** shown inline before the overflow fold (default 2 — the lobehub
   *  discipline: the common two stay visible, the rest live in the menu) */
  visibleCount?: number;
  /** the overflow button's label (fallback: the built-in catalog) */
  moreLabel?: string;
  className?: string;
}

/** The message actions row: IconButton size="sm" discs, hover-revealed by
 *  the message row's group (ChatMessage applies the reveal — render this
 *  under a `group` container), with the tail folding into a strong-glass
 *  Popover menu of MENU_ROW items. */
export function ChatActions({ items, visibleCount = 2, moreLabel, className }: ChatActionsProps) {
  const t = useZjT();
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLButtonElement | null>(null);
  if (items.length === 0) return null;
  const visible = items.slice(0, Math.max(0, visibleCount));
  const overflow = items.slice(Math.max(0, visibleCount));
  const resolvedMoreLabel = moreLabel ?? t("chat.more");
  return (
    <div aria-label={t("chat.actions")} className={cn("flex items-center gap-0.5", className)} role="toolbar">
      {visible.map((item) => (
        <IconButton
          active={item.active}
          className={cn(item.danger && "text-danger hover:bg-danger-soft hover:text-danger")}
          disabled={item.disabled}
          key={item.key}
          label={item.label}
          size="sm"
          onClick={item.onClick}
        >
          {item.icon}
        </IconButton>
      ))}
      {overflow.length > 0 && (
        <>
          <IconButton
            ref={moreRef}
            expanded={moreOpen}
            label={resolvedMoreLabel}
            size="sm"
            aria-haspopup="menu"
            onClick={() => setMoreOpen((v) => !v)}
          >
            <MoreHorizontal aria-hidden="true" className="size-4" />
          </IconButton>
          <Popover
            align="end"
            anchorRef={moreRef}
            className="w-48 rounded-menu bg-glass-strong p-1 shadow-glass"
            onClose={() => setMoreOpen(false)}
            open={moreOpen}
            side="top"
          >
            <div aria-label={resolvedMoreLabel} className="flex flex-col gap-0.5 animate-glass-in" role="menu">
              {overflow.map((item) => (
                <button
                  key={item.key}
                  className={cn(MENU_ROW, item.danger && "text-danger hover:bg-danger-soft")}
                  disabled={item.disabled}
                  role="menuitem"
                  type="button"
                  onClick={() => {
                    setMoreOpen(false);
                    item.onClick?.();
                  }}
                >
                  <span aria-hidden="true" className="grid size-4 shrink-0 place-items-center">
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              ))}
            </div>
          </Popover>
        </>
      )}
    </div>
  );
}
