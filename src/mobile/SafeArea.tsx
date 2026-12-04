import type { ReactNode } from "react";

import { cn } from "../styles/index.ts";

export interface SafeAreaProps {
  children: ReactNode;
  /** Which insets to honor (top / bottom / both) */
  edges?: "top" | "bottom" | "both";
  className?: string;
}

/** SafeArea: the notch/home-indicator padding wrapper — env() insets as
 *  padding so fixed mobile chrome never hides under them. */
export function SafeArea({ children, edges = "both", className }: SafeAreaProps) {
  return (
    <div
      className={cn(className)}
      style={{
        paddingTop: edges !== "bottom" ? "env(safe-area-inset-top)" : undefined,
        paddingBottom: edges !== "top" ? "env(safe-area-inset-bottom)" : undefined,
      }}
    >
      {children}
    </div>
  );
}
