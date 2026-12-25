import { cn } from "../../styles/cn.ts";

export interface ScatterPlotDot {
  x: number;
  y: number;
  /** Hover title text */
  title?: string;
  /** Dot fill (defaults to `defaultColor`) */
  color?: string;
}

export interface ScatterPlotProps {
  points: readonly ScatterPlotDot[];
  label: string;
  /** Classes on the `<svg>` (height override slot) */
  svgClassName?: string;
  className?: string;
  xLabel?: string;
  yLabel?: string;
  defaultColor?: string;
}

/** Internal shared scatter plot (axes + dots + crisp HTML axis captions
 *  outside the svg so viewBox aspect never stretches label glyphs). Both
 *  `ScatterChart` and `BenchmarkScatterChart` render this one plot. */
export function ScatterPlot({
  points,
  label,
  svgClassName,
  className,
  xLabel,
  yLabel,
  defaultColor = "var(--accent-strong)",
}: ScatterPlotProps) {
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const xMin = xs.length > 0 ? Math.min(...xs) : 0;
  const xMax = xs.length > 0 ? Math.max(...xs) : 1;
  const yMin = ys.length > 0 ? Math.min(...ys) : 0;
  const yMax = ys.length > 0 ? Math.max(...ys) : 1;
  const xSpan = xMax - xMin || 1;
  const ySpan = yMax - yMin || 1;
  const px = (x: number) => 4 + ((x - xMin) / xSpan) * 92;
  const py = (y: number) => 94 - ((y - yMin) / ySpan) * 88;

  return (
    <div className={cn("min-w-0", className)}>
      <svg aria-label={label} className={cn("h-56 w-full", svgClassName)} role="img" viewBox="0 0 100 100">
        <line
          stroke="var(--line)"
          strokeWidth="0.75"
          vectorEffect="non-scaling-stroke"
          x1="2"
          x2="98"
          y1="94"
          y2="94"
        />
        <line stroke="var(--line)" strokeWidth="0.75" vectorEffect="non-scaling-stroke" x1="2" x2="2" y1="6" y2="94" />
        {points.map((p, i) => (
          <circle cx={px(p.x)} cy={py(p.y)} fill={p.color ?? defaultColor} fillOpacity="0.85" key={`dot-${i}`} r="1.6">
            {p.title ? <title>{p.title}</title> : null}
          </circle>
        ))}
      </svg>
      {xLabel || yLabel ? (
        <div className="mt-1 flex items-center justify-between gap-4 font-mono text-xs text-ink-3">
          {yLabel ? <span>{yLabel}</span> : null}
          {xLabel ? <span className="ms-auto">{xLabel}</span> : null}
        </div>
      ) : null}
    </div>
  );
}
