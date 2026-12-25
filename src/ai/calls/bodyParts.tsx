// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { ReactNode } from "react";
import { Badge } from "../../atoms/Badge/Badge.tsx";
import { CopyButton } from "../../elements/CopyButton/CopyButton.tsx";
import { cn } from "../../styles/cn.ts";
import { SURFACE_CELL } from "../../styles/fragments.ts";
import type { AiTranslate } from "../types.ts";

export interface BodyRowProps {
  children: ReactNode;
  className?: string;
}

/** One item card on the body ground: `SURFACE_CELL` opaque ivory stock +
 *  hairline (caller `className` bg overrides cleanly through `cn`). */
export function BodyRow({ children, className = "" }: BodyRowProps) {
  return <div className={cn(SURFACE_CELL, "min-w-0 px-3 py-2.5", className)}>{children}</div>;
}

export interface CopyValueProps {
  value: string;
  t: AiTranslate;
}

/** Full-precision copyable mono value + the canonical `CopyButton`
 *  (built-in ok toast AND failure toast; package toast text stays in one
 *  translator source). */
export function CopyValue({ value, t }: CopyValueProps) {
  return (
    <div className={cn(SURFACE_CELL, "mt-1 flex min-w-0 flex-wrap items-center justify-between gap-2 px-3 py-2.5")}>
      <span className="min-w-0 flex-1 break-all font-mono text-sm text-ink" dir="auto">
        {value}
      </span>
      <CopyButton feedback="toast" label={t("copy")} size="sm" value={value} />
    </div>
  );
}

export interface DirectoryGridProps {
  entries: Array<{ key: string; label: string; title?: string; trailing?: ReactNode }>;
}

/** The inventory DIRECTORY GRID on shared `SURFACE_CELL` cells with `Badge`
 *  mono count readouts. */
export function DirectoryGrid({ entries }: DirectoryGridProps) {
  return (
    <div className="mt-1.5 grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-1.5">
      {entries.map((entry) => (
        <div
          className={cn(SURFACE_CELL, "flex min-w-0 items-center justify-between gap-2 px-2.5 py-1.5")}
          key={entry.key}
          title={entry.title}
        >
          <span className="min-w-0 truncate text-xs text-ink-2" dir="auto">
            {entry.label}
          </span>
          {entry.trailing !== undefined && entry.trailing !== null && entry.trailing !== "" ? (
            <Badge className="shrink-0 tabular-nums" mono size="xs" tone="neutral">
              {entry.trailing}
            </Badge>
          ) : null}
        </div>
      ))}
    </div>
  );
}
