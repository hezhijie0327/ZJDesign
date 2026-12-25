# AUDIT.md — ZJDesign audit playbook

The reusable methodology for auditing the family design system. Audits run
in rounds — bootstrap → gates → dependency sweep → contract matrix →
consumer verification → fixes → regression → docs — until a round adds no
findings. Every fix re-runs the regression for its area AND the lint gate;
every round ends with durable lessons landed in AGENTS.md (or the family
DESIGN.md when a token changes) so the same mistake is never audited twice.

**The playbook holds METHODOLOGY only.** Per-round findings (what broke,
what was fixed, which commit) belong in commit history. When a round
discovers a NEW durable check, fold it into §6 as a vector under the
matching dimension and delete the narrative.

## 1. Environment bootstrap

```sh
pnpm install            # workspace: root + playground (two lockfile-scoped installs are the same command)
pnpm build              # tsdown multi-entry → dist/ (JS + dts + copied tokens CSS)
pnpm dev                # playground on :5199 (visual verification surface)
```

- The playground has its OWN i18n catalog (`playground/src/lib/i18n/`) —
  deliberately independent of the package's; demo copy lives there, not in
  the library.
- **Consumer verification (ZJSearch)**: ZJSearch consumes the published
  `latest`. To verify un-pushed work, overwrite the pnpm-store copy and
  rebuild the consumer:

```sh
pnpm build
REAL=$(ls -d /path/to/ZJSearch/client/zjsearch/node_modules/.pnpm/@hezhijie0327+zjdesign@*/node_modules/@hezhijie0327/zjdesign | head -1)
cp -R dist/. "$REAL/dist/" && cp package.json "$REAL/package.json"
cd /path/to/ZJSearch && make themes.zjsearch
```

A fresh `pnpm install` in the consumer reverts this — re-apply after any
consumer-side install. If a type resolution points at ZJDesign's own
node_modules (csstype/react-type drift), the copy went under the symlink
instead of the store package — restore the pnpm link shape first
(`ln -sfn "$REAL"` from `node_modules/@hezhijie0327/zjdesign`).

- The dev instance of the consumer (SearXNG :8888, venv constraints) has its
  own bootstrap in ZJSearch's AUDIT.md §1 — this repo never boots it.

## 2. Quality gates (every round)

```sh
pnpm lint               # biome check . + scripts/audit-cjk.mjs — zero errors (warnings reviewed, infos acknowledged)
pnpm check              # tsc --noEmit, strict — zero errors
pnpm test               # vitest run (jsdom) — every test green
pnpm build              # tsdown — every exports-map entry emits (dts included)
pnpm run audit          # Lighthouse gate on the built playground (desktop + LH_FORM_FACTOR=mobile)
```

- `audit-cjk` is the family's standing language rule: Chinese lives ONLY in
  the i18n material (`src/i18n/`, `playground/src/lib/i18n/`,
  `playground/src/demos/markdown.tsx`). Han ideographs anywhere else fail;
  fullwidth punctuation passes only on regex/code-context lines. Tests are
  not scanned (asserting zh catalog text is their job).
- Known non-failures: `pnpm audit` (no `run`) is the registry security
  audit and errors under some mirrors — not a gate. Lighthouse `!` lines
  are insights, the gate reads only category scores (Performance ≥ 90 /
  A11y 100 / BP 100 / SEO 100, both form factors).
