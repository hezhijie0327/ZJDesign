import { ChevronDown, ChevronUp } from "lucide-react";
import { type CSSProperties, useEffect, useState } from "react";

import { animateScroll, useExitPresence } from "../hooks/index.ts";
import { useZjT } from "../i18n/index.ts";
import { cn, GLASS, ICON_BTN } from "../styles/index.ts";

export type ScrollDirection = "top" | "bottom";

export interface BackToTopProps {
  /** top = back to top (default); bottom = jump to the page end */
  direction?: ScrollDirection;
  label?: string;
  threshold?: number;
  /** fixed to viewport (default) or absolute inside a relative container */
  position?: "fixed" | "absolute";
  /** Controlled visibility; when provided, window scroll tracking is skipped */
  visible?: boolean;
  /** Custom jump action override (e.g. a chat scroller's tail-follow re-pin) */
  onJump?: () => void;
  style?: CSSProperties;
  className?: string;
}

/** The family scroll jump: ONE floating icon-only glass disc — `direction`
 *  picks back-to-top or jump-to-bottom, with glass-in / glass-out presence
 *  and reduced-motion `animateScroll`. Defaults to window scrolling;
 *  `visible` + `onJump` let inner scroll containers (ChatList) reuse the
 *  exact same disc without a text label. */
export function BackToTop({
  direction = "top",
  label,
  threshold = 400,
  position = "fixed",
  visible,
  onJump,
  style,
  className,
}: BackToTopProps) {
  const t = useZjT();
  const text = label ?? (direction === "top" ? t("misc.backToTop") : t("misc.jumpToBottom"));
  const [internalVisible, setInternalVisible] = useState(false);
  const effectiveVisible = visible ?? internalVisible;
  const { render, closing } = useExitPresence(effectiveVisible);

  useEffect(() => {
    if (visible !== undefined) return;
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setInternalVisible(direction === "top" ? y > threshold : max > threshold && y < max - threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [direction, threshold, visible]);

  if (!render) {
    return null;
  }

  const handleClick = () => {
    if (onJump) {
      onJump();
      return;
    }
    animateScroll(window, { top: direction === "top" ? 0 : document.documentElement.scrollHeight });
  };

  return (
    <button
      aria-hidden={closing || undefined}
      aria-label={text}
      className={cn(
        ICON_BTN,
        position === "absolute" ? "absolute end-6 z-20" : "fixed end-6 z-40",
        "size-10 rounded-full",
        GLASS,
        position === "fixed" && (direction === "top" ? "bottom-6" : "bottom-20"),
        closing ? "animate-glass-out pointer-events-none" : "animate-glass-in",
        className,
      )}
      inert={closing || undefined}
      onClick={handleClick}
      style={style}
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
