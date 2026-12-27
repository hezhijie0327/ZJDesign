import { ExternalLink } from "lucide-react";
import type { FocusEventHandler, MouseEventHandler, MouseEvent as ReactMouseEvent, ReactNode } from "react";
import { BareLink } from "../../atoms/BareLink/BareLink.tsx";
import { Button } from "../../atoms/Button/Button.tsx";
import { Favicon } from "../../atoms/Favicon/Favicon.tsx";
import { useFloatPanel } from "../../hooks/useFloatPanel.ts";
import { useZjT } from "../../i18n/context.tsx";
import { citationDomain, safeHttpUrl } from "../../lib/url.ts";
import { cn } from "../../styles/cn.ts";
import { CITE_CHIP, CITE_CHIP_HOVER, CITE_CHIP_PHANTOM } from "../../styles/fragments.ts";
import { FloatPanel } from "../FloatPanel/FloatPanel.tsx";

export interface CitationPreviewData {
  /** Source headline shown in the hover card */
  title: string;
  /** External URL (only strict http/https become links; others are omitted safely) */
  url?: string;
  /** Site label override (defaults to www-stripped URL hostname or title) */
  domain?: string;
  /** Favicon image URL (Favicon atom renders Tor/globe fallback when missing) */
  favicon?: string;
  /** Excerpt preview shown below the title */
  snippet?: string;
  /** Page number / label meta in header (numbers render as `p.{n}`) */
  page?: number | string;
  /** Leading glyph slot override instead of Favicon (e.g. a lane icon disc) */
  badge?: ReactNode;
}

export interface CitationProps {
  /** The source number */
  n: number;
  /** Click (locate the source rail row); absent renders link (when `href` safe) or phantom chip */
  onClick?: (event: ReactMouseEvent<HTMLButtonElement>) => void;
  /** External http(s) destination when `onClick` is omitted (renders BareLink with CITE_CHIP skin) */
  href?: string;
  /** Optional hover/focus preview card content (composed on FloatPanel + Favicon + BareLink) */
  preview?: CitationPreviewData;
  /** Accessible label overrides for panel / open-source link */
  labels?: { openSource?: string; previewLabel?: string };
  className?: string;
  /** Render as an anchor-styled chip (`BareLink`) even with `onClick` -- for
   *  labels inside a fold `<Button>` where a nested button element would be
   *  invalid HTML.  Click prevents default and stops propagation so the
   *  enclosing fold toggle never fires alongside the citation jump. */
  asLink?: boolean;
  /** Optional hover/focus passthroughs for custom composition */
  onMouseEnter?: MouseEventHandler<HTMLElement>;
  onMouseLeave?: MouseEventHandler<HTMLElement>;
  onFocus?: FocusEventHandler<HTMLElement>;
  onBlur?: FocusEventHandler<HTMLElement>;
}

/** Citation: the family source-number chip (`CITE_CHIP` numeral skin, never
 *  literal `[n]` inside tiny pills). Clickable `<Button>` when `onClick` is
 *  given, external `<BareLink>` when `href` is safe http(s), phantom `<span>`
 *  otherwise. Optional `preview` composes ONE shared FloatPanel hover card
 *  with domain/favicon/title/snippet and the external-link icon (the
 *  jump affordance -- the text pill is gone, the number rides the chip). */
