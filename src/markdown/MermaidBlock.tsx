// The mermaid fence renderer (the ZJSearch answer block, family-wide):
// loads only near the viewport (a 300px buffer), re-renders on every
// palette flip (mermaid bakes colors into the svg), and degrades to the
// plain fence when `mermaid` is not installed (an OPTIONAL peer — the
// host decides whether the dependency rides) or the chart fails to parse.
// Rendered figures carry `data-zjs-figure`, the LightboxRoot delegation
// marker, so the reading pane's gallery includes them.

import { isValidElement, type ReactNode, useEffect, useRef, useState } from "react";

import { useZjT } from "../i18n/index.ts";
import { cn } from "../styles/index.ts";
import { MD } from "./md.ts";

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

let mermaidInitKey: string | null = null;
async function mermaidFor(dark: boolean) {
  const mermaid = (await import("mermaid")).default;
  const key = dark ? "dark" : "neutral";
  if (mermaidInitKey !== key) {
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      fontFamily: "var(--font-sans)",
      theme: key,
    });
    mermaidInitKey = key;
  }
  return mermaid;
}

let mermaidSeq = 0;

export interface MermaidBlockProps {
  chart: string;
  /** Mark the rendered figure for the reading pane's lightbox gallery */
  lightbox?: boolean;
  /** The rendered figure's aria-label (defaults to the package catalog's
   *  `mermaid.figure`); hosts pass their own copy */
  label?: string;
  /** The palette probe — a host whose dark vocabulary is wider than the
   *  html.dark class (ZJSearch also runs html.black) passes its own
   *  predicate; it must be pure and stable across calls. */
  isDark?: () => boolean;
}

const defaultIsDark = () => typeof window !== "undefined" && document.documentElement.classList.contains("dark");

export function MermaidBlock({ chart, lightbox = false, label, isDark = defaultIsDark }: MermaidBlockProps) {
  const t = useZjT();
  const figureLabel = label ?? t("mermaid.figure");
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [nearViewport, setNearViewport] = useState(
    () => typeof window === "undefined" || !("IntersectionObserver" in window),
  );
  const [theme, setTheme] = useState(isDark);

  // Load only once near the viewport — offscreen figures in a long
  // document never pay for nothing. A figure never scrolled to prints as
  // an empty placeholder; best effort, trigger one render for print.
  useEffect(() => {
    const el = containerRef.current;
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
    const onBeforePrint = () => setNearViewport(true);
    window.addEventListener("beforeprint", onBeforePrint);
    return () => {
      io.disconnect();
      window.removeEventListener("beforeprint", onBeforePrint);
    };
  }, [nearViewport]);

  // Re-render in the new palette after a theme flip (html class swap,
  // including auto following the system)
  useEffect(() => {
    const mo = new MutationObserver(() => setTheme(isDark()));
    mo.observe(document.documentElement, { attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, [isDark]);

  useEffect(() => {
    if (!nearViewport) {
      return;
    }
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        const mermaid = await mermaidFor(theme);
        await mermaid.parse(chart);
        const rendered = await mermaid.render(`zjs-mmd-${(mermaidSeq++).toString(36)}`, chart);
        if (!cancelled) {
          setSvg(rendered.svg);
        }
      } catch {
        if (!cancelled) {
          setFailed(true);
        }
      }
    }, 300);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [nearViewport, chart, theme]);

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
      <div className="mt-2">
        <pre className={MD.pre}>
          <code>{chart}</code>
        </pre>
      </div>
    );
  }
  return (
    <div className="zjs-mermaid mt-2 min-h-24 rounded-xl bg-surface-2" data-zjs-mermaid={chart} ref={containerRef} />
  );
}
