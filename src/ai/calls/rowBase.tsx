// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ArrowUpRight, Copy } from "lucide-react";
import type { ReactNode } from "react";
import { FaviconMark } from "../../atoms/Favicon/index.ts";
import { Snippet } from "../../elements/ClampReveal/Snippet.tsx";
import { useImgFallback } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { escapeHtml } from "../../markdown/escapeHtml.ts";
import { Markdown } from "../../markdown/index.ts";
import { type CallRowStatus, CallRow as PackageCallRow } from "../../matter/run/CallRow.tsx";
import { DebugPane as PackageDebugPane } from "../../matter/run/DebugPane.tsx";
import { CITE_CHIP, cn, HOVER_CHIP, READ_PANE } from "../../styles/index.ts";
import { useCopyToast } from "../copy.ts";
import { markdownComponents } from "../render/markdownComponents.tsx";
import type { AiSearchCall, AiSearchResultMore, AiSearchSource } from "../types.ts";

/**
 * The shared tool-call row skeleton: every per-tool row in this directory
 * composes its row from these pieces so the rows can only drift in their
 * own icon/label/metric/body, never in the row language (status mark,
 * fold chevron, debug-args pane, reading pane, result-card strip).
 */

/** The model's raw tool-call arguments as the debug pane's text (null
    when the call carries no arguments). */
/** The source card's favicon cell (per-item state: the failed flag is
    the img's own onError, the result-thumbnail way). A hidden-service
    source falls back to the Tor glyph instead of the generic globe. */
export function SourceFavicon({ src, host }: { src: string; host: string }) {
  const [failed, markFailed, ref] = useImgFallback(src, { graceMs: 8000 });
  if (failed) {
    return <FaviconMark address={host} className="size-3.5 shrink-0 text-ink-3" />;
  }
  return (
    <img
      alt=""
      aria-hidden="true"
      className="size-3.5 rounded object-contain"
      onError={markFailed}
      ref={ref}
      src={src}
    />
  );
}

export function rawArgsOf(call: AiSearchCall): string | null {
  return call.args && Object.keys(call.args).length > 0 ? JSON.stringify(call.args, null, 2) : null;
}

/** The row shell: status mark + the row's tool icon, label and status
    metric behind the fold toggle (aria-expanded + the rotating chevron
    when the row can fold), and -- beside the toggle, NOT nested in it --
    the BUG chip that reveals the debug panes (raw arguments, the model's
    receipt, the timing).  The chevron shows the RENDERED result; the bug
    shows how it was made.  Each per-tool row owns both states and passes
    them in. */
export function CallRowShell({
  call,
  expandable,
  open,
  onToggle,
  icon,
  label,
  metric,
  debuggable = false,
  debugOpen = false,
  onToggleDebug,
  children,
}: {
  call: AiSearchCall;
  expandable: boolean;
  open: boolean;
  onToggle: () => void;
  icon: ReactNode;
  label: string;
  metric: string;
  debuggable?: boolean;
  debugOpen?: boolean;
  onToggleDebug?: () => void;
  children?: ReactNode;
}) {
  void expandable; // the package row derives it from children + onToggle
  // the family CallRow owns the row language; this mapping is where the
  // wire call's dialect (status enum, ms) meets it
  return (
    <PackageCallRow
      debugContent={<DebugPanesInline call={call} rawArgs={rawArgsOf(call)} />}
      debuggable={debuggable}
      debugOpen={debugOpen}
      icon={icon}
      label={label}
      metric={metric || undefined}
      ms={call.ms}
      onToggle={onToggle}
      onToggleDebug={onToggleDebug}
      open={open}
      status={call.status as CallRowStatus}
    >
      {children}
    </PackageCallRow>
  );
}

/** The debug panes forwarded as the row's debugContent (args + receipt). */
function DebugPanesInline({ call, rawArgs }: { call: AiSearchCall; rawArgs: string | null }) {
  const response = call.raw ?? (call.raw === undefined ? call.feed : null);
  return (
    <>
      {rawArgs ? <DebugArgs rawArgs={rawArgs} /> : null}
      {response ? <DebugFeed error={call.status === "error"} feed={response} /> : null}
    </>
  );
}

/** The model's raw tool-call arguments pane (the package DebugPane at the
    args reading: code-shaped, ltr, the standard scroll cap). */
export function DebugArgs({ rawArgs }: { rawArgs: string }) {
  const t = useZjT();
  return <PackageDebugPane content={rawArgs} label={t("ai.debug.args")} />;
}

/** The executor's receipt pane: prose-shaped (dir=auto); a feed past the
    1000-char mark is the RAW channel's ground truth and gets the taller
    scroll cap. Error feeds wear the danger text. */
export function DebugFeed({ feed, error = false }: { feed: string; error?: boolean }) {
  const t = useZjT();
  const full = feed.length > 1000;
  return (
    <PackageDebugPane
      content={feed}
      dir="auto"
      error={error}
      label={error ? t("ai.debug.error") : full ? t("ai.debug.raw") : t("ai.debug.feed")}
      maxH={full ? "max-h-96" : "max-h-40"}
    />
  );
}

/** The row's debug expansion composition: the raw-arguments pane, the
    RAW response pane (the FULL tool output, uncapped -- the developer's
    ground truth) and the call's wall time, in contract order.  The
    800-char feed head only renders for legacy replays that predate the
    raw channel.  Rows render it inside their fold when ANY piece exists
    -- the expandable conditions OR the pieces (rawArgs / call.feed /
    call.raw / results). */

