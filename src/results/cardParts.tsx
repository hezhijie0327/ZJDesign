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
  Play,
  Server,
  User,
} from "lucide-react";
import { Children, type ReactNode, useId, useState } from "react";
import { Badge } from "../atoms/Badge/Badge.tsx";
import { Button } from "../atoms/Button/Button.tsx";
import { Favicon } from "../atoms/Favicon/Favicon.tsx";
import { FaviconMark } from "../atoms/Favicon/FaviconMark.tsx";
import { Image } from "../atoms/Image/Image.tsx";
import { Skeleton } from "../atoms/Skeleton/Skeleton.tsx";
import { Tag } from "../atoms/Tag/Tag.tsx";
import { CapChip } from "../elements/CapList/CapChip.tsx";
import { Collapse } from "../elements/Collapse/Collapse.tsx";
import { useCapExpand } from "../hooks/useCapExpand.ts";
import { useZjT } from "../i18n/context.tsx";
import { formatDate, formatLength, formatScore } from "../lib/format.ts";
import { newTabLinkProps } from "../lib/url.ts";
import { AudioPlayer } from "../media/AudioPlayer.tsx";
import type { LightboxItem } from "../media/LightboxViewer.tsx";
import { LightboxViewer } from "../media/LightboxViewer.tsx";
import { MediaEmbed } from "../media/MediaEmbed.tsx";
import { cn } from "../styles/cn.ts";
import {
  CARD_FLAT,
  CHIP_META,
  CHIP_META_IDLE,
  CHIP_META_OUTLINE,
  META_ROW_SWIPE,
  TILE_BADGE,
} from "../styles/fragments.ts";
import { useCacheUrl } from "./CacheUrlProvider.tsx";
import { FoldedChips } from "./FoldedChips.tsx";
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
      <Favicon
        address={result.url}
        className="size-4 rounded-sm object-contain"
        fallbackClassName="size-4 text-ink-3"
        fallbackIcon={<FaviconMark address={result.url} className="size-4 shrink-0 text-ink-3" />}
        graceMs={8000}
        src={result.favicon}
      />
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
        className="relative text-ink transition-colors dur-fast hover:text-accent after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:z-10 after:h-px after:bg-current after:opacity-0 after:transition-opacity after:dur-fast hover:after:opacity-100"
        globals={globals}
        result={result}
      >
        <span dangerouslySetInnerHTML={{ __html: result.title_html }} dir="auto" />
        <ExternalLink aria-hidden="true" className="ms-1.5 inline size-3.5 text-ink-3" />
      </ResultLink>
    </h2>
  );
}

/** The snippet's collapsed line budget for a fixed-height text card: the
 *  card's own rows (meta / footer) shrink the available body height, so a
 *  taller card shows more lines before exposing the show-more toggle. */
export function resultSnippetClamp(hasMeta: boolean, hasFooter: boolean): { clampLines: number; previewPx: number } {
  const clampLines = hasMeta && hasFooter ? 2 : hasMeta || hasFooter ? 3 : 4;
  return { clampLines, previewPx: clampLines * 23 };
}

/** Whether `MetaLine` renders anything for this result (cards use it to
 *  keep equal heights via the trailing spacer when the row is absent). */
export function hasResultMeta(result: ResultItem): boolean {
  return Boolean(
    result.published_date ||
      result.author ||
      result.views ||
      formatLength(result.length_display, result.length_seconds),
  );
}

export function MetaLine({ result, extra = [] }: { result: ResultItem; extra?: ReactNode[] }) {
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
  // No meta -> no row at all: an empty min-h-5 slot read as a dead gap
  // between the title and the snippet (cards add a trailing spacer to hold
  // the text-card height instead).  One-line horizontal swipe: wrapping
  // meta would make cards taller than their neighbours.
  const items = [...bits, ...extra].filter(Boolean);
  if (items.length === 0) {
    return null;
  }
  return (
    <div className={cn(META_ROW_SWIPE, "mt-1 min-h-5 gap-1 text-xs text-ink-3")}>
      {items.map((bit, index) => (
        <span className="inline-flex items-center gap-1" key={index}>
          {index > 0 ? <span className="text-ink-3"> · </span> : null}
          {bit}
        </span>
      ))}
    </div>
  );
}

