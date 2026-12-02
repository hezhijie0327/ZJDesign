import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

export interface SparklineProps {
  /** Numeric series (svg polyline, 0..100 viewBox) */
  data: number[];
  className?: string;
  /** Accessible label (the trend it shows) */
  label: string;
}

/** Minimal svg sparkline for dashboard tiles — no chart library, token
 *  stroke, scales the series into the 0..100 box. */
export function Sparkline({ data, label, className }: SparklineProps) {
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const span = max - min || 1;
  const step = 100 / Math.max(data.length - 1, 1);
  const points = data.map((v, i) => `${i * step},${100 - ((v - min) / span) * 90 - 5}`).join(" ");
  return (
    <svg
      aria-label={label}
      className={cn("h-12 w-full", className)}
      preserveAspectRatio="none"
      role="img"
      viewBox="0 0 100 100"
    >
      <polyline
        fill="none"
        points={points}
        stroke="var(--accent)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export interface BarListProps {
  /** Ordered bars: label + normalized 0..1 weight */
  items: Array<{ label: string; weight: number }>;
  className?: string;
}

/** Minimal bar list (label + token bar): the dashboard list rhythm without
 *  a chart library. */
export function BarList({ items, className }: BarListProps) {
  const max = Math.max(...items.map((i) => i.weight), 0.000001);
  return (
    <ul className={cn("space-y-2", className)}>
      {items.map((item) => (
        <li className="flex items-center gap-3 text-sm" key={item.label}>
          <span className="w-32 shrink-0 truncate text-ink-2">{item.label}</span>
          <span className="h-4 min-w-0 flex-1 overflow-hidden rounded-full bg-surface-2">
            <span
              className="block h-full rounded-full bg-accent-strong transition-[width]"
              style={{ width: `${(item.weight / max) * 100}%` }}
            />
          </span>
          <span className="w-12 shrink-0 text-end font-mono text-xs tabular-nums text-ink-3">
            {item.weight.toLocaleString()}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** The series ramp: the family gold ladder on the light tier and the same
 *  tokens' dark adaptations — segments stay distinguishable in every
 *  palette without a color input. */
export const CHART_SERIES = [
  "var(--accent-strong)",
  "var(--accent)",
  "var(--accent-soft)",
  "var(--ink-3)",
  "var(--line)",
] as const;

export interface StatCardProps {
  /** The headline number, preformatted (11,235 / 3.4GB / 99.2%) */
  value: string;
  label: string;
  /** Small glyph riding the label row (the metric's icon) */
  icon?: ReactNode;
  /** Period-over-period change, signed ("-12.4%" / "+8%") — colored by its
   *  own sign; positive reads ok, negative reads danger */
  delta?: string;
  /** The mini trend under the number (a sparkline baseline) */
  trend?: number[];
  /** Accessible label for the trend (defaults to the label text) */
  trendLabel?: string;
  className?: string;
}

/** The dashboard stat card (the AdGuard-Home rhythm, family-voiced):
 *  mono headline number over a quiet label, a signed delta, and the
 *  period's trend as a baseline strip. One card per metric; four of them
 *  make a dashboard's first row. */
export function StatCard({ value, label, icon, delta, trend, trendLabel, className }: StatCardProps) {
  const negative = delta?.trimStart().startsWith("-") ?? false;
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <p className="font-mono text-3xl font-semibold tabular-nums text-ink">{value}</p>
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-sm text-ink-2">{label}</span>
        {delta ? (
          <span className={cn("font-mono text-xs tabular-nums", negative ? "text-danger" : "text-ok")}>{delta}</span>
        ) : null}
      </div>
      {trend && trend.length > 1 ? <Sparkline data={trend} className="-mb-1 h-8" label={trendLabel ?? label} /> : null}
    </div>
  );
}

export interface DonutChartProps {
  /** Slices: label + value (share is computed); 0-value slices are dropped */
  data: Array<{ label: string; value: number }>;
  /** Center headline (the total, a ratio) — the ring's middle slot */
  centerValue?: string;
  /** Caption under the center value */
  centerLabel?: string;
  className?: string;
  /** Accessible label (what the chart shows) */
  label: string;
}

/** Minimal donut chart (token ring + inline legend): share-of-total at a
 *  glance — category mix, storage split, record-type distribution. Zero
 *  chart library; slices sit on a stroke-dasharray circle with the family
 *  gold ladder (CHART_SERIES). */
export function DonutChart({ data, centerValue, centerLabel, className, label }: DonutChartProps) {
  const slices = data.filter((d) => d.value > 0);
  const total = slices.reduce((sum, d) => sum + d.value, 0) || 1;
  // circumference 100 (r 15.9155 in a 42-box) — dasharray units ARE percent
  let offset = 25; // start at 12 o'clock (dasharray runs from 3 o'clock)
  const ring = slices.map((slice, i) => {
    const pct = (slice.value / total) * 100;
    const dash = `${pct} ${100 - pct}`;
    const dashoffset = offset;
    offset -= pct;
    return (
      <circle
        className="transition-all"
        strokeDashoffset={dashoffset}
        fill="none"
        key={slice.label}
        stroke={CHART_SERIES[i % CHART_SERIES.length]}
        strokeDasharray={dash}
        strokeWidth="6"
      >
        <title>{`${slice.label}: ${slice.value.toLocaleString()} (${pct.toFixed(1)}%)`}</title>
      </circle>
    );
  });
  return (
    <div className={cn("flex items-center gap-6", className)}>
      <div className="relative size-36 shrink-0" role="img" aria-label={label}>
        <svg role="presentation" viewBox="0 0 42 42">
          <circle cx="21" cy="21" fill="none" r="15.9155" stroke="var(--surface-2)" strokeWidth="6" />
          {ring}
        </svg>
        {centerValue ? (
          <div className="absolute inset-0 grid place-content-center text-center">
            <p className="font-mono text-lg font-semibold tabular-nums text-ink">{centerValue}</p>
            {centerLabel ? <p className="text-[11px] text-ink-3">{centerLabel}</p> : null}
          </div>
        ) : null}
      </div>
      <ul className="min-w-0 flex-1 space-y-1.5">
        {slices.map((slice, i) => {
          const pct = (slice.value / total) * 100;
          return (
            <li className="flex items-center gap-2 text-sm" key={slice.label}>
              <span
                aria-hidden="true"
                className="size-2.5 shrink-0 rounded-full"
                style={{ background: CHART_SERIES[i % CHART_SERIES.length] }}
              />
              <span className="min-w-0 flex-1 truncate text-ink-2">{slice.label}</span>
              <span className="font-mono text-xs tabular-nums text-ink">{slice.value.toLocaleString()}</span>
              <span className="w-11 text-end font-mono text-xs tabular-nums text-ink-3">{pct.toFixed(0)}%</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export interface PieChartProps {
  /** Slices: label + value (share is computed); 0-value slices are dropped */
  data: Array<{ label: string; value: number }>;
  className?: string;
  /** Accessible label (what the chart shows) */
  label: string;
}

/** Minimal pie chart (the donut's solid sibling): filled wedges from the
 *  center, same gold ladder and legend rhythm. */
export function PieChart({ data, className, label }: PieChartProps) {
  const slices = data.filter((d) => d.value > 0);
  const total = slices.reduce((sum, d) => sum + d.value, 0) || 1;
  const CX = 50;
  const CY = 50;
  const R = 42;
  let angle = -90; // 12 o'clock start, clockwise
  const wedges = slices.map((slice, i) => {
    const sweep = (slice.value / total) * 360;
    const a0 = (angle * Math.PI) / 180;
    const a1 = ((angle + sweep) * Math.PI) / 180;
    angle += sweep;
    const x0 = CX + R * Math.cos(a0);
    const y0 = CY + R * Math.sin(a0);
    const x1 = CX + R * Math.cos(a1);
    const y1 = CY + R * Math.sin(a1);
    const large = sweep > 180 ? 1 : 0;
    return (
      <path
        className="transition-all"
        d={`M ${CX} ${CY} L ${x0.toFixed(2)} ${y0.toFixed(2)} A ${R} ${R} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z`}
        fill={CHART_SERIES[i % CHART_SERIES.length]}
        key={slice.label}
      >
        <title>{`${slice.label}: ${slice.value.toLocaleString()} (${((slice.value / total) * 100).toFixed(1)}%)`}</title>
      </path>
    );
  });
  return (
    <div className={cn("flex items-center gap-6", className)}>
      <svg className="size-36 shrink-0" aria-label={label} role="img" viewBox="0 0 100 100">
        {wedges}
      </svg>
      <ul className="min-w-0 flex-1 space-y-1.5">
        {slices.map((slice, i) => {
          const pct = (slice.value / total) * 100;
          return (
            <li className="flex items-center gap-2 text-sm" key={slice.label}>
              <span
                aria-hidden="true"
                className="size-2.5 shrink-0 rounded-full"
                style={{ background: CHART_SERIES[i % CHART_SERIES.length] }}
              />
              <span className="min-w-0 flex-1 truncate text-ink-2">{slice.label}</span>
              <span className="font-mono text-xs tabular-nums text-ink">{slice.value.toLocaleString()}</span>
              <span className="w-11 text-end font-mono text-xs tabular-nums text-ink-3">{pct.toFixed(0)}%</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export interface AreaChartProps {
  /** Numeric series (svg area, 0..100 viewBox) */
  data: number[];
  className?: string;
  /** Accessible label (the trend it shows) */
  label: string;
}

/** Minimal area chart (the sparkline with a filled body): single-series
 *  trend over a bounded window — request volume, stream rate. The fill is
 *  the soft accent tier so the stroke stays legible on top. */
export function AreaChart({ data, label, className }: AreaChartProps) {
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const span = max - min || 1;
  const step = 100 / Math.max(data.length - 1, 1);
  const points = data.map((v, i) => `${(i * step).toFixed(2)},${(100 - ((v - min) / span) * 90 - 5).toFixed(2)}`);
  const area = `0,100 ${points.join(" ")} 100,100`;
  return (
    <svg
      aria-label={label}
      className={cn("h-12 w-full", className)}
      preserveAspectRatio="none"
      role="img"
      viewBox="0 0 100 100"
    >
      <polygon fill="var(--accent-soft)" points={area} />
      <polyline
        fill="none"
        points={points.join(" ")}
        stroke="var(--accent)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Shared 0–100 SVG projection for the overlay charts: min→max mapped with
 *  an 8% bleed so strokes and endpoint labels never clip. `extra` values
 *  join the domain (a reference line) so overlays and polylines agree on
 *  the vertical mapping. Exported so callers can align their own overlay
 *  layers (crosshairs, reference lines, tags) with the chart components. */
export function makeChartScale(values: number[], extra: number[] = []) {
  const all = [...values, ...extra];
  const min = Math.min(...all);
  const max = Math.max(...all);
  const span = max - min || 1;
  return {
    xPct: (idx: number) => (values.length < 2 ? 0 : (idx / (values.length - 1)) * 100),
    yPct: (value: number) => ((max + span * 0.08 - value) / (span * 1.16)) * 100,
  };
}

export interface SegmentLineProps {
  series: number[];
  /** The reference the segments color against */
  reference: number;
  /** Stroke classes per side; defaults to the family ok/danger tokens.
   *  Locale conventions that flip the reading (zh red-up) pass the classes
   *  swapped. */
  bullStroke?: string;
  bearStroke?: string;
  className?: string;
}

/** Segment line (Yahoo style): the series drawn as connected runs, stroked
 *  in the bullish class above the reference and the bearish one below —
 *  one line, two readings. Sits absolutely inside a positioned container
 *  (an overlay layer, like the grid lines behind it). */
export function SegmentLine({
  series,
  reference,
  bullStroke = "stroke-ok",
  bearStroke = "stroke-danger",
  className,
}: SegmentLineProps) {
  const { xPct, yPct } = makeChartScale(series, [reference]);

  const runs: Array<{ above: boolean; points: string[] }> = [];
  let current: { above: boolean; points: string[] } | null = null;
  series.forEach((v, i) => {
    const above = v >= reference;
    const point = `${xPct(i).toFixed(2)},${yPct(v).toFixed(2)}`;
    if (current && current.above === above) {
      current.points.push(point);
      return;
    }
    // start the new run from the previous run's last point so the line
    // stays connected across the reference
    const previous = current?.points[current.points.length - 1];
    current = { above, points: previous ? [previous, point] : [point] };
    runs.push(current);
  });

  // runs alternate above/below strictly, so the index IS the stable identity
  return (
    <svg
      aria-hidden="true"
      className={cn("absolute inset-0 h-full w-full", className)}
      preserveAspectRatio="none"
      viewBox="0 0 100 100"
    >
      {runs.map((run) => (
        <polyline
          className={run.above ? bullStroke : bearStroke}
          fill="none"
          key={run.points.join(" ")}
          points={run.points.join(" ")}
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

export interface RangeLineProps {
  series: number[];
  /** Stroke class for the line; default the family accent */
  strokeClass?: string;
  /** Fill class for the body under the line; default accent-soft */
  areaClass?: string;
  className?: string;
}

/** Range line: a single-tone area + stroke for one series over a bounded
 *  window (the multi-range view beside SegmentLine). Sits absolutely
 *  inside a positioned container. */
export function RangeLine({
  series,
  strokeClass = "stroke-accent",
  areaClass = "fill-accent-soft",
  className,
}: RangeLineProps) {
  const first = series[0];
  const last = series[series.length - 1];
  if (first === undefined || last === undefined || series.length < 2) {
    return null;
  }
  const { xPct, yPct } = makeChartScale(series);
  const line = series.map((v, i) => `${xPct(i).toFixed(2)},${yPct(v).toFixed(2)}`).join(" ");
  const firstY = yPct(first).toFixed(2);
  const lastY = yPct(last).toFixed(2);
  return (
    <svg
      aria-hidden="true"
      className={cn("absolute inset-0 h-full w-full", className)}
      preserveAspectRatio="none"
      viewBox="0 0 100 100"
    >
      <path className={areaClass} d={`M0 ${firstY} L${line} L100 ${lastY} L100 100 L0 100 Z`} />
      <polyline className={strokeClass} fill="none" points={line} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
