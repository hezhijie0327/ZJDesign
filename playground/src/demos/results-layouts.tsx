/** Results layout switcher, specialized card gallery and exported tile/card
 *  part anatomy specimens — every payload comes from local wire fixtures. */

import { Badge, Button, Input, Switch } from "@hezhijie0327/zjdesign";
import type { ResultItem, ResultsLayout } from "@hezhijie0327/zjdesign/results";
import {
  AppsGrid,
  CATEGORY_ICONS,
  CacheUrlProvider,
  CategoryIcon,
  CodeResultCard,
  DictionaryCard,
  detectResultsLayout,
  EmbedFrame,
  EnginesLine,
  FileCard,
  FilesGrid,
  KeyValueCard,
  MediaCollapse,
  MediaFailedChip,
  MediaPane,
  MediaPreview,
  MetaLine,
  MusicGrid,
  PackageCard,
  PackageGrid,
  PosterGrid,
  PrettyUrl,
  ProductGrid,
  ResultArticle,
  ResultCard,
  ResultLink,
  ResultSkeleton,
  ResultsSettingsProvider,
  ResultsView,
  Thumb,
  ThumbZoomButton,
  TileBadge,
  TileCell,
  TileCenterAction,
  TileCloseAction,
  TileEngines,
  TileFavicon,
  TileMeta,
  TileMetaAuthor,
  TileMetaDate,
  TileMetaViews,
  TilePlaceholder,
  TileThumb,
  TileTitle,
  Title,
  TorrentCard,
  useCacheUrl,
  useResultsSettings,
  VideoGrid,
} from "@hezhijie0327/zjdesign/results";
import { cn, META } from "@hezhijie0327/zjdesign/styles";
import { Download, Film, ImageOff, Link2, Magnet, Music, Play } from "lucide-react";
import { type ReactNode, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import {
  ALL_LAYOUT_KINDS,
  appResults,
  codeResults,
  dictionaryResults,
  fileResults,
  GLOBALS,
  keyValueResults,
  LAYOUT_INTENT_CATEGORIES,
  LAYOUT_RESULTS,
  LOCAL_AUDIO,
  LOCAL_EMBED,
  LOCAL_FAVICON,
  LOCAL_PHOTO,
  LOCAL_VIDEO,
  mkResult,
  packageResults,
  productResults,
  torrentResults,
} from "./resultsFixtures.ts";
import { CodeSnippet, DemoCard, DemoRow, VariantGrid } from "./shared.tsx";

const useDemoT = () => useT().t as unknown as (key: string) => string;

function SwitchField({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <Switch checked={checked} label={label} onChange={onChange} />
      <span className="text-sm text-ink-2">{label}</span>
    </div>
  );
}

function LabeledCell({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className={cn(META, "mb-1.5")}>{caption}</p>
      {children}
    </div>
  );
}

// ---------------------------------------------------------------- view layouts

function ResultsContextProbe() {
  const t = useDemoT();
  const settings = useResultsSettings();
  const cacheUrl = useCacheUrl();
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1 rounded-field border border-line/60 bg-surface-2/40 px-3 py-2 font-mono text-xs text-ink-2">
      <span className="flex max-w-full flex-wrap items-center gap-1.5">
        {t("demo.results.viewLayouts.probeResultsOnNewTab")}:
        <Badge tone={settings.resultsOnNewTab ? "accent" : "neutral"} variant="soft">
          {String(settings.resultsOnNewTab)}
        </Badge>
      </span>
      <span>
        {t("demo.results.viewLayouts.probeCacheUrl")}:{" "}
        <span className="text-ink">{cacheUrl ?? t("demo.results.viewLayouts.cacheUndefined")}</span>
      </span>
    </div>
  );
}

