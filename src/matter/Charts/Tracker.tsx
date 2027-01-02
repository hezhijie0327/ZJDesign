import { cn } from "../../styles/cn.ts";
import { CHART_HEAT, heatColor } from "./series.ts";

export interface TrackerProps {
  /** Day cells, oldest first; 0–1 activity (0 = skipped, 1 = full) */
  values: readonly number[];
  /** Weekday header on top */
  showWeekdays?: boolean;
  className?: string;
  label: string;
}

const WEEK = ["M", "T", "W", "T", "F", "S", "S"];

/** Tracker: the streak grid (GitHub-contribution face in the paper
 *  palette) — day cells on the shared `CHART_HEAT` ramp and token
 *  `rounded-xs` radius. Deterministic, no date math. */
export function Tracker({ values, showWeekdays, className, label }: TrackerProps) {
  const cells = [...values];
  // pad the head so the grid breaks into weeks on the Monday boundary
  while (cells.length % 7 !== 0) cells.unshift(0);
  return (
    <div aria-label={label} className={cn("inline-flex flex-col gap-1", className)} role="img">
      {showWeekdays ? (
        <div className="grid grid-flow-col gap-[3px]">
          {WEEK.map((day, i) => (
            <span className="w-3 text-center font-mono text-micro text-ink-3" key={`${day}${i}`}>
              {day}
            </span>
          ))}
        </div>
      ) : null}
      <div className="grid grid-flow-col grid-rows-7 gap-[3px]">
        {cells.map((v, i) => (
          <div
            className="size-3 rounded-xs transition-[background-color] dur-base ease-standard"
            key={`day-${i}`}
            style={{
              backgroundColor: v > 0 ? heatColor(v) : CHART_HEAT[0],
            }}
            title={v > 0 ? `${Math.round(v * 100)}%` : "—"}
          />
        ))}
      </div>
    </div>
  );
}
