// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { hostnameOf, newTabLinkProps } from "../../ai/url.ts";
import { ClickToCopy } from "../../components/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { useResultsSettings } from "../settingsContext.tsx";

/** The general surface: a direct answer with no structured payload renders
    as its text — line breaks kept — with the source link at the tail. The
    classic page and the AI rows draw it at their own size. */
export function GeneralAnswer({ text, url, compact = false }: { text: string; url?: string; compact?: boolean }) {
  const settings = useResultsSettings();
  const t = useZjT();
  const hostname = url ? hostnameOf(url) : "";
  return (
    <div className={`bg-surface-2/60 ${compact ? "rounded-lg px-3 py-2" : "rounded-xl px-3 py-2"}`}>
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
