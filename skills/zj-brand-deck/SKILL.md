---

name: zj-brand-deck
description: Produce on-brand ZJ-family presentations in the Golden Matter language from the 14-layout deck template (φ grid, warm paper, carbon ink, amber gold, natural static optics, light/dark/black tiers) — one spec-driven SlideSpec data source in playground/src/deck that renders the live preview, physical white-paper print/PDF and native editable PPTX — plus the Marp "zjblog" theme and the branding sweep for the ZJDesign wordmark and family chrome. Use whenever the user asks for a PPT / 演示稿 / slide deck for ZJBlog, ZJKVM, ZJSearch, ZJStudio or ZJDesign, asks to preview, extend or restyle the deck template, or asks to check branding across deliverables. Pairs with zj-brand-favicon for icons.
---

# ZJ Brand Deck Template

Produce presentations that look typeset by the family itself: φ editorial grids,
cotton paper grounds, carbon ink text and stamps, one amber-gold accent placed
deliberately, natural top-left key light as static diffuse wash (never glossy
reading text), and physical restraint on screens, paper and PowerPoint alike.

## When to Use

- The user wants a PPT, 演示稿 or slide deck for any ZJ product or the design system.
- The user asks to preview, extend or restyle the 14-layout template (preview, print/PDF or PPTX).
- The user works on the Marp theme (`zjblog`) or `DeckViewer` slide materials/print output.
- The user asks to check or fix branding (`ZJDesign` vs `ZJ Design`) in a deliverable.

## Branding Rules (hard)

1. **The product is `ZJDesign`** — one word, capital ZJ D. Never "ZJ Design". Run
   `grep -rni "zj design" <deliverable>` before delivering; the only legitimate
   near-miss is the English phrase "the ZJ design language".
2. **Wordmark**: serif (`Georgia` / `var(--font-serif)`) `ZJDesign` + the gold full stop
   `.` colored by `--brand-period` (`#E2A318`, fixed across light/dark/black). Never
   a rectangle, never a logo bitmap. In the slide spec the wordmark is ONE `TextEl`
   with two runs (`ZJDesign` + `.` colored `brand-period`) so the dot position is
   natural in both DOM and PPTX (never separate hardcoded x-positioned `.` boxes).
3. **All-caps contexts** drop the space too: `ZJDESIGN SYSTEM`, `ZJBLOG · ZJKVM ·
   ZJSEARCH · ZJSTUDIO`. The bare family prefix `ZJ` stays legal (`ZJ FAMILY`
   postmark). Never draw `"ZJ Design"` in postmarks or eyebrows.
4. **License line**: `APACHE-2.0 WITH COMMONS-CLAUSE` (END colophon shows it with
   `@hezhijie0327/zjdesign`).

## Material Model (Golden Matter)

| Medium                                                                         | Ground & material behavior                                                                                                                                                              | Color semantics                                                                                                                 |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Screen `light`                                                                 | Paper slides on `var(--bg)` (`--deck-bg`) with static `paper-optics` diffuse wash; carbon ink plate slides (`--deck-plate` `#1E1B16`) with `--specular-k`-scaled matte top-left falloff | Light token palette; `--accent` for text, `--accent-strong` fills with `--accent-contrast` text                                 |
| Screen `dark`                                                                  | Same semantic roles on dark token vars; carbon ink plates stay physical carbon `#1E1B16` (never an inverted light slab)                                                                 | Dark token palette; plates never flip                                                                                           |
| Screen `black` (OLED)                                                          | Ground `#000000` on paper slides, carbon plates get `inset 0 0 0 1px var(--paper-rim)` luminous hairline; `--specular-k` lowers diffuse gains                                           | `.dark` + `.black` token overrides (charts inherit `.dark`)                                                                     |
| Physical print / PDF (`@media print` and `printDocument` `.zjs-print-preview`) | Pure `#FFFFFF` ground on every sheet (plates included), `background-image: none`, zero CSS `box-shadow`/`filter`/`transition`/`animation`                                               | Light ink roles via `print.css` `initial` token reset + plate vars re-mapped to `--ink`/`--ink-2`/`--ink-3`/`--accent`/`--line` |
| PPTX                                                                           | `buildDeckPptx({ tier })` resolves `DECK_HEX_TIERS[tier]` (default `light`); background `<p:bg>` set on each slide and layout; static solid fills                                       | Selected tier's exact token hexes (matches screen tier 1:1); no screen optics                                                   |

- Glass is for floating player chrome only (`DeckPlayerChrome` toolbar uses
  `GLASS_STRONG`), never on reading cards or slide panels. Do not put `glass-*` on slides.
- Primary gold stamp (CTA main button) uses `fill: "gold"`, text `color: "contrast"`,
  `stamp: true` (`ink-stamp` satin crest in `background-image` on screen only; solid
  fill in PPTX and print). Maximum one gold stamp button per slide.

## Palette Reference (hex with `#` here for reading; code stores bare hex without `#`)

