import type { ReactNode } from "react";

import { Skeleton } from "../atoms/Skeleton/Skeleton.tsx";
import { useImgFallback } from "../hooks/useImgFallback.ts";
import { useInView } from "../hooks/useInView.ts";
import { useZjT } from "../i18n/context.tsx";
import { CodeCard } from "./CodeCard.tsx";
import { plantumlUrl } from "./plugins.ts";

export interface PlantUmlBlockProps {
  /** The raw PlantUML source (the fence body) */
  code: string;
  /** Alt text for the rendered diagram */
  label?: ReactNode;
}

/** The PlantUML fence: the public rendering service draws it — the same
 *  route the ZJBlog build pipeline serves (the family has no local java
 *  dependency by doctrine). Viewport-lazy via the shared `useInView`, `<img>`
 *  lazy-loads; a dead service keeps the fence source visible in `CodeCard`
 *  (honest degradation, never swallowed). */
export function PlantUmlBlock({ code, label }: PlantUmlBlockProps) {
  const t = useZjT();
  const { ref, inView: nearViewport } = useInView<HTMLDivElement>({
    rootMargin: "300px",
    once: true,
    initialInView: typeof window === "undefined" || !("IntersectionObserver" in window),
  });
  const url = plantumlUrl(code);
  const [failed, markFailed, imgRef] = useImgFallback(url);
  const alt = typeof label === "string" && label ? label : t("ai_figure");

  if (failed) {
    return (
      <div className="mt-3">
        <CodeCard className="my-0" code={code} highlight={false} lang="plantuml" />
      </div>
    );
  }
  return (
    <div className="mt-3 overflow-x-auto rounded-xl border border-line bg-surface p-3" ref={ref}>
      {nearViewport ? (
        <img
          alt={alt}
          className="mx-auto max-w-full"
          decoding="async"
          loading="lazy"
          onError={markFailed}
          ref={imgRef}
          src={url}
        />
      ) : (
        <div aria-label={t("ai_figure")} role="status">
          <Skeleton className="aspect-video w-full rounded-field" />
        </div>
      )}
    </div>
  );
}
