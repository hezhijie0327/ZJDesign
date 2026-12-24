import { cn } from "../../styles/index.ts";

export interface FunnelStage {
  name: string;
  value: number;
}

export interface FunnelChartProps {
  stages: readonly FunnelStage[];
  className?: string;
  label: string;
}

/** FunnelChart: the tapering stage strip — each stage a full-width band
 *  sized by share-of-first, labels left, mono counts right. The
 *  conversion face. */
export function FunnelChart({ stages, className, label }: FunnelChartProps) {
  const first = stages[0]?.value ?? 1;
  return (
    <div aria-label={label} className={cn("space-y-1.5", className)} role="img">
      {stages.map((stage) => {
        const share = stage.value / (first || 1);
        return (
          <div className="flex items-center gap-3" key={stage.name}>
            <span className="w-24 shrink-0 truncate text-xs text-ink-2">{stage.name}</span>
            <div className="h-6 min-w-0 flex-1 rounded-field bg-surface-2">
              {/* Solid gold fill at every stage: parent opacity would dim the
                  accent-contrast count below AA (never semi-transparent text) */}
              <div
                className="flex h-full items-center justify-end rounded-field bg-accent-strong px-2 transition-all dur-base"
                style={{ width: `${Math.max(share * 100, 8)}%` }}
              >
                <span className="font-mono text-micro text-accent-contrast">{stage.value}</span>
              </div>
            </div>
            <span className="w-12 shrink-0 text-right font-mono text-micro text-ink-3">{Math.round(share * 100)}%</span>
          </div>
        );
      })}
    </div>
  );
}
