import { CircleCheck, CircleX, Minus } from "lucide-react";
import type { ReactNode } from "react";

import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import type { TableBaseColumn } from "../Table/TableBase.tsx";
import { TableBase } from "../Table/TableBase.tsx";

export interface ComparisonRow {
  /** The row label (first column, rendered `<th scope="row">`) */
  feature: ReactNode;
  /** Cell per column: boolean → check/cross icon, null → dash, node → text */
  values: readonly (boolean | null | ReactNode)[];
  highlight?: boolean;
}

export interface ComparisonTableProps {
  /** Column headers (excluding the feature column) */
  columns: readonly ReactNode[];
  rows: readonly ComparisonRow[];
  /** Zero-based column index to highlight (the recommended pick) */
  highlightColumn?: number;
  /** Optional sr-only caption describing the matrix */
  caption?: string;
  className?: string;
}

/** ComparisonTable: the feature-by-product matrix — rendered through the ONE
 *  `TableBase` renderer (`<th scope="col">` headers, `<th scope="row">` feature
 *  column via `rowHeaderKey`, optional sr-only caption) instead of a forked
 *  `<table>`. Boolean cells wear solid status tokens (`text-ok` / `text-ink-3`,
 *  no alpha status icons under 3:1). */
export function ComparisonTable({ columns, rows, highlightColumn, caption, className }: ComparisonTableProps) {
  const t = useZjT();

  const renderCell = (value: boolean | null | ReactNode | undefined) => {
    if (value === true) return <CircleCheck aria-label={t("comparison.yes")} className="mx-auto size-4 text-ok" />;
    if (value === false) return <CircleX aria-label={t("comparison.no")} className="mx-auto size-4 text-ink-3" />;
    if (value === null || value === undefined)
      return <Minus aria-hidden="true" className="mx-auto size-4 text-ink-3" />;
    return <span className="text-control text-ink-2">{value}</span>;
  };

  const baseColumns: TableBaseColumn<ComparisonRow>[] = [
    {
      key: "__feature",
      header: "",
      cell: (row) => row.feature,
      thClassName: "text-start",
      tdClassName: (row) => cn("text-start font-medium", row.highlight ? "text-accent" : "text-ink"),
    },
    ...columns.map((column, i): TableBaseColumn<ComparisonRow> => {
      const highlighted = i === highlightColumn;
      return {
        key: `col-${i}`,
        header: column,
        thClassName: cn("text-center", highlighted ? "bg-accent-soft text-accent" : "text-ink"),
        tdClassName: cn("text-center", highlighted && "bg-accent-soft"),
        cell: (row) => renderCell(row.values[i]),
      };
    }),
  ];

  return (
    <TableBase
      caption={caption}
      className={className}
      columns={baseColumns}
      rowClassName={(row) => (row.highlight ? "bg-surface-2" : undefined)}
      rowHeaderKey="__feature"
      rows={rows}
    />
  );
}
