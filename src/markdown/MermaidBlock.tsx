// The mermaid fence renderer (the ZJSearch answer block, family-wide):
// loads only near the viewport (a 300px buffer), re-renders on every
// palette flip (mermaid bakes colors into the svg), and degrades to the
// plain fence when `mermaid` is not installed (an OPTIONAL peer — the
// host decides whether the dependency rides) or the chart fails to parse.
// Rendered figures carry `data-zjs-figure`, the LightboxRoot delegation
// marker, so the reading pane's gallery includes them.

import { isValidElement, type ReactNode, useEffect, useState } from "react";

import { Skeleton } from "../atoms/Skeleton/Skeleton.tsx";
import type { ThemeTier } from "../hooks/theme.ts";
import { resolveThemeTier, watchThemeTier } from "../hooks/theme.ts";
import { useInView } from "../hooks/useInView.ts";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { CodeCard } from "./CodeCard.tsx";
import { mermaidThemeVariablesForTier, renderMermaidSvg } from "./mermaidEngine.ts";

/** The text content of a react-markdown code child (the raw fence body). */
export function codeTextOf(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") {
    return "";
  }
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(codeTextOf).join("");
  }
  if (isValidElement(node)) {
    return codeTextOf((node.props as { children?: ReactNode }).children);
  }
  return "";
}

export interface MermaidBlockProps {
  chart: string;
  /** Mark the rendered figure for the reading pane's lightbox gallery */
  lightbox?: boolean;
  /** The rendered figure's aria-label (defaults to the package catalog's
   *  `mermaid.figure`); hosts pass their own copy */
  label?: string;
  /** The palette probe — defaults to html.dark OR html.black (both family
   *  dark tiers); hosts with a custom dark vocabulary pass their own
   *  predicate, which must be pure and stable across calls. */
  isDark?: () => boolean;
}

const defaultIsDark = () =>
  typeof window !== "undefined" &&
  (document.documentElement.classList.contains("dark") || document.documentElement.classList.contains("black"));
const noIoInitially = () => typeof window === "undefined" || !("IntersectionObserver" in window);
/** Streaming debounce before paying for a diagram parse/render (not a motion duration). */
const RENDER_DEBOUNCE_MS = 300;

export function MermaidBlock({ chart, lightbox = false, label, isDark = defaultIsDark }: MermaidBlockProps) {
  const t = useZjT();
  const figureLabel = label ?? t("mermaid.figure");
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  // A changed fence body (stream edit / host swap) re-arms a failed render
  const [prevChart, setPrevChart] = useState(chart);
  if (prevChart !== chart) {
    setPrevChart(chart);
    setSvg(null);
    setFailed(false);
  }
  const { ref: containerRef, inView: nearViewport } = useInView<HTMLDivElement>({
    rootMargin: "300px",
    once: true,
    initialInView: noIoInitially(),
  });
  const [printRequested, setPrintRequested] = useState(false);
  const [palette, setPalette] = useState<{ tier: ThemeTier; dark: boolean }>(() => ({
    tier: resolveThemeTier(),
    dark: isDark(),
  }));

  // A figure never scrolled to still prints as its rendered diagram: the
  // beforeprint listener flips the lazy gate immediately (useInView stays the
  // ONE IntersectionObserver for viewport lazy mounting).
  useEffect(() => {
    const onBeforePrint = () => setPrintRequested(true);
    window.addEventListener("beforeprint", onBeforePrint);
    return () => window.removeEventListener("beforeprint", onBeforePrint);
  }, []);

  // Re-render in the new palette after a theme flip (shared three-tier watcher
  // on html classes, including auto following the system).
  useEffect(() => {
    const sync = (tier: ThemeTier) => {
      const dark = isDark();
      setPalette((prev) => (prev.tier === tier && prev.dark === dark ? prev : { tier, dark }));
    };
    sync(resolveThemeTier());
    return watchThemeTier(sync);
  }, [isDark]);

  const shouldRender = nearViewport || printRequested;
  const varTier: ThemeTier = palette.dark && palette.tier === "light" ? "dark" : palette.tier;
  useEffect(() => {
    if (!shouldRender) {
      return;
    }
    let cancelled = false;
    const timer = window.setTimeout(() => {
      void renderMermaidSvg({
        code: chart,
        idPrefix: "zjs-mmd",
        parseFirst: true,
        theme: {
          theme: "base",
          themeVariables: mermaidThemeVariablesForTier(varTier),
          fontFamily: "var(--font-sans)",
        },
      }).then(
        (rendered) => {
          if (!cancelled) {
            setSvg(rendered);
            setFailed(false);
          }
        },
        () => {
          if (!cancelled) {
            setFailed(true);
          }
        },
      );
    }, RENDER_DEBOUNCE_MS);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [shouldRender, chart, varTier]);

  if (svg) {
    return (
      <div
        aria-label={figureLabel}
        className={cn("zjs-mermaid mt-2 overflow-x-auto rounded-xl bg-surface-2 p-3", lightbox && "cursor-zoom-in")}
        dangerouslySetInnerHTML={{ __html: svg }}
        data-zjs-figure={lightbox || undefined}
        data-zjs-mermaid={chart}
        role="img"
      />
    );
  }
  if (failed) {
    return (
      <div className="zjs-mermaid mt-3" data-zjs-mermaid={chart}>
        <CodeCard className="my-0" code={chart} highlight={false} lang="mermaid" />
      </div>
    );
  }
  return (
    <div className="zjs-mermaid mt-2 rounded-xl" data-zjs-mermaid={chart} ref={containerRef}>
      <Skeleton className="h-40 w-full rounded-xl" />
    </div>
  );
}
