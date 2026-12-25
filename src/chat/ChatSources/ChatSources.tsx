import { ArrowUpRight, ChevronDown, ExternalLink, Search } from "lucide-react";
import { type RefObject, useMemo, useRef, useState } from "react";

import { FaviconMark } from "../../atoms/Favicon/index.ts";
import { Input } from "../../elements/Input/index.ts";
import { Popover } from "../../elements/Popover/index.ts";
import { ScrollShadow } from "../../elements/ScrollShadow/index.ts";
import { Tooltip } from "../../elements/Tooltip/index.ts";
import { useImgFallback } from "../../hooks/useImgFallback.ts";
import { useZjT } from "../../i18n/index.ts";
import { CHIP_GHOST, CITE_CHIP, cn, MENU_ROW } from "../../styles/index.ts";
import { safeHttpUrl } from "../CitationChip/CitationChip.tsx";
import type { ChatConversationCitation } from "../types.ts";

export interface ChatSourcesLabels {
  label?: string;
  filterPlaceholder?: string;
  noMatches?: string;
}

export interface ChatSourcesProps {
  citations: readonly ChatConversationCitation[];
  onOpen?: (citation: ChatConversationCitation) => void;
  /** Minimum source count that enables the filter input inside the popover (default 8) */
  searchableThreshold?: number;
  /** Favicon discs shown in the collapsed summary stack (default 3) */
  stackCount?: number;
  /** Action-bar mode: no label text or unit words — favicon stack + bare count on a Tooltip */
  compact?: boolean;
  /** Optional external anchor element (e.g. the whole action bar row for left-aligned popover) */
  anchorRef?: RefObject<HTMLElement | null>;
  /** Popover horizontal alignment (defaults to "end" in compact mode, "start" otherwise) */
  align?: "start" | "center" | "end";
  labels?: ChatSourcesLabels;
  className?: string;
}

function domainOf(citation: ChatConversationCitation): string {
  if (citation.domain?.trim()) return citation.domain.replace(/^www\./, "");
  const url = safeHttpUrl(citation.url);
  if (url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return citation.domain ?? "";
    }
  }
  return citation.domain ?? "";
}

/** Single favicon disc with graceful mark fallback (useImgFallback + FaviconMark). */
function SourceFav({ citation, sizeClass }: { citation: ChatConversationCitation; sizeClass: string }) {
  const [failed, markFailed] = useImgFallback(citation.favicon);
  const host = domainOf(citation) || citation.title;
  if (!citation.favicon || failed) {
    return (
      <FaviconMark
        address={safeHttpUrl(citation.url) ?? host}
        className={cn(sizeClass, "shrink-0 rounded-full text-ink-3")}
      />
    );
  }
  return (
    <img
      alt=""
      className={cn(sizeClass, "shrink-0 rounded-full bg-surface object-contain")}
      src={citation.favicon}
      onError={markFailed}
    />
  );
}

/** Source summary + scalable source popover: NEVER a flat pill wall.
 *  Collapsed form is one quiet line (label + overlapping favicon stack +
 *  count button); clicking opens a floating list popover with an optional
 *  title/domain filter input and a ScrollShadow-capped vertical list of
 *  source rows ([n] marker, title, domain + favicon, jump / external icon). */
