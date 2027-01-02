// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { ReactNode } from "react";
import { CopyButton } from "../elements/CopyButton/CopyButton.tsx";
import { cn } from "../styles/cn.ts";

/** Reveal classes for an adjacent copy button: always visible on coarse
 *  (touch) pointers, hover/focus-revealed on fine pointers. */
export const COPY_REVEAL =
  "transition-opacity dur-base ease-standard opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 [@media(pointer:coarse)]:opacity-100";

export interface CopyValueRowProps {
  /** Copyable text value (or CopyValue getter) */
  value: string;
  /** Toast feedback text */
  toastText?: string;
  className?: string;
  /** Selectable content beside the copy button */
  children?: ReactNode;
}

/** Selectable content + adjacent `CopyButton` (`size="sm" feedback="toast"`) —
 *  replaces the old ClickToCopy div[role=button] wrapper so links and text
 *  selection inside `children` never trigger accidental copies. */
export function CopyValueRow({ value, toastText, className, children }: CopyValueRowProps) {
  return (
    <div className={cn("group group/copy flex min-w-0 items-start justify-between gap-2", className)}>
      <div className="min-w-0 flex-1 select-text">{children}</div>
      <span className={cn(COPY_REVEAL, "inline-flex shrink-0")}>
        <CopyButton className="shrink-0" feedback="toast" size="sm" toastText={toastText} value={value} />
      </span>
    </div>
  );
}
