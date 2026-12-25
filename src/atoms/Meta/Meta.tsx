import type { ReactNode } from "react";

import { cn } from "../../styles/cn.ts";
import { META } from "../../styles/fragments.ts";

export interface MetaItem {
  /** The muted label */
  label?: ReactNode;
  /** The value (mono face) */
  value: ReactNode;
}

export interface MetaProps {
  items: readonly MetaItem[];
  className?: string;
}

/** Meta: the mono metadata line — label · value pairs on one wrapping
 *  row (dates, counts, keys). The META_ROW rhythm at the data level. */
export function Meta({ items, className }: MetaProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-1", META, className)}>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {item.label ? <span className="text-ink-3">{item.label}</span> : null}
          <span className="text-ink-2">{item.value}</span>
        </span>
      ))}
    </div>
  );
}
