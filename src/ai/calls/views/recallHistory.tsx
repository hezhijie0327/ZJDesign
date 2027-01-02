// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { BookMarked, ExternalLink, History } from "lucide-react";
import { resultHost } from "../../../lib/url.ts";
import { cn } from "../../../styles/cn.ts";
import { META, SURFACE_CELL } from "../../../styles/fragments.ts";
import { SourceFavicon } from "../rowBase.tsx";
import type { ToolView } from "../types.ts";

interface RecallLine {
  title: string;
  url: string;
  note: boolean;
}

function parseLines(text: string): RecallLine[] {
  return text
    .split("\n")
    .map((line) => line.trim().replace(/^-\s*/, ""))
    .filter(Boolean)
    .map((line) => {
      if (line.startsWith("(") && line.endsWith(")")) {
        return { title: line, url: "", note: true };
      }
      const cut = line.lastIndexOf(" -- ");
      return cut > 0
        ? { title: line.slice(0, cut), url: line.slice(cut + 4).trim(), note: false }
        : { title: line, url: "", note: false };
    });
}

const ROW_CARD = cn(
  SURFACE_CELL,
  "flex min-w-0 items-center gap-2.5 px-3 py-2 transition-colors dur-fast ease-standard",
);

/** The recall_history view: recalled pages as archive rows (`SURFACE_CELL`)
 *  with `SourceFavicon` (`address` from URL when wire favicon absent). */
export const recallHistoryView: ToolView = {
  Icon: BookMarked,
  label: ({ call }) => call.q,
  metric: ({ call, t }) =>
    call.status === "pending"
      ? t("ai_recall_running")
      : call.status === "ok"
        ? (call.n ?? 0) > 0
          ? t("ai_recall_hits", { n: String(call.n ?? 0) })
          : null
        : null,
  Content: ({ call }) => {
    const lines = parseLines(call.text ?? "");
    if (!lines.length) {
      return null;
    }
    return (
      <div className="mt-1 space-y-1.5">
        {lines.map((entry, i) =>
          entry.note ? (
            <p className="px-1 text-xs text-ink-3" dir="auto" key={`n-${i}`}>
              {entry.title}
            </p>
          ) : entry.url ? (
            <a
              className={cn(ROW_CARD, "group hover:border-accent-strong/40")}
              href={entry.url}
              key={`${i}-${entry.url}`}
              rel="noopener noreferrer"
              target="_blank"
              title={entry.url}
            >
              <SourceFavicon host={resultHost(entry.url, undefined, true)} src="" />
              <span
                className="min-w-0 flex-1 truncate text-control font-medium text-ink transition-colors dur-fast ease-standard group-hover:text-accent"
                dir="auto"
              >
                {entry.title}
              </span>
              <span className={cn(META, "hidden max-w-[40%] shrink-0 truncate sm:block")} dir="ltr">
                {resultHost(entry.url, undefined, true)}
              </span>
              <ExternalLink
                aria-hidden="true"
                className="size-3.5 shrink-0 text-ink-3 transition-colors dur-fast ease-standard group-hover:text-accent"
              />
            </a>
          ) : (
            <div className={ROW_CARD} key={`${i}-${entry.title.slice(0, 24)}`}>
              <History aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
              <span className="min-w-0 flex-1 truncate text-control text-ink-2" dir="auto">
                {entry.title}
              </span>
            </div>
          ),
        )}
      </div>
    );
  },
  expandable: ({ call }) => (call.text ?? "").split("\n").some((line) => line.trim()),
};
