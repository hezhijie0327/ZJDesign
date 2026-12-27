// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The search-page data contract (the server's macros.html mirror):
    the results presentation domain's single declaration home for its payload types
    (`ResultItem`, `InfoboxData`, `LocaleInfo`, `AiCapability`, `GlobalData`, etc.). */

export type { AiTranslate } from "../ai/types.ts";

export interface GlobalData {
  page:
    | "index"
    | "results"
    | "preferences"
    | "stats"
    | "info"
    | "ai_thread"
    | "ai_overview_debug"
    | "knowledge"
    | "404"
    | "redirect"
    | "error";
  instance_name: string;
  version: string;
  git_url: string;
  issue_url: string;
  docs_url: string;
  donation_url: string;
  enable_metrics: boolean;
  public_instances_url: string;
  privacypolicy_url: string;
  contact_url: string;
  custom_links: CustomLink[];
  search_formats: string[];
  categories_as_tabs: string[];
  categories: string[];
  default_category: string;
  locales: LocaleInfo[];
  /** the instance's search.languages whitelist -- exactly the language-preference
      choices the server accepts (default when unconfigured: every tag incl
      all/auto, so filtering is a no-op); the prefs dropdown filters against it */
  search_languages: string[];
  language: string;
  safesearch: 0 | 1 | 2;
  method: "GET" | "POST";
  theme: string;
  theme_style: "auto" | "light" | "dark" | "black";
  search_on_category_select: boolean;
  results_on_new_tab: boolean;
  url_formatting: "pretty" | "full" | "host";
  favicon_resolver: string;
  doi_resolver: string;
  cache_url: string;
  locale: string;
  about_url: string;
  search_syntax_url: string;
  rtl: boolean;
  ai_overview?: AiCapability;
  /** AI Search mode capability (same token shape): absent when the
      zjsearch.feature.ai_search flag is off — the client hides its mode switch */
  ai_search?: AiCapability;
  /** Thread-embedding capability (token + model + vector width): absent
      when the zjsearch.embedding feature is off/unconfigured — the
      history drawer's semantic search hides itself */
  embedding?: { tk: string; model: string; dimensions?: number };
  /** Decision-model capability (token + model): absent when the
      zjsearch.decision block is off/unconfigured — the browser proxies its
      decision-model judgments (choice / score / noul) through /zjsearch/ask/decision */
  decision?: { tk: string; model: string };
  /** Rerank-model capability (token + model): absent when the
      zjsearch.rerank block is off/unconfigured — the knowledge base's
      recall re-scores its fused head through /zjsearch/knowledge/rerank */
  rerank?: { tk: string; model: string };
  /** true when THIS request runs in AI search takeover (ai=1 + capability):
      the classic engine fan-out was skipped, the page is the agent */
  ai_mode?: boolean;
}

export interface SearchPageData {
  globals: GlobalData;
  q: string;
  selected_categories: string[];
  pageno: number;
  time_range: string;
  suggestions: SuggestionItem[];
  corrections: SuggestionItem[];
  answers: AnswerData[];
  infoboxes: InfoboxData[];
  results: ResultItem[];
  engine_data: Record<string, Record<string, string>>;
  paging: boolean;
  unresponsive_engines: Array<[string, string]>;
  timings: Array<{ name: string; time: number }>;
  max_response_time: number | null;
  timeout_limit: string;
  current_language: string;
  search_language: string;
  only_template: string;
  /** true in the first-stage payload of a streamed search page: the engines
      are still running, the real payload arrives through #page-data later
      (the stream pushes it, the client never re-fetches) */
  pending?: boolean;
}

export interface StockAnswerPayload {
  kind: "stock";
  symbol: string;
  name: string;
  /** market label (data-source pass-through for suggestion quotes; the
      tx-symbol path mints SH-A / SZ-A / BJ-A / HK / US) */
  market: string;
  /** exchange acronym from the data source (NASDAQ / SH / ...) */
  exchange: string;
  currency: string;
  price: number;
  previous_close: number;
  change: number;
  change_percent: number;
  open: number | null;
  high: number | null;
  low: number | null;
  /** trailing P/E; null when the source does not compute it (e.g. US) */
  pe: number | null;
  /** total market cap in the listing currency */
  market_cap: number | null;
  week52_high: number | null;
  week52_low: number | null;
  avg_volume: number | null;
  as_of_date: string;
  as_of_time: string;
  /** close series per range key (1D/5D/1M/YTD/1Y/5Y/MAX), oldest first */
  ranges: Record<string, StockSeries>;
  /** first/last bar labels per range key, for the chart x axis */
  range_bounds: Record<string, [string, string]>;
}

export interface StockSeries {
  /** raw bar labels from the source ("2026-09-16 09:35" / "2026-09-16") */
  labels: string[];
  /** per bar: [open, high, low, close, volume] */
  candles: Array<[number, number, number, number, number]>;
}

export interface UnitEntry {
  symbol: string;
  /** multiplier to the dimension's SI unit */
  to_si?: number;
  special?: boolean;
}

export interface WeatherItem {
  summary: string;
  symbol: string;
  location_name: string;
  /** raw upstream condition id ("light rain showers") — localized client-side */
  condition: string;
  /** temperature in °C — trend chart and daily hi/lo */
  temp_c: number;
  /** temperature in °F — small secondary readout in the hero */
  temp_f: number;
  /** location-timezone ISO instant — hourly slots only */
  datetime_iso?: string;
  /** IANA timezone of the location — client-side date/time formatting */
  timezone?: string;
  /** ISO date (YYYY-MM-DD) — hourly slots only, groups the daily strip */
  date_iso?: string;
  hour?: number;
  /** feels-like temperature in °C */
  feels_like?: number;
  wind?: string;
  /** wind speed in km/h */
  wind_speed?: number;
  /** pressure in hPa */
  pressure?: number;
  /** relative humidity in % */
  humidity?: number;
}

