// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ArrowDown, ArrowUp } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { cn } from "../../styles/cn.ts";
import type { SortState } from "./tableSort.ts";

/** Sortable-table header button: label + direction arrow while the column is
    the active sort.  Pair the `<th>` with `aria-sort` on the caller side. */
export interface SortHeaderProps<K extends string> {
  label: ReactNode;
  columnKey: K;
  sort: SortState<K>;
  onCycle: (key: K) => void;
}

export function SortHeader<K extends string>({ label, columnKey, sort, onCycle }: SortHeaderProps<K>) {
  const active = sort.key === columnKey;
  return (
    <Button
      variant="bare"
      className={cn(
        "inline-flex items-center gap-1 text-control font-medium transition-colors",
        active ? "text-accent" : "text-ink-3 hover:text-ink",
      )}
      onClick={() => {
        onCycle(columnKey);
      }}
      type="button"
    >
      {label}
      {active ? (
        <span aria-hidden="true" className="inline-flex">
          {sort.asc ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />}
        </span>
      ) : null}
    </Button>
  );
}
