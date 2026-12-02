# HANDOVER — family-wide ZJDesign extraction sweep (2026-12-02)

Round goal: every frontend element in blog / ZJKVM / searxng(zjsearch) / ZJStudio
must come from `@hezhijie0327/zjdesign` — zero residual local UI. ZJBlog has
reached zero residual UI (round 7, pushed). The remaining repos (ZJKVM /
zjsearch / ZJStudio) should adopt the same bricks next. Delete this file when
the list is empty.

## State: blog / ZJKVM / zjsearch DONE — ZJStudio + family docs remain

ZJDesign published through `0.2.0-a447e2b` (npm `latest`). Three consumers
have completed the full consolidation & shared-i18n pass:

- ZJBlog (`361ecd4`, 67 files, net −5,061 lines across rounds 7–9)
- ZJKVM (`9dea06e`, 46 files, net −78 lines)
- ZJSearch (`0a87669f` + language/header fix, 245 files, net −1,342 lines,
  19 redundant deps dropped)

## Done in round 10 (pushed)

- ZJDesign (`a447e2b`):
  - Merged `section a[href^="#ref-"]` citation chip rules and
    `var(--shiki-light, var(--ink))` fallback into `MARP_THEME_CSS`.
  - Added optional `className` to `BackToTop` and `onAction` to `NotFound`.
- ZJKVM (`9dea06e`):
  - Rebuilt `lib/i18n.tsx` on `@hezhijie0327/zjdesign/i18n` (`LocaleProvider`
    - `createTranslator`, preserving `zjkvm-language` storage) and dropped 7
      package-owned theme/nav keys.
  - Adopted `InstallAppButton`, default `ThemeToggle`/`LanguageToggle` labels,
    `Tape`, `IconButton`; deleted redundant `shell/Statusbar.tsx` (unified
    onto package `Footer`).
