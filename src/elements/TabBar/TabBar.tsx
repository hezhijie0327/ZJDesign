import type { ReactNode } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { GLASS, PRESS } from "../../styles/fragments.ts";
import { SafeArea } from "../SafeArea/SafeArea.tsx";

export interface TabBarItem {
  key: string;
  label: ReactNode;
  icon?: ReactNode;
}

export interface TabBarProps {
  items: readonly TabBarItem[];
  activeKey?: string;
  onPick?: (key: string) => void;
  /** Accessible label for the navigation landmark (defaults to localized mobile nav label) */
  label?: string;
  className?: string;
}

/** TabBar cell rhythm (`min-h-14`, icon over label — distinct from ActionDock's
 *  `min-h-12` action cells per DESIGN §10; `aria-current="page"` navigation role). */
const TAB_BAR_ITEM = "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 rounded-field text-control";

/** TabBar: the mobile bottom tab strip (glass ground via `GLASS` fragment,
 *  safe-area padded via the SafeArea it composes) — icon over label, the
 *  active tab in the accent ink with `aria-current="page"`. */
export function TabBar({ items, activeKey, onPick, label, className }: TabBarProps) {
  const t = useZjT();
  return (
    <nav aria-label={label ?? t("nav.mobileNav")} className={cn(GLASS, "border-x-0 border-b-0 border-t", className)}>
      <SafeArea edges="bottom">
        <div className="mx-auto flex max-w-lg">
          {items.map((item) => {
            const on = item.key === activeKey;
            return (
              <Button
                aria-current={on ? "page" : undefined}
                className={cn(TAB_BAR_ITEM, PRESS, on ? "text-accent" : "text-ink-3 hover:text-ink")}
                key={item.key}
                onClick={() => onPick?.(item.key)}
                variant="bare"
              >
                <span className="[&>svg]:size-5">{item.icon}</span>
                {item.label}
              </Button>
            );
          })}
        </div>
      </SafeArea>
    </nav>
  );
}
