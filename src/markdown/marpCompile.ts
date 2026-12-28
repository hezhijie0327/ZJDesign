// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

// The family deck compiler (the ZJBlog tools/deck.ts recipe, family contract
// §5.2): marp-core pinned back to Marpit semantics, the deck callouts/mark/
// tasklist/deflist plugins, the family theme, and per-slide post-processing
// (id strip + data-slide numbering, .deck-body wrapper, presenter notes,
// aria-hidden checkboxes, mermaid/sequence/flow placeholders).
// Build-time seams (`math`, `highlight`, `demoteHeadings`,
// `rewriteRelativeImage`, `measureImage`, `stripPageRule`) ride optional
// callbacks so this module stays 100% browser-safe (zero node:fs / image-size).

import { Marp } from "@marp-team/marp-core";
import { mark } from "@mdit/plugin-mark";
import { tasklist } from "@mdit/plugin-tasklist";
import markdownItDeflist from "markdown-it-deflist";
import { DECK_PLATE_VARS } from "../lib/brandDeck.ts";
import { decodeEntities, escapeAttr, escapeHtml } from "../lib/escapeHtml.ts";
import { deckCallouts } from "./deckCallouts.ts";
import { MARP_THEME_CSS } from "./marp-theme.ts";
import { translateFlowToMermaid, translateSequenceToMermaid } from "./plugins.ts";

export interface DeckResult {
  /** Per-slide section HTML (data-slide numbered, no container) */
  slides: string[];
  /** Marpit styles (theme scoped to div.marpit > section) */
  css: string;
  count: number;
}

export interface DeckCompileOptions {
  /** Raw HTML in source: `true` for trusted-author content, `false` (default) to escape untrusted model output */
  html?: boolean;
  /** Enable marp-core's built-in KaTeX math pass (default `false`; pure CSS is always extracted from a `math: false` twin) */
  math?: boolean;
  /** Code fence highlighter (decoded source → HTML); defaults to markdown-it's escaped code block */
  highlight?: (lang: string, code: string) => string;
  /** Demote headings h1–h5 one level (cading h1 to the host page title; default `false`) */
  demoteHeadings?: boolean;
  /** Strip `@page { ... }` from returned CSS (default `true` for embedded/runtime safety; pass `false` for whole-post print decks) */
  stripPageRule?: boolean;
  /** Rewrite relative image refs (`./x.png`) in `<img src>` and inline `url(...)` tokens */
  rewriteRelativeImage?: (url: string) => string;
  /** Predicate deciding whether a URL is a bundle-relative ref (defaults to `./` or `../` or bare relative path without scheme/leading slash) */
  isRelativeRef?: (url: string) => boolean;
  /** Measure intrinsic dimensions for site-local `/…` images and inject `width`/`height` attributes */
  measureImage?: (src: string) => { width?: number; height?: number } | null;
  /** Brand line printed by the slide `::before` chrome (default `"ZJDesign."`, JSON-escaped into CSS `content`) */
  brandLine?: string;
}

function defaultIsRelativeRef(url: string): boolean {
  return url !== "" && !url.startsWith("/") && !url.startsWith("#") && !/^[a-z][a-z0-9+.-]*:/i.test(url);
}

/** Create a family-configured Marp instance pinned back to Marpit semantics
 *  with the family callouts, mark, tasklist, deflist plugins and `zjblog` theme. */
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

function getMarp(math: boolean, html: boolean): Marp {
  const key = `${math ? 1 : 0}${html ? 1 : 0}`;
  let marp = marpCache.get(key);
  if (!marp) {
    marp = createMarp({ math, html });
    marpCache.set(key, marp);
  }
  return marp;
}

function rewriteSlideRelativeImages(
  html: string,
  rewrite: (url: string) => string,
  isRelative: (url: string) => boolean,
): string {
  let out = html.replace(/(<img\b[^>]*?\bsrc=")([^"]+)(")/g, (match, head: string, src: string, tail: string) =>
    isRelative(src) ? `${head}${rewrite(src)}${tail}` : match,
  );
  out = out.replace(/\burl\(\s*([^)]*?)\s*\)/g, (match, raw: string) => {
    const src = decodeEntities(raw).replace(/^["']+|["']+$/g, "");
    return isRelative(src) ? `url(${rewrite(src)})` : match;
  });
  return out;
}

function injectLocalImageSizes(
  html: string,
  measure: (src: string) => { width?: number; height?: number } | null,
): string {
  return html.replace(/<img\b[^>]*>/g, (tag) => {
    const src = /src="([^"]+)"/.exec(tag)?.[1] ?? "";
    if (!src.startsWith("/")) {
      return tag;
    }
    let out = /\balt=/.test(tag) ? tag : tag.replace(/>$/, ' alt="">');
    try {
      const dim = measure(src);
      if (dim?.width && dim.height) {
        out = out.replace(/\bsrc="[^"]*"/, (match) => `${match} width="${dim.width}" height="${dim.height}"`);
      }
    } catch {
      // off-site / unreadable image — skip dimension injection
    }
    return out;
  });
}

