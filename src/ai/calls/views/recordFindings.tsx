// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { NotebookPen } from "lucide-react";
import { Snippet } from "../../../components/index.ts";
import { inlineMdHtml } from "../../../markdown/index.ts";
import { CHIP_TOUCH } from "../../../styles/index.ts";
import { BodyRow } from "../bodyParts.tsx";
import type { ToolView } from "../types.ts";

interface LedgerArgFact {
  text?: unknown;
  tags?: unknown;
}

/** The findings view: the recorded facts fold open (the measured-clamp
    snippet per fact, accent-marked, the fact's concept tags as meta
    chips); the settled metric is the fact count the settlement carried. */
export const recordFindingsView: ToolView = {
  Icon: NotebookPen,
  label: ({ t }) => t("ai_learnings_row"),
  metric: ({ call, t }) =>
    call.status === "pending"
      ? t("ai_learnings_running")
      : call.status === "ok"
        ? t("ai_learnings_done", { n: String(call.n ?? factCount(call)) })
        : null,
  Content: ({ call }) => {
    const list = (call.args?.facts as LedgerArgFact[] | undefined) ?? [];
    if (!list.length) {
      return null;
    }
    return (
      // the search_web standard: each fact its OWN elevated card (the
      // BODY_ROW vocabulary), not a line on a slab
      <ul className="space-y-1">
        {list.map((fact, index) => {
          const tags = Array.isArray(fact.tags)
            ? fact.tags
                .map((tag) => String(tag ?? "").trim())
                .filter(Boolean)
                .slice(0, 3)
            : [];
          return (
            <BodyRow className="flex items-start gap-2" key={index}>
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-strong" />
              <div className="min-w-0 flex-1">
                <Snippet
                  contentHtml={inlineMdHtml(String(fact.text ?? ""))}
                  textClass="text-control leading-relaxed text-ink-2"
                />
                {tags.length ? (
                  <span className="mt-1 flex flex-wrap gap-1 text-xs text-ink-3">
                    {tags.map((tag) => (
                      <span className={CHIP_TOUCH} key={tag}>
                        {tag}
                      </span>
                    ))}
                  </span>
                ) : null}
              </div>
            </BodyRow>
          );
        })}
      </ul>
    );
  },
  expandable: ({ call }) => factCount(call) > 0,
};

function factCount(call: Parameters<ToolView["metric"]>[0]["call"]): number {
  const facts = call.args?.facts;
  return Array.isArray(facts) ? facts.length : 0;
}