All values below come from `DECK_HEX_TIERS` / `tokens.css` (pinned verbatim by
`tests/deck-tokens-contract.test.ts`):

| Role                     | Key / token                       | Light                 | Dark                  | Black                 |
| ------------------------ | --------------------------------- | --------------------- | --------------------- | --------------------- |
| Paper ground             | `bg` (`--bg`)                     | `#F6F5F2`             | `#161512`             | `#000000`             |
| Cotton paper             | `paper` (`--paper`)               | `#FFFEFB`             | `#27231B`             | `#16130E`             |
| Card surface             | `surface` (`--surface`)           | `#FCFCFA`             | `#1F1D19`             | `#0B0B0C`             |
| Surface 2                | `surface-2` (`--surface-2`)       | `#EFEDE7`             | `#2A2722`             | `#171614`             |
| Hairline                 | `line` (`--line`)                 | `#E3E0D8`             | `#3C372E`             | `#2B2822`             |
| Ink                      | `ink` (`--ink`)                   | `#1E1B16`             | `#EEE9DE`             | `#EEEAE1`             |
| Ink 2                    | `ink-2` (`--ink-2`)               | `#5F5A50`             | `#B4AEA1`             | `#ABA59A`             |
| Ink 3                    | `ink-3` (`--ink-3`)               | `#686257`             | `#A39D90`             | `#969084`             |
| Text accent              | `accent` (`--accent`)             | `#875B06`             | `#EBC264`             | `#EBC264`             |
| Gold fill                | `gold` (`--accent-strong`)        | `#E2B13C`             | `#E6B94A`             | `#E6B94A`             |
| Soft accent              | `soft` (`--accent-soft`)          | `#F5EEDB`             | `#3B311D`             | `#302715`             |
| Marker highlight         | `highlight` (`--highlight-bg`)    | `#F5DF9C`             | `#4A3D20`             | `#44391C`             |
| Contrast on gold         | `contrast` (`--accent-contrast`)  | `#241B0D`             | `#21180A`             | `#21180A`             |
| Brand period             | `brand-period` (`--brand-period`) | `#E2A318`             | `#E2A318`             | `#E2A318`             |
| Code ground / default fg | `code-bg` / `code-fg`             | `#F6F4EE` / `#221E18` | `#12110E` / `#E8E1D2` | `#12110E` / `#E8E1D2` |

Physical plate tokens (in `tokens.ts` only): `plate` `1E1B16` (light `--ink`),
`plate-ink` `FFFEFB` (light `--paper`), `plate-muted` `B4AEA1` (dark `--ink-2`),
`plate-faint` `A39D90` (dark `--ink-3`), `plate-hairline` / `ghost` `3C372E`
(dark `--line`). Chart companions `slate`, `rust`, `rust-deep` (`--chart-clay`),
`blue-deep` (`--chart-blue`), `plum` map to `var(--chart-*)` and brighten on dark/black.
Semantic `ok` / `danger` are used sparingly (check marks, comparison result rows).
Gold is the accent: one gold main chart series, restrained gold strokes/stamps.

All text color/background pairs used by the 14 layouts are contract-tested at WCAG
AA (≥ 4.5:1) across light/dark/black — minimum measured ratio is 4.84:1.

## Typography and Code Scales

Preview font keys (`DECK_FONT_CSS`): `serif` → `var(--font-serif)`, `sans` →
`var(--font-sans)`, `mono` → `var(--font-mono)`, `latin-serif` → Georgia/Times serif
(Georgia first for Latin display; CJK falls back to Songti SC inside `--font-serif`).
Eyebrows are mono `20px` with `§` lead-in and modest tracking (`0.08em` — do not space
Chinese glyphs apart with `0.2em` tracking).

1920×1080 type ladder (`TYPE` in `grid.ts`): `φ^(1/3)` steps anchored at `28px` body,
snapped to 4px line-height multiples, plus a `20px` informational meta floor:

| Token            | `meta` | `small` | `body` | `lead` | `sub` | `title` | `quote` | `hero` | `numeral` | `display` |
| ---------------- | ------ | ------- | ------ | ------ | ----- | ------- | ------- | ------ | --------- | --------- |
| px               | 20     | 24      | 28     | 32     | 40    | 52      | 64      | 88     | 120       | 164       |
| PPTX pt (`px/2`) | 10     | 12      | 14     | 16     | 20    | 26      | 32      | 44     | 60        | 82        |

- **Line breaks**: `txt()` in `slides.ts` sets `nowrap: true` and uses explicit
  `DeckRun.break` (`<br>` in DOM, `<a:br/>` in PPTX after `normalizeSoftBreaks`).
  Soft wrapping in CSS and PowerPoint never disagree because wrapping is off; boxes
  are budgeted for each line with ≥15% width slack.
- **Strut font size**: `TextBox` sets the parent `fontSize` from `TextEl.size` — when
  a box mixes a large numeral run with a small unit run, set `TextEl.size` to the
  main run's size so the CSS strut does not distort inline-box line height.
