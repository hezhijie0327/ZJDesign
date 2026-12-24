import { useEffect, useState } from "react";

import { DUR } from "../motion.ts";
import { useMotionAllowed } from "./motion.ts";

/**
 * Exit-animation presence for conditionally rendered surfaces (dropdown
 * menus, dialogs, drawers, popovers): a dismissal keeps the surface mounted
 * for the exit animation instead of snapping it out of the DOM. Returns
 * `render` (keep the element in the tree) and `closing` (the exit phase —
 * apply a `--dur-fast` `-out` animation class, set `inert` +
 * `pointer-events-none`, and guard close handlers).
 *
 * Default window = DUR.fast (150ms), matching `--dur-fast` exit classes so
 * timer and animation finish together. `MotionProvider enabled={false}` or
 * `prefers-reduced-motion` skips the window immediately.
 */
export function useExitPresence(open: boolean, ms: number = DUR.fast): { render: boolean; closing: boolean } {
  const motionAllowed = useMotionAllowed();
  const [render, setRender] = useState(open);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (open) {
      setRender(true);
      setClosing(false);
      return;
    }
    if (!render || !motionAllowed) {
      setRender(false);
      setClosing(false);
      return;
    }
    setClosing(true);
    const timer = window.setTimeout(() => {
      setRender(false);
      setClosing(false);
    }, ms);
    return () => {
      window.clearTimeout(timer);
    };
  }, [open, ms, render, motionAllowed]);

  return { render, closing };
}
