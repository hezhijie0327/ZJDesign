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
  /** the paper the clone lays out on: "a4" (default -- the injected
      wordmark/heading chrome, print.css's @page margins, the paper
      size/orientation following the print dialog) or "deck" (fixed 16:9
      landscape sheets, one slide per page via the clone's own marpit
      @page re-asserted AFTER print.css, no injected chrome -- the deck's
      cover slide IS the title page; the sources tail starts on its own
      sheet).  Decks printed through the a4 path collapse into
      portrait pages with half-empty sheets and a near-blank page 1. */
  paper?: "a4" | "deck";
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
        return `<div id="ref-${n}" style="font-size:11.5px;color:var(--ink-2);margin-bottom:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">[${n}] ${escapeHtml(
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
      // the clone's page-shell block padding (SECTION_DETAIL's py-16 etc.)
      // doubles the injected chrome spacing on paper — the divider's own
      // bottom margin owns the gap between the rule and the content
      clone.style.paddingTop = "0";
      clone.style.paddingBottom = "0";
      root.innerHTML = `
        ${wordmark}
        ${
          heading
            ? `<div style="font-family: var(--font-serif, Georgia, serif); font-size:24px;font-weight:var(--font-weight-semibold);color:var(--ink);margin-top:14px;">${escapeHtml(heading)}</div>`
            : ""
        }
        <div style="height:1px;background:var(--line);margin:16px 0 24px;"></div>
        ${clone.outerHTML}
        ${
          hasTail
            ? `<div style="height:1px;background:var(--line);margin:28px 0 12px;"></div>
        ${sourcesLabel ? `<div style="font-size:12px;font-weight:var(--font-weight-semibold);color:var(--ink-2);margin-bottom:6px;">${escapeHtml(sourcesLabel)}</div>` : ""}
        ${sourceRows}`
            : ""
        }
      `;
    }
    if (deckPaper) {
      root.classList.add("zjs-print-deck");
    }
    document.body.appendChild(root);
  };

  let cancelled = false;
  const islands: Array<{ host: HTMLElement; root: Root }> = [];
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
    for (const island of islands.splice(0)) {
      island.host.remove();
      unmountRootAsync(island.root);
    }
    root.remove();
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
