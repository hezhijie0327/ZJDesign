// The mermaid fence renderer (family-wide): loads only near the viewport (a
// 300px buffer), renders through the ONE serialized optional-peer `mermaid`
// engine in the active warm-paper / amber theme, re-renders on palette flips
// without blanking the current figure, and degrades to an honest error banner +
// plain code fence when `mermaid` is missing or the chart fails to parse.
//
// Material trinity (DESIGN §10) + lobe Mermaid benchmark chrome:
// - Paper: opaque `CARD` (rounded-card φ 17px, hairline, `paper-optics` diffuse
//   key light, soft optical shadow-card elevation) carries the diagram.
// - Glass: floating chrome ONLY — the default hover/focus-revealed `TOOLBAR`
//   frosted glass action capsule (pointer-tracked spring `glass-sheen`) and the
//   frosted glass `mermaid` language tag bottom-end; `fullFeatured` swaps in a
//   slim paper header bar with Collapse disclosure.
// - Ink: carbon-ink labels, neutral stone shafts and burnished amber open chevrons
//   inside `finishMermaidSvg`-finished self-contained SVG figures.

import { ChevronDown, ChevronRight, Code2, Maximize2, Workflow } from "lucide-react";
import {
  isValidElement,
  type KeyboardEvent,
  lazy,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  Suspense,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { Button } from "../atoms/Button/Button.tsx";
import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { Skeleton } from "../atoms/Skeleton/Skeleton.tsx";
import { Collapse } from "../elements/Collapse/Collapse.tsx";
import { MorphIcon } from "../elements/MorphIcon/MorphIcon.tsx";
import { toast } from "../elements/Toast/toast.ts";
import type { ThemeTier } from "../hooks/theme.ts";
import { resolveThemeTier, watchThemeTier } from "../hooks/theme.ts";
import { useCopy } from "../hooks/useCopy.ts";
import { useInView } from "../hooks/useInView.ts";
import { usePointerSheen } from "../hooks/usePointerSheen.ts";
import { useZjT } from "../i18n/context.tsx";
import { MORPH_GLYPHS } from "../lib/morphGlyphs.ts";
import { LightboxDelegationContext, stageSvgMarkup } from "../media/lightboxDelegation.ts";
import { cn } from "../styles/cn.ts";
import { CARD, GLASS_STRONG, TOOLBAR } from "../styles/fragments.ts";
import { CodeCard } from "./CodeCard.tsx";
import { mermaidEngineThemeForTier, renderMermaidSvg } from "./mermaidEngine.ts";
import { finishMermaidSvg } from "./mermaidFinish.ts";

const LazyLightboxViewer = lazy(() =>
  import("../media/LightboxViewer.tsx").then((mod) => ({ default: mod.LightboxViewer })),
);

/** Floating chrome reveal contract (mirrors MarkdownTable COPY_BUTTON_IDLE):
 *  hidden from pointer & AT-adjacent focus on idle fine pointers, revealed on
 *  group hover / focus-within, and always visible & clickable on coarse touch. */
const GLASS_DOCK_IDLE =
  "pointer-events-none opacity-0 group-hover/mermaid:pointer-events-auto group-hover/mermaid:opacity-100 group-focus-within/mermaid:pointer-events-auto group-focus-within/mermaid:opacity-100 [@media(pointer:coarse)]:pointer-events-auto [@media(pointer:coarse)]:opacity-100";
const GLASS_TAG_IDLE =
  "opacity-0 group-hover/mermaid:opacity-100 group-focus-within/mermaid:opacity-100 [@media(pointer:coarse)]:opacity-100";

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
  /** Mark the rendered figure for an outer lightbox gallery (also automatic
   *  inside a `LightboxRoot` or `Prose` delegation). */
  lightbox?: boolean;
  /** The rendered figure's aria-label (defaults to the package catalog's
   *  `mermaid.figure`); hosts pass their own copy */
  label?: string;
  /** The palette probe — defaults to html.dark OR html.black (both family
   *  dark tiers); hosts with a custom dark vocabulary pass their own
   *  predicate, which must be pure and stable across calls. */
  isDark?: () => boolean;
  /** Header title / filename label in `fullFeatured` mode (defaults to `Mermaid`) */
  fileName?: string;
  /** Show the copy-source button (default true) */
  copyable?: boolean;
  /** Full-featured chrome: paper header bar with title + Collapse disclosure
   *  instead of the default floating glass capsule (default false). */
  fullFeatured?: boolean;
  /** Initial expanded state when `fullFeatured` (default true) */
  defaultExpand?: boolean;
  /** Open a zoom viewer on click / zoom button (default true): joins an outer
   *  LightboxRoot / Prose gallery when inside one, else a local lazy viewer. */
  zoomable?: boolean;
  /** Slide-deck mode: bare stage without card frame or chrome */
  bare?: boolean;
  className?: string;
}

const defaultIsDark = () =>
  typeof window !== "undefined" &&
  (document.documentElement.classList.contains("dark") || document.documentElement.classList.contains("black"));
