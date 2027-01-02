// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * The family print pipeline (DESIGN.md §5.3): clicking 📄 builds the print
 * document (the wordmark, the optional injected heading, the cloned
 * rendered content with chrome stripped, the numbered sources expanded at
 * the tail) and opens the browser's print dialog — "Save as PDF" from
 * there yields a selectable, editable, system-font PDF.  The document
 * lives under #zjs-print-view-root, hidden on screen; on print everything
 * else disappears and print.css's registered-token force renders the
 * sheet in the LIGHT theme on a pure-white ground.  Mermaid is the one
 * component whose colors are BAKED into the svg, so dark diagrams are
 * re-rendered off-screen in the neutral theme before the build — the
 * live page's DOM never changes and nothing flashes.  The dialog closing
 * (done or cancelled) tears the view down.  Consumers: ZJSearch (the
 * knowledge inspector / AI answer / deck) and ZJBlog (post / resume /
 * travels / projects / deck).
 */

import { X } from "lucide-react";
import { createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { Hotkey } from "../elements/Hotkey/Hotkey.tsx";
import { escapeHtml } from "../lib/escapeHtml.ts";
import { unmountRootAsync } from "../lib/unmountRoot.ts";
import { mermaidThemeVariablesForTier, resolveMermaidFontFamily, withMermaidTheme } from "../markdown/mermaidEngine.ts";
import { finishMermaidSvg } from "../markdown/mermaidFinish.ts";

/** Write hint text into the preview hint node, expanding each `{shortcut}`
 *  placeholder into `<Hotkey keys={["Ctrl", "P"]} />` (Hotkey maps Ctrl → ⌘ on
 *  Apple platforms via its own useIsMac — zero platform logic here). Each combo
 *  mounts into its own inline `<span>` slot pushed onto `islands` for async-safe
 *  teardown; surrounding text is appended as Text nodes so custom host hints
 *  never inject HTML. Runs at click time: live, never an SSR hydration mismatch. */
function writePrintHint(hintEl: HTMLElement, hint: string, islands: Array<{ host: HTMLElement; root: Root }>): void {
  const parts = hint.split("{shortcut}");
  parts.forEach((part, i) => {
    if (i > 0) {
      const slot = document.createElement("span");
      slot.style.display = "inline-flex";
      slot.style.verticalAlign = "middle";
      hintEl.appendChild(slot);
      const root = createRoot(slot);
      islands.push({ host: slot, root });
      root.render(createElement(Hotkey, { keys: ["Ctrl", "P"] }));
    }
    if (part) hintEl.appendChild(document.createTextNode(part));
  });
}

export interface PrintSource {
  n: number;
  title: string;
  netloc: string;
}

export interface PrintOptions {
  /** The brand wordmark text at the top of the paper ("ZJSearch" — the
      gold dot rides the same span) AND the saved PDF's filename prefix
      (zjsearch_<safe>).  Always passed; `wordmark` decides whether the
      line is injected (a sheet/deck whose own chrome carries the brand
      keeps the filename prefix but skips the line). */
  brand?: string;
  /** Inject the brand wordmark line (default true); false for papers
      that carry their own branding (the resume sheet's letterhead, the
      deck's cover slide — a fixed-height page cannot take an insertion) */
  wordmark?: boolean;
  /** the printed heading line + the filename base (with the brand) */
  title: string;
  /** the filename suffix (the thread page passes its 8-char id) */
  fileTag?: string;
  /** an injected serif heading between the wordmark and the content —
      for sources whose clone does not already carry one */
  heading?: string | null;
  source: HTMLElement;
  sources: PrintSource[];
  /** the localized caption above the sources tail (the UI's own section
      label -- the document reads like the view that produced it) */
  sourcesLabel?: string;
  /** the preview close chip's localized aria-label/title */
  closeLabel?: string;
  /** extra selectors stripped from the clone (beyond .zjs-print-hide and
      the buttons-outside-.zjs-answer-body rule) */
  dropSelectors?: string[];
  /** a muted line under the close chip: embedded webviews silently no-op
      window.print() -- the paper face is the terminal state there, so tell
      the user to output the content from the browser's Print menu */
  hint?: string;
  /** the paper family for non-deck content:
      - "a4" (default): screen preview shows an A4 sheet; real printing keeps
        `size: auto` in @page so the print dialog's chosen paper (A3/A4/A5/Letter/
        landscape) wins and cloned content reflows to actual printable width
        via `zjsp` container queries in print.css.
      - "a3" / "a5": fixed A3/A5 portrait size for BOTH screen preview sheet and
        @page size (explicit fixed-size print jobs).
      - "deck": fixed 16:9 landscape slide sheets via marpit's own @page, no
        injected wordmark chrome, never wrapped in `.zjs-print-paper` (decks
        printed on flow paper collapse into half-empty portrait sheets). */
  paper?: "a3" | "a4" | "a5" | "deck";
}

/** Returns the view's dispose function (an effect's cleanup): the dialog
    closing tears the injected document down. */
export function printDocument(options: PrintOptions): () => void {
  const {
    brand = "",
    wordmark: withWordmark = true,
    title,
    fileTag = "",
    heading = null,
    source,
    sources,
    sourcesLabel = "",
    closeLabel = "Close",
    dropSelectors = [],
    hint = "",
    paper = "a4",
  } = options;
  const deckPaper = paper === "deck";
  const PAPER_SHEET_SPECS = {
    a3: { width: "297mm", pad: "20mm", pageRule: "@page { size: A3 portrait; margin: 20mm; }" },
    a4: { width: "210mm", pad: "16mm 14mm", pageRule: "" },
    a5: { width: "148mm", pad: "12mm", pageRule: "@page { size: A5 portrait; margin: 12mm; }" },
  } as const;
  const sheetSpec = PAPER_SHEET_SPECS[deckPaper ? "a4" : paper];
  const filePrefix = brand ? `${brand.toLowerCase()}` : "zjs";
  // a chart whose live render never ran (below the fold -- the viewport
  // gate) or whose colors are baked dark needs a neutral re-render BEFORE
  // the clone snapshots; a placeholder box cloned as-is is the empty grey
  // rectangle the paper used to show
  const mermaidBlocks = [...source.querySelectorAll("[data-zjs-mermaid]")];
  const darkTheme =
    document.documentElement.classList.contains("dark") || document.documentElement.classList.contains("black");
  const needsDiagramRender = mermaidBlocks.some((el) => {
    if (darkTheme) return true;
    const stage = el.querySelector("[data-zjs-mermaid-stage]");
    if (stage) return !stage.querySelector("svg");
    // Folded/unmounted bodies may only have header action icon <svg>s — ignore buttons.
    return ![...el.querySelectorAll("svg")].some((svg) => !svg.closest("button"));
  });
  const root = document.createElement("div");
  root.id = "zjs-print-view-root";
  root.className = "zjs-print-sheet";
  root.dataset.paperSize = paper;
  if (!deckPaper) {
    root.style.setProperty("--zjs-paper-w", sheetSpec.width);
    root.style.setProperty("--zjs-paper-pad", sheetSpec.pad);
  }
  // Fixed A3/A5 presets re-assert their own @page size AFTER print.css (a <style>
  // in <head> survives root.innerHTML rebuilds and is torn down with the view).
  // Default "a4" injects NO size rule so the print dialog's paper choice stays live.
  const pageSizeStyle = document.createElement("style");
  pageSizeStyle.setAttribute("data-zjs-print-page-size", "");
  pageSizeStyle.textContent = sheetSpec.pageRule;
  if (!deckPaper && sheetSpec.pageRule) document.head.appendChild(pageSizeStyle);
  document.body.classList.add("zjs-print-view");
  // the saved PDF's filename comes from the document title -- mirror the
  // MD export's naming: <brand>_<safeTitle>.<fileTag>
  const prevTitle = document.title;
  const safeTitle =
    title
      .replace(/[/\\:*?"<>|]+/g, "_")
      .trim()
      .slice(0, 64) || filePrefix;
  document.title = `${filePrefix}_${safeTitle}${fileTag ? `.${fileTag}` : ""}`;

  const wordmark =
    brand && withWordmark
      ? `<div style="font-family: var(--font-serif, Georgia, serif); font-size:20px;font-weight:var(--font-weight-semibold);color:var(--ink);">${escapeHtml(
          brand,
        )}<span style="color:var(--accent-strong);">.</span></div>`
      : "";
  // a sources tail only when there IS one: pages printing plain content
  // (ZJBlog's post/resume) pass no rows and no divider renders
  const hasTail = sources.length > 0 || sourcesLabel !== "";

  const build = (lightDiagrams: Map<string, string>): void => {
    const clone = source.cloneNode(true) as HTMLElement;
    // disclosures open on paper: the sheet cannot click — a closed
    // <details>, a grid-folded Collapse panel or a clamped ClampReveal
    // would clone shut and print as a bare header row (the expand control
    // was a button — gone from the paper).  Runs BEFORE the strip step so
    // the ClampReveal lookup can still see its toggle button.
    clone.querySelectorAll("details:not([open])").forEach((el) => {
      el.setAttribute("open", "");
    });
    clone.querySelectorAll<HTMLElement>("[style]").forEach((el) => {
      if (el.style.gridTemplateRows === "0fr") {
        el.style.gridTemplateRows = "1fr";
        el.removeAttribute("aria-hidden");
        el.removeAttribute("inert");
      }
    });
    clone.querySelectorAll<HTMLButtonElement>("button[aria-controls]").forEach((btn) => {
      const id = btn.getAttribute("aria-controls");
      const panel = id ? clone.querySelector(`#${CSS.escape(id)}`) : null;
      if (panel instanceof HTMLElement && panel.style.maxHeight) {
        panel.style.maxHeight = "";
        panel.querySelector("[data-zjs-clamp-scrim]")?.remove();
      }
    });
    for (const selector of dropSelectors) {
      clone.querySelectorAll(selector).forEach((el) => {
        el.remove();
      });
    }
    // buttons are actions — gone on paper.  EXCEPT the citation chips:
    // they ARE content in the report (each [n] ties to the sources tail)
    clone.querySelectorAll(".zjs-print-hide, button").forEach((el) => {
      if (el.tagName === "BUTTON" && el.closest(".zjs-answer-body")) {
        return;
      }
      el.remove();
    });
    // mermaid: swap in the off-screen light renders (same chart source is
    // the join key; a chart that failed to render keeps what it had)
    if (lightDiagrams.size > 0) {
      clone.querySelectorAll("[data-zjs-mermaid]").forEach((el) => {
        const svg = lightDiagrams.get(el.getAttribute("data-zjs-mermaid") ?? "");
        if (svg) {
          const target = el.querySelector<HTMLElement>("[data-zjs-mermaid-stage]") ?? el;
          target.innerHTML = svg;
        }
      });
    }
    // the callers hand over EXACTLY the rows that should print (the cited
    // set in the document's own local numbering) -- no cap here: a cap
    // would silently drop tail rows and desync the paper from the body
    const sourceRows = sources
      .map((item) => {
        const n = item.n;
        // the row carries the chip's anchor target: the browser's
        // print-to-PDF preserves same-document fragment links, so a [n]
        // on the paper jumps straight to this row in the saved PDF
        return `<div id="ref-${n}" style="font-size:11.5px;line-height:1.5;color:var(--ink-2);margin-bottom:4px;overflow-wrap:anywhere;word-break:break-word;">[${n}] ${escapeHtml(
          item.title,
        )} — ${escapeHtml(item.netloc)}</div>`;
      })
      .join("");
    if (deckPaper) {
      // the deck IS the document: the cover slide is the title page -- no
      // wordmark/heading/divider chrome.  The @page re-assertion rides in
      // a style AFTER print.css (document order) so the landscape sheets
      // deterministically win the @page cascade.
      root.innerHTML = `
        ${clone.outerHTML}
        <style>
          @page { size: 1280px 720px; margin: 0; }
        </style>
        ${
          hasTail
            ? `<div style="break-before: page;margin-top:24px;">
          ${sourcesLabel ? `<div style="font-size:12.5px;font-weight:var(--font-weight-semibold);color:var(--ink-2);margin-bottom:6px;">${escapeHtml(sourcesLabel)}</div>` : ""}
          ${sourceRows}
        </div>`
            : ""
        }
      `;
    } else {
      // Page-shell vertical/horizontal gutters & width caps clear so body aligns flush
      // with the injected wordmark/divider on ONE paper measure (on @media print too,
      // where `main article` never matches #zjs-print-view-root outside <main>).
      clone.style.paddingTop = "0";
      clone.style.paddingBottom = "0";
      clone.style.paddingLeft = "0";
      clone.style.paddingRight = "0";
      clone.style.maxWidth = "none";
      clone.style.marginLeft = "0";
      clone.style.marginRight = "0";
      // Tag grids for container-driven paper reflow (print.css `zjsp` queries key off
      // ACTUAL paper content width, never desktop viewport width):
      // - Rail shells (fixed rem/px track templates like lg:grid-cols-[minmax(0,1fr)_18rem]
      //   or col/row-start placement grids): their side `<aside>` is stripped by
      //   dropSelectors, so tag `data-zjs-print-rail` → CSS renders plain block flow
      //   (zero phantom rail track on A3/landscape preview too).
      // - Genuine content grids (`sm:grid-cols-3` etc.): tag `data-zjs-print-cols="N"`
      //   (declared max column count clamped 1..4) → CSS `repeat(var(--zjs-print-cols),…)`
      //   adapts columns to paper width (A5 fewer columns, A4 standard, A3 full columns).
      // - Dossier sheets carry their own anonymous @container band ladder — never tag.
      for (const el of [clone, ...clone.querySelectorAll<HTMLElement>("[class]")]) {
        if (el.closest("[data-dossier-sheet]")) continue;
        const tokens = (el.getAttribute("class") ?? "").split(/\s+/).filter(Boolean);
        if (!tokens.includes("grid")) continue;
        const hasFixedTrack = tokens.some(
          (c) => /^(?:[a-z0-9-]+:)?grid-cols-\[.+\]$/.test(c) && /\d+(?:\.\d+)?(?:rem|px)/.test(c),
        );
        const hasPlacementChild = [...el.children].some((c) =>
          /(?:col|row)-start-/.test(c.getAttribute("class") ?? ""),
        );
        if (hasFixedTrack || hasPlacementChild) {
          el.setAttribute("data-zjs-print-rail", "1");
        } else {
          let maxCols = 0;
          for (const c of tokens) {
            const m = c.match(/(?:^|:)grid-cols-(\d+)$/);
            if (m) maxCols = Math.max(maxCols, Number(m[1]));
          }
          if (maxCols === 0) {
            const arb = tokens.find((c) => /(?:^|:)grid-cols-\[.+\]$/.test(c));
            if (arb) {
              const inner = arb
                .slice(arb.indexOf("[") + 1, -1)
                .replace(/_/g, " ")
                .trim();
              maxCols = inner ? inner.split(/\s+/).length : 1;
            }
          }
          el.setAttribute("data-zjs-print-cols", String(Math.min(4, Math.max(1, maxCols || 1))));
        }
      }
      // Strip viewport-width variant classes (sm:/md:/lg:/xl:/2xl:) AFTER grid tagging
      // so neither screen preview (window width) nor paper print flips base styles
      // between faces. Container variants (@sm:/@md: …) stay because they key off
      // element width, which matches between preview paper and real paper.
      for (const el of [clone, ...clone.querySelectorAll<HTMLElement>("[class]")]) {
        const cls = el.getAttribute("class");
        if (!cls) continue;
        const kept = cls.split(/\s+/).filter((c) => c && !/^(?:sm|md|lg|xl|2xl):/.test(c));
        el.setAttribute("class", kept.join(" "));
      }
      // Chrome divider only when chrome exists — never leave an orphan hairline above
      // wordmark-less/heading-less sources (e.g. SealedDossier's own letterhead).
      const topChrome =
        wordmark || heading
          ? `${wordmark}${
              heading
                ? `<div style="font-family: var(--font-serif, Georgia, serif); font-size:24px;font-weight:var(--font-weight-semibold);color:var(--ink);margin-top:14px;">${escapeHtml(heading)}</div>`
                : ""
            }<div style="height:1px;background:var(--line);margin:16px 0 24px;"></div>`
          : "";
      root.innerHTML = `
        <div class="zjs-print-fit">
          <div class="zjs-print-paper">
            <div class="zjs-print-body">
              ${topChrome}
              ${clone.outerHTML}
              ${
                hasTail
                  ? `<div style="height:1px;background:var(--line);margin:28px 0 12px;"></div>
              ${sourcesLabel ? `<div style="font-size:12px;font-weight:var(--font-weight-semibold);color:var(--ink-2);margin-bottom:6px;">${escapeHtml(sourcesLabel)}</div>` : ""}
              ${sourceRows}`
                  : ""
              }
            </div>
          </div>
        </div>
      `;
    }
    if (deckPaper) {
      root.classList.add("zjs-print-deck");
    }
    document.body.appendChild(root);
  };

  let cancelled = false;
  const islands: Array<{ host: HTMLElement; root: Root }> = [];
  const fitCleanupFns: Array<() => void> = [];
  const timers: number[] = [];
  // THE PAPER IS THE VIEW: embedded browsers cannot open the print
  // dialog -- the observed webview shapes are a silent no-op AND a
  // PHANTOM afterprint whose timing varies (measured ~1s and ~9s), so
  // racing it is unwinnable and the on-screen-hidden paper made the
  // click read as dead.  The sheet is therefore the visible view from
  // the start (print.css's .zjs-print-preview face: white paper, the
  // paper measure, a close chip, Escape); window.print() rides right
  // after the mount -- a real browser's dialog simply opens OVER the
  // paper, and afterprint is retired without tearing anything down
  // (the user dismisses the paper with the chip or Escape; the host
  // component's cleanup always can).
  const teardown = (): void => {
    cancelled = true;
    timers.forEach((id) => {
      window.clearTimeout(id);
      window.cancelAnimationFrame(id);
    });
    window.removeEventListener("afterprint", onAfterPrint);
    window.removeEventListener("keydown", onPreviewKey);
    for (const fn of fitCleanupFns.splice(0)) fn();
    for (const island of islands.splice(0)) {
      island.host.remove();
      unmountRootAsync(island.root);
    }
    root.remove();
    pageSizeStyle.remove();
    document.body.classList.remove("zjs-print-view");
    document.title = prevTitle;
  };
  const onPreviewKey = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      teardown();
    }
  };
  const onAfterPrint = (): void => {
    // the dialog finished (saved or cancelled) -- the paper stays until
    // the user dismisses it
    window.removeEventListener("afterprint", onAfterPrint);
  };
  window.addEventListener("afterprint", onAfterPrint);

  const revealSheet = (): void => {
    root.classList.add("zjs-print-preview");
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "zjs-print-close zjs-print-hide";
    chip.setAttribute("aria-label", closeLabel);
    chip.title = closeLabel;
    chip.setAttribute("data-zjs-print-close", "");
    chip.addEventListener("click", () => {
      teardown();
    });
    // Real lucide icon component mounted on its own child node (never reuse
    // chip itself as the React container so the native button stays plain DOM)
    const iconEl = document.createElement("span");
    iconEl.style.display = "inline-flex";
    iconEl.style.pointerEvents = "none";
    chip.appendChild(iconEl);
    root.appendChild(chip);
    const reactRoot = createRoot(iconEl);
    islands.push({ host: iconEl, root: reactRoot });
    reactRoot.render(createElement(X, { "aria-hidden": "true", size: 16 }));
    if (hint) {
      const hintEl = document.createElement("div");
      hintEl.className = "zjs-print-hint zjs-print-hide";
      root.appendChild(hintEl);
      writePrintHint(hintEl, hint, islands);
    }
    window.addEventListener("keydown", onPreviewKey);
    if (!deckPaper) {
      // PDF-reader fit-to-width on screen preview: paper keeps true physical width
      // (e.g. 210mm) so inner layout/container queries never depend on window width;
      // narrow screens only scale the visual transform while .zjs-print-fit holds
      // exact scaled box dimensions. ResizeObserver only (no rAF/timer loops).
      const fitBox = root.querySelector<HTMLElement>(".zjs-print-fit");
      const paper = root.querySelector<HTMLElement>(".zjs-print-paper");
      if (fitBox && paper && typeof ResizeObserver !== "undefined") {
        const updateFit = (): void => {
          if (!root.classList.contains("zjs-print-preview")) return;
          const csRoot = getComputedStyle(root);
          const avail =
            root.clientWidth -
            (Number.parseFloat(csRoot.paddingLeft || "0") || 0) -
            (Number.parseFloat(csRoot.paddingRight || "0") || 0);
          const pw = paper.offsetWidth;
          const ph = paper.offsetHeight;
          if (avail <= 0 || pw <= 0 || ph <= 0) return;
          const scale = Math.min(1, avail / pw);
          paper.style.transform = scale < 1 ? `scale(${scale})` : "";
          paper.style.transformOrigin = "top left";
          fitBox.style.width = `${Math.round(pw * scale * 100) / 100}px`;
          fitBox.style.height = `${Math.round(ph * scale * 100) / 100}px`;
        };
        updateFit();
        const ro = new ResizeObserver(updateFit);
        ro.observe(root);
        ro.observe(paper);
        fitCleanupFns.push(() => ro.disconnect());
      }
    }
  };
  const openDialog = (): void => {
    // give the injected document a frame to lay out before the call --
    // rAF starves in occluded/jammed panes (the IAB doctrine), so a 400ms
    // timer races it (the ZJBlog pipeline ships the same pair).
    // ONE `printed` flag guards BOTH paths: a healthy pane fires the
    // double-rAF and must NOT print again from the fallback 400ms later
    // (the reported double dialog); a starved pane never fires the rAF
    // and the fallback carries it alone.
    let printed = false;
    const fire = (): void => {
      if (!cancelled && !printed) {
        printed = true;
        window.print();
      }
    };
    timers.push(
      window.requestAnimationFrame(() => {
        timers.push(window.requestAnimationFrame(fire));
      }),
    );
    timers.push(window.setTimeout(fire, 400));
  };

  const dispose = teardown;
  if (!needsDiagramRender) {
    build(new Map());
    revealSheet();
    openDialog();
  } else {
    // dark charts / never-rendered placeholders: render neutral copies
    // off-screen first — a bounded budget keeps a pathological chart from
    // blocking the dialog forever
    void renderLightDiagrams(mermaidBlocks, timers).then(
      (lightDiagrams) => {
        if (!cancelled) {
          build(lightDiagrams);
          revealSheet();
          openDialog();
        }
      },
      () => {
        // diagram pre-render failed (optional peer missing / engine error) —
        // the paper must still open with whatever the live DOM carries
        if (!cancelled) {
          build(new Map());
          revealSheet();
          openDialog();
        }
      },
    );
  }
  return () => dispose();
}

let printRenderSeq = 0;

/** Render the given mermaid blocks in the light `neutral` theme, keyed by
    chart source, through the ONE shared `mermaidEngine` queue. Because the
    whole batch (initialize + sequential renders + restore) runs inside ONE
    `withMermaidTheme` transaction on the shared queue, no on-screen diagram
    can interleave mid-print and the previous global mermaid config is always
    restored with the engine's tracked key kept in sync — the live blocks
    never re-render or flash. The budget scales with the chart count and
    still bounds the whole loop. */
async function renderLightDiagrams(blocks: Element[], teardownTimers: number[]): Promise<Map<string, string>> {
  const charts = [...new Set(blocks.map((el) => el.getAttribute("data-zjs-mermaid") ?? "").filter(Boolean))];
  const out = new Map<string, string>();
  if (charts.length === 0) {
    return out;
  }
  try {
    const fontFamily = resolveMermaidFontFamily();
    await withMermaidTheme(
      {
        theme: "neutral",
        themeVariables: mermaidThemeVariablesForTier("light", fontFamily),
        fontFamily,
      },
      async (api) => {
        let timedOut = false;
        let budgetTimer = 0;
        const budget = new Promise<"timeout">((resolve) => {
          budgetTimer = window.setTimeout(
            () => {
              timedOut = true;
              resolve("timeout");
            },
            Math.max(4000, charts.length * 3000),
          );
          teardownTimers.push(budgetTimer);
        });
        const renders = (async () => {
          for (const chart of charts) {
            if (timedOut) break;
            try {
              const id = `zjs-print-mmd-${(printRenderSeq++).toString(36)}`;
              const { svg } = await api.render(id, chart);
              out.set(chart, finishMermaidSvg(svg, "light"));
            } catch {
              // an unparsable chart keeps whatever the clone carries
            }
          }
        })();
        try {
          await Promise.race([renders, budget]);
        } finally {
          window.clearTimeout(budgetTimer);
        }
      },
    );
  } catch {
    // mermaid optional peer unavailable — return whatever rendered so far
  }
  return out;
}
