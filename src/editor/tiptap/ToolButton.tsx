// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { forwardRef, type ReactNode } from "react";

import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { Tooltip } from "../../elements/Tooltip/Tooltip.tsx";
import { cn } from "../../styles/cn.ts";
import { PRESS } from "../../styles/fragments.ts";

/** The editor tool button skin (toolbar + bubble menu share it): a 28px tile,
 *  pressed mark state driven by aria-pressed and ink PRESS physics. */
export const TOOL_BUTTON = cn(
  "grid size-7 place-items-center rounded-md text-control text-ink-2 hover:bg-surface-2 hover:text-ink aria-pressed:bg-accent-soft aria-pressed:text-accent",
  PRESS,
);

export interface ToolButtonProps {
  active?: boolean;
  label: string;
  onClick: () => void;
  children: ReactNode;
  className?: string;
  expanded?: boolean;
}

/** Editor toolbar / bubble toggle on IconButton with one shared glass Tooltip
 *  and mousedown preventDefault so pressing a tool never blurs editor selection. */
export const ToolButton = forwardRef<HTMLButtonElement, ToolButtonProps>(function ToolButton(
  { active, label, onClick, children, className, expanded },
  ref,
) {
  return (
    <Tooltip content={label} side="bottom">
      <IconButton
        ref={ref}
        aria-haspopup={expanded !== undefined ? "dialog" : undefined}
        aria-pressed={active}
        className={cn(TOOL_BUTTON, className)}
        expanded={expanded}
        label={label}
        shape="square"
        size="sm"
        title=""
        onClick={onClick}
        onMouseDown={(event) => event.preventDefault()}
      >
        {children}
      </IconButton>
    </Tooltip>
  );
});
