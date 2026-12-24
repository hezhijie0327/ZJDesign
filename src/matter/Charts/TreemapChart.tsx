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

/** TreemapChart: the weighted rectangle strip — one slice per weight
 *  (`CHART_SERIES` top swatch bar on each tile, AA-safe solid ink labels on
 *  surface stock below, never accent-contrast text on arbitrary series
 *  hues or parent-opacity-dimmed text). */
export function TreemapChart({ nodes, className, label }: TreemapChartProps) {
  const total = nodes.reduce((sum, node) => sum + node.value, 0) || 1;
  return (
    <div
      className={cn("flex h-40 w-full gap-1 overflow-hidden rounded-card bg-surface-2 p-1", className)}
      role="img"
      aria-label={label}
    >
      {nodes.map((node, i) => {
        const wPct = (node.value / total) * 100;
        return (
          <div
            className="group relative flex min-w-0 flex-col overflow-hidden rounded-[calc(var(--radius-card)-0.25rem)] bg-surface"
            key={node.name}
            style={{ width: `${wPct}%` }}
            title={`${node.name}: ${node.value}`}
          >
            <span
              aria-hidden="true"
              className="block h-2 w-full shrink-0"
              style={{ background: CHART_SERIES[i % CHART_SERIES.length] }}
            />
            <div className="flex min-w-0 flex-1 flex-col justify-end p-2">
              <span className="truncate text-xs font-medium text-ink">{node.name}</span>
              <span className="font-mono text-xs tabular-nums text-ink-3">
                {Math.round((node.value / total) * 100)}%
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
