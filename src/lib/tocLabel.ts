// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** Inline label extracted from an already-rendered body heading element so a
 *  table of contents renders the exact inline output of the body's renderer
 *  (KaTeX formulas, code chips, bold, marks) instead of re-parsing markdown
 *  into a plain string.
 *
 *  Safety: the target may be the heading itself OR a section wrapper carrying
 *  the anchor `id` (`<section id="overview"><h2>…`). Only the heading's inline
 *  content is cloned — never a section wrapper's innerHTML (which would pull
 *  buttons, lists and whole blocks into the TOC link). Nested `<a>` links and
 *  interactive controls inside the heading are unwrapped/removed so the TOC's
 *  own `<a>` never contains nested interactive elements. `text` is the clean
 *  single-copy plain text (KaTeX's hidden MathML layer removed). */

export interface HeadingInlineLabel {
  html: string;
  text: string;
}

const HEADING_RE = /^H[1-6]$/;

/** Sanitize/unlink host-supplied `TocItem.html` for placement inside a TOC `<a>`:
 *  unwraps nested `<a>` elements and removes interactive controls so a host's
 *  pre-rendered label can never nest interactive anchors inside the TOC link.
 *  Returns input unchanged during SSR where `document` is absent. */
export function unwrapTocHtml(html: string): string {
  if (typeof document === "undefined") return html;
  const tpl = document.createElement("template");
  tpl.innerHTML = html;
  for (const anchor of Array.from(tpl.content.querySelectorAll("a"))) {
    anchor.replaceWith(...Array.from(anchor.childNodes));
  }
  for (const control of Array.from(tpl.content.querySelectorAll("button, input, select, textarea"))) {
    control.remove();
  }
  return tpl.innerHTML.trim();
}

export function headingInlineLabel(target: Element): HeadingInlineLabel {
  const heading = HEADING_RE.test(target.tagName) ? target : target.querySelector("h1, h2, h3, h4, h5, h6");
  if (!heading) return { html: "", text: "" };
  const clone = heading.cloneNode(true) as Element;
  for (const anchor of Array.from(clone.querySelectorAll("a"))) {
    anchor.replaceWith(...Array.from(anchor.childNodes));
  }
  for (const control of Array.from(clone.querySelectorAll("button, input, select, textarea"))) {
    control.remove();
  }
  const html = clone.innerHTML.trim();
  for (const mathMl of Array.from(clone.querySelectorAll(".katex-mathml, math"))) {
    mathMl.remove();
  }
  const text = (clone.textContent ?? "").replace(/\s+/g, " ").trim();
  return { html, text };
}
