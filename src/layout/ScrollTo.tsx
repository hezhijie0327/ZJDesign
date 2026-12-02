import { useEffect, useState } from "react";

import { animateScroll } from "../hooks/index.ts";
import { cn, ICON_BTN } from "../styles/index.ts";

export type ScrollDirection = "top" | "bottom";

/** The family scroll jump: a floating icon button pair slot (back to top /
 *  jump to bottom). Appears after scrolling past `threshold` (top) or when
 *  the page has more below (bottom); the reduced-motion guard collapses the
 *  transition. */
export function ScrollTo({
  direction = "top",
  label,
  threshold = 400,
  className,
}: {
  direction?: ScrollDirection;
  label?: string;
  threshold?: number;
  className?: string;
}) {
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

  const text = label ?? (direction === "top" ? "Back to top" : "Jump to bottom");
  return (
    <button
      aria-label={text}
      className={cn(
        ICON_BTN,
        "fixed end-6 z-40 border border-line bg-surface shadow-pop transition-opacity",
        direction === "top" ? "bottom-6" : "bottom-20",
        visible ? "opacity-100" : "pointer-events-none opacity-0",
        className,
      )}
      onClick={() =>
        animateScroll(window, {
          top: direction === "top" ? 0 : document.documentElement.scrollHeight,
        })
      }
      title={text}
      type="button"
    >
      <svg
        aria-hidden="true"
        className={cn("size-4", direction === "bottom" && "rotate-180")}
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path d="m18 15-6-6-6 6" />
      </svg>
    </button>
  );
}
