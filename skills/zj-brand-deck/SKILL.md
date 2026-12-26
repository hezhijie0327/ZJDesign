---

name: zj-brand-deck
description: Produce on-brand ZJ-family presentations from the 14-layout deck template (warm paper × ink × amber gold) — a spec-driven TSX deck in the playground whose single data source renders both the live preview and the downloadable editable PPTX — plus the branding sweep that keeps the "ZJDesign" spelling, the serif wordmark with the gold dot, and the family chrome consistent. Use whenever the user asks for a PPT / 演示稿 / slide deck for ZJBlog, ZJKVM, ZJSearch, ZJStudio or ZJDesign, asks to preview, extend or restyle the deck template, or asks to check branding across deliverables. Pairs with zj-brand-favicon for icons.
---

# ZJ Brand Deck Template

Produce presentations that look like they were typeset by the family itself: warm paper
ground, ink text, ONE amber-gold accent, torn-paper physics, and a strict two-surface
rhythm — dark ink plates (cover / chapter / end) sandwiching light paper content slides.

## When to Use

- The user wants a PPT, 演示稿 or slide deck for any ZJ product or the design system.
- The user asks to preview, extend or restyle the deck template (preview or PPTX).
- The user asks to check or fix branding ("ZJDesign" vs "ZJ Design") in a deliverable.

## Branding Rules (hard)

1. **The product is `ZJDesign`** — one word, capital ZJ D. Never "ZJ Design" / "zj
   design" / "ZJDESIGN Design". Run `grep -rni "zj design"` before delivering; the only
   legitimate near-miss is the English phrase "the ZJ design language" (family words,
   not the brand).
2. **Wordmark**: serif (宋体-class) `ZJDesign` + the gold full stop `.` — the period is
   colored `--brand-period` (`#E2A318`) and scales with the wordmark (the family signature). Never a
   rectangle, never a logo image.
3. **All-caps contexts** drop the space too: `ZJDESIGN SYSTEM`, `ZJBLOG · ZJKVM ·
   ZJSEARCH · ZJSTUDIO`. The bare family prefix `ZJ` stays legal (ghost watermark `ZJ`,
   postmark `ZJ · FAMILY`).
4. **License line**: `APACHE-2.0 WITH COMMONS-CLAUSE · @hezhijie0327/zjdesign`.

## Design Tokens (family contract, byte-exact)

| Role                                   | Light      | Dark       | Black (OLED) |
| -------------------------------------- | ---------- | ---------- | ------------ |
| bg (`--bg`)                            | `##F6F5F2` | `##161512` | `##000000`   |
| surface (`--surface`)                  | `##FCFCFA` | `##1F1D19` | `##0B0B0C`   |
| surface-2 (`--surface-2`)              | `##EFEDE7` | `##2A2722` | `##171614`   |
| line (`--line`)                        | `##E3E0D8` | `##3C372E` | `##2B2822`   |
| ink (`--ink`)                          | `##1E1B16` | `##EEE9DE` | `##EEEAE1`   |
| ink-2 (`--ink-2`)                      | `##5F5A50` | `##B4AEA1` | `##ABA59A`   |
| ink-3 (`--ink-3`)                      | `##686257` | `##A39D90` | `##969084`   |
| accent text (`--accent`)               | `##875B06` | `##EBC264` | `##EBC264`   |
| accent-strong fill (`--accent-strong`) | `##E2B13C` | `##E6B94A` | `##E6B94A`   |
| accent-soft (`--accent-soft`)          | `##F5EEDB` | `##3B311D` | `##302715`   |
| marker highlight (`--highlight-bg`)    | `##F5DF9C` | `##4A3D20` | `##44391C`   |
| accent-contrast (`--accent-contrast`)  | `##241B0D` | `##21180A` | `##21180A`   |
| code bg (`--code-bg`)                  | `##F6F4EE` | `##12110E` | `##12110E`   |

Chart companions: slate `##6E7B8F`, green `##4D8A5F` (`--chart-green`), gold `##866410` (`--chart-gold`), clay `##A66B4D` (`--chart-clay`) (dark
tiers brighten — copy from `src/tokens/tokens.css`). Gold is THE accent: one gold main
series, one gold fill per page, marker-strip per keyword — never a flood.

**Fonts, preview**: the package stacks (serif titles / sans UI / mono meta, zero
webfonts). Eyebrows are mono uppercase `letter-spacing: 0.2em`.

**Fonts, PPTX**: titles 宋体, body 微软雅黑, code/meta Consolas. Gotcha: SimSun's Latin
glyphs are typewriter-style — pure-Latin display runs (the wordmark, big numerals, gate
names, pull quotes) must use **Georgia**.

## Architecture (single source of truth)

The deck lives in `playground/src/deck/` + `playground/src/lib/deckPptx.ts`. Edit the
spec once; BOTH renderers update — the preview and the .pptx cannot drift.

| File                                     | Role                                                                               |
| ---------------------------------------- | ---------------------------------------------------------------------------------- |
| `playground/src/deck/tokens.ts`          | the one color/font table — CSS vars for the preview, light-tier hex for the export |
| `playground/src/deck/types.ts`           | the SlideSpec element vocabulary (text runs / rect / oval / line / chart / table)  |
| `playground/src/deck/slides.ts`          | the 14 slides as pure data — copy AND geometry, design px on a 1920×1080 canvas    |
| `playground/src/deck/SpecStage.tsx`      | React renderer: `SpecStage` (fixed canvas) + `FitStage` (container-scaled)         |
| `playground/src/lib/deckPptx.ts`         | pptxgenjs exporter (lazy-imported on download; browser-side generation)            |
| `playground/src/demos/deck-template.tsx` | the demo: stage + thumbnail grid + client-side download                            |

