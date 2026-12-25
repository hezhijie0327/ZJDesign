import type { ReactNode } from "react";

import { cn } from "../../styles/cn.ts";
import { GROUP_SHELL } from "../../styles/fragments.ts";

export type ButtonGroupVariant = "joined" | "divided" | "bare";

export interface ButtonGroupProps {
  children: ReactNode;
  /** Render the pill shells joined (default) or flatten to a gap row — legacy
   *  alias for `variant="joined"` / `variant="bare"` (`variant` wins when both set) */
  joined?: boolean;
  /** joined: pill buttons fused into one strip (side radii flattened — pill
   *  `Button`s only); divided: `GROUP_SHELL` hairline pill with `divide-x`
   *  separators that keeps `IconButton` circles round; bare: plain gap row */
  variant?: ButtonGroupVariant;
  className?: string;
}

/** ButtonGroup: buttons that belong to one action — `joined` (default) for
 *  pill `Button` strips, `divided` for sibling `IconButton` discs (round hover
 *  discs + hairline separators, never squared `rounded-none` corners), or
 *  `bare` for a plain gap row. */
export function ButtonGroup({ children, joined, variant, className }: ButtonGroupProps) {
  const resolved: ButtonGroupVariant = variant ?? (joined === false ? "bare" : "joined");
  if (resolved === "bare") {
    return <div className={cn("inline-flex items-center gap-2", className)}>{children}</div>;
  }
  if (resolved === "divided") {
    return (
      <div className={cn("inline-flex items-center", GROUP_SHELL, "divide-x divide-line/70 [&>*]:px-0.5", className)}>
        {children}
      </div>
    );
  }
  return (
    <div
      className={cn(
        "inline-flex items-stretch [&>*]:rounded-none [&>*]:border-0 first:[&>*]:rounded-s-full last:[&>*]:rounded-e-full [&>*]:shadow-none",
        GROUP_SHELL,
        className,
      )}
    >
      {children}
    </div>
  );
}
