// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

// The family Marp theme ("zjblog"): marpit-scoped CSS for compileDeck / DeckViewer
// / MarpBlock. Shares ONE Golden Matter presentation source with the family PPT
// template (playground/src/deck/*) via src/lib/brandDeck.ts: token palette
// map (DECK_CSS), font stacks (DECK_FONT_CSS), phi^(1/3) type step math (MARP_TYPE
// anchored at 24px on Marp's 1280×720 canvas, mirroring the PPT 28px anchor on
// 1920×1080), the "ZJDesign." latin-serif brandline with the --brand-period dot,
// physical carbon ink plates (--deck-plate* custom properties, identical hex
// values to PPT plate slides on every tier), the footer hairline + mono footer
// meta row, and PPT table / keycap / command-chip / accent-bar quote recipes.
//
// Rendering notes:
// - `inlineSVG: false` in marpCompile.ts scopes every selector under
//   `div.marpit > section`; `postProcessSlide` wraps slide children in
//   `.deck-body` (measured by deckFit.ts) and demotes headings at the host's
//   option (`demoteHeadings` -> source `#` becomes h2).
// - Fixed 1280×720 canvas (explicitly exempt from fluid rem type ladders in
//   DESIGN.md §9); 24px body (36px line height on the 4px grid), 4px-grid rhythm.
//   `--deck-plate*` values live on `div.marpit` in compileDeck's css output and
//   on `.deck-root` in HOST_CSS (so this sheet stays hex-free), and HOST_CSS
//   also owns dark shiki switching and physical white-paper print hygiene.
// - Custom `_color` / `_backgroundColor` directives write inline `color` /
//   `background-color` + `data-color` on `<section>`: text inherits section
//   color wherever author overrides are possible, and surfaces/borders derive
//   from `currentColor` washes so inverted slides never put dark tokens on dark
//   grounds (or light washes on light grounds).

import { DECK_CSS, DECK_FONT_CSS, DECK_PLATE_SPECULAR_BG, MARP_H, MARP_TYPE, MARP_W } from "../lib/brandDeck.ts";

