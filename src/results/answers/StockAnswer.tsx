// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** Stock quote card (stock_quote plugin, eastmoney data), DDG/Yahoo style:
    name + exchange:ticker header, price hero, range pills (1D..MAX), a chart
    with y/x axes, a hover/focus crosshair with a data tooltip (date/OHLC/volume),
    prev-close reference and a last-price tag, plus a statistics grid.
    Red/green follows the locale convention: zh-CN reads red = up / green =
    down, international markets read the opposite. */

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useId, useState } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { CopyButton } from "../../elements/CopyButton/CopyButton.tsx";
import { asAiTranslate, useZjLocale, useZjT } from "../../i18n/context.tsx";
import { RangeLine } from "../../matter/Charts/RangeLine.tsx";
import { SegmentLine } from "../../matter/Charts/SegmentLine.tsx";
import { makeChartScale } from "../../matter/Charts/series.ts";
import { cn } from "../../styles/cn.ts";
import { PANEL, PRESS } from "../../styles/fragments.ts";
import { COPY_REVEAL } from "../CopyValueRow.tsx";
import type { AiTranslate, AnswerData, StockAnswerPayload, StockSeries } from "../types.ts";
import {
  ANSWER_META_GRID,
  ANSWER_META_ITEM,
  ANSWER_META_LABEL,
  ANSWER_META_VALUE,
  ANSWER_SIZE_SPECS,
  answerSizeTier,
} from "./answerStyles.ts";

type RangeKey = "1D" | "5D" | "1M" | "YTD" | "1Y" | "5Y" | "MAX";

const RANGES: RangeKey[] = ["1D", "5D", "1M", "YTD", "1Y", "5Y", "MAX"];

function fmtNum(value: number, locale: string): string {
  try {
    return new Intl.NumberFormat(locale || "en", { maximumFractionDigits: 2 }).format(value);
  } catch {
    return new Intl.NumberFormat("en", { maximumFractionDigits: 2 }).format(value);
  }
}

function fmtCompact(value: number, locale: string): string {
  try {
    return new Intl.NumberFormat(locale || "en", { notation: "compact", maximumFractionDigits: 2 }).format(value);
  } catch {
    return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 2 }).format(value);
  }
}

function rangeLabel(range: RangeKey, t: AiTranslate): string {
  const keys: Record<RangeKey, Parameters<typeof t>[0]> = {
    "1D": "range_1d",
    "5D": "range_5d",
    "1M": "range_1m",
    YTD: "range_ytd",
    "1Y": "range_1y",
    "5Y": "range_5y",
    MAX: "range_max",
  };
  return t(keys[range]);
}

function xAxisLabels(labels: string[]): string[] {
  const n = labels.length;
  if (n <= 5) {
    return labels;
  }
  return [0, 1, 2, 3, 4].map((k) => labels[Math.round((k / 4) * (n - 1))] ?? "");
}

