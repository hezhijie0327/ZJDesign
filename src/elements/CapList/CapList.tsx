import { type ReactNode, useState } from "react";

import { Collapse } from "../Collapse/Collapse.tsx";
import { CapChip } from "./CapChip.tsx";
import { CapMoreButton } from "./CapMoreButton.tsx";

export interface CapListProps<T> {
  items: T[];
  /** the second arg is the item's index in the ORIGINAL array */
  renderItem: (item: T, index: number) => ReactNode;
  cap?: number;
  /** Controlled open state — the list is controlled ONLY when `expanded` is
   *  provided (`onToggle` alone never freezes the list at closed) */
  expanded?: boolean;
  onToggle?: (next: boolean) => void;
  /** newest-first: the head shows the LAST `cap` items, the tail the rest */
  reverse?: boolean;
  headClassName?: string;
  tailClassName?: string;
  chipClassName?: string;
  /** Wraps head and tail in ONE `role="list"` container so `<li>` rows share
   *  a single list parent (no split two-list tree) */
  listRole?: boolean;
  /** "more" = the family Show more/Show less button (vertical lists); "count" = inline +N chip */
  variant?: "more" | "count";
}

/**
 * The CAP-AND-EXPAND list, ONE component: the head items render, the OLDER
 * tail sits inside a Collapse (the reveal is a height animation, never a
 * swap -- the rail's contract) and the disclosure button rides in the SAME
 * flex container so tail `Collapse` and `CapChip` participate in the
 * container's flex-wrap flow instead of breaking row rhythm as block
 * siblings. `reverse` computes ORIGINAL indices arithmetically (never
 * `items.indexOf`, which is O(n²) and mis-maps duplicate item references).
 */
export function CapList<T>({
  items,
  renderItem,
  cap = 4,
  expanded,
  onToggle,
  reverse = false,
  headClassName = "",
  tailClassName = "",
  chipClassName,
  listRole = false,
  variant = "more",
}: CapListProps<T>) {
  const [ownOpen, setOwnOpen] = useState(false);
  const isControlled = expanded !== undefined;
  const open = isControlled ? expanded : ownOpen;
  const setOpen = (next: boolean) => {
    if (!isControlled) setOwnOpen(next);
    onToggle?.(next);
  };
  const hidden = Math.max(0, items.length - cap);
  const ordered = reverse ? [...items].reverse() : items;
  const shown = ordered.slice(0, cap);
  const tail = ordered.slice(cap);
  const originalIndex = (orderedPosition: number) => (reverse ? items.length - 1 - orderedPosition : orderedPosition);

  return (
    <div
      role={listRole ? "list" : undefined}
      className={headClassName.includes("flex") ? headClassName : `flex flex-col ${headClassName}`.trim()}
    >
      {shown.map((item, localIdx) => renderItem(item, originalIndex(localIdx)))}
      {/* Collapse stays a direct flex child of the one list/flex container so
          the tail folds as a unit inside the wrap row */}
      <Collapse open={open} unmountAfterHide>
        <div className={tailClassName}>
          {tail.map((item, localIdx) => renderItem(item, originalIndex(cap + localIdx)))}
        </div>
      </Collapse>
      {hidden > 0 ? (
        variant === "count" ? (
          <CapChip className={chipClassName} expanded={open} hidden={hidden} onToggle={() => setOpen(!open)} />
        ) : (
          <div className="mt-2 flex w-full justify-start">
            <CapMoreButton className={chipClassName} expanded={open} hidden={hidden} onToggle={() => setOpen(!open)} />
          </div>
        )
      ) : null}
    </div>
  );
}
