// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ArrowUpRight, ChevronDown, Copy } from "lucide-react";
import { type ReactNode, useState } from "react";
import { FaviconMark } from "../../atoms/Favicon/index.ts";
import {
  type CallRowStatus,
  CallRow as PackageCallRow,
  DebugPane as PackageDebugPane,
} from "../../components/index.ts";
import { useImgFallback } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { Markdown } from "../../markdown/index.ts";
import { cn, HOVER_CHIP, META_TOGGLE, SCROLLBAR_NONE } from "../../styles/index.ts";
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
    <div
      className={`rounded-lg bg-surface-2/50 py-2 ps-3 pe-3 text-[13px] leading-relaxed break-words text-ink-2 ${className}`}
      dir="auto"
    >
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

/** One settled search's result cards (DeltaV's expandable tool row): a
    swipe strip of small title + favicon + domain cards, each opening the
    result page.  Fed from the run's [n] registry slice for that call --
    the DEFAULT expansion body (every row whose content is neither a
    reading pane nor a bare args pane falls through to it). */
/** One tool-row body's ITEM ground -- the search_web result card's
    vocabulary at list scale: items are OBJECTS on the box (their own
    elevated card, one gap step between), never text lines on a slab.
    Every list-shaped tool body composes this. */

/** The result-strip GRID (auto-fill: the row's fold is as wide as the
    answer column; a handful of 11rem tiles bunched on the left left the
    rest empty).  Shared so the infobox lane can sit IN the same grid as
    the results -- it is an engine answer with a source page, not a
    separate block. */
export function CallResultGrid({ children }: { children: ReactNode }) {
  return <div className="mt-1 grid grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] gap-2 pb-1">{children}</div>;
}

/** ONE source cell -- the row's object vocabulary at list scale: title
    link, the content SUMMARY (a classic result card carries one too),
    and the host/favicon identity row.  Shared by the result strip and
    the entity-infobox cell (one UI, whichever lane produced the page). */
export function ResultCellView({
  title,
  summary,
  url,
  host,
  favicon,
}: {
  title: string;
  summary?: string;
  url?: string;
  host: string;
  favicon?: string;
}) {
  const cell = (
    <>
      {/* the title holds the two-line slot too (leading-snug ×2 = 2.75em):
          a one-line title keeps the cell's anatomy identical */}
      <p className="line-clamp-2 min-h-[2.75em] text-xs font-medium leading-snug text-ink" dir="auto">
        {title}
      </p>
      {summary ? (
        // the classic result card's FIXED two-line snippet slot
        // (min-h-[3.25em]: a short summary holds its slot so every cell
        // in a row keeps the same anatomy)
        <p className="mt-1 line-clamp-2 min-h-[3.25em] text-xs leading-relaxed text-ink-3" dir="auto">
          {summary}
        </p>
      ) : null}
      {/* the identity row PINS to the cell's bottom: grid stretch makes
          the cells equal height, so the host lines align across a row */}
      <span className="mt-auto flex min-w-0 items-center gap-1 pt-1.5">
        <SourceFavicon host={host} src={favicon ?? ""} />
        <span className="truncate text-xs text-ink-3">{host}</span>
      </span>
    </>
  );
  const className = "flex h-full flex-col rounded-lg bg-surface-2/70 p-2 transition-colors hover:bg-surface-2";
  return url ? (
    <a className={className} href={url} rel="noreferrer" target="_blank">
      {cell}
    </a>
  ) : (
    <div className={className}>{cell}</div>
  );
}

export function CallResultCell({ source }: { source: AiSearchSource }) {
  return (
    <ResultCellView
      favicon={source.favicon}
      host={source.netloc}
      summary={source.content}
      title={source.title}
      url={source.url}
    />
  );
}

export function CallResults({ results, more }: { results: AiSearchSource[]; more?: AiSearchResultMore[] }) {
  return <CallResultStrip more={more} results={results} />;
}

/** The result STRIP: the call body's ONE swipeable row of result cells.
    The wrapped grid pushed the timeline down for every ten-hit search; a
    single row costs three card heights, whatever the hit count.  The
    trailing toggle opens the FULL list as the classic grid -- the fed [n]
    cells plus the display-only tail (hits past the model's feed window) --
    and folds back.  Three cells or fewer keep the plain grid: one row of
    stretched tiles is already compact. */
const STRIP_FOLD_MIN = 4;

const STRIP_ROW = cn(
  "mt-1 flex snap-x gap-2 overflow-x-auto pb-1",
  SCROLLBAR_NONE,
  "[&>*]:w-[13rem] [&>*]:shrink-0 [&>*]:snap-start",
);

export function CallResultStrip({
  results,
  more = [],
  head = [],
}: {
  results: AiSearchSource[];
  /** the hits past the feed window (display-only, no [n]) */
  more?: AiSearchResultMore[];
  /** leading cells rendered before the results (the entity infobox lane) */
  head?: ReactNode[];
}) {
  const t = useZjT();
  const [open, setOpen] = useState(false);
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
  if (cells.length < STRIP_FOLD_MIN) {
    return <CallResultGrid>{cells}</CallResultGrid>;
  }
  return (
    <>
      {open ? <CallResultGrid>{cells}</CallResultGrid> : <div className={STRIP_ROW}>{cells}</div>}
      <button
        aria-expanded={open}
        className={`${META_TOGGLE} mt-0.5 text-xs text-ink-3`}
        onClick={() => {
          setOpen(!open);
        }}
        type="button"
      >
        {open ? t("collapse") : t("ai_results_view_all", { n: String(cells.length) })}
        <ChevronDown aria-hidden="true" className={`size-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
    </>
  );
}
