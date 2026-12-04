import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

export interface ActionIconGroupProps {
  /** The IconButtons (or any nodes) riding the group */
  children: ReactNode;
  /** Hairline shell (default on — the toolbar look); bare = gap only */
  bare?: boolean;
  className?: string;
}

/** ActionIconGroup: the icon-button row — one hairline pill shell around
 *  sibling IconButtons with hairline separators (the toolbar face). */
export function ActionIconGroup({ children, bare, className }: ActionIconGroupProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center",
        bare
          ? "gap-0.5"
          : "divide-x divide-line/70 rounded-full border border-line bg-surface p-0.5 shadow-card [&>*]:px-0.5",
        className,
      )}
    >
      {children}
    </div>
  );
}
