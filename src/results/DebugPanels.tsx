// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * The results meta line: "found N results" and "took X s" toggles, each
 * expanding its own strip in place (shared Collapse animation) — the result
 * strip carries the utility actions (copy the shareable URL, machine-
 * readable download formats), the engine strip the per-engine timings and
 * errors.
 */

import {
  AlertTriangle,
  ChevronDown,
  FileCode2,
  FileJson,
  FileSpreadsheet,
  FileText,
  Link2,
  List,
  type LucideIcon,
  Printer,
  Rss,
  Timer,
} from "lucide-react";
import { type ReactNode, useState } from "react";
import { Button } from "../atoms/Button/Button.tsx";
import { Meter } from "../atoms/Meter/Meter.tsx";
import { Collapse } from "../elements/Collapse/Collapse.tsx";
import { CopyButton } from "../elements/CopyButton/CopyButton.tsx";
import { toast } from "../elements/Toast/toast.ts";
import { useZjT } from "../i18n/context.tsx";
import { round1 } from "../lib/format.ts";
import { downloadResults } from "../lib/resultExport.ts";
import { isModifiedClick } from "../lib/url.ts";
import { cn } from "../styles/cn.ts";
import { CARD_FLAT, ICON_TILE_SOFT, META, META_TOGGLE, PILL, SCROLLBAR_NONE } from "../styles/fragments.ts";
import type { ResultItem, SearchPageData } from "./types.ts";

/** per-format icons for the download strip; unknown configured formats fall
    back to the code-file icon */
const FORMAT_ICONS: Record<string, LucideIcon> = {
  csv: FileSpreadsheet,
  json: FileJson,
  rss: Rss,
  xml: FileCode2,
};

/** Display priority for the export chips (config order is arbitrary);
    unknown formats keep their config order at the end. */
const FORMAT_ORDER = ["rss", "json", "csv", "xml"];

function formatOrder(format: string): number {
  const index = FORMAT_ORDER.indexOf(format);
  return index === -1 ? FORMAT_ORDER.length : index;
}

const metaToggle = META_TOGGLE;
const stripChip = cn(PILL, "gap-1 hover:text-ink");