- Biome overrides are REGISTERED CONTRACTS, each with an AGENTS-level
  reason: `src/components/DossierSheet/**` and `src/ai/render/deck/**`
  disable `noDangerouslySetInnerHtml` (sanitized/pre-rendered payloads);
  `src/ai/**` disables `noArrayIndexKey` (wire-item rows key on index by
  design, matching the consumer's config); `src/components/Typewriter/**`
  disables `noArrayIndexKey` (the character spans are a static series whose
  index IS the identity — every char mounts on the first frame so
  `text-wrap: balance` never re-balances mid-type). Adding another override
  requires the same justification here first.

## 3. Dependency updates (every round)

- `pnpm outdated` per workspace; in-range updates ride a normal round,
  out-range (major) only with a consumer-verified build.
- **Peer hygiene is the structural rule**: `react`, `react-dom`,
  `lucide-react`, `tailwindcss` are peers; `@giscus/react`, `mermaid` are
  OPTIONAL peers living in isolated subpaths (`./comments`, the markdown
  extras) — an app that never mounts them pays zero bytes. A new runtime
  dependency needs a reason it cannot be a peer or an optional peer, and a
  note here.
- Heavy deps currently in `dependencies` (katex, shiki, marp, markdown-it
  plugins, react-markdown chain, hash-wasm, lighthouse[dev]) must stay
  behind dynamic-import boundaries so the main entry never carries them;
  the ai/chat/markdown subpaths are the sanctioned carriers.
- Never add a state library (jotai/zustand/…) — the Toast bus and
  `LocaleProvider` are deliberately dependency-free (AGENTS constraint).
- `pnpm audit` (registry security) is checked once per round outside the
  mirror; findings on dev-only tooling fix on schedule, not hotfix.

## 4. Contract matrix (the package IS the contract)

| Contract                        | Where                                                    | Audit vector                                                                                                                                                                                                                                                                                                                                              |
| ------------------------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Token values**                | `src/tokens/tokens.css`                                  | color values are the family contract — keep identical to ZJBlog DESIGN.md §3 (light/dark/black palette table); a value change is a SPEC change: ZJBlog DESIGN.md §3 + ZJDesign DESIGN.md §2 first, then `tokens.css`, then sync the four consumers' theme build, then minor bump. Non-color φ/motion/material tokens follow ZJDesign DESIGN.md §2/§9/§10. |
| **Fragments before classes**    | `src/styles/fragments.ts`                                | no hand-typed recurring class strings inside components — grep components for `bg-surface-2                                                                                                                                                                                                                                                               | rounded-xl | text-ink-` patterns that repeat; a recurring pair lands in fragments. |
| **Tailwind-only styling**       | components                                               | `src/tokens/*.css` carries ONLY what utilities cannot reach (@property, pseudo-elements, clip-path paper language, document behaviors). A widget skin (`.zj-range`) must be token-driven.                                                                                                                                                                 |
| **Subpath exports**             | `package.json` exports ↔ tsdown entry ↔ `src/*/index.ts` | every export-map entry emits a real file; a new subpath updates all THREE in one change.                                                                                                                                                                                                                                                                  |
| **Named exports only**          | everywhere                                               | zero default exports (grep `export default`).                                                                                                                                                                                                                                                                                                             |
| **Built-in i18n stays generic** | `src/i18n/`                                              | component labels only (en source of truth, zh-CN implements the union fully — the type system enforces). Host-specific strings never enter; the AI domain's host-named strings flow through the wide `AiTranslate`.                                                                                                                                       |
| **`@source` consumer setup**    | README                                                   | the fragment classes live in shipped JS; the README's consumer Tailwind snippet stays correct — verify against a fresh consumer build when fragments change.                                                                                                                                                                                              |
| **ai domain seams**             | `src/ai/transport.ts`, `host.ts`, `browserInput.ts`      | the app injects its network transport (favicon / browser input), navigation callbacks and the overview follow-up hand-off — the package embeds NO route, token or storage key. Grep `src/ai` for `@/`, `/api/` and `sessionStorage`: there must be none.                                                                                                  |

## 5. Consumer verification (every round that ships)

```sh
# after the store overlay (§1) and make themes.zjsearch:
# ZJSearch debug simulator — every tool view + rail card + overview surface
open http://127.0.0.1:8888/zjsearch/debug/thread
```

- Walk the scenario dropdown at minimum through: 报告写作 (report
  container), 确定性工具 (the 20 views' rendering), 浏览器操作 (mirror
  chrome), 澄清门 (awaiting). The simulator replays wire-event scripts
  through the real fold — if it cannot show a state, the UI cannot render
  it.
- The simulator's frames carry NO volatile bytes (replays strip jpegs):
  browser mirror media needs a live run, judge the chrome only.
- Playground (`pnpm dev`, :5199) is the second consumer: every component's
  demo mounts through the package entries, so a broken export map fails
  loudly here first.

## 6. Code audit dimensions (the sweep)

Dispatch parallel read-only Explore agents over `src/` with the layer
rules from AGENTS.md, covering:

0. **Structure/naming/reuse** — duplicated JSX blocks, hand-typed token
   fragments (CHIP/PILL/SEGMENT_*/BODY_CELL), reinvented
   hostname/date/number formatting (the package OWNS `format*` — a local
   re-implementation is a bug), dead exports (grep-verify each claim),
   default exports, layer inversions (`tokens ← styles ← hooks/i18n ←
   components/*`; `ai` sits beside `chat`). Shim files in the CONSUMER are
   the sanctioned boundary — the package itself must never import a host.
1. **Tokens discipline** — raw color literals outside `tokens.css` (grep
   `#[0-9a-f]{3,6}` and `rgb(`/`hsl(` in src/, excluding tokens and the
   sanitize allowlists); `var(--…)` usage elsewhere is token-driven, never
   a fresh literal.
2. **Animation completeness** — every conditional render animates in/out
   or is a documented instant swap; disclosures carry `aria-expanded` +
   rotating chevron through Collapse; dismissals through `useExitPresence`;
   a settled page carries ZERO looping animations (the live ping and the
   mirror pulse are the only sanctioned loops, both activity-conditional).
3. **Icons** — same concept = same icon everywhere (the Zap/FastForward
   collision class); the registered direction split (AGENTS.md Conventions):
   `ExternalLink` = third-party resource URL, `ArrowUpRight` = in-family
   jump, `Maximize2`/`Minimize2` = every fullscreen toggle; X = dismiss
   only; every remote/volatile image dies through `useImgFallback`; sizes
   on the icon tiers (size-3 rows, 3.5 controls, 4.5 section heads).
4. **i18n discipline** — `t("key")` keys exist in BOTH catalogs (the
   compiler catches known keys; dynamic key unions
   (`PURPOSE_LABELS[key]`) need every member present — sweep the maps);
   the host-side boundary casts (`as unknown as AiTranslate`) appear ONLY
   where a host translator crosses into package components, never inside
   `src/ai` itself.
5. **Peer & bundle hygiene** — `dist/` size deltas per release (the build
   log prints entry sizes); a jump in the main entry means a heavy dep
   leaked past its dynamic boundary; optional peers stay optional.
6. **dts integrity** — `export *` folds unreferenced types into local
   declarations (the AiSearchGallery class of bug): after any new type
   export, grep `dist/ai/index.d.mts` (or the touched subpath's dts) for
   `export.*<Type>` — a locally-declared type needs an explicit re-export
   line in the barrel.
7. **Component contracts** — every component accepts `labels`-style
   overrides falling back to `useZjT()`; no host-specific strings; every
   list-shaped body composes the shared furniture (BodyRow /
   DirectoryGrid / CapList / SettingParts) instead of re-typing grounds;
   naming per the lobe-ui layout (`Widget.tsx` + `index.ts`).
8. **Internal boundaries & shallow wrappers** — run the static checks in
   `tests/wrapper-boundaries.test.tsx` (plus review): inside `src/` forbid
   tier/compatibility barrel imports, self-package imports through
   `@hezhijie0327/zjdesign/*` (resolves to `dist/` instead of `src`), and
   internal imports of back-compat shim files. Distinguish sanctioned atoms
   (tokens/fragments/a11y over HTML), documented multi-caller presets and
   physics-mandated wrappers (`.paper-contour` / `.paper-note`) from shallow
   delegates: pure prop-forwarding wrappers must share a type alias and
   spread `{...props}` (never hand-copy a prop subset — silent prop drops),
   and two exported names for one implementation must alias the same
   component reference (`A = B`, `===`) rather than wrapping it.
9. **Responsive & material visual audit** — after `pnpm build` and a
   playground `vite build`, run `pnpm audit:responsive`
   (`scripts/visual-audit.mjs`): every playground route must pass at the
   five device tiers (320 touch / 390 touch / 768 touch / 1440 / 2560) plus
   480 non-touch narrow windows and dark / OLED / EN cross-passes with zero
   page horizontal overflow, zero off-viewport header controls or toolbars,
   zero specimen errors and zero non-fixture local 4xx. Interactive scenes
   verify computed material tokens and geometry (mark foot placement,
   `.theme-light` inside dark pages, switch thumb color, sheen background
   paint, lightbox/player chrome per tier, keycap four-side clearances).
   Give each heavy browser pass fresh browser processes per chunk rather
   than one long-lived browser across hundreds of lazy-loaded routes.
10. **Test coverage** — `tests/` carries the behavioral contracts (editor
    live-render state machine, catalog parity, domain logic); jsdom gaps
    (`matchMedia` / `IntersectionObserver` / `ResizeObserver`) live in
    `tests/setup.ts` stubs — a new DOM API failing under vitest lands its
    stub there, never a per-test shim.
11. **Streaming anti-stutter law (DESIGN.md §6)** — production streams
    (`MarkdownAnswer`, `Streamdown`/`StreamingMarkdown`, ChatBot Kit default
    renderer) ride `StreamingBlocks` / `StreamingMarkdown`: grep for forbidden
    hot-path patterns — `rehypeStreamChars` / `streamChars={true}` on production
    answer paths (compat utility only), `holdBackTail` line-cutting in
    production `MarkdownAnswer`/`Streamdown` (`openTailView` owns open code /
    math / partial URL), `animate-fade-up` wrappers around streaming markdown
    blocks, `useSmoothText` fixed low-cps starvation on new surfaces (36 cps
    retired — `useStreamReveal` hard max visual lag ≤120ms and flushes on
    settle), full-document `splitBlocks(content)` inside a render body without
    `useIncrementalBlocks`, and Shiki `codeToHtml` per stream tick (open code
    renders plain text in the exact shell; Shiki runs once on closed code and
    hits the module `htmlCache`). Hosts wrap pure text-delta state commits in
    synchronous ordered functional `setState` commits (never `startTransition` on phase-guarded stream reducers — urgent `settle` commits first and replay drops skipped deltas; ZJSearch `useAiSearch`, ZJStudio
    `useWorkshopConversation`); Stop/settle/clarify/error stay synchronous.
12. **Material & `cn()` contract** — controls never wear `Tape` or torn
    `clip-path` (keyboards/touchpads/menus/toolbars are glass; content cards
    and reports sit straight at 0°); scrims are `bg-scrim-modal` / `bg-scrim` /
    fixed letterbox `bg-black` (never `bg-ink/*`, never `bg-scrim-modal/alpha`);
    soft statuses are solid `bg-<tone>-soft text-<tone>` and solid fills
    `bg-<tone> text-on-<tone>` (no `bg-ok/10`, no `text-danger/80`); durations
    ride `dur-press/fast/base/slow/elaborate` (zero `duration-N` outside
    tokens.css); `cn()` must merge `rounded-card`/`rounded-field`/`rounded-t-sheet`,
    `dur-*` and `ease-*` (pinned by `tests/tokens-contract.test.tsx`); every
    registered `<color>` `@property` is in `behaviors.css` `html` transition list
    and `print.css` reset list (`--bg: #ffffff` special case, zero `initial` on
    `--shadow-*`); every fragment export appears in `DESIGN.md` §3 table.

## 7. Known traps (accepted, do not chase repeatedly)

- **The store overlay reverts on consumer `pnpm install`** (§1) — re-apply
  and rebuild; never commit the consumer's node_modules state.
- **pnpm 12 `verify-deps-before-run` replaces local junctions** (2026-12):
  running bare `pnpm exec` or `pnpm run` inside a consumer whose
  `node_modules/@hezhijie0327/zjdesign` is a junction to the local package
  triggers pnpm's auto-install (even with lockfile up to date), replacing
  the junction with `.pnpm` store packages and syncing node_modules (do not
  touch package.json/pnpm-lock.yaml, so git status looks clean while the link
  silently died). Under local Link always call direct binaries
  `./node_modules/.bin/<bin>` (or set `npm_config_verify_deps_before_run=false`).
  Verify with `realpath node_modules/@hezhijie0327/zjdesign` before measuring or
  screenshotting a consumer. To un-link cleanly at hand-off, remove the junction
  and run `pnpm install --frozen-lockfile` (never restore from a cached
  `originalRealpath` captured after pnpm re-linked). At jest/vitest bench time,
  rebuild the consumer's bundle after building the package `dist/` — SearXNG
  serves prebuilt `searx/static/*.min.{js,css}`, so a new package source without
  `vite build` leaves old code on screen.
- **Two zjdesign store instances** can exist after a consumer lockfile
  change; `head -1` on the glob may copy into the dead one. Always verify
  the copy landed in the instance `node_modules/@hezhijie0327/zjdesign`
  resolves to (`readlink`).
- **`META_ROW` is the package's WRAPPING meta row; `META_ROW_SWIPE` is the
  horizontal-swipe variant** — the consumer historically imported
  `META_ROW` meaning the swipe one; its shim maps the name. Do not
  "fix" either side in isolation.
- **Playground i18n and package i18n are independent catalogs** — a demo
  string is not a component label and vice versa; `audit-cjk` allowlists
  only the three i18n-material paths.
- **AI domain i18n labels live in the package catalogs** (`ai_*`,
  `attach_*`, `mode_*`, `cat_*`, `weekday_*`, …) because the components
  are package code; the host keeps its own copies for its own surfaces —
  the two catalogs are allowed to overlap, the compiler keeps the
  package's honest.
- **Windows**: `bump_version.ps1` is the twin of `bump_version.sh` — keep
  both in sync (AGENTS release section).
- **Canvas/plate surfaces beyond the original five** (2026-12): the
  ShareSheet canvas pair (`shareCard.ts` constants + the QR raster's
  `QR_INK`/`QR_BG` — `ctx.fillStyle` cannot read CSS vars),
  `ColorPicker`'s HSV gradient rails (color-space physics; the picker's
  DEFAULT value must stay token-derived), and `marp-theme.ts`'s plate
  hexes (a document theme, same class as the shiki themes). The
  `cardParts.tsx`'s `tone="dark"` option is a legacy over-media dark-chip
  preset kept for callers that opt into it explicitly.
- **Dead-export claims need a FOUR-REPO grep first**: in-repo zero-refs is
  NOT enough — `AiSearchSourcesSkeleton`/`ResultSkeleton`/
  `detectResultsLayout`/`fetchText`/`CallRowShell`/`TOOL_VIEWS`/
  `CHIP_GHOST`/`CARD_GLASS`/`SCROLLBAR_NONE_SM` are all host-consumed
  (ZJSearch shims + pages). `grep -rwl <name>` across
  `~/Downloads/{ZJBlog,ZJKVM,ZJSearch/client/zjsearch,ZJStudio/apps/web}/src`
  before deleting anything.
- **The audit gate's desktop run was broken until 2026-12**:
  `for (const MOBILE of FORM_FACTORS)` treated the string "desktop" as
  truthy — both form factors ran mobile config. Fixed to pass
  `ff === "mobile"`; the first REAL desktop measurement (perf 85) exposed
  the playground home pulling the whole markdown/shiki graph. The fix that
  worked: home quick-start cards render static snippet cards (no runtime
  highlighter) → both form factors 100/100/100/100. Lazy-chunk Suspense
  experiments made LCP/TTI WORSE (serial chunk waterfall) — cut the eager
  graph at the IMPORT, not with Suspense.
- **AiTranslate widening**: the ONLY sanctioned bridge is `asAiTranslate(t)`
  from `./i18n` (contravariant `Translator<never>` face).
  `as unknown as AiTranslate` inside src/ is a P1 — the host-side cast
  stays host-side.
- **Color literals outside tokens.css are REGISTERED, not leaks** — the §6.1
  grep sweep hits these and stops: fixed-dark media exemptions (`bg-black`
  picture grounds / `MONITOR_WELL` letterboxes, over-media `TILE_BADGE` /
  `TILE_ACTION_DARK` / `TILE_CENTER_ACTION` discs — narrow fixed-dark
  exemptions; lightbox chrome and standalone player bars follow theme tokens),
  `src/results/map/MapView.tsx` and `src/markdown/StlBlock.tsx` (WebGL/canvas graphics locked to the tile /
  material palette — CSS variables cannot reach a `FillStyle`/`THREE.Color`),
  `src/brand/FamilyMark.tsx` (the brand-gold gradient) and
  `src/hooks/theme.ts:14-16` (`THEME_COLOR_*` meta injection). The moments
  3D layer in ZJBlog follows the same pattern (`tokenValue(...) || "#hex"`
  fallbacks). Chasing any of these in a later round is wasted effort — they
  are contract surfaces, each with an in-file comment.

## 8. Closing the loop

A round closes when: gates green (§2), contract matrix clean (§4),
consumer walk clean (§5), sweep findings either fixed with regression or
filed here as accepted traps (§7). Lessons land in AGENTS.md the same
round; a token change lands in the family DESIGN.md first (§4). The next
audit starts from §1 — the playbook itself is versioned by these lessons.
