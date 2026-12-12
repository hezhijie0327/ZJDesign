# HANDOVER.md — family-wide ZJDesign renovation (in progress)

Started 2026-12-12, milestone 2026-12-13. Ten audits ran (1 design-system round + 8 exhaustive per-repo reports + ZJ gap scan). The exhaustive reports found ~600 findings total; the P0/P1 layer is fixed and every repo builds green. The remaining clusters below are P2/P3 polish, reuse sweeps and doc rot — resume from here.

## Done (all committed, all repos build/lint green)

### ZJDesign package

- Audit gate bug (desktop ran mobile), a11y 100 both form factors, Lighthouse 100/100/100/100.
- Focus ring no longer re-shapes elements (`border-radius` removed); `SEGMENT_ITEM` 13px; `IconButton` disclosure semantics; `Modal` focus trap/return via `useDialogFocus`; `Popover` measures after mount + listbox exemption; `CANVAS_PILL`; `CATEGORY_ICONS` export; `reliabilityColor` export; `--prose-size` vars; `--color-scrim`; marquee registered; details animation family-wide; 3D viewport registered as sanctioned loop; `FAMILY_GLYPHS` (studio magnet), `FamilyMark.strokeWidth`; playwright/behavior fixes; ~28 commits this session.
- New: `tokenValue` NOT yet in the package (see remaining #1).

### ZJBlog

- `moments-fade-up` keyframe (6 dead entrances); engine effect mount-only (help/fullscreen no longer kill 3D+hand tracking); stage toast on family bus; dock scroll; QR fluid; archives wrap; BlogTag header on SECTION edge; ExternalLink boundary; failed video alert glyph + copy; Bare empty states in modal; content-seeded tilt; META adoptions; z ladder mapped; DESIGN drift names.
- Commits: `14c33b9`, `0e70f15`, `d0d4470`, `b146f14`.

### ZJKVM

- keymap/report forks deleted (package keyboard); touchpad thresholds single source; mobile panel anchored + dismissible + safe anchor + exit window; desktop popovers anchor per button; camera generation P0; float wrappers opacity-only (P0); keyboard trap closed; demo→serial link restore; mic/disconnect demo-aware; paste cancel keeps text; coarse-pointer touch gate; fullscreen stateful; wiring labels 12px; CANVAS_PILL/PANEL_COL/INPUT; a11y chips/labels.
- Commits: `0f09756`, `5d0d4a8`, `e10d4ed`, `567acbb`.

### ZJSearch

- prose roots on package vars; reliabilityColor; behaviors pruned; CategoryIcon deleted (package); modals → package (ConfirmDialog) / scrim fixed (AttachmentPreview); CHIP_OUTLINE base restored; focus de-shaping + field rings; popover z-90; tag label floor; submit glyph; single help surface; search focus wiring; notch appbar; prefs revert fix.
- Commits: `d19fc8862`, `e81e46136`, `356ebeb2c`, `c7e32d3b3`.

### ZJStudio

- red/amber/emerald → tokens; shadcn radius ramp + safe-area + text-balance removed; CANVAS_PANEL/PILL adoption; TILE_ACTION_DARK chips; favicons + icon.svg on family frame; 159 sub-12px sites → 12px; focus reveals; destructive X → Trash2; Maximize2; darkroom contrast; accent roles; aria-pressed; dock + analysis reachable <xl; pick no longer dismisses; back_to param; 320px overflow trio; overlay collisions (partial); DESIGN drift.
- Commits: `53b9c0f`, `95309f3`, `db55568`, `8e1336d`, `f68af28`, `e6567e8`, `956a74b`.

## Remaining clusters (resume here)

1. **Package `tokenValue(name, dark)`** — export the stylesheet-walk reader (ZJBlog `moments/tokens.ts` is the reference); then ZJStudio's 21 3D/canvas literals and ZJBlog's copy consume it.
2. **ZJBlog** — locked-bundle state machine ×3 → `useUnlockedVariants` hook (BlogPost/Travel/SealedDossier; envelope types from package); moments dock/transport → SEGMENT/TOOLBAR/`ProgressBar value`; fullscreen camera Dropdown menu behind stage (menu z-110); About page h1; router focus after commit (rAF); Hero/MomentsPage/screening/fullscreen safe-area insets; tag collation; AGENTS/DESIGN path rot (locked.ts, theme.ts, CameraMenu, tools/deck*).
3. **ZJKVM** — absolute-mouse transform math vs zoom/90°/270° (DOMMatrix inversion + tests); VirtualKeyboard target-OS prop; FloatingTouchpad wheel options; relative-mode wheel forwarding; held-button release on blur/lock exit; lock-key release; jiggler link guard; keyboard sink catch; drag-persist debounce; docs (DESIGN/AGENTS/README/AUDIT) rewritten to the real tree.
4. **ZJSearch** — delete byte-identical contracts (`lib/types.ts`, `runModel.ts`, `aicontracts.ts`, `citations.ts`, `calculator.ts`, `link.ts`, `categories.ts`, `kb/shared` threadUrl) and import from package barrels (add `newTabLinkProps`/`isModifiedClick` exports); base.css duplicate base layer/`.callout`/scrollbar/`.zjs-appbar`/`.zjs-range`/`.zjs-prose`→package; EngineTooltip → Popover; tablist roving focus ×3; Drawer width; rail `RAIL_STICKY`; `runStream`/`keepalive` → `useWireStream`; watchSystemTheme; AGENTS/README path rot (four-layer tree, `lib/styles.ts` inventory, `MarkdownEditor`).
5. **ZJStudio** — Skeleton/Spinner/useCopy/CopyButton/FallbackImage adoption sweeps (8/15/3/3/16 sites); `lib/http` → `openWireStream`; keepalive double-start; dead `chat/sessions.ts` algebra vs hook twins; `format*` helpers unused; 26 viewport grids → `@container`; canvas overlay layout ladder (params/versions/animation/tree collisions); `100dvh-3.5rem` vs Footer; ~60 hard-coded strings in `CallBody.tsx`; 29 dead i18n keys; doc drift (tldraw S2, Footer S1, style-wall cap, PHOTO_FRAME/BADGE, README manufacturing claim).
6. **Package follow-ups** — Dropdown Home/End + `aria-activedescendant` + `<ul>` semantics; Popover focus return; Meter `role="progressbar"`; Segmented arrow roving; Switch/Slider touch ≥24px; `SHEET` bottom safe-area; DESIGN §3 canonical fragment list regenerated from `fragments.ts`.

## Notes

- Consumer overlays: `pnpm build` + copy `dist/` into each app's resolved `node_modules/@hezhijie0327/zjdesign` (AUDIT §1); fresh installs revert.
- ZJSearch's `python` shim for `audit-deps.py`: `PATH=/tmp/pyshim:$PATH` (macOS has python3 only).
