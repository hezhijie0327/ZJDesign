import { cn } from "../../styles/index.ts";

export interface DataBarsProps {
  /** 0–1 normalized bar lengths (the caller owns the scale) */
  values: readonly number[];
  className?: string;
  label: string;
}

/** DataBars: the inline mini bar row (in-table sparkbars) — vertical hair
 *  bars on the accent ladder, one per value. The dense-comparison face. */
export function DataBars({ values, className, label }: DataBarsProps) {
  const max = Math.max(...values, 0.0001);
  return (
    <div aria-hidden="true" aria-label={label} className={cn("flex h-8 items-end gap-[2px]", className)} role="img">
      {values.map((v, i) => (
        <div
          className="w-[3px] rounded-[1px] bg-accent-strong"
          key={i}
          style={{ height: `${Math.max((v / max) * 100, 6)}%`, opacity: 0.4 + (v / max) * 0.6 }}
        />
      ))}
    </div>
  );
}
