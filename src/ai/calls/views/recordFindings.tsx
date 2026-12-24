// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { NotebookPen } from "lucide-react";
import { InlineCiteText } from "../../citeText.tsx";
import type { ToolView } from "../types.ts";

interface LedgerArgFact {
  text?: unknown;
  tags?: unknown;
}

/** The findings view: compact hairline-separated facts with 20px line
    height and tiny 11px tags — no per-fact padded boxes or Snippet spacers. */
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
      <ul className="mt-0.5 divide-y divide-line/40">
        {list.map((fact, index) => {
          const tags = Array.isArray(fact.tags)
            ? fact.tags
                .map((tag) => String(tag ?? "").trim())
                .filter(Boolean)
                .slice(0, 3)
            : [];
          return (
            <li className="flex items-start gap-2 py-1.5 first:pt-1 last:pb-0" key={index}>
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-strong" />
              <div className="min-w-0 flex-1">
                <InlineCiteText className="text-xs leading-5 text-ink-2" text={String(fact.text ?? "")} />
                {tags.length ? (
                  <span className="mt-1 flex flex-wrap items-center gap-1">
                    {tags.map((tag) => (
                      <span
                        className="inline-flex items-center rounded-full bg-surface-2/80 px-1.5 text-chip leading-4 text-ink-3"
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </span>
                ) : null}
              </div>
            </li>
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