interface CustomLink {
  title: string;
  url: string;
}

/**
 * Data contract between the SearXNG server (searx/templates/zjsearch) and this
 * React application. Every type mirrors a JSON structure emitted by the
 * Jinja serialization macros in searx/templates/zjsearch/data/macros.html.
 */

export interface ResultItem {
  template: string;
  url: string;
  title_html: string;
  title_text: string;
  content_html: string;
  content_text: string;
  engines: string[];
  category: string;
  priority: string;
  /** relevance score from the backend: sum of engine weight / position */
  score?: number;

  netloc?: string;
  favicon?: string;
  pretty_url?: string[];
  published_date?: string;
  length_display?: string;
  length_seconds?: number;
  views?: string;
  author?: string;
  metadata?: string;
  img_src?: string;
  thumbnail?: string;
  iframe_src?: string;
  audio_src?: string;

  // images.html
  thumbnail_src?: string;
  resolution?: string;
  img_format?: string;
  source?: string;
  /** humanized string when the engine provides one, raw bytes otherwise */
  filesize?: string | number;
  formats?: Array<{ url: string; label: string }>;

  // torrent.html
  magnetlink?: string;
  torrentfile?: string;
  seed?: number;
  leech?: number;
  files?: number;

  // map.html
  address?: Partial<{
    name: string;
    road: string;
    house_number: string;
    postcode: string;
    locality: string;
    country: string;
    country_code: string;
  }>;
  map_links?: Array<{ label: string; url: string }>;
  data?: Array<{ label: string; value: string }>;
  boundingbox?: number[];
  longitude?: string;
  latitude?: string;
  geojson?: unknown;

  // paper.html
  comments?: string;
  tags?: string[];
  authors?: string[];
  editor?: string;
  publisher?: string;
  journal?: string;
  volume?: string;
  number?: string;
  pages?: string;
  doi?: string;
  issn?: string[];
  isbn?: string[];
  pdf_url?: string;
  html_url?: string;

  // packages.html
  package_name?: string;
  version?: string;
  maintainer?: string;
  popularity?: string;
  license_name?: string;
  license_url?: string;
  homepage?: string;
  source_code_url?: string;
  project_links?: Record<string, string>;

  // code.html
  repository?: string;
  filename?: string;
  code_html?: string;

  // file.html
  abstract_html?: string;
  size?: string;
  time?: string;
  mimetype?: string;
  embedded?: string;
  mtype?: string;
  subtype?: string;

  // keyvalue.html
  caption?: string;
  key_title?: string;
  value_title?: string;
  kvmap?: Record<string, unknown>;

  // products.html
  price?: string;
  shipping?: string;
  source_country?: string;
}

export interface InfoboxData {
  title: string;
  content_html: string;
  img_src: string;
  attributes?: Array<{ label: string; value: string; image_src: string; image_alt: string }>;
  urls?: Array<{ title: string; url: string }>;
  related_topics?: Array<{ name: string; suggestions: string[] }>;
}

export interface LocaleInfo {
  tag: string;
  name: string;
  country: string;
  english: string;
  flag: string;
}

/** Per-result AI summary capability (zjsearch_ai): HMAC request token + the
    configured model label.  Absent from globals when the feature is off or
    unconfigured — the results UI hides its chips entirely then. */
export interface AiCapability {
  tk: string;
  model: string;
  /** the interactive session's launch viewport (engine WINDOW) -- the
      takeover's coordinate-math fallback; frames carry their own dims */
  vw?: string;
  vh?: string;
}

export type DirectAnswerData =
  | { kind: "hash"; algo: string; digest: string }
  | { kind: "stats"; func: string; args: string; result: string }
  | { kind: "time"; zone?: string; time: string; abbr?: string }
  | { kind: "self"; label: string; value: string }
  | { kind: "value"; value: string; swatch?: string }
  | {
      kind: "unit_conversion";
      from_value: string;
      from_unit: string;
      to_value: string;
      to_unit: string;
      units: UnitEntry[];
    }
  | { kind: "tor_check"; status: "error" | "not_tor" | "using_tor"; ip?: string; nodes?: string };

export type AnswerData =
  | {
      template: "answer/legacy.html";
      answer: string;
      /** upstream answer engine tag ("plugin: self_info" …); empty when the
          answer has no engine */
      engine: string;
      url: string;
      /** structured payload emitted by the special-query plugins (hash,
          statistics, time zone, self-info, random); themes render from this
          instead of parsing the localized *answer* text */
      data?: DirectAnswerData;
    }
  | {
      template: "answer/translations.html";
      engine: string;
      url: string;
      translations: TranslationItem[];
    }
  | {
      template: "answer/weather.html";
      engine: string;
      service: string;
      url: string;
      current: WeatherItem;
      forecasts: WeatherItem[];
    }
  | {
      template: "answer/stock.html";
      answer: string;
      engine: string;
      url: string;
      /** quote payload from the stock_quote plugin (eastmoney): the sparkline
          series is intraday 5-minute closes, newest last */
      data: StockAnswerPayload;
    };

interface SuggestionItem {
  q: string;
  title: string;
}

interface TranslationItem {
  text: string;
  transliteration: string;
  examples: string[];
  definitions: string[];
  synonyms: string[];
}
