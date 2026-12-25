import { cn } from "../../styles/cn.ts";
import { heatColor } from "./series.ts";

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

/** HeatmapChart: the value grid — solid `CHART_HEAT` sequential ramp on
 *  token `rounded-xs` cells (no double opacity dimming), native `<table>`
 *  semantics with an sr-only `<caption>` (no conflicting `role="img"`). */
export function HeatmapChart({ rows, columns, values, className, label }: HeatmapChartProps) {
  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="border-collapse">
        <caption className="sr-only">{label}</caption>
        <thead>
          <tr>
            <th />
            {columns.map((column) => (
              <th className="px-0.5 pb-1 font-mono text-micro font-normal text-ink-3" key={column}>
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={row}>
              <th className="pe-2 text-end font-mono text-micro font-normal text-ink-3" scope="row">
                {row}
              </th>
              {columns.map((_, ci) => {
                const v = values[ri]?.[ci] ?? 0;
                return (
                  <td key={`cell-${ri}-${ci}`} className="p-px">
                    <div
                      className="size-5 rounded-xs"
                      style={{ background: heatColor(v) }}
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
