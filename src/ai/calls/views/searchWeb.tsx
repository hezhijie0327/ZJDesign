// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Search } from "lucide-react";
import { CallResultCell, CallResultGrid, SourceFavicon } from "../rowBase.tsx";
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
        {infoboxes?.length || results.length > 0 ? (
          // ONE list: the entity infobox is an ENGINE ANSWER with a source
          // page, so its cell sits IN the result grid (title link +
          // snippet + host/favicon) beside the result cells -- lanes mint
          // before results, so the infobox leads by [n] order
          <CallResultGrid>
            {infoboxes?.map((box, i) => {
              const host = box.netloc ?? "";
              const key = `infobox-${i}`;
              const cell = (
                <>
                  <p className="line-clamp-2 text-xs font-medium leading-snug text-ink" dir="auto">
                    {box.title || box.content}
                  </p>
                  {box.title && box.content ? (
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-3" dir="auto">
                      {box.content}
                    </p>
                  ) : null}
                  {host ? (
                    <span className="mt-1.5 flex min-w-0 items-center gap-1">
                      <SourceFavicon host={host} src={box.favicon ?? ""} />
                      <span className="truncate text-xs text-ink-3">{host}</span>
                    </span>
                  ) : null}
                </>
              );
              return box.url ? (
                <a
                  className="rounded-lg bg-surface-2/70 p-2 transition-colors hover:bg-surface-2"
                  href={box.url}
                  key={key}
                  rel="noreferrer"
                  target="_blank"
                >
                  {cell}
                </a>
              ) : (
                <div className="rounded-lg bg-surface-2/70 p-2" key={key}>
                  {cell}
                </div>
              );
            })}
            {results.map((source) => (
              <CallResultCell key={source.n} source={source} />
            ))}
          </CallResultGrid>
        ) : null}
      </>
    );
  },
};
