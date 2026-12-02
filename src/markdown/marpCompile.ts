// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

// The runtime deck compiler (the ZJBlog tools/deck.ts recipe, family
// contract §5.2): marp-core pinned back to Marpit semantics, the deck
// callouts/mark/tasklist/deflist plugins, the family theme, and the
// per-slide post-processing (id strip + data-slide numbering, deck-body
// wrapper, presenter notes, aria-hidden checkboxes, the @page strip for
// the embed form).  Blog-only seams (shiki highlighting, local image
// sizes, bundle-relative image rewriting) stay app-side; the runtime
// keeps markdown-it's default code form and passes raw html through the
// caller's choice.

import { Marp } from "@marp-team/marp-core";
import { mark } from "@mdit/plugin-mark";
import { tasklist } from "@mdit/plugin-tasklist";
import markdownItDeflist from "markdown-it-deflist";

import { deckCallouts } from "./deckCallouts.ts";
import { MARP_THEME_CSS } from "./marp-theme.ts";
import { translateFlowToMermaid, translateSequenceToMermaid } from "./plugins.ts";

export interface DeckResult {
  /** Per-slide section HTML (data-slide numbered, no container) */
  slides: string[];
  /** Marpit styles (theme scoped to div.marpit > section), @page stripped */
  css: string;
  count: number;
}

/** Create a family-configured Marp instance pinned back to Marpit semantics
 *  with the family callouts, mark, tasklist, deflist plugins and `zjblog` theme.
 *  Pass `math: true` for build-time decks that emit KaTeX HTML (and `math: false`
 *  for pure theme CSS extraction). */
export function createMarp(options: { math?: boolean; html?: boolean } = {}): Marp {
  const { math = false, html = false } = options;
  const marp = new Marp({
    inlineSVG: false,
    looseYAML: false,
    cssContainerQuery: false,
    emoji: { shortcode: true, unicode: false },
    math: math ? "katex" : false,
    script: false,
    slug: false,
    markdown: {
      html,
      breaks: false,
      linkify: false,
      highlight: () => "",
    },
  });
  marp.use(deckCallouts);
  marp.use(mark);
  marp.use(tasklist);
  marp.use(markdownItDeflist);
  marp.themeSet.default = marp.themeSet.add(MARP_THEME_CSS);
  return marp;
}

const marpCache = new Map<string, Marp>();

function getMarp(html: boolean): Marp {
  const key = html ? "1" : "0";
  let marp = marpCache.get(key);
  if (!marp) {
    marp = createMarp({ html });
    marpCache.set(key, marp);
  }
  return marp;
}

const escapeAttr = (value: string): string =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

const escapeHtmlText = (value: string): string =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/** Per-slide post-processing (the runtime subset): strip id + stamp
 *  data-slide, wrap the body in .deck-body (the player's overflow fitting
 *  scales an over-tall page instead of clipping it), inject presenter
 *  notes, keep decorative checkboxes honest, and move the Typora
 *  sequence/flow fences into mermaid placeholders for the app-side
 *  renderer. */
function postProcessSlide(page: string, index: number, notes: readonly string[]): string {
  let html = page;
  html = html.replace(
    /<pre><code(?: class="language-([\w#+.-]+)")?>([\s\S]*?)<\/code><\/pre>/g,
    (match, lang: string | undefined, code: string) => {
      const decoded = code
        .replaceAll("&lt;", "<")
        .replaceAll("&gt;", ">")
        .replaceAll("&quot;", '"')
        .replaceAll("&#39;", "'")
        .replaceAll("&amp;", "&");
      if (lang === "sequence" || lang === "flow") {
        const chart = lang === "sequence" ? translateSequenceToMermaid(decoded) : translateFlowToMermaid(decoded);
        return `<div class="mermaid-placeholder" data-chart="${escapeAttr(chart)}"></div>`;
      }
      return match;
    },
  );
  // task-list checkboxes are purely decorative
  html = html.replace(/<input((?:(?!aria-hidden)[^>]*)?type="checkbox"[^>]*)>/g, '<input aria-hidden="true"$1>');
  html = html.replace(/^<section\b([^>]*)>/, (_match: string, attrs: string) => {
    const cleaned = attrs.replace(/\s+id="[^"]*"/g, "");
    return `<section data-slide="${index + 1}"${cleaned}>`;
  });
  html = html.replace(
    /^(<section\b[^>]*>)([\s\S]*)<\/section>\s*$/,
    (_match: string, open: string, inner: string) => `${open}<div class="deck-body">${inner}</div></section>`,
  );
  if (notes.length > 0) {
    const body = notes.map((note) => `<p>${escapeHtmlText(note)}</p>`).join("");
    html = html.replace(/<\/section>\s*$/, `<aside class="deck-notes">${body}</aside></section>`);
  }
  return html;
}

/** Marpit-dialect markdown → per-slide HTML + theme CSS.  `html` lets
 *  trusted content pass raw html through (the editorial decks); the
 *  runtime default is false (model content — directives and notes still
 *  parse).  Throws on render errors (fail-closed, as the build does). */
export function compileDeck(markdown: string, options: { html?: boolean } = {}): DeckResult {
  const html = options.html ?? false;
  // marpit's front-matter plugin needs the directive block at character 0
  const source = markdown.replace(/^\s+/, "");
  const marp = getMarp(html);
  const rendered = marp.render(source, { htmlAsArray: true }) as unknown as {
    html: string | string[];
    comments: string[][];
  };
  const pages = Array.isArray(rendered.html) ? rendered.html : [rendered.html];
  const { css: fullCss } = getMarp(html).render("") as unknown as { css: string };
  const slides = pages.map((page, index) => postProcessSlide(page, index, rendered.comments[index] ?? []));
  // the embed form strips @page — otherwise a deck embedded in an article
  // hijacks the paper size of the whole page when printing
  const css = fullCss.replace(/@page\s*\{[^}]*\}\s*/g, "");
  return { slides, css, count: slides.length };
}
