import { type ReactNode, useMemo, useState } from "react";

import { cn } from "../../styles/cn.ts";
import { META } from "../../styles/fragments.ts";
import { Pagination } from "../Pagination/Pagination.tsx";
import { SortHeader } from "../SortHeader/SortHeader.tsx";
import type { SortState } from "../SortHeader/tableSort.ts";
import { useSortState } from "../SortHeader/tableSort.ts";
import type { TableBaseColumn } from "../Table/TableBase.tsx";
import { TableBase } from "../Table/TableBase.tsx";

export interface ProColumn<T> {
  key: string;
  /** Column header label (alias `label` accepted — `label ?? title`) */
  title?: ReactNode;
  /** Optional alias for `title` matching `TableColumn` */
  label?: ReactNode;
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
  /** Accessible caption describing the table */
  caption?: string;
  /** Rows per page label (i18n) */
  labels?: { pager?: string };
  /** Pin the header row on a solid `bg-surface` ground */
  stickyHeader?: boolean;
  className?: string;
}

const compare = (a: string | number, b: string | number): number =>
  typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b));

const alignClass = (align: ProColumn<never>["align"]): string =>
  align === "end" ? "text-end" : align === "center" ? "text-center" : "text-start";

/** ProTable: the Table with the working extras — sortable headers (the
 *  SortHeader cycle contract) and client-side Pagination. The data-panel
 *  face for admin/debug surfaces; the <table> markup itself rides the
 *  shared TableBase renderer. */
export function ProTable<T>({
  rows,
  columns,
  pageSize,
  rowKey,
  onRowClick,
  caption,
  labels,
  stickyHeader,
  className,
}: ProTableProps<T>) {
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
  const base: TableBaseColumn<T>[] = columns.map((column) => {
    const active = sort.key === column.key;
    const heading = column.label ?? column.title;
    return {
      cell: (row) => column.render(row),
      header: column.sortable ? (
        <SortHeader columnKey={column.key} label={heading} onCycle={cycleSort} sort={sort as SortState<string>} />
      ) : (
        heading
      ),
      key: column.key,
      tdClassName: cn(alignClass(column.align), column.className),
      thClassName: cn(alignClass(column.align), column.className),
      thProps: active ? { "aria-sort": sort.asc ? "ascending" : "descending" } : undefined,
    };
  });
  const table = (
    <TableBase
      caption={caption}
      className={className}
      columns={base}
      onRowClick={onRowClick}
      rowKey={rowKey}
      rows={visible}
      stickyHeader={stickyHeader}
    />
  );
  if (!pageSize) return table;
  return (
    <div className="flex flex-col gap-3">
      {table}
      <div className="flex items-center justify-between">
        <span className={META}>
          {labels?.pager ??
            (sorted.length === 0
              ? `0 / ${sorted.length}`
              : `${(safePage - 1) * pageSize + 1}–${Math.min(safePage * pageSize, sorted.length)} / ${sorted.length}`)}
        </span>
        <Pagination onPageChange={setPage} page={safePage} pageCount={pageCount} />
      </div>
    </div>
  );
}
