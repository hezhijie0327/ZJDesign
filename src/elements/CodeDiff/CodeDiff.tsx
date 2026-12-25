import { diffLines } from "diff";
import { useMemo } from "react";

import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { DiffStat } from "../DiffStat/DiffStat.tsx";

export interface CodeDiffProps {
  before: string;
  after: string;
  filename?: string;
  /** Collapse unchanged runs to one context line around changes */
  context?: number;
  className?: string;
}

type Row = { kind: "add" | "del" | "same" | "gap"; text: string; beforeNo?: number; afterNo?: number };

/** CodeDiff: the line diff — green adds, red deletes, mono gutter numbers.
 *  Unified-view only (the review face); runs beyond `context` unchanged
 *  lines collapse to a gap. */
export function CodeDiff({ before, after, filename, context = 3, className }: CodeDiffProps) {
  const t = useZjT();
  const rows = useMemo<Row[]>(() => {
    const parts = diffLines(before, after);
    const all: Row[] = [];
    let beforeNo = 0;
    let afterNo = 0;
    for (const part of parts) {
      const lines = part.value.replace(/\n$/, "").split("\n");
      const kind = part.added ? "add" : part.removed ? "del" : "same";
      for (const line of lines) {
        if (kind !== "add") beforeNo += 1;
        if (kind !== "del") afterNo += 1;
        all.push({
          kind,
          text: line,
          beforeNo: kind === "add" ? undefined : beforeNo,
          afterNo: kind === "del" ? undefined : afterNo,
        });
      }
    }
    // collapse long same-runs
    const out: Row[] = [];
    let run: number[] = [];
    const flush = () => {
      if (run.length > context * 2 + 1) {
        out.push(...run.slice(0, context).map((i) => all[i]!));
        out.push({ kind: "gap", text: `⋯ ${t("diff.hiddenLines", { n: run.length - context * 2 })}` });
        out.push(...run.slice(-context).map((i) => all[i]!));
      } else {
        out.push(...run.map((i) => all[i]!));
      }
      run = [];
    };
    all.forEach((row, i) => {
      if (row.kind === "same") {
        run.push(i);
      } else {
        flush();
        out.push(row);
      }
    });
    flush();
    return out;
  }, [before, after, context, t]);
  const adds = rows.filter((r) => r.kind === "add").length;
  const dels = rows.filter((r) => r.kind === "del").length;
  const rowKeySeq = new Map<string, number>();
  const rowKeyOf = (row: Row): string => {
    const base = `${row.kind}:${row.beforeNo ?? ""}:${row.afterNo ?? ""}:${row.text}`;
    const next = (rowKeySeq.get(base) ?? 0) + 1;
    rowKeySeq.set(base, next);
    return `${base}#${next}`;
  };
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-card border border-line bg-code-bg font-mono text-xs leading-relaxed",
        className,
      )}
    >
      {filename ? (
        <figcaption className="flex items-center justify-between gap-3 border-b border-line/70 px-3 py-1.5">
          <span className="text-ink-2">{filename}</span>
          <DiffStat adds={adds} dels={dels} />
        </figcaption>
      ) : null}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <tbody>
            {rows.map((row) => (
              <tr
                className={cn(
                  row.kind === "add" && "bg-ok-soft text-ok",
                  row.kind === "del" && "bg-danger-soft text-danger",
                  row.kind === "gap" && "bg-surface-2/60 text-ink-3",
                )}
                key={rowKeyOf(row)}
              >
                <td className="w-10 select-none border-e border-line/60 px-2 text-end text-ink-3">
                  {row.beforeNo ?? ""}
                </td>
                <td className="w-10 select-none border-e border-line/60 px-2 text-end text-ink-3">
                  {row.afterNo ?? ""}
                </td>
                <td className="whitespace-pre-wrap break-all px-2">
                  {row.kind === "add" ? `+ ${row.text}` : row.kind === "del" ? `- ${row.text}` : `  ${row.text}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
