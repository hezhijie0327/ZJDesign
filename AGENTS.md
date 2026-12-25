# AGENTS.md

ZJDesign (`@hezhijie0327/zjdesign`) — the shared design system of the ZJ product family (ZJBlog / ZJKVM / ZJSearch / ZJStudio): warm paper, ink text, amber gold. It packages the family's design tokens (CSS), Tailwind class fragments, theme hooks and React components so the four apps consume one versioned source instead of repo-local copies. Design language reference: [DESIGN.md](DESIGN.md); human-facing docs: [README.md](README.md).

## HANDOVER.md

When a multi-step task is interrupted, write progress to `HANDOVER.md` so the next session can pick up where you left off. Include: what was done, what remains, key decisions made, and the next concrete step. Delete the file when the task is complete.

## Behavioral Guidelines

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

### 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:

- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them — don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

### 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

### 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:

- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it — don't delete it.

When your changes create orphans:

- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

### 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:

- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:

```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

**Additional rules:**

- Be concise in output but thorough in reasoning.
- Do not re-read files you have already read.
- User instructions always override this file.
- Don't wrestle with indentation in the Edit tool — focus on logic, let the project's formatter fix formatting. Use `sed` or `python3` freely when the Edit tool struggles with whitespace.

## Git commit convention

Every commit subject starts with a type prefix — `feat` / `fix` / `chore` / `docs` / `revert` / `refactor` / `perf` / `test` / `build` — optionally scoped: `fix(toolbar): ...`. Subject: imperative, lowercase start, no trailing period, aim ≤ 72 chars; detail goes in the body after a blank line (why, not what); breaking changes take `!` before the colon or a `BREAKING CHANGE:` body footer. Never rewrite pushed history.

- Commit incrementally — one logical change per commit, after lint and tests pass. Present changes for review before committing.
- PRs: link the issue, summarize the change and verification (tests/benchmarks), and include config/log/pprof evidence for bug fixes.

### Co-Author Format

- Always add co-author information. If closing an issue in commit text, verify against `main` first: `gh issue view <issue-id>`.
- Only ONE co-author line is allowed. If multiple agents contributed, aggregate into ONE entry.

Format: `Co-authored-by: <HarnessName> (<ModelName>) <Email>`

Example:

```text
Co-authored-by: OpenCode (Kimi K3.2 Flash) <noreply@opencode.ai>
```

## Documentation format

Family-wide Markdown rules, shared verbatim across all ZJ projects:

- **Language**: AGENTS.md, AUDIT.md, DESIGN.md and other agent-facing docs are English; README.md is Chinese (human-facing). Keep literal UI strings and code identifiers verbatim.
- **AGENTS.md skeleton** — generic sections first, then project; omit sections that don't apply, keep the order:
  `# AGENTS.md` → 1–2 sentence intro (what the project is + key doc links) → Behavioral Guidelines → Git commit convention → Documentation format → Project → Commands → Architecture → Conventions (Gotchas as a subsection) → project-specific sections → Key Docs.
