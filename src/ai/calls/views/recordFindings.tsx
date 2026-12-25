// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Check, CircleHelp, NotebookPen, RefreshCw, Undo2 } from "lucide-react";
import { useZjT } from "../../../i18n/index.ts";
import { InlineCiteText } from "../../citeText.tsx";
import { BodyRow } from "../bodyParts.tsx";
import type { ToolRowProps, ToolView } from "../types.ts";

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

/** The findings ledger body: what the sources established (fact cards with
    revision badges and concept tags) above what the evidence still owes
    (open gaps with their rationale, settled gaps with their close-out). */
function FindingsBody({ call }: { call: ToolRowProps["call"] }) {
  const t = useZjT();
  const facts = factList(call).filter((fact) => String(fact.text ?? "").trim());
  const openGaps = gapList(call, "open_gaps").filter((gap) => String(gap.q ?? "").trim());
  const closeGaps = gapList(call, "close_gaps").filter((gap) => String(gap.q ?? "").trim());
  if (!facts.length && !openGaps.length && !closeGaps.length) {
    return null;
  }
  return (
    <div className="mt-1 space-y-2">
      {facts.map((fact, index) => {
        const tags = Array.isArray(fact.tags)
          ? fact.tags
              .map((tag) => String(tag ?? "").trim())
              .filter(Boolean)
              .slice(0, 3)
          : [];
        const supersedes = typeof fact.supersedes === "number" ? fact.supersedes : undefined;
        const retracts = typeof fact.retracts === "number" ? fact.retracts : undefined;
        return (
          <BodyRow key={index}>
            <InlineCiteText className="text-control leading-relaxed text-ink" text={String(fact.text ?? "")} />
            {tags.length || supersedes !== undefined || retracts !== undefined ? (
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {supersedes !== undefined ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium leading-4 text-accent">
                    <RefreshCw aria-hidden="true" className="size-3" />
                    {t("ai.finding.supersedes", { id: supersedes })}
                  </span>
                ) : null}
                {retracts !== undefined ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-warning-soft px-2 py-0.5 text-xs font-medium leading-4 text-warning">
                    <Undo2 aria-hidden="true" className="size-3" />
                    {t("ai.finding.retracts", { id: retracts })}
                  </span>
                ) : null}
                {tags.map((tag) => (
                  <span
                    className="inline-flex items-center rounded-full bg-surface-2 px-2 py-0.5 text-xs leading-4 text-ink-2"
                    key={tag}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </BodyRow>
        );
      })}
      {openGaps.length || closeGaps.length ? (
        <div className="space-y-1.5 pt-1">
          <p className="flex items-center gap-1.5 px-0.5 text-xs font-medium text-ink-3">
            <CircleHelp aria-hidden="true" className="size-3.5 shrink-0" />
            <span>{t("ai_findings_gaps")}</span>
            <span className="font-mono tabular-nums">{openGaps.length}</span>
          </p>
          {openGaps.map((gap, index) => (
            <BodyRow className="border-s-2 border-s-accent-strong" key={`open-${index}`}>
              <p className="text-control font-medium leading-relaxed text-ink" dir="auto">
                {String(gap.q ?? "")}
              </p>
              {gap.why && String(gap.why).trim() ? (
                <p className="mt-1 text-xs leading-relaxed text-ink-3" dir="auto">
                  {String(gap.why)}
                </p>
              ) : null}
            </BodyRow>
          ))}
          {closeGaps.map((gap, index) => (
            <BodyRow key={`close-${index}`}>
              <div className="flex items-start justify-between gap-2">
                <p className="min-w-0 flex-1 text-xs leading-5 text-ink-3" dir="auto">
                  {String(gap.q ?? "")}
                </p>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ok-soft px-2 py-0.5 text-xs font-medium leading-4 text-ok">
                  <Check aria-hidden="true" className="size-3" />
                  {t("ai.gap.closed")}
                </span>
              </div>
              {gap.close_as && String(gap.close_as).trim() ? (
                <InlineCiteText className="mt-1 text-xs leading-5 text-ink-2" text={String(gap.close_as)} />
              ) : null}
            </BodyRow>
          ))}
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
  Content: ({ call }) => <FindingsBody call={call} />,
  expandable: ({ call }) =>
    factCount(call) > 0 || gapList(call, "open_gaps").length > 0 || gapList(call, "close_gaps").length > 0,
};

function factCount(call: ToolRowProps["call"]): number {
  const facts = factList(call).filter((fact) => String(fact.text ?? "").trim());
  return facts.length;
}
