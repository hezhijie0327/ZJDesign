# DESIGN.md

The ZJ family design language, packaged. This file is the packaging repo's view of the family contract; the authoritative narrative lives in ZJBlog's DESIGN.md (§1–18). Values below are normative for this package — token values must stay byte-identical across the family.

## 1. Design principles

- **Warm paper × ink × amber gold**: page ground is warm paper (`--bg`), text is ink (`--ink`), the single accent family is amber gold (`--accent*`).
- **Paper physics**: decorations imitate physical paper (torn edges, tape, postmarks) and follow deterministic physics — never random, so SSR and hydration agree.
- **Editorial typography**: serif for headings and long-form (`--font-serif`), sans for UI chrome, mono for meta and code. Zero webfonts — system stacks only.
- **Restraint**: three surface tiers (`--bg` → `--surface` → `--surface-2`), two elevations (`--shadow-card` → `--shadow-pop`), three palette tiers (light / dark / black-OLED).
- **Motion contract**: every interactive surface has enter/exit animations with timeout fallbacks; global `prefers-reduced-motion` gate.

## 2. Tokens (`src/tokens/tokens.css`)

All color tokens are registered as `<color>` `@property` (initial-value = light tier). When `html.dark` flips, the variables interpolate on `<html>` — one transition (behaviors.css) drives the whole-page cross-fade. `.black` (OLED, declared after `.dark`) overrides surface/line/ink neutrals only; gold stays.

| Token                     | Light                         | Dark                  | Black        | Role                                                                                       |
| ------------------------- | ----------------------------- | --------------------- | ------------ | ------------------------------------------------------------------------------------------ |
| `--bg`                    | `#faf9f6`                     | `#1b1a18`             | `#000000`    | page ground                                                                                |
| `--surface`               | `#ffffff`                     | `#232120`             | `#0b0b0c`    | cards / panels                                                                             |
| `--surface-2`             | `#f1efe8`                     | `#2c2a27`             | `#161617`    | hover ground / secondary surface                                                           |
| `--line`                  | `#e6e2d7`                     | `#38342f`             | `#242426`    | hairlines / strokes                                                                        |
| `--ink`                   | `#201d17`                     | `#eceae4`             | `#ececec`    | primary text                                                                               |
| `--ink-2`                 | `#6b675c`                     | `#a8a399`             | `#9a9a9a`    | secondary text                                                                             |
| `--ink-3`                 | `#716c61`                     | `#9b958a`             | `#828282`    | meta text (≥4.5:1)                                                                         |
| `--accent`                | `#8c6800`                     | `#fec843`             | dark         | **text** accent (links / chips)                                                            |
| `--accent-hover`          | `#7a5c00`                     | `#ffd76b`             | dark         | text accent hover                                                                          |
| `--accent-strong`         | `#f5c84c`                     | `#fec843`             | dark         | **fill** accent (primary buttons / selected pills); text on it must be `--accent-contrast` |
| `--accent-strong-hover`   | `#eebd35`                     | `#ffd76b`             | dark         | fill accent hover                                                                          |
| `--accent-soft`           | `#faf0cf`                     | `#3a3320`             | `#292413`    | soft accent ground (tape / icon tiles)                                                     |
| `--accent-contrast`       | `#241d0e`                     | `#241d0e`             | dark         | text on gold fills (mandatory)                                                             |
| `--highlight-bg`          | `#fde68a`                     | `#4a4020`             | `#3d3617`    | highlights / selection                                                                     |
| `--danger`                | `#dc2626`                     | `#f87171`             | dark         | destructive / errors                                                                       |
| `--warning`               | `#b45309`                     | `#fbbf24`             | dark         | connecting / pending                                                                       |
| `--ok`                    | `#15803d`                     | `#4ade80`             | dark         | success / connected                                                                        |
| `--code-bg` / `--code-fg` | `#fbfaf6` / `#24211a`         | `#0d0b08` / `#e0d9c8` | dark         | code blocks                                                                                |
| `--shadow-card`           | warm 5%                       | black 35/30%          | black 60/50% | static cards                                                                               |
| `--shadow-pop`            | warm 7/16%                    | black 45/55%          | —            | overlays / hover lift                                                                      |
| `--scrim`                 | `rgb(0 0 0 / 0.6)` both tiers |                       |              | lightbox backdrops (physical black, never flips)                                           |

