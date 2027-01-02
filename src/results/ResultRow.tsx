// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { ReactNode } from "react";
import { cn } from "../styles/cn.ts";

/** Wrapper for one card in a list layout: page-global hotkey index and
    hotkey-selection ring. Rows paint at natural opacity immediately (DESIGN
    §6 LCP law: no per-row opacity-0 `animate-fade-up` or delayed animation
    on result titles). */
export function ResultRow({ index, selected, children }: { index: number; selected: boolean; children: ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-card bg-transparent ring-1 ring-accent-strong/0 transition-[background-color,box-shadow] dur-fast ease-standard",
        selected && "bg-surface ring-accent-strong",
      )}
      data-hotkey-index={index}
    >
      {children}
    </div>
  );
}
