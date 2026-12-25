// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { hostnameOf, newTabLinkProps } from "../../ai/url.ts";
import { ClickToCopy } from "../../elements/CopyButton/CopyButton.tsx";
import { useZjT } from "../../i18n/index.ts";
import { useResultsSettings } from "../settingsContext.tsx";
import { ANSWER_CELL } from "./answerStyles.ts";

/** The general surface: a direct answer with no structured payload renders
    as its text — line breaks kept — with the source link at the tail. The
    classic page and the AI rows draw it at their own size. */
export function GeneralAnswer({ text, url, compact = false }: { text: string; url?: string; compact?: boolean }) {
  const settings = useResultsSettings();
  const t = useZjT();
  const hostname = url ? hostnameOf(url) : "";
  return (
    <div className={ANSWER_CELL}>
      <ClickToCopy feedback="toast" toastText={t("copied")} value={text}>
        <p
          className={`whitespace-pre-line leading-relaxed text-ink ${compact ? "text-control" : "text-sm"}`}
          dir="auto"
        >
          {text}
          {url ? (
            <a
              href={url}
              {...newTabLinkProps(settings.resultsOnNewTab)}
              className="ms-2 whitespace-nowrap text-xs text-accent hover:underline"
            >
              {hostname}
            </a>
          ) : null}
        </p>
      </ClickToCopy>
    </div>
  );
}
