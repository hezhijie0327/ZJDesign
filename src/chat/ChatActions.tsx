import { MoreHorizontal } from "lucide-react";
import { type ReactNode, useRef, useState } from "react";

import { Popover } from "../elements/Popover/index.ts";
import { useZjT } from "../i18n/index.ts";
import { CHIP_BTN, cn } from "../styles/index.ts";

export interface ChatAction {
  /** stable action key (copy / regenerate / edit…) */
  key: string;
  /** accessible label + menu text */
  label: string;
  icon: ReactNode;
  onClick?: () => void;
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

/** The message actions row: CHIP_BTN-tier discs, hover-revealed by the
 *  message row's group (ChatMessage applies the reveal — render this under
 *  a `group` container), with the tail folding into a Popover menu. */
export function ChatActions({ items, visibleCount = 2, moreLabel, className }: ChatActionsProps) {
  const t = useZjT();
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLButtonElement | null>(null);
  if (items.length === 0) return null;
  const visible = items.slice(0, visibleCount);
  const overflow = items.slice(visibleCount);
  return (
    <div aria-label={t("chat.actions")} className={cn("flex items-center gap-0.5", className)} role="toolbar">
      {visible.map((item) => (
        <button
          key={item.key}
          aria-label={item.label}
          className={cn(CHIP_BTN, "size-7", item.danger && "hover:text-danger")}
          title={item.label}
          type="button"
          onClick={item.onClick}
        >
          {item.icon}
        </button>
      ))}
      {overflow.length > 0 && (
        <>
          <button
            ref={moreRef}
            aria-expanded={moreOpen}
            aria-label={moreLabel ?? t("chat.more")}
            className={cn(CHIP_BTN, "size-7")}
            title={moreLabel ?? t("chat.more")}
            type="button"
            onClick={() => setMoreOpen((v) => !v)}
          >
            <MoreHorizontal aria-hidden="true" className="size-4" />
          </button>
          <Popover
            align="start"
            anchorRef={moreRef}
            className="w-40"
            onClose={() => setMoreOpen(false)}
            open={moreOpen}
            side="top"
          >
            <div className="p-1">
              {overflow.map((item) => (
                <button
                  key={item.key}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left text-sm transition-colors hover:bg-surface-2",
                    item.danger && "text-danger",
                  )}
                  type="button"
                  onClick={() => {
                    setMoreOpen(false);
                    item.onClick?.();
                  }}
                >
                  <span aria-hidden="true" className="grid size-4 shrink-0 place-items-center">
                    {item.icon}
                  </span>
                  {item.label}
                </button>
              ))}
            </div>
          </Popover>
        </>
      )}
    </div>
  );
}