- ZJSearch (`0a87669f` + follow-up fix):
  - Deleted 12 local duplicate/re-export files: `lib/format.ts`,
    `lib/deck/{compile.ts,deckCallouts.ts,deckTheme.css}`,
    `lib/{cn,markdownParts}.ts`, `components/{SettingParts,Brand}.tsx`,
    `pages/results/BackToTop.tsx`, `src/types/*.d.ts`.
  - Wrapped `App` in package `LocaleProvider`; unified 404 + thread-not-found
    onto package `NotFound`; adopted `InstallAppButton`, `Footer`, `Wordmark`,
    `BackToTop`, `compileDeck`, `copyText`.
  - Dropped 19 redundant deps from `client/zjsearch/package.json`.
  - Fixed `LanguageButton` en → zh-CN switch (live `useLocale()` + map
    `"zh-CN"` → SearXNG's `"zh-Hans-CN"` on `POST /preferences`).
  - Slimmed `HeaderActions` to 4 permanent icons by folding Engine Stats and
    About into `PreferencesPage`.

## Next queue (user-directed)

1. ZJStudio: full sweep onto ZJDesign `0.2.0-a447e2b` (shared `i18n`,
   `JobsPage` ledger table, `library/Lightbox` darkroom chrome, dead deps,
   local wrapper cleanup).
2. Family-wide doc sync across all 5 repos (`ZJDesign`, `ZJBlog`, `ZJKVM`,
   `ZJSearch`, `ZJStudio`): refresh `README.md`, `AGENTS.md`, `DESIGN.md`,
   and `AUDIT.md` after the code sweeps settle.

## Done in round 9 (pushed)

- ZJDesign (`3cfc5a4`):
  - New subpath `./i18n` (also re-exported from `.`): `LocaleProvider`,
    `useZjLocale`, `useZjT`, `createTranslator`, `normalizeLocale`,
    `readLocalePreference`, `storeLocalePreference`, and built-in `en` /
    `zh-CN` catalogs strictly for package UI components (playground keeps its
    own independent i18n).
  - Made `labels` optional (defaulting to `useZjT()`) across `ThemeToggle`,
    `LanguageToggle`, `InstallAppButton`, `SiteNav`, `MobileMenu`, `AppShell`,
    `BackToTop`, `TableOfContents`, `CopyButton`, `ClickToCopy`, `PrintButton`,
    `LockScreen`, `CommandPalette`, `PostNav`, `PostList`, `Prose`,
    `DeckViewer`, `LightboxViewer`, `GiscusComments`, `NotFound`,
    `SealedDossier`.
  - Exported `GiscusConfig` (`./comments`) and added `OgCard` (`./brand`).
  - Extended `compileDeck` (`math`/`highlight`/`demoteHeadings`/
    `rewriteRelativeImage`/`measureImage`/`stripPageRule`, still browser-safe)
    - exported `renderDeckEmbed` (`./markdown`).
  - Added callback-based `createLockedImageRegistry` (`./crypto/node`, zero
    `sharp` dependency).
- blog (`361ecd4`, 23 files, +136/−900):
  - Wrapped `App` in package `LocaleProvider`, trimmed 58 shared UI keys from
    `en.ts`/`zh-CN.ts` and dropped redundant `labels` props across all pages,
    `Shell`, `Navigation`, and `CommandPalette`; `lib/i18n.ts` shrunk to 48
    lines.
  - `OgPage` → `brand/OgCard`; `config/site.ts` → `GiscusConfig` from
    `./comments`.
  - Deleted `tools/deck.ts` (248 lines) and `tools/types/` (replaced with
    `@types/topojson-client`); slimmed `tools/lockedImages.ts` onto package
    `createLockedImageRegistry`.

## Done in round 8 (pushed)

- ZJDesign (`834de5c`, `f382109`):
  - New subpath `./comments` (`GiscusComments`, optional `@giscus/react` peer).
  - `SealedDossier` bilingual sealed-sheet controller (`components/DossierSheet`).
  - Browser crypto session cache (`getCachedUnlock` / `unlockCachedEnvelope` /
    `createUnlockSubmit` + generic `UnlockedBundle<TToc>`).
  - Node crypto `createEnvPasswordLoader` + `sealBytes` (`./crypto/node`).
  - `ensureKatexStyles` (`./markdown`) and `formatDateISO` (+ client format
    helpers in main entry).
  - Tests: 32 passing (jsdom `IntersectionObserver` stub in `tests/setup.ts`).
- blog (`9bce955`): deleted `src/features/comments/`, `src/features/resume/`,
  `src/lib/{locked,katex,format}.ts`, `tools/crypto.ts`, plus obsolete
  `ICON-FAMILY.md` and `public/lab/family-marks.html`; pinned `0.2.0-f382109`.

## Done in round 7 (pushed)

- ZJDesign published increments (npm `latest` per commit):
  - `0c1b26b` round-6 bricks: unified `LinkComponent`/`BareLink` contract,
    `SiteNav`, `StoryBar`, extended `AppShell` (header/loading/skipLabel/
    backToTopLabel/fullBleed), `CommandPalette`, `LockScreen`, `AuthorCard`,
    `PostList`, `TagList`, `BackLink`, `ViewAllLink`, `InstallAppButton`,
    `FailedImage` + `delegateImgFallback`, `PrintButton`, `MobileMenu`
    id/onClose, `.project-cover` + paper-note layering + `.geo-detail` CSS.
  - `90a118d` `NotFound`, `jumpToSection` (hooks), `DECK_NOSCRIPT_CSS`
    (deck), `Prose` + `mountDeckIslands` + `deckCallouts` + `MARP_THEME_CSS`
    (markdown); family print rules absorbed into tokens/print.css
    (chrome hiding, deck-page, [data-dossier-sheet], link reveals, shiki
    light force); Tailwind Typography wiring + editorial prose card skins
    absorbed into tokens/prose.css.
  - `ded7a0b` export `DeckViewerLabels` (ProseLabels.deck types against it).
  - `5b55e4e` export `CJK_REMARK`, `EDITORIAL_REMARK_TAIL`, `remarkGfm`,
    `createMarp` (build pipelines stop duplicating remark/marp deps).
  - `3473185` lazy cached `createCodeHighlighter` (+ `SHIKI_LIGHT`/`SHIKI_DARK`)
    and `decodeEntities`/`escapeAttr`/`escapeHtml` consolidated in
    escapeHtml.ts (marpCompile reuses them).
  - `2c99d45` + `08806f9` `SiGithub` from @icons-pack/react-simple-icons:
    DossierSheetView default github icon rides it; the brand barrel carries
    family marks only — hosts install the icons pack directly.
  - Tests: `tests/editorial.test.tsx` (7 tests; 31 total passing).
- blog (e9e9f2e): the sweep described above; `Shell.tsx` composes package
  `AppShell`, `Navigation.tsx` composes `SiteNav` + `InstallAppButton` +
  `ThemeToggle` + `LanguageToggle` + `Wordmark`; `app.tsx` renders package
  `NotFound` + `CommandPalette` directly; `lib/locked.ts` re-exports the
  package `UnlockError` (was shadowing it) and exposes `lockLabels` /
  `createUnlockSubmit` / `deckLabels` / `proseLabels` adapters.

## Follow-ups (not blocking)

1. ZJKVM / zjsearch / ZJStudio: adopt the same bricks (SiteNav/AppShell/
   NotFound/FailedImage/PrintButton/Prose/InstallAppButton; zjsearch also
   merges its local deckTheme.css fork into the package MARP_THEME_CSS).
2. zjsearch's thread-not-found / knowledge-missing notices could collapse
   into the parameterized `NotFound` (title/description/icon/action props) —
   evaluate EmptyState consolidation at the same time.
3. Playground demos for the new bricks (Prose, SiteNav, CommandPalette,
   LockScreen, AuthorCard, NotFound, StoryBar) — visual verification.
4. blog Dependabot flags 1 high advisory (pre-existing; unrelated to this
   sweep — see github.com/hezhijie0327/ZJBlog/security/dependabot/221).

## Previous state (rounds 1–5, all pushed)

ZJDesign main pushed; release.yml published `0.2.0-7a94b5e` (npm `latest`).
All four consumers pin `"@hezhijie0327/zjdesign": "latest"` — installed,
gated, committed and pushed (ZJKVM f03f9a0 · blog 514f27a · ZJStudio
bd0eb9f · searxng 3a5f2f75). The family contract: consumers follow latest
by default; a local folder `file:` link is the debugging variant.

Note: the local npm registry points at the tencent mirror — its index lags
behind npmjs for a while after each publish; `pnpm install
--registry=https://registry.npmjs.org` resolves immediately.

The mobile hamburger blank-page bug (sheet container fixed top-14 bottom-0
kept the viewport-tall paper alive after folding) is fixed in
0.2.0-7a94b5e; the playground deploy picks it up on its next build.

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
3. ZJStudio lib/styles BTN_GOLD_SM: single consumer — rename upstream or
   accept as the studio's gold CTA tier (decision).
4. zjsearch SearchBox + image/Lightbox fixed-dark: documented decisions,
   stay app-side.
5. ZJKVM / zjsearch / ZJStudio: adopt the new `InstallAppButton` / `AppShell`
   / `SiteNav` / `FailedImage` / `PrintButton` bricks in the next sweep.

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
