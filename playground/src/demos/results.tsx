/** Search-results presentation demos: list rows, category cards, the
 *  knowledge infobox, the answers tier, the right rail and the image grid —
 *  every fixture is a hand-built wire payload (the server macros mirror). */

import { Button } from "@hezhijie0327/zjdesign";
import type {
  AnswerData,
  GlobalData,
  InfoboxData,
  ResultItem,
  SearchPageData,
  WeatherItem,
} from "@hezhijie0327/zjdesign/results";
import {
  Answers,
  CalculatorAnswer,
  CardList,
  DebugPanels,
  DefaultCard,
  entriesOf,
  ImageGrid,
  InfiniteScrollSentinel,
  Infobox,
  MixedFlow,
  PaperCard,
  ProductCard,
  ResultRow,
  Sidebar,
  VideoCard,
} from "@hezhijie0327/zjdesign/results";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

// the demo's fetchable images all ride local /media + /icons assets — no
// third-party image hosts (the wire `url` fields stay fixture metadata)
const LOCAL_FAVICON = "/icons/icon-192.png";
const LOCAL_PHOTO = "/media/paper-photo.webp";

// ------------------------------------------------------------------- fixtures

type ResultSeed = Partial<ResultItem> & Pick<ResultItem, "template" | "url" | "title_text">;

/** Fill one wire ResultItem with the fields every engine always emits. */
function mkResult(seed: ResultSeed): ResultItem {
  return {
    content_html: "",
    content_text: "",
    engines: ["duckduckgo"],
    category: "general",
    priority: "0",
    title_html: seed.title_text,
    ...seed,
  };
}

const GLOBALS: GlobalData = {
  page: "results",
  instance_name: "ZJSearch Playground",
  version: "playground",
  git_url: "https://github.com/hezhijie0327/ZJDesign",
  issue_url: "https://github.com/hezhijie0327/ZJDesign/issues",
  docs_url: "https://github.com/hezhijie0327/ZJDesign",
  donation_url: "",
  enable_metrics: false,
  public_instances_url: "",
  privacypolicy_url: "",
  contact_url: "",
  custom_links: [],
  search_formats: ["json", "csv", "rss"],
  categories_as_tabs: [],
  categories: ["general", "images", "videos", "news", "science", "it", "files", "music", "map", "packages", "products"],
  default_category: "general",
  locales: [],
  search_languages: ["all", "en", "zh-CN"],
  language: "en",
  safesearch: 1,
  method: "GET",
  theme: "simple",
  theme_style: "auto",
  search_on_category_select: false,
  results_on_new_tab: true,
  url_formatting: "pretty",
  favicon_resolver: "",
  doi_resolver: "https://doi.org/",
  cache_url: "",
  locale: "en",
  about_url: "",
  search_syntax_url: "",
  rtl: false,
};

const ROW_RESULTS: ResultItem[] = [
  mkResult({
    template: "general",
    url: "https://www.h2g2.com/",
    title_text: "The Hitchhiker's Guide to the Galaxy",
    title_html: "The <b>Hitchhiker's Guide</b> to the Galaxy",
    pretty_url: ["h2g2.com"],
    // missing favicon: the img slot degrades to the globe glyph
    favicon: "",
    content_html:
      "<p>The community-created guide to life, the universe and everything — a long-running collaborative encyclopedia.</p>",
    engines: ["duckduckgo", "brave"],
    score: 12.6,
  }),
  mkResult({
    template: "general",
    url: "https://news.example.org/briefing/babel-fish",
    title_text: "Briefing: what the babel fish actually translates",
    title_html: "Briefing: what the <b>babel fish</b> actually translates",
    pretty_url: ["news.example.org", " › briefing", " › babel-fish"],
    // dead favicon URL: the img onError path lands on the same globe glyph
    favicon: "/media/favicon-broken.png",
    published_date: "2026-11-28",
    metadata: "Reuters",
    thumbnail: LOCAL_PHOTO,
    content_html:
      "<p>Universal translation sounds simple until a <em>signal</em> arrives that nobody sent. Three linguists on what breaks first.</p>",
    engines: ["duckduckgo", "startpage", "mojeek"],
    score: 9.1,
  }),
  mkResult({
    template: "general",
    url: "https://archive.org/details/babel-fish-1980",
    title_text: "Original 1980 radio series — Internet Archive",
    pretty_url: ["archive.org", " › details", " › babel-fish-1980"],
    favicon: LOCAL_FAVICON,
    content_html: "<p>Full six-episode broadcast, remastered. The primary source every retrospective cites.</p>",
    engines: ["duckduckgo", "wiby"],
    score: 7.3,
  }),
];