Iron rules: no raw hex / `text-gray-*` outside tokens.css; `--accent` is text-only, `--accent-strong` is fill-only; new tokens are registered in tokens.css first, documented here, then consumed.

Fonts (`@theme inline` mappings, zero webfonts):

- `--font-sans`: `ui-sans-serif, system-ui, …` — UI
- `--font-serif`: `"Noto Serif SC", "Source Han Serif SC", …` — headings + long-form
- `--font-mono`: `ui-monospace, "SF Mono", …` — meta / code / readouts

Informational text floor: 12px. Interactive controls: 13px (`text-[13px]`) or 14px. Brand wordmark: `font-serif text-2xl font-semibold tracking-tight` + gold dot (`BRAND_DOT`, 0.25em circle).

## 3. Fragments (`src/styles/fragments.ts`)

The single source for recurring Tailwind combinations; components consume `className={FRAGMENT}` and override via `cn(FRAGMENT, "...")`. Family sections (byte-identical across the four repos before packaging) and app-panel additions both live here. Canonical list: `ICON_BTN`, `CARD`, `CARD_HOVER`, `DIVIDE_LIST`, `LIST_ROW`, `BTN_PRIMARY`, `BTN_OUTLINE`, `BTN_GHOST`, `PAPER_STRIP`(+`STRIP_PRIMARY`/`STRIP_PAPER`), `ALERT_DANGER`, `MEDIA_FAILED`, `CHIP`, `MONO_CHIP`, `META`, `EYEBROW`, `BRAND_DOT`, `INPUT`, `PANEL`, `TAPE`, `GHOST_DATE`, `GHOST_TEXT`, `SECTION`, `SECTION_DETAIL`, `PANEL_ROW`, `PANEL_COL`, `SEGMENT`(+`SEGMENT_ITEM_ON/OFF`), `PANEL_STATE_CHIP`, `TOOLBAR`(+`TOOLBAR_DIVIDER`), `STATUS_CHIP`, `MODAL_SCRIM`/`MODAL_PANEL`, `SHEET`.

z-index ladder: 20 stage info → 30 sheets → 40 floating chrome → 50 nav/progress → 90 popovers → 100 modals → 110 toasts.

## 4. Paper language (`src/tokens/paper.css`)

Utilities cannot express clip-path / pseudo-element paper; these classes are token-driven:

- `.paper-note` / `.paper-note--blank` — torn-edge note ground (ruled / blank); clip-path on the element itself, so tape must be a SIBLING node.
- `.paper-strip` — torn-edge strip on `::before` (keeps focus ring intact); paper color via `[--strip:…]` (see `PAPER_STRIP` + `STRIP_PRIMARY`/`STRIP_PAPER`).
- `.marker-strip` — torn highlight strip behind headline keywords (position inside `relative inline-block`, text in a following `relative` span).
- `.hollow-text` — stroked watermark (`--hollow-stroke` override); decorative only, `aria-hidden` mandatory.
- `.paper-chapter` — hand-drawn divider between sibling sections.
- `.film-number` — film-sprocket numeral (storyboard strips).
- `.paper-postmark` — dashed outer + solid inner ring (carries information; NOT aria-hidden).
- `.zj-range` (base.css) — token-driven range skin (warm line track, gold thumb).

Decor physics: whitespace only, `aria-hidden` + `pointer-events-none`, deterministic micro-tilts.

### Tape seed physics (authoritative)

`tapePhysics(seed, corner?)` in `src/paper/Tape.tsx` — djb2 (`h = ((h << 5) + h + c) >>> 0`, start 5381), all shifts use logical `>>>` (arithmetic `>>` sign-extends int32 and breaks the range — regression from 2026-10 visual debugging, do not revert):

