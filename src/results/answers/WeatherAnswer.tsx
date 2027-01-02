// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { MapPin, Sun } from "lucide-react";

import { Image } from "../../atoms/Image/Image.tsx";
import { Tag } from "../../atoms/Tag/Tag.tsx";
import { asAiTranslate, useZjT } from "../../i18n/context.tsx";
import { capitalize } from "../../lib/format.ts";
import { weekdayKey } from "../../lib/weekdays.ts";
import { RangeLine } from "../../matter/Charts/RangeLine.tsx";
import { makeChartScale } from "../../matter/Charts/series.ts";
import { cn } from "../../styles/cn.ts";
import { CHIP_TOUCH, SCROLLBAR_NONE } from "../../styles/fragments.ts";
import { CopyValueRow } from "../CopyValueRow.tsx";
import { InlineCapChips } from "../InlineCapChips.tsx";
import type { AiTranslate, AnswerData, WeatherItem } from "../types.ts";
import {
  ANSWER_META_GRID,
  ANSWER_META_ITEM,
  ANSWER_META_LABEL,
  ANSWER_META_VALUE,
  ANSWER_META_VALUE_SM,
  ANSWER_SIZE_SPECS,
  answerSizeTier,
} from "./answerStyles.ts";

const MAX_SOURCES_SHOWN = 3;

/** zh labels ride the i18n catalogs (weather_cond_*); other locales render
    the prettified condition id. The package catalog carries the keys —
    a key miss falls back to the prettified form. */
function conditionLabel(condition: string, t: AiTranslate): string {
  const key = `weather_cond_${condition.replace(/ /g, "_")}`;
  const label = t(key);
  return label === key ? capitalize(condition) : label;
}

/** The server datetime is location wall-clock (no offset): HH:mm is a plain
    substring, the weekday comes from the date part. */
function formatSlotTime(item: WeatherItem): string {
  if (!item.datetime_iso) {
    return "";
  }
  return item.datetime_iso.slice(11, 16);
}

function formatWeekday(item: WeatherItem, t: AiTranslate): string {
  /** Weekday labels ride the shared catalog key table so the theme owns the
      language (not raw browser Intl locale). Malformed dates fall back to ISO. */
  const fallback = item.date_iso ?? "";
  if (!item.datetime_iso) {
    return fallback;
  }
  const key = weekdayKey(item.datetime_iso);
  return (key ? t(key) : "") || fallback;
}

/** Hourly temperature trend: composes the family `RangeLine` chart and the
    shared `makeChartScale` projection (same architecture as StockAnswer) —
    never a hand-rolled SVG path with bespoke pixel math. Labels sit at exact
    projected coordinates (`i % 3`), and `RangeLine` scales to the fixed card
    width without a horizontal scroll track. */
