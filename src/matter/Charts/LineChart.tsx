import { useMemo, useState } from "react";
import { cn } from "../../styles/index.ts";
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

/** LineChart: the multi-series polyline over axes — CHART_SERIES ladder
 *  strokes, hover crosshair naming every series value at the point (the
 *  hover state paints the dots and a mono value pill). */
export function LineChart({ series, labels, domain, className, label }: LineChartProps) {
  const [hover, setHover] = useState<number | null>(null);
  const all = series.flatMap((s) => s.values);
  const scale = useMemo(() => makeChartScale(all, domain), [all, domain]);
  const points = series[0]?.values.length ?? 0;
  const xPct = (idx: number) => (points < 2 ? 0 : (idx / (points - 1)) * 100);
  const showLabel = (i: number) =>
    !labels || labels.length <= 8 || i % Math.ceil(labels.length / 8) === 0 || i === labels.length - 1;
  return (
    <div className={cn("min-w-0", className)}>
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
            const pct = ((event.clientX - rect.left) / rect.width) * (points - 1);
            setHover(Math.max(0, Math.min(points - 1, Math.round(pct))));
          }}
        >
          {/* hairline gridlines (quartiles) */}
          {[0, 25, 50, 75].map((y) => (
            <line
              key={y}
              stroke="var(--line)"
              strokeDasharray="2 3"
              strokeWidth="0.5"
              vectorEffect="non-scaling-stroke"
              x1="0"
              x2="100"
              y1={y + 8}
              y2={y + 8}
            />
          ))}
          <line
            stroke="var(--line)"
            strokeWidth="0.75"
            vectorEffect="non-scaling-stroke"
            x1="0"
            x2="100"
            y1="98"
            y2="98"
          />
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
            <g>
              <line
                stroke="var(--ink-3)"
                strokeWidth="0.5"
                vectorEffect="non-scaling-stroke"
                x1={xPct(hover)}
                x2={xPct(hover)}
                y1="2"
                y2="98"
              />
              {series.map((s, si) => (
                <circle
                  cx={xPct(hover)}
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
            className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 rounded-md border border-line bg-surface px-2 py-1 shadow-pop"
            style={{ left: `${xPct(hover)}%` }}
          >
            <p className="font-mono text-[10px] text-ink-3">{labels[hover]}</p>
            {series.map((s) => (
              <p className="text-xs tabular-nums text-ink" key={s.name}>
                {s.name}: {s.values[hover]}
              </p>
            ))}
          </div>
        ) : null}
      </div>
      {labels ? (
        <div className="mt-1 flex justify-between font-mono text-[10px] text-ink-3">
          {labels.map((l, i) => (showLabel(i) ? <span key={`${l}-${i}`}>{l}</span> : <span key={`${l}-${i}`} />))}
        </div>
      ) : null}
    </div>
  );
}
