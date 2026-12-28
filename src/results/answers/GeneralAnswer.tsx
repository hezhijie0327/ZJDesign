// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useZjT } from "../../i18n/context.tsx";
import { hostnameOf, newTabLinkProps } from "../../lib/url.ts";
import { CopyValueRow } from "../CopyValueRow.tsx";
import { useResultsSettings } from "../settingsContext.tsx";

/** General text template on the natural-height `auto` tier: selectable body
 *  with its source link `pt-2` below (scrolls internally only if a fixed-height
 *  outer shell constrains it). */
export function GeneralAnswer({ text, url }: { text: string; url?: string; compact?: boolean }) {
  const settings = useResultsSettings();
  const t = useZjT();
  const hostname = url ? hostnameOf(url) : "";
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto">
        <CopyValueRow value={text} toastText={t("copied")}>
          <p className="whitespace-pre-line text-sm leading-relaxed text-ink" dir="auto">
            {text}
          </p>
        </CopyValueRow>
      </div>
      {url ? (
        <div className="mt-auto shrink-0 pt-2">
          <a
            className="inline-block max-w-full truncate text-xs text-accent hover:underline"
            href={url}
            {...newTabLinkProps(settings.resultsOnNewTab)}
          >
            {hostname}
          </a>
        </div>
      ) : null}
    </div>
  );
}
