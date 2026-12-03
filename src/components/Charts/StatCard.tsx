import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";
import { Sparkline } from "./Sparkline.tsx";

export interface StatCardProps {
  /** The headline number, preformatted (11,235 / 3.4GB / 99.2%) */
  value: string;
  label: string;
  /** Small glyph riding the label row (the metric's icon) */
  icon?: ReactNode;
  /** Period-over-period change, signed ("-12.4%" / "+8%") — colored by its
   *  own sign; positive reads ok, negative reads danger */
  delta?: string;
  /** The mini trend under the number (a sparkline baseline) */
  trend?: number[];
  /** Accessible label for the trend (defaults to the label text) */
  trendLabel?: string;
  className?: string;
}

/** The dashboard stat card (the AdGuard-Home rhythm, family-voiced):
 *  mono headline number over a quiet label, a signed delta, and the
 *  period's trend as a baseline strip. One card per metric; four of them
 *  make a dashboard's first row. */
export function StatCard({ value, label, icon, delta, trend, trendLabel, className }: StatCardProps) {
  const negative = delta?.trimStart().startsWith("-") ?? false;
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <p className="font-mono text-3xl font-semibold tabular-nums text-ink">{value}</p>
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-sm text-ink-2">{label}</span>
        {delta ? (
          <span className={cn("font-mono text-xs tabular-nums", negative ? "text-danger" : "text-ok")}>{delta}</span>
        ) : null}
      </div>
      {trend && trend.length > 1 ? <Sparkline data={trend} className="-mb-1 h-8" label={trendLabel ?? label} /> : null}
    </div>
  );
}