export function ResultsViewShowcaseDemo() {
  const t = useDemoT();
  const [kind, setKind] = useState<ResultsLayout["kind"]>("images");
  const [selected, setSelected] = useState(-1);
  const [resultsOnNewTab, setResultsOnNewTab] = useState(true);
  const [cacheEnabled, setCacheEnabled] = useState(false);
  const [cachePrefix, setCachePrefix] = useState("https://cache.example.org/search?u=");

  const results = LAYOUT_RESULTS[kind];
  const layout: ResultsLayout = { kind, autoOpenMap: false };
  const intentCategories = LAYOUT_INTENT_CATEGORIES[kind];
  const detected = detectResultsLayout({ only_template: "" }, intentCategories, results);
  const cacheUrl = cacheEnabled ? cachePrefix : undefined;

  return (
    <div className="space-y-6">
      <DemoCard>
        <div className="space-y-4">
          <DemoRow label={t("demo.results.viewLayouts.kindSwitchLabel")}>
            <div className="flex flex-wrap gap-1.5">
              {ALL_LAYOUT_KINDS.map((item) => (
                <Button
                  className="h-8 px-3 font-mono text-control"
                  key={item}
                  onClick={() => {
                    setKind(item);
                    setSelected(-1);
                  }}
                  variant={item === kind ? "primary" : "outline"}
                >
                  {item}
                </Button>
              ))}
            </div>
          </DemoRow>

          <DemoRow label={t("demo.results.viewLayouts.selectedLabel")}>
            <div className="flex flex-wrap items-center gap-1.5">
              {[-1, 0, 1, 2, 3].map((rowIndex) => (
                <Button
                  className="h-8 px-3 text-control"
                  key={rowIndex}
                  onClick={() => setSelected(rowIndex)}
                  variant={selected === rowIndex ? "primary" : "outline"}
                >
                  {rowIndex === -1 ? t("demo.results.viewLayouts.selectedNone") : rowIndex}
                </Button>
              ))}
              <span className={cn(META, "ms-2")}>selected = {selected}</span>
            </div>
          </DemoRow>

          <DemoRow label={t("demo.results.viewLayouts.detectLabel")}>
            <div className="grid grid-cols-1 gap-2 font-mono text-xs text-ink-2 md:grid-cols-2">
              <div className="rounded-field border border-line/60 bg-surface-2/40 p-3">
                <p className="text-ink-3">{t("demo.results.viewLayouts.layoutPropLabel")}</p>
                <p className="mt-1 text-ink">{JSON.stringify(layout)}</p>
                <p className="mt-2 text-ink-3">{t("demo.results.viewLayouts.intentCategoriesLabel")}</p>
                <p className="mt-1 text-ink">[{intentCategories.map((c) => `"${c}"`).join(", ")}]</p>
              </div>
              <div className="rounded-field border border-line/60 bg-surface-2/40 p-3">
                <p className="text-ink-3">detectResultsLayout(...)</p>
                <p className="mt-1 text-ink">{JSON.stringify(detected)}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <Badge tone={detected.kind === kind ? "ok" : "warning"} variant="soft">
                    {detected.kind === kind
                      ? t("demo.results.viewLayouts.detectMatch")
                      : t("demo.results.viewLayouts.detectDiffers")}
                  </Badge>
                  <span className="text-ink-3">
                    {results.length} {t("demo.results.viewLayouts.itemsUnit")}
                  </span>
                </div>
              </div>
            </div>
          </DemoRow>
        </div>
      </DemoCard>

      <DemoCard>
        <div className="space-y-4">
          <DemoRow label={t("demo.results.viewLayouts.providersLabel")}>
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <SwitchField
                  checked={resultsOnNewTab}
                  label={t("demo.results.viewLayouts.resultsOnNewTabLabel")}
                  onChange={setResultsOnNewTab}
                />
                <SwitchField
                  checked={cacheEnabled}
                  label={t("demo.results.viewLayouts.cacheUrlToggleLabel")}
                  onChange={setCacheEnabled}
                />
              </div>
              <div className="max-w-xl">
                <Input
                  aria-label={t("demo.results.viewLayouts.cachePrefixInputLabel")}
                  disabled={!cacheEnabled}
                  onChange={(event) => setCachePrefix(event.target.value)}
                  value={cachePrefix}
                />
              </div>
            </div>
          </DemoRow>

          <ResultsSettingsProvider settings={{ resultsOnNewTab }}>
            <CacheUrlProvider cacheUrl={cacheUrl}>
              <ResultsContextProbe />
              <div className="mt-4">
                <ResultsView globals={GLOBALS} layout={layout} results={results} selected={selected} />
              </div>
            </CacheUrlProvider>
          </ResultsSettingsProvider>
          {kind === "mixed" ? <p className="text-xs text-ink-3">{t("demo.results.viewLayouts.mixedNote")}</p> : null}
        </div>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.results.viewLayouts.categoryIconsLabel")}>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-10">
            {Object.keys(CATEGORY_ICONS).map((category) => (
              <div
                className="flex flex-col items-center gap-1.5 rounded-field border border-line/50 bg-surface-2/30 p-2.5"
                key={category}
              >
                <CategoryIcon category={category} className="size-4 text-accent" />
                <span className="w-full truncate text-center font-mono text-micro text-ink-3" title={category}>
                  {category}
                </span>
              </div>
            ))}
            <div className="flex flex-col items-center gap-1.5 rounded-field border border-dashed border-line p-2.5">
              <CategoryIcon category="unregistered-fallback" className="size-4 text-ink-3" />
              <span className="text-center font-mono text-micro text-ink-3">
                {t("demo.results.viewLayouts.fallbackGlyph")}
              </span>
            </div>
          </div>
        </DemoRow>
      </DemoCard>
      <DemoCard className="space-y-4">
        <DemoRow label="FilesGrid · MusicGrid · PosterGrid · VideoGrid">
          <div className="space-y-6">
            <FilesGrid globals={GLOBALS} layout="strip" results={LAYOUT_RESULTS.files} />
            <MusicGrid globals={GLOBALS} layout="strip" results={LAYOUT_RESULTS.music} />
            <PosterGrid globals={GLOBALS} layout="strip" results={LAYOUT_RESULTS.movies} />
            <VideoGrid globals={GLOBALS} layout="strip" results={LAYOUT_RESULTS.videos} />
          </div>
        </DemoRow>
      </DemoCard>
    </div>
  );
}

