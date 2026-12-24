import type { ReactNode } from "react";

import { cn, TABLE_HEAD_ROW, TABLE_SHELL, TABLE_TD, TABLE_TH } from "../../styles/index.ts";

/** One resolved column of the shared table renderer: the header node is
 *  final (a plain label or a sort button), the cell factory receives the
 *  row and its index. */
export interface TableBaseColumn<R> {
  key: string;
  header: ReactNode;
  /** Extra th attributes (aria-sort et al.) */
  thProps?: Record<string, unknown>;
  thClassName?: string;
  tdClassName?: string;
  cell: (row: R, index: number) => ReactNode;
}

export interface TableBaseProps<R> {
  columns: readonly TableBaseColumn<R>[];
  rows: readonly R[];
  /** Stable row key (falls back to the index) */
  rowKey?: (row: R, index: number) => string;
  /** Accessible caption describing the table (sr-only) */
  caption?: string;
  /** Row click handler (hover/selected affordances follow) */
  onRowClick?: (row: R) => void;
  /** Keep the row hover affordance even without onRowClick (the semantic
   *  Table's reading rhythm); ProTable leaves it to interactivity */
  interactive?: boolean;
  /** Pin the header row to the top of a scrolling container on a solid
   *  `bg-surface` ground (never glass over scrolling table rows) */
  stickyHeader?: boolean;
  className?: string;
}

/** The ONE `<table>` renderer: hairline shell (`TABLE_SHELL`), `TABLE_TH` /
 *  `TABLE_TD` rhythm, hairline row dividers. Table (semantic base) and
 *  ProTable (the data-panel face) both render through it. */
export function TableBase<R>({
  columns,
  rows,
  rowKey,
  caption,
  onRowClick,
  interactive,
  stickyHeader = false,
  className,
}: TableBaseProps<R>) {
  const hover = interactive ?? Boolean(onRowClick);
  return (
    <div className={cn(TABLE_SHELL, className)}>
      <table className="w-full border-collapse text-sm">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr className={TABLE_HEAD_ROW}>
            {columns.map((column) => (
              <th
                className={cn(TABLE_TH, stickyHeader && "sticky top-0 z-10 bg-surface", column.thClassName)}
                key={column.key}
                scope="col"
                {...column.thProps}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row, i) => (
            <tr
              className={cn(
                "transition-colors last:border-b-0",
                hover && "hover:bg-surface-2",
                onRowClick && "cursor-pointer",
              )}
              key={rowKey ? rowKey(row, i) : i}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
            >
              {columns.map((column) => (
                <td className={cn(TABLE_TD, column.tdClassName)} key={column.key}>
                  {column.cell(row, i)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
