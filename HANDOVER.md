# HANDOVER.md — family-wide ZJDesign renovation (in progress)

Second wave complete (2026-12-13): every P0/P1 and the large majority of P2 across the five repos is fixed, all gates green, and all four frontends were render-verified in the browser (Playground light/dark + 390px, ZJBlog, ZJKVM desktop + 390px, ZJStudio; no horizontal overflow at 390).

## Landed in wave 2

- Package: tokenValue, seedHash/cardTilt, Dropdown Home/End + combobox/aria-activedescendant, Segmented roving arrows, Meter progressbar, ProgressBar value mode, SHEET safe-area, NoteSheet tapes, Modal focus trap, Popover measure/focus-return/listbox exemption, hotkeys `?`, Switch/Slider 24px, coarse-pointer 16px fields, iconButton disclosure semantics, editorial fragments (RAIL_MAIN/WIDE, READING_MEASURE, BTN_BLOCK, CARD_TITLE, BODY, HINT, CARD_GRID), ai url exports, engineGroupLabel, prose roots moved into the package.
- ZJBlog: engine effect mount-only (help/fullscreen no longer kill 3D), animations defined, toast bus, fragment adoptions, Rate, envelope/TOC types from package, docs corrected.
- ZJKVM: camera P0, float containing-block P0, keyboard trap, modal-aware dismissal, wheel parity, button release, lock-key taps, target-OS setting, sheet dialog, docs corrected.
- ZJSearch: types/runModel/aicontracts/citations/calculator/link/categories/threadUrl migrated to the package, base.css/callout/scrollbar/appbar/range single-sourced, collator cache, pref revert fix, help/search wiring, SPDX, docs.
- ZJStudio: 3D literals read tokenValue, shimmer/spin primitives unified, dead keys removed, canvas/dock/analysis responsive fixes, docs rewritten.

## Still remaining (documented, not silently dropped)

1. ZJBlog: `useUnlockedVariants` hook (BlogPost/Travel/SealedDossier trio), `Reader` mobile-TOC slot, scroll-spy extraction from Anchor, flash/leaving via useExitPresence, moments chrome → SEGMENT/TOOLBAR/ProgressBar fragments, tag collation build-time (SSR determinism exception).
2. ZJSearch: EngineTooltip → Popover rich content, one local TabStrip with roving focus (3 pages), runStream/keepalive → useWireStream adoption, clipboard → useCopyToast parameter, `.zjs-map` chrome → package tokens/map.css, remaining print.css duplicates.
3. ZJStudio: 26 viewport grids → @container (library walls first), CallBody's ~40 hard-coded UI strings → catalog, lib/http → openWireStream, keepalive double-start, tested `chat/sessions.ts` algebra vs hook twins, `format*` helper adoption, useCopy/CopyButton/DownloadButton/Collapse/PageHeader adoptions, full canvas overlap ladder, `100dvh-3.5rem` vs Footer.
4. Package: DESIGN §3 canonical fragment list regenerated from fragments.ts, StatusChip compact/danger extension, Dropdown listbox focus model (roving vs activedescendant) final pass.

## Notes

- Consumer overlays: build then copy `dist/` into each resolved `node_modules/@hezhijie0327/zjdesign` (AUDIT §1).
- Dev servers used for visual verification: Playground :5173, ZJBlog :5175, ZJKVM :3010, ZJStudio :3000.
- ZJSearch's python shim: `PATH=/tmp/pyshim:$PATH`.
