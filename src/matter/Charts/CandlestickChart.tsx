import { cn } from "../../styles/index.ts";

export interface Candle {
  /** Period label (date) */
  time: string;
  open: number;
  close: number;
  high: number;
  low: number;
}

export interface CandlestickChartProps {
  candles: readonly Candle[];
  className?: string;
  label: string;
}

/** CandlestickChart: the OHLC bars — up days gold (accent-strong), down
 *  days ink-hairline, wicks riding the same domain. Deterministic layout,
 *  hover names OHLC. The market face. */
export function CandlestickChart({ candles, className, label }: CandlestickChartProps) {
  if (candles.length === 0) return null;
  const highs = candles.map((c) => c.high);
  const lows = candles.map((c) => c.low);
  const max = Math.max(...highs);
  const min = Math.min(...lows);
  const span = max - min || 1;
  const y = (v: number) => 4 + (1 - (v - min) / span) * 88;
  const slot = 100 / candles.length;
  const bodyW = Math.max(slot * 0.55, 0.8);
  return (
    <svg
      aria-label={label}
      className={cn("h-56 w-full", className)}
      preserveAspectRatio="none"
      role="img"
      viewBox="0 0 100 100"
    >
      {[0, 25, 50, 75].map((gy) => (
        <line
          key={gy}
          stroke="var(--line)"
          strokeDasharray="2 3"
          strokeWidth="0.5"
          vectorEffect="non-scaling-stroke"
          x1="0"
          x2="100"
          y1={gy + 6}
          y2={gy + 6}
        />
      ))}
      {candles.map((c, i) => {
        const up = c.close >= c.open;
        const x = i * slot + slot / 2;
        const top = y(Math.max(c.open, c.close));
        const bottom = y(Math.min(c.open, c.close));
        return (
          <g key={c.time}>
            <line
              stroke={up ? "var(--accent)" : "var(--ink-3)"}
              strokeWidth="0.75"
              vectorEffect="non-scaling-stroke"
              x1={x}
              x2={x}
              y1={y(c.high)}
              y2={y(c.low)}
            />
            <rect
              fill={up ? "var(--accent-strong)" : "var(--surface)"}
              height={Math.max(bottom - top, 0.6)}
              stroke={up ? "none" : "var(--ink-3)"}
              strokeWidth={up ? 0 : 0.5}
              vectorEffect="non-scaling-stroke"
              width={bodyW}
              x={x - bodyW / 2}
              y={top}
            >
              <title>{`${c.time} · O ${c.open} H ${c.high} L ${c.low} C ${c.close}`}</title>
            </rect>
          </g>
        );
      })}
    </svg>
  );
}
