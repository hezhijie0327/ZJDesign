// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { LucideIcon } from "lucide-react";
import { cn } from "../../styles/cn.ts";
import { ICON_TILE_SOFT, SURFACE_CELL } from "../../styles/fragments.ts";

export interface DeliverableFormatCardProps {
  icon: LucideIcon;
  label: string;
  sub: string;
  /** "compact" = rail structure face (`SURFACE_CELL`); "card" = tool-fold card */
  density?: "compact" | "card";
  className?: string;
}

/** ONE deliverable format card shared by `StructureFace` and the
 *  `set_deliverable` body — icon disc + title + contract line on ivory stock. */
export function DeliverableFormatCard({
  icon: Icon,
  label,
  sub,
  density = "compact",
  className,
}: DeliverableFormatCardProps) {
  const card = density === "card";
  return (
    <div
      className={cn(
        card ? "rounded-card border border-line bg-surface" : SURFACE_CELL,
        "flex items-center gap-2.5",
        card ? "items-start p-3" : "px-2.5 py-2",
        className,
      )}
    >
      <span className={cn(ICON_TILE_SOFT, card ? "size-10" : "size-7")}>
        <Icon aria-hidden="true" className={card ? "size-5" : "size-3.5"} />
      </span>
      <div className="min-w-0 flex-1">
        <p
          className={cn("break-words text-ink", card ? "text-sm font-semibold" : "text-xs font-medium leading-5")}
          dir="auto"
        >
          {label}
        </p>
        <p className={cn("mt-0.5 break-words text-xs leading-relaxed", card ? "text-ink-2" : "text-ink-3")} dir="auto">
          {sub}
        </p>
      </div>
    </div>
  );
}
