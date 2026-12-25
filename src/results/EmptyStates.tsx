// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ChevronLeft, ChevronsLeft, Info, RefreshCw, Search, SearchX } from "lucide-react";
import { EmptyState } from "../elements/EmptyState/EmptyState.tsx";
import { useZjT } from "../i18n/index.ts";
import { CARD_FLAT, CHIP_ACCENT_SOFT, CHIP_SOLID, cn } from "../styles/index.ts";
import type { SearchPageData } from "./types.ts";

export function NoResults({
  pageno,
  hasInfobox,
  onPrev,
  onFirstPage,
}: {
  pageno: number;
  hasInfobox: boolean;
  /** wired by ResultsPage: a real "previous page" action on later pages */
  onPrev?: () => void;
  /** wired by ResultsPage: jump straight back to page 1 when an optimistic
   *  hasNext landed the reader on a deep empty page */
  onFirstPage?: () => void;
}) {
  const t = useZjT();
  const firstPage = pageno === 1;
  if (hasInfobox && firstPage) {
    // the infobox above already answers the query visually — a one-line
    // notice instead of the full empty-state composition
    return (
      <div className={cn(CARD_FLAT, "p-4 text-sm text-ink-2 animate-fade-up")}>
        <p className="flex items-center gap-2">
          <Info className="size-4 shrink-0 text-accent" />
          {t("no_web_results")}
        </p>
      </div>
    );
  }
  return (
    <EmptyState
      hint={firstPage ? t("try_other_query") : undefined}
      icon={<SearchX />}
      line={firstPage ? t("no_results_found") : t("go_previous_page")}
      title={firstPage ? t("sorry") : t("no_more_results")}
    >
      {firstPage ? (
        <button className={CHIP_SOLID} onClick={() => window.location.reload()} type="button">
          <RefreshCw className="size-3.5" />
          {t("refresh_page")}
        </button>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-2">
          {onPrev ? (
            <button className={CHIP_SOLID} onClick={onPrev} type="button">
              <ChevronLeft className="size-3.5" />
              {t("previous_page")}
            </button>
          ) : null}
          {pageno > 2 && onFirstPage ? (
            <button
              className={cn(
                CHIP_SOLID,
                "border border-line bg-surface text-ink-2 hover:border-accent hover:text-accent",
              )}
              onClick={onFirstPage}
              type="button"
            >
              <ChevronsLeft className="size-3.5" />
              {t("back_to_first_page")}
            </button>
          ) : null}
        </div>
      )}
    </EmptyState>
  );
}

export function Corrections({ data, onSearch }: { data: SearchPageData; onSearch: (q: string) => void }) {
  const t = useZjT();
  if (data.corrections.length === 0) {
    return null;
  }
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span className="text-ink-3">{t("try_searching_for")}</span>
      {data.corrections.map((correction) => (
        <button
          className={CHIP_ACCENT_SOFT}
          dir="auto"
          key={correction.q}
          onClick={() => {
            onSearch(correction.q);
          }}
          type="button"
        >
          <Search className="size-3.5 shrink-0" />
          {correction.title}
        </button>
      ))}
    </div>
  );
}