const noIoInitially = () => typeof window === "undefined" || !("IntersectionObserver" in window);
/** Streaming throttle window before paying for a diagram parse/render: throttle
 *  rather than debounce so steady chunk ticks still refresh the figure. */
const RENDER_THROTTLE_MS = 200;

export function MermaidBlock({
  chart,
  lightbox = false,
  label,
  isDark = defaultIsDark,
  fileName,
  copyable = true,
  fullFeatured = false,
  defaultExpand = true,
  zoomable = true,
  bare = false,
  className,
}: MermaidBlockProps) {
  const t = useZjT();
  const figureLabel = label ?? t("mermaid.figure");
  const externalLightbox = useContext(LightboxDelegationContext);
  const bodyId = `zjs-mmd-${useId().replaceAll(":", "")}`;

  const [rendered, setRendered] = useState<{ key: string; svg: string } | null>(null);
  const [failure, setFailure] = useState<{ key: string; message: string } | null>(null);
  const [showSource, setShowSource] = useState(false);
  const [expanded, setExpanded] = useState(defaultExpand);
  const [localLbHtml, setLocalLbHtml] = useState<string | null>(null);
  const { copied, copy } = useCopy();
  const { onPointerMove: sheenMove, onPointerLeave: sheenLeave } = usePointerSheen<HTMLDivElement>();

  const lastRenderAtRef = useRef(0);
  const stageRef = useRef<HTMLDivElement | null>(null);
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
  const renderKey = `${varTier}\u0000${chart}`;
  const theme = useMemo(() => mermaidEngineThemeForTier(varTier), [varTier]);

  useEffect(() => {
    if (!shouldRender) {
      return;
    }
    let cancelled = false;
    const wait = Math.max(0, RENDER_THROTTLE_MS - (Date.now() - lastRenderAtRef.current));
    const timer = window.setTimeout(() => {
      lastRenderAtRef.current = Date.now();
      void renderMermaidSvg({
        code: chart,
        idPrefix: "zjs-mmd",
        parseFirst: true,
        theme,
      }).then(
        (rawSvg) => {
          if (cancelled) return;
          setRendered({ key: renderKey, svg: finishMermaidSvg(rawSvg, varTier) });
          setFailure(null);
        },
        (err: unknown) => {
          if (cancelled) return;
          const raw = err instanceof Error ? err.message : String(err ?? "");
          const line = raw
            .split("\n")
            .map((l) => l.trim())
            .find(Boolean);
          setFailure({ key: renderKey, message: (line ?? "").slice(0, 140) });
        },
      );
    }, wait);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [shouldRender, chart, renderKey, theme, varTier]);

  const svg = rendered?.svg ?? null;
  const currentError = failure?.key === renderKey ? failure.message : null;
  const showingSvg = svg !== null && currentError === null && !showSource;
  const canZoom = zoomable && showingSvg;
  const isPending = shouldRender && rendered?.key !== renderKey && currentError === null;

  const openLocalViewer = () => {
    const el = stageRef.current?.querySelector("svg");
    if (el) setLocalLbHtml(stageSvgMarkup(el));
  };

  const openViewer = () => {
    if (externalLightbox) {
      // Delegating lightbox listeners exclude <button> clicks; a click fired on
      // the stage itself bubbles as a stage-targeted click into the gallery.
      stageRef.current?.click();
    } else {
      openLocalViewer();
    }
  };

  const handleStageClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!canZoom || externalLightbox) return;
    event.preventDefault();
    openLocalViewer();
  };

  const handleStageKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!canZoom || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    openViewer();
  };

  const handleCopy = async () => {
    const ok = await copy(chart);
    if (!ok) toast(t("copy.failed"), "danger");
  };

  const coreActions = (
    <>
      {copyable ? (
        <IconButton
          label={copied ? t("copy.copied") : t("copy.code")}
          onClick={() => void handleCopy()}
          size="sm"
          variant="ghost"
        >
          <MorphIcon
            className={copied ? "size-3.5 text-ok lucide-check" : "size-3.5 lucide-copy"}
            icon={copied ? MORPH_GLYPHS.check : MORPH_GLYPHS.copy}
          />
        </IconButton>
      ) : null}
      {svg !== null && currentError === null ? (
        <IconButton
          active={showSource}
          label={showSource ? t("mermaid.diagram") : t("mermaid.source")}
          onClick={() => setShowSource((v) => !v)}
          size="sm"
          variant="ghost"
        >
          {showSource ? (
            <Workflow aria-hidden="true" className="size-3.5" />
          ) : (
            <Code2 aria-hidden="true" className="size-3.5" />
          )}
        </IconButton>
      ) : null}
      {canZoom ? (
        <IconButton label={t("mermaid.zoom")} onClick={openViewer} size="sm" variant="ghost">
          <Maximize2 aria-hidden="true" className="size-3.5" />
        </IconButton>
      ) : null}
    </>
  );

  const svgStageProps = {
    "data-zjs-mermaid-stage": "",
    "data-zjs-figure": canZoom || lightbox || externalLightbox ? true : undefined,
    "aria-busy": isPending || undefined,
    "aria-label": figureLabel,
    dangerouslySetInnerHTML: { __html: svg ?? "" },
  };

  const bodyContent = showingSvg ? (
    canZoom ? (
      <div
        key="mermaid-zoom"
        ref={stageRef}
        {...svgStageProps}
        className={cn(
          "zjs-mermaid-stage cursor-zoom-in rounded-[calc(var(--radius-card)-1px)]",
          bare ? "p-2" : fullFeatured ? "p-3" : "p-4 [@media(pointer:coarse)]:pt-12 [@media(pointer:coarse)]:pb-12",
        )}
        onClick={handleStageClick}
        onKeyDown={handleStageKeyDown}
        role="button"
        tabIndex={0}
      />
    ) : (
      <div
        key="mermaid-svg"
        ref={stageRef}
        {...svgStageProps}
        className={cn("zjs-mermaid-stage", bare ? "p-2" : fullFeatured ? "p-3" : "p-4")}
        role="img"
      />
    )
  ) : (
    <div key="mermaid-fallback" ref={stageRef} className="zjs-mermaid-stage" data-zjs-mermaid-stage="">
      {currentError !== null && !showSource ? (
        <>
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 border-b border-line/60 bg-danger-soft px-3 py-2 text-xs">
            <span className="font-medium text-danger">{t("mermaid.error")}</span>
            {currentError ? <span className="font-mono text-ink-2">{currentError}</span> : null}
          </div>
          <CodeCard className="my-0 rounded-none border-0" code={chart} highlight={false} lang="mermaid" noCopy />
        </>
      ) : showSource && svg !== null ? (
        <CodeCard className="my-0 rounded-none border-0" code={chart} highlight={false} lang="mermaid" noCopy />
      ) : (
        <div className="p-4" role="status" aria-label={t("mermaid.loading")}>
          <Skeleton className="h-40 w-full rounded-[calc(var(--radius-card)-0.75rem)]" />
        </div>
      )}
    </div>
  );

  const dockPinned = showSource || currentError !== null;

  return (
    <>
      <div
        ref={containerRef}
        className={
          bare
            ? cn("zjs-mermaid my-3", className)
            : cn(CARD, "zjs-mermaid group/mermaid relative my-3 break-inside-avoid overflow-hidden", className)
        }
        data-zjs-mermaid={chart}
      >
        {fullFeatured && !bare ? (
          <div className="zjs-print-hide flex h-10 items-center justify-between gap-2 border-b border-line/60 px-3">
            <Button
              aria-controls={bodyId}
              aria-expanded={expanded}
              className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-field text-left text-xs font-medium text-ink hover:text-accent"
              onClick={() => setExpanded((v) => !v)}
              variant="bare"
            >
              <span
                aria-hidden="true"
                className="grid size-6 shrink-0 place-items-center rounded-field bg-accent-soft text-accent"
              >
                <Workflow className="size-3.5" />
              </span>
              <span className="truncate">{fileName ?? "Mermaid"}</span>
            </Button>
            <div className="flex shrink-0 items-center gap-0.5">
              {coreActions}
              <IconButton
                expanded={expanded}
                label={expanded ? t("mermaid.collapse") : t("mermaid.expand")}
                onClick={() => setExpanded((v) => !v)}
                size="sm"
                variant="ghost"
              >
                {expanded ? (
                  <ChevronDown aria-hidden="true" className="size-3.5" />
                ) : (
                  <ChevronRight aria-hidden="true" className="size-3.5" />
                )}
              </IconButton>
            </div>
          </div>
        ) : null}

        {!fullFeatured && !bare ? (
          <>
            <div
              className={cn(
                TOOLBAR,
                "zjs-print-hide absolute end-3 top-3 z-10 transition-opacity dur-fast",
                dockPinned ? "pointer-events-auto opacity-100" : GLASS_DOCK_IDLE,
              )}
              onPointerLeave={sheenLeave}
              onPointerMove={sheenMove}
            >
              {coreActions}
            </div>
            {showingSvg ? (
              <div
                className={cn(
                  GLASS_STRONG,
                  "pointer-events-none absolute bottom-3 end-3 z-10 rounded-field px-2 py-0.5 font-mono text-xs text-ink-2 transition-opacity dur-fast",
                  GLASS_TAG_IDLE,
                )}
              >
                mermaid
              </div>
            ) : null}
          </>
        ) : null}

        {fullFeatured && !bare ? (
          <Collapse id={bodyId} open={expanded}>
            {bodyContent}
          </Collapse>
        ) : (
          bodyContent
        )}
      </div>
      {localLbHtml !== null ? (
        <Suspense fallback={null}>
          <LazyLightboxViewer
            initialIndex={0}
            items={[{ alt: figureLabel, html: localLbHtml, kind: "svg" }]}
            onClose={() => setLocalLbHtml(null)}
          />
        </Suspense>
      ) : null}
    </>
  );
}
