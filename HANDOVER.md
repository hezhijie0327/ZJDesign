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

- ZJDesign main has 12 unpushed commits (f910a19..HEAD): crypto split,
  editor-out-of-main packaging, playground full coverage + world map,
  BackToTop a11y, useImgFallback re-arm ref, MarkdownEditor composer props
  (autoGrow/onKeyDown/textareaClassName), UsageFooter (+formatTokens),
  lightbox scrim rule, tokens/map.css.
- searxng(zjsearch) pin → `0.1.4-<sha of UsageFooter>` (commits c02d7757 +
  48e1f1fe); blog pin → `0.1.4-c637e4e` (commit a8838d2).
- ZJKVM pin `0.1.4-e869fa4` is PUBLISHED — installable already.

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

## Queue — zjsearch (0-residual sweep)

1. AttachmentImg / result-card atoms → package (user-named).
2. Citation-link hover menu (citation hover popover) → package (user-named).
3. lib/styles.ts same-name collisions: local CHIP/MONO_CHIP/SEGMENT*/
   PAPER_STRIP mean different CSS than the package fragments — rename local
   (CHIP_TOUCH, SEGMENT_TOUCH*, ...) or parameterize the package; SCROLLBAR_NONE
   local copy → import (still duplicated).
4. preferences Switch fork (contrast-documented) → package variant prop.
5. CopyButton toast-feedback fork → package `feedback="toast"` variant.
6. AttachmentLightbox → compose package Lightbox/LightboxViewer.
7. HelpModal full swap → package Modal (scrim already token-bound).
8. Table adoption: StatsPage, EngineTable, CookieTab, KeyValueCard,
   buildTable, DebugPanels.
9. SearchBox combobox scaffolding → package (fetch + ghost layer stays).
10. noscript.css --ns-* hand palette → bind package tokens (bundle carries
    them); kill the hardcoded #241d0e submit color.
11. image/Lightbox.tsx fixed-dark zinc chrome: documented-intentional; decide
    whether to token-drive as a package "media chrome" tier.
12. README component list refresh (post-extraction).

## Queue — blog

1. Navigation → package NavBar + MobileMenu (medium: drawer technique).
2. Shell → package AppShell (keep SPA Link/ProgressBar/full-bleed outside).
3. Lightbox.tsx (304 lines) → package Lightbox/LightboxViewer/LightboxRoot
   (the package gallery viewer WAS extracted from this file).
4. CommandPalette → package Modal + useExitPresence + useDialogFocus + Kbd.
5. features/deck/DeckViewer → package DeckViewer (mountExtras hosts the
   Mermaid/KaTeX/image-fallback mounting).
6. SectionHeading (9 call sites): local `index` number prop has no package
   slot — add a package prop/variant, then swap + delete local.
7. prose.css overlap: trim the rules the package prose.css already carries
   (package + local load in cascade today); keep --tw-prose-* wiring, exam
   .blank slots, .geo-_/.stl-_ placeholders, .katex-error.
8. Prose.tsx delegated copy-code → package useCopy/copyText contract.
9. CameraMenu → package Dropdown; StoryBar stays app-specific.
10. scroll.ts jumpToSection → package scrollIntoViewAnimated/animateScroll;
    inline reduced-motion reads → the package reducedMotion().
11. META literal (~18 inline sites) → cn(META, ...).
12. moments.css moments-fade-up → package animate-fade-up preset.
13. moments stage floating camera window: canvas pipeline — only the chrome
    could take package CameraPreview (low priority).
14. moments.css #141311 letterbox: physical darkroom tint — keep or promote
    to a package token (decision).
15. After the pin bump: remove the now-duplicated `.lightbox::backdrop`
    rule from global.css (package behaviors.css carries it since 3b5f49b).

## Queue — ZJStudio (untouched this round)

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

1. Playground demo for UsageFooter (and the editor's composer props).
2. Consider a package "media chrome" fixed-dark tier (zjsearch zinc scale,
   ZJStudio darkroom) instead of per-app private palettes.
3. AGENTS.md subpath table is stale (crypto/node, deck, editor, layout,
   markdown, media, print missing).

## Verification recipes (all green this round)

- ZJDesign: `pnpm check && pnpm lint && pnpm test && pnpm build`
- ZJKVM: `pnpm tsc && pnpm lint && pnpm build`
- zjsearch (client/zjsearch): `pnpm lint:biome && pnpm lint:tsc && pnpm lint:cjk && pnpm build`
- blog: `pnpm lint:biome && pnpm lint:cjk && npx tsc --noEmit && pnpm build`
- zjsearch/blog were verified against the LOCAL ZJDesign via a temporary
  `file:` link (not committed); pins point at the to-be-published shas.
