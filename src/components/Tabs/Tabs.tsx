import type { ComponentType, MouseEvent } from "react";

import { cn } from "../../styles/index.ts";

export interface TabItem<Id extends string> {
  id: Id;
  label: string;
  /** Leading icon (a Lucide component — receives size/class from the tab) */
  icon?: ComponentType<{ className?: string }>;
  title?: string;
}

export interface TabsProps<Id extends string> {
  tabs: Array<TabItem<Id>>;
  selected: Id;
  onSelect: (id: Id, event: MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}

/** The underline tab row (the ZJSearch results-tab language, family-wide):
 *  icon + label, the selected tab in accent text over the amber underline.
 *  The row itself is a shrink-0 horizontal strip inside whatever scroller
 *  the host provides. */
export function Tabs<Id extends string>({ tabs, selected, onSelect, className }: TabsProps<Id>) {
  return (
    <div className={cn("flex shrink-0 items-center", className)}>
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const active = tab.id === selected;
        return (
          <button
            aria-pressed={active}
            className={cn(
              "relative flex shrink-0 items-center gap-1.5 px-4 py-2 text-[13px] transition-colors",
              active ? "font-medium text-accent" : "text-ink-2 hover:text-ink",
            )}
            key={tab.id}
            onClick={(event) => onSelect(tab.id, event)}
            title={tab.title}
            type="button"
          >
            {Icon ? <Icon className="size-3.5 shrink-0" /> : null}
            <span>{tab.label}</span>
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent-strong transition-opacity",
                active ? "opacity-100" : "opacity-0",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
