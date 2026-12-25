// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { CircleAlert, LoaderCircle } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "../atoms/Button/index.ts";
import { useInView } from "../hooks/index.ts";
import { useZjT } from "../i18n/index.ts";
import { ALERT_DANGER, cn, OUTLINE_PILL } from "../styles/index.ts";

/**
 * The infinite-scroll footer: ONE always-mounted observer wrapper across
 * every state (idle / loading / error / end) so a retry never leaves
 * `useInView` holding a stale unmounted node — the observer survives an
 * error → retry cycle without losing scroll tracking.
 *
 * - `hasMore={false}` renders the family's hairline end-of-list marker
 *   (All results loaded) and never auto-fetches again;
 * - `error` renders an `ALERT_DANGER` card with an explicit retry button
 *   (auto-fetch stays paused until the user retries);
 * - `loading` renders a labeled spinner row (never a bare border ring);
 * - idle keeps the in-view auto-fetch AND offers a quiet manual
 *   Load-more outline pill so the footer is never a blank box.
 */
export function InfiniteScrollSentinel({
  onNext,
  error,
  loading,
  hasMore = true,
}: {
  onNext: () => void;
  error: boolean;
  loading: boolean;
  /** false = last page reached: render the end-of-list marker */
  hasMore?: boolean;
}) {
  const { inView, ref } = useInView<HTMLDivElement>({ rootMargin: "320px" });
  const t = useZjT();
  // Hold the latest callback in a ref so an inline parent arrow changing
  // identity on every render never re-fires the sentinel while inView.
  // Auto-fetch pauses while `error` is set or `hasMore` is false: a failed
  // page only retries on the explicit user retry click, never in a silent
  // background loop.
  const onNextRef = useRef(onNext);
  onNextRef.current = onNext;
  useEffect(() => {
    if (inView && hasMore && !loading && !error) {
      onNextRef.current();
    }
  }, [inView, loading, error, hasMore]);

  return (
    <div aria-busy={loading && hasMore} className="mt-4" ref={ref}>
      {!hasMore ? (
        <div className="flex items-center gap-3 px-2 py-4 text-xs text-ink-3" role="status">
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
          <span className="shrink-0 font-medium">{t("infinite.end")}</span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
        </div>
      ) : error ? (
        <div
          className={cn(ALERT_DANGER, "flex flex-wrap items-center justify-between gap-3 rounded-card py-3 text-xs")}
          role="alert"
        >
          <span className="inline-flex items-center gap-2">
            <CircleAlert aria-hidden="true" className="size-4 shrink-0" />
            <span>{t("error_loading_next_page")}</span>
          </span>
          <Button className="h-8 px-3 text-xs" onClick={() => onNextRef.current()} type="button" variant="outline">
            {t("chat.retry")}
          </Button>
        </div>
      ) : loading ? (
        <div className="flex items-center justify-center gap-2 py-5 text-xs text-ink-3" role="status">
          <LoaderCircle aria-hidden="true" className="size-4 animate-spin text-accent-strong" />
          <span>{t("infinite.loading")}</span>
        </div>
      ) : (
        <div className="flex justify-center py-3">
          <button
            className={cn(OUTLINE_PILL, "h-8 px-3.5 py-0 text-control")}
            onClick={() => onNextRef.current()}
            type="button"
          >
            {t("infinite.loadMore")}
          </button>
        </div>
      )}
    </div>
  );
}
