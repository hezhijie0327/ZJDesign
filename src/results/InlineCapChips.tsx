// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { ReactNode } from "react";

import { CapChip } from "../elements/CapList/CapChip.tsx";
import { useCapExpand } from "../hooks/useCapExpand.ts";
import { cn } from "../styles/cn.ts";
import { CHIP, PRESS } from "../styles/fragments.ts";

export interface InlineCapChipsProps<T> {
  items: readonly T[];
  cap: number;
  renderItem: (item: T, index: number) => ReactNode;
  /** Accessible/full-list title on the `+N` chip (defaults to joined strings for string lists) */
  title?: string;
  className?: string;
}

/** ONE shared inline cap-and-expand row for chip lists (tags, source pills):
 *  head `cap` items render inline and the `+N` / collapse toggle chip reveals
 *  the rest in place — eliminates the per-card slice + `useCapExpand` +
 *  `CapChip` copy-paste while keeping one horizontal wrap row. */
export function InlineCapChips<T>({ items, cap, renderItem, title, className }: InlineCapChipsProps<T>) {
  const { expanded, toggle, hidden } = useCapExpand(items.length, cap);
  const shown = expanded ? items : items.slice(0, cap);
  const resolvedTitle =
    title ?? (items.every((item) => typeof item === "string") ? (items as readonly string[]).join(", ") : undefined);
  return (
    <div className={cn("mt-1.5 flex min-w-0 flex-wrap items-center gap-1 text-xs", className)}>
      {shown.map((item, index) => (
        <span className="inline-flex min-w-0" key={index}>
          {renderItem(item, index)}
        </span>
      ))}
      {hidden > 0 ? (
        <CapChip
          className={cn(
            CHIP,
            "shrink-0 min-h-5 px-2 py-0 text-ink-3 leading-4 hover:border-accent-strong/40 hover:text-ink",
            PRESS,
          )}
          expanded={expanded}
          hidden={hidden}
          onToggle={toggle}
          title={resolvedTitle}
        />
      ) : null}
    </div>
  );
}
