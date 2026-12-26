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
pnpm build   # (tsdown) — overlay ALL four consumers safely via realpath-resolved .pnpm store dirs:
bash /path/to/overlay-consumers.sh   # resolves realpath of node_modules/@hezhijie0327/zjdesign,
  # asserts */.pnpm/*/node_modules/@hezhijie0327/zjdesign, runs `rm -rf "$REAL/dist"` then `cp -R dist "$REAL/dist"`,
  # atomic package.json temp+mv, and SHA-256 verifies dist/index.mjs on all 4 targets
cd /path/to/ZJSearch && npm_config_verify_deps_before_run=false make themes.zjsearch
# After any make/pnpm install step, re-verify the store dist/index.mjs SHA-256 still equals local dist/index.mjs
# (if pnpm install replaced the store entry: re-run overlay, then run ./node_modules/.bin/vite build directly in client/zjsearch).
```

Hard rules for store overlay:

- NEVER `cp -R dist/. "$REAL/dist/"` into an existing store `dist` — pnpm store files are hardlinked across the
  machine, so overwriting in place writes through hardlinks. ALWAYS `rm -rf "$REAL/dist"` first and copy a fresh tree.
- Resolve `REAL` via `fs.realpathSync("node_modules/@hezhijie0327/zjdesign")` (never `ls -d .pnpm/* | head -1` which can pick a
  stale peer-suffixed instance when two store instances exist); verify `node_modules/@hezhijie0327/zjdesign` is still a
  symlink into `.pnpm` (overlay writes inside the store realpath so link shape never changes).
- ZJSearch `make themes.zjsearch` internally runs `pnpm install --frozen-lockfile` + `pnpm run build` — pass
  `npm_config_verify_deps_before_run=false` and re-check store SHA-256 afterwards. It writes gitignored
  `searx/static/themes/zjsearch` and `searx/static/img` (never commit or `git add` them). Never touch any consumer's
  `package.json` or `pnpm-lock.yaml`, never commit/push consumers during local verification, and never touch ZJSearch's
  untracked root `HANDOVER.md`.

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
- Biome overrides are REGISTERED CONTRACTS (`biome.json` `overrides` is the
  authoritative list — no `src/components/**` paths exist; components live in
  `src/atoms/` / `src/elements/` / `src/matter/` and domain dirs): `security.noDangerouslySetInnerHtml: "off"`
  only on sanitized/pre-rendered HTML surfaces (`src/results/**`, `src/ai/rail/**`, `src/ai/render/deck/**`,
  `src/matter/DossierSheet/**`, named Shiki/mermaid/marp/lightbox files, and the explicit rich-JSX directory list in
  `biome.json` — not blanket `src/**`); `suspicious.noArrayIndexKey: "off"` on wire-indexed results/ai/DossierSheet rows
  and `src/atoms/Typewriter/**` (static character series whose index IS the identity so `text-wrap: balance` never
  re-balances mid-type); narrow a11y heuristic relaxations (`useMediaCaption` on results, `FloatPanel` role props,
  listed composite/keyboard/trigger directories) each carry an in-component role/keyboard contract.
  Discipline: NEVER leave `biome.json` `includes` pointing at deleted files/directories (in 0.12 stale
  `FocusScope`/`ColorScales`/`Highlighter`/`Awesome`/`Dashboard` overrides were deleted — if left in place, newly
  extracted components in old directories silently inherit loose exemptions and fail lint). New standalone components
  belong in their OWN clean `<Name>/` directory with no `noArrayIndexKey` inheritance — precompute non-index keys.

## 3. Dependency updates (every round)

- `pnpm outdated` per workspace; in-range updates ride a normal round,
  out-range (major) only with a consumer-verified build.
- **Peer hygiene is the structural rule**: `react`, `react-dom`,
  `lucide-react`, `tailwindcss` are peers; `@giscus/react`, `mermaid` are
  OPTIONAL peers living in isolated subpaths (`./comments`, the markdown
  extras) — an app that never mounts them pays zero bytes. A new runtime
  dependency needs a reason it cannot be a peer or an optional peer, and a
  note here.
- Heavy deps currently in `dependencies` (katex, shiki, marp, markdown-it plugins, react-markdown chain, hash-wasm, lighthouse[dev]) must stay behind dynamic-import boundaries so the main entry never carries them; `ai`/`markdown` subpaths are the markdown carriers while `./chat`'s static barrel graph stays markdown- AND TipTap-free (default `Streamdown` via `import("../markdown/Streamdown.tsx")` and all TipTap fields behind internal lazy `ChatFieldEditor` — never statically import `TipTapEditor` from a `./chat` module that is not itself lazy-loaded). TipTap IS intentionally in main entry via `SearchBox`/`InlineEdit`/`CommandPalette`, so hosts that care about landing TTI must lazy-load `CommandPalette` on first open (as playground `App.tsx` does).
- Never add a state library (jotai/zustand/…) — the Toast bus and
  `LocaleProvider` are deliberately dependency-free (AGENTS constraint).
- `pnpm audit` (registry security) is checked once per round outside the
  mirror; findings on dev-only tooling fix on schedule, not hotfix.

## 4. Contract matrix (the package IS the contract)

| Contract                        | Where                                                    | Audit vector                                                                                                                                                                                                                                                                                                                                              |
| ------------------------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Token values**                | `src/tokens/tokens.css`                                  | color values are the family contract — keep identical to ZJBlog DESIGN.md §3 (light/dark/black palette table); a value change is a SPEC change: ZJBlog DESIGN.md §3 + ZJDesign DESIGN.md §2 first, then `tokens.css`, then sync the four consumers' theme build, then minor bump. Non-color φ/motion/material tokens follow ZJDesign DESIGN.md §2/§9/§10. |
| **Fragments before classes**    | `src/styles/fragments.ts`                                | No hand-typed recurring class strings inside components — grep components for repeated `bg-surface-2`, `rounded-xl`, `text-ink-*` combinations; recurring pairs land in `fragments.ts` and merge via `cn()`.                                                                                                                                              |
| **Tailwind-only styling**       | components                                               | `src/tokens/*.css` carries ONLY what utilities cannot reach (@property, pseudo-elements, clip-path paper language, document behaviors). A widget skin (`.zj-range`) must be token-driven.                                                                                                                                                                 |
| **Subpath exports**             | `package.json` exports ↔ tsdown entry ↔ `src/*/index.ts` | every export-map entry emits a real file; a new subpath updates all THREE in one change.                                                                                                                                                                                                                                                                  |
| **Named exports only**          | everywhere                                               | zero default exports (grep `export default`).                                                                                                                                                                                                                                                                                                             |
| **Built-in i18n stays generic** | `src/i18n/`                                              | component labels only (en source of truth, zh-CN implements the union fully — the type system enforces). Host-specific strings never enter; the AI domain's host-named strings flow through the wide `AiTranslate`.                                                                                                                                       |
| **`@source` consumer setup**    | README                                                   | the fragment classes live in shipped JS; the README's consumer Tailwind snippet stays correct — verify against a fresh consumer build when fragments change.                                                                                                                                                                                              |
| **ai domain seams**             | `src/ai/transport.ts`, `host.ts`, `browserInput.ts`      | the app injects its network transport (favicon / browser input), navigation callbacks and the overview follow-up hand-off — the package embeds NO route, token or storage key. Grep `src/ai` for `@/`, `/api/` and `sessionStorage`: there must be none.                                                                                                  |

## 5. Consumer verification (every round that ships)

Run offline-safe local gates with each consumer's DIRECT binaries (`./node_modules/.bin/<bin>`, or
`npm_config_verify_deps_before_run=false` for `make`) — never bare `pnpm exec`/`pnpm run` which can trigger pnpm
auto-install and wipe the store overlay (verified in 0.12: `package.json` and lockfiles must remain untouched):

Consumer apps pin an **exact** `@hezhijie0327/zjdesign` version in `package.json` (e.g. `"0.12.0-6e21733"` — never `"latest"`); the old `audit-zjdesign.mjs` `"latest"` gates were retired. Bump consumers deliberately (`pnpm add @hezhijie0327/zjdesign@<exact>`) and commit the refreshed lockfile alongside the pin.

```sh
# ZJBlog: ./node_modules/.bin/tsc --noEmit && tsc --noEmit -p workers; biome check; node scripts/audit-cjk.mjs;
#   vite build && vite build --ssr tools/ssr.tsx (+ prerender.mjs + compress-images.mjs)
# ZJKVM:  ./node_modules/.bin/tsc --noEmit; biome check; vite build
# ZJSearch (in client/zjsearch): biome check; tsc --noEmit; node scripts/audit-cjk.mjs;
#   vite build; then root `npm_config_verify_deps_before_run=false make themes.zjsearch` + store SHA-256 re-check
# ZJStudio (in client): biome check .; tsc --noEmit; vitest run; node scripts/audit-cjk.mjs;
#   vite build (run `vite build` directly — package `build` script chains `pnpm models` via `uv` which downloads models)
```

Optional live check (only if the host environment already runs a local SearXNG instance — never boot it from this repo):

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

13. **Convergence & real-mount contract (automated — `tests/convergence-contract.test.ts` + `tests/playground-live-mount.test.tsx`)** —
    non-index `src/` files have 0 relative `index.ts` barrel imports and 0 self-package imports; layer boundaries hold
    (atom non-index modules import 0 PascalCase component modules; `elements` imports 0 `matter`/domain modules; `matter`
    domain imports stay inside its narrow allowlist); 0 default exports, top-only imports, domain barrels explicit
    `export ... from` (0 `export *` outside the 4 architecture barrels); file basename = `localName` outside the exact
    16-file parts/context allowlist; exported `<Name>Props` present on the component's barrel; native `<button>` 4-file,
    `<input>` 8-file and `<textarea>` 3-file exact whitelists; styling/motion bans (`${FRAGMENT}` template concat, bare
    `duration-N`, literal `text-[...]` except `text-[length:var(...)]` & `OgCard`, `dark:` colors, alpha text/status bg,
    numeric CSS `font-weight`, non-token raw CSS transition/animation durations, single `useCopyToast` definition).
    For Playground, `DEMO_COMPONENTS` token listing is NEVER coverage proof: `playground-live-mount.test.tsx` renders
    each listed route and walks real mounted React fibers (including real button clicks for overlay-only components
    and global shell fiber union). Never pass a `DEMO_COMPONENTS` token by mounting it only inside an unrelated helper
    route while listing it on an empty route.
14. **Real-browser typography, contrast & React-warning sweep** — run a static-server Puppeteer sweep over all playground
    routes across `light`/`dark`/`black` (`prefers-reduced-motion: reduce`, fresh browser context per ~35-route chunk,
    `visited` set + per-route attempt counter max 3 + fresh browser on any failure, NEVER continue after a detached frame
    and NEVER run 4–5 heavy WebGL/Marp/STL pages concurrently inside one browser — GPU process death kills the whole
    browser). Pass module constants (like `maxPerKind`) as explicit `page.evaluate` arguments — Puppeteer serializes
    function source without closures (a module-level `MAX_PER_KIND` reference throws `ReferenceError` inside browser).
    Required clean metrics on all three tiers: 0 `<12px` non-exempt info text, 0 `<13px` small control text, 0 non-cite
    non-link 12px controls (`text-control` floor; inline prose/meta links `link12` tracked separately), 0 off-scale font
    sizes outside registered exemptions (SVG chart text, KaTeX `.katex` internal em geometry, `<sub>`/`<sup>` scripts,
    fixed `data-deck-canvas`/`foreignObject`/`data-og-card` canvases, `.hollow-text`/`[data-watermark]` hollow watermarks,
    `[data-fragment-preview]` specimen boxes, `.ol-scale-line-inner`, explicit `text-micro`/`text-chip` tokens & inline
    `var(--text-micro|chip)` styles), 0 weights outside 400/500/600/700 (Latin poster numeral / hollow stroke exemptions),
    0 CJK faux-italic, 0 WCAG AA contrast failures outside WCAG-disabled composites (check ancestors 3 levels for
    `:disabled` / contained `input:disabled` — disabled `Slider`/`Checkbox` labels are siblings of `<input disabled>`)
    and outside `accOpacity` on non-disabled text (real opacity-dimmed text must be fixed with solid tokens, never exempted),
    0 translucent foreground text, 0 `pageerror`, 0 route errors. Run a SECOND sweep against Vite DEV server wrapping
    `console.error` via `evaluateOnNewDocument` (capture stringified args) across all routes and assert **0 routes with
    `console.error`** — dev-only React warnings (duplicate `key`, `<input value>` without `onChange`, React 19 synchronous
    root unmount, invalid DOM nesting) never surface as `pageerror` and prod builds minify them away.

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
- **`META_ROW` (wrap) vs `META_ROW_SWIPE` (swipe) and barrels**: wrapping `META_ROW` lives on `./styles` (and main `.`); `./ai` re-exports `META_ROW_SWIPE` ONLY — the 0.12 cleanup removed `./ai`'s `META_ROW` alias so `./ai` never exports two meanings for meta rows. ZJSearch's host shim maps its local import name; import `META_ROW` from `./styles` and `META_ROW_SWIPE` from `./styles` or `./ai`.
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
  hexes (a document theme, same class as the shiki themes).
  (`EnginesLine`'s legacy `tone="dark"` prop was REMOVED in 0.12 — do not re-add it.)
- **Dead-export claims need a FOUR-REPO AST scan first**: in-repo zero-refs
  is NOT enough — `FaviconMark` (1 ZJSearch import), `AiSearchSourcesSkeleton`/
  `ResultSkeleton`/`detectResultsLayout`/`fetchText`/`TOOL_VIEWS`/
  `CHIP_GHOST`/`CARD_GLASS`/`SCROLLBAR_NONE_SM` are all host-consumed
  (`CallRowShell` was deleted in 0.12 after migrating ZJSearch's `ToolRow`
  onto package `ToolCallRow` — 0 host imports). Run an AST named-import/
  export scan (catches aliases and inline `type` specifiers) across
  `~/Downloads/{ZJBlog,ZJKVM,ZJSearch/client/zjsearch,ZJStudio/client}/src`
  (ZJStudio's client is `client/src` — `apps/web` is a stale leftover without
  `package.json`). Migrate hosts first, hard-delete from package with 0 compat
  aliases, then assert 0 missing host symbols on every package subpath.
- **The audit gate's desktop run was broken until 2026-12**:
  `for (const MOBILE of FORM_FACTORS)` treated the string "desktop" as
  truthy — both form factors ran mobile config. Fixed to pass
  `ff === "mobile"`; the first REAL desktop measurement (perf 85) exposed
  the playground home pulling the whole markdown/shiki graph. The fix that
  worked: home quick-start cards render static snippet cards (no runtime
  highlighter) → 100/100/100/100. Never Suspense-gate ABOVE-THE-FOLD LCP hero
  content (serial waterfall hurts LCP/TTI). By contrast ON-DEMAND chrome
  opened by user action MUST be code-split: in 0.12 `CommandPalette` moved to
  TipTap `SearchBox` (~800KB source of ProseMirror/TipTap) and eager
  `<CommandPalette>` in playground `App.tsx` pulled all of it into the
  1,467KB landing chunk (perf 69 desktop / 84 mobile). Fix: `React.lazy` +
  `<Suspense fallback={null}>` mounted only once `searchOpen` first becomes
  true (kept mounted afterwards so exit animations run) → main chunk 368KB
  (110KB gzip) and 100/100/100/100 on both form factors (`CommandPalette`
  focuses its TipTap input on initial `open=true` mount — verified with a
  real Meta+K → type → Escape puppeteer check).
- **AiTranslate widening**: the ONLY sanctioned bridge is `asAiTranslate(t)`
  from `./i18n` (contravariant `Translator<never>` face).
  `as unknown as AiTranslate` inside src/ is a P1 — the host-side cast
  stays host-side.
- **Color literals outside tokens.css are REGISTERED, not leaks** — the §6.1
  grep sweep hits these and stops: fixed-dark media exemptions (`bg-black`
  picture grounds / `MONITOR_WELL` letterboxes, over-media `TILE_BADGE` /
  `TILE_ACTION_DARK` / `TILE_CENTER_ACTION` discs — narrow fixed-dark
  exemptions; lightbox chrome and standalone player bars follow theme tokens),
  imperative canvas/WebGL colors read via `tokenValue` (never hardcoded hex
  in `src/results/map/MapResult.tsx` — renamed from `MapView.tsx` — or
  `src/markdown/StlBlock.tsx`, both now use `tokenValue` + `watchThemeTier`),
  `src/brand/FamilyMark.tsx` (the brand-gold gradient) and
  `src/hooks/theme.ts:14-16` (`THEME_COLOR_*` meta injection). The moments
  3D layer in ZJBlog follows the same pattern (`tokenValue(...) || "#hex"`
  fallbacks). Chasing any of these in a later round is wasted effort — they
  are contract surfaces, each with an in-file comment.

- **Never `page.evaluate(fn)` referencing outer module consts** (see §6.14) and
  never keep one browser alive across 200+ lazy-loaded routes with parallel
  WebGL tabs — use fresh browsers per ~35–40 routes plus a `visited` set +
  bounded per-item retry counter (visual-audit `runPassResilient` pattern) so a
  crashed browser never drops routes and never infinite-loops. Also never run
  `rm -rf <outDir>` in parallel with the audit command that creates `<outDir>`
  (parallel tool calls race: cleanup deleted the directory mid-run and
  `report.json` failed ENOENT at the end — serialize them).
- **Vitest package-name imports vs `dist`**: without `vitest.config.ts`'s
  anchored `^@hezhijie0327/zjdesign...$` `src` aliases, `import ... from
  "@hezhijie0327/zjdesign/..."` inside tests resolves `package.json` `exports`
  (`./dist/...`) — tests execute stale built code while `tsc` checks fresh `src/`.
  Keep the aliases and never remove them to make a test pass.
- **React 19 root unmount & fiber walking**: imperative `createRoot` islands
  mount into a fresh child `mountEl` and clean up via `mountEl.remove()` +
  `unmountRootAsync(root)` (`queueMicrotask` `root.unmount()` —
  `src/lib/unmountRoot.ts`). Synchronous `root.unmount()` inside a parent
  `useEffect` cleanup logs React 19's "Attempted to synchronously unmount a
  root" `console.error` (invisible to `pageerror`). When inspecting React 19
  fibers in tests, `container.__reactContainer$*` is a `FiberNode` whose
  committed tree may live on `.alternate` — seed from both root and DOM
  `__reactFiber$` keys and traverse `child`/`sibling`/`return` with a `seen` set.
- **`@container` on a flex item collapses its intrinsic width to 0**
  (`container-type: inline-size` size containment): `Descriptions` originally
  put `@container` on `<dl>` itself inside a `flex flex-wrap` wrapper — `<dl>`
  computed `width: 0` while its 2-col grid overflowed 92px horizontally and
  `dd` `@sm:` queried a 0px container. Always put `@container` on an outer
  `w-full min-w-0` wrapper `<div>` and keep `<dl>`/`dd` querying that wrapper.
- **Over-media badges & alpha-dimmed text**: `bg-scrim/70` over a bright
  thumbnail drops white 12px text to ~3:1 — use solid `bg-scrim` (60% black,
  ≥5.7:1 even over pure white). Never dim active result text with card
  `opacity-70` (`priority="low"` uses `bg-surface-2` recessed ground instead)
  — `text-ink-3` is already AA-tuned; ancestor `accOpacity` multiplication is
  how the browser contrast sweep catches `opacity-*` text dimming even when
  `text-*` classes are solid tokens.
- **Unescaped `|` inside backticks in Markdown tables**: Biome's GFM table
  formatter treats even code-span `|` (like `` `format="markdown"|"text"` ``)
  as column separators and splits cells. ALWAYS write `\|` inside table code
  spans and verify table pipe counts after formatting.

## 8. Closing the loop

A round closes when: gates green (§2), contract matrix clean (§4),
consumer walk clean (§5), sweep findings either fixed with regression or
filed here as accepted traps (§7). Lessons land in AGENTS.md the same
round; a token change lands in the family DESIGN.md first (§4). The next
audit starts from §1 — the playbook itself is versioned by these lessons.
