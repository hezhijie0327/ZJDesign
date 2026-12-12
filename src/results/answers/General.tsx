// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Sparkles } from "lucide-react";
import { hostnameOf, newTabLinkProps } from "../../ai/url.ts";
import { useResultsSettings } from "../settingsContext.tsx";
import type { AnswerData } from "../types.ts";

/** The general answer surface: a direct answer from any (third-party) plugin
    without a structured payload renders as its localized text — line breaks
    kept — under the same icon + body rhythm the structured cards follow,
    with the source link inline at the tail. */
export function GeneralAnswer({ answer }: { answer: Extract<AnswerData, { template: "answer/legacy.html" }> }) {
  const settings = useResultsSettings();
  const hostname = answer.url ? hostnameOf(answer.url) : "";
  return (
    <div className="flex items-start gap-2">
      <Sparkles aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ink-3" />
      <p className="min-w-0 whitespace-pre-line text-sm leading-relaxed text-ink" dir="auto">
        {answer.answer}
        {answer.url ? (
          <a
            href={answer.url}
            {...newTabLinkProps(settings.resultsOnNewTab)}
            className="ms-2 whitespace-nowrap text-xs text-accent hover:underline"
          >
            {hostname}
          </a>
        ) : null}
      </p>
    </div>
  );
}
