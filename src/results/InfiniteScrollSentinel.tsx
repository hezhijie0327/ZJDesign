// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useEffect, useRef } from "react";

import { Button } from "../atoms/Button/Button.tsx";
import { Divider } from "../atoms/Divider/Divider.tsx";
import { Spinner } from "../atoms/Spinner/Spinner.tsx";
import { Alert } from "../elements/Alert/Alert.tsx";
import { useInView } from "../hooks/useInView.ts";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { OUTLINE_PILL } from "../styles/fragments.ts";

/**
 * The infinite-scroll footer: ONE always-mounted observer wrapper across
 * every state (idle / loading / error / end) so a retry never leaves
 * `useInView` holding a stale unmounted node.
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
        <div className="px-2 py-4" role="status">
          <Divider label={t("infinite.end")} />
        </div>
      ) : error ? (
        <Alert
          actions={
            <Button onClick={() => onNextRef.current()} size="sm" variant="outline">
              {t("chat.retry")}
            </Button>
          }
          className="rounded-card px-4 py-3 text-xs"
          tone="danger"
        >
          {t("error_loading_next_page")}
        </Alert>
      ) : loading ? (
        <div className="flex items-center justify-center gap-2 py-5 text-xs text-ink-3" role="status">
          <Spinner className="text-accent-strong" size={4} />
          <span>{t("infinite.loading")}</span>
        </div>
      ) : (
        <div className="flex justify-center py-3">
          <Button
            className={cn(OUTLINE_PILL, "h-8 px-3.5 py-0 text-control")}
            onClick={() => onNextRef.current()}
            variant="bare"
          >
            {t("infinite.loadMore")}
          </Button>
        </div>
      )}
    </div>
  );
}
