import { cn } from "../../styles/index.ts";
import { CHART_SERIES } from "./series.ts";

export interface TreemapNode {
  name: string;
  /** Weight (area = value / total) */
  value: number;
}

export interface TreemapChartProps {
  nodes: readonly TreemapNode[];
  className?: string;
  label: string;
}

/** TreemapChart: the weighted rectangle strip — a squarified single-row
 *  slice per weight (flat, readable, no nesting), CHART_SERIES faces,
 *  hover names each tile. The composition-of-total face. */
export function TreemapChart({ nodes, className, label }: TreemapChartProps) {
  const total = nodes.reduce((sum, node) => sum + node.value, 0) || 1;
  return (
    <div className={cn("flex h-40 w-full overflow-hidden rounded-xl", className)} role="img" aria-label={label}>
      {nodes.map((node, i) => {
        const wPct = (node.value / total) * 100;
        const style = { width: `${wPct}%`, background: CHART_SERIES[i % CHART_SERIES.length], opacity: 1 - i * 0.13 };
        const el = (
          <div
            className="group relative flex min-w-0 flex-col justify-end p-2"
            key={node.name}
            style={style}
            title={`${node.name}: ${node.value}`}
          >
            <span className="truncate text-[10px] font-medium text-accent-contrast">{node.name}</span>
            <span className="font-mono text-[10px] text-accent-contrast/80">
              {Math.round((node.value / total) * 100)}%
            </span>
          </div>
        );
        return el;
      })}
    </div>
  );
}