const PAPER_RESULT: ResultItem = mkResult({
  template: "paper",
  category: "science",
  url: "https://arxiv.org/abs/2601.04517",
  title_text: "Sparse Attention Patterns for Long-Context Language Models",
  title_html: "<b>Sparse Attention</b> Patterns for Long-Context Language Models",
  pretty_url: ["arxiv.org", " › abs", " › 2601.04517"],
  favicon: LOCAL_FAVICON,
  published_date: "2026-03-14",
  authors: ["A. Romanov", "L. Chen", "M. Okafor", "P. Sørensen"],
  journal: "Transactions on Machine Learning Research",
  volume: "12",
  number: "3",
  pages: "145–168",
  comments: "Cited by 312",
  content_html:
    "<p>We survey the sparsity structure of attention over 128k-token contexts and show that block-band patterns retain 98% of dense attention quality at a fraction of the memory cost.</p>",
  tags: ["machine-learning", "transformers", "long-context", "efficiency"],
  doi: "10.1234/tmlr.2026.4521",
  pdf_url: "https://arxiv.org/pdf/2601.04517",
  html_url: "https://arxiv.org/abs/2601.04517",
  engines: ["arxiv", "pubmed", "crossref"],
  score: 9.4,
});

const VIDEO_RESULT: ResultItem = mkResult({
  template: "videos",
  category: "videos",
  url: "https://video.example.org/watch/seat-of-gold",
  title_text: "The Seat of Gold: restoring a 1972 typewriter",
  pretty_url: ["video.example.org", " › watch", " › seat-of-gold"],
  favicon: LOCAL_FAVICON,
  thumbnail: LOCAL_PHOTO,
  length_display: "12:48",
  length_seconds: 768,
  author: "ZJ Engineering",
  views: "1.2M views",
  published_date: "2026-08-02",
  iframe_src: "/media/embed-demo.html",
  content_html: "<p>A full teardown and rebuild of the studio workhorse, with every spring catalogued.</p>",
  engines: ["youtube", "peertube"],
  score: 6.2,
});

const PRODUCT_RESULT: ResultItem = mkResult({
  template: "products",
  category: "products",
  url: "https://shop.example.org/mechanical-tkl",
  title_text: "TKL Mechanical Keyboard, warm-white PBT",
  pretty_url: ["shop.example.org", " › mechanical-tkl"],
  favicon: LOCAL_FAVICON,
  thumbnail: LOCAL_PHOTO,
  price: "$189.00",
  shipping: "Free shipping",
  source_country: "JP",
  metadata: "Example Market",
  content_html:
    "<p>Gasket-mounted 80% board with hot-swap sockets and a knob that clicks the way you hope it does.</p>",
  engines: ["ebay", "amazon"],
  score: 5.1,
});

