# HANDOVER — family-wide ZJDesign extraction sweep (2026-12-02)

Round goal: every frontend element in blog / ZJKVM / searxng(zjsearch) / ZJStudio
must come from `@hezhijie0327/zjdesign` — zero residual local UI. The
mechanical 1:1 extractions are DONE and committed; the heavier architectural
swaps are queued below. Delete this file when the list is empty.

## State: gated on ONE push

All family pins point at UNPUBLISHED ZJDesign commits. Pushing ZJDesign main
publishes via release.yml (lint+test+build gated), after which
`pnpm install` succeeds in the consumers. Nothing else is pending on the
package side.

- ZJDesign main has ~20 unpushed commits: crypto split, editor-out-of-main
  packaging, playground full coverage + world map + UsageFooter demo,
  BackToTop a11y, useImgFallback re-arm ref, MarkdownEditor composer props,
  UsageFooter (+formatTokens), CopyButton/ClickToCopy `feedback="toast"`,
  the Switch contrast-audited knob recipe, lightbox scrim rule,
  tokens/map.css, AGENTS.md subpath refresh.
- searxng(zjsearch) pin → `0.1.4-efaf6ff` (5 commits); blog pin →
  `0.1.4-efaf6ff` (2 commits this round); ZJKVM pin `0.1.4-e869fa4`
  published; ZJStudio pin `0.1.4-f0ec0e6` published (its swaps need no new
  package APIs).

## Done in round 5 (final push of this session)