- **PPTX fonts**: `DECK_FONT_PPT` holds **Latin** faces only (`serif`/`latin-serif` →
  `Georgia`, `sans` → `Arial`, `mono` → `Consolas`). Post-process `fixRunTypography`
  rewrites `<a:ea>` from `PPT_LATIN_TO_EA` (`Georgia` → `SimSun`, `Arial`/`Consolas` →
  `Microsoft YaHei`) and sets `lang="zh-CN" altLang="en-US"` on Han runs (`SimSun`
  with `zh-CN` resolves to Songti SC on macOS fontconfig and native SimSun on Windows;
  `Microsoft YaHei` is native on Windows and resolves to Hiragino Sans GB on macOS).

## Architecture (single source of truth)

Edit geometry in `slides.ts`, copy/data in `presets.ts`, palette in `tokens.ts`.
`createSlides({ content, seed })` returns pure `SlideSpec[]` consumed by all three
outputs (DOM preview, print sheets, PPTX builder) — including chrome (`chromeEls`
appends brandline + footer rule + `LAYOUT · <id>` + page number into `els`), so
renderers contain no separate hardcoded chrome layout to drift.

| File                                                 | Role                                                                                                                                                                                                                                                         |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `playground/src/deck/tokens.ts`                      | `DeckColor`, `DeckTier`, `DECK_HEX_TIERS` (3 tiers, bare hex), `DECK_HEX` (light alias), `DECK_CSS` (pure `var()` refs), `DECK_FONT_CSS`/`DECK_FONT_PPT`, `PPT_LATIN_TO_EA`, `DECK_W`/`DECK_H`/`DECK_PX_PER_IN`                                              |
| `playground/src/deck/types.ts`                       | `SlideSpec` (`archetype`), `DeckEl` = `text`/`rect`/`oval`/`line`/`chart`/`table`/`image`; `ShapeStyle` `note`/`mark`/`stamp`/`optics`; `TextEl` `weight`/`nowrap`/`ariaHidden`                                                                              |
| `playground/src/deck/grid.ts`                        | φ constants and shared geometry helpers (`phiColumns`, `TYPE`, `lineHeightFor`, `textLineHeight`, `textWeight`, `shapeRotate`, `chartPlot`, `CHART_TICK_SIZE`, `CHART_TICKS`, `tableMetrics`, `cellLineHeight`, `imagePlacement`) imported by BOTH renderers |
| `playground/src/deck/presets.ts`                     | `LAYOUT_IDS` (14 canonical IDs), `DECK_CONTENT_PRESETS` (`brand`, `launch`, `review`), typed `DeckCopy` slots                                                                                                                                                |
| `playground/src/deck/seed.ts`                        | `DEFAULT_DECK_SEED`, `DECK_SEEDS` (`golden-matter`, `raking-light`, `archive-desk`), `seedHash` (djb2 `>>>`), `seedPhysics`                                                                                                                                  |
| `playground/src/deck/plates.ts`                      | `DECK_IMAGES` — 4 pre-rendered 1200×741 JPEG still-life plates as data URIs (no baked text in artwork)                                                                                                                                                       |
| `playground/src/deck/slides.ts`                      | Geometry builders + `createSlides` + default `SLIDES`; native chrome (`chromeEls`) baked into `els`                                                                                                                                                          |
| `playground/src/deck/SpecStage.tsx`                  | `SpecStage` (1920×1080 fixed), `FitStage` (16:9 container-scaled), `SpecPrintSheetList` (bare 1280×720 print sheets), `SPEC_DECK_CSS`/`ensureSpecDeckCss` (named `@page zj-spec-deck`, plate vars, print & `.zjs-print-preview` white-paper hygiene)         |
| `playground/src/lib/deckPptx.ts`                     | `buildDeckPptx(options?)` (pure bytes builder, works in browser/Node/Vitest) + `downloadDeckPptx(options?)` (browser `.pptx` download; zero-arg call unchanged) and pure OOXML post-process helpers                                                          |
| `playground/src/demos/deck-template.tsx`             | Custom φ-grid Workbench on `#/brand/deck-template`: large stage + always-visible 14-layout gallery + Inspector                                                                                                                                               |
| `playground/src/lib/i18n/en/brand.ts`, `zh/brand.ts` | `brand.deckTemplate.*` UI strings (exact EN/ZH key parity enforced by tests)                                                                                                                                                                                 |
| `src/markdown/marp-theme.ts`                         | Marp theme `@theme zjblog` (`MARP_THEME_CSS`) for `compileDeck` / `DeckViewer` / `MarpBlock` (1280×720)                                                                                                                                                      |
| `src/deck/DeckPlayerChrome.tsx`                      | `HOST_CSS` (player chrome/stage styles + `marpPaperRules` print and `.zjs-print-preview` white-paper rules) — engine files `useDeckPlayer.ts` and `deckFit.ts` are intentionally untouched                                                                   |
| Tests                                                | `tests/deck-tokens-contract.test.ts`, `tests/deck-pptx-export.test.ts`, `tests/deck-marp-theme.test.tsx` (plus existing `wave1-editor-media.test.tsx` and `conv-markdown-misc.test.tsx`)                                                                     |

