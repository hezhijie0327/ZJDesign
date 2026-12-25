import { ChevronLeft, ChevronsLeft, Info, RefreshCw, SearchX } from "lucide-react";
import { Button } from "../atoms/Button/Button.tsx";
import { EmptyState } from "../elements/EmptyState/EmptyState.tsx";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { CARD_FLAT } from "../styles/fragments.ts";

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
    return (
      <div className={cn(CARD_FLAT, "animate-fade-in p-4 text-sm text-ink-2")}>
        <p className="flex items-center gap-2">
          <Info className="size-4 shrink-0 text-accent" />
          {t("no_web_results")}
        </p>
      </div>
    );
  }

  const action = firstPage ? (
    <Button onClick={() => window.location.reload()} variant="primary">
      <RefreshCw aria-hidden="true" className="size-3.5" />
      {t("refresh_page")}
    </Button>
  ) : onPrev || (pageno > 2 && onFirstPage) ? (
    <>
      {onPrev ? (
        <Button onClick={onPrev} variant="primary">
          <ChevronLeft aria-hidden="true" className="size-3.5" />
          {t("previous_page")}
        </Button>
      ) : null}
      {pageno > 2 && onFirstPage ? (
        <Button onClick={onFirstPage} variant="outline">
          <ChevronsLeft aria-hidden="true" className="size-3.5" />
          {t("back_to_first_page")}
        </Button>
      ) : null}
    </>
  ) : undefined;

  return (
    <EmptyState
      action={action}
      hint={firstPage ? t("try_other_query") : undefined}
      icon={<SearchX />}
      line={firstPage ? t("no_results_found") : t("go_previous_page")}
      title={firstPage ? t("sorry") : t("no_more_results")}
    />
  );
}
