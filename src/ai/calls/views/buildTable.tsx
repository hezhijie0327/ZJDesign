// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Table } from "lucide-react";
import { Table as DataTable } from "../../../elements/Table/Table.tsx";
import { CITE_CHIP } from "../../../styles/index.ts";
import type { ToolView } from "../types.ts";

/** The build_table view: the structured-evidence matrix in the family
    `Table` hairline shell (no grey wrapper slab around an already-shelled
    table), citation refs in the house `[n]` chips and the note as a quiet
    footnote under the bottom rule. */
export const buildTableView: ToolView = {
  Icon: Table,
  label: ({ call }) => call.q || String(call.args?.title ?? ""),
  metric: ({ call, t }) =>
    call.status === "pending"
      ? t("ai_extract_running")
      : call.status === "ok"
        ? t("ai_extract_done", { n: String(call.n ?? (Array.isArray(call.args?.rows) ? call.args.rows.length : 0)) })
        : null,
  Content: ({ call, t }) => {
    const columns = (Array.isArray(call.args?.columns) ? call.args.columns : []) as string[];
    const rows = (Array.isArray(call.args?.rows) ? call.args.rows : []) as Array<{
      cells?: unknown[];
      refs?: unknown[];
    }>;
    if (!columns.length || !rows.length) {
      return null;
    }
    const withRefs = rows.some((row) => (row.refs ?? []).length > 0);
    const tableRows = rows.map((row, ri) => ({ id: String(ri), ...row }));
    const tableColumns = [
      ...columns.map((col, ci) => ({
        key: String(ci),
        label: String(col),
        render: (row: (typeof tableRows)[number]) => (
          <span className="text-control leading-relaxed text-ink" dir="auto">
            {String(row.cells?.[ci] ?? "")}
          </span>
        ),
      })),
      ...(withRefs
        ? [
            {
              key: "refs",
              label: t("ai_search_sources"),
              render: (row: (typeof tableRows)[number]) => (
                <span className="flex flex-wrap items-center gap-1">
                  {(row.refs ?? []).map(String).map((ref) => (
                    <span className={CITE_CHIP} key={ref}>
                      [{ref}]
                    </span>
                  ))}
                </span>
              ),
            },
          ]
        : []),
    ];
    const note = typeof call.args?.note === "string" ? call.args.note.trim() : "";
    return (
      <div className="mt-1 space-y-1.5">
        <DataTable
          caption={String(call.args?.title ?? columns.join(" / "))}
          columns={tableColumns}
          rowKey={(row) => row.id}
          rows={tableRows}
        />
        {note ? (
          <p className="px-1 text-xs leading-relaxed text-ink-3" dir="auto">
            {note}
          </p>
        ) : null}
      </div>
    );
  },
  expandable: ({ call }) =>
    Array.isArray(call.args?.rows) && call.args.rows.length > 0 && Array.isArray(call.args?.columns),
};
