// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Search } from "lucide-react";
import { CallResultStrip, ResultCellView } from "../rowBase.tsx";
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
                key={`${answer.kind ?? ""}:${answer.text}`}
              />
            ))}
          </div>
        ) : null}
        {infoboxes?.length || results.length > 0 || call.more_results?.length ? (
          // ONE list: the entity infobox is an ENGINE ANSWER with a source
          // page, so its cell sits IN the result strip (title link +
          // snippet + host/favicon) beside the result cells -- lanes mint
          // before results, so the infobox leads by [n] order.  The
          // display-only tail (hits past the feed window) closes it.
          <CallResultStrip
            head={infoboxes?.map((box, i) => (
              <ResultCellView
                favicon={box.favicon}
                host={box.netloc ?? ""}
                key={`infobox-${i}`}
                summary={box.title ? box.content : undefined}
                title={box.title || box.content}
                url={box.url}
              />
            ))}
            more={call.more_results}
            results={results}
          />
        ) : null}
      </>
    );
  },
};
