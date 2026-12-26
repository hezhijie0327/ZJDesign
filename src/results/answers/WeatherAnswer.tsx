// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { MapPin, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Image } from "../../atoms/Image/Image.tsx";
import { Tag } from "../../atoms/Tag/Tag.tsx";
import { asAiTranslate, useZjT } from "../../i18n/context.tsx";
import { capitalize } from "../../lib/format.ts";
import { weekdayKey } from "../../lib/weekdays.ts";
import { cn } from "../../styles/cn.ts";
import { CHIP_TOUCH, SCROLLBAR_NONE } from "../../styles/fragments.ts";
import { CopyValueRow } from "../CopyValueRow.tsx";
import { InlineCapChips } from "../InlineCapChips.tsx";
import type { AiTranslate, AnswerData, WeatherItem } from "../types.ts";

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

/** SVG temperature trend over the next hourly slots (accent area line with
    temp / time labels every third slot), horizontally scrollable. */
function WeatherTrend({ forecasts }: { forecasts: WeatherItem[] }) {
  const t = asAiTranslate(useZjT());
  const slots = forecasts.slice(0, 24);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [trackWidth, setTrackWidth] = useState(0);
  useEffect(() => {
    const el = trackRef.current;
    if (!el) {
      return;
    }
    const measure = () => setTrackWidth(el.clientWidth);
    measure();
    if (typeof ResizeObserver === "undefined") {
      return;
    }
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  if (slots.length < 3) {
    return null;
  }
  const step = trackWidth > 0 ? Math.max(38, trackWidth / slots.length) : 38;
  const top = 22;
  const chartH = 46;
  const height = top + chartH + 22;
  const vals = slots.map((f) => f.temp_c);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const span = max - min || 1;
  const points = slots.map((f, i) => ({
    x: i * step + step / 2,
    y: top + chartH * (1 - (f.temp_c - min) / span),
  }));
  const line = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const endX = (points.length - 1) * step + step / 2;
  const area = `${line} L${endX.toFixed(1)} ${top + chartH} L${(step / 2).toFixed(1)} ${top + chartH} Z`;
  const labels: Array<{ x: number; y: number; temp: number; time: string }> = [];
  points.forEach((p, i) => {
    const slot = slots[i];
    if (slot && i % 3 === 0) {
      labels.push({ x: p.x, y: p.y, temp: slot.temp_c, time: formatSlotTime(slot) });
    }
  });
  return (
    <div className={cn("mt-4 overflow-x-auto pb-1", SCROLLBAR_NONE)} ref={trackRef}>
      <svg className="block" height={height} role="img" width={slots.length * step}>
        <title>{t("weather_trend")}</title>
        <path className="fill-accent-soft" d={area} />
        <path className="stroke-accent-strong" d={line} fill="none" strokeLinecap="round" strokeWidth={2} />
        {labels.map((label) => (
          <g key={label.x}>
            <text className="fill-ink text-micro font-semibold" textAnchor="middle" x={label.x} y={label.y - 7}>
              {Math.round(label.temp)}°
            </text>
            <text className="fill-ink-3 text-micro" textAnchor="middle" x={label.x} y={top + chartH + 14}>
              {label.time}
            </text>
          </g>
        ))}
      </svg>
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
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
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
                  <span className={cn("font-semibold leading-none text-ink", compact ? "text-2xl" : "text-4xl")}>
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
        {compact || meta.length === 0 ? null : (
          <dl className="grid w-full grid-cols-2 gap-x-6 gap-y-2 sm:w-auto sm:text-end">
            {meta.map(([label, value]) => (
              <div className="flex min-w-0 flex-wrap items-baseline gap-x-2" key={label}>
                <dt className="text-xs text-ink-3">{label}</dt>
                <dd className="whitespace-nowrap text-xs font-medium text-ink tabular-nums sm:text-sm">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      {compact ? null : (
        <>
          <WeatherTrend forecasts={answer.forecasts} />
          <WeatherDaily forecasts={answer.forecasts} />
        </>
      )}
      {!compact && sources.length > 0 ? (
        <InlineCapChips
          cap={MAX_SOURCES_SHOWN}
          className="mt-2 gap-x-2 gap-y-1 text-ink-3"
          items={sources}
          renderItem={(source) =>
            source.url ? (
              <a
                className={cn(CHIP_TOUCH, "text-ink-2 transition-colors hover:text-ink")}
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
      ) : null}
    </div>
  );
}
