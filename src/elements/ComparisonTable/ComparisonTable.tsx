import { CircleCheck, CircleX, Minus } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

export interface ComparisonRow {
  /** The row label (first column) */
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
  className?: string;
}

/** ComparisonTable: the feature-by-product matrix — feature rows down,
 *  columns across, boolean cells as check/cross discs, `null` cells as a
 *  dash. The recommended column wears the accent-soft ground. */
export function ComparisonTable({ columns, rows, highlightColumn, className }: ComparisonTableProps) {
  const t = useZjT();
  const cell = (value: boolean | null | ReactNode) => {
    if (value === true) return <CircleCheck aria-label={t("comparison.yes")} className="mx-auto size-4 text-ok" />;
    if (value === false) return <CircleX aria-label={t("comparison.no")} className="mx-auto size-4 text-ink-3/70" />;
    if (value === null) return <Minus aria-hidden="true" className="mx-auto size-4 text-ink-3/60" />;
    return <span className="text-[13px] text-ink-2">{value}</span>;
  };
  return (
    <div className={cn("overflow-x-auto rounded-xl border border-line", className)}>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-line bg-surface-2/60">
            <th className="px-4 py-2.5 text-left text-xs font-medium text-ink-3" />
            {columns.map((column, i) => (
              <th
                className={cn(
                  "px-4 py-2.5 text-center font-medium",
                  i === highlightColumn ? "bg-accent-soft/60 text-accent" : "text-ink",
                )}
                key={i}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr className={cn("border-b border-line/60 last:border-b-0", row.highlight && "bg-surface-2/40")} key={ri}>
              <th
                className={cn("px-4 py-2 text-left font-medium", row.highlight ? "text-accent" : "text-ink")}
                scope="row"
              >
                {row.feature}
              </th>
              {row.values.map((value, i) => (
                <td className={cn("px-4 py-2 text-center", i === highlightColumn && "bg-accent-soft/60")} key={i}>
                  {cell(value)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

import { useZjT } from "../../i18n/index.ts";