/** Unified engine attribution for EVERY view: [score] [first engine] [+N],
    expanding inline on demand. Passive chips are `Badge` atoms; the `+N` and
    cache link are interactive chip links on token fragments. */
export interface EnginesLineProps {
  result: ResultItem;
  leading?: ReactNode;
  trailing?: ReactNode;
  /** single-line horizontal swipe row (text cards: secondary chips + engines) */
  swipe?: boolean;
  /** tile views: single-line row that swipes horizontally instead of wrapping */
  compact?: boolean;
}

export function EnginesLine({ result, leading, trailing, swipe = false, compact = false }: EnginesLineProps) {
  const t = useZjT();
  const cacheUrl = useCacheUrl();
  // cap-and-expand: the first engine leads, "+N" reveals the rest
  const { expanded, toggle, hidden } = useCapExpand(result.engines?.length ?? 0, 1);
  const engines = result.engines ?? [];
  if (engines.length === 0 && !leading && !trailing) {
    return null;
  }
  const actionChip = cn(CHIP_META, CHIP_META_IDLE, "shrink-0");
  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-x-2 text-xs text-ink-3",
        compact
          ? "mt-2 flex-nowrap overflow-hidden"
          : swipe
            ? cn(META_ROW_SWIPE, "mt-1.5 gap-x-2")
            : "mt-2 flex-wrap gap-y-1",
      )}
    >
      {typeof result.score === "number" ? (
        <Badge className="shrink-0 tabular-nums" size="xs">
          <Award className="size-3 shrink-0" />
          {formatScore(result.score)}
        </Badge>
      ) : null}
      {leading}
      {engines.length > 0 ? (
        <Badge className="min-w-0 max-w-full" size="xs">
          <Server className="size-3 shrink-0" />
          <span className="truncate">{engines[0]}</span>
        </Badge>
      ) : null}
      {expanded
        ? engines.slice(1).map((engine) => (
            <Badge className="shrink-0" key={engine} size="xs">
              <Server className="size-3 shrink-0" />
              {engine}
            </Badge>
          ))
        : null}
      {hidden > 0 ? (
        <CapChip className={cn(actionChip, "shrink-0")} expanded={expanded} hidden={hidden} onToggle={toggle} />
      ) : null}
      {cacheUrl ? (
        compact ? (
          <a
            aria-label={t("cached")}
            className={cn(actionChip, "shrink-0")}
            href={cacheUrl + result.url}
            {...newTabLinkProps(true)}
            title={t("cached")}
          >
            <Archive className="size-3 shrink-0" />
          </a>
        ) : (
          <a className={actionChip} href={cacheUrl + result.url} {...newTabLinkProps(true)}>
            <Archive className="size-3 shrink-0" />
            {t("cached")}
          </a>
        )
      ) : null}
      {trailing}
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
  // the shared 12s grace: a hung thumbnail degrades to the failure tile
  // (Image atom resets cleanly on src change); eager paints immediately (LCP)
  return (
    <div className={cn("relative shrink-0 overflow-hidden rounded-field bg-surface-2", className)}>
      <Image
        alt={alt}
        className="size-full object-cover"
        eager={eager}
        fade={!eager}
        fallback={<ImageOff aria-hidden="true" className="size-4" />}
        fallbackClassName="size-full rounded-none"
        graceMs={12000}
        src={src || undefined}
      />
      {lengthDisplay ? <span className={cn(TILE_BADGE, "bottom-1 right-1")}>{lengthDisplay}</span> : null}
    </div>
  );
}

export function ResultArticle({ children, priority, id }: { children: ReactNode; priority?: string; id?: string }) {
  return (
    <article
      className={cn(RESULT_CARD, priority === "low" && "bg-surface-2")}
      data-priority={priority || undefined}
      id={id}
    >
      {children}
    </article>
  );
}

/** Collapsed height shared by every text-type result card. */
export const TEXT_CARD_HEIGHT = "min-h-[14rem]";

/** The uniform text-result card shell: minimum collapsed height, engines row
 *  pinned to the card foot, extra rows folded into the meta row / engines
 *  row (single-line swipe) — only long snippet text grows the card through
 *  its own "show more". */
