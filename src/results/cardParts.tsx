// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import {
  Archive,
  Award,
  Calendar,
  CircleAlert,
  Clock,
  ExternalLink,
  Eye,
  ImageOff,
  Music,
  Play,
  Server,
  User,
} from "lucide-react";
import { type ReactNode, useId, useState } from "react";
import { newTabLinkProps } from "../ai/url.ts";
import { FaviconMark } from "../atoms/Favicon/index.ts";
import { Skeleton } from "../atoms/Skeleton/Skeleton.tsx";
import { CapChip } from "../elements/CapList/CapChip.tsx";
import { Collapse } from "../elements/Collapse/Collapse.tsx";
import { useCapExpand, useImgFallback } from "../hooks/index.ts";
import { useZjT } from "../i18n/index.ts";
import { formatDate, formatLength, formatScore } from "../lib/format.ts";
import { type LightboxItem, LightboxViewer } from "../media/index.ts";
import {
  CARD_FLAT,
  CHIP_HOVER,
  CHIP_TOUCH,
  cn,
  ICON_TILE_SOFT,
  MEDIA_FAILED,
  META_ROW,
  PILL,
  TILE_BADGE,
} from "../styles/index.ts";
import { useCacheUrl } from "./CacheUrlProvider.tsx";
import type { GlobalData, ResultItem } from "./types.ts";

// ------------------------------------------------------------- shared parts

/** Unified flat result-card shell (`CARD_FLAT` hairline + `bg-surface` +
 *  `rounded-card`) for SERP list density: flat calmer rows without a
 *  showcase drop shadow on every hit. Consumed by `ResultArticle`. */
export const RESULT_CARD = cn(
  CARD_FLAT,
  "group relative scroll-mt-32 p-4 transition-colors dur-base hover:border-ink-3/40",
);

export function ResultLink({
  result,
  globals,
  className,
  children,
}: {
  result: ResultItem;
  globals: GlobalData;
  className?: string;
  children: ReactNode;
}) {
  const url = result.url;
  return (
    <a className={className} href={url} {...newTabLinkProps(globals.results_on_new_tab)}>
      {children}
    </a>
  );
}

function Favicon({ result }: { result: ResultItem }) {
  // graceMs: a resolver 404 / a dead host must land on the mark, never on
  // the browser's broken-image placeholder (some engines settle the request
  // without firing error)
  const [failed, markFailed, ref] = useImgFallback(result.favicon, { graceMs: 8000 });
  if (failed) {
    return <FaviconMark address={result.url} className="size-4 shrink-0 text-ink-3" />;
  }
  return (
    <img
      alt=""
      className="size-4 shrink-0 rounded-sm object-contain"
      decoding="async"
      loading="lazy"
      onError={markFailed}
      ref={ref}
      src={result.favicon}
    />
  );
}

export function PrettyUrl({ result, globals }: { result: ResultItem; globals: GlobalData }) {
  if (!result.pretty_url || result.pretty_url.length === 0) {
    return null;
  }
  return (
    <ResultLink
      className="flex min-w-0 items-center gap-1.5 text-xs text-ink-3 group-hover:text-ink-2"
      globals={globals}
      result={result}
    >
      <Favicon result={result} />
      <span className="truncate" dir="ltr">
        {result.pretty_url.join("")}
      </span>
    </ResultLink>
  );
}

export function Title({ result, globals }: { result: ResultItem; globals: GlobalData }) {
  return (
    <h2 className="line-clamp-1 font-sans text-base font-medium leading-6">
      <ResultLink
        className="text-ink decoration-accent/50 underline-offset-2 transition-colors dur-fast hover:text-accent hover:underline"
        globals={globals}
        result={result}
      >
        <span dangerouslySetInnerHTML={{ __html: result.title_html }} dir="auto" />
        <ExternalLink aria-hidden="true" className="ms-1.5 inline size-3.5 text-ink-3" />
      </ResultLink>
    </h2>
  );
}

