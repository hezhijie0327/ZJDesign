// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * The AI Search DECK artifact slide player — composes the family deck engine
 * (`compileDeck` lazy marp-core, `useDeckPlayer` state machine, `splitSlides`)
 * over an outline + per-section markdown buffers.
 *
 * Streaming law (DESIGN §6 anti-stutter): open tail structures go through
 * `openTailView` (never `holdBackTail` line-cutting) so received code/math
 * text stays visible in the compiled slides; recompiles are throttled at
 * `STREAM_RECOMPILE_MS` on content-signed changes and cached per exact source
 * string. Citations link via `citeToLinks` with global registry anchors.
 */

import { type CSSProperties, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { createRoot, type Root } from "react-dom/client";
import { DeckPlayerChrome, ensureDeckHostCss } from "../../../deck/DeckPlayerChrome.tsx";
import { splitSlides } from "../../../deck/DeckViewer.tsx";
import { useDeckPlayer } from "../../../deck/useDeckPlayer.ts";
import { useMotionAllowed } from "../../../hooks/motion.ts";
import { useZjT } from "../../../i18n/context.tsx";
import { unmountRootAsync } from "../../../lib/unmountRoot.ts";
import { MermaidBlock } from "../../../markdown/MermaidBlock.tsx";
import { openTailView } from "../../../markdown/openTail.ts";
import type { PrintSource } from "../../../print/print.ts";
import { printDocument } from "../../../print/print.ts";
import { cn } from "../../../styles/cn.ts";
import { META } from "../../../styles/fragments.ts";
import { applyLocalCiteNumbers, buildCitationMap, citedSourceRows, citeToLinks } from "../../citations.ts";
import type { AiSourceMeta } from "../aiOverview.ts";
import { MarkdownAnswer } from "../MarkdownAnswer.tsx";
import { ensureDeckPartDeltaCss } from "./deckStyles.ts";

interface DeckViewOutline {
  title: string;
  subtitle?: string;
  sections: Array<{ id: string; title: string; status: "pending" | "writing" | "done" | "failed" }>;
}

export interface DeckViewProps {
  outline: DeckViewOutline;
  /** Per-section markdown (the timeline's section buffers) */
  sections: Record<string, string>;
  meta: AiSourceMeta[];
  onCite: (n: number) => void;
  settled: boolean;
  /** Print filename suffix (the thread page's 8-char id) */
  fileTag?: string;
  /** Optional brand wordmark on the printed paper (host name — never hardcoded here) */
  brand?: string;
}

interface DeckPartHtml {
  key: string;
  html: string;
}

function coverMarkdown(outline: DeckViewOutline): string {
  const lines = ["<!-- _class: lead -->", "", `# ${outline.title}`, ""];
  if (outline.subtitle) {
    lines.push(outline.subtitle, "");
  }
  lines.push(new Date().toISOString().slice(0, 10), "");
  return lines.join("\n");
}

/** Parse-only open-tail view for deck compilation (DESIGN §6 rule 3 — never
 *  `holdBackTail` line-cutting): received code fence bodies are closed with a
 *  synthetic fence for the parser so code streams visibly onto slides, open
 *  math keeps its verbatim source text, and open inline links keep their label. */
export function deckCompileSource(source: string, settled: boolean): string {
  const view = openTailView(source, settled);
  if (view.kind === "markdown") {
    return view.markdown;
  }
  if (view.kind === "code") {
    const before = view.beforeMarkdown;
    const seam = before && !before.endsWith("\n\n") ? (before.endsWith("\n") ? "\n" : "\n\n") : "";
    return `${before}${seam}\`\`\`${view.info}\n${view.code}\n\`\`\`\n`;
  }
  return `${view.beforeMarkdown}${view.source}`;
}

const STREAM_RECOMPILE_MS = 350;

export function DeckView({ outline, sections, meta, onCite, settled, fileTag, brand }: DeckViewProps) {
  const t = useZjT();
  const motionAllowed = useMotionAllowed();
  // The run page speaks GLOBAL: screen chips carry global registry numbers
  // (`citeToLinks` without a map -> `#ref-<global n>` -> `onCite(n)`).
  // Only the self-contained PRINT paper renumbers to document-local [1..N].
  const printMap = useMemo(() => {
    const texts = outline.sections.map((section) => sections[section.id] ?? "").filter(Boolean);
    const knownNs = new Set(meta.map((source) => source.n).filter((n): n is number => Number.isInteger(n)));
    return buildCitationMap(texts, knownNs.size > 0 ? knownNs : undefined);
  }, [outline.sections, sections, meta]);
  const [css, setCss] = useState("");
  const [partsHtml, setPartsHtml] = useState<DeckPartHtml[]>([]);
  const [failed, setFailed] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const compileCache = useRef(new Map<string, { src: string; html: string }>());
  const cssCache = useRef("");
  const islandsRef = useRef(new Map<HTMLElement, { root: Root; mountEl: HTMLDivElement }>());

  // Content signature (full section strings, NOT lengths — an equal-length
  // edit must recompile) + cover + settled bit.
  const signature = useMemo(
    () =>
      `${outline.title}\n${outline.subtitle ?? ""}\n${outline.sections
        .map((s) => `${s.id}:${sections[s.id] ?? ""}`)
        .join("\u0000")}|${settled ? 1 : 0}`,
    [outline.title, outline.subtitle, outline.sections, sections, settled],
  );

  // biome-ignore lint/correctness/useExhaustiveDependencies: the content signature string IS the dependency set -- the closure re-reads the latest props when it changes
  useEffect(() => {
    let cancelled = false;
    let timer = 0;
    const run = async () => {
      try {
        // marp `math: true` emits raw .katex HTML without loading Markdown's math
        // plugin CSS — load KaTeX styles with bundler-resolved font URLs in the
        // same lazy step so deck math is styled on first painted compile.
        const [{ compileDeck }] = await Promise.all([
          import("../../../markdown/marpCompile.ts"),
          import("katex/dist/katex.min.css").catch(() => null),
        ]);
        if (cancelled) {
          return;
        }
        const compileKeyed = (key: string, source: string): string | null => {
          const cached = compileCache.current.get(key);
          if (cached && cached.src === source) {
            return cached.html;
          }
          const result = compileDeck(source, { html: false, math: true, stripPageRule: false });
          const html = result.slides.join("\n");
          compileCache.current.set(key, { src: source, html });
          if (!cssCache.current) {
            cssCache.current = result.css;
            setCss(result.css);
          }
          return html;
        };
        const parts: DeckPartHtml[] = [
          { key: "__cover__", html: compileKeyed("__cover__", coverMarkdown(outline)) ?? "" },
        ];
        for (const section of outline.sections) {
          const source = sections[section.id] ?? "";
          if (!source) {
            continue;
          }
          const visibleSource = deckCompileSource(source, settled);
          const html = compileKeyed(section.id, citeToLinks(visibleSource));
          if (html !== null) {
            parts.push({ key: section.id, html });
          }
        }
        if (!cancelled) {
          setPartsHtml(parts);
          setFailed(false);
        }
      } catch {
        if (!cancelled) {
          setFailed(true);
        }
      }
    };
    if (settled) {
      void run();
    } else {
      timer = window.setTimeout(() => {
        void run();
      }, STREAM_RECOMPILE_MS);
    }
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [signature]);

  const slides = useMemo(() => partsHtml.flatMap((part) => splitSlides(part.html)), [partsHtml]);
  const total = slides.length;

  const {
    mode,
    setMode,
    active,
    goTo,
    showNotes,
    setShowNotes,
    fullscreen,
    toggleFullscreen,
    onTouchStart,
    onTouchEnd,
  } = useDeckPlayer({
    total,
    rootRef,
    stageRef,
    canvasRef,
    contentKey: partsHtml,
    labels: {
      slide: t("deck_slide"),
      slideN: (m, n) => t("deck_slide_n", { n: String(n), m: String(m) }),
    },
  });

  // Mermaid placeholder islands from compile output, tracked per element so
  // unchanged parts never swap DOM or flicker rendered charts.
  // biome-ignore lint/correctness/useExhaustiveDependencies: explicit partsHtml dependency -- the DOM comes from it, island mounting follows the compiled artifact not its reference
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const islands = islandsRef.current;
    for (const [el, entry] of islands) {
      if (!el.isConnected) {
        entry.mountEl.remove();
        unmountRootAsync(entry.root);
        islands.delete(el);
      }
    }
    for (const el of canvas.querySelectorAll<HTMLElement>(".mermaid-placeholder")) {
      if (islands.has(el)) {
        continue;
      }
      const mountEl = document.createElement("div");
      el.appendChild(mountEl);
      const root = createRoot(mountEl);
      root.render(<MermaidBlock bare chart={el.dataset.chart ?? ""} zoomable={false} />);
      islands.set(el, { root, mountEl });
    }
  }, [partsHtml]);
  useEffect(
    () => () => {
      for (const { root, mountEl } of islandsRef.current.values()) {
        mountEl.remove();
        unmountRootAsync(root);
      }
      islandsRef.current.clear();
    },
    [],
  );

  const current = slides[active];

  useLayoutEffect(() => {
    ensureDeckHostCss();
    ensureDeckPartDeltaCss();
  }, []);

  // Direction of the latest slide change (`--deck-slide-dir` on CSS) so Back
  // slides in from the left and Next from the right, regardless of whether
  // paging came from buttons, keyboard, swipes or deep links.
  const dirRef = useRef(1);
  const prevActiveRef = useRef(active);
  if (prevActiveRef.current !== active) {
    dirRef.current = active > prevActiveRef.current ? 1 : -1;
    prevActiveRef.current = active;
  }

  const gluedSource = useMemo(
    () =>
      [outline.title, ...outline.sections.map((section) => sections[section.id] ?? "").filter(Boolean)].join("\n\n"),
    [outline.title, outline.sections, sections],
  );

  if (failed) {
    return (
      <MarkdownAnswer
        galleries={[]}
        markdown={citeToLinks(gluedSource)}
        meta={meta}
        onCite={onCite}
        settled={settled}
      />
    );
  }

  const onPrint = () => {
    if (!rootRef.current) {
      return;
    }
    // Deterministic synchronous commit of stacked layout before cloning —
    // replaces the arbitrary 120ms timer race after setMode("stacked").
    flushSync(() => {
      setMode("stacked");
    });
    const rootEl = rootRef.current;
    if (!rootEl) {
      return;
    }
    const printSources: PrintSource[] = citedSourceRows(printMap, meta).map((source) => ({
      n: source.local,
      title: source.t,
      netloc: source.domain,
    }));
    const clone = rootEl.cloneNode(true) as HTMLElement;
    applyLocalCiteNumbers(clone, printMap);
    printDocument({
      ...(brand ? { brand } : {}),
      title: outline.title,
      ...(fileTag !== undefined ? { fileTag } : {}),
      wordmark: false,
      paper: "deck",
      hint: t("print_hint_webview"),
      source: clone,
      sources: printSources,
      sourcesLabel: t("ai_search_sources"),
      closeLabel: t("print_close"),
      dropSelectors: ["[data-deck-chrome]"],
    });
  };

  // Delegated click on compiled citation anchors (`#ref-<global n>` on screen).
  const onCanvasClick = (event: React.MouseEvent) => {
    const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#ref-"]');
    if (!anchor) {
      return;
    }
    const n = Number.parseInt(/^#ref-(\d+)$/.exec(anchor.getAttribute("href") ?? "")?.[1] ?? "", 10);
    if (Number.isInteger(n) && n > 0) {
      event.preventDefault();
      onCite(n);
    }
  };

  return (
    <div
      className="deck-root"
      data-fullscreen={fullscreen || undefined}
      data-mode={mode}
      data-motion={motionAllowed ? undefined : "off"}
      ref={rootRef}
    >
      {css ? <style dangerouslySetInnerHTML={{ __html: css }} /> : null}

      <div className="deck-stage" onTouchEnd={onTouchEnd} onTouchStart={onTouchStart} ref={stageRef}>
        {/* biome-ignore lint/a11y/noStaticElementInteractions: event delegation container -- the interactive children (citation anchors) bring their own keyboard reachability */}
        {/* biome-ignore lint/a11y/useKeyWithClickEvents: an anchor's Enter already fires the same click event, no synthetic key handling needed */}
        <div
          className="deck-canvas"
          onClick={onCanvasClick}
          ref={canvasRef}
          style={{ "--deck-slide-dir": dirRef.current } as CSSProperties}
        >
          {partsHtml.map((part) => (
            <div
              className="deck-part marpit"
              dangerouslySetInnerHTML={{ __html: part.html }}
              data-deck-part={part.key}
              key={part.key}
            />
          ))}
        </div>
      </div>

      <DeckPlayerChrome
        active={active}
        fullscreen={fullscreen}
        labels={{
          prev: t("deck_prev"),
          next: t("deck_next"),
          modeStacked: t("deck_mode_stacked"),
          modePaged: t("deck_mode_paged"),
          notes: t("deck_notes"),
          fullscreen: t("deck_fullscreen"),
          exitFullscreen: t("deck_exit_fullscreen"),
          print: t("deck_print"),
        }}
        mode={mode}
        notesHtml={current?.notes ?? ""}
        onModeChange={setMode}
        onNext={() => goTo((prev) => prev + 1)}
        onPrev={() => goTo((prev) => prev - 1)}
        onPrint={settled ? onPrint : undefined}
        onToggleFullscreen={toggleFullscreen}
        onToggleNotes={() => setShowNotes((v) => !v)}
        rootRef={rootRef}
        showNotes={showNotes}
        status={!settled ? <span className={cn(META, "text-accent")}>{t("deck_writing")}</span> : undefined}
        total={total}
      />
    </div>
  );
}