// --------------------------------------------------------------- card gallery

const DISPATCH_TEMPLATES = [
  "general",
  "images",
  "videos",
  "torrent",
  "paper",
  "packages",
  "code",
  "file",
  "keyvalue",
  "products",
] as const;

type DispatchTemplate = (typeof DISPATCH_TEMPLATES)[number];

function dispatchBase(): ResultItem {
  return mkResult({
    template: "general",
    url: "https://example.org/dispatch/base",
    title_text: "Base result",
    content_html: "<p>Shared card body copy for the dispatch specimen.</p>",
    engines: ["duckduckgo"],
  });
}

const DISPATCH_MAP: Record<DispatchTemplate, ResultItem> = {
  general: dispatchBase(),
  images: {
    ...dispatchBase(),
    template: "images",
    category: "images",
    url: "https://images.example.org/dispatch-image",
    title_text: "images template -> DefaultCard branch",
    title_html: "images template -&gt; DefaultCard branch",
    pretty_url: ["images.example.org", " › dispatch-image"],
    favicon: LOCAL_FAVICON,
    thumbnail: LOCAL_PHOTO,
  },
  videos: {
    ...dispatchBase(),
    template: "videos",
    category: "videos",
    url: "https://video.example.org/dispatch-video",
    title_text: "videos template -> VideoCard branch",
    title_html: "videos template -&gt; VideoCard branch",
    length_display: "06:20",
    length_seconds: 380,
    iframe_src: LOCAL_EMBED,
  },
  torrent: torrentResults[0]!,
  paper: {
    ...dispatchBase(),
    template: "paper",
    category: "science",
    url: "https://arxiv.example.org/abs/2601.00991",
    title_text: "Fiber Retention on Fine Woven Moulds",
    title_html: "<b>Fiber Retention</b> on Fine Woven Moulds",
    authors: ["L. Fontaine", "K. Ito", "M. Hale"],
    journal: "Paper Science Letters",
    volume: "9",
    pages: "41–52",
    published_date: "2026-11-14",
    doi: "10.1234/psl.2026.88",
    pdf_url: "https://arxiv.example.org/pdf/2601.00991",
    tags: ["paper", "mould", "retention"],
    engines: ["arxiv"],
  },
  packages: packageResults[0]!,
  code: codeResults[0]!,
  file: fileResults[1]!,
  keyvalue: keyValueResults[0]!,
  products: productResults[0]!,
};

