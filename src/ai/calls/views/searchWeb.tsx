// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Search, Zap } from "lucide-react";
import { CallResults } from "../rowBase.tsx";
import type { ToolView } from "../types.ts";

/**
 * The search_web view (and the unknown-tool fallback via the registry):
 * the query, the result count -- the body is the kernel default (the
 * result-card strip).  The settlement's plugin answers and entity
 * infoboxes lead the fold, ABOVE the result strip: the model receives
 * them in its feed, so the reader sees them too -- hidden information is
 * the bug this lane exists for.  Returning null when neither lane rode
 * falls through to the kernel default, so ordinary searches keep their
 * exact row shape.
 */

import { AnswerSurface } from "../../../results/answers/AnswerSurface.tsx";
export const searchWebView: ToolView = {
  Icon: Search,
  label: ({ call }) => call.q,
  metric: ({ call, t }) =>
    call.status === "pending"
      ? t("ai_search_running")
      : call.status === "ok"
        ? (call.n ?? 0) > 0
          ? t("ai_search_results", { n: String(call.n ?? 0) })
          : t("ai_search_no_results")
        : null,
  Content: ({ call, results }) => {
    const answers = call.status === "ok" ? call.direct_answers : undefined;
    const infoboxes = call.status === "ok" ? call.infoboxes : undefined;
    if (!answers?.length && !infoboxes?.length) return null;
    return (
      <>
        {answers?.length ? (
          <div className="mt-1 space-y-1.5">
            {answers.map((answer) => (
              <AnswerSurface
                answer={{ kind: answer.kind, data: answer.data, text: answer.text }}
                compact
                key={`${answer.kind ?? ""}:${answer.text}`}
              />
            ))}
          </div>
        ) : null}
        {infoboxes?.length ? (
          <div className="mt-1 rounded-lg bg-surface-2/60 px-2.5 py-2">
            {infoboxes.map((box, i) => (
              <div className="min-w-0" key={`${box.title}\n${box.content}\n${i}`}>
                {box.title ? (
                  <p className="text-[13px] font-medium leading-snug text-ink" dir="auto">
                    {box.title}
                  </p>
                ) : null}
                {box.content ? (
                  <p className="mt-0.5 line-clamp-3 text-xs leading-relaxed text-ink-2" dir="auto">
                    {box.content}
                  </p>
                ) : null}
                {box.url ? (
                  <a
                    className="mt-0.5 inline-block max-w-full truncate text-xs text-ink-3 hover:text-accent"
                    dir="ltr"
                    href={box.url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {box.url}
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}
        {results.length > 0 ? <CallResults results={results} /> : null}
      </>
    );
  },
};
