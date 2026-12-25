// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { CircleHelp, NotebookPen } from "lucide-react";
import { argFactToItem, argGapToItem, FactListItem, GapListItem } from "../../ledgerItems.tsx";
import type { AiTranslate } from "../../types.ts";
import type { ToolRowProps, ToolView } from "../types.ts";
import { useToolTranslator } from "./toolT.ts";

interface LedgerArgFact {
  text?: unknown;
  tags?: unknown;
  supersedes?: unknown;
  retracts?: unknown;
}

interface LedgerArgGap {
  q?: unknown;
  why?: unknown;
  close_as?: unknown;
}

function factList(call: ToolRowProps["call"]): LedgerArgFact[] {
  return Array.isArray(call.args?.facts) ? (call.args.facts as LedgerArgFact[]) : [];
}

function gapList(call: ToolRowProps["call"], key: "open_gaps" | "close_gaps"): LedgerArgGap[] {
  return Array.isArray(call.args?.[key]) ? (call.args[key] as LedgerArgGap[]) : [];
}

function FindingsBody({ call, t: tProp }: { call: ToolRowProps["call"]; t?: AiTranslate }) {
  const t = useToolTranslator(tProp);
  const facts = factList(call).filter((fact) => String(fact.text ?? "").trim());
  const openGaps = gapList(call, "open_gaps").filter((gap) => String(gap.q ?? "").trim());
  const closeGaps = gapList(call, "close_gaps").filter((gap) => String(gap.q ?? "").trim());
  if (!facts.length && !openGaps.length && !closeGaps.length) {
    return null;
  }
  return (
    <div className="mt-1 space-y-2">
      {/* Tool args carry no host locate callback on ToolRowProps -> items
          render non-interactive phantom `Citation` chips (never dead links). */}
      <ul className="space-y-1.5">
        {facts.map((fact, index) => (
          <FactListItem density="fold" fact={argFactToItem(fact as Record<string, unknown>, index)} key={index} />
        ))}
      </ul>
      {openGaps.length || closeGaps.length ? (
        <div className="space-y-1.5 pt-1">
          <p className="flex items-center gap-1.5 px-0.5 text-xs font-medium text-ink-3">
            <CircleHelp aria-hidden="true" className="size-3.5 shrink-0" />
            <span>{t("ai_findings_gaps")}</span>
            <span className="font-mono tabular-nums">{openGaps.length}</span>
          </p>
          <ul className="space-y-1.5">
            {openGaps.map((gap, index) => (
              <GapListItem
                density="fold"
                gap={argGapToItem(gap as Record<string, unknown>, false, index)}
                key={`open-${index}`}
              />
            ))}
            {closeGaps.map((gap, index) => (
              <GapListItem
                density="fold"
                gap={argGapToItem(gap as Record<string, unknown>, true, index)}
                key={`close-${index}`}
              />
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export const recordFindingsView: ToolView = {
  Icon: NotebookPen,
  label: ({ t }) => t("ai_learnings_row"),
  metric: ({ call, t }) =>
    call.status === "pending"
      ? t("ai_learnings_running")
      : call.status === "ok"
        ? t("ai_learnings_done", { n: String(call.n ?? factCount(call)) })
        : null,
  Content: ({ call, t }) => <FindingsBody call={call} t={t} />,
  expandable: ({ call }) =>
    factCount(call) > 0 || gapList(call, "open_gaps").length > 0 || gapList(call, "close_gaps").length > 0,
};

function factCount(call: ToolRowProps["call"]): number {
  return factList(call).filter((fact) => String(fact.text ?? "").trim()).length;
}