### Units, coordinates and mapping

- Spec coordinates are design px on `1920×1080` (`M = 132` margin, `CW = 1656` content
  width, `GUTTER = 48`, `COL_MAJOR = 994` / `COL_MINOR = 614` ≈ φ, `GOLD_Y = 668`
  (`1080/φ`), body band `y = 304..972` above footer rule at `y = 996`).
- PPTX canvas is custom layout `ZJ_GOLDEN_WIDE` (`1920/144 × 1080/144` in =
  `13.333… × 7.5` in = `12192000 × 6858000` EMU). Inches = `px / 144`; points =
  `px / 2`; therefore `1` design px = **exactly `6350` EMU** — text box `<a:off>` /
  `<a:ext>` match spec `x/y/w/h` with zero rounding error.
- Native print sheets scale `1920×1080` by exact `2/3` into `1280×720` CSS px sheets
  (`@page zj-spec-deck { size: 1280px 720px; margin: 0 }` = `960×540 pt` PDF pages).
  Print sheets use fixed CSS scale (no JS `clientWidth` measurement) so printing
  never depends on `FitStage`'s `ResizeObserver`.

## Layout Inventory (14 — IDs and count preserved)

| #   | `layout` (`kind`)     | Archetype    | Surface | Geometry and key elements                                                                                                                                                                                       |
| --- | --------------------- | ------------ | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 01  | `COVER` (`封面`)      | `hero`       | plate   | Major/minor φ columns: serif hero title with inline `gold` highlight on accent run, 2-line lede, real framed still-life JPEG at φ ratio (`614×380`), seeded postmark above image, spec list                     |
| 02  | `AGENDA` (`目录`)     | `agenda`     | paper   | Inverse φ split: left 3-line lede + cotton card + `61.8% / 38.2%` gold/tint φ bar; right 6 ledger rows (gold index on `01` only), hairlines                                                                     |
| 03  | `CHAPTER` (`章节`)    | `section`    | plate   | Left serif `88px` title, short gold rule, 2-line lede and 3 mono-indexed points; right giant `360px` Georgia chapter numeral in low-contrast `ghost` (aria-hidden on screen)                                    |
| 04  | `CONTENT` (`内容`)    | `image-text` | paper   | Inverse φ split: left 3-line serif lede, 3 numbered points, 2 `soft` chips; right wide framed JPEG (`994×552`) + caption + mono source tag                                                                      |
| 05  | `TWO-COL` (`双栏`)    | `split`      | paper   | Left vertical step rail with 3 numbered circles (first solid gold); right cotton note with seeded translucent washi tape (`gold` alpha 48) and 4 semantic checkboxes                                            |
| 06  | `CARDS` (`卡片网格`)  | `gallery`    | paper   | 4 cards (`w=396`, stride `420`) combining 2 real embedded JPEG plates and 2 live native-shape specimens (taped note, postmark rings); `soft` mono tag chips                                                     |
| 07  | `STATS` (`数据`)      | `data`       | paper   | Hairline-framed asymmetric data band: hero `120px` Georgia metric + unit + 2-line explanation left (`994`), 3 stacked secondary metrics right (`614`), source line below                                        |
| 08  | `CHART` (`图表`)      | `chart`      | paper   | Native SVG bar chart in DOM / native editable bar chart in PPTX directly on paper ground (no white box), manual plot geometry from `chartPlot`, `0/25/50/75/100` ticks, 3 reading takeaways, 「示例数据」 label |
| 09  | `CODE` (`代码`)       | `code`       | paper   | `--code-bg` panel with file/lang header and `24px` mono / `40px` line-height explicit-line code (`accent`/`ok`/`ink`/`ink-2` AA syntax roles), right keycap rows + `$` command bars + notes                     |
| 10  | `TIMELINE` (`时间线`) | `timeline`   | paper   | 5 columns (`w=304`, stride `338`) on one hairline rail (`y=424`), final node solid gold, serif names, short multi-line bodies, `soft` command chips                                                             |
| 11  | `COMPARE` (`对比`)    | `comparison` | paper   | Native table (`[216, 720, 720]`, 5 uniform `108px` rows, `padX=24`, `padY=16`): `surface-2` header with `ok`/`danger` text and 2px `ink` rule, 1px hairline rows, aligned summary lines below                   |
| 12  | `QUOTE` (`引用`)      | `quote`      | paper   | Large serif `64px` pull quote (`title`) with flat `highlight` run wash, 2-line sub-quote, gold avatar initial + attribution aligned at golden line `y=668`                                                      |
| 13  | `CTA` (`行动`)        | `closing`    | paper   | Left 2-line `88px` serif statement (`accent` middle phrase), 2-line lede, one gold `ink-stamp` button + one outline button; right numbered rollout card                                                         |
| 14  | `END` (`结尾`)        | `colophon`   | plate   | `chrome: "none"` (footer only), giant `164px` Georgia `ZJDesign` + `brand-period` dot, closing line, golden-axis hairline (`y=668`) and 2-column license/family colophon                                        |

