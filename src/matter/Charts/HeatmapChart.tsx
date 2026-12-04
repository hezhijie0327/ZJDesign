import { cn } from "../../styles/index.ts";

export interface HeatmapChartProps {
  /** Row labels */
  rows: readonly string[];
  /** Column labels */
  columns: readonly string[];
  /** Cell values 0–1 normalized (the caller owns the scale) */
  values: readonly (readonly number[])[] | readonly number[][];
  className?: string;
  label: string;
}

/** HeatmapChart: the value grid — cell intensity rides the accent ladder
 *  (soft → strong), row/column labels mono. The density matrix face. */
export function HeatmapChart({ rows, columns, values, className, label }: HeatmapChartProps) {
  return (
    <div className={cn("overflow-x-auto", className)}>
      <table aria-label={label} className="border-collapse" role="img">
        <thead>
          <tr>
            <th />
            {columns.map((column) => (
              <th className="px-0.5 pb-1 font-mono text-[10px] font-normal text-ink-3" key={column}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={row}>
              <th className="pe-2 text-right font-mono text-[10px] font-normal text-ink-3">{row}</th>
              {columns.map((_, ci) => {
                const v = values[ri]?.[ci] ?? 0;
                return (
                  <td key={ci} className="p-[1px]">
                    <div
                      className="size-5 rounded-[3px]"
                      style={{
                        background: `color-mix(in oklab, var(--accent-strong) ${Math.round(v * 100)}%, var(--accent-soft))`,
                        opacity: 0.35 + v * 0.65,
                      }}
                      title={`${row} × ${columns[ci]}: ${(v * 100).toFixed(0)}%`}
                    />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
