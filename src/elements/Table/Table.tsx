import type { ReactNode } from "react";

import { cn } from "../../styles/cn.ts";
import type { TableBaseColumn } from "./TableBase.tsx";
import { TableBase } from "./TableBase.tsx";

export interface TableColumn<R> {
  key: string;
  /** Column header label */
  label?: ReactNode;
  /** Alias for `label` matching ProColumn (`label ?? title`) */
  title?: ReactNode;
  /** Cell renderer; defaults to the raw field value */
  render?: (row: R) => ReactNode;
  /** Cell class (width/alignment); the row rhythm comes from the shell */
  className?: string;
}

export interface TableProps<R> {
  columns: readonly TableColumn<R>[];
  rows: readonly R[];
  /** Stable row key */
  rowKey: (row: R) => string;
  /** Accessible caption describing the table */
  caption: string;
  /** Row click handler (hover/selected affordances follow) */
  onRowClick?: (row: R) => void;
  /** Pin the header row on a solid `bg-surface` ground */
  stickyHeader?: boolean;
  className?: string;
}

/** The family table: hairline shell, `TABLE_TH` header on the muted tier,
 *  `TABLE_TD` rows. A semantic <table> — sort/filter state stays with the
 *  caller. Hover/click affordances engage only when `onRowClick` is given. */
export function Table<R>({ columns, rows, rowKey, caption, onRowClick, stickyHeader, className }: TableProps<R>) {
  const base: TableBaseColumn<R>[] = columns.map((column) => ({
    cell: (row) => (column.render ? column.render(row) : String((row as Record<string, unknown>)[column.key] ?? "")),
    header: column.label ?? column.title,
    key: column.key,
    tdClassName: cn("text-start text-ink", column.className),
    thClassName: cn("text-start", column.className),
  }));
  return (
    <TableBase
      caption={caption}
      columns={base}
      interactive={Boolean(onRowClick)}
      onRowClick={onRowClick}
      rowKey={(row) => rowKey(row)}
      rows={rows}
      stickyHeader={stickyHeader}
      className={className}
    />
  );
}