export function DebugPanels({
  open,

  data,
  results,
  searchUrl,
  actions,
  /** the host's drawer opener (the overlay is the app's) — stats rows
   *  hand over the engine deep-link */
}: {
  /** the host's drawer opener (the overlay is the app's) — stats rows
   *  hand over the engine deep-link */
  open?: (url: string, title: string) => void;
  data: SearchPageData;
  /** results currently on screen (payload + appended infinite-scroll pages):
      the download formats export this list client-side */
  results: ResultItem[];
  /** shareable search URL: enables the copy action and the download formats
      (its format= URLs stay the fallback for modified clicks / feed readers) */
  searchUrl?: string;
  /** extra meta-row entries rendered after the toggles (Quick Answer) */
  actions?: ReactNode;
}) {
  const t = useZjT();
  // the overlay opens through the host seam (the drawer is the app's)
  const openOverlay = open ?? (() => {});
  const hasEnginesPanel = data.unresponsive_engines.length > 0 || data.timings.length > 0;
  // with zero results the engine messages matter most — start expanded (and
  // let the reveal play: an auto-opened strip must not pop in at full height)
  const autoEngines = hasEnginesPanel && results.length === 0;
  const [openPanel, setOpenPanel] = useState<null | "engines" | "results">(() => (autoEngines ? "engines" : null));
  const toggle = (panel: "engines" | "results") => {
    setOpenPanel((current) => (current === panel ? null : panel));
  };
  const roundedTime = data.max_response_time ? round1(data.max_response_time) : null;
  const maxTime = data.max_response_time ?? 0;

  return (
    <div className="animate-fade-in">
      {/* single line at every width — narrow viewports scroll the row
          (left-right swipe), exactly like the filter dropdown row above */}
      <div
        className={cn(
          "flex items-center gap-x-3 overflow-x-auto whitespace-nowrap text-xs text-ink-3 [&>*]:shrink-0",
          SCROLLBAR_NONE,
        )}
      >
        <Button
          aria-expanded={openPanel === "results"}
          className={metaToggle}
          onClick={() => {
            toggle("results");
          }}
          variant="bare"
        >
          <List aria-hidden="true" className="size-3 shrink-0" />
          {t("meta_found")} {results.length} {t("meta_results")}
          <ChevronDown
            aria-hidden="true"
            className={cn("size-3.5 transition-transform dur-base", openPanel === "results" && "rotate-180")}
          />
        </Button>
        {hasEnginesPanel ? (
          <Button
            aria-expanded={openPanel === "engines"}
            className={metaToggle}
            onClick={() => {
              toggle("engines");
            }}
            variant="bare"
          >
            <Timer aria-hidden="true" className="size-3 shrink-0" />
            {results.length === 0
              ? t("engines_messages")
              : roundedTime !== null
                ? `${t("took")} ${roundedTime} ${t("seconds")}`
                : t("engines_messages")}
            <ChevronDown
              aria-hidden="true"
              className={cn("size-3.5 transition-transform dur-base", openPanel === "engines" && "rotate-180")}
            />
          </Button>
        ) : null}
        {actions}
      </div>

      <Collapse className={openPanel === "results" ? "mt-2" : ""} open={openPanel === "results"}>
        <div className={cn(CARD_FLAT, "px-4 py-3")}>
          <div className="flex items-center gap-3">
            <span className={cn(ICON_TILE_SOFT, "size-9")}>
              <Link2 className="size-4.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-control font-medium text-ink">{t("copy_search_url")}</p>
              {searchUrl ? (
                <p className={cn(META, "mt-0.5 truncate")} dir="ltr" title={searchUrl}>
                  {searchUrl}
                </p>
              ) : null}
            </div>
            <CopyButton
              className="shrink-0"
              disabled={!searchUrl}
              feedback="toast"
              label={t("copy_link")}
              text={t("copy_link")}
              toastText={t("copied")}
              value={searchUrl ?? ""}
              variant="pill"
            />
          </div>
          {searchUrl && data.globals.search_formats.length > 0 ? (
            <div className="mt-3 border-t border-line pt-3">
              <p className="text-xs font-medium text-ink-3">{t("export_formats")}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[...data.globals.search_formats]
                  .sort((a, b) => formatOrder(a) - formatOrder(b))
                  .map((format) => {
                    const Icon = FORMAT_ICONS[format] ?? FileCode2;
                    return (
                      <a
                        className={stripChip}
                        href={`${searchUrl}&format=${format}`}
                        key={format}
                        onClick={(event) => {
                          // a plain click exports what is on screen (the
                          // merged list lives only here, the server cannot
                          // rebuild it); modified clicks keep the server
                          // format= URL for feed readers / API consumers
                          if (isModifiedClick(event)) {
                            return;
                          }
                          event.preventDefault();
                          if (downloadResults(format, data, results, window.location.origin)) {
                            toast(`${t("exported")} ${results.length} ${t("meta_results")}`, "ok");
                          }
                        }}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <Icon className="size-3.5 shrink-0 text-ink-3" />
                        {format.toUpperCase()}
                      </a>
                    );
                  })}
                {/* markdown is the client-only export: the on-screen list as a
                    readable document (no server format endpoint behind it) */}
                <a
                  className={stripChip}
                  href={`${searchUrl}&format=md`}
                  onClick={(event) => {
                    if (isModifiedClick(event)) {
                      return;
                    }
                    event.preventDefault();
                    if (downloadResults("md", data, results, window.location.origin)) {
                      toast(`${t("exported")} ${results.length} ${t("meta_results")}`, "ok");
                    }
                  }}
                  rel="noreferrer"
                  target="_blank"
                >
                  <FileText className="size-3.5 shrink-0 text-ink-3" />
                  MD
                </a>
                <Button
                  className={stripChip}
                  onClick={() => {
                    window.print();
                  }}
                  variant="bare"
                >
                  <Printer aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
                  {t("print_page")}
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </Collapse>

      <Collapse animateOnMount className={openPanel === "engines" ? "mt-2" : ""} open={openPanel === "engines"}>
        <div className={cn(CARD_FLAT, "px-4 py-3")}>
          {/* ONE compact grid, slowest first: failures pinned on top with
              their error label, timings sorted descending — half the height
              of the old single-column bar table and the actionable engines
              lead. Two columns on sm+ (one on phones); a row is the engine
              name, its seconds (or the truncated error) and a slim bar. */}
          <div className="grid grid-cols-1 gap-x-6 text-xs sm:grid-cols-2">
            {[
              ...data.unresponsive_engines.map(([name, errorMessage]) => ({
                errorMessage,
                name,
                time: null as number | null,
              })),
              ...[...data.timings]
                .sort((a, b) => b.time - a.time)
                .map((timing) => ({ errorMessage: null as string | null, name: timing.name, time: timing.time })),
            ].map((row) => (
              <div className="flex min-w-0 items-center gap-2 py-0.5" key={row.name}>
                <Button
                  className={cn(
                    "w-20 shrink-0 truncate text-control text-start hover:text-accent",
                    row.errorMessage ? "font-medium text-ink-2" : "text-ink-2",
                  )}
                  onClick={() => {
                    openOverlay(`/stats?engine=${encodeURIComponent(row.name)}`, t("engine_stats"));
                  }}
                  variant="bare"
                >
                  {row.name}
                </Button>
                {row.errorMessage ? (
                  <span
                    className="inline-flex min-w-0 flex-1 items-center justify-end gap-1 truncate text-danger"
                    dir="auto"
                    title={row.errorMessage}
                  >
                    <AlertTriangle aria-hidden="true" className="size-3 shrink-0" />
                    <span className="truncate">{row.errorMessage}</span>
                  </span>
                ) : (
                  <>
                    <span className="w-8 shrink-0 text-right tabular-nums text-ink-3">{round1(row.time ?? 0)}</span>
                    <div className="min-w-0 flex-1">
                      <Meter
                        ariaLabel={row.name}
                        fillClassName="bg-accent-strong"
                        max={maxTime || 1}
                        trackClassName="h-1.5 w-full"
                        value={row.time ?? 0}
                      />
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </Collapse>
    </div>
  );
}