## Workbench Demo (`#/brand/deck-template`) Requirements

- Route IDs are unchanged (`brand/deck-template` and `markdown/deck-demo`). Do not
  add a generic JSON editor or a second component catalog.
- Root has `data-workbench`; live stage `data-workbench-stage`; the 14-layout contact
  sheet `data-workbench-gallery`; Inspector/presets/reset/export/print controls
  `data-workbench-chrome`. Chrome never renders `<header>`, `<footer>`, `<figure>`
  or `role="toolbar"`. Both the large stage and all 14 thumbnails are visible on the
  page at once — users inspect every layout without navigating away.
- Inspector controls (`Segmented`):
  - Content preset (`brand` / `launch` / `review`) — switching resets `idx` to `0`.
  - Material tier (`light` / `dark` / `black`) — scopes preview locally via
    `theme-light`, `dark`, `dark black` counter-scope wrappers (independent of page
    theme), and is the tier passed to `downloadDeckPptx`.
  - Seed preset (`DECK_SEEDS`) — Inspector shows derived tape and postmark angles.
- Stage supports prev/next buttons and hover-scoped `←`/`→`/`Space` paging (window
  listener attached only while pointer hovers the stage, calling `preventDefault()`
  so App route arrow hotkeys never fire).
- **PPTX button** (`[data-export-pptx]`): lazy-imports `downloadDeckPptx` with current
  `{ tier, content, seed }` → downloads `ZJDesign-deck-template.pptx` (or `-dark` /
  `-black` for non-light tiers), 14 native slides.
- **Print button** (`[data-print-deck]`): lazy-imports `printDocument` from
  `@hezhijie0327/zjdesign/print` with `paper: "deck"`, `wordmark: false` on a bare
  `SpecPrintSheetList` clone source → opens family print preview (`window.print()`
  rides over it) and tears down via `[data-zjs-print-close]` or Escape. Direct
  browser Ctrl/Cmd+P also prints only the 14 sheets because `SpecPrintSheetList` is
  portaled directly under `document.body` inside `.zj-spec-native-print` and
  `SPEC_DECK_CSS` hides other body children under `@media print` when not in
  `printDocument` (`body:not(.zjs-print-view)`).

## PPTX Exporter Invariants (hard-won — do not regress)

1. **`.pptx`, not `.potx`; 14 slides, not 15.** Default file is a presentation
   (`presentationml.presentation.main`), filename `ZJDesign-deck-template.pptx`.
   The old extra `KIT` page and orphan `MEDIA` master are gone (paper recipes already
   live on `CARDS`); custom layouts = the 14 `SLIDES` layout names plus pptxgenjs's
   built-in default layout. `downloadDeckPptx()` zero-arg signature still works;
   optional `{ tier, content, seed }` and pure `buildDeckPptx` serve custom exports/tests.
2. **Draw every element on its slide in `els` order, `title` last.** Never move
   `rect`/`line` decor into `defineSlideMaster().objects`: pptxgenjs writes those to
   `ppt/slideLayouts/*` and LibreOffice Impress does not render non-placeholder
   layout shapes on slides (old export lost all cards, buttons, rules and brandlines).
3. **Set `s.background = { color }` on every slide** (and master background): Impress
   ignores custom layout `<p:bg>` from pptxgenjs — previously carbon plates rendered
   white behind `FFFEFB` white text, making cover/chapter titles invisible.
4. **No `<p:ph>` placeholders.** Slide titles are plain native text boxes with
   `objectName: "Title (<LAYOUT>)"`; layouts have `objects: []`. Placeholders caused
   z-order quirks with marker rects and unfilled body placeholders produced "Click
   to add text" prompts in PowerPoint edit view. Trade-off: titles are not listed in
   PowerPoint's Outline pane (accepted for exact geometry and zero ghost prompts).
5. **Soft breaks must be `<a:br/>` in ONE `<a:p>`, with `bodyPr`/`lstStyle` preserved.**
   pptxgenjs `breakLine: true` emits sibling `<a:p>` paragraphs whose default theme
   `spcBef`/`spcAft` pushed line 2 down onto strips (`paraSpaceBefore: 0` is ignored
   because generator checks truthiness). `normalizeSoftBreaks` merges each
   `<p:txBody>`/`<a:txBody>`'s paragraphs into one `<a:p>` joined by `<a:br/>`,
   keeping `<a:bodyPr>` and `<a:lstStyle/>` BEFORE `<a:p>`, inserting `<a:spcBef>`/
   `<a:spcAft>` (`spcPts val="0"`) right after `<a:lnSpc>` and keeping only the final
   `<a:endParaRPr>` at the very end of `<a:p>`. Leaving inner `<a:endParaRPr>` or
   dropping `<a:bodyPr>` makes Impress discard the whole text body (and `xmllint`
   well-formedness alone will NOT catch schema-order errors — keep the DOMParser
   sequence checks in `tests/deck-pptx-export.test.ts`).
