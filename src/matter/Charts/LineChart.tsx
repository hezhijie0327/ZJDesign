import { useMemo, useState } from "react";
import { cn } from "../../styles/cn.ts";
import { ChartGrid } from "./ChartGrid.tsx";
import { Legend } from "./Legend.tsx";
import { CHART_SERIES, makeChartScale } from "./series.ts";

export interface LineSeries {
  /** The series name (tooltip / legend) */
  name: string;
  values: number[];
}

export interface LineChartProps {
  /** One or more named series (multi-series rides the CHART_SERIES ladder) */
  series: readonly LineSeries[];
  /** X labels (one per point; sparse rendering when dense) */
  labels?: readonly string[];
  /** Extra values joining the vertical domain (a reference line) */
  domain?: number[];
  className?: string;
  /** Accessible label */
  label: string;
}

const LINE_GRID_TICKS: readonly number[] = [8, 33, 58, 83];

/** LineChart: the multi-series polyline over axes — CHART_SERIES ladder
 *  strokes, hover crosshair naming every series value at the point, and
 *  `<Legend>` automatically for multi-series charts. */
export function LineChart({ series, labels, domain, className, label }: LineChartProps) {
  const [hover, setHover] = useState<number | null>(null);
  const scale = useMemo(() => {
    const all = series.flatMap((s) => s.values);
    return makeChartScale(all, domain);
  }, [series, domain]);
  const points = series[0]?.values.length ?? 0;
  const xPct = (idx: number) => (points < 2 ? 0 : (idx / (points - 1)) * 100);
  const showLabel = (i: number) =>
    !labels || labels.length <= 8 || i % Math.ceil(labels.length / 8) === 0 || i === labels.length - 1;
  return (
    <div className={cn("min-w-0", className)}>
      {series.length > 1 ? (
        <Legend
          className="mb-2"
          items={series.map((s, si) => ({
            label: s.name,
            color: CHART_SERIES[si % CHART_SERIES.length],
          }))}
        />
      ) : null}
      <div className="relative">
        <svg
          aria-label={label}
          className="h-56 w-full"
          role="img"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          onPointerLeave={() => setHover(null)}
          onPointerMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            if (rect.width <= 0 || points <= 1) {
              setHover(points > 0 ? 0 : null);
              return;
            }
            const pct = ((event.clientX - rect.left) / rect.width) * (points - 1);
            setHover(Math.max(0, Math.min(points - 1, Math.round(pct))));
          }}
        >
          <ChartGrid baselineY={98} ticks={LINE_GRID_TICKS} />
          {series.map((s, si) => {
            const pts = s.values.map((v, i) => `${xPct(i).toFixed(2)},${scale.yPct(v).toFixed(2)}`).join(" ");
            return (
              <polyline
                fill="none"
                key={s.name}
                points={pts}
                stroke={CHART_SERIES[si % CHART_SERIES.length]}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
          {hover !== null && hover < points ? (
            <g
              className="transition-transform dur-fast ease-standard"
              style={{ transform: `translateX(${xPct(hover)}px)` }}
            >
              <line
                stroke="var(--ink-3)"
                strokeWidth="0.5"
                vectorEffect="non-scaling-stroke"
                x1={0}
                x2={0}
                y1="2"
                y2="98"
              />
              {series.map((s, si) => (
                <circle
                  cx={0}
                  cy={scale.yPct(s.values[hover] ?? 0)}
                  fill={CHART_SERIES[si % CHART_SERIES.length]}
                  key={s.name}
                  r="1.4"
                  stroke="var(--surface)"
                  strokeWidth="0.5"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>
          ) : null}
        </svg>
        {hover !== null && labels?.[hover] ? (
          <div
            className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 rounded-md border border-line bg-surface px-2 py-1 shadow-pop transition-[left] dur-fast ease-standard"
            style={{ left: `${xPct(hover)}%` }}
          >
            <p className="font-mono text-micro text-ink-3">{labels[hover]}</p>
            {series.map((s) => (
              <p className="text-xs tabular-nums text-ink" key={s.name}>
                {s.name}: {s.values[hover]}
              </p>
            ))}
          </div>
        ) : null}
      </div>
      {labels ? (
        <div className="mt-1 flex justify-between font-mono text-xs text-ink-3">
          {labels.map((l, i) => (showLabel(i) ? <span key={`${l}-${i}`}>{l}</span> : <span key={`${l}-${i}`} />))}
        </div>
      ) : null}
    </div>
  );
}
