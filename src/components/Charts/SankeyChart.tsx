import { cn } from "../../styles/index.ts";
import { CHART_SERIES } from "./series.ts";

export interface SankeyFlow {
  /** Left node id */
  from: string;
  /** Right node id */
  to: string;
  value: number;
}

export interface SankeyChartProps {
  /** Ordered left nodes (source side) */
  sources: readonly string[];
  /** Ordered right nodes (sink side) */
  targets: readonly string[];
  flows: readonly SankeyFlow[];
  className?: string;
  label: string;
}

/** SankeyChart: the two-column flow map — nodes as labeled bars, flows as
 *  tapering gold ribbons whose thickness is the value. The
 *  where-did-it-go face (traffic, budget). */
export function SankeyChart({ sources, targets, flows, className, label }: SankeyChartProps) {
  const total = flows.reduce((sum, f) => sum + f.value, 0) || 1;
  const H = 100;
  const colX = { left: 22, right: 78 };
  const leftOffsets = new Map<string, { top: number; height: number }>();
  const rightOffsets = new Map<string, { top: number; height: number }>();
  let acc = 0;
  for (const source of sources) {
    const out = flows.filter((f) => f.from === source).reduce((s, f) => s + f.value, 0);
    const height = (out / total) * (H - 10);
    leftOffsets.set(source, { top: acc, height });
    acc += height + 3;
  }
  acc = 0;
  for (const target of targets) {
    const input = flows.filter((f) => f.to === target).reduce((s, f) => s + f.value, 0);
    const height = (input / total) * (H - 10);
    rightOffsets.set(target, { top: acc, height });
    acc += height + 3;
  }
  const flowOffsets = new Map<string, number>();
  const leftAcc = new Map<string, number>();
  const rightAcc = new Map<string, number>();
  let colorIdx = 0;
  return (
    <svg aria-label={label} className={cn("h-72 w-full", className)} role="img" viewBox="0 0 100 100">
      {flows.map((flow) => {
        const l = leftOffsets.get(flow.from);
        const r = rightOffsets.get(flow.to);
        if (!l || !r) return null;
        const h = (flow.value / total) * (H - 10);
        const lTop = l.top + (leftAcc.get(flow.from) ?? 0);
        const rTop = r.top + (rightAcc.get(flow.to) ?? 0);
        leftAcc.set(flow.from, (leftAcc.get(flow.from) ?? 0) + h);
        rightAcc.set(flow.to, (rightAcc.get(flow.to) ?? 0) + h);
        const color = CHART_SERIES[colorIdx++ % CHART_SERIES.length];
        const path = `M ${colX.left} ${lTop} C ${colX.left + 18} ${lTop}, ${colX.right - 18} ${rTop}, ${colX.right} ${rTop} L ${colX.right} ${rTop + h} C ${colX.right - 18} ${rTop + h}, ${colX.left + 18} ${lTop + h}, ${colX.left} ${lTop + h} Z`;
        return (
          <path d={path} fill={color} fillOpacity="0.35" key={`${flow.from}-${flow.to}`}>
            <title>{`${flow.from} → ${flow.to}: ${flow.value}`}</title>
          </path>
        );
      })}
      {[...sources].map((source) => {
        const o = leftOffsets.get(source)!;
        if (!o || flowOffsets.has(`l-${source}`)) return null;
        flowOffsets.set(`l-${source}`, 1);
        return (
          <g key={source}>
            <rect fill="var(--accent-strong)" height={o.height} rx="1" width="2.5" x={colX.left - 2.5} y={o.top} />
            <text fill="var(--ink)" fontSize="4.5" textAnchor="end" x={colX.left - 4} y={o.top + o.height / 2 + 1.5}>
              {source}
            </text>
          </g>
        );
      })}
      {targets.map((target) => {
        const o = rightOffsets.get(target)!;
        if (!o) return null;
        return (
          <g key={target}>
            <rect fill="var(--accent-strong)" height={o.height} rx="1" width="2.5" x={colX.right} y={o.top} />
            <text fill="var(--ink)" fontSize="4.5" x={colX.right + 4} y={o.top + o.height / 2 + 1.5}>
              {target}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