export function ChatSources({
  citations,
  onOpen,
  searchableThreshold = 8,
  stackCount = 3,
  compact = false,
  anchorRef: externalAnchorRef,
  align: alignProp,
  labels,
  className,
}: ChatSourcesProps) {
  const t = useZjT();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const anchorRef = externalAnchorRef ?? buttonRef;
  const resolvedAlign = alignProp ?? "start";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return citations;
    return citations.filter((c) => {
      const hay = `${c.title} ${domainOf(c)} ${c.url ?? ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [citations, query]);

  if (citations.length === 0) return null;

  const countLabel = t("chat.sourcesCount", { count: citations.length });
  const showSearch = citations.length >= searchableThreshold;
  const stacked = citations.slice(0, stackCount);

  const triggerButton = (
    <button
      ref={buttonRef}
      aria-expanded={open}
      aria-haspopup="dialog"
      aria-label={countLabel}
      className={cn(CHIP_GHOST, "h-7 gap-1.5 px-1.5 py-0 text-xs font-normal", open && "bg-surface-2 text-ink")}
      type="button"
      onClick={() => {
        setOpen((prev) => !prev);
        if (!open) setQuery("");
      }}
    >
      <span className="flex items-center -space-x-1">
        {stacked.map((citation, index) => (
          <span
            className="grid size-4 place-items-center rounded-full bg-surface ring-1 ring-line"
            key={`${citation.n ?? index}-${citation.title}`}
          >
            <SourceFav citation={citation} sizeClass="size-3.5" />
          </span>
        ))}
      </span>
      <span className="font-mono tabular-nums text-ink-2">{compact ? citations.length : countLabel}</span>
      {compact ? null : (
        <ChevronDown
          aria-hidden="true"
          className={cn("size-3 text-ink-3 transition-transform dur-base", open && "rotate-180")}
        />
      )}
    </button>
  );

  return (
    <div className={cn("flex min-w-0 flex-wrap items-center gap-2", compact && "flex-nowrap", className)}>
      {compact ? (
        <Tooltip content={labels?.label ?? t("chat.citations")}>{triggerButton}</Tooltip>
      ) : (
        <>
          <span className="shrink-0 text-xs text-ink-3">{labels?.label ?? t("chat.citations")}</span>
          {triggerButton}
        </>
      )}

      <Popover
        align={resolvedAlign}
        anchorRef={anchorRef}
        className="w-80 max-w-[calc(100vw-2rem)] p-0"
        onClose={() => setOpen(false)}
        open={open}
        side="top"
      >
        <div className="flex items-center justify-between gap-2 border-b border-line/80 px-3 py-2 text-xs text-ink-3">
          <span>{labels?.label ?? t("chat.citations")}</span>
          <span className="font-mono tabular-nums">{countLabel}</span>
        </div>
        {showSearch ? (
          <div className="border-b border-line/80 px-2.5 py-2">
            <Input
              aria-label={labels?.filterPlaceholder ?? t("chat.filterSources")}
              className="h-8"
              placeholder={labels?.filterPlaceholder ?? t("chat.filterSources")}
              prefix={<Search aria-hidden="true" />}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        ) : null}
        <div className="p-1.5">
          <ScrollShadow maxHeight="20rem">
            <div className="flex flex-col gap-0.5">
              {filtered.map((citation, index) => {
                const safeUrl = safeHttpUrl(citation.url);
                const domain = domainOf(citation);
                const num = citation.n ?? index + 1;
                const rowInner = (
                  <>
                    <span className={cn(CITE_CHIP, "mt-0.5 shrink-0")}>{num}</span>
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="line-clamp-2 text-xs font-medium leading-snug text-ink" dir="auto">
                        {citation.title}
                      </span>
                      <span className="flex min-w-0 items-center gap-1.5 text-xs text-ink-3">
                        {citation.favicon || domain ? (
                          <span className="grid size-3.5 shrink-0 place-items-center">
                            <SourceFav citation={citation} sizeClass="size-3" />
                          </span>
                        ) : null}
                        <span className="truncate">{domain || citation.title}</span>
                        {citation.page !== undefined ? (
                          <span className="shrink-0 font-mono tabular-nums">p.{citation.page}</span>
                        ) : null}
                      </span>
                    </span>
                    {onOpen ? (
                      <ArrowUpRight aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-ink-3" />
                    ) : safeUrl ? (
                      <ExternalLink aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-ink-3" />
                    ) : null}
                  </>
                );

                const key = `${citation.n ?? index}-${citation.title}`;
                if (onOpen) {
                  return (
                    <button
                      className={cn(MENU_ROW, "items-start py-2")}
                      key={key}
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        onOpen(citation);
                      }}
                    >
                      {rowInner}
                    </button>
                  );
                }
                if (safeUrl) {
                  return (
                    <a
                      className={cn(MENU_ROW, "items-start py-2 no-underline")}
                      href={safeUrl}
                      key={key}
                      rel="noreferrer noopener"
                      target="_blank"
                    >
                      {rowInner}
                    </a>
                  );
                }
                return (
                  <div className={cn(MENU_ROW, "cursor-default items-start py-2 hover:bg-transparent")} key={key}>
                    {rowInner}
                  </div>
                );
              })}
            </div>
          </ScrollShadow>
          {filtered.length === 0 ? (
            <p className="px-3 py-4 text-center text-xs text-ink-3">
              {labels?.noMatches ?? t("chat.noMatchingSources")}
            </p>
          ) : null}
        </div>
      </Popover>
    </div>
  );
}