export function MetaLine({ result }: { result: ResultItem }) {
  const bits: ReactNode[] = [];
  if (result.published_date) {
    bits.push(
      <span className="inline-flex items-center gap-1" key="date">
        <Calendar className="size-3" />
        {formatDate(result.published_date)}
      </span>,
    );
  }
  if (result.author) {
    bits.push(
      <span className="inline-flex items-center gap-1" key="author">
        <User className="size-3 shrink-0" />
        {result.author}
      </span>,
    );
  }
  if (result.views) {
    bits.push(
      <span className="inline-flex items-center gap-1" key="views">
        <Eye className="size-3 shrink-0" />
        {result.views}
      </span>,
    );
  }
  const length = formatLength(result.length_display, result.length_seconds);
  if (length) {
    bits.push(
      <span className="inline-flex items-center gap-1" key="length">
        <Clock className="size-3" />
        {length}
      </span>,
    );
  }
  return (
    // the row is a FIXED slot whether or not the result carries meta
    // (min-h-5): one list renders one card height.  The card wraps it in
    // its own mt-1 rhythm -- META_ROW's page-level mt-5 would add 20px
    // inside a card and blow that height.
    <div className={cn(META_ROW, "mt-0 min-h-5 gap-x-3 text-xs text-ink-3")}>
      {bits}
      {result.metadata ? (
        <span className="rounded bg-accent-soft px-1.5 py-0.5 text-accent" dir="auto">
          {result.metadata}
        </span>
      ) : null}
    </div>
  );
}

/** Unified engine attribution for EVERY view: [score] [first engine] [+N],
    expanding inline on demand.  The score leads as a tabular pill; the
    first pill's title always carries the full engine list.  `tone="dark"`
    renders the fixed-dark chip language of the image lightbox. */
export function EnginesLine({
  result,
  leading,
  compact = false,
  tone = "light",
}: {
  result: ResultItem;
  leading?: ReactNode;
  /** tile views: single-line row that swipes horizontally instead of wrapping */
  compact?: boolean;
  /** light: theme chips (default, also the image lightbox); dark: legacy fixed-dark over-media chips */
  tone?: "dark" | "light";
}) {
  const t = useZjT();
  const cacheUrl = useCacheUrl();
  // cap-and-expand: the first engine leads, "+N" reveals the rest
  const { expanded, toggle, hidden } = useCapExpand(result.engines?.length ?? 0, 1);
  const engines = result.engines ?? [];
  if (engines.length === 0 && !leading) {
    return null;
  }
  const chip =
    tone === "dark"
      ? "inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-xs text-white"
      : CHIP_TOUCH;
  const chipHover = tone === "dark" ? "transition-colors hover:text-white" : CHIP_HOVER;
  return (
    <div
      className={`mt-2 flex min-w-0 items-center gap-x-2 text-xs ${
        tone === "dark" ? "text-white" : "text-ink-3"
      } ${compact ? "flex-nowrap overflow-hidden" : "flex-wrap gap-y-1"}`}
    >
      {typeof result.score === "number" ? (
        <span className={`${chip} shrink-0 tabular-nums`} title={t("scores")}>
          <Award className="size-3 shrink-0" />
          {formatScore(result.score)}
        </span>
      ) : null}
      {leading}
      {engines.length > 0 ? (
        // the lead engine truncates inside the row (tiles pin this line to
        // the tile bottom — it must never overflow the tile edge)
        <span className={`${chip} min-w-0 max-w-full truncate`} title={engines.join(", ")}>
          <Server className="size-3 shrink-0" />
          {engines[0]}
        </span>
      ) : null}
      {expanded
        ? engines.slice(1).map((engine) => (
            <span className={`${chip} shrink-0`} key={engine}>
              <Server className="size-3 shrink-0" />
              {engine}
            </span>
          ))
        : null}
      {hidden > 0 ? (
        <CapChip className={`${chip} shrink-0 ${chipHover}`} expanded={expanded} hidden={hidden} onToggle={toggle} />
      ) : null}
      {cacheUrl ? (
        compact ? (
          // tiles: icon-only so the pinned one-liner never overflows the tile
          <a
            aria-label={t("cached")}
            className={`${chip} shrink-0 ${chipHover}`}
            href={cacheUrl + result.url}
            {...newTabLinkProps(true)}
            title={t("cached")}
          >
            <Archive className="size-3 shrink-0" />
          </a>
        ) : (
          <a className={`${chip} ${chipHover}`} href={cacheUrl + result.url} {...newTabLinkProps(true)}>
            <Archive className="size-3 shrink-0" />
            {t("cached")}
          </a>
        )
      ) : null}
    </div>
  );
}

