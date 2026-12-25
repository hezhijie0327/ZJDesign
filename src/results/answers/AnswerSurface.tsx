import type {
  AnswerData,
  DirectAnswerData,
  StockAnswerPayload,
  StockSeries,
  UnitEntry,
  WeatherItem,
} from "../types.ts";
import { ConnectivityAnswer } from "./ConnectivityAnswer.tsx";
import { GeneralAnswer } from "./GeneralAnswer.tsx";
import { HashAnswer } from "./HashAnswer.tsx";
import { StatsAnswer } from "./StatsAnswer.tsx";
import { StockAnswer } from "./StockAnswer.tsx";
import { TimeAnswer } from "./TimeAnswer.tsx";
import { TranslationsAnswer } from "./TranslationsAnswer.tsx";
import { UnitConverterAnswer } from "./UnitConverterAnswer.tsx";
import { ValueAnswer } from "./ValueAnswer.tsx";
import { WeatherAnswer } from "./WeatherAnswer.tsx";

/** The wire shape both AI surfaces receive (research rows and the overview
    context): the plugin's kind, its text and its structured payload. */
export interface AnswerSurfaceData {
  kind?: string;
  text: string;
  data?: Record<string, unknown>;
  /** the plugin/engine label from the `direct_answers` lane (or the source's
      engine chip) — shown in the card header */
  engine?: string;
  url?: string;
}

type ConnectivityData = Extract<DirectAnswerData, { kind: "tor_check" | "self" }>;
type TranslationAnswer = Extract<AnswerData, { template: "answer/translations.html" }>;
type WeatherAnswerWire = Extract<AnswerData, { template: "answer/weather.html" }>;
type StockAnswerWire = Extract<AnswerData, { template: "answer/stock.html" }>;
type TranslationEntry = TranslationAnswer["translations"][number];

/** Internal discriminated union mapping each wire `kind` to the exact typed
 *  payload of its concrete answer component — built once by pure coercion
 *  helpers so the render switch below needs ZERO `as never` casts. */
type NormalizedAnswer =
  | { kind: "tor_check" | "self"; data: ConnectivityData }
  | { kind: "hash"; data: Extract<DirectAnswerData, { kind: "hash" }> }
  | { kind: "stats"; data: Extract<DirectAnswerData, { kind: "stats" }> }
  | { kind: "time"; data: Extract<DirectAnswerData, { kind: "time" }> }
  | { kind: "value"; data: Extract<DirectAnswerData, { kind: "value" }> }
  | { kind: "unit_conversion"; data: Extract<DirectAnswerData, { kind: "unit_conversion" }> }
  | { kind: "weather"; answer: WeatherAnswerWire }
  | { kind: "stock"; answer: StockAnswerWire }
  | { kind: "translations"; answer: TranslationAnswer }
  | { kind: "general" };

function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : {};
}

function str(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : value === undefined || value === null ? fallback : String(value);
}

