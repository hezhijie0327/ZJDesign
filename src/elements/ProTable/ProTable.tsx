import { type ReactNode, useMemo, useState } from "react";

import { cn } from "../../styles/index.ts";
import { Pagination } from "../Pagination/index.ts";
import { SortHeader, type SortState, useSortState } from "../SortHeader/index.ts";

export interface ProColumn<T> {
  key: string;
  title: ReactNode;
  render: (row: T) => ReactNode;
  sortable?: boolean;
  /** Extract the sort value (string/number compare) */
  sortValue?: (row: T) => string | number;
  align?: "start" | "end" | "center";
  className?: string;
}

export interface ProTableProps<T> {
  rows: readonly T[];
  columns: readonly ProColumn<T>[];
  /** Client pagination page size (omit = all rows) */
  pageSize?: number;
  /** Row key (defaults to index) */
  rowKey?: (row: T, index: number) => string;
  /** Clickable rows */
  onRowClick?: (row: T) => void;
  /** Rows per page label (i18n) */
  labels?: { pager?: string };
  className?: string;
}

const compare = (a: string | number, b: string | number): number =>
  typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b));

/** ProTable: the Table with the working extras — sortable headers (the
 *  SortHeader cycle contract) and client-side Pagination. The data-panel
 *  face for admin/debug surfaces. */
export function ProTable<T>({ rows, columns, pageSize, rowKey, onRowClick, labels, className }: ProTableProps<T>) {
  const { sort, cycleSort } = useSortState<string>();
  const [page, setPage] = useState(1);
  const sorted = useMemo(() => {
    if (!sort.key) return rows;
    const column = columns.find((c) => c.key === sort.key);
    if (!column?.sortValue) return rows;
    const dir = sort.asc ? 1 : -1;
    return [...rows].sort((a, b) => dir * compare(column.sortValue!(a), column.sortValue!(b)));
  }, [rows, sort, columns]);
  const pageCount = pageSize ? Math.max(1, Math.ceil(sorted.length / pageSize)) : 1;
  const safePage = Math.min(page, pageCount);
  const visible = pageSize ? sorted.slice((safePage - 1) * pageSize, safePage * pageSize) : sorted;
  const table = (
    <div className={cn("overflow-x-auto rounded-xl border border-line bg-surface", className)}>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-line bg-surface-2/50">
            {columns.map((column) => {
              const active = sort.key === column.key;
              return (
                <th
                  aria-sort={active ? (sort.asc ? "ascending" : "descending") : undefined}
                  className={cn(
                    "px-4 py-2 text-xs font-medium text-ink-3",
                    column.align === "end" ? "text-right" : column.align === "center" ? "text-center" : "text-left",
                    column.className,
                  )}
                  key={column.key}
                >
                  {column.sortable ? (
                    <SortHeader
                      columnKey={column.key}
                      label={column.title}
                      onCycle={cycleSort}
                      sort={sort as SortState<string>}
                    />
                  ) : (
                    column.title
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {visible.map((row, i) => (
            <tr
              className={cn(
                "border-b border-line/60 transition-colors last:border-b-0",
                onRowClick && "cursor-pointer hover:bg-surface-2",
              )}
              key={rowKey ? rowKey(row, i) : i}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
            >
              {columns.map((column) => (
                <td
                  className={cn(
                    "px-4 py-2 text-ink-2",
                    column.align === "end" ? "text-right" : column.align === "center" ? "text-center" : "text-left",
                    column.className,
                  )}
                  key={column.key}
                >
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  if (!pageSize) return table;
  return (
    <div className="flex flex-col gap-3">
      {table}
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-ink-3">
          {labels?.pager ??
            `${(safePage - 1) * pageSize + 1}–${Math.min(safePage * pageSize, sorted.length)} / ${sorted.length}`}
        </span>
        <Pagination onPageChange={setPage} page={safePage} pageCount={pageCount} />
      </div>
    </div>
  );
}