export function Thumb({
  src,
  alt,
  className,
  lengthDisplay,
  eager,
}: {
  src: string;
  alt: string;
  className?: string;
  lengthDisplay?: string | null;
  eager?: boolean;
}) {
  // the shared 12s grace: a hung thumbnail degrades to the placeholder
  // exactly like the grid tiles (the old local state waited forever)
  const [failed, markFailed, , loaded, thumbMarkLoaded] = useImgFallback(src || undefined, { graceMs: 12000 });
  if (failed) {
    return (
      <span className={cn(MEDIA_FAILED, "rounded-field", className)}>
        <ImageOff className="size-4" />
      </span>
    );
  }
  return (
    <div className={`relative shrink-0 overflow-hidden rounded-field bg-surface-2 ${className ?? ""}`}>
      <img
        alt={alt}
        /* lazy images fade in on load (bg-surface-2 shows through), eager
           ones paint immediately (LCP) */
        className={`size-full object-cover transition-opacity dur-base ${eager || loaded ? "opacity-100" : "opacity-0"}`}
        decoding="async"
        loading={eager ? "eager" : "lazy"}
        onError={markFailed}
        onLoad={() => {
          thumbMarkLoaded(true);
        }}
        src={src}
      />
      {lengthDisplay ? <span className={`bottom-1 right-1 ${TILE_BADGE}`}>{lengthDisplay}</span> : null}
    </div>
  );
}

export function ResultArticle({ children, priority, id }: { children: ReactNode; priority?: string; id?: string }) {
  return (
    <article
      className={cn(RESULT_CARD, priority === "low" && "opacity-70")}
      data-priority={priority || undefined}
      id={id}
    >
      {children}
    </article>
  );
}

export function MediaCollapse({
  showLabel,
  hideLabel,
  children,
}: {
  showLabel: string;
  hideLabel: string;
  children: (open: boolean) => ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <div>
      <button
        aria-controls={panelId}
        aria-expanded={open}
        className={`${PILL} mt-1 gap-1.5 hover:text-ink`}
        onClick={() => {
          setOpen((prev) => !prev);
        }}
        type="button"
      >
        <Play className="size-3.5" />
        {open ? hideLabel : showLabel}
      </button>
      {/* unmount after the close animation: folded embeds must not keep
          streaming video/audio */}
      <Collapse className={open ? "mt-2" : ""} id={panelId} open={open} unmountAfterHide>
        {children(open)}
      </Collapse>
    </div>
  );
}

export function EmbedFrame({ src }: { src: string }) {
  const t = useZjT();
  return (
    // the embed grows with the results column (self-marked containment)
    // instead of capping at the list-text width
    <div className="@container max-w-3xl @4xl:max-w-4xl @5xl:max-w-5xl">
      <div className="aspect-video w-full overflow-hidden rounded-card border border-line bg-black">
        <iframe allowFullScreen className="size-full" referrerPolicy="origin" src={src} title={t("embedded_content")} />
      </div>
    </div>
  );
}

/** Always-visible preview (music intent): prefer our own audio player for
    stream URLs; when the source is not raw audio fall back to the embed. */
/** The media element's failed state (an audio/video whose source died):
    one honest chip in the alert family instead of an empty player. */
