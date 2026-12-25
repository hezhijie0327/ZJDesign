// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useZjT } from "../../i18n/context.tsx";
import { hostnameOf, newTabLinkProps } from "../../lib/url.ts";
import { cn } from "../../styles/cn.ts";
import { CopyValueRow } from "../CopyValueRow.tsx";
import { useResultsSettings } from "../settingsContext.tsx";
import { ANSWER_CELL } from "./answerStyles.ts";

/** The general surface: a direct answer with no structured payload renders
    as selectable text — line breaks kept — with an explicit trailing copy
    button and the source link outside any copy click target. */
export function GeneralAnswer({ text, url, compact = false }: { text: string; url?: string; compact?: boolean }) {
  const settings = useResultsSettings();
  const t = useZjT();
  const hostname = url ? hostnameOf(url) : "";
  return (
    <div className={ANSWER_CELL}>
      <CopyValueRow value={text} toastText={t("copied")}>
        <p
          className={cn("whitespace-pre-line leading-relaxed text-ink", compact ? "text-control" : "text-sm")}
          dir="auto"
        >
          {text}
        </p>
      </CopyValueRow>
      {url ? (
        <a
          href={url}
          {...newTabLinkProps(settings.resultsOnNewTab)}
          className="mt-1 inline-block max-w-full truncate text-xs text-accent hover:underline"
        >
          {hostname}
        </a>
      ) : null}
    </div>
  );
}