/** A tool row's content pane (a read's page markdown, an MCP
    result) under PROGRESSIVE DISCLOSURE: a fixed-height preview first --
    bottom-faded, one expand-full-text pill -- expanding into the scroll-capped
    full text on demand.  Short content skips the staging entirely.
    The corner chips (hover, the CodeBlock pattern) carry the
    external-open and copy paths. */

// The read pane's markdown mapping: EMPTY meta and no cite wiring -- the
// page text's links are REAL urls (external, new tab) and [n]-shaped runs
// in fetched content must stay text (citeToLinks never runs here).
// MODULE-LEVEL so the react-markdown tree never rebuilds from a fresh
// components identity (the MarkdownAnswer memoization lesson).
const READ_MD_COMPONENTS = markdownComponents([], undefined, true, false);

/** markitdown turns block content inside an <a> (nav menus, card links)
    into link text carrying BLANK LINES -- CommonMark rejects a blank line
    inside link text, so the whole construct falls back to literal
    brackets and the reading pane shows raw `[text ...](url)` runs.
    Folding the inner whitespace into one space restores the link; a
    single-newline link text is legal markdown and stays untouched. */
function foldBrokenLinkText(text: string): string {
  return text.replace(/\[[^\]\n]*(?:\n[^\]\n]*)*\]\([^)\n]*\)/g, (link) =>
    /\n\s*\n/.test(link) ? link.replace(/\s*\n\s*/g, " ") : link,
  );
}

/** The READ surface's markdown body (the tool row reading pane, the
    knowledge inspector's crawled full text -- every consumer of collected
    page material): the family renderer over EMPTY-meta mapping, on the
    machine-voice box re-stated WITHOUT the pre-wrap (rendered markdown
    needs no source-line preservation) and one size step up -- a reading
    surface, not an args pane.  Hosts import it; a second implementation
    of this mapping elsewhere is the bug it prevents. */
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
  const copyToast = useCopyToast();
  const text = call.text ?? "";
  // NO progressive disclosure: the pane is the row's point and it scrolls
  // INTERNALLY (max-h-96) -- a preview-then-expand second fold is friction
  // the internal scroll already solves
  return (
    <div className="group relative mt-1">
      <ReadMarkdown className="relative max-h-96 overflow-y-auto overscroll-contain" text={text} />
      <div className="absolute end-2 top-2 flex gap-0.5">
        {call.url ? (
          <a
            aria-label={t("open_source")}
            className={`${HOVER_CHIP} hover:text-accent`}
            href={call.url}
            rel="noreferrer"
            target="_blank"
            title={t("open_source")}
          >
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
        ) : null}
        <button
          aria-label={t("copy.copy")}
          className={HOVER_CHIP}
          onClick={() => {
            copyToast(text);
          }}
          title={t("copy.copy")}
          type="button"
        >
          <Copy aria-hidden="true" className="size-3.5" />
        </button>
      </div>
    </div>
  );
}

/** The result GRID (auto-fill ivory cards: wide enough that a full
    summary's expand never becomes a narrow tower, wrapping cleanly from
    one column on phones to several on wide folds).  Shared so the
    infobox lane sits IN the same grid as the results. */
export function CallResultGrid({ children }: { children: ReactNode }) {
  return (
    <div className="mt-1.5 grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] items-stretch gap-2 pb-1">
      {children}
    </div>
  );
}

/** ONE source cell: title link, the content SUMMARY with the family
    `Snippet` measured 2-line clamp + Show more / Show less full-summary
    reveal, and the host/favicon identity row pinned to the card's bottom
    (with the `[n]` registry chip on fed cells).  The card itself is a
    `div` — never an `<a>` wrapping the snippet's `<button>` — while both
    the title and the host link open the result page. */
export function ResultCellView({
  title,
  summary,
  url,
  host,
  favicon,
  n,
}: {
  title: string;
  summary?: string;
  url?: string;
  host: string;
  favicon?: string;
  /** the [n] registry number (fed cells only; display-only tail omits it) */
  n?: number;
}) {
  return (
    <div className="flex h-full min-w-0 flex-col rounded-field border border-line bg-surface p-2.5 transition-colors dur-base hover:border-accent-strong/40">
      {url ? (
        <a
          className="line-clamp-2 text-control font-medium leading-snug text-ink transition-colors dur-fast hover:text-accent"
          dir="auto"
          href={url}
          rel="noreferrer"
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
        // text-xs leading-5 = two 20px lines (40px): previewPx matches the
        // line-height so the collapse ease lands with zero snap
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
              className="min-w-0 truncate text-xs text-ink-3 transition-colors dur-fast hover:text-accent"
              href={url}
              rel="noreferrer"
              target="_blank"
            >
              {host}
            </a>
          ) : (
            <span className="min-w-0 truncate text-xs text-ink-3">{host}</span>
          )
        ) : null}
        {n !== undefined ? <span className={cn(CITE_CHIP, "ms-auto shrink-0")}>{`[${n}]`}</span> : null}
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

/** The result SET: the fed [n] cells plus the display-only tail (hits past the
 *  model's feed window, without `[n]`, plus optional leading `head` cells) laid
 *  out together in one auto-fill grid — every cell reachable without
 *  horizontal swiping, every summary expandable in place. */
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

/** Back-compat alias of CallResults — same component reference, zero wrapper. */
export const CallResultStrip = CallResults;
