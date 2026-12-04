import { createContext, type ReactNode, useContext } from "react";

const MotionContext = createContext(true);

export interface MotionProviderProps {
  /** Master motion switch (false collapses all enter/exit animation) */
  enabled?: boolean;
  children: ReactNode;
}

/** MotionProvider: the app-level animation gate — components read
 *  `useMotionEnabled()` to skip enter/exit animations (kiosk mode,
 *  performance-critical hosts). The reduced-motion media preference
 *  rides separately (behaviors.css collapses CSS; hooks/reducedMotion
 *  for JS). */
export function MotionProvider({ enabled = true, children }: MotionProviderProps) {
  return <MotionContext.Provider value={enabled}>{children}</MotionContext.Provider>;
}

export function useMotionEnabled(): boolean {
  return useContext(MotionContext);
}