const INFOBOX: InfoboxData = {
  title: "Douglas Adams",
  img_src: LOCAL_PHOTO,
  content_html:
    "<p>English writer and humourist, author of <em>The Hitchhiker's Guide to the Galaxy</em>, which originated as a BBC radio comedy before becoming a trilogy of five books.</p>",
  attributes: [
    { label: "Born", value: "11 March 1952, Cambridge, England", image_src: "", image_alt: "" },
    { label: "Died", value: "11 May 2001 (aged 49), Santa Barbara, California, U.S.", image_src: "", image_alt: "" },
    { label: "Occupation", value: "Writer, dramatist, essayist, screenwriter", image_src: "", image_alt: "" },
    {
      label: "Notable works",
      value: "The Hitchhiker's Guide to the Galaxy; Dirk Gently",
      image_src: "",
      image_alt: "",
    },
  ],
  urls: [
    { title: "Wikipedia article", url: "https://en.wikipedia.org/wiki/Douglas_Adams" },
    { title: "Official archive", url: "https://douglasadams.com/" },
  ],
  related_topics: [
    {
      name: "Related searches",
      suggestions: ["Hitchhiker's Guide radio series", "Dirk Gently", "Babel fish", "42 meaning"],
    },
  ],
};

function weatherSlot(dateIso: string, hour: number, tempC: number, condition: string): WeatherItem {
  const hh = String(hour).padStart(2, "0");
  return {
    summary: condition,
    symbol: "",
    location_name: "San Francisco",
    condition,
    temp_c: tempC,
    temp_f: Math.round((tempC * 1.8 + 32) * 10) / 10,
    datetime_iso: `${dateIso}T${hh}:00`,
    timezone: "America/Los_Angeles",
    date_iso: dateIso,
    hour,
    feels_like: Math.round((tempC - 1.5) * 10) / 10,
    wind: "NW",
    wind_speed: 12 + (hour % 6),
    pressure: 1013,
    humidity: 58 + ((hour * 7) % 30),
  };
}

const WEATHER_CURRENT = weatherSlot("2026-12-04", 8, 12.4, "light rain");

const WEATHER_FORECASTS: WeatherItem[] = [
  ...Array.from({ length: 16 }, (_, i) =>
    weatherSlot("2026-12-04", 8 + i, 12 + Math.round(3 * Math.sin(i / 2.5)), i % 4 === 2 ? "light rain" : "clear sky"),
  ),
  ...Array.from({ length: 10 }, (_, i) =>
    weatherSlot("2026-12-05", i, 10 + Math.round(2 * Math.sin(i / 2)), i % 5 === 3 ? "partly cloudy" : "sunny"),
  ),
];

/** Four engines answering the same query: the answers tier collapses them
 *  into ONE card and credits every service as a source (3 shown + "+1"). */
const WEATHER_SERVICES = [
  { engine: "open-meteo", service: "Open-Meteo", url: "https://open-meteo.org/" },
  { engine: "wttr", service: "wttr.in", url: "https://wttr.in" },
  { engine: "met_no", service: "MET Norway", url: "https://www.yr.no" },
  { engine: "tomorrow_io", service: "Tomorrow.io", url: "" },
] as const;

const WEATHER_ANSWERS: AnswerData[] = WEATHER_SERVICES.map((source) => ({
  template: "answer/weather.html",
  engine: source.engine,
  service: source.service,
  url: source.url,
  current: WEATHER_CURRENT,
  forecasts: WEATHER_FORECASTS,
}));

const SIDEBAR_DATA: SearchPageData = {
  globals: { ...GLOBALS, method: "POST" },
  q: "douglas adams",
  selected_categories: ["general"],
  pageno: 1,
  time_range: "",
  suggestions: [
    { q: "douglas adams hitchhiker", title: "douglas adams hitchhiker" },
    { q: "douglas adams quotes", title: "douglas adams quotes" },
    { q: "dirk gently reading order", title: "dirk gently reading order" },
  ],
  corrections: [],
  answers: [],
  infoboxes: [INFOBOX],
  results: [],
  engine_data: {},
  paging: true,
  unresponsive_engines: [["bing", "timeout"]],
  timings: [
    { name: "duckduckgo", time: 0.42 },
    { name: "brave", time: 0.57 },
    { name: "startpage", time: 0.83 },
    { name: "qwant", time: 1.21 },
  ],
  max_response_time: 1.21,
  timeout_limit: "3.0",
  current_language: "en",
  search_language: "en",
  only_template: "default",
};