6. **Fonts are rewritten per script.** `fixRunTypography` replaces `<a:latin>`,
   `<a:ea>`, `<a:cs>` in place (schema order `latin → ea → cs` — do not append at
   arbitrary positions) on `a:r`, `a:defRPr` and `a:endParaRPr`, and sets Han run
   `lang="zh-CN"`. Never leave `Consolas` or `Georgia` in `<a:ea>` for CJK text.
7. **Tables.** Pass `tableStyleId: "{2D5ABB26-0587-4C30-8999-92F81FD0307C}"` ("No Style,
   No Grid") plus `firstRow: false`, `bandRow: false` and explicit per-cell `fill` and
   4-side `border` arrays (`[top, right, bottom, left]` — `lnT` uses index 0, `lnR` 1,
   `lnB` 2, `lnL` 3); also rewrite `ppt/tableStyles.xml` `def=` to the same GUID.
   `margin` is TRBL and enters the **points** branch only when `margin[0] >= 1` —
   `pt(padY)` with `padY >= 4` satisfies that deterministically. `rowH` is an array
   of `inch(rowHeight)`; `lineSpacing` is `pt(cellLineHeight(cell))`.
8. **Charts.** `addChart(pptx.ChartType.bar, ...)` (pptxgenjs-plus v4 uses
   `pptx.ShapeType` / `pptx.ChartType`, NOT v3 `pptx.shapes`/`pptx.charts`) with
   `layout` plot fractions from `chartPlot`, `valAxisMajorUnit: el.max / 4`,
   `catAxisLabelFontSize`/`valAxisLabelFontSize` = `pt(CHART_TICK_SIZE)` (`10pt`),
   square SVG bars (`rx` default 0) and solid hairline grid lines. Passing
   `border: { type: "none" }` still emits default `#363636` chart frame border in
   pptxgenjs-plus — `deckPptx.ts` post-processes those `<a:ln>` to `<a:noFill/>`.
9. **Images.** `ImageEl` uses `DECK_IMAGES` data-URI JPEGs (offline, deterministic,
   embedded into `ppt/media/*.jpeg` — zero external URLs). `imagePlacement` from
   `grid.ts` computes identical `object-fit` cover crop (`crop` percentages `0..100`,
   frame `w/h` unchanged) or `contain` sub-box in both renderers; `rectRadius` for
   shapes AND images is in inches (`px / 144`, generator converts to `0..50000` adj).
   All `addImage` values `x/y/w/h` come from `px/144` (`< 14` inches, safely below
   `getSmartParseNumber`'s `<100` inches threshold).
10. **`DECK_HEX` has no `#`; `DECK_CSS` is pure `var()`.** Older code mixed `#`-prefixed
    `DECK_HEX` entries with `"#" + DECK_HEX[...]` and produced `"##1E1B16"` — invalid
    CSS silently dropped plate backgrounds on screen. Keep the invariant test green.
11. **`dedupePPr` and `injectTheme` stay in the zip pass.** Keep one `<a:pPr>` per
    `<a:p>` and tier-accurate `clrScheme` (`dk1` = tier ink text, `lt1` = tier paper
    ground) and `fontScheme` (major Georgia/SimSun, minor Arial/Microsoft YaHei).
    Remove the old stray `("</a:clrScheme>");` no-op pattern — never reintroduce it.

## Seed Physics (`seed.ts`)

`seedPhysics(seed)` is pure djb2 (`>>>` logical shifts only — never arithmetic `>>`):

- `tapeRotate`: `(h % 2 === 0 ? 1 : -1) * (4 + ((h >>> 4) % 4))` (family `tapePhysics` ±4–7°).
- `tapeInset`: `24 + ((h >>> 2) % 5) * 4` (`24..40px` on 4px grid, family formula).
- `tapeSide`: `start`/`end` side for the tape strip position on the note top edge.
- `postmarkRotate`: `±6°..±10°` — applied to postmark rings AND postmark text around
  the same box center so text and rings rotate together.
- `noteRotate` (`±0.35/±0.45°`) and `markRotate` (`-0.8..+0.8°`) are exposed for paper
  physics (note cards themselves stay unrotated so text inside them never shears
  relative to borders; seed variation lives on tape, postmark and specimen strips).

## Marp Theme and `DeckViewer` (`src/markdown`, `src/deck`)

`compileDeck(markdown, options?)` compiles Marpit markdown with theme `zjblog` at
fixed `1280×720` (`padding: 76px 88px 68px`, content box `576px` tall). On the bundled
`playground/src/demos/deck-demo.md` all 15 slides fit naturally at scale `1.0` with
no `data-deck-fit` shrink (`deckFit` remains the safety net for denser custom decks).

- `MARP_THEME_CSS` has **zero hex literals and zero numeric font-weight values** (all
  `var(--font-weight-*)` and `var()` tokens). Do not put raw hexes there.
- **`content: "ZJDesign."` anchor**: `marpCompile.ts` implements `brandLine` by string
  replacing `'content:"ZJDesign."'` in minified Marpit CSS. Keep the exact literal
  `content: "ZJDesign."` on `section::before` (minifies to `content:"ZJDesign."`) and
  use gradient split `93.6%` (measured width ratio of `"ZJDesign"` to `"ZJDesign."` in
  Georgia bold = 93.63%) for the `var(--brand-period)` dot.
- **Blockquote** is a clean cotton slip (`var(--paper)` + subtle diffuse wash +
  `1px` line border + `var(--shadow-card)`); shadows/washes clear on paper.
- **`.cols` variant** (`<!-- _class: cols -->`) is implemented (`column-count: 2`,
  `column-gap: 56px`, heading `column-span: all` on `.deck-body`).
- **Inline images** set `display: inline-block` in `marp-theme.ts` so Tailwind preflight
  `img { display: block }` does not stack side-by-side figures vertically.
- **Lead ink plate** (`<!-- _class: lead -->`) uses local `light-dark()` token vars
  (`--plate-ground: light-dark(var(--ink), var(--code-bg))` — deep ink slab on light
  AND dark/black tiers), left-aligned `.deck-body`, `--plate-ink`/`--plate-muted`/
  `--plate-faint`/`--plate-accent` local vars.
- **Print (`HOST_CSS`)**: `marpPaperRules` applies in `@media print` and unscoped to
  `.zjs-print-preview`, re-mapping `--plate-*` vars and forcing white ground, light
  ink, `shiki-light` code colors and no filters/shadows/animations. It overrides
  Marpit's built-in `@media print` `break-before: page` on every section with
  `break-before: auto !important` (Marpit's rule otherwise creates a blank first
  page) while keeping `break-after: page` (auto on last child) and stage
  `zoom: var(--deck-scale)`. `printDocument({ paper: "deck" })` / `printDeckRoot`
  injects `@page { size: 1280px 720px; margin: 0 }`, giving exact 15 landscape pages
  on `deck-demo.md` even from a `.dark` page (inline `_color`/`_backgroundColor`
  directives are overridden to white/ink). Family `print.css` hides `<footer>` on
  physical paper (Marpit `_footer` is a `<footer>` element).
- **Player engine compatibility + opt-in route deep links**: `deepLinkFormat` on
  `DeckViewer` / `useDeckPlayer` is optional and defaults to `"hash"` (legacy bare
  `#N` via `replaceState`, unchanged for non-playground hosts). Pass
  `deepLinkFormat="query"` to write `?slide=N` on the current route instead:
  hash routers get `#/<route>?slide=N` (e.g. `#/markdown/deck-demo?slide=2`),
  pathname hosts get `?slide=N` in `location.search`. Initial mount resolves
  `slide` from the URL; external `hashchange`/`popstate` updates `active` without
  being overwritten back. Playground `DeckDemo` (`deck-page.tsx`) uses
  `deepLinkFormat="query"`. Embedded mode (`embedded`) uses container `onKeyDown`
  and never touches `location.hash`. `printDeckRoot` (the `DeckViewer` `print`
  prop path) flushes `stacked` mode via `flushSync` before cloning so `deckFit`
  has measured all slides; calling `printDocument` directly on a paged-mode DOM
  skips fitting of hidden slides — switch to stacked first.
- **Playground route-arrow scoping**: `App.tsx` route-arrow `onFire` callbacks skip
  via `runRouteArrowUnlessDeck` (`playground/src/lib/deckArrowScope.ts`) when a deck
  owns arrows (template stage hover via `data-deck-hover` or `:hover`, stage or
  thumbnail focus/target, embedded deck focus/target, or a full paged
  `DeckViewer`), leaving `t`/`l`/`k`, Tabs/Slider arrows and non-deck routes intact.

## CJK and Locale Boundaries

- `scripts/audit-cjk.mjs` allowlists `playground/src/deck/` and
  `playground/src/lib/deckPptx.ts` (slide copy and notes are Chinese by design).
- **`playground/src/demos/deck-template.tsx` is NOT allowlisted** — keep zero Han
  characters and zero CJK punctuation literals in it. UI labels come from
  `brand.deckTemplate.*` keys in `playground/src/lib/i18n/{en,zh}/brand.ts` (both files
  must keep exact key parity — `tests/playground-coverage.test.ts` enforces it and
  checks every literal `t("...")` key in demos).

## Commands and Workflow

Run from the repo root (`/Users/hezhijie/Downloads/ZJDesign`):

```bash
pnpm install                          # if dependencies are not installed
pnpm lint                             # biome check . + audit-cjk
pnpm check                            # tsc --noEmit
pnpm exec vitest run tests/deck-tokens-contract.test.ts tests/deck-pptx-export.test.ts tests/deck-marp-theme.test.tsx
pnpm test                             # full Vitest suite
pnpm build                            # library tsdown build -> dist/
pnpm playground:build                 # library build + playground vite build
pnpm dev                              # Vite playground (http://localhost:5173 by default)
```

Manual browser checks:

1. Open `/#/brand/deck-template`: inspect all 14 layouts in the contact sheet and
   click into the main stage; switch content preset, tier (`light`/`dark`/`black`) and
   seed and watch tape/postmark angles and colors update without leaving the route.
   Test narrow (~390px) and desktop (~1440px) widths — slides stay 16:9 and page has
   zero horizontal overflow. Hover the stage and press `←`/`→`.
2. Click **Download template (.pptx)** and **Print / PDF** — verify download opens
   cleanly with 14 slides and print produces 14 white 16:9 sheets.
3. Open `/#/markdown/deck-demo` for the Marp player (`DeckViewer`): Next/Prev, speaker
   notes toggle, stacked/present modes, fullscreen toggle and print/PDF behavior.
4. Branding sweep: `grep -rni "zj design" playground/src/deck` must return nothing
   (deliverable source never contains the spaced spelling; this SKILL quotes the
   anti-pattern in its own rule text, so do not grep the rule file itself).

## Verification Tooling Notes (macOS environment gotchas)

- **LibreOffice fontconfig on macOS**: `/opt/homebrew/bin/soffice` is a wrapper for
  `/Applications/LibreOffice.app/Contents/MacOS/soffice`, whose bundled fontconfig
  config previously reported `no <cachedir> elements found` and saw ONLY its bundled
  Latin fonts (`LinuxLibertineG`, `LiberationSans`, `DejaVuSans`) — every CJK glyph
  rendered as tofu regardless of font face, and `fc-list` from Homebrew looked fine.
  Fix for headless conversion runs (environment-only, not repo config): pass a
  custom `fonts.conf` via `FONTCONFIG_FILE` listing `<dir>/System/Library/Fonts</dir>`,
  `<dir>/System/Library/Fonts/Supplemental</dir>`, `<dir>/Library/Fonts</dir>` and
  `<dir>/Applications/LibreOffice.app/Contents/Resources/fonts/truetype</dir>` plus a
  writable `<cachedir>`. Also inspect rendered PDF pages as images — PDF text
  extraction (`page.string`) can still return Unicode strings for shapes Impress
  failed to draw visibly; PDFKit `page.selectionForRect(rect)` verifies visible text
  inside each expected box.
- **PowerPoint GUI automation**: launching Microsoft PowerPoint via AppleScript on a
  machine without an active interactive session can block on first-run/sandbox
  prompts. Prefer `buildDeckPptx` + `xmllint` on every XML part + DOMParser
  ECMA-376 child-sequence checks + `soffice --headless --convert-to pdf` + PDFKit rect
  checks. If PowerPoint is launched for a manual check, close presentations with
  `saving no` and make sure no modal dialog or process is left running.
- **pptxgenjs-plus source-verified units**: `rectRadius` (shape and image) is in
  inches; table `margin` array uses points iff `margin[0] >= 1` else inches; chart
  `layout` `x/y/w/h` are fractions `0..1` of the chart frame; `addText` `margin` is
  points (`margin: 0` gives `lIns="0" tIns="0" rIns="0" bIns="0"`).
- **Biome and JSX keys**: `noArrayIndexKey` flags keys referencing the map index
  parameter — precompute `{ key, ... }` view models outside JSX and use `key={item.key}`
  instead of littering `biome-ignore`. Never run `biome check --write` on a file with
  known syntax errors (it can turn value imports into `import type` when JSX usage
  fails to parse). Name resize helpers `fitStage`, never `fit` (`fit(` matches the
  focused-test lint heuristic). Template literals for CSS must not contain raw
  backticks in comments (they terminate the string; use single quotes in CSS comments).
- **Workbench test isolation**: `tests/playground-live-mount.test.tsx` prunes
  `[data-workbench-chrome]` subtrees and clicks only buttons inside
  `[data-workbench-stage]` / `[data-workbench-gallery]`. Keep export/print buttons
  inside chrome so coverage runs never trigger downloads or print overlays, and
  thumbnail `Button` controls inside the gallery (probing them just pages the stage).
- **jsdom `ResizeObserver`**: the global stub in `tests/setup.ts` never fires
  callbacks and jsdom `clientWidth` is `0`, so `FitStage` stays at scale `0` (opacity
  `0`) in jsdom while `SpecStage` renders full geometry — use `SpecStage` for jsdom
  assertions and real browsers for `FitStage`/visual checks. Reduced motion or
  `MotionProvider enabled={false}` sets `data-motion="off"` on `DeckViewer`; slides
  themselves never run idle rAF loops or pointer sheen.
