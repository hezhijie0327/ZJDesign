import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

export interface ButtonGroupProps {
  children: ReactNode;
  /** Render the pill shells (default) or flatten to a joined rectangle */
  joined?: boolean;
  className?: string;
}

/** ButtonGroup: buttons that belong to one action — a joined strip whose
 *  middle buttons lose their side radii (the segmented toolbar look),
 *  or a plain gap row with `joined={false}`. */
export function ButtonGroup({ children, joined = true, className }: ButtonGroupProps) {
  if (!joined) {
    return <div className={cn("inline-flex items-center gap-2", className)}>{children}</div>;
  }
  return (
    <div
      className={cn(
        "inline-flex items-stretch [&>*]:rounded-none [&>*]:border-0 first:[&>*]:rounded-s-full last:[&>*]:rounded-e-full [&>*]:shadow-none",
        "rounded-full border border-line bg-surface p-0.5 shadow-card",
        className,
      )}
    >
      {children}
    </div>
  );
}
