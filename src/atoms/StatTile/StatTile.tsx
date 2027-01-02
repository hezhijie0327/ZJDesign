import type { ReactNode } from "react";

import { cn } from "../../styles/cn.ts";

export interface StatTileProps {
  /** The metric's name (the tile's quiet top line) */
  label: ReactNode;
  value: ReactNode;
  /** The unit suffix rendered after the value (`tokens`, `MB`, …) */
  unit?: string;
  /** An optional glyph before the label */
  icon?: ReactNode;
  /** Use the mono face for the value (token counts, sizes) */
  mono?: boolean;
  /** The complete value, for a truncated display (the dd's title) */
  title?: string;
  className?: string;
}

/** The compact stat tile: a quiet label line (optional glyph) over the
    value line with a unit suffix.  Renders a dt/dd PAIR -- mount it
    inside a <dl>; the tile itself is the div wrapper a definition list
    allows.  The family's account/usage surfaces share this one anatomy. */
export function StatTile({ label, value, unit, icon, mono, title, className }: StatTileProps) {
  return (
    <div className={cn("rounded-card border border-line bg-surface px-3 py-2.5", className)}>
      <dt className="flex items-center gap-1 truncate text-xs text-ink-3">
        {icon}
        {label}
      </dt>
      <dd className={cn("mt-0.5 truncate text-sm font-medium text-ink", mono && "font-mono")} title={title}>
        {value}
        {unit ? <span className="ms-1 font-sans text-xs font-normal text-ink-3">{unit}</span> : null}
      </dd>
    </div>
  );
}
