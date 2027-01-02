import { type ReactNode, useEffect } from "react";

import { MotionContext } from "../../hooks/motion.ts";
import { enterMotionDisabled, leaveMotionDisabled, setMotionSpeedFactor } from "../../lib/motionGate.ts";

export interface MotionProviderProps {
  /** Master motion switch (false collapses all enter/exit animation & timers) */
  enabled?: boolean;
  /** Global playback-rate multiplier for package motion flights (anime.js tweens & WAAPI keyframe flights; default 1) */
  speed?: number;
  children: ReactNode;
}

/** MotionProvider: the master motion gate — provides MotionContext for JS
 *  timers/springs (`useMotionAllowed`) AND drives the reference-counted
 *  `<html data-motion="off">` attribute + shared motion gate (syncing both CSS
 *  animations/transitions and package-owned anime.js/WAAPI flights, including
 *  portaled overlays under `<html>`). Cleanup restores only when the last
 *  disabled provider unmounts. Never pauses a host's unrelated anime.js timers. */
export function MotionProvider({ enabled = true, speed = 1, children }: MotionProviderProps) {
  useEffect(() => {
    setMotionSpeedFactor(speed);
    return () => setMotionSpeedFactor(1);
  }, [speed]);

  useEffect(() => {
    if (enabled) return;
    enterMotionDisabled();
    return leaveMotionDisabled;
  }, [enabled]);

  return <MotionContext.Provider value={enabled}>{children}</MotionContext.Provider>;
}
