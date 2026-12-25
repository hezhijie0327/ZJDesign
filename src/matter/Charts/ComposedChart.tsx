import { cn } from "../../styles/cn.ts";
import { ChartGrid } from "./ChartGrid.tsx";
import { Legend } from "./Legend.tsx";
import { CHART_SERIES } from "./series.ts";

export interface ComposedChartProps {
  labels: readonly string[];
  /** Bar series (drawn first, the ground) */
  bars: readonly { name: string; values: number[] }[];
  /** Line series (drawn over the bars) */
  lines: readonly { name: string; values: number[] }[];
  className?: string;
  label: string;
}

/** ComposedChart: grouped bars as the ground, lines over them on ONE shared
 *  linear y-domain (`0..max` mapped to `98..10`) and category-center x for
 *  lines so lines sit over their bar groups. Single y axis, never two scales. */
export function ComposedChart({ labels, bars, lines, className, label }: ComposedChartProps) {
  const all = [...bars.flatMap((s) => s.values), ...lines.flatMap((s) => s.values)];
  const max = Math.max(1, ...all);
  const yOf = (v: number) => 98 - (Math.max(0, v) / max) * 88;
  const points = labels.length;
  const groupSlot = 100 / Math.max(points, 1);
  const groupW = groupSlot * 0.72;
  const nBars = Math.max(bars.length, 1);
  const barSlotW = groupW / nBars;
  const xCenter = (i: number) => (points < 1 ? 0 : i * groupSlot + groupSlot / 2);

  const legendItems = [
    ...bars.map((s, si) => ({ label: s.name, color: CHART_SERIES[si % CHART_SERIES.length] })),
    ...lines.map((s, si) => ({
      label: s.name,
      color: CHART_SERIES[(si + bars.length) % CHART_SERIES.length],
    })),
  ];

  return (
    <div className={cn("min-w-0", className)}>
      {legendItems.length > 1 ? <Legend className="mb-2" items={legendItems} /> : null}
      <svg aria-label={label} className="h-56 w-full" preserveAspectRatio="none" role="img" viewBox="0 0 100 100">
        <ChartGrid baselineY={98} />
        {bars.map((s, si) =>
          s.values.slice(0, points || s.values.length).map((v, i) => {
            const y = yOf(v);
            return (
              <rect
                fill={CHART_SERIES[si % CHART_SERIES.length]}
                height={Math.max(98 - y, v > 0 ? 0.6 : 0)}
                key={`${s.name}-${i}`}
                opacity="0.7"
                width={Math.max(barSlotW - 0.8, 0.4)}
                x={i * groupSlot + (groupSlot - groupW) / 2 + si * barSlotW}
                y={y}
              >
                <title>{`${labels[i] ?? i} · ${s.name}: ${v}`}</title>
              </rect>
            );
          }),
        )}
        {lines.map((s, si) => (
          <polyline
            fill="none"
            key={s.name}
            points={s.values.map((v, i) => `${xCenter(i).toFixed(2)},${yOf(v).toFixed(2)}`).join(" ")}
            stroke={CHART_SERIES[(si + bars.length) % CHART_SERIES.length]}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {labels.length > 0 ? (
        <div className="mt-1 flex gap-1 font-mono text-xs text-ink-3">
          {labels.map((l, i) => (
            <span className="min-w-0 flex-1 truncate text-center" key={`${l}-${i}`}>
              {l}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
