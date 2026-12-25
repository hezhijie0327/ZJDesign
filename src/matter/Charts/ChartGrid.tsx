export interface ChartGridProps {
  /** Horizontal dashed quartile/guide y positions (0..100 viewBox units) */
  ticks?: readonly number[];
  /** Solid baseline axis y position (omitted when not wanted) */
  baselineY?: number;
  x1?: number;
  x2?: number;
}

const DEFAULT_TICKS: readonly number[] = [0, 25, 50, 75];

/** Shared SVG quartile dashed grid + baseline lines (one block for all
 *  cartesian plots instead of per-chart copies). */
export function ChartGrid({ ticks = DEFAULT_TICKS, baselineY, x1 = 0, x2 = 100 }: ChartGridProps) {
  return (
    <g>
      {ticks.map((y) => (
        <line
          key={y}
          stroke="var(--line)"
          strokeDasharray="2 3"
          strokeWidth="0.5"
          vectorEffect="non-scaling-stroke"
          x1={x1}
          x2={x2}
          y1={y}
          y2={y}
        />
      ))}
      {baselineY !== undefined ? (
        <line
          stroke="var(--line)"
          strokeWidth="0.75"
          vectorEffect="non-scaling-stroke"
          x1={x1}
          x2={x2}
          y1={baselineY}
          y2={baselineY}
        />
      ) : null}
    </g>
  );
}
