// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

// The family Marp theme ("zjblog"): marpit-scoped CSS for compileDeck / DeckViewer
// / MarpBlock. Synced with the Golden Matter brand deck language: paper ground
// (--bg) with a restrained static diffuse light field, ink text on the normative
// weight ladder, ONE amber accent used sparingly, cotton paper quotes/notes, and
// an ink-plate `lead` variant derived from theme tokens via light-dark() so it
// stays a deep ink slab on BOTH light and dark/black tiers (never an inverted
// light plate, never raw hex literals).
//
// Rendering notes:
// - `inlineSVG: false` in marpCompile.ts scopes every selector under
//   `div.marpit > section`; `postProcessSlide` wraps slide children in
//   `.deck-body` (measured by deckFit.ts) and demotes headings at the host's
//   option (`demoteHeadings` -> source `#` becomes h2).
// - Fixed 1280×720 canvas (explicitly exempt from fluid rem type ladders in
//   DESIGN.md §9); body 24px (= 18pt on the 960pt-wide 16:9 sheet), 4px-grid
//   rhythm and φ spacing proportions. Ancestor theme classes (`.dark`) cannot be
//   written here because Marpit scopes selectors; dark shiki & print paper
//   hygiene live in `HOST_CSS` (src/deck/DeckPlayerChrome.tsx).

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
  width: 1280px;
  height: 720px;
  box-sizing: border-box;
  padding: 76px 88px 68px;
  background-color: var(--bg);
  background-image: var(--paper-wash);
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 24px;
  line-height: 1.5;
  line-break: strict;
  word-break: normal;
  overflow-wrap: break-word;
  font-synthesis: weight;
}

/* Brandline chrome: "ZJDesign." in Georgia with the period split at 93.6%
 * (measured width ratio of "ZJDesign" to "ZJDesign." in Georgia = 93.63%),
 * dot colored by the fixed brand token --brand-period. Plain color fallback
 * for engines without background-clip: text. */
