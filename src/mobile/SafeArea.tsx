import type { ReactNode } from "react";

import { cn } from "../styles/index.ts";

export interface SafeAreaProps {
  children: ReactNode;
  /** Which insets to honor (top / bottom / both) */
  edges?: "top" | "bottom" | "both";
  className?: string;
}

/** SafeArea: the notch/home-indicator padding wrapper — `pt-safe`/`pb-safe`
 *  token utilities so fixed mobile chrome never hides under them. */
export function SafeArea({ children, edges = "both", className }: SafeAreaProps) {
  return <div className={cn(edges !== "bottom" && "pt-safe", edges !== "top" && "pb-safe", className)}>{children}</div>;
}
