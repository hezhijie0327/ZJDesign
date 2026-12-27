import { type ReactNode, useEffect } from "react";

import { MotionContext } from "../../hooks/motion.ts";

export interface MotionProviderProps {
  /** Master motion switch (false collapses all enter/exit animation & timers) */
  enabled?: boolean;
  children: ReactNode;
}

// Reference-counted document attribute so nested MotionProviders never fight
// over cleanup: html[data-motion="off"] gates ALL CSS animations/transitions
// (including enter classes on portaled overlays under <html>) in behaviors.css.
let motionOffCount = 0;

function enterMotionOff(): void {
  if (typeof document === "undefined") return;
  motionOffCount += 1;
  document.documentElement.setAttribute("data-motion", "off");
}

function leaveMotionOff(): void {
  if (typeof document === "undefined") return;
  motionOffCount = Math.max(0, motionOffCount - 1);
  if (motionOffCount === 0) {
    document.documentElement.removeAttribute("data-motion");
  }
}

/** MotionProvider: the master motion gate — provides MotionContext for JS
 *  timers/springs (`useMotionAllowed`) AND sets `data-motion="off"` on
 *  `<html>` when disabled so CSS enter animations and loops also stop
 *  (portaled overlays inherit the document root). Cleanup restores only
 *  when the last disabled provider unmounts. */
export function MotionProvider({ enabled = true, children }: MotionProviderProps) {
  useEffect(() => {
    if (enabled) return;
    enterMotionOff();
    return leaveMotionOff;
  }, [enabled]);

  return <MotionContext.Provider value={enabled}>{children}</MotionContext.Provider>;
}
