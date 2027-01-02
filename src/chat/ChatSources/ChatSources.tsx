import { ArrowUpRight, ChevronDown, ExternalLink, Search, X } from "lucide-react";
import { type RefObject, useMemo, useRef, useState } from "react";
import { BareLink } from "../../atoms/BareLink/BareLink.tsx";
import { Button } from "../../atoms/Button/Button.tsx";
import { Favicon } from "../../atoms/Favicon/Favicon.tsx";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { Citation } from "../../elements/Citation/Citation.tsx";
import { Popover } from "../../elements/Popover/Popover.tsx";
import { ScrollShadow } from "../../elements/ScrollShadow/ScrollShadow.tsx";
import { Tooltip } from "../../elements/Tooltip/Tooltip.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { citationDomain, safeHttpUrl } from "../../lib/url.ts";
import { cn } from "../../styles/cn.ts";
import { CHIP_GHOST, CITE_CHIP, INPUT, INPUT_FOCUS_WITHIN, MENU_ROW } from "../../styles/fragments.ts";
import { ChatFieldEditor } from "../ChatFieldEditor.tsx";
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

function SourceFav({ citation, sizeClass }: { citation: ChatConversationCitation; sizeClass: string }) {
  return (
    <Favicon
      address={safeHttpUrl(citation.url) ?? citationDomain(citation) ?? citation.title}
      className={cn(sizeClass, "rounded-full bg-surface object-contain")}
      fallbackClassName={cn(sizeClass, "rounded-full text-ink-3")}
      iconSize={sizeClass === "size-3" ? 10 : 12}
      src={citation.favicon}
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
  const resolvedAlign = alignProp ?? (compact ? "end" : "start");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return citations;
    return citations.filter((c) => {
      const hay = `${c.title} ${citationDomain(c)} ${c.url ?? ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [citations, query]);

  if (citations.length === 0) return null;

  const countLabel = t("chat.sourcesCount", { count: citations.length });
  const filterLabel = labels?.filterPlaceholder ?? t("chat.filterSources");
  const showSearch = citations.length >= searchableThreshold;
  const stacked = citations.slice(0, stackCount);

  const triggerButton = (
    <Button
      ref={buttonRef}
      aria-expanded={open}
      aria-haspopup="dialog"
      aria-label={countLabel}
      className={cn(CHIP_GHOST, "h-7 gap-1.5 px-1.5 py-0 text-control font-normal", open && "bg-surface-2 text-ink")}
      onClick={() => {
        setOpen((prev) => !prev);
        if (!open) setQuery("");
      }}
      variant="bare"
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
          className={cn("size-3 text-ink-3 transition-transform dur-base ease-standard", open && "rotate-180")}
        />
      )}
    </Button>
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
        role="dialog"
        side="auto"
      >
        <div className="flex items-center justify-between gap-2 border-b border-line/80 px-3 py-2 text-xs text-ink-3">
          <span>{labels?.label ?? t("chat.citations")}</span>
          <span className="font-mono tabular-nums">{countLabel}</span>
        </div>
        {showSearch ? (
          <div className="border-b border-line/80 px-2.5 py-2">
            <div className={cn(INPUT, INPUT_FOCUS_WITHIN, "flex h-8 items-center gap-2 px-2.5 py-0")}>
              <Search aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
              <ChatFieldEditor
                className="min-w-0 flex-1 [&_.zjs-editor]:p-0 [&_.zjs-editor]:text-xs"
                compact
                fallbackClassName="h-full py-0 text-xs"
                label={filterLabel}
                onChange={setQuery}
                placeholder={filterLabel}
                singleLine
                value={query}
              />
              {query.length > 0 ? (
                <IconButton
                  className="size-5"
                  label={t("searchbox.clear")}
                  onClick={() => setQuery("")}
                  size="xs"
                  variant="bare"
                >
                  <X aria-hidden="true" className="size-3" />
                </IconButton>
              ) : null}
            </div>
          </div>
        ) : null}
        <div className="p-1.5">
          <ScrollShadow maxHeight="20rem">
            <div className="flex flex-col gap-0.5">
              {filtered.map((citation, index) => {
                const safeUrl = safeHttpUrl(citation.url);
                const domain = citationDomain(citation);
                const num = citation.n ?? index + 1;
                const rowInner = (
                  <>
                    <Citation className={cn(CITE_CHIP, "mt-0.5 shrink-0")} n={num} />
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
                    <Button
                      className={cn(MENU_ROW, "items-start py-2")}
                      key={key}
                      onClick={() => {
                        setOpen(false);
                        onOpen(citation);
                      }}
                      variant="bare"
                    >
                      {rowInner}
                    </Button>
                  );
                }
                if (safeUrl) {
                  return (
                    <BareLink
                      className={cn(MENU_ROW, "items-start py-2 no-underline")}
                      href={safeUrl}
                      key={key}
                      rel="noreferrer noopener"
                      target="_blank"
                    >
                      {rowInner}
                    </BareLink>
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
