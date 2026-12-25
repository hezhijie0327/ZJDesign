// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Copy } from "lucide-react";
import type { ReactNode } from "react";
import { CHIP_HOVER, cn, MONO_CHIP_TOUCH } from "../../styles/index.ts";
import { useCopyToast } from "../copy.ts";
import type { AiTranslate } from "../types.ts";

/**
 * The tool-row BODY's shared parts -- ONE home, reused everywhere; items
 * are OBJECTS on ivory card stock (`--surface` + hairline border), never
 * faint washes or bare text lines on a slab.
 */

/** One item card on the body ground: solid ivory fill + hairline so the
    object boundary stays visible on both the rag-paper desk and tinted
    panels. */
export function BodyRow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("min-w-0 rounded-field border border-line/80 bg-surface px-3 py-2.5", className)}>
      {children}
    </div>
  );
}

/** A full-precision copyable value (the hash/ip/calculate answer
    vocabulary): the mono value + one copy chip. */
export function CopyValue({ value, t }: { value: string; t: AiTranslate }) {
  const copyToast = useCopyToast();
  return (
    <div className="mt-1 flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-field border border-line bg-surface px-3 py-2.5">
      <span className="min-w-0 flex-1 break-all font-mono text-sm text-ink" dir="auto">
        {value}
      </span>
      <button
        aria-label={t("copy")}
        className={cn(MONO_CHIP_TOUCH, CHIP_HOVER, "shrink-0 cursor-pointer")}
        onClick={() => {
          copyToast(value);
        }}
        title={t("copy")}
        type="button"
      >
        <Copy aria-hidden="true" className="size-3" />
      </button>
    </div>
  );
}

/** The inventory DIRECTORY GRID (list_engines' categories, the calendar
    terms -- one grid language for every "name [+ count] inventory"):
    each entry its own ivory cell, left-aligned, `trailing` riding the
    right edge in a mono count pill. */
export function DirectoryGrid({
  entries,
}: {
  entries: Array<{ key: string; label: string; title?: string; trailing?: ReactNode }>;
}) {
  return (
    <div className="mt-1.5 grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-1.5">
      {entries.map((entry) => (
        <div
          className="flex min-w-0 items-center justify-between gap-2 rounded-field border border-line/80 bg-surface px-2.5 py-1.5"
          key={entry.key}
          title={entry.title}
        >
          <span className="min-w-0 truncate text-xs text-ink-2" dir="auto">
            {entry.label}
          </span>
          {entry.trailing ? (
            <span className="shrink-0 rounded-full bg-surface-2 px-1.5 font-mono text-xs tabular-nums text-ink-2">
              {entry.trailing}
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}