export function ResultsCardsGalleryDemo() {
  const t = useDemoT();
  const [skeletonPreview, setSkeletonPreview] = useState(false);
  const [dispatchTemplate, setDispatchTemplate] = useState<DispatchTemplate>("general");

  const cardSpecimens: Array<{ caption: string; node: ReactNode }> = [
    {
      caption: t("demo.results.cardGallery.codeCaption"),
      node: <CodeResultCard globals={GLOBALS} result={codeResults[0]!} />,
    },
    {
      caption: t("demo.results.cardGallery.dictIpaCaption"),
      node: <DictionaryCard globals={GLOBALS} result={dictionaryResults[0]!} />,
    },
    {
      caption: t("demo.results.cardGallery.dictPlainCaption"),
      node: <DictionaryCard globals={GLOBALS} result={dictionaryResults[2]!} />,
    },
    {
      caption: t("demo.results.cardGallery.keyValueFullCaption"),
      node: <KeyValueCard globals={GLOBALS} result={keyValueResults[0]!} />,
    },
    {
      caption: t("demo.results.cardGallery.keyValueBareCaption"),
      node: <KeyValueCard globals={GLOBALS} result={keyValueResults[1]!} />,
    },
    {
      caption: t("demo.results.cardGallery.packageFullCaption"),
      node: <PackageCard globals={GLOBALS} result={packageResults[0]!} />,
    },
    {
      caption: t("demo.results.cardGallery.packageMinimalCaption"),
      node: <PackageCard globals={GLOBALS} result={packageResults[3]!} />,
    },
    {
      caption: t("demo.results.cardGallery.fileDocCaption"),
      node: <FileCard globals={GLOBALS} result={fileResults[0]!} />,
    },
    {
      caption: t("demo.results.cardGallery.fileVideoCaption"),
      node: <FileCard globals={GLOBALS} result={fileResults[1]!} />,
    },
    {
      caption: t("demo.results.cardGallery.fileAudioCaption"),
      node: <FileCard globals={GLOBALS} result={fileResults[2]!} />,
    },
    {
      caption: t("demo.results.cardGallery.torrentFullCaption"),
      node: <TorrentCard globals={GLOBALS} result={torrentResults[0]!} />,
    },
    {
      caption: t("demo.results.cardGallery.torrentNoMagnetCaption"),
      node: <TorrentCard globals={GLOBALS} result={torrentResults[2]!} />,
    },
  ];

  const dispatchResult = DISPATCH_MAP[dispatchTemplate];

  return (
    <div className="space-y-6">
      <DemoCard>
        <div className="space-y-4">
          <DemoRow>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SwitchField
                checked={skeletonPreview}
                label={t("demo.results.cardGallery.skeletonToggle")}
                onChange={setSkeletonPreview}
              />
              <span className={META}>
                {skeletonPreview
                  ? t("demo.results.cardGallery.skeletonModeOn")
                  : t("demo.results.cardGallery.skeletonModeOff")}
              </span>
            </div>
          </DemoRow>

          <DemoRow label={t("demo.results.cardGallery.explicitCardsLabel")}>
            <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-2">
              {cardSpecimens.map((item) => (
                <LabeledCell caption={item.caption} key={item.caption}>
                  {skeletonPreview ? <ResultSkeleton /> : item.node}
                </LabeledCell>
              ))}
            </div>
          </DemoRow>

          <DemoRow label={t("demo.results.cardGallery.skeletonStackLabel")}>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {[dispatchBase().url, "https://skeleton.local/2", "https://skeleton.local/3"].map((slotUrl) => (
                <ResultSkeleton key={slotUrl} />
              ))}
            </div>
          </DemoRow>
        </div>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.results.cardGallery.dispatcherLabel")}>
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {DISPATCH_TEMPLATES.map((template) => (
                <Button
                  className="h-8 px-3 font-mono text-control"
                  key={template}
                  onClick={() => setDispatchTemplate(template)}
                  variant={dispatchTemplate === template ? "primary" : "outline"}
                >
                  {template}
                </Button>
              ))}
            </div>
            <p className={META}>
              {t("demo.results.cardGallery.dispatcherBranchLabel")}: result.template = "{dispatchResult.template}"
            </p>
            {skeletonPreview ? <ResultSkeleton /> : <ResultCard globals={GLOBALS} result={dispatchResult} />}
            <CodeSnippet code={"<ResultCard result={result} globals={globals} autoOpenMap={false} />"} lang="tsx" />
          </div>
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <div className="space-y-4">
          <DemoRow label={t("demo.results.cardGallery.appsGridLabel")}>
            <AppsGrid globals={GLOBALS} results={appResults} selected={0} />
          </DemoRow>
          <DemoRow label={t("demo.results.cardGallery.packageGridLabel")}>
            <PackageGrid globals={GLOBALS} results={packageResults} selected={1} />
          </DemoRow>
          <DemoRow label={t("demo.results.cardGallery.productGridLabel")}>
            <ProductGrid globals={GLOBALS} results={productResults} selected={-1} />
          </DemoRow>
        </div>
      </DemoCard>
    </div>
  );
}