- **README.md skeleton**: `# <project>` → badge block → one-line positioning + stack + key links → 特性 → 快速开始 → 配置 / 用法 → 文档 → License (omit as needed).
- **README badges** (shields.io, after the title, in order): Version (only where a real version exists, linked to the repo's GitHub releases), License (Apache 2.0 with Commons Clause — every project), primary-language badge (Go / TypeScript / Bash / Python / Docker), Biome for TypeScript projects; pure data/config repos get License only. Version links use the real GitHub repo name.
- **Formatting**: ATX headings (`#`), never skip a level; code fences always carry a language tag (`bash`, `go`, `json`, `text` for trees); tables for structured reference; no decorative emoji in headings or bullets; bold for key terms only.

## Project

**Architecture: single package, multi-entry** (lobe-ui style). One npm package `@hezhijie0327/zjdesign`, eighteen JS subpaths plus a CSS subpath (`./tokens`):

| Subpath         | Contents                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `.`             | React components + hooks + i18n + `format*` + browser crypto (re-exports `components/`, `hooks/`, etc.)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `./styles`      | `cn()` + class fragments (`fragments.ts`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `./ai`          | The family AI surfaces: wire types (`types.ts`), the tool-row framework + 20 views (`calls/`), the run rail cards (`rail/`), the browser mirror (`mirror/` — `MonitorFrame` console rail card (`density="compact"`) + takeover with status-bar `SessionMenu` dropdown + single `PageTabs` row (never stacked `SessionTabs`; session labels use identity `主会话`/`Subagent {name}`, never page title), phone `ActionDock`/`MobileSheet` and `immersive` picture fullscreen, `browserInput.ts` — drag `x1`/`y1` also sent as wire `x`/`y`), the overview/halt rendering (`render/`, `overviewTypes.ts`), `AiDecisionView` + `normalizeDecisionView` (`types.ts`), calibrated `DecisionsCard` — hosts pass their own translator (`AiTranslate`) and network transport (`configureAiTransport`: favicon + browser input; the package owns no route) |
| `./results`     | The results presentation domain: the result-row/card/answer/sidebar family (`cards/`, `answers/`, `image/`), the tile parts + grid surfaces, the map showcase (`map/`) — fed by the host's `ResultItem` wire types (`results/map` is the OpenLayers sibling)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `./hooks`       | theme controller / `useTheme` / `useExitPresence` / `useDialogFocus` / `useZoomPan` / scroll (`jumpToSection`) / `useMotionEnabled` / `useReducedMotion` / `useMotionAllowed` (`motion.ts`; `MotionProvider` lives in `elements/Block`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `./i18n`        | `LocaleProvider` / `useZjLocale` / `useZjT` / `createTranslator` + built-in `en`/`zh-CN` UI catalogs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `./paper`       | `NoteSheet` / `NoteRow` (§7 note idiom) + `Tape` + `tapePhysics` (seed physics)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `./brand`       | `Wordmark` / `FamilyMark` / `OgCard` + favicons (family marks only — third-party icons stay app-side)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `./comments`    | `GiscusComments` + `GiscusConfig` (optional `@giscus/react` peer — lazy + three-tier `light`/`dark`/`black` theme sync via `watchThemeTier` without remount; owns `src/comments/giscus-{light,dark,black}.css` mirrors of `tokens.css`, also exported via `./comments/*.css`) and `./comments/vite` (`giscusThemeAssets()` Node/Vite-only plugin — serves all three in dev + emits at client `outDir` root; never re-export from `comments/index.ts`)                                                                                                                                                                                                                                                                                                                                                                                            |
| `./tokens`      | CSS entry (`tokens` + `base` + `paper` + `prose` + `map` + `print` + `behaviors`; also `./tokens/*.css`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `./layout`      | `AppShell`（the chassis: header / footer / back-to-top / built-in mobile sheet）/ `PageFrame`（the φ² body）/ `NavBar` / `Footer` / `BackToTop` / `StoryBar` / `Reader` / `TableOfContents`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `./media`       | `Lightbox` / `LightboxViewer` / `FailedImage` + `delegateImgFallback` / `VideoPlayer` / `AudioPlayer` / `CameraPreview` / `MediaEmbed` / `MonitorFrame` (flat monitor shell with status/control/dock slots)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `./markdown`    | `Markdown` / `Streamdown` / `Prose` / `mountDeckIslands` / `compileDeck` / `renderDeckEmbed` / `createCodeHighlighter` / remark chains / `ensureKatexStyles`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `./chat`        | `Bubble` / `ChatMessage` / `ChatList` (tail-follow + back-to-bottom) / `ThinkBlock` / `ChatActions` / `ChatAttachments` / `ChatHeader` / `LoadingDots` / `Composer` + `SendButton` + `ComposerShell` / `PromptStarters` / `ChatToolList` / `ChatSessionList` / `ChatConversation` (complete ChatBot Kit — product-agnostic controlled UI over host callbacks, NOT in the main entry: drags markdown + ai)                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `./editor`      | `TipTapEditor` (the realtime document editor + the ONE input engine every family form field rides — SearchBox/Composer mount it in the main entry by design) + `TipTapBubbleMenu` / `TipTapToolbar` / `TipTapSlashMenu` / `MentionMenu` (`@` palette) / `CodeLanguageSelect`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `./deck`        | `DeckViewer` / `useDeckPlayer` / `DECK_NOSCRIPT_CSS`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `./print`       | `printDocument` (the print pipeline) + `PrintButton`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `./crypto`      | browser unlock side ONLY (`unlockEnvelope` / `unlockCachedEnvelope` / `createUnlockSubmit`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `./crypto/node` | Node-only seal side (`seal` / `sealBytes` / `deriveSecretKeys` / `createEnvPasswordLoader` / `createLockedImageRegistry`) — never in a browser graph                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `./keyboard`    | `VirtualKeyboard` (full / compact TKL / numpad variants; `onReport` transport-decoupled, controlled position) / `Keycap` / key layouts / HID keymap + report builders / `useModifierLatch`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `./touchpad`    | `Touchpad` gesture surface (drag moves, tap clicks, two-finger wheel, long-press right) + `createTouchpadHandlers` recognizer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

Layering (top depends on bottom only):

```text
tokens (CSS)  ←  styles (fragments + cn)  ←  hooks / i18n  ←  elements  ←  matter  ←  domains (ai / results / chat / editor / keyboard / touchpad / deck / print / crypto / comments / brand / paper / layout / media / mobile / markdown)
```

**The component tree is a three-tier physics model** (everything composes from atoms, never hand-rolled):

- **`src/atoms/`** — the base primitives, zero child-component dependencies: `Text` (Typography/Icon), `Button`, `IconButton`, `Badge`, `Avatar`, `Spinner`, `Divider`, `Tag`, `Kbd`, `GripDots`, `Skeleton`, `Meta`, `Meter`, `ProgressBar`, `ElapsedTime`, `AnimatedNumber`, `Typewriter`, `Favicon`, `ServiceIcon`, `Image`, `Statistic`, `BareLink` (link.tsx), `AutoGrowTextarea`.
- **`src/elements/`** — controls, containers and feedback composed FROM the atoms: inputs/selects/menus, `Modal`/`Drawer`/`Popover`, tables, nav widgets, `Collapse`/`Accordion`, pagers, `SettingParts`, …
- **`src/matter/`** — business scenes and composite domains: scene cards (`WeatherCard`, `ReceiptCard`, `DossierSheet`…), `Charts`, `Dashboard`, `CommandPalette`, `SiteNav`, `run/`, …

Rules: atoms must not import elements/matter; elements may import atoms (and fragments); matter composes elements + atoms; the DOMAINS sit above elements/matter and compose them (ai/results import element+matter furniture — e.g. `AiOverview` rides `matter/run/PingDot`, `ChatActions` rides `elements/Popover`); elements may import the markdown/shiki and editor/tiptap engine internals (the one-input-engine contract). `src/components/index.ts` is the compatibility barrel re-exporting all three tiers — host imports never change; new components live in their tier and are re-exported there.

**Key constraints:**

1. **Tokens are the family contract.** `src/tokens/tokens.css` values must stay byte-identical to the family contract (ZJBlog DESIGN.md §3). Changing a value is a spec change: update DESIGN.md first, then sync, then release a minor bump. Never add raw colors anywhere else.
2. **Fragments before classes.** Recurring Tailwind combinations must be added to `src/styles/fragments.ts` and consumed via `className={FRAGMENT}` + `cn()` overrides — never hand-write long class strings inside components.
3. **Styling = Tailwind utilities only** inside components. CSS files under `src/tokens/` carry only what utilities cannot reach (@property registrations, pseudo-elements, clip-path paper language, document behaviors). If a widget skin is needed (e.g. `.zj-range` for range pseudo-elements), it lives there and must be token-driven.
4. **Peer & optional-peer hygiene.** `react`, `react-dom`, `lucide-react`, `tailwindcss` are peer dependencies; heavy optional features (`mermaid`, `@giscus/react`) are optional peers and live in isolated subpaths so consumers without them pay zero bytes. Do not add state libraries (jotai etc.) — the Toast bus and `LocaleProvider` are deliberately dependency-free.
5. **Consumers scan the dist.** Fragment classes live in shipped JS; consumer Tailwind setup must `@source` the package (see README). Never rely on utilities that only exist in an app's own source.
6. **Shim files in the CONSUMER are the sanctioned boundary.** ZJSearch keeps ~88 one-line re-export shims (`features/results/**`, `features/ai/render/**`) so host import paths survive the migration into the package's `./results` and `./ai` subpaths — verified drift-free against the package barrels every audit round. The package itself must never import a host; a host-only module (protocol mirror, kb, debug scenarios) stays app-side.
7. **Built-in component i18n stays generic.** `src/i18n/` owns ONLY reusable component labels (`en` / `zh-CN`); every component's `labels` prop is optional and falls back to `useZjT()`. `playground/` keeps its own independent i18n catalog.

## Commands

```bash
pnpm install            # install
pnpm build              # tsdown build → dist/ (JS + dts + copied CSS)
pnpm check              # tsc --noEmit
pnpm lint               # biome check .
pnpm lint:fix           # biome check --write .
pnpm test               # vitest run (jsdom)
pnpm audit:responsive   # real-browser visual audit (all routes × 5 device tiers + theme passes + material scenes; build lib + playground first)
pnpm dev                # vite playground (visual verification, :5199 in docs)
```

Release (OIDC trusted publishing — no NPM_TOKEN secret): every push to main that touches the package stamps `X.Y.Z-<sha7>` and publishes; `latest` lands on the newest commit (consumers depend on `latest`). The semver baseline moves via `scripts/bump_version.sh` (Windows: `scripts/bump_version.ps1`), which also prints the release commands. The workflow (release.yml) gates on lint + typecheck + tests + build; the one-time "Trusted Publisher" binding on npmjs.com is repo `hezhijie0327/ZJDesign` + workflow `release.yml` (npm CLI ≥ 11.5.1 via Node 24; provenance automatic). Playground changes do NOT trigger a publish (paths filter).

## Conventions

- **Named export only**, no default exports; explicit `.ts` / `.tsx` import extensions (bundler resolution + `allowImportingTsExtensions`).
- **Biome 2.6**: 2-space indent, 120 cols, double quotes, semicolons, trailing commas.
- TypeScript strict + `noUncheckedIndexedAccess` + `verbatimModuleSyntax`.
- Every component directory: `Widget.tsx` + `index.ts` (lobe-ui layout). Tests live in `/tests` (flat, family repo style).
- **File name = export name; imports at the top.** A component's file carries the component's name (`Text.tsx` exports `Text` — never a mismatch like `Text.tsx` exporting `Typography`); a helper shared by one family lives beside its main component; all imports sit at the top of the file (a trailing import block is a lint failure, not a style choice). A component lives in the directory of its own name — never nested inside an unrelated component's directory (EmptyState inside SectionHeading is the anti-pattern).
- **Scale values come from tokens (DESIGN.md §9, §6).** Type rides `text-micro`…`text-6xl` + `text-xs`/`text-control`/`text-chip`; radii ride `rounded-*` + semantic `rounded-card/panel/menu/field/sheet`; durations ride `dur-press/fast/base/slow/elaborate` and easings `ease-enter/exit/standard/spring` (mirrored in `src/motion.ts` `DUR`/`EASE_OUT` — never raw `duration-N` or cubic-bezier literals). Control heights and spacing utilities stay on the 4px ergonomic grid; never φ-derive touch targets.
- **Material & anti-stutter laws (DESIGN.md §10, §6).** Paper = content (opaque cotton `--paper` / ivory `--surface`), glass = floating chrome above content (`backdrop-blur-glass backdrop-saturate-125 shadow-glass`, never on reading text, never on dialogs), ink = solid stamp controls (`bg-accent-strong text-accent-contrast` primary stamp). Animate `transform`/`opacity` on the hot path; `filter`/`backdrop-filter` never transition. Streaming AI text MUST use `StreamingMarkdown` (`useStreamReveal` jitter buffer ≤120ms lag + `createStreamBlockCache` incremental freeze + `openTailView` keeping open code fences visible as plain `<pre>` until fence close — never `rehypeStreamChars` or full-doc `remarkParse` per tick in production streams).
- **Icon map (registered 2026-12 — the "same concept = same icon" boundary)**: the two "leave this surface" glyphs split by TARGET, not by tier. `ExternalLink` = **a third-party resource URL** (a result card's homepage/repo/DOI, the lightbox's "open the original", the mirror's "open in a browser"); `ArrowUpRight` = **jump to a destination inside the family** (a citation's source jump, a call row's source link, an editorial "read more" — NoteRow/PostList/ProjectCard/CommandPalette). `Stock`'s `ArrowUpRight`/`ArrowDownRight` pair is a DATA TREND glyph (up/down), not navigation — leave it. Fullscreen toggles are `Maximize2`/`Minimize2` family-wide (deck viewer, deck view, browser mirror/lightbox, image reveal) — never `Maximize`/`Minimize`.
- **Typography & material refinements (0.11)**: font weights ride `--font-weight-*` (`400/500/600/700` normative; 800/900 only Latin poster numerals or `hollow-text` outline watermarks) and CSS files use `var(--font-weight-*)`, never numeric literals. Italic is Latin-only with `font-synthesis: weight` on `body`/`.zjs-editor` so CJK never faux-slants. `mark-highlight` / `<mark>` strip is anchored to the em-box bottom (`bottom: calc((100% - 1em) / 2 - 0.02em)`, `inset-inline: -0.22em`, `height: 0.26em`), never a `top`/`inset` slice across glyph counters. `Switch` thumb uses token-driven `bg-switch-thumb` + `shadow-switch-thumb` (per-tier literal `--switch-thumb`: ivory `#fffefb` on light, `#1f1d19` on `.dark`, warm charcoal `#2a261f` on `.black` so neither dark nor OLED renders a white cap or merges into its off-track; state lives on the track). `card-sheen` / `glass-sheen` (+ `usePointerSheen`) paint hover light in `background-image` BEHIND content on interactive cards / floating glass chrome only — never overlays on text, prose, menus or dialogs. Standalone player and lightbox chrome follows theme tokens (`bg-surface`/`bg-bg`/`text-ink` + `GLASS_ICON_BTN`); fixed dark stays on media wells/letterboxes/over-media discs (`MONITOR_WELL`, `TILE_BADGE`, `TILE_ACTION_DARK`) and `--scrim`. `FamilyMark product="..."` and `familyMarkSvg` share `src/brand/familyMarks.ts` with `favicons/*.svg` — never redraw product marks as single-stroke paths.
- **Anti-shallow-wrapper & internal import boundary (enforced by `tests/wrapper-boundaries.test.tsx`)**: inside `src/`, never import from tier/compatibility barrels (`components/index.ts`, `atoms|elements|matter/index.ts`), never self-import via `@hezhijie0327/zjdesign/*` package subpaths (they resolve to stale `dist/` in playground/consumers — use relative physical module imports), and never route internal code through back-compat shim files (`markdown/streamReveal.ts`, `paper/Tape.tsx`); shims and compatibility aliases stay exported for external callers only. Atoms wrapping HTML + fragments/a11y (`Button`, `Kbd`) and documented presets (`TileEngines`, `Streamdown`) are fine; pure delegates must use a shared `type` alias + `{...props}` (never hand-copy a subset of props — manual prop lists drift from the target interface) or an alias export of the same component reference (`CallResultStrip = CallResults`) so implementations never fork.
- Gotcha: `tapePhysics` shifts MUST use logical `>>>` (arithmetic `>>` sign-extends int32 and breaks the spec range — see DESIGN.md §7). Do not change its constants; the visual spec lives in DESIGN.md and is two-way synced with the family repos.
- Gotcha: jsdom lacks `matchMedia` and `IntersectionObserver` — `tests/setup.ts` stubs both globally; add new DOM-API test stubs there.
- Gotcha: the editor is **TipTap 3.x** (ProseMirror) — lexical was retired wholesale (2026-12) after IME composition bugs persisted across three pinned versions (the cancelled-composition data loss and the later stuck-composition regressions were never fully fixed upstream). No compat shims survive: `src/editor/tiptap/` is the only engine, `tests/editor.test.tsx` pins the controlled-bridge behavior, and the ghost autocomplete rides a PM `Decoration.widget` driven by a `PluginKey` meta dispatch (the widget clears on `tr.docChanged`; `ghostText` never enters the document). Editor-face gotchas: `BubbleMenu` imports from `@tiptap/react/menus` (not the root), the v3 view proxy throws on property access before mount so every `editor.view` touch is guarded by an `isViewReady` try/catch, and combobox attributes (`aria-activedescendant` / `aria-expanded` / `aria-controls`, plus `role` and `aria-autocomplete` when `editableProps.role === "combobox"`) all go on the wrapper div together so the combobox role and required ARIA state share one element — other static ones on `editorProps.attributes`.

## Key Docs

- [DESIGN.md](DESIGN.md) — design language spec (tokens, fragments, paper physics, motion)
- [README.md](README.md) — Chinese user docs: install, consumer setup, component list
- Family repos: `~/Downloads/{ZJBlog,ZJKVM,ZJSearch,ZJStudio}` (macOS; ZJSearch is the SearXNG fork whose client consumes the package)