export function MediaPane({
  icon,
  className = "",
  tone = "text-ink-3",
  children,
}: {
  icon: ReactNode;
  className?: string;
  tone?: string;
  children: ReactNode;
}) {
  // the media row's ONE ground: icon disc + content on a flat card — the
  // failed chip, the audio player and the file row used to be three
  // drifting copies of this shell. Width + the growth ladder live on the
  // self-marked wrapper (the pane may render at any column width), so the
  // caller's className (tailwind-merged) drives the wrapper.
  return (
    <div className={cn("@container max-w-md", className)}>
      <div className={cn(CARD_FLAT, "mt-2 flex items-center gap-3 px-4 py-3 text-xs", tone)}>
        {icon}
        {children}
      </div>
    </div>
  );
}

export function MediaFailedChip() {
  const t = useZjT();
  return (
    <MediaPane icon={<CircleAlert aria-hidden="true" className="size-4 shrink-0" />}>
      <span>{t("media_source_unavailable")}</span>
    </MediaPane>
  );
}

export function MediaPreview({ src, video = false }: { src: string; video?: boolean }) {
  const [audioFailed, setAudioFailed] = useState(false);
  if (video || audioFailed) {
    return <EmbedFrame src={src} />;
  }
  return (
    <MediaPane
      className="@4xl:max-w-4xl @5xl:max-w-5xl max-w-3xl"
      icon={
        <span className={cn(ICON_TILE_SOFT, "size-9")}>
          <Music className="size-4.5" />
        </span>
      }
      tone="text-ink"
    >
      <audio
        className="h-9 w-full"
        controls
        onError={() => {
          setAudioFailed(true);
        }}
        preload="none"
        src={src}
      />
    </MediaPane>
  );
}

// -------------------------------------------------------------- card shells

export interface CardProps {
  result: ResultItem;
  globals: GlobalData;
  /** map-intent pages open the inline OSM map automatically (upstream simple behaviour) */
  autoOpenMap?: boolean;
  /** first results load their thumbnail eagerly (LCP) */
  eager?: boolean;
}
/** Placeholder of a text card, in the loaded card's exact slot rhythm
    (url / mt-1 title / mt-1.5 snippet ×2 / mt-2 engines pill) so the swap to
    the real cards does not shift heights.  The streamed server skeleton
    (skeleton.html) mirrors these bars — keep both in sync. */
export function ResultSkeleton() {
  return (
    <div className={cn(CARD_FLAT, "p-4")}>
      <Skeleton className="h-4 w-40" />
      <Skeleton className="mt-1 h-6 w-3/4" />
      {/* the meta row's empty slot (the fixed-height card contract) */}
      <div className="mt-1 h-5" />
      <Skeleton className="mt-1.5 h-5.5 w-full" />
      <Skeleton className="mt-1.5 h-5.5 w-5/6" />
      {/* the snippet toggle's reserved slot */}
      <div className="mt-0.5 h-6" />
      {/* engines-row slot so the skeleton matches the loaded card height */}
      <Skeleton className="mt-2 h-5.5 w-28 rounded-full" />
    </div>
  );
}

/** THE LIST-CARD THUMB ZOOM: the row's thumbnail opens the paper-light
    zoom viewer (LightboxViewer, a single-image gallery) instead of
    navigating -- the row's title/url keep that job. The wrapper intercepts
    clicks (preventDefault + stopPropagation) so a wrapping result link
    never also fires. */
export function ThumbZoomButton({
  alt,
  className,
  eager,
  lengthDisplay,
  src,
}: {
  alt: string;
  className?: string;
  eager?: boolean;
  lengthDisplay?: string | null;
  src: string;
}) {
  const [preview, setPreview] = useState<{ items: LightboxItem[]; index: number } | null>(null);
  return (
    <span className="ms-auto shrink-0 self-start">
      <button
        aria-label={alt}
        className="group relative block cursor-zoom-in"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setPreview({ index: 0, items: [{ alt, kind: "img", src }] });
        }}
        type="button"
      >
        <Thumb
          alt={alt}
          className={cn(className, "transition-colors group-hover:border-ink-3")}
          eager={eager}
          lengthDisplay={lengthDisplay}
          src={src}
        />
      </button>
      {preview ? (
        <LightboxViewer initialIndex={preview.index} items={preview.items} onClose={() => setPreview(null)} />
      ) : null}
    </span>
  );
}