- zjsearch: the help dialog collapses into the package Modal (consumers
  pass `open`; the useExitPresence choreography is the Modal's), the cookie
  records table + the tool-output table adopt the package Table, the
  noscript face binds the package tokens (the --ns-* hex mirrors and the
  .lightbox-style scrim literal are gone; the .zjs-noscript selector was
  briefly clipped by the binding pass and restored), and the touch-tier
  fragments stop borrowing package names (CHIP_TOUCH etc., 30 files).
- blog: the camera picker → package Dropdown (its open menu now owns the
  Escape keypress via stopPropagation — the stage's gestures no longer drop
  on the same keypress), the article lightbox (304 lines) → package
  LightboxViewer, the navigation → package NavBar (center slot) + MobileMenu
  sheet + Wordmark, the deck viewer collapses into the package DeckViewer
  (mountExtras hosts the mermaid islands + image door; the package HOST_CSS
  first caught up with the blog's fullscreen/shiki evolution), Prose's
  copy-code rides the package copyText, and the lightbox backdrop rule left
  global.css.
- ZJStudio: the asset picker + print artifact preview → package Modal, the
  workshop image walk → LightboxViewer, the steer composer + fusion prompt
  → AutoGrowTextarea, three hand-rolled tab bars → Segmented, the top bar →
  package NavBar (centerClass escape hatch) + Wordmark (re-exported from
  the layout barrel), the asset-picker pill wears BTN_OUTLINE, dead
  SEGMENT imports/fragments removed.
- ZJDesign: CopyButton/ClickToCopy feedback="toast", the Switch contrast
  recipe, useFloatPanel + FloatPanel, Dropdown owns Escape, NavBar
  centerClass, layout barrel re-exports Wordmark, the deck HOST_CSS caught
  up, the editor composer props + UsageFooter demos, the AGENTS.md subpath
  table, the playground double-navbar fix.
- Decisions recorded (kept app-side deliberately):
  - blog Shell: app composition (SPA ProgressBar, skip link, OG page,
    full-bleed moments) — the chrome pieces are all package components.
  - blog CommandPalette: scrim/panel ride MODAL_SCRIM/CARD values; the
    top-anchored palette layout differs from Modal's centered contract.
  - key-value detail tables (th-label rows, per-cell widgets) keep
    semantic raw markup — no columnar shape for the package Table.
  - zjsearch SearchBox: the searx server protocol + ghost-completion layer
    is app domain; the keyboard/ARIA scaffolding duplicates the package
    SearchBox and stays a known fork.
  - zjsearch image/Lightbox + ZJStudio darkroom tints: fixed-dark media
    chrome, documented-intentional.
  - blog prose.css: the local file carries the @tailwindcss/typography
    wiring + app-only rules (exam blanks, geo/stl placeholders); the
    overlap with the package prose.css still needs a rule-by-rule trim.

## Done in round 4 (same session, continuing)

- zjsearch: AttachmentLightbox DELETED — 241 lines (Lightbox +
  AttachmentImg + LightboxItem) collapse into the package LightboxViewer
  (4 consumers, localized labels). The citation hover panels rebuild on
  the NEW package primitives `useFloatPanel` + `FloatPanel` (anchored,
  viewport-clamped, 120ms leave grace, portalled paper face; panel
  activation via onClick) — citationChips keeps only the favicon chain
  and source-meta mapping (-147 lines of mechanism).
- ZJDesign: playground double-navbar FIXED (the shell adopted AppShell but
  kept its own NavBar child — AppShell's empty brand band rendered above
  it; brand/actions move into AppShell's slots, 70eaeab).
- pins: zjsearch → 0.1.4-<latest>, blog → 0.1.4-efaf6ff+.

## Done in round 3 (same session, continuing)

- zjsearch: copy family + switch + SCROLLBAR_NONE (commit 672bafa5) — the
  CopyButton/ClickToCopy fork and the preferences switch fork are DELETED,
  SCROLLBAR_NONE re-exports from the package. Pin bumped again.
- blog: jumpToSection/fade-up/META/backdrop (505fbb6); SectionHeading swap
  across 9 pages (56d682a — variant=plain, index→eyebrow rename; the local
  file is DELETED; no package change was needed).
- ZJStudio: three hand-rolled tab bars → package Segmented (b042287).
- ZJDesign: CopyButton/ClickToCopy feedback="toast", Switch contrast recipe,
  UsageFooter playground demo, AGENTS.md table.

## Done in round 2 (this session, committed)

- zjsearch: CopyButton/ClickToCopy fork DELETED (package `feedback="toast"`
  — shapes proved identical); preferences switch fork DELETED (package
  Switch carries the contrast-audited recipe); SCROLLBAR_NONE re-exported
  from package fragments.
- blog: jumpToSection rides package scrollIntoViewAnimated; moments fade-up
  rides --animate-fade-up; META literals → fragment; the local lightbox
  backdrop rule removed (behaviors.css owns it).
- ZJDesign: Switch contrast recipe family-wide (from the ZJSearch audit);
  copy family toast feedback; UsageFooter playground demo; AGENTS.md
  subpath table reflects crypto/node, deck, editor, layout, markdown,
  media, print.

## Done this round (committed in the four repos)

- ZJKVM: useIsMobile deleted; SHEET/TOOLBAR/SCROLLBAR_NONE/ICON_BTN/EYEBROW/
  BTN_OUTLINE/INPUT/Wordmark/pulse-soft/Footer adopted; THEME_BOOTSTRAP now
  injected from the package via a transformIndexHtml plugin; dead deps
  (clsx/tailwind-merge) dropped; pin bumped; AGENTS.md stale line fixed.
- zjsearch: Meter/SortHeader/tableSort/ClampReveal/dialogFocus/imgFallback/
  zoomPan/motion copies deleted (package imports; ClampReveal passes i18n
  labels); HelpModal scrim → var(--scrim), hotkeys → Kbd; both AI ask
  composers → package MarkdownEditor (toolbar wraps selection, Enter-to-send
  stays host-side); AiRunFooter → package UsageFooter (thin i18n wrapper);
  vite externalizes `three`.
- blog: BackToTop/Footer/PostNav/CopyMarkdownButton/useInView/useImgFallback/
  MermaidRenderer/StlViewer deleted (package imports; PostNav takes labels +
  SPA Link; CopyButton takes the markdown fetch getter; Prose + deck mount
  MermaidBlock/StlBlock); moments help backdrop → --scrim, vignette derives
  via color-mix; travel-map choreography CSS removed from global.css (map.css
  ships in package tokens); tools/crypto.ts → crypto/node subpath.
- ZJDesign package fixes found by the sweep: crypto barrel imported
  node:crypto into every browser graph (seal split → `./crypto/node`); the
  main entry dragged the 269 kB markdown stack via the editor re-export;
  lightbox scrim rule was missing (blog carried it); `.travel-map` skin
  moved from blog global.css into tokens/map.css; BackToTop lost the
  aria-hidden/tabIndex/translate refinement; useImgFallback lost the
  prerendered re-arm ref in extraction.

## Residue — the short true list (after round 5)

1. ZJStudio JobsPage ledger table → package Table (records shape — verify
   cells then swap; the other ZJStudio/zjsearch tables kept semantic raw
   markup by decision).
2. ZJStudio library/Lightbox darkroom: the dialog chrome → Modal +
   useDialogFocus (the retouch controls stay domain); the #121110/#17150f
   tints need the fixed-dark-chrome decision.
3. blog prose.css: the rule-by-rule trim against the package prose.css
   (the local file keeps the typography wiring + app-only rules).
4. ZJStudio lib/styles BTN_GOLD_SM: single consumer — rename upstream or
   accept as the studio's gold CTA tier (decision).
5. zjsearch SearchBox + image/Lightbox fixed-dark: documented decisions,
   stay app-side.

## Queue — zjsearch (0-residual sweep)

1. AttachmentImg / result-card atoms → package (user-named).
2. Citation-link hover menu (citation hover popover) → package (user-named).
3. lib/styles.ts same-name collisions: local CHIP/MONO_CHIP/SEGMENT*/
   PAPER_STRIP mean different CSS than the package fragments — rename local
   (CHIP_TOUCH, SEGMENT_TOUCH*, ...). SEGMENT* lost its tab-bar consumers
   in ZJStudio round 3, but zjsearch's own 13px tier remains — same-named,
   different recipe. Rename or parameterize still open.
4. AttachmentLightbox → compose package Lightbox/LightboxViewer.
5. HelpModal full swap → package Modal (scrim already token-bound).
6. Table adoption: StatsPage, EngineTable, CookieTab, KeyValueCard,
   buildTable, DebugPanels.
7. SearchBox combobox scaffolding → package (fetch + ghost layer stays).
8. noscript.css --ns-* hand palette → bind package tokens (bundle carries
   them); kill the hardcoded #241d0e submit color.
9. image/Lightbox.tsx fixed-dark zinc chrome: documented-intentional; decide
   whether to token-drive as a package "media chrome" tier.
10. README component list refresh (post-extraction).

## Queue — blog

1. Navigation → package NavBar + MobileMenu (medium: drawer technique).
2. Shell → package AppShell (keep SPA Link/ProgressBar/full-bleed outside).
3. Lightbox.tsx (304 lines) → package Lightbox/LightboxViewer/LightboxRoot
   (the package gallery viewer WAS extracted from this file).
4. CommandPalette → package Modal + useExitPresence + useDialogFocus + Kbd.
5. features/deck/DeckViewer → package DeckViewer (mountExtras hosts the
   Mermaid/KaTeX/image-fallback mounting).
6. prose.css overlap: trim the rules the package prose.css already carries
   (package + local load in cascade today); keep --tw-prose-* wiring, exam
   .blank slots, .geo-_/.stl-_ placeholders, .katex-error.
7. Prose.tsx delegated copy-code → package useCopy/copyText contract.
   (round 2 done: scroll.ts/moments-fade-up/META/backdrop — committed
   505fbb6.)9. CameraMenu → package Dropdown; StoryBar stays app-specific.
8. moments stage floating camera window: canvas pipeline — only the chrome
   could take package CameraPreview (low priority).
9. moments.css #141311 letterbox: physical darkroom tint — keep or promote
   to a package token (decision).

## Queue — ZJStudio (form controls done in round 1: Slider/Switch/SCROLLBAR_NONE/red scale/dead deps — commit c7138c4)

1. AppShell.tsx hand-rolled → package AppShell + NavBar + Wordmark.
2. workspace-chrome ImageViewer overlay → package Lightbox.
3. AssetPicker + PrintPage artifact dialog → package Modal.
4. panels.tsx two raw `<input type=range>` → package Slider (onCommit fits
   the history-commit contract).
5. PrintPage/WorkshopPage raw checkboxes → package Switch.
6. ListPage/JobsPage/LibraryPage hand SEGMENT* tab bars → package Segmented.
7. library/Lightbox darkroom: swap dialog chrome to package Modal +
   useDialogFocus; #121110/#17150f raw tints → token decision.
8. JobsPage raw table → package Table; two textareas → AutoGrowTextarea.
9. Inline CARD/BTN_OUTLINE/CHIP class strings (WorkshopPage/PrintPage/
   EditPage/ListPage/JobsPage/AssetPicker/quick-tools/workspace-chrome) →
   fragments via cn().
10. usage.tsx scrollbar-hide → SCROLLBAR_NONE; delete the global.css
    @utility scrollbar-hide.
11. global.css red scale hexes → color-mix from --danger; drop the
    #1a1a1a fallback on --color-surface-2.
12. Dead deps: react-markdown + remark-gfm (Markdown comes from the package).
13. lib/styles.ts local SEGMENT*/BTN_GOLD_SM forks → rename or upstream.

## Queue — ZJDesign package

1. Playground demo for the editor's composer props (UsageFooter demo done).
2. Consider a package "media chrome" fixed-dark tier (zjsearch zinc scale,
   ZJStudio darkroom) instead of per-app private palettes.
3. SectionHeading: no package change needed — blog swaps use the existing
   `variant="plain"` (local `index` prop renames to `eyebrow`).

## Verification recipes (all green this round)

- ZJDesign: `pnpm check && pnpm lint && pnpm test && pnpm build`
- ZJKVM: `pnpm tsc && pnpm lint && pnpm build`
- zjsearch (client/zjsearch): `pnpm lint:biome && pnpm lint:tsc && pnpm lint:cjk && pnpm build`
- blog: `pnpm lint:biome && pnpm lint:cjk && npx tsc --noEmit && pnpm build`
- zjsearch/blog were verified against the LOCAL ZJDesign via a temporary
  `file:` link (not committed); pins point at the to-be-published shas.
