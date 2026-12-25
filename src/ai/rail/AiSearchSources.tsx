// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import {
  Archive,
  ArrowDown,
  ArrowUp,
  Award,
  BookMarked,
  BookOpen,
  Bot as BotGlyph,
  Download,
  ExternalLink,
  FileText,
  Fingerprint,
  Magnet,
  MapPin,
  Play,
  Server,
  Sparkles,
} from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { Badge } from "../../atoms/Badge/Badge.tsx";
import { Button } from "../../atoms/Button/Button.tsx";
import { Favicon } from "../../atoms/Favicon/Favicon.tsx";
import { Skeleton } from "../../atoms/Skeleton/Skeleton.tsx";
import { CapChip } from "../../elements/CapList/CapChip.tsx";
import { CapList } from "../../elements/CapList/CapList.tsx";
import { Citation } from "../../elements/Citation/Citation.tsx";
import { CopyButton } from "../../elements/CopyButton/CopyButton.tsx";
import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { useCapExpand } from "../../hooks/useCapExpand.ts";
import { asAiTranslate, useZjT } from "../../i18n/context.tsx";
import { formatDate, formatLength, formatScore } from "../../lib/format.ts";
import { escapeHtml } from "../../markdown/escapeHtml.ts";
import { RunHeader } from "../../matter/run/RunHeader.tsx";
import { AudioPlayer } from "../../media/AudioPlayer.tsx";
import { MediaEmbed } from "../../media/MediaEmbed.tsx";
import type { AnswerSurfaceData } from "../../results/answers/AnswerSurface.tsx";
import { DirectAnswerCard } from "../../results/answers/DirectAnswerCard.tsx";
import { Thumb, ThumbZoomButton } from "../../results/cardParts.tsx";
import { TileCloseAction } from "../../results/tileParts.tsx";
import { cn } from "../../styles/cn.ts";
import {
  CHIP_HOVER,
  CHIP_OUTLINE_SM,
  CHIP_OUTLINE_SM_ACTIVE,
  CHIP_OUTLINE_SM_IDLE,
  CHIP_TOUCH,
  META_ROW_SWIPE,
  TILE_ACTION_DARK,
} from "../../styles/fragments.ts";
import { categoryLabel } from "../categories.ts";
import type { AiSearchSource } from "../types.ts";
import { prettyPartsOf } from "../url.ts";

/**
 * The AI Search sources section (Vane's MessageSources): a compact set of
 * source cards — identity row (favicon + domain + global [n]), title link,
 * clamp-and-reveal snippet, attribution chips.  The list reads NUMBER
 * order ([1] -> [N]) and caps at four cards (cap-and-expand) so the
 * rail leads with the run's first-found material; a citation click
 * EXPANDS the cap (the parent owns the state) and scrolls the card
 * into view.
 */

/** The uniform favicon frame: every card anchors its left edge with the
    same size/shape chip -- an image when the resolver has one, the Globe
    glyph when it does not OR the image fails at runtime, so with-icon and
    without-icon cards render identically. */
function SourceFavicon({ source }: { source: AiSearchSource }) {
  const laneIcon =
    source.kind === "answer" ? (
      <Sparkles aria-hidden="true" className="size-3 text-accent" />
    ) : source.browser ? (
      <BotGlyph aria-hidden="true" className="size-3 text-accent" />
    ) : undefined;
  return (
    <span
      className={cn(
        "flex size-4 shrink-0 items-center justify-center overflow-hidden rounded-sm ring-1 ring-line",
        laneIcon ? "bg-accent-soft" : "bg-surface",
      )}
    >
      <Favicon
        address={source.netloc}
        className="size-3.5 object-contain"
        fallbackClassName="size-full"
        fallbackIcon={laneIcon}
        iconSize={12}
        src={laneIcon ? undefined : source.favicon}
      />
    </span>
  );
}

/** The media cell's shape per content type: ONE height (72px) for every
    card, the content's own width — a movie poster keeps its 2:3, album
    art / app icon / product shot stay square, everything else is the
    16:9 crop.  A poster squeezed into 16:9 would lose the artwork's top
    and bottom. */
const MEDIA_CELL: Record<string, string> = {
  movies: "h-[4.5rem] w-12",
  music: "size-[4.5rem]",
  apps: "size-[4.5rem]",
  products: "size-[4.5rem]",
};

