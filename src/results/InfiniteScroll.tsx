// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useEffect, useRef } from "react";
import { Button } from "../atoms/Button/index.ts";
import { useInView } from "../hooks/index.ts";
import { useZjT } from "../i18n/index.ts";

export function InfiniteScrollSentinel({
  onNext,
  error,
  loading,
}: {
  onNext: () => void;
  error: boolean;
  loading: boolean;
}) {
  const { inView, ref } = useInView<HTMLDivElement>({ rootMargin: "320px" });
  const t = useZjT();
  // Hold the latest callback in a ref so an inline parent arrow changing
  // identity on every render never re-fires the sentinel while inView.
  // Auto-fetch pauses while `error` is set: a failed page only retries on
  // the explicit user retry click, never in a silent background loop.
  const onNextRef = useRef(onNext);
  onNextRef.current = onNext;
  useEffect(() => {
    if (inView && !loading && !error) {
      onNextRef.current();
    }
  }, [inView, loading, error]);

  if (error) {
    return (
      <div className="flex items-center justify-center gap-3 py-4 text-sm text-danger" role="alert">
        <span>{t("error_loading_next_page")}</span>
        <Button className="h-8 px-3 text-xs" onClick={() => onNextRef.current()} type="button" variant="outline">
          {t("chat.retry")}
        </Button>
      </div>
    );
  }
  return (
    <div aria-busy={loading} className="flex justify-center py-6" ref={ref}>
      {loading ? (
        <div className="size-6 animate-spin rounded-full border-2 border-line border-t-accent-strong" />
      ) : null}
    </div>
  );
}