- `top = -(6 + h % 4)` → −6..−9px
- `rotate = (h % 2 ? −1 : +1) × (4 + (h >>> 4) % 4)` → ±4..7°
- side composition: `inset = 24 + (h >>> 2) % 5 × 4` px, side = seed parity unless `corner` given
- center composition: `drift = (h >>> 6) % 5 × 6 − 12` px, `translateX(-50%)` then rotate

The component is the family's single implementation; the algorithm must stay verbatim-compatible with the apps' copies until each app migrates.

## 5. Theme (`src/hooks/theme.ts`)

Class strategy: `html.dark` (+ `html.black` OLED tier). `data-theme-mode` drives icon visibility (behaviors.css). Storage contract: localStorage `zj-theme` (default) or cookie `simple_style` (server-rendered apps). `THEME_BOOTSTRAP` is the pre-paint inline script (anti-FOUC). Palette transition + `.zjs-palette-anim` stand-down window (350 ms) live in behaviors.css; the JS module only flips classes. `applyThemeStyle` is pure (no persistence); `setThemeStyle` persists + applies.

## 6. Motion

- Enter/exit pairs: `fade-up` 0.35s `cubic-bezier(0.22,1,0.36,1)` / `fade-out` 0.16s; overlays `slide-in-right` / `slide-out-right` (ZJSearch).
- Unmount windows are plain timers sized to the animation (`useExitPresence`), doubling as the timeout fallback (animation contract).
- Global reduced-motion gate collapses everything to 0.01ms.

## 7. Component roadmap

Phase 1 — components the family already uses (extract next):

| Component family  | Entry               | Source provenance                                        | Notes                                                                                                                                   |
| ----------------- | ------------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Markdown renderer | `zjdesign/markdown` | ZJBlog markdown.tsx + ZJSearch prose + ZJStudio markdown | unified react-markdown preset: GFM, callouts, katex, mermaid, the code-card; streaming-friendly `content` prop (Streamdown API shape)   |
| Layout            | `zjdesign/layout`   | ZJBlog Shell / ZJStudio AppShell / ZJKVM Navigation      | NavBar (glass blur + Wordmark + icon buttons + ThemeToggle), AppShell (ProgressBar + NavBar + main + Footer + BackToTop), page sections |
| ThemeToggle       | main entry          | ZJBlog/ZJKVM/ZJSearch                                    | the tri/tetra-state icon button over the package theme hooks                                                                            |
| Table             | main entry          | ZJStudio JobsPage                                        | the family table fragment set (hairline rows, LIST_ROW rhythm)                                                                          |
| Camera / media    | `zjdesign/media`    | ZJKVM media/camera + ZJBlog Lightbox                     | CameraPreview (getUserMedia + permission flow), Lightbox (dialog + scrim)                                                               |

Phase 2 — lobe-ecosystem counterparts, adopted when a family app needs them:

| lobe package          | ZJ counterpart                                                                          | Trigger                      |
| --------------------- | --------------------------------------------------------------------------------------- | ---------------------------- |
| `@lobehub/streamdown` | streaming Markdown over the Phase-1 renderer                                            | ZJSearch AI-answer streaming |
| `@lobehub/charts`     | lightweight SVG charts (Sparkline, BarList first)                                       | first dashboard need         |
| `@lobehub/editor`     | CodeMirror wrapper                                                                      | first code-editing need      |
| `@lobehub/icons`      | `FamilyMark` brand glyphs (blog/kvm/search/studio), lucide-react stays the UI icon peer | brand icon consolidation     |

Governance per addition: playground demo + three-tier visual check + one consumer migrated before the fragment/component is declared stable.

## 8. Governance

1. Spec change → DESIGN.md (family) → tokens.css → release.
2. New fragment → fragments.ts + this doc §3 → release.
3. New component → playground demo + visual check on all three tiers + test if behavior-bearing.
4. A release without a green `lint + check + test + build` is forbidden.
