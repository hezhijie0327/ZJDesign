import Giscus from "@giscus/react";
import { MessageSquare } from "lucide-react";
import { useEffect, useState } from "react";

import { useInView, watchThemeDark } from "../hooks/index.ts";
import { CARD, cn } from "../styles/index.ts";

export interface GiscusCommentsLabels {
  title: string;
  notConfigured: string;
  notConfiguredBlurb: string;
}

export interface GiscusCommentsProps {
  /** GitHub repository in `owner/name` format (empty string renders the placeholder card) */
  repo: `${string}/${string}` | "";
  repoId: string;
  category: string;
  categoryId: string;
  /** Route identity (e.g. pathname) forcing the widget to load the matching discussion on SPA navigation */
  routeKey: string;
  /** UI locale forwarded to giscus (e.g. "zh-CN" | "en") */
  lang: string;
  /** Mapping strategy (defaults to "pathname") */
  mapping?: "pathname" | "url" | "title" | "og:title" | "specific" | "number";
  /** Custom theme URL resolver; defaults to `${window.location.origin}/giscus-${dark ? "dark" : "light"}.css` */
  themeFor?: (dark: boolean) => string;
  labels: GiscusCommentsLabels;
  className?: string;
}

/** Lazy viewport-mounted giscus comments (powered by GitHub Discussions):
 *  zero requests on first paint, live light/dark stylesheet swap via
 *  `watchThemeDark` without remounting the iframe (drafts survive), and a
 *  family paper placeholder card when config is incomplete. */
export function GiscusComments({
  repo,
  repoId,
  category,
  categoryId,
  routeKey,
  lang,
  mapping = "pathname",
  themeFor,
  labels,
  className,
}: GiscusCommentsProps) {
  const { ref: containerRef, inView: visible } = useInView<HTMLElement>({ once: true });
  const [dark, setDark] = useState(
    () => typeof window !== "undefined" && document.documentElement.classList.contains("dark"),
  );

  const configured = Boolean(repo && repoId && category && categoryId);

  useEffect(() => watchThemeDark(setDark), []);

  const theme =
    typeof window === "undefined"
      ? ""
      : themeFor
        ? themeFor(dark)
        : `${window.location.origin}/giscus-${dark ? "dark" : "light"}.css`;

  return (
    <section className={cn("print-hide mt-14 border-t border-line pt-8", className)} ref={containerRef}>
      <h2 className="mb-6 flex items-center gap-2 font-serif text-lg font-semibold text-ink">
        <MessageSquare aria-hidden="true" className="size-4 text-ink-3" />
        {labels.title}
      </h2>
      {!configured ? (
        <div className={cn(CARD, "px-6 py-8 text-center")}>
          <p className="font-serif text-base font-semibold text-ink">{labels.notConfigured}</p>
          <p className="mt-2 text-sm text-ink-2">{labels.notConfiguredBlurb}</p>
        </div>
      ) : (
        visible && (
          <Giscus
            category={category}
            categoryId={categoryId}
            emitMetadata="0"
            inputPosition="top"
            key={routeKey}
            lang={lang}
            mapping={mapping}
            reactionsEnabled="1"
            repo={repo as `${string}/${string}`}
            repoId={repoId}
            strict="0"
            theme={theme}
          />
        )
      )}
    </section>
  );
}
