import type { ReactNode } from "react";

import { MotionContext } from "../../hooks/motion.ts";

export interface MotionProviderProps {
  /** Master motion switch (false collapses all enter/exit animation & timers) */
  enabled?: boolean;
  children: ReactNode;
}

/** MotionProvider: the app-level animation gate — provides MotionContext
 *  (defined in hooks/motion.ts, read by useMotionEnabled / useMotionAllowed).
 *  The reduced-motion media preference is combined in useMotionAllowed and
 *  collapsed in CSS by behaviors.css. */
export function MotionProvider({ enabled = true, children }: MotionProviderProps) {
  return <MotionContext.Provider value={enabled}>{children}</MotionContext.Provider>;
}
