// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import {
  Activity,
  Archive,
  ArrowDown,
  ArrowUp,
  Award,
  BookMarked,
  BookOpen,
  Bot as BotGlyph,
  Calendar,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Film,
  Fingerprint,
  Magnet,
  MapPin,
  Music,
  Package,
  Pause,
  Play,
  Scale,
  Server,
  Sparkles,
  Star,
  User,
} from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { Badge } from "../../atoms/Badge/Badge.tsx";
import { Button } from "../../atoms/Button/Button.tsx";
import { Favicon } from "../../atoms/Favicon/Favicon.tsx";
import { Skeleton } from "../../atoms/Skeleton/Skeleton.tsx";
import { Tag } from "../../atoms/Tag/Tag.tsx";
import { CapChip } from "../../elements/CapList/CapChip.tsx";
import { CapList } from "../../elements/CapList/CapList.tsx";
import { Citation } from "../../elements/Citation/Citation.tsx";
import { ClampReveal } from "../../elements/ClampReveal/ClampReveal.tsx";
import { CopyButton } from "../../elements/CopyButton/CopyButton.tsx";
import { Descriptions } from "../../elements/Descriptions/Descriptions.tsx";
import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { Table } from "../../elements/Table/Table.tsx";
import { useCapExpand } from "../../hooks/useCapExpand.ts";
import { asAiTranslate, useZjT } from "../../i18n/context.tsx";
import { escapeHtml } from "../../lib/escapeHtml.ts";
import { formatDate, formatLength, formatScore } from "../../lib/format.ts";
import { prettyPartsOf } from "../../lib/url.ts";
import { RunHeader } from "../../matter/run/RunHeader.tsx";
import { AudioPlayer } from "../../media/AudioPlayer.tsx";
import { MediaEmbed } from "../../media/MediaEmbed.tsx";
import type { AnswerSurfaceData } from "../../results/answers/AnswerSurface.tsx";
import { DirectAnswerCard } from "../../results/answers/DirectAnswerCard.tsx";
import { Thumb, ThumbZoomButton } from "../../results/cardParts.tsx";
import { FoldedChips } from "../../results/FoldedChips.tsx";
import { TileCloseAction } from "../../results/tileParts.tsx";
import { cn } from "../../styles/cn.ts";
import {
  CHIP_META_ACCENT,
  CHIP_META_OUTLINE,
  CHIP_OUTLINE_SM,
  CHIP_OUTLINE_SM_ACTIVE,
  CHIP_OUTLINE_SM_IDLE,
  CODE_CHIP,
  META_ROW_SWIPE,
  TILE_ACTION_DARK,
} from "../../styles/fragments.ts";
import { categoryLabel } from "../categories.ts";
import type { AiSearchSource } from "../types.ts";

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
  images: "aspect-[7/5] w-32",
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
  const [mediaOpen, setMediaOpen] = useState(false);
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
  const bbox = source.boundingbox;
  const bboxLat = bbox && bbox.length === 4 ? (Number(bbox[1]) + Number(bbox[3])) / 2 : undefined;
  const bboxLon = bbox && bbox.length === 4 ? (Number(bbox[0]) + Number(bbox[2])) / 2 : undefined;
  const lat = typeof source.latitude === "number" ? source.latitude : bboxLat;
  const lon = typeof source.longitude === "number" ? source.longitude : bboxLon;
  const hasMapPoint = typeof lat === "number" && typeof lon === "number";
  const mapLabel = hasMapPoint ? `${lat.toFixed(4)}, ${lon.toFixed(4)}` : "";
  const osmHref = hasMapPoint ? `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}` : "";
  const fileExt = /\.([a-z0-9]{1,4})$/i.exec(source.filename || source.title)?.[1]?.toUpperCase() ?? null;
  const addressLine = source.address
    ? [
        source.address.name,
        source.address.road,
        source.address.house_number,
        source.address.postcode,
        source.address.locality,
        source.address.country,
      ]
        .filter(Boolean)
        .join(", ")
    : "";
  const ipaMatch = /IPA\(key\):\s*\/([^/]+)\//.exec(source.content ?? "");
  const bodyContent = ipaMatch ? (source.content ?? "").replaceAll(ipaMatch[0], "").trim() : (source.content ?? "");
  const kvEntries = Object.entries(source.kvmap ?? {}).map(([key, value]) => ({ key, value: String(value) }));
  const hasKv = kvEntries.length > 0;
  const hasKvHeaders = Boolean(source.key_title || source.value_title);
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
      source.number ? `no. ${source.number}` : "",
      source.pages ? `pp. ${source.pages}` : "",
    ]
      .filter(Boolean)
      .join(", ");
    if (venue) {
      paperMeta.push(venue);
    }
    if (source.comments) {
      paperMeta.push(source.comments);
    }
  }
  // Result-card anatomy: meta info rides ONE swipe row with dot separators;
  // action chips + tags + metadata fold into their own FoldedChips row above
  // the attribution row.
  const metaBits: ReactNode[] = [];
  if (paperMeta.length > 0) {
    metaBits.push(
      <span className="inline-flex items-center gap-1" dir="auto" key="paper">
        {paperMeta.join(" · ")}
      </span>,
    );
  } else if (source.published_date) {
    metaBits.push(
      <span className="inline-flex items-center gap-1" key="date">
        <Calendar className="size-3 shrink-0" />
        {formatDate(source.published_date)}
      </span>,
    );
  }
  if (!paperMeta.length && source.author) {
    metaBits.push(
      <span className="inline-flex items-center gap-1" key="author">
        <User className="size-3 shrink-0" />
        {source.author}
      </span>,
    );
  }
  if (source.views) {
    metaBits.push(
      <span className="inline-flex items-center gap-1" key="views">
        <Eye className="size-3 shrink-0" />
        {source.views}
      </span>,
    );
  }
  const length = formatLength(source.length_display, source.length_seconds);
  if (length) {
    metaBits.push(
      <span className="inline-flex items-center gap-1" key="length">
        <Clock className="size-3 shrink-0" />
        {length}
      </span>,
    );
  }
  if (source.maintainer) {
    metaBits.push(
      <span className="inline-flex items-center gap-1" key="maintainer">
        <User className="size-3 shrink-0" />
        <span dir="auto">{source.maintainer}</span>
      </span>,
    );
  }
  if (source.popularity) {
    metaBits.push(
      <span className="inline-flex items-center gap-1" key="popularity">
        <Star className="size-3 shrink-0" />
        {source.popularity}
      </span>,
    );
  }
  if (source.license_name) {
    metaBits.push(
      <span className="inline-flex items-center gap-1" key="license">
        <Scale className="size-3 shrink-0" />
        {source.license_url ? (
          <a className="text-accent hover:underline" href={source.license_url} rel="noreferrer" target="_blank">
            {source.license_name}
          </a>
        ) : (
          source.license_name
        )}
      </span>,
    );
  }
  if (source.version) {
    metaBits.push(<span key="version">v{source.version}</span>);
  }
  if (source.price) {
    metaBits.push(
      <span key="price" className="font-semibold tabular-nums text-ink">
        {source.price}
      </span>,
    );
  }
  if (source.shipping) {
    metaBits.push(<span key="shipping">{source.shipping}</span>);
  }
  if (source.source_country) {
    metaBits.push(<span key="country">{source.source_country}</span>);
  }
  if (typeof source.seed === "number") {
    metaBits.push(
      <span className="inline-flex items-center gap-1" key="seed">
        <ArrowUp aria-hidden="true" className="size-3 shrink-0 text-ok" />
        <span className="font-semibold text-ok">{source.seed}</span>
        {t("seeder")}
      </span>,
    );
  }
  if (typeof source.leech === "number") {
    metaBits.push(
      <span className="inline-flex items-center gap-1" key="leech">
        <ArrowDown aria-hidden="true" className="size-3 shrink-0 text-danger" />
        <span className="font-semibold text-danger">{source.leech}</span>
        {t("leecher")}
      </span>,
    );
  }
  if (source.files) {
    metaBits.push(
      <span className="inline-flex items-center gap-1" key="files">
        <Package aria-hidden="true" className="size-3 shrink-0" />
        {source.files} {t("files")}
      </span>,
    );
  }
  if (source.filename) {
    metaBits.push(
      <span className="inline-flex items-center gap-1" key="filename">
        <FileText className="size-3 shrink-0" />
        {source.filename}
      </span>,
    );
  }
  if (source.size) {
    metaBits.push(<span key="size">{source.size}</span>);
  }
  if (source.filesize) {
    metaBits.push(<span key="filesize">{source.filesize}</span>);
  }
  if (source.time) {
    metaBits.push(<span key="time">{source.time}</span>);
  }
  if (source.mimetype) {
    metaBits.push(<span key="mimetype">{source.mimetype}</span>);
  }
  if (source.resolution) {
    metaBits.push(<span key="resolution">{source.resolution}</span>);
  }
  if (source.img_format) {
    metaBits.push(<span key="format">{source.img_format}</span>);
  }
  if (addressLine) {
    metaBits.push(
      <span className="inline-flex items-center gap-1" key="address">
        <MapPin className="size-3 shrink-0" />
        <span dir="auto">{addressLine}</span>
      </span>,
    );
  }
  for (const item of source.data ?? []) {
    metaBits.push(
      <span key={`${item.label}-${item.value}`}>
        {item.label}: <span className="text-ink-2">{item.value}</span>
      </span>,
    );
  }
  if (source.caption) {
    metaBits.push(<span key="caption">{source.caption}</span>);
  }
  if (source.repository) {
    metaBits.push(
      <span className="inline-flex items-center gap-1" key="repository">
        <ExternalLink className="size-3 shrink-0" />
        <a className="text-accent hover:underline" href={source.repository} rel="noreferrer" target="_blank">
          {source.repository}
        </a>
      </span>,
    );
  }

  const footerChips: ReactNode[] = [];
  if (source.pdf_url) {
    footerChips.push(
      <a className={CHIP_META_ACCENT} href={source.pdf_url} key="pdf" rel="noreferrer" target="_blank">
        <FileText aria-hidden="true" className="size-3 shrink-0" />
        PDF
      </a>,
    );
  }
  if (source.html_url) {
    footerChips.push(
      <a className={CHIP_META_OUTLINE} href={source.html_url} key="html" rel="noreferrer" target="_blank">
        <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
        HTML
      </a>,
    );
  }
  if (source.doi) {
    footerChips.push(
      <a
        className={cn(CHIP_META_OUTLINE, "font-mono")}
        href={source.doi.startsWith("http") ? source.doi : `https://doi.org/${source.doi}`}
        key="doi"
        rel="noreferrer"
        target="_blank"
        title={`DOI ${source.doi}`}
      >
        <Fingerprint aria-hidden="true" className="size-3 shrink-0" />
        {source.doi}
      </a>,
      <a
        className={CHIP_META_OUTLINE}
        href={`https://www.altmetric.com/details/doi/${source.doi}`}
        key="altmetric"
        rel="noreferrer"
        target="_blank"
        title="Altmetric"
      >
        <Activity aria-hidden="true" className="size-3 shrink-0" />
        Altmetric
      </a>,
    );
  }
  if (source.homepage) {
    footerChips.push(
      <a className={CHIP_META_OUTLINE} href={source.homepage} key="homepage" rel="noreferrer" target="_blank">
        <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
        {t("homepage")}
      </a>,
    );
  }
  if (source.source_code_url && source.source_code_url !== source.url) {
    footerChips.push(
      <a className={CHIP_META_OUTLINE} href={source.source_code_url} key="source-code" rel="noreferrer" target="_blank">
        <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
        {t("repository")}
      </a>,
    );
  }
  for (const [name, href] of Object.entries(source.project_links ?? {})) {
    if (href && href !== source.url) {
      footerChips.push(
        <a className={CHIP_META_OUTLINE} href={href} key={`link-${name}`} rel="noreferrer" target="_blank">
          <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
          {name}
        </a>,
      );
    }
  }
  if (source.magnetlink) {
    footerChips.push(
      <a className={CHIP_META_OUTLINE} href={source.magnetlink} key="magnet" rel="noreferrer">
        <Magnet aria-hidden="true" className="size-3 shrink-0" />
        {t("magnet_link")}
      </a>,
    );
  }
  if (source.torrentfile) {
    footerChips.push(
      <a className={CHIP_META_OUTLINE} href={source.torrentfile} key="torrent" rel="noreferrer" target="_blank">
        <Download aria-hidden="true" className="size-3 shrink-0" />
        {t("torrent_file")}
      </a>,
    );
  }
  if (source.embedded && source.mtype !== "audio" && source.mtype !== "video") {
    footerChips.push(
      <a className={CHIP_META_OUTLINE} download href={source.embedded} key="download" rel="noreferrer" target="_blank">
        <Download aria-hidden="true" className="size-3 shrink-0" />
        {t("download")}
      </a>,
    );
  }
  if (osmHref && mapLabel) {
    footerChips.push(
      <a className={CHIP_META_OUTLINE} href={osmHref} key="map" rel="noreferrer" target="_blank">
        <MapPin aria-hidden="true" className="size-3 shrink-0" />
        {mapLabel}
      </a>,
    );
  }
  for (const link of source.map_links ?? []) {
    if (link.url) {
      footerChips.push(
        <a className={CHIP_META_OUTLINE} href={link.url} key={`map-link-${link.url}`} rel="noreferrer" target="_blank">
          <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
          {link.label || link.url}
        </a>,
      );
    }
  }
  const musicCoverPlayable = source.category === "music" && Boolean(source.img) && Boolean(source.audio_src);
  if ((source.audio_src && !musicCoverPlayable) || (source.iframe_src && !playable)) {
    footerChips.push(
      <Button
        aria-expanded={mediaOpen}
        className={cn(CHIP_META_OUTLINE, "shrink-0")}
        key="media"
        onClick={() => {
          setMediaOpen((prev) => !prev);
        }}
        type="button"
        variant="bare"
      >
        <Play aria-hidden="true" className="size-3 shrink-0" />
        {mediaOpen ? t("misc.collapse") : source.audio_src ? t("play") : t("show_media")}
      </Button>,
    );
  }
  for (const tag of source.tags ?? []) {
    footerChips.push(
      <Tag key={`tag-${tag}`} size="xs">
        #{tag}
      </Tag>,
    );
  }
  if (source.metadata) {
    footerChips.push(
      <Tag key="metadata" size="xs">
        {source.metadata}
      </Tag>,
    );
  }
  const titleNode = source.url ? (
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
  const snippetLines =
    metaBits.length > 0 && footerChips.length > 0 ? 2 : metaBits.length > 0 || footerChips.length > 0 ? 3 : 4;
  const title = ipaMatch ? (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      {titleNode}
      <code className={CODE_CHIP} dir="ltr">
        /{ipaMatch[1]}/
      </code>
    </div>
  ) : (
    titleNode
  );
  return (
    // THE RESULT CARD'S ANATOMY, in the rail: hairline surface row, favicon
    // identity, sans title, snippet, attribution. The enclosing section is
    // an @container so the media cell only claims width when the rail is
    // wide enough (container queries, not viewport breakpoints).
    <div
      className="group relative flex min-h-[14rem] flex-col rounded-card border border-line bg-surface px-2.5 py-2 transition-colors dur-base hover:border-ink-3/40"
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
      <div className="mt-0.5 flex min-h-0 flex-1 items-center gap-3">
        <div className="flex min-w-0 flex-1 flex-col self-stretch">
          {title}
          {metaBits.length > 0 ? (
            <div className={cn(META_ROW_SWIPE, "mt-1 min-h-5 gap-1 text-xs text-ink-3")}>
              {metaBits.map((bit, index) => (
                <span className="inline-flex items-center gap-1" key={index}>
                  {index > 0 ? <span className="text-ink-3"> · </span> : null}
                  {bit}
                </span>
              ))}
            </div>
          ) : null}
          {source.code_html ? (
            <ClampReveal buttonClassName={cn(CHIP_META_OUTLINE, "mt-1 self-start")} className="mt-1" previewPx={64}>
              <div
                className="code-card overflow-hidden rounded-field border border-line bg-code-bg text-ink-2"
                dir="ltr"
              >
                <div className="code-card-head flex h-9 items-center justify-between gap-2 border-b border-line px-3 font-mono text-xs">
                  <span className="truncate text-ink-3">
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
            </ClampReveal>
          ) : hasKv ? (
            <ClampReveal buttonClassName={cn(CHIP_META_OUTLINE, "mt-1 self-start")} className="mt-1" previewPx={88}>
              {hasKvHeaders ? (
                <Table
                  caption={source.caption || t("info")}
                  columns={[
                    { key: "key", label: source.key_title ?? "", className: "w-2/5" },
                    { key: "value", label: source.value_title ?? "" },
                  ]}
                  rowKey={(row) => row.key}
                  rows={kvEntries}
                />
              ) : (
                <Descriptions
                  bordered={false}
                  columns={1}
                  items={kvEntries.map((entry) => ({ label: entry.key, value: entry.value }))}
                />
              )}
            </ClampReveal>
          ) : (
            <Snippet
              chipToggle
              clampLines={snippetLines}
              className="mt-1"
              contentHtml={escapeHtml(bodyContent || t("no_description"))}
              previewPx={snippetLines * 20}
              reserveSpace={false}
              textClass="text-xs leading-5 text-ink-2"
            />
          )}
        </div>
        <div className="hidden shrink-0 self-center @sm:block">
          {source.category === "files" ? (
            // the FILE card's own tile, sized like every other media cell
            <span
              className="relative grid aspect-video w-32 place-items-center rounded-field bg-accent-soft text-accent"
              title={source.mimetype || source.meta || undefined}
            >
              {source.mtype === "audio" ? (
                <Music aria-hidden="true" className="size-6" />
              ) : source.mtype === "video" ? (
                <Film aria-hidden="true" className="size-6" />
              ) : (
                <FileText aria-hidden="true" className="size-6" />
              )}
              {fileExt ? (
                <span className="absolute bottom-1 end-1 rounded bg-scrim px-1 font-mono text-xs font-medium text-white">
                  {fileExt}
                </span>
              ) : null}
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
          ) : musicCoverPlayable ? (
            // MusicGrid's cover-player grammar: play disc on the square
            // cover; the compact AudioPlayer bar opens below the snippet
            <div className="relative size-[4.5rem] shrink-0 overflow-hidden rounded-field bg-surface-2">
              <Thumb
                alt={source.title}
                className="size-full"
                lengthDisplay={formatLength(source.length_display, source.length_seconds) || source.meta}
                src={source.img ?? ""}
              />
              <Button
                aria-expanded={mediaOpen}
                aria-label={mediaOpen ? t("misc.collapse") : t("play")}
                className="group absolute inset-0 z-10 grid size-full place-items-center rounded-field text-white transition-colors dur-fast hover:bg-scrim/30"
                onClick={() => {
                  setMediaOpen((prev) => !prev);
                }}
                title={mediaOpen ? t("misc.collapse") : t("play")}
                type="button"
                variant="bare"
              >
                <span
                  className={cn(
                    TILE_ACTION_DARK,
                    "size-8 shadow-pop transition-colors dur-fast group-hover:bg-accent-strong group-hover:text-accent-contrast",
                  )}
                >
                  {mediaOpen ? (
                    <Pause aria-hidden="true" className="size-4" />
                  ) : (
                    <Play aria-hidden="true" className="size-4 translate-x-px" />
                  )}
                </span>
              </Button>
            </div>
          ) : source.img ? (
            // EVERY thumbnail is the same gesture (click opens the image
            // in the lightbox) and the same HEIGHT; the cell's width
            // follows the type's own shape (MEDIA_CELL)
            <ThumbZoomButton
              alt={source.title}
              className={MEDIA_CELL[source.category ?? ""] ?? MEDIA_CELL_DEFAULT}
              lengthDisplay={
                source.category === "images"
                  ? source.resolution || source.meta
                  : formatLength(source.length_display, source.length_seconds) || (isMedia ? source.meta : undefined)
              }
              src={source.img}
            />
          ) : null}
        </div>
      </div>
      {footerChips.length > 0 ? (
        <div className="mt-1 min-w-0 text-xs">
          <FoldedChips>{footerChips}</FoldedChips>
        </div>
      ) : null}
      {mediaOpen && source.iframe_src && !playable ? (
        <div className="mt-1.5 min-w-0">
          <MediaEmbed
            className="aspect-video w-full rounded-field border-0"
            lazy={false}
            src={source.iframe_src}
            title={source.title}
          />
        </div>
      ) : null}
      {mediaOpen && source.audio_src ? (
        <div className="mt-1.5 min-w-0">
          <AudioPlayer
            autoPlay={source.category === "music"}
            className="mx-auto max-w-md shadow-none"
            compact
            onError={() => {
              setMediaOpen(false);
            }}
            src={source.audio_src}
            title={source.title || address[0] || t("ai_search_sources")}
          />
        </div>
      ) : null}
      {typeof source.score === "number" || (source.engines?.length ?? 0) > 0 ? (
        <div className={cn(META_ROW_SWIPE, "mt-1 min-h-5 gap-x-2 text-xs text-ink-3")}>
          {typeof source.score === "number" ? (
            <Badge className="shrink-0 tabular-nums" size="xs">
              <Award aria-hidden="true" className="size-3 shrink-0" />
              {formatScore(source.score)}
            </Badge>
          ) : null}
          {source.engines && source.engines.length > 0 ? (
            <>
              <Badge className="shrink-0" size="xs">
                <Server aria-hidden="true" className="size-3 shrink-0" />
                {source.engines[0]}
              </Badge>
              {expanded
                ? source.engines.slice(1).map((engine) => (
                    <Badge className="shrink-0" key={engine} size="xs">
                      <Server aria-hidden="true" className="size-3 shrink-0" />
                      {engine}
                    </Badge>
                  ))
                : null}
              {hidden > 0 ? (
                <CapChip
                  className={cn(CHIP_META_OUTLINE, "shrink-0")}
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

/** Streaming placeholder: four source-card ghosts on the exact `AiSearchSources`
    tracks (`@container mb-5` section, `RunHeader` + count slot, 24px filter-chip
    row, `mt-2.5 gap-3 px-1` CapList rhythm, `min-h-[14rem]` card shells with the
    identity / flex body / 16:9 `@sm` media cell / 20px attribution rows). */
export function AiSearchSourcesSkeleton() {
  const t = asAiTranslate(useZjT());
  return (
    <section aria-busy="true" aria-label={t("ai_search_sources")} className="@container mb-5">
      <RunHeader icon={BookOpen} title={t("ai_search_sources")} trailing={<Skeleton className="h-4 w-3 rounded" />} />
      <div className="mt-2 flex items-center gap-1.5 px-1">
        <Skeleton className="h-6 w-14 rounded-full" />
        <Skeleton className="h-6 w-16 rounded-full" />
        <Skeleton className="h-6 w-12 rounded-full" />
      </div>
      <div className="mt-2.5 flex flex-col gap-3 px-1">
        {[0, 1, 2, 3].map((i) => (
          <div className="flex min-h-[14rem] flex-col rounded-card border border-line bg-surface px-2.5 py-2" key={i}>
            <div className="flex h-5 items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-1.5">
                <Skeleton className="size-4 shrink-0 rounded-sm" />
                <Skeleton className="h-3 w-28 max-w-full rounded" />
              </div>
              <Skeleton className="size-4 shrink-0 rounded" />
            </div>
            <div className="mt-0.5 flex min-h-0 flex-1 items-center gap-3">
              <div className="flex min-w-0 flex-1 flex-col self-stretch">
                <div className="flex h-5 items-center">
                  <Skeleton className="h-3 w-11/12 rounded" />
                </div>
                <div className="mt-1 flex h-5 items-center">
                  <Skeleton className="h-3 w-2/5 rounded" />
                </div>
                <div className="mt-1 space-y-1">
                  <div className="flex h-5 items-center">
                    <Skeleton className="h-3 w-full rounded" />
                  </div>
                  <div className="flex h-5 items-center">
                    <Skeleton className="h-3 w-5/6 rounded" />
                  </div>
                </div>
              </div>
              <div className="hidden shrink-0 self-center @sm:block">
                <Skeleton className="aspect-video w-32 rounded-field" />
              </div>
            </div>
            <div className="mt-1 flex h-5 items-center gap-2">
              <Skeleton className="h-5 w-12 rounded-full" />
              <Skeleton className="h-5 w-20 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
