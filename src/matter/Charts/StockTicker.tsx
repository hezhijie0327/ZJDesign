import { TrendingDown, TrendingUp } from "lucide-react";

import { cn } from "../../styles/index.ts";

export interface TickerRow {
  /** Ticker symbol */
  symbol: string;
  price: number;
  /** Fractional change (0.0124 = +1.24%) */
  change: number;
}

export interface StockTickerProps {
  rows: readonly TickerRow[];
  /** Vertical scroll of rows (default false — single wrapping row) */
  stacked?: boolean;
  className?: string;
  label: string;
}

/** StockTicker: the market strip — symbol, price, change with the
 *  up/down glyph and ok/danger tint. One wrapping row by default. */
export function StockTicker({ rows, stacked, className, label }: StockTickerProps) {
  if (stacked) {
    return (
      <div aria-label={label} className={cn("divide-y divide-line/60", className)} role="table">
        {rows.map((row) => (
          <div className="flex items-center justify-between py-1.5" key={row.symbol}>
            <TickerRowView row={row} />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div aria-label={label} className={cn("flex flex-wrap items-center gap-x-5 gap-y-1.5", className)} role="table">
      {rows.map((row) => (
        <TickerRowView key={row.symbol} row={row} />
      ))}
    </div>
  );
}

function TickerRowView({ row }: { row: TickerRow }) {
  const up = row.change >= 0;
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs">
      <span className="font-medium text-ink">{row.symbol}</span>
      <span className="tabular-nums text-ink-2">{row.price}</span>
      <span className={cn("inline-flex items-center gap-0.5 tabular-nums", up ? "text-ok" : "text-danger")}>
        {up ? (
          <TrendingUp aria-hidden="true" className="size-3" />
        ) : (
          <TrendingDown aria-hidden="true" className="size-3" />
        )}
        {up ? "+" : ""}
        {(row.change * 100).toFixed(2)}%
      </span>
    </span>
  );
}
