import type { ReactNode } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { cn } from "../../styles/cn.ts";
import { CARD, DIVIDE_LIST, LIST_ROW } from "../../styles/fragments.ts";
import { LoopList } from "./LoopList.tsx";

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
  /** Loop wheel mode: infinite vertical looping list with a fixed center selection band and anime.js spring snap (iOS picker style). */
  loop?: boolean;
  /** Controlled selected item id in `loop` mode */
  value?: string;
  /** Uncontrolled initial selected item id in `loop` mode */
  defaultValue?: string;
  /** Selection callback in `loop` mode (click / scroll snap settle / keyboard). `detail.source` distinguishes click vs scroll vs keyboard. */
  onValueChange?: (id: string, detail?: { source: "click" | "scroll" | "keyboard" }) => void;
  /** Accessible listbox label in `loop` mode (also prefixes option aria-labels as `${label} ${text}`) */
  label?: string;
  /** Visible odd row count in `loop` mode (default 5, normalized to odd >= 3) */
  visibleRows?: number;
}

/** List: the DIVIDE_LIST rows in the CARD shell — leading slot, title +
 *  description, trailing slot. Interactive rows render native `<Button
 *  variant="bare">` (real keyboard Enter/Space + `disabled` attribute); passive
 *  rows render plain divs (never `role="button"` without tabindex or a
 *  `cursor-pointer` on disabled rows). */
export function List({
  items,
  card = true,
  className,
  loop = false,
  value,
  defaultValue,
  onValueChange,
  label,
  visibleRows = 5,
}: ListProps) {
  if (loop) {
    const wheel = (
      <LoopList
        items={items}
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        label={label}
        visibleRows={visibleRows}
      />
    );
    if (!card) return <div className={className}>{wheel}</div>;
    return <div className={cn(CARD, "overflow-hidden", className)}>{wheel}</div>;
  }

  const body = (
    <div className={DIVIDE_LIST}>
      {items.map((item) => {
        const inner = (
          <>
            {item.leading}
            <span className="min-w-0 flex-1 text-left">
              <span className="block truncate text-sm font-medium text-ink">{item.title}</span>
              {item.description ? (
                <span className="mt-0.5 block truncate text-xs text-ink-3">{item.description}</span>
              ) : null}
            </span>
            {item.trailing}
          </>
        );
        if (item.onClick) {
          return (
            <Button
              variant="bare"
              key={item.id}
              disabled={item.disabled}
              className={cn(LIST_ROW, "w-full text-left dur-fast ease-standard")}
              onClick={item.disabled ? undefined : item.onClick}
            >
              {inner}
            </Button>
          );
        }
        return (
          <div className={cn(LIST_ROW, "hover:bg-transparent", item.disabled && "opacity-40")} key={item.id}>
            {inner}
          </div>
        );
      })}
    </div>
  );
  if (!card) return <div className={className}>{body}</div>;
  return <div className={cn(CARD, "overflow-hidden", className)}>{body}</div>;
}
