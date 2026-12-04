import type { ReactNode } from "react";

import { CARD, cn, DIVIDE_LIST, LIST_ROW } from "../../styles/index.ts";

export interface ListItem {
  id: string;
  /** The primary line (bold) */
  title: ReactNode;
  /** The muted second line */
  description?: ReactNode;
  /** Leading slot (avatar, icon) */
  leading?: ReactNode;
  /** Trailing slot (meta, chips, actions) */
  trailing?: ReactNode;
  /** Row click (whole-row button) */
  onClick?: () => void;
  disabled?: boolean;
}

export interface ListProps {
  items: readonly ListItem[];
  /** Card shell (default on) */
  card?: boolean;
  className?: string;
}

/** List: the DIVIDE_LIST rows in the CARD shell — leading slot, title +
 *  description, trailing slot. The generic listing face the specialized
 *  lists (PostList, TagList) sit beside. */
export function List({ items, card = true, className }: ListProps) {
  const body = (
    <div className={DIVIDE_LIST}>
      {items.map((item) => (
        <div
          className={cn(LIST_ROW, (item.onClick || item.disabled) && "cursor-pointer", item.disabled && "opacity-40")}
          key={item.id}
          onClick={item.disabled ? undefined : item.onClick}
          role={item.onClick ? "button" : undefined}
        >
          {item.leading}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-ink">{item.title}</p>
            {item.description ? <p className="mt-0.5 truncate text-xs text-ink-3">{item.description}</p> : null}
          </div>
          {item.trailing}
        </div>
      ))}
    </div>
  );
  if (!card) return <div className={className}>{body}</div>;
  return <div className={cn(CARD, "overflow-hidden", className)}>{body}</div>;
}