export const MARP_THEME_CSS = `/* @theme zjblog */

section {
  --paper-wash:
    radial-gradient(
      170% 155% at 0% 0%,
      color-mix(in oklab, var(--light-specular) var(--paper-diffuse-specular, 5%), transparent) 0%,
      transparent 70%
    ),
    linear-gradient(
      135deg,
      color-mix(in oklab, var(--accent-soft) var(--paper-warm-alpha, 22%), transparent) 0%,
      transparent 62%
    );
  position: relative;
  width: ${MARP_W}px;
  height: ${MARP_H}px;
  box-sizing: border-box;
  padding: 76px 88px 84px;
  background-color: var(--bg);
  background-image: var(--paper-wash);
  color: ${DECK_CSS.ink};
  font-family: ${DECK_FONT_CSS.sans};
  font-size: ${MARP_TYPE.body}px;
  line-height: 1.5;
  line-break: strict;
  word-break: normal;
  overflow-wrap: break-word;
  font-synthesis: weight;
}

/* Brandline chrome: same recipe as PPT chromeEls wordmark — "ZJDesign" in
 * latin-serif with the period colored by --brand-period. Uses currentColor
 * inside the gradient with -webkit-text-fill-color: transparent (not
 * color: transparent) so currentColor stays the inherited slide text color on
 * custom _color slides; print resets -webkit-text-fill-color in HOST_CSS. */
section::before {
  content: "ZJDesign.";
  position: absolute;
  top: 28px;
  left: 88px;
  font-family: ${DECK_FONT_CSS["latin-serif"]};
  font-size: ${MARP_TYPE.meta}px;
  font-weight: var(--font-weight-bold);
  line-height: 24px;
  letter-spacing: -0.01em;
  color: inherit;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  section::before {
    background: linear-gradient(90deg, currentColor 0 93.6%, var(--brand-period) 93.6%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}

/* Heading ramp on the φ ladder from 24px body, line heights on the 4px grid.
 * Text color inherits the slide ground's text color (token --ink by default,
 * inline _color when set, --deck-plate-ink on .lead). */
h1,
h2,
h3,
h4,
h5,
h6 {
  margin: 0 0 20px;
  font-family: ${DECK_FONT_CSS.serif};
  font-weight: var(--font-weight-bold);
  letter-spacing: -0.015em;
  line-height: 1.25;
  color: inherit;
  text-wrap: balance;
}

h1,
h2 {
  font-size: ${MARP_TYPE.title}px;
  line-height: 68px;
  margin-bottom: 20px;
}

h3 {
  font-size: ${MARP_TYPE.sectionTitle}px;
  line-height: 48px;
}

h4 {
  font-size: ${MARP_TYPE.sub}px;
  line-height: 40px;
  margin-bottom: 16px;
}

h5,
h6 {
  font-size: ${MARP_TYPE.lead}px;
  line-height: 36px;
  margin-bottom: 12px;
}

p {
  margin: 0 0 12px;
}

a {
  color: ${DECK_CSS.accent};
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
}

strong {
  color: inherit;
  font-weight: var(--font-weight-bold);
}

ul,
ol {
  margin: 0 0 16px;
  padding-left: 1.4em;
}

li {
  margin-block: 4px;
}

li::marker {
  color: ${DECK_CSS.accent};
}

/* Editorial quote: accent left bar + soft accent wash on transparent ground
 * (matches prose's amber quote bar and PPT's accent quote accents; adapts to
 * custom grounds via the section[data-color] rules below). */
blockquote {
  margin: 0 0 16px;
  padding: 12px 20px;
  border: 0;
  border-left: 3px solid ${DECK_CSS.gold};
  border-radius: var(--radius-sm, 4px) var(--radius-lg, 10px) var(--radius-lg, 10px) var(--radius-sm, 4px);
  background-color: color-mix(in oklab, ${DECK_CSS.gold} 9%, transparent);
  background-image: none;
  box-shadow: none;
  color: ${DECK_CSS["ink-2"]};
}

blockquote p {
  margin: 0;
  color: inherit;
}

hr {
  height: 1px;
  border: none;
  background: var(--line);
  margin: 24px 0;
}

/* Two-column layout variant (<!-- _class: cols -->) */
section.cols .deck-body {
  column-count: 2;
  column-gap: 56px;
}

section.cols .deck-body h1,
section.cols .deck-body h2 {
  column-span: all;
}

section.cols .deck-body > :last-child {
  margin-bottom: 0;
}

/* Inline code: the PPT command-chip recipe (mono on --accent-soft with --accent
 * ink — AA pair pinned by deck-tokens-contract.test.ts across all 3 tiers).
 * section[data-color] code and section.lead code rules below adapt to custom
 * inverted pages and carbon plates. */
section code {
  font-family: ${DECK_FONT_CSS.mono};
  font-size: 0.85em;
  font-weight: var(--font-weight-normal);
  color: ${DECK_CSS.accent};
  background-color: ${DECK_CSS.soft};
  border: 1px solid color-mix(in oklab, ${DECK_CSS.accent} 18%, transparent);
  border-radius: var(--radius-md, 6px);
  padding: 1px 6px;
}

/* Keycaps: the PPT key recipe (--surface-2 cap, 1px --line border, mono 600 ink) */
section kbd {
  font-family: ${DECK_FONT_CSS.mono};
  font-size: 0.85em;
  font-weight: var(--font-weight-semibold);
  color: ${DECK_CSS.ink};
  background-color: ${DECK_CSS["surface-2"]};
  border: 1px solid ${DECK_CSS.line};
  border-radius: var(--radius-md, 6px);
  padding: 2px 8px;
}

/* Diagram figures sit on a cotton paper mat like PPT figure plates */
section .mermaid-placeholder {
  margin: 0 auto 16px;
  padding: 16px;
  background-color: ${DECK_CSS.paper};
  border: 1px solid ${DECK_CSS.line};
  border-radius: var(--radius-lg, 10px);
}

section .mermaid-placeholder svg {
  width: 100% !important;
  max-width: none !important;
  height: auto !important;
  max-height: 420px !important;
}

/* Callouts (deckCallouts) — same category tokens, title tint and radius recipe
 * as prose.css .callout; border: 0 prevents details.callout box borders. */
section .callout {
  --callout-color: var(--accent-strong);
  margin: 0 0 16px;
  padding: 12px 20px;
  border: 0;
  border-left: 3px solid var(--callout-color);
  border-radius: var(--radius-sm, 4px) var(--radius-lg, 10px) var(--radius-sm, 4px) var(--radius-lg, 10px);
  background-color: color-mix(in oklab, var(--callout-color) 8%, transparent);
  background-image: none;
  box-shadow: none;
  color: ${DECK_CSS.ink};
  font-size: 0.88em;
}

section .callout > :last-child {
  margin-bottom: 0;
}

section .callout-title {
  margin: 0 0 6px;
  font-weight: var(--font-weight-semibold);
  color: color-mix(in oklab, var(--callout-color) 45%, ${DECK_CSS.ink});
}

section details.callout > .callout-title {
  cursor: pointer;
}

section details.callout:not([open]) > .callout-title {
  margin-bottom: 0;
}

section .callout-info,
section .callout-todo {
  --callout-color: var(--accent);
}

section .callout-tip,
section .callout-success {
  --callout-color: var(--ok);
}

section .callout-question,
section .callout-warning {
  --callout-color: var(--warning);
}

section .callout-danger {
  --callout-color: var(--danger);
}

section .callout-example {
  --callout-color: var(--accent-strong);
}

section .callout-quote {
  --callout-color: var(--ink-3);
}

section .katex-display {
  margin: 8px 0 16px;
  overflow-x: auto;
  overflow-y: hidden;
}

section dl {
  margin: 0 0 16px;
}

section dt {
  font-weight: var(--font-weight-semibold);
  color: inherit;
}

section dd {
  margin: 0 0 8px;
  padding-inline-start: 1.2em;
  color: ${DECK_CSS["ink-2"]};
}

/* Task lists: ul padding/list-style overridden against section ul; the paper
 * checkbox box + stamp tick skin itself lives in tokens/prose.css on
 * .task-list-item so slides, Prose and React Markdown share one checkbox. */
section ul.task-list-container {
  list-style: none;
  padding-left: 0.25em;
}

section li.task-list-item {
  list-style: none;
}

/* Family marker strip: identical geometry to paper.css mark-highlight */
section mark {
  position: relative;
  display: inline-block;
  max-width: 100%;
  isolation: isolate;
  color: var(--ink);
  padding: 0 0.1em;
  background-color: transparent;
}

section mark::before {
  content: "";
  position: absolute;
  z-index: -1;
  bottom: calc((100% - 1em) / 2 - 0.02em);
  inset-inline: -0.22em;
  height: 0.26em;
  background: var(--highlight-bg);
  clip-path: polygon(
    0 14%,
    6% 4%,
    15% 10%,
    28% 2%,
    42% 11%,
    57% 5%,
    72% 11%,
    88% 3%,
    100% 9%,
    97% 36%,
    100% 61%,
    98% 83%,
    93% 100%,
    79% 92%,
    63% 100%,
    46% 93%,
    30% 100%,
    14% 93%,
    2% 100%,
    0 70%,
    3% 40%
  );
  transform: rotate(-0.5deg);
}

section u {
  text-decoration: underline;
  text-decoration-color: ${DECK_CSS.gold};
  text-underline-offset: 4px;
}

section del {
  color: ${DECK_CSS["ink-3"]};
}

section sup,
section sub {
  font-size: 0.7em;
}

/* Code blocks — PPT code panel (--code-bg ground, --line hairline, paper radius);
 * shiki dual-theme vars switch in HOST_CSS and print light on paper. */
section pre {
  margin: 0 0 16px;
  padding: 16px 24px;
  border: 1px solid ${DECK_CSS.line};
  border-radius: var(--radius-lg, 10px);
  background-color: ${DECK_CSS["code-bg"]};
  color: var(--shiki-light, ${DECK_CSS["code-fg"]});
  font-size: 20px;
  line-height: 32px;
  overflow: hidden;
}

section pre code {
  background: none;
  border: none;
  border-radius: 0;
  padding: 0;
  color: inherit;
  font-size: inherit;
}

section pre span {
  color: var(--shiki-light, ${DECK_CSS["code-fg"]});
}

section a[href^="#ref-"] {
  display: inline-block;
  transform: translateY(-0.2em);
  margin: 0 2px;
  padding: 0 6px;
  border-radius: var(--radius-sm, 4px);
  background-color: ${DECK_CSS.soft};
  color: ${DECK_CSS.accent};
  font-family: ${DECK_FONT_CSS.mono};
  font-size: 0.65em;
  font-weight: var(--font-weight-semibold);
  line-height: 1.6;
  text-decoration: none;
}

/* Tables: PPT comparison-table recipe — surface-2 header fill, bold ink header,
 * 2px header rule, 1px hairline rows, middle-aligned cells, sans labels. */
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 20px;
  line-height: 1.4;
  margin: 0 0 12px;
}

th,
td {
  padding: 8px 16px;
  border-bottom: 1px solid ${DECK_CSS.line};
  text-align: left;
  vertical-align: middle;
  font-family: ${DECK_FONT_CSS.sans};
}

th {
  background-color: ${DECK_CSS["surface-2"]};
  border-bottom: 2px solid var(--ink);
  color: inherit;
  font-weight: var(--font-weight-bold);
}

td {
  color: ${DECK_CSS["ink-2"]};
}

img {
  display: inline-block;
  vertical-align: middle;
  max-width: 100%;
  max-height: 380px;
  object-fit: contain;
  border-radius: var(--radius-lg, 10px);
}

/* Footer chrome: PPT footer hairline (FOOTER_RULE_Y) + mono bottom-left _footer
 * and bottom-right NN / NN pagination on one baseline. Borders print without
 * requiring background-graphics print settings. */
section > .deck-body::after {
  content: "";
  position: absolute;
  left: 88px;
  right: 88px;
  bottom: 52px;
  height: 0;
  border-top: 1px solid ${DECK_CSS.line};
}

section::after {
  content: attr(data-marpit-pagination) " / " attr(data-marpit-pagination-total);
  right: 88px;
  bottom: 16px;
  padding: 0;
  font-family: ${DECK_FONT_CSS.mono};
  font-size: 16px;
  line-height: 24px;
  color: ${DECK_CSS["ink-3"]};
}

section > header {
  position: absolute;
  top: 28px;
  right: 88px;
  font-family: ${DECK_FONT_CSS.mono};
  font-size: 16px;
  line-height: 24px;
  color: ${DECK_CSS["ink-3"]};
}

section > footer {
  position: absolute;
  bottom: 16px;
  left: 88px;
  margin: 0;
  font-family: ${DECK_FONT_CSS.mono};
  font-size: 16px;
  line-height: 24px;
  color: ${DECK_CSS["ink-3"]};
}

/* Custom _color pages (section[data-color]): the author's explicit text color
 * cascades through every text role, and chip/quote/callout/table surfaces use
 * currentColor washes so dark-cream inversions AND dark-on-photo pages both
 * stay legible. Placed before section.lead so plate rules win on lead pages. */
section[data-color] a,
section[data-color] li::marker,
section[data-color] blockquote,
section[data-color] dd,
section[data-color] td,
section[data-color] del,
section[data-color] .callout,
section[data-color] .callout-title,
section[data-color]::after,
section[data-color] > header,
section[data-color] > footer {
  color: inherit;
}

section[data-color] code {
  color: inherit;
  background-color: color-mix(in oklab, currentColor 11%, transparent);
  border-color: color-mix(in oklab, currentColor 22%, transparent);
}

section[data-color] a {
  text-decoration-color: currentColor;
}

section[data-color] blockquote {
  border-left-color: color-mix(in oklab, currentColor 45%, transparent);
  background-color: color-mix(in oklab, currentColor 8%, transparent);
}

section[data-color] td {
  border-bottom-color: color-mix(in oklab, currentColor 24%, transparent);
}

section[data-color] th {
  background-color: color-mix(in oklab, currentColor 9%, transparent);
  border-bottom-color: currentColor;
}

section[data-color] .callout {
  background-color: color-mix(in oklab, currentColor 7%, transparent);
}

section[data-color] > .deck-body::after {
  border-top-color: color-mix(in oklab, currentColor 25%, transparent);
}

/* Ink-plate lead cover (<!-- _class: lead -->): the EXACT physical carbon plate
 * of PPT hero/section slides via shared --deck-plate* custom properties and the
 * shared static top-left specular field. HOST_CSS remaps the same vars to
 * physical white paper + light ink on print. */
section.lead {
  display: flex;
  flex-direction: column;
  justify-content: center;
  background-color: ${DECK_CSS.plate};
  background-image: ${DECK_PLATE_SPECULAR_BG};
  color: ${DECK_CSS["plate-ink"]};
}

section.lead .deck-body {
  text-align: left;
}

section.lead h1,
section.lead h2 {
  font-size: ${MARP_TYPE.hero}px;
  line-height: 76px;
  color: ${DECK_CSS["plate-ink"]};
}

section.lead h3,
section.lead h4,
section.lead h5 {
  color: ${DECK_CSS["plate-ink"]};
}

section.lead strong {
  color: ${DECK_CSS["plate-gold"]};
}

section.lead p,
section.lead blockquote,
section.lead dd,
section.lead td {
  color: ${DECK_CSS["plate-muted"]};
}

section.lead a,
section.lead li::marker {
  color: ${DECK_CSS["plate-gold"]};
}

section.lead code {
  color: ${DECK_CSS["plate-gold"]};
  background-color: color-mix(in oklab, ${DECK_CSS["plate-gold"]} 14%, transparent);
  border-color: transparent;
}

section.lead blockquote {
  border-left-color: ${DECK_CSS["plate-gold"]};
  background-color: color-mix(in oklab, ${DECK_CSS["plate-ink"]} 7%, transparent);
}

section.lead .callout {
  background-color: color-mix(in oklab, ${DECK_CSS["plate-ink"]} 7%, transparent);
  color: ${DECK_CSS["plate-ink"]};
}

section.lead .callout-title,
section.lead th {
  color: ${DECK_CSS["plate-ink"]};
}

section.lead th {
  background-color: color-mix(in oklab, ${DECK_CSS["plate-ink"]} 10%, transparent);
  border-bottom-color: ${DECK_CSS["plate-ink"]};
}

section.lead td {
  border-bottom-color: var(--deck-plate-hairline);
}

section.lead::after {
  color: ${DECK_CSS["plate-faint"]};
}

section.lead > .deck-body::after {
  border-top-color: var(--deck-plate-hairline);
}
`;
