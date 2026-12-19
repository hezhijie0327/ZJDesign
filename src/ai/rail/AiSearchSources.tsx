// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { escapeHtml } from "@hezhijie0327/zjdesign/print";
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
import { FaviconMark } from "../../atoms/Favicon/index.ts";
import { CapChip, CapList, RunHeader, Snippet } from "../../components/index.ts";
import { useCapExpand, useImgFallback } from "../../hooks/index.ts";
import { asAiTranslate, useZjT } from "../../i18n/index.ts";
import { formatDate, formatLength, formatScore } from "../../lib/format.ts";
import { AnswerSurface, type AnswerSurfaceData } from "../../results/answers/AnswerSurface.tsx";
import { Thumb, ThumbZoomButton } from "../../results/cardParts.tsx";
import { TileCloseAction } from "../../results/tileParts.tsx";
import { CHIP_HOVER, CHIP_TOUCH, META_ROW_SWIPE, TILE_ACTION_DARK } from "../../styles/index.ts";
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
  const [failed, markFailed, ref] = useImgFallback(source.favicon, { graceMs: 8000 });
  // the browser MINT wears the agent mark (the session tab's glyph): this
  // [n] was DRIVEN -- open / read / a click navigation / a popup -- never
  // searched, so the favicon slot would be a lie either way (the session
  // never resolves favicons for driven pages)
  const Bot = source.browser;
  // the AUTHORITATIVE lanes have no site to resolve: the instant answer
  // and the entity infobox wear their own glyph on the accent disc
  const Lane = source.kind === "answer" ? Sparkles : null;
  return (
    <span
      className={`flex size-4 shrink-0 items-center justify-center overflow-hidden rounded-sm ring-1 ring-line ${Lane ? "bg-accent-soft" : "bg-surface"}`}
    >
      {Lane ? (
        <Lane aria-hidden="true" className="size-3 text-accent" />
      ) : Bot ? (
        <BotGlyph aria-hidden="true" className="size-3 text-accent" />
      ) : source.favicon && !failed ? (
        <img
          alt=""
          aria-hidden="true"
          className="size-3.5 object-contain"
          onError={markFailed}
          ref={ref}
          src={source.favicon}
        />
      ) : (
        <FaviconMark address={source.netloc} className="size-3 text-ink-3" />
      )}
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
  // the URL-LESS lane names itself where a result names its site
  const lane = source.kind === "answer" ? t("ai_source_direct_answer") : "";
  const address = lane ? [lane] : prettyPartsOf(source.url);
  // a video WITH an embed plays in place; the rest keep their thumbnail
  const playable = source.kind !== "answer" && source.category === "videos" && Boolean(source.iframe_src);
  // the map card's own preview: a real OSM embed around the point
  const hasMapPoint =
    source.kind !== "answer" && typeof source.latitude === "number" && typeof source.longitude === "number";
  const mapLabel =
    typeof source.latitude === "number" && typeof source.longitude === "number"
      ? `${source.latitude.toFixed(4)}, ${source.longitude.toFixed(4)}`
      : "";
  const osmHref = hasMapPoint
    ? `https://www.openstreetmap.org/?mlat=${source.latitude}&mlon=${source.longitude}#map=15/${source.latitude}/${source.longitude}`
    : "";
  const osmEmbed = hasMapPoint
    ? (() => {
        const lat = Number(source.latitude);
        const lon = Number(source.longitude);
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
        className={`${CHIP_TOUCH} shrink-0 ${CHIP_HOVER}`}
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
        className={`${CHIP_TOUCH} shrink-0 ${CHIP_HOVER}`}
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
        className={`${CHIP_TOUCH} shrink-0 ${CHIP_HOVER}`}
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
      <span className={CHIP_TOUCH} key="version">
        {source.version}
      </span>,
    );
  }
  if (source.license_name) {
    typeChips.push(
      <span className={CHIP_TOUCH} key="license">
        {source.license_name}
      </span>,
    );
  }
  if (source.price) {
    typeChips.push(
      <span className={CHIP_TOUCH} key="price">
        {source.price}
      </span>,
    );
  }
  if (source.shipping) {
    typeChips.push(
      <span className={CHIP_TOUCH} key="shipping">
        {source.shipping}
      </span>,
    );
  }
  if (typeof source.seed === "number") {
    typeChips.push(
      <span className={CHIP_TOUCH} key="seed">
        <ArrowUp aria-hidden="true" className="size-3 shrink-0 text-ok" />
        <span className="font-semibold text-ok">{source.seed}</span>
        {t("seeder")}
      </span>,
    );
  }
  if (typeof source.leech === "number") {
    typeChips.push(
      <span className={CHIP_TOUCH} key="leech">
        <ArrowDown aria-hidden="true" className="size-3 shrink-0 text-danger" />
        <span className="font-semibold text-danger">{source.leech}</span>
        {t("leecher")}
      </span>,
    );
  }
  if (source.magnetlink) {
    typeChips.push(
      <a className={`${CHIP_TOUCH} shrink-0 ${CHIP_HOVER}`} href={source.magnetlink} key="magnet" rel="noreferrer">
        <Magnet aria-hidden="true" className="size-3 shrink-0" />
        {t("magnet_link")}
      </a>,
    );
  }
  if (source.torrentfile) {
    typeChips.push(
      <a
        className={`${CHIP_TOUCH} shrink-0 ${CHIP_HOVER}`}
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
  if (typeof source.latitude === "number" && typeof source.longitude === "number") {
    typeChips.push(
      <a
        className={`${CHIP_TOUCH} shrink-0 ${CHIP_HOVER}`}
        href={`https://www.openstreetmap.org/?mlat=${source.latitude}&mlon=${source.longitude}#map=15/${source.latitude}/${source.longitude}`}
        key="map"
        rel="noreferrer"
        target="_blank"
      >
        <MapPin aria-hidden="true" className="size-3 shrink-0" />
        {source.latitude.toFixed(4)}, {source.longitude.toFixed(4)}
      </a>,
    );
  }
  const title =
    source.kind === "answer" ? (
      <h3 className="line-clamp-2 min-h-12 text-base font-medium leading-6 text-ink" dir="auto" title={source.title}>
        {source.title}
      </h3>
    ) : source.url ? (
      <h3 className="line-clamp-2 min-h-12 text-base font-medium leading-6">
        <a
          className="text-ink decoration-accent/50 underline-offset-2 hover:text-accent hover:underline"
          dir="auto"
          href={source.url}
          rel="noreferrer"
          target="_blank"
        >
          {source.title}
        </a>
      </h3>
    ) : (
      <h3 className="line-clamp-2 min-h-12 text-base font-medium leading-6 text-ink" dir="auto">
        {source.title}
      </h3>
    );
  return (
    // THE RESULT CARD'S ANATOMY, in the rail: the ADDRESS row spans the
    // whole card (the [n] and the type chip sit on the card's own edge),
    // the body below is the text column + the type's media -- the same
    // pieces the results column renders.
    <div
      className="group relative rounded-xl border border-line/80 bg-surface-2/20 p-3 transition-colors hover:border-line hover:bg-surface-2/40"
      data-ai-cited={cited || undefined}
      data-ai-n={source.n}
    >
      <div className="flex min-w-0 items-center gap-1.5 text-xs text-ink-3 group-hover:text-ink-2">
        <SourceFavicon source={source} />
        <a
          className="min-w-0 truncate"
          dir={lane ? "auto" : "ltr"}
          href={source.url || undefined}
          rel="noreferrer"
          target={source.url ? "_blank" : undefined}
          title={source.url || undefined}
        >
          {address.join(" › ")}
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
              className="inline-flex items-center gap-0.5"
              title={t("knowledge_source_refs", { n: String(source.pastRefs) })}
            >
              <Archive aria-hidden="true" className="size-3" />
              {source.pastRefs}×
            </span>
          ) : null}
          {source.category ? (
            <span className="shrink-0 rounded-md bg-surface-2 px-1.5 text-xs leading-4 text-ink-3">
              {categoryLabel(source.category, t)}
            </span>
          ) : null}
          <span className="shrink-0 tabular-nums text-ink-3">#{source.n}</span>
        </span>
      </div>
      <div className="mt-1 flex gap-3">
        <div className="min-w-0 flex-1">
          {title}
          {paperMeta.length > 0 ? (
            <p className="mt-1 line-clamp-2 text-xs text-ink-3" dir="auto">
              {paperMeta.join(" · ")}
            </p>
          ) : null}
          {source.kind === "answer" ? (
            answer ? (
              // the structured panel itself: every value the search row shows
              // (the stock quote's stats, the clock's zone data, ...) -- the
              // lane has no outbound page, the panel IS the source
              <div className="mt-2">
                <AnswerSurface answer={answer} />
              </div>
            ) : null
          ) : (
            <Snippet
              className="mt-1.5"
              contentHtml={escapeHtml(source.content || t("no_description"))}
              textClass="text-sm leading-relaxed text-ink-2"
            />
          )}
          {source.category === "code" && source.code_html ? (
            // the code card's own channel: the engine's highlighted markup
            <pre
              className="mt-2 max-h-40 overflow-auto rounded-xl border border-line bg-surface-2 p-2 font-mono text-xs leading-relaxed text-ink-2"
              dangerouslySetInnerHTML={{ __html: source.code_html }}
              dir="ltr"
            />
          ) : null}
          {source.audio_src ? (
            // biome-ignore lint/a11y/useMediaCaption: an external stream -- its captions are not ours to supply (the results cards' audio carries the same exemption)
            <audio className="mt-2 w-full max-w-md" controls preload="none" src={source.audio_src} />
          ) : null}
          {typeof source.score === "number" || (source.engines?.length ?? 0) > 0 || typeChips.length > 0 ? (
            // the result card's attribution row: score + engines, the type's
            // own links beside them
            // ONE line that swipes when it overflows (the family's meta
            // row): the chips never wrap into extra rows, so a card's height
            // stays the base anatomy's
            <div className={`mt-2 ${META_ROW_SWIPE} min-h-6 gap-x-2 text-xs text-ink-3`}>
              {typeof source.score === "number" ? (
                <span className={`${CHIP_TOUCH} shrink-0 tabular-nums`} title={t("score")}>
                  <Award aria-hidden="true" className="size-3 shrink-0" />
                  {formatScore(source.score)}
                </span>
              ) : null}
              {typeChips}
              {source.engines && source.engines.length > 0 ? (
                <>
                  <span className={`${CHIP_TOUCH} shrink-0`} title={source.engines.join(", ")}>
                    <Server aria-hidden="true" className="size-3 shrink-0" />
                    {source.engines[0]}
                  </span>
                  {expanded
                    ? source.engines.slice(1).map((engine) => (
                        <span className={`${CHIP_TOUCH} shrink-0`} key={engine}>
                          <Server aria-hidden="true" className="size-3 shrink-0" />
                          {engine}
                        </span>
                      ))
                    : null}
                  {hidden > 0 ? (
                    <CapChip
                      className={`${CHIP_TOUCH} shrink-0 ${CHIP_HOVER}`}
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
        {source.kind === "answer" ? null : (
          <div className="hidden shrink-0 self-center sm:block">
            {source.category === "files" ? (
              // the FILE card's own tile, sized like every other media cell
              <span
                className="grid aspect-video w-32 place-items-center rounded-xl bg-accent-soft text-accent"
                title={source.mimetype || source.meta || undefined}
              >
                <FileText aria-hidden="true" className="size-6" />
              </span>
            ) : hasMapPoint ? (
              // THE MAP CELL: a real OSM preview at the same 128x72 size --
              // the iframe is inert, the link opens the point
              <a
                className="relative block aspect-video w-32 overflow-hidden rounded-xl border border-line bg-surface-2"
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
              <div className="relative aspect-video w-32 overflow-hidden rounded-xl bg-surface-2">
                <Thumb
                  alt={source.title}
                  className="size-full"
                  lengthDisplay={formatLength(source.length_display, source.length_seconds) || source.meta}
                  src={source.img ?? ""}
                />
                {previewOpen ? (
                  <>
                    <iframe
                      allowFullScreen
                      className="absolute inset-0 size-full animate-fade-in"
                      referrerPolicy="origin"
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
                  <button
                    aria-label={t("play")}
                    className="absolute inset-0 z-10 grid size-full place-items-center rounded-xl text-white transition-colors hover:bg-scrim/30"
                    onClick={() => {
                      setPreviewOpen(true);
                    }}
                    title={t("play")}
                    type="button"
                  >
                    <span className={`${TILE_ACTION_DARK} size-8 shadow-pop`}>
                      <Play className="size-4 translate-x-px" />
                    </span>
                  </button>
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
        )}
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
    <section aria-label={t("ai_search_sources")} className="mb-5">
      <RunHeader count={list.length} icon={BookOpen} title={t("ai_search_sources")} />
      <div className="mt-2 flex items-center gap-1.5 px-1">
        {chips.map((chip) => (
          <button
            aria-pressed={effective === chip.id}
            // the bordered 12px filter tier (the meta-toggle sanction:
            // 12px text on a min-h-6 box) -- CHIP_TOUCH's own bg would fight
            // the border variants, so the box is typed here once
            className={`inline-flex min-h-6 items-center gap-1 rounded-full border px-2 py-0.5 text-xs transition-colors ${
              effective === chip.id
                ? "border-accent-strong bg-accent-soft font-medium text-accent"
                : `border-line text-ink-3 ${CHIP_HOVER}`
            }`}
            key={chip.id}
            onClick={() => {
              onFilter?.();
              setFilter(chip.id);
            }}
            type="button"
          >
            {/* the count INHERITS the chip's color: a forced ink-3 sat on
                the active chip's accent-soft ground at 4.21:1 in dark */}
            {chip.label} <span className="tabular-nums">{chip.count}</span>
          </button>
        ))}
      </div>
      <CapList
        cap={RAIL_CAP}
        expanded={expanded}
        headClassName="mt-2 flex flex-col gap-2 px-1"
        items={list}
        onToggle={onToggleExpanded}
        renderItem={(source: AiSearchSource) => (
          <SourceCard answer={answers?.get(source.n)} cited={cited.has(source.n)} key={source.n} source={source} />
        )}
        tailClassName="mt-2 flex flex-col gap-2 px-1"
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
        {/* one REAL card's resting height (title 2 lines + snippet slot +
            meta row) -- the swap must not grow the rail */}
        {[0, 1, 2, 3].map((i) => (
          <div className="h-[190px] animate-pulse rounded-xl border border-line/80 bg-surface-2/40" key={i} />
        ))}
      </div>
    </section>
  );
}