const SIDEBAR_SHARE_URL = "https://search.zj.dev/search?q=douglas+adams";

const IMAGE_SEEDS = [
  "aurora-fjord",
  "gate-in-fog",
  "alpine-trail",
  "dunes-dawn",
  "harbor-cranes",
  "rice-terraces",
  "lighthouse-cliff",
  "canyon-bend",
] as const;

const IMAGE_TITLES: Record<(typeof IMAGE_SEEDS)[number], string> = {
  "alpine-trail": "Alpine meadow trail, early summer",
  "aurora-fjord": "Aurora over the fjord",
  "canyon-bend": "Canyon river bend at midday",
  "dunes-dawn": "Desert dunes at dawn",
  "gate-in-fog": "Golden gate in fog",
  "harbor-cranes": "Harbor cranes after the rain",
  "lighthouse-cliff": "Lighthouse on the cliff edge",
  "rice-terraces": "Rice terraces in the mist",
};

const IMAGE_RESULTS: ResultItem[] = IMAGE_SEEDS.map((seed) =>
  mkResult({
    template: "images",
    category: "images",
    url: `https://commons.example.org/photo/${seed}`,
    netloc: "commons.example.org",
    title_text: IMAGE_TITLES[seed],
    thumbnail_src: LOCAL_PHOTO,
    img_src: LOCAL_PHOTO,
    resolution: "6000 × 4000",
    img_format: "JPEG",
    source: "Wikimedia Commons",
    filesize: 2_400_000,
    engines: ["duckduckgo", "openverse"],
    score: 4.8,
  }),
);

// ---------------------------------------------------------------------- demos

export function ResultsRowDemo() {
  const { t } = useT();
  const [selected, setSelected] = useState(0);
  return (
    <DemoCard>
      <DemoRow label={t("demo.results.rowRows")}>
        <div className="flex flex-wrap gap-2">
          {ROW_RESULTS.map((result, index) => (
            <Button
              key={result.url}
              onClick={() => {
                setSelected(index);
              }}
            >
              {t("demo.results.rowN").replace("{n}", String(index + 1))}
            </Button>
          ))}
        </div>
        <div className="mt-3 max-w-3xl">
          {ROW_RESULTS.map((result, index) => (
            <ResultRow index={index} key={result.url} selected={selected === index}>
              <DefaultCard globals={GLOBALS} result={result} />
            </ResultRow>
          ))}
        </div>
      </DemoRow>
    </DemoCard>
  );
}

export function ResultCardsDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <DemoRow label={t("demo.results.rowPaper")}>
        <PaperCard globals={GLOBALS} result={PAPER_RESULT} />
      </DemoRow>
      <DemoRow label={t("demo.results.rowVideos")}>
        <VideoCard globals={GLOBALS} result={VIDEO_RESULT} />
      </DemoRow>
      <DemoRow label={t("demo.results.rowProducts")}>
        <ProductCard globals={GLOBALS} result={PRODUCT_RESULT} />
      </DemoRow>
    </DemoCard>
  );
}

export function InfoboxDemo() {
  const { t } = useT();
  const [searched, setSearched] = useState("");
  return (
    <DemoCard>
      <DemoRow label={t("demo.results.rowInfobox")}>
        <div className="max-w-md">
          <Infobox globals={GLOBALS} infobox={INFOBOX} onSearch={setSearched} />
          {searched ? (
            <p className="mt-3 text-xs text-ink-3">{t("demo.results.pillFired").replace("{q}", searched)}</p>
          ) : null}
        </div>
      </DemoRow>
    </DemoCard>
  );
}