export function StockAnswer({
  answer,
  compact = false,
}: {
  answer: Extract<AnswerData, { template: "answer/stock.html" }>;
  compact?: boolean;
}) {
  const t = useZjT();
  const tier = answerSizeTier("stock", compact);
  const spec = ANSWER_SIZE_SPECS[tier];
  const smTier = tier === "sm";
  const { locale } = useZjLocale();
  const redUp = locale.startsWith("zh");
  const d: StockAnswerPayload = answer.data;
  // render-boundary hardening: a malformed/partial payload must degrade to
  // a readable card, never take the whole results page down (the streamed
  // contract's fail-safe)
  const change = d.change ?? 0;
  const changePercent = d.change_percent ?? 0;
  const price = d.price ?? 0;
  const ranges: StockAnswerPayload["ranges"] = d.ranges ?? {};
  const up = change >= 0;
  const bullText = redUp ? "text-danger" : "text-ok";
  const bearText = redUp ? "text-ok" : "text-danger";
  const bullStroke = redUp ? "stroke-danger" : "stroke-ok";
  const bearStroke = redUp ? "stroke-ok" : "stroke-danger";
  const bullArea = redUp ? "fill-danger-soft" : "fill-ok-soft";
  const bearArea = redUp ? "fill-ok-soft" : "fill-danger-soft";
  const tone = up ? bullText : bearText;
  const sign = up ? "+" : "";
  const fmtChange = change.toFixed(2);
  const fmtChangePercent = changePercent.toFixed(2);

  const availableRanges = RANGES.filter((key) => (ranges[key]?.candles.length ?? 0) > 1);
  const [range, setRange] = useState<RangeKey>(() => availableRanges[0] ?? "1D");
  const [hover, setHover] = useState<number | null>(null);
  const active: StockSeries = ranges[range] ?? ranges[availableRanges[0] ?? "1D"] ?? { labels: [], candles: [] };
  const candles = active.candles;
  const closes = candles.map((c) => c[3]);
  const hoverClose = hover !== null ? closes[hover] : undefined;
  const scale = makeChartScale(closes, range === "1D" ? [d.previous_close ?? change] : []);
  const tooltipId = useId();

  const rawStats = [
    [t("stat_open"), d.open, "num"],
    [t("stat_high"), d.high, "num"],
    [t("stat_low"), d.low, "num"],
    [t("stat_prev_close"), d.previous_close, "num"],
    [t("stat_52w_high"), d.week52_high, "num"],
    [t("stat_52w_low"), d.week52_low, "num"],
    [t("stat_pe"), d.pe, "num"],
    [t("stat_mcap"), d.market_cap, "compact"],
    [t("stat_avg_volume"), d.avg_volume, "compact"],
  ] as Array<[string, number | null, "num" | "compact"]>;
  const stats = rawStats
    .filter((entry): entry is [string, number, "num" | "compact"] => entry[1] !== null && entry[1] !== undefined)
    .map(([label, value, style]) => ({
      label,
      value: style === "compact" ? fmtCompact(value, locale) : fmtNum(value, locale),
    }));

  const onChartKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (candles.length === 0) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      event.stopPropagation();
      const step = event.key === "ArrowLeft" ? -1 : 1;
      setHover((current) => {
        const base = current ?? (step > 0 ? 0 : candles.length - 1);
        return Math.max(0, Math.min(candles.length - 1, base + (current === null ? 0 : step)));
      });
      return;
    }
    if (event.key === "Home") {
      event.preventDefault();
      setHover(0);
      return;
    }
    if (event.key === "End") {
      event.preventDefault();
      setHover(candles.length - 1);
      return;
    }
    if (event.key === "Escape") {
      setHover(null);
    }
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className={smTier ? "flex flex-1 flex-col justify-between" : "flex min-h-0 flex-1 flex-col"}>
        {/* header: company name primary, exchange:ticker as the quiet identity */}
        <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-lg font-semibold text-ink">{d.name}</h3>
          <span className="font-mono text-sm text-ink-2">
            {d.exchange}:{d.symbol}
          </span>
        </div>
        {!compact && d.as_of_date ? (
          <p className="mt-0.5 text-xs text-ink-3">
            {t("stock_asof")} {d.as_of_date}
            {d.as_of_time ? ` · ${d.as_of_time}` : ""}
          </p>
        ) : null}

        {/* price hero: price + currency on the left, change on the right */}
        <div className={cn("flex flex-wrap items-center justify-between gap-x-3 gap-y-1", smTier ? "" : "mt-2")}>
          <div className="flex items-center gap-2">
            <div className="group inline-flex items-center gap-1.5">
              <span className={cn("font-semibold tabular-nums text-ink", spec.hero)}>{d.price ?? "–"}</span>
              <span className={cn(COPY_REVEAL, "inline-flex shrink-0")}>
                <CopyButton
                  className="shrink-0"
                  feedback="toast"
                  size="sm"
                  toastText={t("copied")}
                  value={d.price === undefined || d.price === null ? "" : String(d.price)}
                />
              </span>
            </div>
            <span className="text-sm text-ink-3">{d.currency}</span>
          </div>
          <span className={cn("inline-flex items-center gap-0.5 text-sm font-medium tabular-nums", tone)}>
            {up ? <ArrowUpRight className="size-4" /> : <ArrowDownRight className="size-4" />}
            {sign}
            {fmtChange} ({sign}
            {fmtChangePercent}%)
          </span>
        </div>

        {/* range selector: native <button aria-pressed> selection pills */}
        {!compact && Object.keys(ranges).length > 0 ? (
          <div className="mt-3 flex shrink-0 flex-wrap gap-1.5">
            {RANGES.filter((key) => (ranges[key]?.candles.length ?? 0) > 1).map((key) => (
              <Button
                aria-pressed={key === range}
                className={cn(
                  "min-h-7 rounded-full px-3 text-control",
                  PRESS,
                  key === range
                    ? "bg-accent-strong font-medium text-accent-contrast"
                    : "bg-surface-2 text-ink-2 hover:text-ink",
                )}
                key={key}
                onClick={() => {
                  setRange(key);
                  setHover(null);
                }}
                variant="bare"
              >
                {rangeLabel(key, asAiTranslate(t))}
              </Button>
            ))}
          </div>
        ) : null}

        {/* chart with hover + keyboard crosshair */}
        {!compact && candles.length > 0 ? (
          <div className="mt-3 flex min-h-0 flex-1 flex-col">
            <div
              role="slider"
              aria-label={d.name}
              aria-valuemin={0}
              aria-valuemax={Math.max(0, candles.length - 1)}
              aria-valuenow={hover ?? Math.max(0, candles.length - 1)}
              aria-valuetext={
                hover !== null ? `${active.labels[hover] ?? ""} ${fmtNum(hoverClose ?? price, locale)}` : undefined
              }
              aria-describedby={hover !== null && candles[hover] ? tooltipId : undefined}
              tabIndex={0}
              className="relative min-h-20 flex-1 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-accent/30"
              onKeyDown={onChartKeyDown}
              onPointerLeave={() => {
                setHover(null);
              }}
              onPointerMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = rect.width > 0 ? (e.clientX - rect.left) / rect.width : 0;
                setHover(Math.max(0, Math.min(candles.length - 1, Math.round(ratio * (candles.length - 1)))));
              }}
            >
              <div aria-hidden="true" className="absolute inset-0 flex flex-col justify-between">
                {[0, 1, 2].map((row) => (
                  <div aria-hidden="true" className="border-t border-line/40" key={row} />
                ))}
              </div>
              {range === "1D" ? (
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 border-t border-dashed border-ink-3/60"
                  style={{ top: `${scale.yPct(d.previous_close ?? change)}%` }}
                />
              ) : null}
              {range === "1D" ? (
                <SegmentLine
                  bearStroke={bearStroke}
                  bullStroke={bullStroke}
                  reference={d.previous_close ?? change}
                  series={closes}
                />
              ) : (
                <RangeLine
                  areaClass={up ? bullArea : bearArea}
                  series={closes}
                  strokeClass={up ? bullStroke : bearStroke}
                />
              )}
              {/* crosshair + marker dot */}
              {hover !== null && hoverClose !== undefined ? (
                <>
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 border-s border-dashed border-ink-3/60 transition-[left] dur-fast ease-standard"
                    style={{ left: `${scale.xPct(hover)}%` }}
                  />
                  <div
                    aria-hidden="true"
                    className={cn(
                      "absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-line bg-surface transition-[left,top] dur-fast ease-standard",
                      tone,
                    )}
                    style={{ left: `${scale.xPct(hover)}%`, top: `${scale.yPct(hoverClose)}%` }}
                  />
                </>
              ) : null}
              {/* y labels */}
              {closes.length > 1 ? (
                <>
                  <span
                    aria-hidden="true"
                    className="absolute end-0 top-0 -translate-y-1/2 rounded bg-surface px-1 text-xs text-ink-3"
                  >
                    {fmtNum(Math.max(...closes), "en")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 end-0 translate-y-1/2 rounded bg-surface px-1 text-xs text-ink-3"
                  >
                    {fmtNum(Math.min(...closes), "en")}
                  </span>
                </>
              ) : null}
              {/* price tag: hovered close, else the last one */}
              <div
                className="absolute end-0 -translate-y-1/2 transition-[top] dur-fast ease-standard"
                style={{ top: `${scale.yPct(hoverClose ?? d.price)}%` }}
              >
                <span
                  className={cn(
                    "rounded border border-line bg-surface px-1 py-0.5 text-xs font-medium tabular-nums",
                    hover !== null && hoverClose !== undefined ? tone : "text-ink",
                  )}
                >
                  {fmtNum(hoverClose ?? price, "en")}
                </span>
              </div>
              {/* crosshair tooltip on the PANEL opaque card fragment */}
              {hover !== null && candles[hover] ? (
                <div
                  className={cn(
                    PANEL,
                    "pointer-events-none absolute top-1 z-10 w-44 animate-fade-in p-2 text-xs",
                    scale.xPct(hover) > 55 ? "right-1/2 mr-3" : "left-1/2 ml-3",
                  )}
                  id={tooltipId}
                  role="tooltip"
                >
                  <div className="mb-1 font-medium text-ink">{active.labels[hover]}</div>
                  <TooltipRow label={t("tip_close")} value={fmtNum(candles[hover][3], locale)} />
                  <TooltipRow label={t("tip_open")} value={fmtNum(candles[hover][0], locale)} />
                  <TooltipRow label={t("tip_high")} value={fmtNum(candles[hover][1], locale)} />
                  <TooltipRow label={t("tip_low")} value={fmtNum(candles[hover][2], locale)} />
                  <TooltipRow label={t("tip_volume")} value={fmtCompact(candles[hover][4], locale)} />
                </div>
              ) : null}
            </div>
            {/* x axis labels: five evenly spaced bars */}
            <div aria-hidden="true" className="mt-1 flex shrink-0 justify-between text-xs text-ink-3">
              {xAxisLabels(active.labels).map((label, index) => (
                <span key={index}>{label}</span>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {/* statistics ledger: bottom-pinned footer outside the scroll body */}
      {smTier || stats.length === 0 ? null : (
        <dl className={cn(ANSWER_META_GRID, "shrink-0 gap-y-1 pt-3")}>
          {stats.map((item) => (
            <div className={ANSWER_META_ITEM} key={item.label}>
              <dt className={ANSWER_META_LABEL}>{item.label}</dt>
              <dd className={ANSWER_META_VALUE}>{item.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

function TooltipRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className="text-ink-3">{label}</span>
      <span className="tabular-nums text-ink">{value}</span>
    </div>
  );
}