function WeatherTrend({ forecasts }: { forecasts: WeatherItem[] }) {
  const t = asAiTranslate(useZjT());
  const slots = forecasts.slice(0, 24);
  if (slots.length < 3) {
    return null;
  }
  const temps = slots.map((f) => f.temp_c);
  const scale = makeChartScale(temps);
  const marks = slots.flatMap((slot, i) =>
    i % 3 === 0
      ? [
          {
            key: slot.datetime_iso ?? `${i}`,
            time: formatSlotTime(slot),
            temp: Math.round(slot.temp_c),
            x: scale.xPct(i),
            y: scale.yPct(slot.temp_c),
          },
        ]
      : [],
  );
  return (
    <div aria-label={t("weather_trend")} className="mt-4 px-4" role="img">
      <div className="relative h-20">
        <RangeLine areaClass="fill-accent-soft" series={temps} strokeClass="stroke-accent-strong" />
        {marks.map((m) => (
          <span
            className="absolute -translate-x-1/2 -translate-y-full pb-1 text-micro font-semibold text-ink tabular-nums"
            key={m.key}
            style={{ left: `${m.x}%`, top: `${m.y}%` }}
          >
            {m.temp}°
          </span>
        ))}
      </div>
      <div className="relative mt-1 h-4">
        {marks.map((m) => (
          <span
            className="absolute -translate-x-1/2 text-micro text-ink-3 tabular-nums"
            key={m.key}
            style={{ left: `${m.x}%` }}
          >
            {m.time}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Daily strip grouped from the hourly slots: weekday, mid-day symbol and
    the day's high/low temperature (Google weather style). */
function WeatherDaily({ forecasts }: { forecasts: WeatherItem[] }) {
  const t = asAiTranslate(useZjT());
  const days: Array<{
    date: string;
    weekday: string;
    symbol: string;
    hi: number;
    lo: number;
    bestHour: number;
  }> = [];
  const byDate = new Map<string, (typeof days)[number]>();
  for (const f of forecasts) {
    if (!f.date_iso) {
      continue;
    }
    let day = byDate.get(f.date_iso);
    if (!day) {
      day = {
        date: f.date_iso,
        weekday: formatWeekday(f, t),
        symbol: f.symbol,
        hi: f.temp_c,
        lo: f.temp_c,
        bestHour: f.hour ?? 12,
      };
      byDate.set(f.date_iso, day);
      days.push(day);
      continue;
    }
    if (f.temp_c > day.hi) {
      day.hi = f.temp_c;
    }
    if (f.temp_c < day.lo) {
      day.lo = f.temp_c;
    }
    const hour = f.hour ?? 12;
    if (f.symbol && Math.abs(hour - 13) < Math.abs(day.bestHour - 13)) {
      day.bestHour = hour;
      day.symbol = f.symbol;
    }
  }
  if (days.length < 2) {
    return null;
  }
  return (
    <div className={cn("mt-4 flex gap-2 overflow-x-auto pb-1", SCROLLBAR_NONE)}>
      {days.map((day, index) => (
        <div
          className={cn(
            "min-w-20 flex-1 rounded-field border px-2 py-2.5 text-center",
            index === 0 ? "border-accent-strong/30 bg-accent-soft" : "border-line bg-surface",
          )}
          key={day.date}
        >
          <p className="text-xs font-medium text-ink">{day.weekday}</p>
          {day.symbol ? (
            <Image
              alt=""
              className="mx-auto mt-1.5 size-8"
              fallback={<Sun aria-hidden="true" className="size-6 text-ink-3" />}
              fallbackClassName="mx-auto mt-1.5 size-8 bg-transparent text-ink-3"
              src={day.symbol}
            />
          ) : null}
          <p className="mt-1.5 whitespace-nowrap text-xs">
            <span className="font-semibold text-ink">{Math.round(day.hi)}°</span>{" "}
            <span className="text-ink-3">{Math.round(day.lo)}°</span>
          </p>
        </div>
      ))}
    </div>
  );
}

export function WeatherAnswer({
  answer,
  sources,
  compact = false,
}: {
  answer: Extract<AnswerData, { template: "answer/weather.html" }>;
  sources: Array<{ service: string; url: string }>;
  compact?: boolean;
}) {
  const t = asAiTranslate(useZjT());
  const current = answer.current;
  const tier = answerSizeTier("weather", compact);
  const spec = ANSWER_SIZE_SPECS[tier];
  const heroC = Math.round(current.temp_c);
  const heroF = Math.round(current.temp_f);
  const meta: Array<[string, string]> = [];
  if (current.feels_like !== undefined) {
    meta.push([t("feels_like"), `${Math.round(current.feels_like)} °C`]);
  }
  if (current.wind) {
    meta.push([
      t("wind"),
      current.wind_speed !== undefined ? `${current.wind} ${Math.round(current.wind_speed)} km/h` : current.wind,
    ]);
  }
  if (current.humidity !== undefined) {
    meta.push([t("humidity"), `${Math.round(current.humidity)}%`]);
  }
  if (current.pressure !== undefined) {
    meta.push([t("pressure"), `${Math.round(current.pressure)} hPa`]);
  }

  // `sm` two-band compact template: band 1 = location (left) + condition (right),
  // band 2 = hero temperature (left) + compact 2x2 meta (right). Fills width.
  if (tier === "sm") {
    return (
      <div className="flex min-h-0 flex-1 flex-col justify-between">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <p className="flex min-w-0 items-center gap-1.5 truncate text-sm font-medium text-ink">
            <MapPin className="size-3.5 shrink-0 text-ink-3" />
            {current.location_name}
          </p>
          <span className="shrink-0 text-xs text-ink-2">{conditionLabel(current.condition, t)}</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <CopyValueRow className="items-center" value={`${heroC} °C`} toastText={t("copied")}>
            <p className="flex items-start gap-2">
              <span className={cn("font-semibold leading-none text-ink", spec.hero)}>
                {heroC}
                <span className="ms-0.5 align-top text-sm font-medium text-ink-3">°C</span>
              </span>
              <span className="mt-0.5 text-xs text-ink-3">{heroF} °F</span>
            </p>
          </CopyValueRow>
          {meta.length > 0 ? (
            <dl className={cn(ANSWER_META_GRID, "shrink-0 gap-x-4 gap-y-1")}>
              {meta.map(([label, value]) => (
                <div className={ANSWER_META_ITEM} key={label}>
                  <dt className={ANSWER_META_LABEL}>{label}</dt>
                  <dd className={ANSWER_META_VALUE_SM}>{value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
    );
  }

  // `lg` rich template: hero + RangeLine trend + daily strip on top, source chips pinned bottom.
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex min-h-0 flex-1 flex-col justify-between">
        <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4 sm:items-center">
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-sm font-medium text-ink">
              <MapPin className="size-3.5 shrink-0 text-ink-3" />
              {current.location_name}
            </p>
            <div className="mt-2 flex items-center gap-4">
              {current.symbol ? (
                <Image
                  alt=""
                  className="size-16"
                  fallback={<Sun aria-hidden="true" className="size-10 text-accent" />}
                  fallbackClassName="size-16 bg-transparent text-ink-3"
                  fit="contain"
                  src={current.symbol}
                />
              ) : null}
              <div>
                <CopyValueRow value={`${heroC} °C`} toastText={t("copied")}>
                  <p className="flex items-start gap-2">
                    <span className={cn("font-semibold leading-none text-ink", spec.hero)}>
                      {heroC}
                      <span className="ms-0.5 align-top text-lg font-medium text-ink-3">°C</span>
                    </span>
                    <span className="mt-1 border-s border-line ps-2 text-sm text-ink-3">{heroF} °F</span>
                  </p>
                </CopyValueRow>
                <p className="mt-2 text-sm text-ink-2">{conditionLabel(current.condition, t)}</p>
              </div>
            </div>
          </div>
          {meta.length === 0 ? null : (
            <dl className={cn(ANSWER_META_GRID, "w-full sm:w-auto")}>
              {meta.map(([label, value]) => (
                <div className={ANSWER_META_ITEM} key={label}>
                  <dt className={ANSWER_META_LABEL}>{label}</dt>
                  <dd className={cn(ANSWER_META_VALUE, "whitespace-nowrap")}>{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <WeatherTrend forecasts={answer.forecasts} />
        <WeatherDaily forecasts={answer.forecasts} />
      </div>
      {sources.length > 0 ? (
        <div className="shrink-0 pt-3">
          <InlineCapChips
            cap={MAX_SOURCES_SHOWN}
            className="gap-x-2 gap-y-1 text-ink-3"
            items={sources}
            renderItem={(source) =>
              source.url ? (
                <a
                  className={cn(CHIP_TOUCH, "text-ink-2 dur-fast ease-standard hover:text-ink")}
                  href={source.url}
                  rel="noreferrer"
                  target="_blank"
                >
                  {source.service}
                </a>
              ) : (
                <Tag size="xs">{source.service}</Tag>
              )
            }
            title={sources.map((source) => source.service).join(", ")}
          />
        </div>
      ) : null}
    </div>
  );
}
