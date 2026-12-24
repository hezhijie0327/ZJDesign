import type { ReactNode } from "react";

import { cn, PRESS } from "../styles/index.ts";
import { SafeArea } from "./SafeArea.tsx";

export interface TabBarItem {
  key: string;
  label: ReactNode;
  icon?: ReactNode;
}

export interface TabBarProps {
  items: readonly TabBarItem[];
  activeKey?: string;
  onPick?: (key: string) => void;
  className?: string;
}

/** TabBar: the mobile bottom tab strip (floating-chrome glass ground,
 *  safe-area padded via the SafeArea it composes) — icon over label, the
 *  active tab in the accent ink. */
export function TabBar({ items, activeKey, onPick, className }: TabBarProps) {
  return (
    <nav
      aria-label="tabs"
      className={cn(
        "border-t border-glass-line bg-glass shadow-glass backdrop-blur-glass backdrop-saturate-125",
        className,
      )}
    >
      <SafeArea edges="bottom">
        <div className="mx-auto flex max-w-lg">
          {items.map((item) => {
            const on = item.key === activeKey;
            return (
              <button
                aria-current={on ? "page" : undefined}
                className={cn(
                  "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 rounded-field text-micro",
                  PRESS,
                  on ? "text-accent" : "text-ink-3 hover:text-ink",
                )}
                key={item.key}
                onClick={() => onPick?.(item.key)}
                type="button"
              >
                <span className="[&>svg]:size-5">{item.icon}</span>
                {item.label}
              </button>
            );
          })}
        </div>
      </SafeArea>
    </nav>
  );
}