- Spec coordinates are design px: pptx inches = px / 144 (13.33 in canvas), ppt pt =
  px / 2. Colors are `DeckColor` token keys — never raw hex outside `tokens.ts`.
- Preview: token keys resolve to CSS vars, so light/dark/black cross-fade stays live.
  The ink plates are fixed physical values (same precedent as `--scrim`); their
  marker-strip variant is `.slide-plate .mark-highlight::before` in `global.css`.
- Export: hexes are the light tier (a generated .pptx has no theme flip). pptxgenjs v4
  exposes `pptx.ShapeType` / `pptx.ChartType` (NOT the v3 `pptx.shapes` / `pptx.charts`).
- `scripts/audit-cjk.mjs` allowlists `playground/src/deck/` and
  `playground/src/lib/deckPptx.ts` — the deck's copy is zh by design; every other
  component source stays English-only.

## Layout Inventory (14)

| #   | Layout    | Surface   | Key elements                                                                    |
| --- | --------- | --------- | ------------------------------------------------------------------------------- |
| 01  | Cover     | ink plate | wordmark, postmark (dashed ring + real date), marker-strip keyword, ghost `ZJ`  |
| 02  | Agenda    | paper     | film-number numerals (gold/slate alternating), hairline rows                    |
| 03  | Chapter   | ink plate | hollow numeral watermark (aria-hidden), gold rule, lede                         |
| 04  | Content   | paper     | eyebrow + title left, diagram/bars right, dash list, chips                      |
| 05  | Two-col   | paper     | numbered steps + torn paper-note with tape + real checkboxes                    |
| 06  | Card grid | paper     | 4 cards, live demo element on top, mono class chip below                        |
| 07  | Stats     | paper     | hairline-framed 4 cells, serif tabular numerals, gold units, source caption     |
| 08  | Chart     | paper     | spec `chart` node: SVG bars in the preview, a NATIVE editable chart in the pptx |
| 09  | Code      | paper     | cream code panel (`--code-bg`), companion-hue syntax, kbd + command chips       |
| 10  | Timeline  | paper     | tilted hairline rail, gold ring nodes (last filled), mono command chips         |
| 11  | Compare   | paper     | table, heavy header underline, semantic color on titles + result row only       |
| 12  | Quote     | paper     | big serif quote, marker-strip on the key phrase, gold avatar initial            |
| 13  | CTA       | paper     | one gold pill + one outline pill (max one gold button per page)                 |
| 14  | End       | ink plate | giant wordmark + gold dot, hairline colophon                                    |

## Deck Requirements

- The demo (`#brand/deck-template`) stages the current slide via `FitStage`, with a
  thumbnail grid (all 14 from the same renderer) and prev/next paging. Arrow keys page
  ONLY while the pointer hovers the viewer (hover-scoped window listener — no focus
  juggling, no global hijack).
- Everything in the .pptx stays native and editable (text runs, shapes, native chart,
  table); speaker notes ride along from each spec's `notes`.
- Marker-strip ≈ pptxgenjs `highlight` runs (flat strip vs the torn CSS utility —
  accepted divergence). The hollow watermark is a SOLID dim plate-tinted numeral:
  text `outline` does not survive renderers.
- Demo data is always labeled 「示例数据」— never presented as sourced. Numbers are
  real (cite AGENTS.md / README / package.json) or labeled.

## Workflow

1. Edit `playground/src/deck/slides.ts` — copy within each box's visual budget, positions in
   design px; add palette entries ONLY in `tokens.ts`.
2. Check the preview at `#brand/deck-template` (biome + tsc gate it).
3. Branding sweep: `grep -rni "zj design"` must return zero in the deliverable.
4. Gates: `pnpm lint` (biome + audit-cjk) / `pnpm check` / `pnpm test` / playground
   build pass before delivering; then click 下载 PPTX and eyeball the artifact.

## Gotchas

- **pptxgenjs writes one `<a:pPr>` per run**, which violates the OOXML paragraph schema
  — LibreOffice shrugs, PowerPoint re-lays-out the paragraph. `lib/deckPptx.ts` already
  post-processes the zip (keep the first `pPr` per `<a:p>`) — keep that step when
  touching the exporter, and keep SimSun's Latin out of pure-Latin runs (Georgia).
- **`as [string, boolean][]` on a spread array needs the opening paren on the spread**:
  `...(([...] as T[]).flatMap(...))` — the paren-less form is a syntax error.
- **biome's `noArrayIndexKey`** flags any key template referencing the map index —
  derive keys from content (first-run text, coordinates), or `biome-ignore` with a
  positional-by-spec reason on table rows/cells.
- **CSS needs `#`, pptx needs none**: the exporter consumes `DECK_HEX` verbatim; the
  preview's fixed physical colors must wrap them as `` `#${…}` `` — a bare hex silently
  fails as a CSS color and the ink plates render white.
- **`fit(` trips biome's focused-test heuristic** — name resize helpers `fitStage`.
- **Preview vs real deck**: LibreOffice substitutes fonts; keep ~10 % slack in every
  box instead of trusting a rendered "it fits".
- **Marp port**: the in-package Marp theme (`src/markdown/marp-theme.ts`, 1280×720)
  shares these tokens; port layout language there only in a dedicated pass — the theme
  scopes selectors under `div.marpit > section` and demotes headings at build time.