export function AnswersDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <DemoRow label={t("demo.results.rowWeather")}>
        <Answers answers={WEATHER_ANSWERS} />
      </DemoRow>
      <DemoRow label={t("demo.results.rowCalc")}>
        <CalculatorAnswer calc={{ expr: "12*(3+4)/7", value: 12 }} />
      </DemoRow>
    </DemoCard>
  );
}

export function ResultsSidebarDemo() {
  const { t } = useT();
  const [searched, setSearched] = useState("");
  return (
    <DemoCard>
      <DemoRow label={t("demo.results.rowSidebar")}>
        <div className="max-w-md">
          <Sidebar data={SIDEBAR_DATA} onSearch={setSearched} shareUrl={SIDEBAR_SHARE_URL} />
          {searched ? (
            <p className="mt-3 text-xs text-ink-3">{t("demo.results.pillFired").replace("{q}", searched)}</p>
          ) : null}
        </div>
      </DemoRow>
      <DemoRow label={t("demo.results.rowMeta")}>
        <DebugPanels data={SIDEBAR_DATA} results={[]} searchUrl={SIDEBAR_SHARE_URL} />
      </DemoRow>
    </DemoCard>
  );
}

export function ResultsImageGridDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <DemoRow label={t("demo.results.rowImageGrid")}>
        <ImageGrid results={IMAGE_RESULTS} />
      </DemoRow>
    </DemoCard>
  );
}

export function ResultsFlowDemo() {
  const { t } = useT();
  const mixed = [
    ROW_RESULTS[0] as ResultItem,
    ...IMAGE_RESULTS.slice(0, 6),
    ROW_RESULTS[1] as ResultItem,
    ...Array.from({ length: 3 }, (_, i) => ({
      ...VIDEO_RESULT,
      url: `https://video.example.org/watch/${i + 1}`,
      title_text: `Fold technique walkthrough — episode ${i + 1}`,
      title_html: `Fold technique walkthrough — episode ${i + 1}`,
      category: "videos",
    })),
    ROW_RESULTS[2] as ResultItem,
    ...Array.from({ length: 4 }, (_, i) => ({
      ...mkResult({
        template: "file",
        category: "files",
        url: `https://files.example.org/guide-${i + 1}.pdf`,
        title_text: `Folding guide volume ${i + 1}.pdf`,
        filesize: 1_240_000 + i * 180_000,
        seed: 40 + i * 7,
        leech: 3 + i,
      }),
    })),
  ];
  return (
    <DemoCard>
      <DemoRow label={t("demo.results.rowMixedFlow")}>
        <div className="max-w-4xl">
          <MixedFlow autoOpenMap={false} globals={GLOBALS} results={mixed} selected={-1} />
        </div>
      </DemoRow>
      <DemoRow label={t("demo.results.rowCardSpacing")}>
        <div className="max-w-3xl">
          <CardList entries={entriesOf(ROW_RESULTS)} globals={GLOBALS} selected={-1} />
        </div>
      </DemoRow>
      <DemoRow label={t("demo.results.rowInfiniteStates")}>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-card border border-line bg-bg p-3">
            <p className="px-2 text-xs font-medium text-ink-3">idle (auto on view + manual button)</p>
            <InfiniteScrollSentinel error={false} loading={false} onNext={() => {}} />
          </div>
          <div className="rounded-card border border-line bg-bg p-3">
            <p className="px-2 text-xs font-medium text-ink-3">loading</p>
            <InfiniteScrollSentinel error={false} loading onNext={() => {}} />
          </div>
          <div className="rounded-card border border-line bg-bg p-3">
            <p className="px-2 text-xs font-medium text-ink-3">error (retry only)</p>
            <InfiniteScrollSentinel error loading={false} onNext={() => {}} />
          </div>
          <div className="rounded-card border border-line bg-bg p-3">
            <p className="px-2 text-xs font-medium text-ink-3">end (hasMore=false)</p>
            <InfiniteScrollSentinel error={false} hasMore={false} loading={false} onNext={() => {}} />
          </div>
        </div>
      </DemoRow>
    </DemoCard>
  );
}