export function TextResultCard({
  result,
  priority,
  id,
  footer,
  expansion,
  children,
}: {
  result: ResultItem;
  priority?: string;
  id?: string;
  /** Secondary chips rendered as their own row above the engines row */
  footer?: ReactNode;
  /** Toggled content revealed BELOW the footer button row (media players) */
  expansion?: ReactNode;
  children: ReactNode;
}) {
  const footerItems = [
    ...Children.toArray(footer),
    ...(result.metadata
      ? [
          <Tag key="metadata" size="xs">
            {result.metadata}
          </Tag>,
        ]
      : []),
  ];
  return (
    <article
      className={cn(RESULT_CARD, "flex flex-col p-3", priority === "low" && "bg-surface-2", TEXT_CARD_HEIGHT)}
      data-priority={priority || undefined}
      id={id}
    >
      <div className="min-h-0 flex-1">{children}</div>
      {footerItems.length > 0 ? (
        <div className="mt-1.5 min-w-0 text-xs">
          <FoldedChips>{footerItems}</FoldedChips>
        </div>
      ) : null}
      {expansion ? <div className="mt-1.5 min-w-0">{expansion}</div> : null}
      <EnginesLine result={result} swipe />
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
      <Button
        aria-controls={panelId}
        aria-expanded={open}
        className={cn(CHIP_META_OUTLINE, "mt-1 self-start")}
        onClick={() => {
          setOpen((prev) => !prev);
        }}
        variant="bare"
      >
        <Play aria-hidden="true" className="size-3 shrink-0" />
        {open ? hideLabel : showLabel}
      </Button>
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
      <MediaEmbed className="my-0" lazy={false} src={src} title={t("embedded_content")} />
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

export function MediaPreview({ src, video = false, title }: { src: string; video?: boolean; title?: string }) {
  const t = useZjT();
  const [audioFailed, setAudioFailed] = useState(false);
  if (video) {
    return <EmbedFrame src={src} />;
  }
  if (audioFailed) {
    return (
      <p className="mt-2 text-xs text-danger" role="alert">
        {t("media_source_unavailable")}
      </p>
    );
  }
  return (
    <div className="mt-2 @container max-w-md @4xl:max-w-4xl @5xl:max-w-5xl">
      <AudioPlayer compact onError={() => setAudioFailed(true)} src={src} title={title ?? t("play")} />
    </div>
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
    (16px favicon/url line / mt-1 24px title / snippet line ghosts / foot-pinned
    20px engines pills on mt-1.5 clearance inside the same `TEXT_CARD_HEIGHT`
    `CARD_FLAT` p-3 shell). Text bars use `rounded` (4px) rather than the
    primitive's default 8px so short lines don't read as capsules. The streamed
    server skeleton (skeleton.html) mirrors the outer card track. */
export function ResultSkeleton() {
  return (
    <div aria-busy="true" className={cn(CARD_FLAT, "flex min-w-0 flex-col p-3", TEXT_CARD_HEIGHT)}>
      <Skeleton className="h-4 w-40 max-w-full rounded" />
      <Skeleton className="mt-1 h-6 w-3/4 rounded" />
      <Skeleton className="mt-1.5 h-5.5 w-full rounded" />
      <Skeleton className="mt-1 h-5.5 w-5/6 rounded" />
      {/* engines row pinned at the card foot with EnginesLine's mt-1.5 minimum gap */}
      <div className="mt-auto pt-1.5">
        <Skeleton className="h-5 w-28 rounded-full" />
      </div>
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
    <span className="ms-auto shrink-0 self-center">
      <Button
        aria-label={alt}
        className="group relative block cursor-zoom-in"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setPreview({ index: 0, items: [{ alt, kind: "img", src }] });
        }}
        variant="bare"
      >
        <Thumb
          alt={alt}
          className={cn(className, "transition-colors group-hover:border-ink-3")}
          eager={eager}
          lengthDisplay={lengthDisplay}
          src={src}
        />
      </Button>
      {preview ? (
        <LightboxViewer initialIndex={preview.index} items={preview.items} onClose={() => setPreview(null)} />
      ) : null}
    </span>
  );
}
