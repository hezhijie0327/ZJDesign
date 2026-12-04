import { cn } from "../../styles/index.ts";
import { CHART_SERIES } from "./series.ts";

export interface BenchmarkEntry {
  /** The compared item (model, provider…) */
  name: string;
  values: number[];
}

export interface BenchmarkColumnChartProps {
  /** Column-group captions (benchmark suites) */
  columns: readonly string[];
  entries: readonly BenchmarkEntry[];
  className?: string;
  label: string;
}

/** BenchmarkColumnChart: the grouped column comparison — one group per
 *  suite, one bar per entry, CHART_SERIES faces. The who-scores-what face. */
export function BenchmarkColumnChart({ columns, entries, className, label }: BenchmarkColumnChartProps) {
  const max = Math.max(1, ...entries.flatMap((e) => e.values));
  return (
    <div aria-label={label} className={cn("space-y-2", className)} role="img">
      <div className="flex h-44 items-end gap-1">
        {columns.map((column, ci) => (
          <div
            className="flex h-full min-w-0 flex-1 items-end justify-center gap-1 border-s border-line/60 first:border-s-0"
            key={column}
          >
            {entries.map((entry, ei) => {
              const v = entry.values[ci] ?? 0;
              return (
                <div
                  className="w-full max-w-4 rounded-t-md"
                  key={entry.name}
                  style={{ background: CHART_SERIES[ei % CHART_SERIES.length], height: `${(v / max) * 92}%` }}
                  title={`${entry.name} · ${column}: ${v}`}
                />
              );
            })}
          </div>
        ))}
      </div>
      <div className="flex">
        {columns.map((column) => (
          <span className="min-w-0 flex-1 truncate text-center font-mono text-[10px] text-ink-3" key={column}>
            {column}
          </span>
        ))}
      </div>
      <ul className="flex flex-wrap gap-x-3 gap-y-1 pt-1">
        {entries.map((entry, ei) => (
          <li className="flex items-center gap-1.5 text-xs text-ink-2" key={entry.name}>
            <span
              aria-hidden="true"
              className="inline-block size-2.5 rounded-full"
              style={{ background: CHART_SERIES[ei % CHART_SERIES.length] }}
            />
            {entry.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export interface BenchmarkRankingChartProps {
  /** Ranked entries (best first — or reversed:false for ascending) */
  entries: readonly { name: string; value: number }[];
  /** Unit suffix (pts, %) */
  unit?: string;
  className?: string;
  label: string;
}

/** BenchmarkRankingChart: the leaderboard — name left, bar to the value,
 *  mono score right, rank numeral in the gutter. The ordered-score face. */
export function BenchmarkRankingChart({ entries, unit, className, label }: BenchmarkRankingChartProps) {
  const max = Math.max(1, ...entries.map((e) => e.value));
  return (
    <ol aria-label={label} className={cn("space-y-1.5", className)} role="img">
      {entries.map((entry, i) => (
        <li className="flex items-center gap-3" key={entry.name}>
          <span className="w-6 shrink-0 text-right font-mono text-[10px] text-ink-3">{i + 1}</span>
          <span className="w-28 shrink-0 truncate text-xs text-ink-2">{entry.name}</span>
          <div className="h-4 min-w-0 flex-1 rounded bg-surface-2">
            <div
              className="h-full rounded bg-accent-strong"
              style={{ width: `${(entry.value / max) * 100}%`, opacity: 1 - i * 0.08 }}
            />
          </div>
          <span className="w-14 shrink-0 text-right font-mono text-xs tabular-nums text-ink">
            {entry.value}
            {unit ? <span className="text-ink-3">{unit}</span> : null}
          </span>
        </li>
      ))}
    </ol>
  );
}

export interface BenchmarkScatterChartProps {
  /** One dot per entry: x = the first metric, y = the second */
  entries: readonly { name: string; x: number; y: number }[];
  xLabel?: string;
  yLabel?: string;
  className?: string;
  label: string;
}

/** BenchmarkScatterChart: cost-vs-quality dots with hover names — the
 *  trade-off plane for picking a model. */
export function BenchmarkScatterChart({ entries, xLabel, yLabel, className, label }: BenchmarkScatterChartProps) {
  const xs = entries.map((e) => e.x);
  const ys = entries.map((e) => e.y);
  const xMin = Math.min(...xs);
  const xSpan = Math.max(...xs) - xMin || 1;
  const yMin = Math.min(...ys);
  const ySpan = Math.max(...ys) - yMin || 1;
  return (
    <svg aria-label={label} className={cn("h-56 w-full", className)} role="img" viewBox="0 0 100 100">
      <line stroke="var(--line)" strokeWidth="0.75" vectorEffect="non-scaling-stroke" x1="2" x2="98" y1="94" y2="94" />
      <line stroke="var(--line)" strokeWidth="0.75" vectorEffect="non-scaling-stroke" x1="2" x2="2" y1="6" y2="94" />
      {entries.map((entry) => (
        <circle
          cx={4 + ((entry.x - xMin) / xSpan) * 92}
          cy={92 - ((entry.y - yMin) / ySpan) * 86}
          fill="var(--accent-strong)"
          fillOpacity="0.85"
          key={entry.name}
          r="1.8"
        >
          <title>{`${entry.name}: (${entry.x}, ${entry.y})`}</title>
        </circle>
      ))}
      {xLabel ? (
        <text fill="var(--ink-3)" fontSize="4" textAnchor="end" x="98" y="99">
          {xLabel}
        </text>
      ) : null}
      {yLabel ? (
        <text fill="var(--ink-3)" fontSize="4" x="3" y="5">
          {yLabel}
        </text>
      ) : null}
    </svg>
  );
}
