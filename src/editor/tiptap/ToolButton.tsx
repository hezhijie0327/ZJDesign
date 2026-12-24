// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { ReactNode } from "react";

import { cn, PRESS } from "../../styles/index.ts";

/** The editor tool button (toolbar + bubble menu share it): a 28px square
 *  tile, pressed mark state in the accent soft and the ink PRESS physics. */
export const TOOL_BUTTON = cn(
  "grid size-7 place-items-center rounded-md text-control text-ink-2 hover:bg-surface-2 hover:text-ink aria-pressed:bg-accent-soft aria-pressed:text-accent",
  PRESS,
);

export function ToolButton(active: boolean, title: string, onClick: () => void, icon: ReactNode): ReactNode {
  return (
    <button
      aria-label={title}
      aria-pressed={active}
      className={cn(TOOL_BUTTON, active && "bg-accent-soft text-accent")}
      onClick={onClick}
      onMouseDown={(event) => event.preventDefault()}
      title={title}
      type="button"
    >
      {icon}
    </button>
  );
}
