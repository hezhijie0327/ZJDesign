import type { ReactNode } from "react";

import { ACTION_DOCK, ACTION_DOCK_ITEM, cn } from "../../styles/index.ts";

export interface ActionDockItem {
  key: string;
  label: ReactNode;
  icon: ReactNode;
  /** Disclosure state for items that open a panel / sheet (`aria-expanded`);
   *  omit for state toggles, which then carry `aria-pressed` instead. */
  expanded?: boolean;
}

export interface ActionDockProps {
  items: readonly ActionDockItem[];
  activeKey?: string | null;
  onSelect: (key: string) => void;
  /** Accessible group label for the dock. */
  label: string;
  className?: string;
}

/** Equal-width action dock (icon over `text-control` label): for panel
 *  switchers and compact tool docks — unlike `TabBar` (page navigation with
 *  `aria-current`), its items are actions or disclosure triggers. */
export function ActionDock({ items, activeKey, onSelect, label, className }: ActionDockProps) {
  return (
    <div role="group" aria-label={label} className={cn(ACTION_DOCK, className)}>
      {items.map((item) => {
        const active = item.key === activeKey;
        return (
          <button
            type="button"
            key={item.key}
            aria-expanded={item.expanded}
            aria-pressed={item.expanded === undefined ? active : undefined}
            onClick={() => onSelect(item.key)}
            className={cn(
              ACTION_DOCK_ITEM,
              active ? "bg-accent-soft text-accent hover:text-accent" : "text-ink-2 hover:bg-surface-2 hover:text-ink",
            )}
          >
            <span aria-hidden="true" className="[&>svg]:size-5">
              {item.icon}
            </span>
            <span className="max-w-full truncate">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
