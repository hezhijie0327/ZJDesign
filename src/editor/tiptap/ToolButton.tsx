// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

/** The editor tool button (toolbar + bubble menu share it): a 28px square
 *  tile, pressed mark state in the accent soft. */
export const TOOL_BUTTON =
  "grid size-7 place-items-center rounded-md text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink aria-pressed:bg-accent-soft aria-pressed:text-accent";

export function ToolButton(active: boolean, title: string, onClick: () => void, icon: ReactNode): ReactNode {
  return (
    <button
      aria-label={title}
      aria-pressed={active}
      className={cn(TOOL_BUTTON)}
      onClick={onClick}
      title={title}
      type="button"
    >
      {icon}
    </button>
  );
}
