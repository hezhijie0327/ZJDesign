// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { weekdayKey } from "../../ai/weekdays.ts";
import { CapChip } from "../../elements/CapList/CapChip.tsx";
import { ClickToCopy } from "../../elements/CopyButton/CopyButton.tsx";
import { useCapExpand } from "../../hooks/index.ts";
import { asAiTranslate, useZjT } from "../../i18n/index.ts";
import { capitalize } from "../../lib/format.ts";
import { CHIP_HOVER, CHIP_TOUCH, cn, SCROLLBAR_NONE } from "../../styles/index.ts";
import type { AiTranslate, AnswerData, WeatherItem } from "../types.ts";

const MAX_SOURCES_SHOWN = 3;

/** zh labels ride the i18n catalogs (weather_cond_*); other locales render
    the prettified condition id.  The package catalog carries the keys —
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
  /** The daily strip's weekday rides the shared catalog table
      (lib/weekdays.ts, the same doctrine as conditionLabel): the theme
      owns the language, not Intl.  A malformed date falls back to the
      ISO form. */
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
  // THE CHART FILLS THE CARD when the slots fit: a wide answer card must
  // not bunch a short timeline on the left; a dense one keeps the 38px
  // floor and scrolls.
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
    <div className={`mt-4 overflow-x-auto pb-1 ${SCROLLBAR_NONE}`} ref={trackRef}>
      <svg className="block" height={height} role="img" width={slots.length * step}>
        <title>{t("weather_trend")}</title>
        <path className="fill-accent/15" d={area} />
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
    <div className={`mt-4 flex gap-2 overflow-x-auto pb-1 ${SCROLLBAR_NONE}`}>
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
            <img
              alt=""
              className="mx-auto mt-1.5 size-8"
              decoding="async"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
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
  // same cap-and-expand contract as EnginesLine: 3 pills + "+N"
  const {
    expanded: sourcesExpanded,
    toggle: toggleSources,
    hidden: hiddenSources,
  } = useCapExpand(sources.length, MAX_SOURCES_SHOWN);
  const shownSources = sourcesExpanded ? sources : sources.slice(0, MAX_SOURCES_SHOWN);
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
      <p className="flex items-center gap-1.5 text-sm font-medium text-ink">
        <MapPin className="size-3.5 shrink-0 text-ink-3" />
        {current.location_name}
      </p>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-10 gap-y-3">
        <div className="flex items-center gap-4">
          {current.symbol ? (
            <img
              alt=""
              className="size-16"
              decoding="async"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
              src={current.symbol}
            />
          ) : null}
          <div>
            <ClickToCopy feedback="toast" toastText={t("copied")} value={`${heroC} °C`}>
              <p className="flex items-start gap-2">
                <span className={`font-semibold leading-none text-ink ${compact ? "text-2xl" : "text-4xl"}`}>
                  {heroC}
                  <span className="ms-0.5 align-top text-lg font-medium text-ink-3">°C</span>
                </span>
                <span className="mt-1 border-s border-line ps-2 text-sm text-ink-3">{heroF} °F</span>
              </p>
            </ClickToCopy>
            <p className="mt-2 text-sm text-ink-2">{conditionLabel(current.condition, t)}</p>
          </div>
        </div>
        {compact ? null : (
          <dl className="grid grid-cols-2 gap-x-10 gap-y-1 text-xs">
            {meta.map(([label, value]) => (
              <div key={label}>
                <span className="text-ink-3">{label}: </span>
                <span className="font-medium text-ink">{value}</span>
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
        <div className="mt-2 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-3">
          {shownSources.map((source) =>
            source.url ? (
              <a
                className={`${CHIP_TOUCH} ${CHIP_HOVER} text-ink-2`}
                href={source.url}
                key={source.service}
                rel="noreferrer"
                target="_blank"
              >
                {source.service}
              </a>
            ) : (
              <span className={CHIP_TOUCH} key={source.service}>
                {source.service}
              </span>
            ),
          )}
          <CapChip
            className={`${CHIP_TOUCH} ${CHIP_HOVER}`}
            expanded={sourcesExpanded}
            hidden={hiddenSources}
            onToggle={toggleSources}
            title={sources.map((source) => source.service).join(", ")}
          />
        </div>
      ) : null}
    </div>
  );
}
