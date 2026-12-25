import { type ReactNode, useState } from "react";

import { Collapse } from "../Collapse/index.ts";
import { CAP_CHIP_CLASS, CapChip } from "./CapChip.tsx";
import { CapMoreButton } from "./CapMoreButton.tsx";

/**
 * The CAP-AND-EXPAND list, ONE component: the head items render, the OLDER
 * tail sits inside a Collapse (the reveal is a height animation, never a
 * swap -- the rail's contract) and the disclosure button rides below.
 *
 * Two disclosure faces:
 * - `variant="more"` (default, the family vertical-list design — DecisionsCard's
 *   Show more / Show less outline pill via `CapMoreButton`);
 * - `variant="count"` for inline horizontal chip rows where the `+N` count chip
 *   (`CapChip`) belongs on the same meta line.
 *
 * The cap STATE stays the CALLER's where a citation click must force the
 * list open (the run section owns the rail's states) -- pass `expanded` +
 * `onToggle(next)`; pass only `onToggle` (or neither) and the list owns a
 * plain boolean. `reverse` renders the NEWEST-first convention (head = the
 * last `cap` items) without the caller slicing.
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
}: {
  items: T[];
  /** the second arg is the item's index in the ORIGINAL array */
  renderItem: (item: T, index: number) => ReactNode;
  cap?: number;
  expanded?: boolean;
  onToggle?: (next: boolean) => void;
  /** newest-first: the head shows the LAST `cap` items, the tail the rest */
  reverse?: boolean;
  headClassName?: string;
  tailClassName?: string;
  chipClassName?: string;
  /** the items are `<li>` rows: the head/tail containers carry
      role="list" (a plain div parent reads as an invalid listitem in
      the a11y tree -- the audit's listitem rule) */
  listRole?: boolean;
  /** "more" = the family Show more/Show less button (vertical lists); "count" = inline +N chip */
  variant?: "more" | "count";
}) {
  const [ownOpen, setOwnOpen] = useState(false);
  const isControlled = onToggle !== undefined;
  const open = isControlled ? Boolean(expanded) : ownOpen;
  const setOpen = (next: boolean) => (isControlled ? onToggle?.(next) : setOwnOpen(next));
  const hidden = Math.max(0, items.length - cap);
  const ordered = reverse ? [...items].reverse() : items;
  const shown = ordered.slice(0, cap);
  const tail = ordered.slice(cap);
  // the ORIGINAL index (the keyed/open-state consumers' identity -- a
  // reversed VIEW must not renumber the items)
  const origin = (item: T) => items.indexOf(item);
  const role = listRole ? "list" : undefined;
  return (
    <>
      <div className={headClassName} role={role}>
        {shown.map((item) => renderItem(item, origin(item)))}
      </div>
      {/* the Collapse wrapper carries NO list class: the tail's own
          container is the styled box, and a second copy on the wrapper
          double-applied the horizontal padding (the tail sat 4px deeper
          than the head) while leaving the head/tail seam gapless -- the
          caller's tail class owns the seam margin */}
      <Collapse open={open} unmountAfterHide>
        <div className={tailClassName} role={role}>
          {tail.map((item) => renderItem(item, origin(item)))}
        </div>
      </Collapse>
      {hidden > 0 ? (
        variant === "count" ? (
          <CapChip
            className={chipClassName ?? CAP_CHIP_CLASS}
            expanded={open}
            hidden={hidden}
            onToggle={() => setOpen(!open)}
          />
        ) : (
          <div className="mt-2 flex justify-start">
            <CapMoreButton className={chipClassName} expanded={open} hidden={hidden} onToggle={() => setOpen(!open)} />
          </div>
        )
      ) : null}
    </>
  );
}
