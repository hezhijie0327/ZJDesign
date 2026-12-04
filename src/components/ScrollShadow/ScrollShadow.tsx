import { type ReactNode, useEffect, useRef, useState } from "react";

import { cn } from "../../styles/index.ts";

export interface ScrollShadowProps {
  children: ReactNode;
  /** Max height driving the scroll (CSS value) */
  maxHeight?: string;
  className?: string;
}

/** ScrollShadow: a scrolling region whose cut edges fade out (top and/or
 *  bottom veil while more content hides beyond them). Intersection-free:
 *  scrollTop/scrollHeight math on scroll events, cheap enough here. */
export function ScrollShadow({ children, maxHeight, className }: ScrollShadowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ top: false, bottom: false });
  const measure = () => {
    const el = ref.current;
    if (!el) return;
    setEdges({
      top: el.scrollTop > 4,
      bottom: el.scrollTop + el.clientHeight < el.scrollHeight - 4,
    });
  };
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      setEdges({
        top: el.scrollTop > 4,
        bottom: el.scrollTop + el.clientHeight < el.scrollHeight - 4,
      });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div className={cn("relative", className)}>
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 z-10 h-8 bg-gradient-to-b from-bg to-transparent transition-opacity",
          edges.top ? "opacity-100" : "opacity-0",
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 z-10 h-8 bg-gradient-to-t from-bg to-transparent transition-opacity",
          edges.bottom ? "opacity-100" : "opacity-0",
        )}
      />
      <div className="overflow-y-auto" onScroll={measure} ref={ref} style={maxHeight ? { maxHeight } : undefined}>
        {children}
      </div>
    </div>
  );
}
