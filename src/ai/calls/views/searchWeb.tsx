// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Search } from "lucide-react";
import { DirectAnswerCard } from "../../../results/answers/DirectAnswerCard.tsx";
import { CallResultStrip, ResultCellView } from "../rowBase.tsx";
import type { ToolView } from "../types.ts";

/**
 * The search_web view (and the unknown-tool fallback via the registry):
 * the query, the result count.  The settlement's plugin direct answers and
 * entity infoboxes lead the fold, ABOVE the result grid: direct answers sit
 * in the shared `DirectAnswerCard` warm-gold frame at the compact size, and
 * each result cell carries its full-summary expand (`Snippet`) and its [n]
 * registry chip.  Returning null when neither lane rode falls through to
 * the kernel default (`CallResults`), so ordinary searches share the exact
 * same result grid.
 */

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
          <div className="mt-1 space-y-2">
            {answers.map((answer, index) => (
              <DirectAnswerCard
                answer={{
                  kind: answer.kind,
                  data: answer.data,
                  text: answer.text,
                  engine: answer.engine,
                }}
                compact
                key={`${answer.kind ?? ""}:${index}`}
              />
            ))}
          </div>
        ) : null}
        {infoboxes?.length || results.length > 0 || call.more_results?.length ? (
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
