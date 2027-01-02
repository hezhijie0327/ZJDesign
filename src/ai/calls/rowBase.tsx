// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ExternalLink } from "lucide-react";
import { Children, type ReactNode } from "react";
import { BareLink } from "../../atoms/BareLink/BareLink.tsx";
import { Favicon } from "../../atoms/Favicon/Favicon.tsx";
import { Citation } from "../../elements/Citation/Citation.tsx";
import { CopyButton } from "../../elements/CopyButton/CopyButton.tsx";
import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { escapeHtml } from "../../lib/escapeHtml.ts";
import { Markdown } from "../../markdown/Markdown.tsx";
import { cn } from "../../styles/cn.ts";
import { PRESS, READ_PANE } from "../../styles/fragments.ts";
import { markdownComponents } from "../render/markdownComponents.tsx";
import type { AiSearchCall, AiSearchResultMore, AiSearchSource } from "../types.ts";

export interface SourceFaviconProps {
  src: string;
  host: string;
}

/** The source cell favicon on the shared `Favicon` atom (Tor/globe fallback
 *  driven by `address={host}`; src-change reset & grace clock from atom). */
export function SourceFavicon({ src, host }: SourceFaviconProps) {
  return (
    <Favicon
      address={host}
      className="size-3.5 rounded object-contain"
      fallbackClassName="size-3.5 text-ink-3"
      iconSize={14}
      src={src || undefined}
    />
  );
}

/** The model's raw tool-call arguments as the debug pane's text (null when
 *  the call carries no arguments). */
export function rawArgsOf(call: AiSearchCall): string | null {
  return call.args && Object.keys(call.args).length > 0 ? JSON.stringify(call.args, null, 2) : null;
}

const READ_MD_COMPONENTS = markdownComponents([], undefined, true, false);

function foldBrokenLinkText(text: string): string {
  return text.replace(/\[[^\]\n]*(?:\n[^\]\n]*)*\]\([^)\n]*\)/g, (link) =>
    /\n\s*\n/.test(link) ? link.replace(/\s*\n\s*/g, " ") : link,
  );
}

/** The READ surface's markdown body (family `Markdown` over EMPTY-meta
 *  mapping so `[n]` runs in fetched page text stay literal text and page
 *  links open externally with safe rel). */
export function ReadMarkdown({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={cn(READ_PANE, "pe-3", className)} dir="auto">
      <Markdown components={READ_MD_COMPONENTS} normalize>
        {foldBrokenLinkText(text)}
      </Markdown>
    </div>
  );
}

export function CallContent({ call }: { call: AiSearchCall }) {
  const t = useZjT();
  const text = call.text ?? "";
  return (
    <div className="group relative mt-1">
      <ReadMarkdown className="relative max-h-96 overflow-y-auto overscroll-contain" text={text} />
      {/* Always-visible corner actions (never an opacity-0 hover-only trap):
          accessible by mouse, touch and keyboard alike. */}
      <div className="absolute end-2 top-2 flex items-center gap-1">
        {call.url ? (
          <BareLink
            aria-label={t("open_source")}
            className={cn(
              "grid size-7 shrink-0 place-items-center rounded-field bg-surface/90 text-ink-3 shadow-card hover:text-accent",
              PRESS,
            )}
            href={call.url}
            rel="noopener noreferrer"
            target="_blank"
            title={t("open_source")}
          >
            <ExternalLink aria-hidden="true" className="size-3.5" />
          </BareLink>
        ) : null}
        <CopyButton
          className="bg-surface/90 shadow-card"
          feedback="toast"
          label={t("copy.copy")}
          shape="square"
          size="sm"
          value={text}
        />
      </div>
    </div>
  );
}

export function CallResultGrid({ children }: { children: ReactNode }) {
  // Exactly 4 cells on a 3-column auto-fill track orphan the 4th alone (3+1);
  // give 4-cell result sets a balanced 2x2 above narrow and 1-col stack on phones.
  const balancedFour = Children.count(children) === 4;
  return (
    <div
      className={cn(
        "mt-1.5 grid grid-cols-1 items-stretch gap-2 pb-1",
        balancedFour ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-[repeat(auto-fill,minmax(min(15rem,100%),1fr))]",
      )}
    >
      {children}
    </div>
  );
}

export interface ResultCellViewProps {
  title: string;
  summary?: string;
  url?: string;
  host: string;
  favicon?: string;
  n?: number;
}

/** ONE source cell: title link, `Snippet` clamped summary, host/favicon row
 *  and optional registry `Citation` chip (card root is a `div`, never `<a>`). */
export function ResultCellView({ title, summary, url, host, favicon, n }: ResultCellViewProps) {
  return (
    <div className="flex h-full min-w-0 flex-col rounded-field border border-line bg-surface p-2.5 transition-colors dur-fast ease-standard hover:border-accent-strong/40">
      {url ? (
        <a
          className="line-clamp-2 text-control font-medium leading-snug text-ink transition-colors dur-fast ease-standard hover:text-accent"
          dir="auto"
          href={url}
          rel="noopener noreferrer"
          target="_blank"
          title={title}
        >
          {title}
        </a>
      ) : (
        <p className="line-clamp-2 text-control font-medium leading-snug text-ink" dir="auto" title={title}>
          {title}
        </p>
      )}
      {summary ? (
        <Snippet
          className="mt-1"
          contentHtml={escapeHtml(summary)}
          previewPx={40}
          reserveSpace={false}
          textClass="text-xs leading-5 text-ink-3"
        />
      ) : null}
      <div className="mt-auto flex min-w-0 items-center gap-1.5 pt-2">
        <SourceFavicon host={host} src={favicon ?? ""} />
        {host ? (
          url ? (
            <a
              className="min-w-0 truncate text-xs text-ink-3 transition-colors dur-fast ease-standard hover:text-accent"
              href={url}
              rel="noopener noreferrer"
              target="_blank"
            >
              {host}
            </a>
          ) : (
            <span className="min-w-0 truncate text-xs text-ink-3">{host}</span>
          )
        ) : null}
        {n !== undefined ? <Citation className="ms-auto shrink-0" n={n} /> : null}
      </div>
    </div>
  );
}

export function CallResultCell({ source }: { source: AiSearchSource }) {
  return (
    <ResultCellView
      favicon={source.favicon}
      host={source.netloc}
      n={source.n}
      summary={source.content}
      title={source.title}
      url={source.url}
    />
  );
}

export interface CallResultsProps {
  results: AiSearchSource[];
  /** the hits past the feed window (display-only, no [n]) */
  more?: AiSearchResultMore[];
  /** leading cells rendered before the results (the entity infobox lane) */
  head?: ReactNode[];
}

export function CallResults({ results, more = [], head = [] }: CallResultsProps) {
  const cells: ReactNode[] = [
    ...head,
    ...results.map((source) => <CallResultCell key={`n-${source.n}`} source={source} />),
    ...more.map((item) => (
      <ResultCellView
        favicon={item.favicon}
        host={item.netloc}
        key={`u-${item.url}`}
        summary={item.content}
        title={item.title}
        url={item.url}
      />
    )),
  ];
  return <CallResultGrid>{cells}</CallResultGrid>;
}

/** Alias of CallResults — same component reference, zero wrapper. */
export const CallResultStrip = CallResults;