const MEDIA_CELL_DEFAULT = "aspect-video w-32";

function SourceCard({
  cited,
  source,
  answer,
}: {
  cited: boolean;
  source: AiSearchSource;
  /** the lane entry's resolved structured payload (the call's
      direct_answers[slot]) -- the card draws the ORIGINAL answer card
      (same component, same style, every value: a weather card keeps its
      forecast days, a quote its chart), never a reduced variant */
  answer?: AnswerSurfaceData;
}) {
  const t = asAiTranslate(useZjT());
  // the video card's in-place player (the classic card's behaviour): the
  // play button sits ON the poster, the iframe replaces it, the close
  // action restores the poster -- never a second block below the text
  const [previewOpen, setPreviewOpen] = useState(false);
  // the traditional presentations' type adaptation: videos carry their
  // runtime, torrents their filesize -- one badge string either way
  const isMedia = source.category === "videos" || source.category === "files";
  const { expanded, toggle, hidden } = useCapExpand(source.engines?.length ?? 0, 1);
  // DIRECT ANSWER lane: the structured panel itself IS the card (no page url,
  // no duplicate raw-sentence title above the widget) inside the shared
  // DirectAnswerCard frame — the same card the search_web fold draws.
  if (source.kind === "answer") {
    const panel: AnswerSurfaceData = answer ?? { text: source.content || source.title };
    // The wrapper owns `rounded-card` because the host's `[data-ai-cited]`
    // dashed outline is drawn on THIS box — without a radius the outline
    // would be square around the rounded DirectAnswerCard.
    return (
      <div className="group relative rounded-card" data-ai-cited={cited || undefined} data-ai-n={source.n}>
        <DirectAnswerCard
          answer={{ ...panel, engine: panel.engine ?? source.engines?.[0] }}
          compact
          trailing={<span className="font-mono text-xs tabular-nums text-ink-3">#{source.n}</span>}
        />
      </div>
    );
  }
  const address = prettyPartsOf(source.url);
  // a video WITH an embed plays in place; the rest keep their thumbnail
  const playable = source.category === "videos" && Boolean(source.iframe_src);
  // the map card's own preview: a real OSM embed around the point
  const lat = source.latitude;
  const lon = source.longitude;
  const hasMapPoint = typeof lat === "number" && typeof lon === "number";
  const mapLabel = hasMapPoint ? `${lat.toFixed(4)}, ${lon.toFixed(4)}` : "";
  const osmHref = hasMapPoint ? `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}` : "";
  const osmEmbed =
    typeof lat === "number" && typeof lon === "number"
      ? (() => {
          const d = 0.008;
          return `https://www.openstreetmap.org/export/embed.html?bbox=${(lon - d).toFixed(4)}%2C${(lat - d).toFixed(4)}%2C${(lon + d).toFixed(4)}%2C${(lat + d).toFixed(4)}&layer=mapnik&marker=${lat}%2C${lon}`;
        })()
      : "";
  // the PAPER card's meta line (date · authors · venue) -- the same pieces
  // the science intent's card renders
  const paperMeta: string[] = [];
  if (source.category === "science") {
    if (source.published_date) {
      paperMeta.push(formatDate(source.published_date));
    }
    if (source.authors?.length) {
      const authors = source.authors.slice(0, 3).join(", ");
      paperMeta.push(source.authors.length > 3 ? `${authors} ${t("et_al")}` : authors);
    } else if (source.author) {
      paperMeta.push(source.author);
    }
    const venue = [
      source.journal,
      source.volume ? `vol. ${source.volume}` : "",
      source.pages ? `pp. ${source.pages}` : "",
    ]
      .filter(Boolean)
      .join(", ");
    if (venue) {
      paperMeta.push(venue);
    }
  }
  // the type's own chips: the paper's PDF/HTML/DOI, a package's version and
  // license, a product's price, a torrent's health and links, a map's point
  const typeChips: ReactNode[] = [];
  if (source.pdf_url) {
    typeChips.push(
      <a
        className={cn(CHIP_TOUCH, CHIP_HOVER, "shrink-0")}
        href={source.pdf_url}
        key="pdf"
        rel="noreferrer"
        target="_blank"
      >
        <FileText aria-hidden="true" className="size-3 shrink-0" />
        PDF
      </a>,
    );
  }
  if (source.html_url) {
    typeChips.push(
      <a
        className={cn(CHIP_TOUCH, CHIP_HOVER, "shrink-0")}
        href={source.html_url}
        key="html"
        rel="noreferrer"
        target="_blank"
      >
        <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
        HTML
      </a>,
    );
  }
  if (source.doi) {
    typeChips.push(
      <a
        className={cn(CHIP_TOUCH, CHIP_HOVER, "shrink-0")}
        href={source.doi.startsWith("http") ? source.doi : `https://doi.org/${source.doi}`}
        key="doi"
        rel="noreferrer"
        target="_blank"
        title={`DOI ${source.doi}`}
      >
        <Fingerprint aria-hidden="true" className="size-3 shrink-0" />
        {source.doi}
      </a>,
    );
  }
  if (source.version) {
    typeChips.push(
      <Badge key="version" mono size="xs" tone="neutral">
        {source.version}
      </Badge>,
    );
  }
  if (source.license_name) {
    typeChips.push(
      <Badge key="license" size="xs" tone="neutral">
        {source.license_name}
      </Badge>,
    );
  }
  if (source.price) {
    typeChips.push(
      <Badge key="price" mono size="xs" tone="neutral">
        {source.price}
      </Badge>,
    );
  }
  if (source.shipping) {
    typeChips.push(
      <Badge key="shipping" size="xs" tone="neutral">
        {source.shipping}
      </Badge>,
    );
  }
  if (typeof source.seed === "number") {
    typeChips.push(
      <Badge key="seed" size="xs" tone="ok">
        <ArrowUp aria-hidden="true" className="size-3 shrink-0" />
        {source.seed}
        {t("seeder")}
      </Badge>,
    );
  }
  if (typeof source.leech === "number") {
    typeChips.push(
      <Badge key="leech" size="xs" tone="danger">
        <ArrowDown aria-hidden="true" className="size-3 shrink-0" />
        {source.leech}
        {t("leecher")}
      </Badge>,
    );
  }
  if (source.magnetlink) {
    typeChips.push(
      <a className={cn(CHIP_TOUCH, CHIP_HOVER, "shrink-0")} href={source.magnetlink} key="magnet" rel="noreferrer">
        <Magnet aria-hidden="true" className="size-3 shrink-0" />
        {t("magnet_link")}
      </a>,
    );
  }
  if (source.torrentfile) {
    typeChips.push(
      <a
        className={cn(CHIP_TOUCH, CHIP_HOVER, "shrink-0")}
        href={source.torrentfile}
        key="torrent"
        rel="noreferrer"
        target="_blank"
      >
        <Download aria-hidden="true" className="size-3 shrink-0" />
        {t("torrent_file")}
      </a>,
    );
  }
  if (osmHref && mapLabel) {
    typeChips.push(
      <a className={cn(CHIP_TOUCH, CHIP_HOVER, "shrink-0")} href={osmHref} key="map" rel="noreferrer" target="_blank">
        <MapPin aria-hidden="true" className="size-3 shrink-0" />
        {mapLabel}
      </a>,
    );
  }
  const title = source.url ? (
    <h3 className="line-clamp-2 font-sans text-sm font-medium leading-5">
      <a
        className="text-ink decoration-accent/50 underline-offset-2 transition-colors dur-fast hover:text-accent hover:underline"
        dir="auto"
        href={source.url}
        rel="noreferrer"
        target="_blank"
      >
        {source.title}
      </a>
    </h3>
  ) : (
    <h3 className="line-clamp-2 font-sans text-sm font-medium leading-5 text-ink" dir="auto">
      {source.title}
    </h3>
  );
  return (
    // THE RESULT CARD'S ANATOMY, in the rail: hairline surface row, favicon
    // identity, sans title, snippet, attribution. The enclosing section is
    // an @container so the media cell only claims width when the rail is
    // wide enough (container queries, not viewport breakpoints).
    <div
      className="group relative rounded-field border border-line/80 bg-surface p-2.5 transition-colors dur-base hover:border-accent-strong/40"
      data-ai-cited={cited || undefined}
      data-ai-n={source.n}
    >
      <div className="flex min-w-0 items-center gap-1.5 text-xs text-ink-3">
        <SourceFavicon source={source} />
        <a
          className="flex min-w-0 items-center gap-1"
          href={source.url || undefined}
          rel="noreferrer"
          target={source.url ? "_blank" : undefined}
          title={source.url || undefined}
        >
          <span className="truncate" dir="ltr">
            {address[0]}
          </span>
          {source.url ? <ExternalLink aria-hidden="true" className="size-3 shrink-0 text-ink-3" /> : null}
        </a>
        <span className="ms-auto flex shrink-0 items-center gap-1.5">
          {source.crawled ? (
            <span
              aria-label={t("ai_source_crawled")}
              className="inline-flex size-4 items-center justify-center rounded-full bg-accent-soft text-accent"
              role="img"
              title={t("ai_source_crawled")}
            >
              <BookOpen aria-hidden="true" className="size-2.5" />
            </span>
          ) : source.history ? (
            <span
              aria-label={t("ai_source_history")}
              className="inline-flex size-4 items-center justify-center rounded-full bg-surface text-ink-3 ring-1 ring-line"
              role="img"
              title={t("ai_source_history")}
            >
              <BookMarked aria-hidden="true" className="size-2.5" />
            </span>
          ) : source.pastRefs ? (
            <span
              className="inline-flex items-center gap-0.5 font-mono tabular-nums"
              title={t("knowledge_source_refs", { n: String(source.pastRefs) })}
            >
              <Archive aria-hidden="true" className="size-3" />
              {source.pastRefs}×
            </span>
          ) : null}
          {source.category ? (
            <Badge className="shrink-0" mono size="xs" tone="neutral">
              {categoryLabel(source.category, t)}
            </Badge>
          ) : null}
          <Citation className="shrink-0" n={source.n} />
        </span>
      </div>
      <div className="mt-2 flex gap-3">
        <div className="min-w-0 flex-1">
          {title}
          {paperMeta.length > 0 ? (
            <p className="mt-1 line-clamp-2 text-xs text-ink-3" dir="auto">
              {paperMeta.join(" · ")}
            </p>
          ) : null}
          <Snippet
            className="mt-1"
            contentHtml={escapeHtml(source.content || t("no_description"))}
            previewPx={40}
            reserveSpace={false}
            textClass="text-xs leading-5 text-ink-2"
          />
          {source.category === "code" && source.code_html ? (
            <div
              className="code-card mt-2 overflow-hidden rounded-field border border-line bg-code-bg text-ink-2"
              dir="ltr"
            >
              <div className="code-card-head flex items-center justify-between gap-2 border-b border-line px-3 py-1.5">
                <span className="truncate font-mono text-xs text-ink-3">
                  {source.filename || source.repository || categoryLabel("code", t)}
                </span>
                <CopyButton
                  feedback="toast"
                  size="xs"
                  value={() => {
                    // Plain text for copy extracted from the engine's highlight markup
                    const doc = new DOMParser().parseFromString(source.code_html ?? "", "text/html");
                    return (doc.body.textContent ?? source.content ?? "").trimEnd();
                  }}
                />
              </div>
              {/* Trust boundary: code_html is the search engine's server-sanitized
                  syntax-highlight markup (same payload the classic results code
                  card renders verbatim); render once in .code-card shell, never
                  re-run through Shiki per render. */}
              <pre
                className="max-h-40 overflow-auto p-3 font-mono text-xs leading-relaxed"
                dangerouslySetInnerHTML={{ __html: source.code_html }}
              />
            </div>
          ) : null}
          {source.audio_src ? (
            <AudioPlayer
              className="mt-2 max-w-md shadow-none"
              compact
              src={source.audio_src}
              title={source.title || address[0] || t("ai_search_sources")}
            />
          ) : null}
          {typeof source.score === "number" || (source.engines?.length ?? 0) > 0 || typeChips.length > 0 ? (
            // the result card's attribution row: score + engines, the type's
            // own links beside them
            // ONE line that swipes when it overflows (the family's meta
            // row): the chips never wrap into extra rows, so a card's height
            // stays the base anatomy's
            <div className={cn(META_ROW_SWIPE, "mt-2 min-h-6 gap-x-2 text-xs text-ink-3")}>
              {typeof source.score === "number" ? (
                <span className={cn(CHIP_TOUCH, "shrink-0 tabular-nums")} title={t("score")}>
                  <Award aria-hidden="true" className="size-3 shrink-0" />
                  {formatScore(source.score)}
                </span>
              ) : null}
              {typeChips}
              {source.engines && source.engines.length > 0 ? (
                <>
                  <span className={cn(CHIP_TOUCH, "shrink-0")} title={source.engines.join(", ")}>
                    <Server aria-hidden="true" className="size-3 shrink-0" />
                    {source.engines[0]}
                  </span>
                  {expanded
                    ? source.engines.slice(1).map((engine) => (
                        <span className={cn(CHIP_TOUCH, "shrink-0")} key={engine}>
                          <Server aria-hidden="true" className="size-3 shrink-0" />
                          {engine}
                        </span>
                      ))
                    : null}
                  {hidden > 0 ? (
                    <CapChip
                      className={cn(CHIP_TOUCH, CHIP_HOVER, "shrink-0")}
                      expanded={expanded}
                      hidden={hidden}
                      onToggle={toggle}
                    />
                  ) : null}
                </>
              ) : null}
            </div>
          ) : null}
        </div>
        <div className="hidden shrink-0 self-center @sm:block">
          {source.category === "files" ? (
            // the FILE card's own tile, sized like every other media cell
            <span
              className="grid aspect-video w-32 place-items-center rounded-field bg-accent-soft text-accent"
              title={source.mimetype || source.meta || undefined}
            >
              <FileText aria-hidden="true" className="size-6" />
            </span>
          ) : hasMapPoint ? (
            // THE MAP CELL: a real OSM preview at the same 128x72 size --
            // the iframe is inert, the link opens the point
            <a
              className="relative block aspect-video w-32 overflow-hidden rounded-field border border-line bg-surface-2"
              href={osmHref}
              rel="noreferrer"
              target="_blank"
              title={mapLabel}
            >
              <iframe className="pointer-events-none size-full" loading="lazy" src={osmEmbed} title={mapLabel} />
            </a>
          ) : playable ? (
            // THE VIDEO CARD'S POSTER: the play disc sits on the
            // thumbnail, the iframe replaces it in place (the close action
            // restores the poster) -- the classic card's own behaviour
            <div className="relative aspect-video w-32 overflow-hidden rounded-field bg-surface-2">
              <Thumb
                alt={source.title}
                className="size-full"
                lengthDisplay={formatLength(source.length_display, source.length_seconds) || source.meta}
                src={source.img ?? ""}
              />
              {previewOpen ? (
                <>
                  <MediaEmbed
                    className="absolute inset-0 my-0 aspect-auto size-full animate-fade-in rounded-none border-0"
                    iframeClassName="rounded-none"
                    lazy={false}
                    src={source.iframe_src ?? ""}
                    title={source.title}
                  />
                  <TileCloseAction
                    label={t("hide_video")}
                    onClick={() => {
                      setPreviewOpen(false);
                    }}
                  />
                </>
              ) : (
                <Button
                  aria-label={t("play")}
                  className="group absolute inset-0 z-10 grid size-full place-items-center rounded-field text-white transition-colors dur-fast hover:bg-scrim/30"
                  onClick={() => {
                    setPreviewOpen(true);
                  }}
                  title={t("play")}
                  variant="bare"
                >
                  <span
                    className={cn(
                      TILE_ACTION_DARK,
                      "size-8 shadow-pop transition-colors dur-fast group-hover:bg-accent-strong group-hover:text-accent-contrast",
                    )}
                  >
                    <Play aria-hidden="true" className="size-4 translate-x-px" />
                  </span>
                </Button>
              )}
            </div>
          ) : source.img ? (
            // EVERY thumbnail is the same gesture (click opens the image
            // in the lightbox) and the same HEIGHT; the cell's width
            // follows the type's own shape (MEDIA_CELL)
            <ThumbZoomButton
              alt={source.title}
              className={MEDIA_CELL[source.category ?? ""] ?? MEDIA_CELL_DEFAULT}
              lengthDisplay={
                source.category === "images" ? source.resolution || source.meta : isMedia ? source.meta : undefined
              }
              src={source.img}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}

const RAIL_CAP = 4;
/** The rail list's default footprint: sources [1] - [4]. */

type SourceFilter = "cited" | "crawled" | "all";

export function AiSearchSources({
  cited,
  sources,
  expanded,
  locateN = null,
  answers,
  onFilter,
  onToggleExpanded,
}: {
  sources: AiSearchSource[];
  /** the [n] numbers the ANSWER cites -- those cards wear the dashed
      frame (the AI Overview's own cited-source marking) */
  cited: Set<number>;
  /** the answer lanes' structured payloads keyed by source [n] (the
      host joins each lane entry back to its call's direct_answers[slot]);
      absent = the text-line fallback (old records) */
  answers?: ReadonlyMap<number, AnswerSurfaceData>;
  /** CONTROLLED cap state (the parent expands it on a citation click and
      may clear it when the user folds the list again) */
  expanded: boolean;
  /** the pending citation-locate target: a card the active filter would
      HIDE forces the full list -- the filter must never eat a citation
      (the cap's rule), so the scroll always finds its card */
  locateN?: number | null;
  /** a filter chip was picked: the reader's own choice drops the forced
      list (the host clears the locate target) */
  onFilter?: () => void;
  onToggleExpanded: (next: boolean) => void;
}) {
  const t = asAiTranslate(useZjT());
  const [filter, setFilter] = useState<SourceFilter>("cited");
  if (sources.length === 0) {
    return null;
  }
  const citedCount = sources.reduce((sum, s) => sum + (cited.has(s.n) ? 1 : 0), 0);
  const crawledCount = sources.reduce((sum, s) => sum + (s.crawled ? 1 : 0), 0);
  // the selected filter yielding ZERO sources falls back to the full list
  // (a direct answer cites nothing -- an empty default would read as a bug)
  const filtered = sources.filter((s) =>
    filter === "cited" ? cited.has(s.n) : filter === "crawled" ? s.crawled : true,
  );
  const hidesTarget = locateN !== null && !filtered.some((s) => s.n === locateN);
  const effective: SourceFilter = filter !== "all" && (filtered.length === 0 || hidesTarget) ? "all" : filter;
  const list = effective === "all" ? sources : filtered;
  // numbering order: the evidence list reads [1] -> [N] (the [n] chips in
  // the answer index into this exact order); the older tail folds in a
  // the cap-and-expand is CapList's (the run section owns the open
  // state -- a citation click forces the list)
  const chips: Array<{ id: SourceFilter; label: string; count: number }> = [
    { id: "cited", label: t("ai_sources_filter_cited"), count: citedCount },
    { id: "crawled", label: t("ai_sources_filter_crawled"), count: crawledCount },
    { id: "all", label: t("ai_sources_filter_all"), count: sources.length },
  ];
  return (
    // the rail is viewport-capped and scrolls INSIDE (the aside owns the
    // scroll); this section pins its heading and lists the cards
    <section aria-label={t("ai_search_sources")} className="@container mb-5">
      <RunHeader count={list.length} icon={BookOpen} title={t("ai_search_sources")} />
      <div className="mt-2 flex items-center gap-1.5 px-1">
        {chips.map((chip) => (
          <Button
            aria-pressed={effective === chip.id}
            className={cn(CHIP_OUTLINE_SM, effective === chip.id ? CHIP_OUTLINE_SM_ACTIVE : CHIP_OUTLINE_SM_IDLE)}
            key={chip.id}
            onClick={() => {
              onFilter?.();
              setFilter(chip.id);
            }}
            variant="bare"
          >
            {chip.label} <span className="font-mono tabular-nums">{chip.count}</span>
          </Button>
        ))}
      </div>
      <CapList
        cap={RAIL_CAP}
        expanded={expanded}
        headClassName="mt-2.5 flex flex-col gap-3 px-1"
        items={list}
        onToggle={onToggleExpanded}
        renderItem={(source: AiSearchSource) => (
          <SourceCard answer={answers?.get(source.n)} cited={cited.has(source.n)} key={source.n} source={source} />
        )}
        tailClassName="mt-3 flex flex-col gap-3 px-1"
      />
    </section>
  );
}

/** Streaming placeholder: pulsing source cards shown while the agent's
    searches are still running (or before the first sources arrive) so the
    section occupies its final footprint -- four cells, the same cap the
    real section leads with. */
export function AiSearchSourcesSkeleton() {
  const t = asAiTranslate(useZjT());
  return (
    <section aria-busy="true" aria-label={t("ai_search_sources")}>
      <RunHeader icon={BookOpen} title={t("ai_search_sources")} />
      <div className="mt-3 flex flex-col gap-2">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton className="h-24 w-full rounded-card" key={i} />
        ))}
      </div>
    </section>
  );
}
