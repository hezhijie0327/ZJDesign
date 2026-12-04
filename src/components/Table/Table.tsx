import type { ReactNode } from "react";

import { cn, META } from "../../styles/index.ts";

export interface TableColumn<R> {
  key: string;
  /** Column header label */
  label: ReactNode;
  /** Cell renderer; defaults to the raw field value */
  render?: (row: R) => ReactNode;
  /** Cell class (width/alignment); the row rhythm comes from the shell */
  className?: string;
}

export interface TableProps<R> {
  columns: TableColumn<R>[];
  rows: R[];
  /** Stable row key */
  rowKey: (row: R) => string;
  /** Accessible caption describing the table */
  caption: string;
  /** Row click handler (hover/selected affordances follow) */
  onRowClick?: (row: R) => void;
  className?: string;
}

/** The family table: hairline shell, mono header on the muted tier, rows in
 *  the LIST_ROW rhythm. A semantic <table> — sort/filter state stays with
 *  the caller. */
export function Table<R>({ columns, rows, rowKey, caption, onRowClick, className }: TableProps<R>) {
  return (
    <div className={cn("overflow-x-auto rounded-xl border border-line bg-surface", className)}>
      <table className="w-full border-collapse text-left text-sm">
        <caption className={cn(META, "sr-only")}>{caption}</caption>
        <thead>
          <tr className="border-b border-line bg-surface-2/50">
            {columns.map((column) => (
              <th
                key={column.key}
                className={cn("px-4 py-2.5 font-mono text-xs font-medium text-ink-3", column.className)}
                scope="col"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line/70">
          {rows.map((row) => (
            <tr
              key={rowKey(row)}
              className={cn("transition-colors hover:bg-surface-2", onRowClick && "cursor-pointer")}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
            >
              {columns.map((column) => (
                <td key={column.key} className={cn("px-4 py-3 align-middle text-ink", column.className)}>
                  {column.render ? column.render(row) : String((row as Record<string, unknown>)[column.key] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
