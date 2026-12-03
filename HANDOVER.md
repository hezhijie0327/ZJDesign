# HANDOVER — extract ZJSearch's `features/results` into ZJDesign `./results`

User directive (2026-12-03): the results presentation components move into
the package too, same playbook as the `./ai` extraction (which is DONE and
committed — see the git logs of both repos for the pattern: copy+convert →
shim → configure seam → both-repo gates).

## Scope inventory (features/results, ~4700 lines, 29 files)

MOVE (presentation, package-bound): cardParts.tsx (422), tileParts.tsx (245),
blocks.ts, layout.ts (111), CardList, CategoryBlocks, EmptyStates,
GroupHeader, Infobox (163), ResultRow, SuggestionsBox, the seven category
grids (VideoGrid / FilesGrid / PackageGrid / PosterGrid / ProductGrid /
AppsGrid / MusicGrid), MusicGrid's cards/, image/ (Lightbox 299 + ImageGrid
159), cards/ (DictionaryCard / ResultCard / PaperCard), answers/ (Answers /
Calculator / Weather 287 / Stock 273 / Translations / UnitConverter /
Legacy), CacheUrlProvider.

STAY host-side: DebugPanels.tsx (297, QA-only fixture browser),
InfiniteScroll.tsx (fetches via lib/searchParams — transport),
ResultsView.tsx + Sidebar.tsx (composition + settings), TorIcon /
CategoryIcon (host components — either move them in or inject).

## Destination

New subpath `src/results/` → exports `./results` (mirror the `./ai` recipe:
package.json exports + tsdown entry + barrel + AGENTS subpath table).

## Known seams (from the import sweep)

- `@/lib/types.ts` ×27 — ResultItem/InfoboxData are ALREADY in `src/ai/types.ts`;
  answers/* likely need AnswerData (and maybe SearchPageData) — inline the
  needed interfaces into a `src/results/types.ts` (or reuse ai/types if the
  family prefers one contract file).
- `@/lib/i18n` ×21 → useZjT (package); `Translate` → the wide `AiTranslate`
  (`src/ai/types.ts` already exports it) with host-boundary casts, same as
  the ai domain.
- `@/lib/styles.ts` ×11 → the AI-fragment set already lives in
  `src/styles/fragments.ts` (CHIP_TOUCH/META_ROW_SWIPE/CITE_CHIP*) — check
  whether results needs anything not yet moved.
- `@/lib/link.ts` ×5 → `src/ai/url.ts` has hostnameOf/resultHost.
- `@/lib/categories.ts` ×3 → `src/ai/categories.ts`.
- `@/lib/settings.ts` ×2 (useSettings — url_formatting etc.) → inject via
  props or a configure seam (host.ts pattern).
- `@/lib/weekdays.ts` ×1 → `src/ai/weekdays.ts`.
- `@/lib/calculator.ts` ×1 (tryEvaluateExpression for the calculator
  answer) → move the pure evaluator into the package.
- `@/lib/searchParams.ts` ×1 (InfiniteScroll) → stays host-side.
- `@/features/overlay/OverlayProvider` ×1 → inject an onOpen prop.
- `CacheUrlProvider` → read it; likely a pure React Context (move) whose
  fetcher is host-provided.

## Migration recipe (proven, from the ai extraction)

1. Copy+convert with the import rewrite table (the ai script in git history
   is the template; watch the TWO-LEVEL depth for `src/results/<dir>/` and
   the calls/types-vs-wire-types split).
2. i18n: harvest `t("key")` literals from the copied tree + the WIDE
   prefixes, append to BOTH package catalogs (en source, zh aligned), then
   run the quoted/unquoted dedupe (three rounds of that already happened —
   the harvest script grew a bug every time it was inlined; write it once,
   cleanly).
3. Shim the host files (`export { … } from "@hezhijie0327/zjdesign/results"`),
   cast the host translator at ToolRow-style boundaries only.
4. Gates: ZJDesign lint/check/test/build + ZJSearch
   biome/tsc/audit-deps/make themes.zjsearch — then the debug page walk
   (the classic results scenario: 卡片列表 renders every category grid).

## Traps carried over (see AUDIT.md §7)

store overlay reverts on consumer pnpm install; two store instances; dts
type folding on `export *` (explicit barrel re-exports for cross-referenced
types); `META_ROW` (wrap) vs `META_ROW_SWIPE` (swipe) naming; biome
overrides are registered contracts (deck/ai dangerouslySetInnerHTML, ai
noArrayIndexKey — results may need the same two).

## knowledge domain verdict (2026-12-03 user ask)

features/knowledge (~5100 lines: TagGraphView 858, InspectorView 540,
sections 510, AdminView 273, MemorySection 218, rowParts 96,
InspectorMarkdown 57) is KB-STORE-BOUND: every view queries the pglite
store directly (lib/kb/tags/listings/stats/projections/memory/shared).
Moving the views means moving or injecting the whole kb domain — a scope
call, NOT part of this round. Extract only the presentation primitive:
- MOVE: rowParts.tsx (96 — META_CHIP and the row vocabulary) into the
  package fragments or the results subpath.
- TagGraphView is a candidate AFTER results: its data arrives via one
  `graphSnapshot()` call — inject `graph` as a prop and the canvas
  component is package-bound. Defer.
- InspectorView / sections / AdminView / MemorySection stay (store views).

## Status

Batch R1 (skeleton + primitives): NOT STARTED — begin with
`src/results/` dir, `src/results/types.ts` (AnswerData inline; reuse
ai/types for ResultItem/InfoboxData), then cardParts/tileParts/blocks/
layout, then the grids, then answers, then shims. Follow §recipe.
