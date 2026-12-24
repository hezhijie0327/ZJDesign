import { ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

import { animateScroll, useExitPresence } from "../hooks/index.ts";
import { useZjT } from "../i18n/index.ts";
import { cn, GLASS, ICON_BTN } from "../styles/index.ts";

export type ScrollDirection = "top" | "bottom";

export interface BackToTopProps {
  /** top = back to top (default); bottom = jump to the page end */
  direction?: ScrollDirection;
  label?: string;
  threshold?: number;
  className?: string;
}

/** The family scroll jump: a floating glass disc that appears after
 *  scrolling past the fold (the family threshold is 400px) — `direction`
 *  picks back-to-top or jump-to-bottom (docked one row above). Mounts with
 *  `glass-in` and exits through `useExitPresence` (`glass-out`, DUR.fast);
 *  programmatic scrolling goes through `animateScroll` (reduced-motion
 *  instant jump built in). */
export function BackToTop({ direction = "top", label, threshold = 400, className }: BackToTopProps) {
  const t = useZjT();
  const text = label ?? (direction === "top" ? t("misc.backToTop") : t("misc.jumpToBottom"));
  const [visible, setVisible] = useState(false);
  const { render, closing } = useExitPresence(visible);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(direction === "top" ? y > threshold : max > threshold && y < max - threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [direction, threshold]);

  if (!render) {
    return null;
  }

  return (
    <button
      aria-hidden={closing || undefined}
      aria-label={text}
      className={cn(
        ICON_BTN,
        "fixed end-6 z-40 size-10 rounded-full",
        GLASS,
        direction === "top" ? "bottom-6" : "bottom-20",
        closing ? "animate-glass-out pointer-events-none" : "animate-glass-in",
        className,
      )}
      onClick={() => animateScroll(window, { top: direction === "top" ? 0 : document.documentElement.scrollHeight })}
      tabIndex={closing ? -1 : 0}
      title={text}
      type="button"
    >
      {direction === "top" ? (
        <ChevronUp aria-hidden="true" className="size-4" />
      ) : (
        <ChevronDown aria-hidden="true" className="size-4" />
      )}
    </button>
  );
}
