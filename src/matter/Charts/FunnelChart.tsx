import { cn } from "../../styles/cn.ts";
import { BarRow } from "./BarRow.tsx";

export interface FunnelStage {
  name: string;
  value: number;
}

export interface FunnelChartProps {
  stages: readonly FunnelStage[];
  className?: string;
  label: string;
}

/** FunnelChart: the tapering stage strip — name left, gold `Meter` band
 *  sized by share-of-first, solid mono count + share% right OUTSIDE the
 *  fill so text contrast never sits under translucent/gold paint. */
export function FunnelChart({ stages, className, label }: FunnelChartProps) {
  const first = stages[0]?.value ?? 1;
  const safeFirst = first > 0 ? first : 1;
  return (
    <div aria-label={label} className={cn("space-y-1.5", className)} role="img">
      {stages.map((stage) => {
        const share = stage.value / safeFirst;
        return (
          <BarRow
            key={stage.name}
            fillClassName="rounded-field bg-accent-strong"
            label={stage.name}
            labelClassName="w-24"
            max={safeFirst}
            minFill={8}
            trackClassName="h-6 rounded-field"
            value={stage.value}
            valueClassName="w-24 text-ink-2"
            valueLabel={
              <>
                <span className="text-ink">{stage.value}</span>
                <span className="ms-1.5 text-ink-3">{Math.round(share * 100)}%</span>
              </>
            }
          />
        );
      })}
    </div>
  );
}