function postProcessSlide(page: string, index: number, notes: readonly string[], options: DeckCompileOptions): string {
  let html = page;
  if (options.demoteHeadings) {
    html = html.replace(
      /<(\/?)h([1-5])(?=[\s>])/g,
      (_match, slash: string, level: string) => `<${slash}h${Number(level) + 1}`,
    );
  }
  html = html.replace(
    /<pre><code(?: class="language-([\w#+.-]+)")?>([\s\S]*?)<\/code><\/pre>/g,
    (match, lang: string | undefined, code: string) => {
      const decoded = decodeEntities(code);
      if (lang === "mermaid") {
        return `<div class="mermaid-placeholder" data-chart="${escapeAttr(decoded)}"></div>`;
      }
      if (lang === "sequence" || lang === "flow") {
        const chart = lang === "sequence" ? translateSequenceToMermaid(decoded) : translateFlowToMermaid(decoded);
        return `<div class="mermaid-placeholder" data-chart="${escapeAttr(chart)}"></div>`;
      }
      return options.highlight ? options.highlight(lang ?? "", decoded) : match;
    },
  );
  if (options.rewriteRelativeImage) {
    html = rewriteSlideRelativeImages(
      html,
      options.rewriteRelativeImage,
      options.isRelativeRef ?? defaultIsRelativeRef,
    );
  }
  if (options.measureImage) {
    html = injectLocalImageSizes(html, options.measureImage);
  }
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
    const body = notes.map((note) => `<p>${escapeHtml(note)}</p>`).join("");
    html = html.replace(/<\/section>\s*$/, `<aside class="deck-notes">${body}</aside></section>`);
  }
  return html;
}

/** Marpit-dialect markdown → per-slide HTML + theme CSS. Throws on render
 *  errors (fail-closed). */
export function compileDeck(markdown: string, options: DeckCompileOptions = {}): DeckResult {
  const html = options.html ?? false;
  const math = options.math ?? false;
  const stripPageRule = options.stripPageRule ?? true;
  // marpit's front-matter plugin needs the directive block at character 0
  const source = markdown.replace(/^\s+/, "");
  const marp = getMarp(math, html);
  const rendered = marp.render(source, { htmlAsArray: true }) as unknown as {
    html: string | string[];
    css: string;
    comments: string[][];
  };
  const pages = Array.isArray(rendered.html) ? rendered.html : [rendered.html];
  // Pack author `style:` / `<style>` directives from THIS source through
  // Marpit's scoped `after` pack (rendering "" dropped them). With math on,
  // render the same source on the `math: false` twin so theme CSS stays free of
  // any math-pass additions; with math off, `rendered.css` is already that pack.
  const sourceCss = math ? (getMarp(false, html).render(source) as unknown as { css: string }).css : rendered.css;
  const slides = pages.map((page, index) => postProcessSlide(page, index, rendered.comments[index] ?? [], options));
  // Marpit minifies CSS (`content:"ZJDesign."`); JSON.stringify("ZJDesign.")
  // yields the exact same literal so default output stays byte-identical.
  const brandCss = sourceCss.replace(
    'content:"ZJDesign."',
    `content:${JSON.stringify(options.brandLine ?? "ZJDesign.")}`,
  );
  const scopedCss = stripPageRule ? brandCss.replace(/@page\s*\{[^}]*\}\s*/g, "") : brandCss;
  // Physical carbon plate custom properties on the .marpit container (shared
  // with PPT plates) — keeps MARP_THEME_CSS itself var()-only and hex-free and
  // also works in static no-JS embeds before HOST_CSS is hoisted.
  const css = `${scopedCss}\ndiv.marpit{${DECK_PLATE_VARS}}\n`;
  return { slides, css, count: slides.length };
}

/** Placeholder structure for embedded decks (`marp`/`deck` fences inside an
 *  article): strips `@page` so an embedded slide deck never hijacks the
 *  article's printed paper size; degrades to a stacked view without JS. */
export function renderDeckEmbed(result: DeckResult): string {
  const css = result.css.replace(/@page\s*\{[^}]*\}\s*/g, "");
  return `<div class="deck-embed"><style data-deck-css>${css}</style><div class="marpit deck-embed-body" data-deck-content>${result.slides.join("\n")}</div></div>`;
}