function optStr(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function num(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function optNum(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function strList(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function torStatus(value: unknown): "error" | "not_tor" | "using_tor" {
  return value === "error" || value === "using_tor" ? value : "not_tor";
}

function toUnitEntries(value: unknown): UnitEntry[] {
  if (!Array.isArray(value)) return [];
  return value.map((raw) => {
    const r = asRecord(raw);
    const toSi = typeof r.to_si === "number" && Number.isFinite(r.to_si) ? r.to_si : undefined;
    return {
      symbol: str(r.symbol),
      to_si: toSi,
      ...(typeof r.special === "boolean" ? { special: r.special } : {}),
    };
  });
}

function toWeatherItem(value: unknown): WeatherItem | null {
  const r = asRecord(value);
  if (typeof r.temp_c !== "number" && !r.location_name && !r.condition) {
    return null;
  }
  const item: WeatherItem = {
    summary: str(r.summary),
    symbol: str(r.symbol),
    location_name: str(r.location_name),
    condition: str(r.condition),
    temp_c: num(r.temp_c),
    temp_f: num(r.temp_f),
  };
  if (optStr(r.datetime_iso)) item.datetime_iso = optStr(r.datetime_iso);
  if (optStr(r.timezone)) item.timezone = optStr(r.timezone);
  if (optStr(r.date_iso)) item.date_iso = optStr(r.date_iso);
  if (typeof r.hour === "number") item.hour = r.hour;
  if (typeof r.feels_like === "number") item.feels_like = r.feels_like;
  if (optStr(r.wind)) item.wind = optStr(r.wind);
  if (typeof r.wind_speed === "number") item.wind_speed = r.wind_speed;
  if (typeof r.pressure === "number") item.pressure = r.pressure;
  if (typeof r.humidity === "number") item.humidity = r.humidity;
  return item;
}

function toTranslations(value: unknown): TranslationEntry[] {
  if (!Array.isArray(value)) return [];
  return value.map((raw) => {
    const r = asRecord(raw);
    return {
      text: str(r.text),
      transliteration: str(r.transliteration),
      examples: strList(r.examples),
      definitions: strList(r.definitions),
      synonyms: strList(r.synonyms),
    };
  });
}

function toStockRanges(value: unknown): Record<string, StockSeries> {
  const out: Record<string, StockSeries> = {};
  for (const [key, raw] of Object.entries(asRecord(value))) {
    const r = asRecord(raw);
    const candles: StockSeries["candles"] = [];
    if (Array.isArray(r.candles)) {
      for (const bar of r.candles) {
        if (!Array.isArray(bar) || bar.length < 5) continue;
        candles.push([num(bar[0]), num(bar[1]), num(bar[2]), num(bar[3]), num(bar[4])]);
      }
    }
    out[key] = { labels: strList(r.labels), candles };
  }
  return out;
}

function toStockBounds(value: unknown): Record<string, [string, string]> {
  const out: Record<string, [string, string]> = {};
  for (const [key, raw] of Object.entries(asRecord(value))) {
    if (!Array.isArray(raw) || raw.length < 2) continue;
    out[key] = [str(raw[0]), str(raw[1])];
  }
  return out;
}

function toStockPayload(value: unknown): StockAnswerPayload {
  const r = asRecord(value);
  return {
    kind: "stock",
    symbol: str(r.symbol),
    name: str(r.name),
    market: str(r.market),
    exchange: str(r.exchange),
    currency: str(r.currency),
    price: num(r.price),
    previous_close: num(r.previous_close),
    change: num(r.change),
    change_percent: num(r.change_percent),
    open: optNum(r.open),
    high: optNum(r.high),
    low: optNum(r.low),
    pe: optNum(r.pe),
    market_cap: optNum(r.market_cap),
    week52_high: optNum(r.week52_high),
    week52_low: optNum(r.week52_low),
    avg_volume: optNum(r.avg_volume),
    as_of_date: str(r.as_of_date),
    as_of_time: str(r.as_of_time),
    ranges: toStockRanges(r.ranges),
    range_bounds: toStockBounds(r.range_bounds),
  };
}

function normalizeAnswer(answer: AnswerSurfaceData): NormalizedAnswer {
  const data = answer.data;
  if (!data) {
    return { kind: "general" };
  }
  const kind = answer.kind ?? (typeof data.kind === "string" ? data.kind : "");
  switch (kind) {
    case "tor_check":
      return {
        kind: "tor_check",
        data: { kind: "tor_check", status: torStatus(data.status), ip: optStr(data.ip), nodes: optStr(data.nodes) },
      };
    case "self":
      return { kind: "self", data: { kind: "self", label: str(data.label), value: str(data.value) } };
    case "hash":
      return { kind: "hash", data: { kind: "hash", algo: str(data.algo), digest: str(data.digest) } };
    case "stats":
      return {
        kind: "stats",
        data: { kind: "stats", func: str(data.func), args: str(data.args), result: str(data.result) },
      };
    case "time":
      return {
        kind: "time",
        data: { kind: "time", zone: optStr(data.zone), time: str(data.time, answer.text), abbr: optStr(data.abbr) },
      };
    case "value":
      return {
        kind: "value",
        data: { kind: "value", value: str(data.value, answer.text), swatch: optStr(data.swatch) },
      };
    case "unit_conversion":
      return {
        kind: "unit_conversion",
        data: {
          kind: "unit_conversion",
          from_value: str(data.from_value),
          from_unit: str(data.from_unit),
          to_value: str(data.to_value),
          to_unit: str(data.to_unit),
          units: toUnitEntries(data.units),
        },
      };
    case "weather": {
      const current = toWeatherItem(data.current);
      if (!current) return { kind: "general" };
      const forecasts = (Array.isArray(data.forecasts) ? data.forecasts : [])
        .map(toWeatherItem)
        .filter((item): item is WeatherItem => item !== null);
      return {
        kind: "weather",
        answer: {
          template: "answer/weather.html",
          current,
          forecasts,
          engine: answer.engine ?? "",
          service: str(data.service),
          url: answer.url ?? "",
        },
      };
    }
    case "stock":
      return {
        kind: "stock",
        answer: {
          template: "answer/stock.html",
          answer: answer.text,
          engine: answer.engine ?? "",
          url: answer.url ?? "",
          data: toStockPayload(data),
        },
      };
    case "translations":
      return {
        kind: "translations",
        answer: {
          template: "answer/translations.html",
          engine: answer.engine ?? "",
          translations: toTranslations(data.translations),
          url: answer.url ?? "",
        },
      };
    default:
      return { kind: "general" };
  }
}

/** One entry point for every direct answer on every surface: the classic
    page draws it at `card` size, the AI rows at `compact` size — same
    component, same payload, only the layout differs. A payload the theme
    has no surface for falls back to the general text. Frame is owned by the
    caller's card (`Answers` highlight / `DirectAnswerCard`); leaves draw
    their inner `ANSWER_CELL` or widget body only. */
export function AnswerSurface({ answer, compact = false }: { answer: AnswerSurfaceData; compact?: boolean }) {
  const node = normalizeAnswer(answer);
  switch (node.kind) {
    case "tor_check":
    case "self":
      return <ConnectivityAnswer compact={compact} data={node.data} />;
    case "hash":
      return <HashAnswer compact={compact} data={node.data} />;
    case "stats":
      return <StatsAnswer compact={compact} data={node.data} />;
    case "time":
      return <TimeAnswer compact={compact} data={node.data} />;
    case "value":
      return <ValueAnswer compact={compact} data={node.data} />;
    case "unit_conversion":
      return <UnitConverterAnswer compact={compact} data={node.data} />;
    case "weather":
      return <WeatherAnswer answer={node.answer} compact={compact} sources={[]} />;
    case "stock":
      return <StockAnswer answer={node.answer} compact={compact} />;
    case "translations":
      return <TranslationsAnswer answer={node.answer} compact={compact} />;
    default:
      return <GeneralAnswer compact={compact} text={answer.text} url={answer.url} />;
  }
}
