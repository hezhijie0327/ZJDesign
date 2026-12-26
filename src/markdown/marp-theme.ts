// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

// The deck theme (the ZJBlog tools/deckTheme.css, family contract §5.2):
// marpit-scoped rules for the runtime MarpBlock. Synced 2026-12 with the
// ZJDesign deck design language (the playground deck template): warm-paper
// ground (--bg), the "ZJDesign." brandline with the gold dot top-left,
// torn-paper quote notes (clip synced with paper.css .paper-note), and the
// ink-plate lead cover (plate values are physical and never flip — same
// precedent as --scrim). The brandline latin face is the latin-serif stack
// hardcoded here to match playground DECK_FONT_CSS.latin-serif (no token
// var exists for it).

export const MARP_THEME_CSS = `/* Marpit theme "zjblog": build-time theme for deck slides (registered as the
 * default theme by tools/deck.ts via themeSet.add). Colors/fonts all reference
 * site token variables (src/styles/tokens.css), so the deck automatically
 * cross-fades with the site's light/dark theme — the ink-plate lead cover is
 * the one exception: its values are physical and never flip.
 *
 * Note that marpit scopes this file's selectors under \`div.marpit > section\`
 * (verified in the output), so only "light-mode defaults" are written here;
 * selectors relying on an html.dark ancestor would be broken by the scoping
 * rewrite and belong in DeckViewer's host CSS (e.g. the shiki dark switch).
 * Font sizes are px (canvas fixed at 1280×720, scaled as a whole by the
 * player's transform). Selectors are ordered by ascending specificity
 * (biome noDescendingSpecificity): the .lead overrides go last. */

/* @theme zjblog */

section {
  position: relative;
  width: 1280px;
  height: 720px;
  padding: 72px 88px;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 28px;
  line-height: 1.65;
}

/* Brandline chrome: the "ZJDesign." wordmark rides top-left on every slide
 * (default-chrome size; only the lead cover runs larger). The gold dot is
 * the family signature — painted with a background-clip gradient so a pure
 * CSS pseudo-element can carry the two-tone wordmark; without clip support
 * the wordmark degrades to plain ink. The 92.5% split lands on the period
 * for the latin-serif metrics (visually verified). */
section::before {
  content: "ZJDesign.";
  position: absolute;
  top: 30px;
  left: 88px;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 17px;
  font-weight: var(--font-weight-bold);
  letter-spacing: -0.01em;
  color: var(--ink);
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  section::before {
    background: linear-gradient(90deg, var(--ink) 0 92.5%, var(--accent-strong) 92.5%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
}

/* Slide heading levels: deck.ts demotes all headings one level at build time
 * (h1 is ceded to the post title), so a \`#\` slide title renders as h2 and a
 * \`##\` subtitle as h3 — sizes here are configured for the demoted, effective
 * levels (60/44/32); do not tune them thinking in source-level terms. */
h1,
h2,
h3,
h4,
h5,
h6 {
  font-family: var(--font-serif);
  font-weight: var(--font-weight-bold);
  letter-spacing: -0.01em;
  line-height: 1.25;
  color: var(--ink);
}

h1,
h2 {
  font-size: 60px;
  margin: 0 0 28px;
}

h3 {
  font-size: 44px;
  margin: 0 0 24px;
}

h4 {
  font-size: 32px;
  margin: 0 0 18px;
}

h5 {
  font-size: 26px;
  margin: 0 0 16px;
}

p {
  margin: 0 0 0.8em;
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
  margin: 0 0 0.8em;
  padding-left: 1.4em;
}

li {
  margin-block: 0.35em;
}

li::marker {
  color: var(--accent-strong);
}

/* Quotes are torn paper notes (family contract §7): a blank paper slip with
   torn top/bottom edges and a drop shadow (clip-path cuts box-shadow). The
   polygon is synced with paper.css .paper-note — keep the two in lockstep. */
blockquote {
  margin: 0 0 0.8em;
  padding: 20px 28px;
  background: var(--surface);
  color: var(--ink-2);
  clip-path: polygon(
    1% 2%,
    7% 0.5%,
    16% 1.8%,
    29% 0%,
    42% 1.8%,
    56% 0.4%,
    69% 1.8%,
    83% 0%,
    94% 1.6%,
    99.2% 3%,
    100% 13%,
    99.4% 28%,
    100% 44%,
    99% 61%,
    100% 77%,
    99.3% 91%,
    97.2% 100%,
    86% 99%,
    71% 100%,
    56% 98.6%,
    41% 100%,
    27% 99.2%,
    13% 100%,
    3.2% 98.6%,
    0% 91%,
    1.4% 75%,
    0% 59%,
    1.8% 43%,
    0.4% 27%,
    1% 13%
  );
  filter: drop-shadow(0 6px 12px color-mix(in oklab, var(--ink) 14%, transparent));
}

blockquote p {
  margin: 0;
}

hr {
  height: 3px;
  border: none;
  border-radius: 2px;
  background: var(--line);
  margin: 1em 0;
}

/* Inline code */
section code {
  font-family: var(--font-mono);
  font-size: 0.82em;
  background: var(--surface-2);
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 0.08em 0.35em;
}

/* Key chips (raw HTML <kbd>) */
section kbd {
  font-family: var(--font-mono);
  font-size: 0.8em;
  color: var(--ink);
  background: var(--surface-2);
  border: 1px solid var(--line);
  border-bottom-width: 2px;
  border-radius: 8px;
  padding: 0.1em 0.5em;
}

/* Mermaid diagrams (same placeholder container as the site; DeckViewer mounts
   MermaidRenderer for lazy rendering): keep block (flex would shrink-to-fit
   the outer layer and the svg's width:100% circular dependency falls back to
   the 300px default width) + fill the content width, capped at 430px so it
   does not blow apart the fixed-height 720px slide */
section .mermaid-placeholder {
  margin: 0 auto 0.8em;
}

section .mermaid-placeholder svg {
  width: 100% !important;
  max-width: none !important;
  height: auto !important;
  max-height: 430px !important;
}

/* Callouts (ported in deckCallouts; category colors align with prose.css's
   token mapping) */
section .callout {
  --callout-color: var(--accent-strong);
  margin: 0 0 0.8em;
  padding: 16px 22px;
  border-left: 3px solid var(--callout-color);
  border-radius: 0 12px 12px 0;
  background: color-mix(in oklab, var(--callout-color) 7%, var(--surface));
  font-size: 0.82em;
}

section .callout > :last-child {
  margin-bottom: 0;
}

section .callout-title {
  font-weight: var(--font-weight-semibold);
  color: color-mix(in oklab, var(--callout-color) 45%, var(--ink));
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

/* KaTeX: center display math and cap its width to keep it inside the canvas */
section .katex-display {
  margin: 0.4em 0 0.8em;
  overflow-x: auto;
  overflow-y: hidden;
}

/* Definition lists */
section dl {
  margin: 0 0 0.8em;
}

section dt {
  font-weight: var(--font-weight-semibold);
  color: var(--ink);
}

section dd {
  margin: 0 0 0.6em;
  padding-inline-start: 1.2em;
  color: var(--ink-2);
}

/* Task lists: checkboxes are purely decorative (aria-hidden at build time);
   hide the native list marker */
section li:has(> input[type="checkbox"]) {
  list-style: none;
  margin-inline-start: -1.1em;
}

/* Inline marks (raw HTML): <mark>/<u>/<del>/<sup>/<sub>.  mark carries the
   family marker-strip emphasis (paper.css mark-highlight); the polygon is
   inlined because the theme css can render outside the app document --
   sync with --torn-strip-clip there (Section 7). */
section mark {
  position: relative;
  display: inline-block;
  max-width: 100%;
  isolation: isolate;
  color: var(--ink);
  padding: 0 0.15em;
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

/* raw <hr> (at the markdown layer ---/*** are all page breaks; a rule can
   only be written as explicit HTML) */
section hr {
  height: 3px;
  border: none;
  border-radius: 2px;
  background: var(--line);
  margin: 1em 0;
}

/* Code blocks (re-highlighted at build time by deck.ts into shiki dual-theme
 * variables; light-mode defaults here, dark-mode switch in DeckViewer's host
 * CSS) */
section pre {
  margin: 0 0 0.8em;
  padding: 20px 26px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--code-bg);
  color: var(--shiki-light, var(--ink));
  font-size: 21px;
  line-height: 1.6;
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
  color: var(--shiki-light, var(--ink));
}

/* Citation chip (#ref-n links emitted by citeToLinks) */
section a[href^="#ref-"] {
  display: inline-block;
  transform: translateY(-0.2em);
  margin: 0 0.15em;
  padding: 0 0.45em;
  border-radius: 8px;
  background: var(--accent-soft);
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 0.62em;
  font-weight: var(--font-weight-semibold);
  line-height: 1.7;
  text-decoration: none;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.86em;
  margin: 0 0 0.8em;
}

th,
td {
  padding: 10px 18px;
  border-bottom: 1px solid var(--line);
  text-align: left;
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
  max-width: 100%;
  /* The slide canvas has a fixed height: images must not push content past
     720px (overflow is clipped) */
  max-height: 480px;
  object-fit: contain;
  border-radius: 12px;
}

/* Page numbers: marpit normalization already positions section::after
 * (bottom right, padding: inherit); the theme only handles appearance. The
 * directive is off by default; enable with <!-- paginate: true --> in a deck */
section::after {
  font-family: var(--font-mono);
  font-size: 17px;
  color: var(--ink-3);
}

/* Title-slide variant: <!-- _class: lead --> renders the ink-plate cover
 * (placed last, overriding every element default above). Plate values are
 * physical and never flip with the host theme — the deck template's cover
 * chrome is the design of record (plate #201d17 / plate-ink #faf9f6 /
 * plate-muted #a8a49b / plate-faint #8f8b81). */
section.lead {
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  background: #201d17;
  color: #faf9f6;
}

section.lead h1,
section.lead h2 {
  font-size: 76px;
  color: #faf9f6;
}

section.lead h3,
section.lead h4,
section.lead h5,
section.lead strong {
  color: #faf9f6;
}

section.lead p {
  color: #a8a49b;
}

section.lead a {
  color: var(--accent-strong);
}

section.lead::before {
  font-size: 22px;
  color: #faf9f6;
}

@supports (-webkit-background-clip: text) or (background-clip: text) {
  section.lead::before {
    background: linear-gradient(90deg, #faf9f6 0 92.5%, var(--accent-strong) 92.5%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
}

section.lead::after {
  color: #8f8b81;
}
`;
