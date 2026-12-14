import { useEffect, useRef, useState } from "react";

import { clampViewportX, FLOAT_MARGIN } from "../lib/float.ts";

/** The anchored hover-panel state: open on hover/focus with the anchor's
 *  rect (kept inside the viewport), a 120ms grace when the pointer leaves
 *  (moving onto the panel keeps it), unmount clears the timer. Citation
 *  chips, meta previews and any anchored peek ride it. */
export interface FloatPanelState {
  x: number;
  y: number;
  w: number;
}

export function useFloatPanel() {
  const [panel, setPanel] = useState<FloatPanelState | null>(null);
  const hideTimer = useRef<number | null>(null);

  const keepPanel = () => {
    if (hideTimer.current !== null) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  };

  const closeSoon = () => {
    if (hideTimer.current !== null) {
      window.clearTimeout(hideTimer.current);
    }
    hideTimer.current = window.setTimeout(() => {
      setPanel(null);
      hideTimer.current = null;
    }, 120);
  };

  const openPanel = (anchor: HTMLElement | null, width: number, height: number) => {
    keepPanel();
    const rect = anchor?.getBoundingClientRect();
    if (!rect) {
      return;
    }
    // keep the floating panel inside the viewport (the shared float contract)
    const x = clampViewportX(rect.left, width, FLOAT_MARGIN);
    const y = rect.bottom + 8 + height <= window.innerHeight ? rect.bottom + 8 : Math.max(8, rect.top - height - 8);
    setPanel({ x, y, w: width });
  };

  useEffect(
    () => () => {
      if (hideTimer.current !== null) {
        window.clearTimeout(hideTimer.current);
      }
    },
    [],
  );

  return { panel, openPanel, keepPanel, closeSoon, close: () => setPanel(null) };
}
