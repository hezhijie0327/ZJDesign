// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { ReactNode } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { cn } from "../../styles/cn.ts";

export interface SelectableRowProps {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  /** Optional trailing sibling control (e.g. close IconButton — NEVER nested
   *  inside the select button). */
  trailing?: ReactNode;
  className?: string;
  dataSessionId?: string;
  title?: string;
  ariaPressed?: boolean;
}

/** Shared selectable row on `Button` used by `SessionList` and
 *  `BrowserTabsPanel` tab rows — one `min-h-11 rounded-field` touch row skin. */
export function SelectableRow({
  active,
  onClick,
  children,
  trailing,
  className,
  dataSessionId,
  title,
  ariaPressed,
}: SelectableRowProps) {
  const pressed = ariaPressed ?? active;
  if (trailing) {
    return (
      <div
        className={cn(
          "flex items-center rounded-field transition-colors dur-fast ease-standard",
          active ? "bg-accent-soft text-accent" : "bg-surface text-ink-2 hover:bg-surface-2 hover:text-ink",
          className,
        )}
      >
        <Button
          aria-pressed={pressed}
          className="flex min-h-11 min-w-0 flex-1 items-center gap-2.5 px-3 text-start text-control"
          data-session-id={dataSessionId}
          onClick={onClick}
          title={title}
          variant="bare"
        >
          {children}
        </Button>
        {trailing}
      </div>
    );
  }
  return (
    <Button
      aria-pressed={pressed}
      className={cn(
        "flex min-h-11 w-full items-center gap-2.5 rounded-field px-2.5 py-1.5 text-start text-control transition-colors dur-fast ease-standard",
        active ? "bg-accent-soft text-accent" : "text-ink-2 hover:bg-surface-2 hover:text-ink",
        className,
      )}
      data-session-id={dataSessionId}
      onClick={onClick}
      title={title}
      variant="bare"
    >
      {children}
    </Button>
  );
}