// ------------------------------------------------------------ tile anatomy

const TILE_SAMPLE: ResultItem = mkResult({
  url: "https://video.example.org/watch/tile-anatomy-sample",
  template: "videos",
  category: "videos",
  title_text: "Inside the paper vat: a complete media tile anatomy",
  title_html: "Inside the <b>paper vat</b>: a complete media tile anatomy",
  pretty_url: ["video.example.org", " › watch", " › tile-anatomy-sample"],
  thumbnail: LOCAL_PHOTO,
  favicon: LOCAL_FAVICON,
  length_display: "12:48",
  author: "ZJ Paper Studio",
  views: "1.2M views",
  published_date: "2026-12-10",
  score: 14.2,
  engines: ["youtube", "peertube", "vimeo"],
});

export function ResultsTileAnatomyDemo() {
  const t = useDemoT();
  const [playing, setPlaying] = useState(false);
  const [closeClicks, setCloseClicks] = useState(0);
  const [actionClicks, setActionClicks] = useState(0);

  return (
    <div className="space-y-6">
      <DemoCard>
        <DemoRow label={t("demo.results.tileAnatomy.composedLabel")}>
          <div className="mx-auto max-w-xs px-2">
            <TileCell hotkeyIndex={0} selected={0}>
              <div className="group relative aspect-video overflow-hidden rounded-xl bg-surface-2">
                {playing ? (
                  <>
                    {/* biome-ignore lint/a11y/useMediaCaption: silent local flower clip with no dialogue */}
                    <video
                      className="absolute inset-0 z-10 size-full object-cover"
                      controls
                      src={LOCAL_VIDEO}
                      title={TILE_SAMPLE.title_text}
                    />
                    <TileCloseAction
                      label={t("demo.results.tileAnatomy.closeTileLabel")}
                      onClick={() => setPlaying(false)}
                    />
                  </>
                ) : (
                  <>
                    <TileThumb
                      alt={TILE_SAMPLE.title_text}
                      eager
                      placeholder={<TilePlaceholder icon={Film} />}
                      src={LOCAL_PHOTO}
                    />
                    <TileCenterAction
                      icon={<Play className="size-5 translate-x-px" />}
                      label={t("demo.results.tileAnatomy.playTileLabel")}
                      onClick={() => setPlaying(true)}
                    />
                  </>
                )}
                <TileBadge>{TILE_SAMPLE.length_display}</TileBadge>
                <TileFavicon src={TILE_SAMPLE.favicon} url={TILE_SAMPLE.url} />
              </div>
              <TileTitle globals={GLOBALS} result={TILE_SAMPLE} />
              <TileMeta
                left={<TileMetaAuthor author={TILE_SAMPLE.author} />}
                right={
                  <>
                    <TileMetaViews views={TILE_SAMPLE.views} />
                    <TileMetaDate date={TILE_SAMPLE.published_date} />
                  </>
                }
              />
              <div className="mt-auto pt-1.5">
                <TileEngines result={TILE_SAMPLE} />
              </div>
            </TileCell>
          </div>
          <p className="mt-3 text-center text-xs text-ink-3">{t("demo.results.tileAnatomy.composedHint")}</p>
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.results.tileAnatomy.matrixLabel")}>
          <VariantGrid
            cols={3}
            items={[
              {
                caption: t("demo.results.tileAnatomy.capTileBadge"),
                node: (
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-surface-2">
                    <TileThumb
                      alt={TILE_SAMPLE.title_text}
                      eager
                      placeholder={<TilePlaceholder icon={ImageOff} />}
                      src={LOCAL_PHOTO}
                    />
                    <TileBadge>4.2 MB</TileBadge>
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capTileFaviconSrc"),
                node: (
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-surface-2">
                    <TileThumb
                      alt={TILE_SAMPLE.title_text}
                      eager
                      placeholder={<TilePlaceholder icon={ImageOff} />}
                      src={LOCAL_PHOTO}
                    />
                    <TileFavicon src={LOCAL_FAVICON} url="https://example.org/" />
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capTileFaviconFailed"),
                node: (
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-surface-2">
                    <TileFavicon src="/media/favicon-missing.png" url="https://broken.example.org/" />
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capTileFaviconEmpty"),
                node: (
                  <div className="relative aspect-video w-full rounded-xl border border-dashed border-line bg-surface-2/40 p-3 text-xs text-ink-3">
                    <TileFavicon url="https://example.org/no-favicon" />
                    {t("demo.results.tileAnatomy.emptyFaviconNote")}
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capTileEngines"),
                node: (
                  <div className="w-full">
                    <TileEngines result={TILE_SAMPLE} />
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capTileThumbEager"),
                node: (
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-surface-2">
                    <TileThumb
                      alt={TILE_SAMPLE.title_text}
                      eager
                      placeholder={<TilePlaceholder icon={ImageOff} />}
                      src={LOCAL_PHOTO}
                    />
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capTileThumbPlaceholder"),
                node: (
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-surface-2">
                    <TileThumb
                      alt={t("demo.results.tileAnatomy.missingImageAlt")}
                      placeholder={<TilePlaceholder icon={ImageOff} />}
                      src=""
                    />
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capTileCloseAction"),
                node: (
                  <div className="relative h-20 w-full rounded-xl bg-surface-2">
                    <TileCloseAction
                      label={t("demo.results.tileAnatomy.closeSpecimenLabel")}
                      onClick={() => setCloseClicks((n) => n + 1)}
                    />
                    <span className="absolute bottom-2 left-3 font-mono text-xs text-ink-3">
                      {closeClicks} {t("demo.results.tileAnatomy.clicksUnit")}
                    </span>
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capTileMetaFull"),
                node: (
                  <div className="w-full">
                    <TileMeta
                      left={<TileMetaAuthor author={TILE_SAMPLE.author} />}
                      right={
                        <>
                          <TileMetaViews views={TILE_SAMPLE.views} />
                          <TileMetaDate date={TILE_SAMPLE.published_date} />
                        </>
                      }
                    />
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capTileMetaSparse"),
                node: (
                  <div className="w-full">
                    <TileMeta right={<TileMetaDate date="2026/12/10" />} />
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capTileMetaAuthor"),
                node: <TileMetaAuthor author={TILE_SAMPLE.author} />,
              },
              {
                caption: t("demo.results.tileAnatomy.capTileMetaViews"),
                node: <TileMetaViews views={TILE_SAMPLE.views} />,
              },
              {
                caption: t("demo.results.tileAnatomy.capTileMetaDate"),
                node: <TileMetaDate date="2026/12/10" />,
              },
              {
                caption: t("demo.results.tileAnatomy.capTileCellSelected"),
                node: (
                  <div className="w-full px-2">
                    <TileCell hotkeyIndex={0} selected={0}>
                      <TileTitle className="mt-0 min-h-0" globals={GLOBALS} result={TILE_SAMPLE} />
                      <TileMeta left={<TileMetaAuthor author={TILE_SAMPLE.author} />} />
                    </TileCell>
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capTileCellIdle"),
                node: (
                  <div className="w-full px-2">
                    <TileCell hotkeyIndex={1} selected={0}>
                      <TileTitle className="mt-0 min-h-0" globals={GLOBALS} result={TILE_SAMPLE} />
                      <TileMeta left={<TileMetaAuthor author={TILE_SAMPLE.author} />} />
                    </TileCell>
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capTileTitle"),
                node: (
                  <div className="w-full text-left">
                    <TileTitle className="mt-0 min-h-0" globals={GLOBALS} result={TILE_SAMPLE} />
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capTileCenterPlay"),
                node: (
                  <div className="group relative h-24 w-full rounded-xl bg-surface-2">
                    <TileCenterAction
                      icon={<Play className="size-5 translate-x-px" />}
                      label={t("demo.results.tileAnatomy.playSpecimenLabel")}
                      onClick={() => setActionClicks((n) => n + 1)}
                    />
                    <span className="absolute bottom-1.5 right-2 font-mono text-xs text-ink-3">
                      {actionClicks} {t("demo.results.tileAnatomy.clicksUnit")}
                    </span>
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capTileCenterDownload"),
                node: (
                  <div className="group relative h-24 w-full rounded-xl bg-surface-2">
                    <TileCenterAction
                      download
                      href={LOCAL_PHOTO}
                      icon={<Download className="size-5" />}
                      label={t("demo.results.tileAnatomy.downloadSpecimenLabel")}
                    />
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capTilePlaceholder"),
                node: (
                  <div className="h-28 w-full overflow-hidden rounded-xl">
                    <TilePlaceholder icon={Magnet} />
                  </div>
                ),
              },
            ]}
          />
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.results.tileAnatomy.cardPartsLabel")}>
          <VariantGrid
            cols={2}
            items={[
              {
                caption: t("demo.results.tileAnatomy.capPrettyUrl"),
                node: (
                  <div className="group w-full">
                    <PrettyUrl globals={GLOBALS} result={TILE_SAMPLE} />
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capTitle"),
                node: (
                  <div className="w-full text-left">
                    <Title globals={GLOBALS} result={TILE_SAMPLE} />
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capMetaLine"),
                node: (
                  <div className="w-full text-left">
                    <MetaLine result={TILE_SAMPLE} />
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capEnginesScore"),
                node: (
                  <div className="w-full text-left">
                    <EnginesLine result={TILE_SAMPLE} />
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capEnginesCompact"),
                node: (
                  <div className="w-full text-left">
                    <EnginesLine
                      compact
                      leading={
                        <span className="rounded-full bg-accent-soft px-2 py-0.5 text-accent">
                          {t("demo.results.tileAnatomy.leadingChipText")}
                        </span>
                      }
                      result={TILE_SAMPLE}
                    />
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capThumbBadge"),
                node: (
                  <Thumb
                    alt={t("demo.results.tileAnatomy.thumbBadgeAlt")}
                    className="h-24 w-40"
                    lengthDisplay="12:48"
                    src={LOCAL_PHOTO}
                  />
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capThumbFailed"),
                node: <Thumb alt={t("demo.results.tileAnatomy.thumbFailedAlt")} className="h-24 w-40" src="" />,
              },
              {
                caption: t("demo.results.tileAnatomy.capResultLink"),
                node: (
                  <ResultLink
                    className="inline-flex items-center gap-1.5 text-sm text-accent underline decoration-accent/40 underline-offset-4"
                    globals={GLOBALS}
                    result={TILE_SAMPLE}
                  >
                    <Link2 className="size-4" />
                    {t("demo.results.tileAnatomy.resultLinkText")}
                  </ResultLink>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capResultArticle"),
                node: (
                  <div className="w-full space-y-2 text-left">
                    <ResultArticle priority="high">
                      <p className="text-xs text-ink-2">priority=&quot;high&quot;</p>
                    </ResultArticle>
                    <ResultArticle priority="low">
                      <p className="text-xs text-ink-2">{t("demo.results.tileAnatomy.priorityLowNote")}</p>
                    </ResultArticle>
                  </div>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capMediaFailedChip"),
                node: <MediaFailedChip />,
              },
              {
                caption: t("demo.results.tileAnatomy.capMediaPane"),
                node: (
                  <MediaPane icon={<Music className="size-4 shrink-0 text-accent" />} tone="text-ink">
                    <span className="text-ink-2">{t("demo.results.tileAnatomy.mediaPaneText")}</span>
                  </MediaPane>
                ),
              },
              {
                caption: t("demo.results.tileAnatomy.capMediaPreviewAudio"),
                node: <MediaPreview src={LOCAL_AUDIO} />,
              },
              {
                caption: t("demo.results.tileAnatomy.capThumbZoom"),
                node: (
                  <ThumbZoomButton
                    alt={t("demo.results.tileAnatomy.thumbZoomAlt")}
                    className="h-24 w-36"
                    lengthDisplay="0:06"
                    src={LOCAL_PHOTO}
                  />
                ),
              },
            ]}
          />
        </DemoRow>

        <DemoRow label={t("demo.results.tileAnatomy.embedsLabel")}>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <LabeledCell caption={t("demo.results.tileAnatomy.embedFrameCaption")}>
              <div className="max-w-md">
                <EmbedFrame src={LOCAL_EMBED} />
              </div>
            </LabeledCell>
            <LabeledCell caption={t("demo.results.tileAnatomy.mediaCollapseVideoCaption")}>
              <MediaCollapse
                hideLabel={t("demo.results.tileAnatomy.hideLocalVideo")}
                showLabel={t("demo.results.tileAnatomy.showLocalVideo")}
              >
                {() => (
                  // biome-ignore lint/a11y/useMediaCaption: silent local flower clip with no dialogue
                  <video
                    className="w-full max-w-md rounded-xl border border-line"
                    controls
                    preload="metadata"
                    src={LOCAL_VIDEO}
                  />
                )}
              </MediaCollapse>
            </LabeledCell>
            <LabeledCell caption={t("demo.results.tileAnatomy.mediaCollapseEmbedCaption")}>
              <MediaCollapse
                hideLabel={t("demo.results.tileAnatomy.hideEmbed")}
                showLabel={t("demo.results.tileAnatomy.showEmbed")}
              >
                {() => <EmbedFrame src={LOCAL_EMBED} />}
              </MediaCollapse>
            </LabeledCell>
            <LabeledCell caption={t("demo.results.tileAnatomy.mediaPreviewVideoCaption")}>
              <MediaCollapse
                hideLabel={t("demo.results.tileAnatomy.hideEmbed")}
                showLabel={t("demo.results.tileAnatomy.showPreview")}
              >
                {() => <MediaPreview src={LOCAL_EMBED} video />}
              </MediaCollapse>
            </LabeledCell>
          </div>
        </DemoRow>
      </DemoCard>
    </div>
  );
}
