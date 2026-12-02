import { useEffect, useState } from "react";

import { animateScroll } from "../hooks/index.ts";
import { useZjT } from "../i18n/index.ts";
import { cn, ICON_BTN } from "../styles/index.ts";

/** Back-to-top: a floating icon button that appears after scrolling past the
 *  fold (the ZJBlog threshold is 400px), with the reduced-motion guard
 *  collapsing the transition. Hidden state stays out of the tab order and
 *  the AT tree (aria-hidden + tabIndex), the button slides up as it fades. */
export function BackToTop({
  label,
  threshold = 400,
  className,
}: {
  label?: string;
  threshold?: number;
  className?: string;
}) {
  const t = useZjT();
  const text = label ?? t("misc.backToTop");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return (
    <button
      aria-hidden={!visible}
      aria-label={text}
      className={cn(
        ICON_BTN,
        "fixed bottom-6 end-6 z-40 border border-line bg-surface shadow-pop transition-all",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
        className,
      )}
      onClick={() => animateScroll(window, { top: 0 })}
      tabIndex={visible ? 0 : -1}
      title={text}
      type="button"
    >
      <svg
        aria-hidden="true"
        className="size-4"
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