section::before {
  content: "ZJDesign.";
  position: absolute;
  top: 28px;
  left: 88px;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 20px;
  font-weight: var(--font-weight-bold);
  line-height: 1.2;
  letter-spacing: -0.01em;
  color: var(--ink);
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  section::before {
    background: linear-gradient(90deg, var(--ink) 0 93.6%, var(--brand-period) 93.6%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
}

/* Heading ramp on the φ ladder from 24px body (24 → 40 → 56/64), 4px-grid line
 * heights and margins. Hosts with demoteHeadings render titles as h2. */
h1,
h2,
h3,
h4,
h5,
h6 {
  margin: 0 0 20px;
  font-family: var(--font-serif);
  font-weight: var(--font-weight-bold);
  letter-spacing: -0.015em;
  line-height: 1.25;
  color: var(--ink);
  text-wrap: balance;
}

h1,
h2 {
  font-size: 56px;
  line-height: 68px;
  margin-bottom: 20px;
}

h3 {
  font-size: 40px;
  line-height: 48px;
}

h4 {
  font-size: 32px;
  line-height: 40px;
  margin-bottom: 16px;
}

h5,
h6 {
  font-size: 28px;
  line-height: 36px;
  margin-bottom: 12px;
}

p {
  margin: 0 0 12px;
}

a {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 4px;
}

strong {
  color: var(--ink);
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
  color: var(--accent);
}

/* Quotes: matte cotton paper slip on the page ground — opaque paper fill,
 * hairline border and static card elevation; never glossy, never clipped so
 * text bounds match clean rectangles on paper. */
blockquote {
  margin: 0 0 16px;
  padding: 16px 24px;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg, 10px);
  background-color: var(--paper);
  background-image: var(--paper-wash);
  box-shadow: var(--shadow-card);
  color: var(--ink-2);
}

blockquote p {
  margin: 0;
  color: var(--ink-2);
}

hr {
  height: 1px;
  border: none;
  background: var(--line);
  margin: 24px 0;
}

/* Two-column layout variant (<!-- _class: cols -->): the deck-demo.md recipe
 * references '.cols', which previously had no theme rule at all. */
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

/* Inline code & key chips */
section code {
  font-family: var(--font-mono);
  font-size: 0.85em;
  font-weight: var(--font-weight-normal);
  background-color: var(--surface-2);
  border: 1px solid var(--line);
  border-radius: var(--radius-sm, 4px);
  padding: 1px 6px;
}

section kbd {
  font-family: var(--font-mono);
  font-size: 0.85em;
  font-weight: var(--font-weight-medium);
  color: var(--ink);
  background-color: var(--surface-2);
  border: 1px solid var(--line);
  border-bottom-width: 2px;
  border-radius: var(--radius-md, 6px);
  padding: 2px 8px;
}

section .mermaid-placeholder {
  margin: 0 auto 16px;
}

section .mermaid-placeholder svg {
  width: 100% !important;
  max-width: none !important;
  height: auto !important;
  max-height: 420px !important;
}

/* Callouts (deckCallouts) — token-mapped, opaque paper surfaces */
section .callout {
  --callout-color: var(--accent-strong);
  margin: 0 0 16px;
  padding: 12px 20px;
  border-left: 3px solid var(--callout-color);
  border-radius: 0 var(--radius-md, 6px) var(--radius-md, 6px) 0;
  background-color: color-mix(in oklab, var(--callout-color) 7%, var(--paper));
  font-size: 0.88em;
}

section .callout > :last-child {
  margin-bottom: 0;
}

section .callout-title {
  font-weight: var(--font-weight-semibold);
  color: var(--ink);
}

section details.callout > .callout-title {
  cursor: pointer;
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
  color: var(--ink);
}

section dd {
  margin: 0 0 8px;
  padding-inline-start: 1.2em;
  color: var(--ink-2);
}

section li:has(> input[type="checkbox"]) {
  list-style: none;
  margin-inline-start: -1.1em;
}

/* Family marker strip: em-box bottom anchored, never a top slice */
section mark {
  position: relative;
  display: inline-block;
  max-width: 100%;
  isolation: isolate;
  color: var(--ink);
  padding: 0 0.12em;
}

section mark::before {
  content: "";
  position: absolute;
  z-index: -1;
  bottom: calc((100% - 1em) / 2 - 0.02em);
  inset-inline: -0.2em;
  height: 0.26em;
  background-color: var(--highlight-bg);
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
}

section u {
  text-decoration: underline;
  text-decoration-color: var(--accent-strong);
  text-underline-offset: 4px;
}

section del {
  color: var(--ink-3);
}

section sup,
section sub {
  font-size: 0.7em;
}

/* Code blocks — shiki dual-theme vars (dark switch in HOST_CSS, light forced on paper) */
section pre {
  margin: 0 0 16px;
  padding: 16px 24px;
  border: 1px solid var(--line);
  border-radius: var(--radius-lg, 10px);
  background-color: var(--code-bg);
  color: var(--shiki-light, var(--code-fg));
  font-size: 20px;
  line-height: 32px;
  overflow: hidden;
}

section pre code {
  background: none;
  border: none;
  border-radius: 0;
  padding: 0;
  font-size: inherit;
}

section pre span {
  color: var(--shiki-light, var(--code-fg));
}

section a[href^="#ref-"] {
  display: inline-block;
  transform: translateY(-0.2em);
  margin: 0 2px;
  padding: 0 6px;
  border-radius: var(--radius-sm, 4px);
  background-color: var(--accent-soft);
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.65em;
  font-weight: var(--font-weight-semibold);
  line-height: 1.6;
  text-decoration: none;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 20px;
  line-height: 1.4;
  margin: 0 0 12px;
}

th,
td {
  padding: 4px 16px;
  border-bottom: 1px solid var(--line);
  text-align: left;
  vertical-align: top;
}

th {
  border-bottom: 2px solid var(--ink-3);
  color: var(--ink);
  font-weight: var(--font-weight-semibold);
}

td {
  color: var(--ink-2);
}

img {
  display: inline-block;
  vertical-align: middle;
  max-width: 100%;
  max-height: 380px;
  object-fit: contain;
  border-radius: var(--radius-lg, 10px);
}

section::after {
  right: 88px;
  bottom: 26px;
  padding: 0;
  font-family: var(--font-mono);
  font-size: 20px;
  line-height: 1.2;
  color: var(--ink-3);
}

/* Marpit _header / _footer directives: sit in the outer corners away from the
 * top-left brandline (top-right) and bottom-right pagination (bottom-left). */
section > header {
  position: absolute;
  top: 28px;
  right: 88px;
  font-size: 20px;
  line-height: 1.2;
  color: var(--ink-3);
}

section > footer {
  position: absolute;
  bottom: 28px;
  left: 88px;
  font-size: 20px;
  line-height: 1.2;
  color: var(--ink-3);
}

/* Ink-plate lead cover (<!-- _class: lead -->). Uses local token-derived
 * variables so the slab stays deep carbon ink in light/dark/black without
 * raw hex literals or flipped light text; HOST_CSS re-maps the same variables
 * to physical white paper + light ink on print. */
section.lead {
  --plate-ground: light-dark(var(--ink), var(--code-bg));
  --plate-ink: light-dark(var(--bg), var(--ink));
  --plate-muted: light-dark(color-mix(in oklab, var(--bg) 78%, var(--ink)), var(--ink-2));
  --plate-faint: light-dark(color-mix(in oklab, var(--bg) 64%, var(--ink)), var(--ink-3));
  --plate-accent: var(--accent-strong);
  display: flex;
  flex-direction: column;
  justify-content: center;
  background-color: var(--plate-ground);
  color: var(--plate-ink);
}

section.lead .deck-body {
  text-align: left;
}

section.lead h1,
section.lead h2 {
  font-size: 64px;
  line-height: 76px;
  color: var(--plate-ink);
}

section.lead h3,
section.lead h4,
section.lead h5,
section.lead strong {
  color: var(--plate-ink);
}

section.lead p {
  color: var(--plate-muted);
}

section.lead a,
section.lead li::marker {
  color: var(--plate-accent);
}

section.lead::before {
  color: var(--plate-ink);
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  section.lead::before {
    background: linear-gradient(90deg, var(--plate-ink) 0 93.6%, var(--brand-period) 93.6%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
}

section.lead::after {
  color: var(--plate-faint);
}
`;
