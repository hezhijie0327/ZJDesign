import { type ReactNode, useEffect, useRef, useState } from "react";

import { plantumlUrl } from "./plugins.ts";

export interface PlantUmlBlockProps {
  /** The raw PlantUML source (the fence body) */
  code: string;
  /** Alt text for the rendered diagram */
  label?: ReactNode;
}

/** The PlantUML fence: the public rendering service draws it — the same
 *  route the ZJBlog build pipeline serves (the family has no local java
 *  dependency by doctrine). The <img> lazy-loads; a dead service keeps
 *  the fence source visible (honest degradation, never swallowed). */
export function PlantUmlBlock({ code, label }: PlantUmlBlockProps) {
  const [failed, setFailed] = useState(false);
  // viewport-lazy: an offscreen diagram never pays for the request
  const ref = useRef<HTMLDivElement | null>(null);
  const [nearViewport, setNearViewport] = useState(
    () => typeof window === "undefined" || !("IntersectionObserver" in window),
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || nearViewport) {
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNearViewport(true);
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
    };
  }, [nearViewport]);

  if (failed) {
    return (
      <div className="mt-2">
        <pre className="overflow-x-auto rounded-xl border border-line bg-surface-2 p-3 font-mono text-[0.875em] leading-relaxed text-ink">
          <code>{code}</code>
        </pre>
      </div>
    );
  }
  return (
    <div className="mt-3 overflow-x-auto rounded-xl border border-line bg-surface p-3" ref={ref}>
      {nearViewport ? (
        <img
          alt={typeof label === "string" ? label : "PlantUML diagram"}
          className="mx-auto max-w-full"
          decoding="async"
          loading="lazy"
          onError={() => {
            setFailed(true);
          }}
          src={plantumlUrl(code)}
        />
      ) : (
        <p className="py-8 text-center text-sm text-ink-3">PlantUML…</p>
      )}
    </div>
  );
}
