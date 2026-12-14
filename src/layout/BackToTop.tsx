import { ChevronDown, ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

import { animateScroll } from "../hooks/index.ts";
import { useZjT } from "../i18n/index.ts";
import { cn, ICON_BTN } from "../styles/index.ts";

export type ScrollDirection = "top" | "bottom";

export interface BackToTopProps {
  /** top = back to top (default); bottom = jump to the page end */
  direction?: ScrollDirection;
  label?: string;
  threshold?: number;
  className?: string;
}

/** The family scroll jump: a floating icon button that appears after
 *  scrolling past the fold (the family threshold is 400px) — `direction`
 *  picks back-to-top or jump-to-bottom (docked one row above). The reduced-
 *  motion guard collapses the transition; the hidden state stays out of the
 *  tab order and the AT tree (aria-hidden + tabIndex), and the button slides
 *  up as it fades. */
export function BackToTop({ direction = "top", label, threshold = 400, className }: BackToTopProps) {
  const t = useZjT();
  const text = label ?? (direction === "top" ? t("misc.backToTop") : t("misc.jumpToBottom"));
  const [visible, setVisible] = useState(false);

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

  return (
    <button
      aria-hidden={!visible}
      aria-label={text}
      className={cn(
        ICON_BTN,
        "fixed end-6 z-40 border border-glass-line bg-glass shadow-pop backdrop-blur-md transition-all",
        direction === "top" ? "bottom-6" : "bottom-20",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
        className,
      )}
      onClick={() => animateScroll(window, { top: direction === "top" ? 0 : document.documentElement.scrollHeight })}
      tabIndex={visible ? 0 : -1}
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
