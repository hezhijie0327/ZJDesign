// In-viewport detection (shared by Giscus / Mermaid / STL lazy mounting etc.):
// an IntersectionObserver wrapper. `once` latches to true after first entry;
// `initialInView` seeds SSR / non-IO environments for blocks that must render
// content immediately when observation is unavailable.

import { useEffect, useRef, useState } from "react";

export interface UseInViewOptions {
  /** Viewport expansion buffer (same as IntersectionObserver rootMargin) */
  rootMargin?: string;
  /** Stop tracking after the first entry (for lazily mounting heavy dependencies) */
  once?: boolean;
  /** Initial in-view state (default false — keeps hydration deterministic) */
  initialInView?: boolean;
}

export function useInView<T extends Element>({
  rootMargin = "300px",
  once = false,
  initialInView = false,
}: UseInViewOptions = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(initialInView);

  useEffect(() => {
    const el = ref.current;
    if (!el || (once && inView)) {
      return;
    }
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          if (once) {
            observer.disconnect();
          }
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView, once, rootMargin]);

  return { ref, inView };
}