export function Citation({
  n,
  onClick,
  href,
  preview,
  labels,
  className,
  asLink,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
}: CitationProps) {
  const t = useZjT();
  const float = useFloatPanel();
  const safeUrl = safeHttpUrl(href) ?? (href === undefined ? safeHttpUrl(preview?.url) : undefined);

  const hoverHandlers = {
    onBlur: ((event) => {
      if (preview) float.closeSoon();
      onBlur?.(event);
    }) satisfies FocusEventHandler<HTMLElement>,
    onFocus: ((event) => {
      if (preview) float.openPanel(event.currentTarget, 288, 180);
      onFocus?.(event);
    }) satisfies FocusEventHandler<HTMLElement>,
    onMouseEnter: ((event) => {
      if (preview) float.openPanel(event.currentTarget, 288, 180);
      onMouseEnter?.(event);
    }) satisfies MouseEventHandler<HTMLElement>,
    onMouseLeave: ((event) => {
      if (preview) float.closeSoon();
      onMouseLeave?.(event);
    }) satisfies MouseEventHandler<HTMLElement>,
  };

  let trigger: ReactNode;
  if (onClick && asLink) {
    trigger = (
      <BareLink
        data-citation-marker
        className={cn(CITE_CHIP, CITE_CHIP_HOVER, className)}
        href={`#cite-${n}`}
        aria-label={t("citation.goto_source", { n })}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          (onClick as (e: ReactMouseEvent<Element>) => void)(event);
        }}
        {...hoverHandlers}
      >
        {n}
      </BareLink>
    );
  } else if (onClick) {
    trigger = (
      <Button
        data-citation-marker
        aria-label={t("citation.goto_source", { n })}
        className={cn(CITE_CHIP, CITE_CHIP_HOVER, className)}
        onClick={onClick}
        type="button"
        variant="bare"
        {...hoverHandlers}
      >
        {n}
      </Button>
    );
  } else if (href !== undefined && safeUrl) {
    trigger = (
      <BareLink
        data-citation-marker
        className={cn(CITE_CHIP, CITE_CHIP_HOVER, className)}
        href={safeUrl}
        rel="noreferrer noopener"
        target="_blank"
        {...hoverHandlers}
      >
        {n}
      </BareLink>
    );
  } else {
    trigger = (
      <span
        aria-label={t("source")}
        data-citation-marker
        className={cn(CITE_CHIP_PHANTOM, className)}
        {...hoverHandlers}
      >
        {n}
      </span>
    );
  }

  if (!preview) return <>{trigger}</>;

  const domainLabel = citationDomain({ domain: preview.domain, url: preview.url }) || preview.title;
  const pageLabel =
    preview.page === undefined ? null : typeof preview.page === "number" ? `p.${preview.page}` : preview.page;

  return (
    <>
      {trigger}
      <FloatPanel
        ariaLabel={labels?.previewLabel ?? domainLabel}
        className="w-72 p-3"
        closeSoon={float.closeSoon}
        keep={float.keepPanel}
        panel={float.panel}
        role="group"
      >
        <div onBlur={() => float.closeSoon()} onFocus={float.keepPanel}>
          <div className="flex items-center gap-1.5 text-xs text-ink-3">
            {preview.badge ?? (
              <Favicon
                address={safeUrl ?? preview.url ?? preview.domain ?? preview.title}
                className="size-3.5 shrink-0 rounded object-contain"
                fallbackClassName="size-3.5 shrink-0 rounded text-ink-3"
                iconSize={12}
                src={preview.favicon}
              />
            )}
            <span className="min-w-0 flex-1 truncate">{domainLabel}</span>
            {pageLabel ? <span className="shrink-0 font-mono tabular-nums">{pageLabel}</span> : null}
            {safeUrl ? (
              <BareLink
                aria-label={labels?.openSource ?? t("open_source")}
                className="ms-auto inline-flex items-center rounded p-0.5 transition-colors hover:bg-surface-2 hover:text-accent"
                href={safeUrl}
                onClick={(event) => event.stopPropagation()}
                rel="noopener noreferrer"
                target="_blank"
                title={safeUrl}
              >
                <ExternalLink aria-hidden="true" className="size-3.5" />
              </BareLink>
            ) : null}
          </div>
          <p className="mt-1 line-clamp-2 text-xs font-medium leading-relaxed text-ink" dir="auto">
            {preview.title}
          </p>
          {preview.snippet ? (
            <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-ink-2" dir="auto">
              {preview.snippet}
            </p>
          ) : null}
        </div>
      </FloatPanel>
    </>
  );
}
