// Domain wordbook module: media. Composed in en.ts — do not edit generated counts by hand; add keys here.
export const enMedia = {
  "demo.media.fallbackImage": "The failed-tile ladder: a dead source degrades to the glyph tile.",
  "demo.media.progressiveImage": "Thumbnail first, the full image on decode.",
  "demo.media.imageReveal": "The night-tier reveal chip re-dispatches the figure's own click.",
  "demo.media.modelViewer":
    "Lazy three.js orbit stage for glTF/GLB, STL and OBJ with poster gate and Lightbox preview.",
  "demo.media.modelViewerNote":
    "Drag to orbit, scroll to zoom, or open the lightbox for a large 3D stage. three stays an optional lazy peer.",
  "demo.media.mediaTile": "The review/picker wall cell: square thumb, failed-tile fallback, film mark, selection ring.",
  "demo.print.printButton": "PrintButton targets the data-print-source region.",
  "demo.print.exportActions": "The export row: copy-to-clipboard and print.",
  "demo.media.audio": "Paper-styled audio player (opus).",
  "demo.media.video": "Video player with the family chrome.",
  "demo.media.monitorFrame":
    "One matte paper-optics monitor housing sharing its optical field with transparent status/tab/control/dock seams, a fixed-black media well with no optical layers, overlay and ActionDock slots, square IconButtons, and titled Popover / MobileSheet headers.",
  "demo.media.embed": "Sandboxed HTML embed frame.",
  "demo.media.camera": "getUserMedia preview; permission and errors stay with the caller.",
  "demo.layout.backToTop": "The floating back-to-top (the fixed corner button past the fold).",
  "demo.layout.footer": "The family footer: a hairline-topped band with centered ink-3 copyright copy.",
  "demo.layout.frame":
    "PageFrame rides the shared MEASURE column (capped at 80rem, px-4 inner gutters) that NavBar, StoryBar and Footer already use; width switches the main content cap (reading 48rem, wide 64rem, full track) while FRAME stays the opt-in wider track for tool pages.",
  "demo.print.print": "The print pipeline: clone → print view (wordmark, light paper) → browser dialog.",
  "layout.backToTop": "Back to top",
  "layout.backToTopNote": "The floating back-to-top appears past the fold (400px) — scroll the page to meet it.",
  "layout.frameNote":
    "Readout: viewport · MEASURE inner content track · opt-in FRAME inner track (all measured from live boxes). Chips light tier by tier; the last lit chip is the current breakpoint.",
  "layout.measureTrackLabel": "MEASURE — shared chrome + page column (max-w-7xl, px-4)",
  "layout.frameTrackLabel": "FRAME — opt-in wide tool track (--frame-measure)",
  "layout.edgeAligned": "Live edge alignment (NavBar left / end rail right vs Footer)",
  "layout.railLabel": "On this page",
  "layout.tocItemIntro": "Overview",
  "layout.tocItemMeasure": "Measure & rails",
  "layout.tocItemRhythm": "Vertical rhythm",
  "layout.intentEditorialTitle": "Editorial: a bounded reading track",
  "layout.editorialBody1":
    'Long-form copy reads best on a bounded column: PageFrame width="reading" caps the track at 48rem, and Reader narrows text to 72ch (roughly 65–75 Latin characters or 34–40 CJK glyphs per line). The table-of-contents rail docks flush with the page\'s end content edge and stays one gap-10 pair with the body.',
  "layout.editorialBody2":
    "Detail rails stay on the 4px grid (15rem at lg, 18rem at xl+) rather than a forced 61.8/38.2 split. Below lg the rail hides so the reading column takes the full track, and nested PageFrames inside a shell's main column reuse that track instead of stacking a second px-4 gutter.",
  "layout.footerTrackLabel": "Footer — same MEASURE inner content track",
  "layout.mainTrackLabel": "Main column",
  "layout.intentEditorialLabel": "Intent 1 · Editorial (reading + TOC)",
  "layout.editorialTitle": "One reading column, one explicit measure",
  "layout.intentEditorialDesc":
    'Recipe: AppShell + PageFrame width="reading" asideSide="end" (or Reader with toc). Prose uses .prose / Prose with its own font-size, radius and table scroll; never force TOC rails into GRID_PHI.',
  "layout.intentShowcaseLabel": "Intent 2 · Showcase (real φ composition)",
  "layout.showcaseHeroTitle": "Make the first screen say something worth reading.",
  "layout.showcaseHeroLead":
    "HERO is a real first-viewport statement band (min-height 100dvh / φ), not a spacer inside a small card. Here it carries a serif statement, a concise lead and two real actions on cotton paper.",
  "layout.showcasePrimaryCta": "Explore the workspace",
  "layout.showcaseSecondaryCta": "Read the notes",
  "layout.showcaseFeatureCaption":
    "φ figure plate — source viewBox 1618.034:1000 matches aspect-phi exactly, so the figure scales with zero crop or stretch.",
  "layout.showcaseFeatureBody":
    "The heavier 61.8% column carries the primary visual feature and its editorial caption on the page's MEASURE track.",
  "layout.showcasePanelTitle": "Edition notes",
  "layout.showcaseSpec1": "Column ratio at lg+",
  "layout.showcaseSpec2": "Media ratio",
  "layout.showcaseSpec3": "Composition",
  "layout.intentShowcaseDesc":
    "Below lg GRID_PHI collapses to one column; above lg it gives the first column 61.8% of the track after --card-gap and the companion panel 38.2%.",
  "layout.intentInstrumentLabel": "Intent 3 · Instrument (viewport / media-driven)",
  "layout.instrumentStageTitle": "Fixed 16:9 media well on a full-width tool track",
  "layout.instrumentOverlayBtn": "Rule-of-thirds overlay",
  "layout.intentInstrumentDesc":
    'Instruments let viewport geometry and source media aspect (16:9 here, fixed-dark media well) drive the box — never HERO or GRID_PHI. Choose ONE measure per route: PageFrame width="full" / MEASURE chrome together, AppShell fullBleed with header={false} for immersive canvases, or FRAME for every band of a wide tool page (never FRAME main under MEASURE chrome). Sticky offsets keep NavBar\'s 3.5rem coupling (+ safe-area).',
  "layout.usageLabel": "Usage — three intents, existing APIs",
  // map
  "map.zoomIn": "Zoom in",
  "map.zoomOut": "Zoom out",
  "map.zoomWorld": "Fit the whole map",
  "map.fly": "Replay the route",
  "map.note": "Wheel / pinch / drag on the map; the route button flies the camera stop by stop.",
  // media
  "media.cameraStart": "Start camera",
  "media.cameraNote": "getUserMedia asks for permission; the preview never owns the stream (see onStream).",
  "media.cameraFailed": "Camera unavailable — denied, no device, or insecure context.",
  // print
  "print.close": "Close",
  "print.hint": "Embedded webviews silently no-op window.print() — output via the browser's Print menu.",
  "print.title": "Print this sheet",
  "print.note": "printDocument clones the content into a print view (wordmark, light paper) and opens the dialog.",
  "print.sheetTitle": "A printable sheet",
  "print.sheetBody": "The clone strips screen chrome (.zjs-print-hide) and lays out on A4 in the light theme.",
  "print.sheetPoint1": "The browser print dialog opens with the document preview",
  "print.sheetPoint2": "Saving as PDF yields a selectable, system-font paper",
  // ── demo titles (the component names carry i18n: EN keeps the verbatim
  // name, ZH gets the family name) ──
  "demo.layout.chassis":
    "The family chassis (AppShell + PageFrame) and the three approved layout intents — Editorial (reading + TOC), Showcase (HERO + GRID_PHI) and Instrument (viewport/media-driven) — built only from existing primitives.",
  "layout.chassisNote":
    "This playground page already runs on AppShell (SiteNav header, footer, back-to-top, skip link). Below are the three approved layout intents composed with PageFrame, HERO, GRID_PHI and MEASURE — no extra layout API.",
  "demo.media.failedImage":
    "Unified failed-image slot preserving geometry and optional figure caption (plus delegateImgFallback).",
  "demo.layout.siteNav":
    "Family top navigation framework combining NavBar, desktop active pill links, and MobileMenu sheet.",
  "demo.layout.storyBar": "Sticky chapter navigation strip with film-sprocket numerals and rAF scrollspy.",
  "demo.media.videoLabel": "Demo video",
  "demo.media.embedTitle": "Embed demo",
  "demo.media.breakCover": "Break the cover source",
  "demo.media.fallbackNote":
    "A broken source swaps to the family failed tile with the same slot classes — the layout never shifts.",
  "demo.media.swapStaged": "Thumbnail to full swap",
  "demo.media.altTwoStage": "Demo two-stage image",
  "demo.media.progressiveNote":
    "With the swap on, the thumbnail paints instantly and the full photo decodes off-DOM after a beat; equal sources keep the placeholder.",
  "demo.media.tileNote":
    "The review/picker wall cell: the failed tile keeps its square, videos carry the film mark, the ring is the selection. Picked: {n}",
  "demo.media.revealChip": "Reveal raw image",
  "demo.media.revealNote":
    "Switch to the dark or black tier, then hover the figure — the reveal chip re-dispatches the image's own click, which the lightbox shows raw and undimmed.",
  // crypto (unlock-submit demo)
  "demo.print.pbNote1": "PrintButton resolves the",
  "demo.print.pbNote2": "selector, drives the same printDocument pipeline, and tears itself down on unmount.",
  "demo.print.pbTitle": "Print button demo",
  "demo.print.pbSheetTitle": "One-click export",
  "demo.print.pbSheetBody":
    "The button above prints this sheet through the a4 preview bar — the clone drops the print-hide chrome.",
  "demo.print.pbPoint1": "The brand wordmark line prints above the content",
  "demo.print.pbPoint2": "Optional trailing source links ride printDocument options",
  "demo.print.exportTitle": "Tape physics, annotated",
  "demo.print.exportDesc":
    "ExportActions is the detail-page export pair: copy fetches the markdown sibling and fails loudly on a non-2xx response; print honours the paper switch.",
  "demo.print.exportNote":
    "The sheet body — the action pair above carries print-hide and drops out of the printed clone.",
  "demo.print.exportDemoTitle": "Export actions demo",
  // tokens
  "demo.layout.panelHeaderDesc": "Opaque sticky-capable panel header with eyebrow, actions and i18n close affordance.",
  "demo.media.lightboxDirect": "Direct controlled lightbox dialog, multi-image viewer and results-domain lightbox.",
  "demo.media.lightboxDirect.shellLabel": "Lightbox (from /media) — controlled open shell with custom children",
  "demo.media.lightboxDirect.openShellImage": "Open image sheet (open = true)",
  "demo.media.lightboxDirect.openShellVideo": "Open video sheet (open = true)",
  "demo.media.lightboxDirect.closeShellExternal": "Close externally (set open = false)",
  "demo.media.lightboxDirect.shellDialogLabel": "Controlled custom lightbox dialog",
  "demo.media.lightboxDirect.shellNote":
    "Lightbox provides the native <dialog>, scrim backdrop, Esc/backdrop close and the fullscreen toggle (labels via t()), while you supply children and any custom close button. Esc or backdrop click calls onClose.",
  "demo.media.lightboxDirect.videoCaption": "Local flower clip inside custom Lightbox children",
  "demo.media.lightboxDirect.viewerLabel": "LightboxViewer (from /media) — mount-driven gallery with custom labels",
  "demo.media.lightboxDirect.openViewerFirst": "Open viewer at index 0",
  "demo.media.lightboxDirect.openViewerLast": "Open viewer at last index (2)",
  "demo.media.lightboxDirect.viewerMounted": "LightboxViewer mounted",
  "demo.media.lightboxDirect.viewerUnmounted": "LightboxViewer unmounted",
  "demo.media.lightboxDirect.viewerNote":
    "LightboxViewer has no open prop: mount it to open at initialIndex, and clear your state in onClose (called once after its dur-fast exit fade). Arrows / +/- / 0 / Esc and wheel-zoom work out of the box with our localized labels.",
  "demo.media.lightboxDirect.labelClose": "Close",
  "demo.media.lightboxDirect.labelZoomIn": "Zoom in",
  "demo.media.lightboxDirect.labelZoomOut": "Zoom out",
  "demo.media.lightboxDirect.labelPrev": "Previous image",
  "demo.media.lightboxDirect.labelNext": "Next image",
  "demo.media.lightboxDirect.labelZoomReset": "Reset zoom to 100%",
  "demo.media.lightboxDirect.labelFullscreen": "Enter fullscreen",
  "demo.media.lightboxDirect.labelExitFullscreen": "Exit fullscreen",
  "demo.media.lightboxDirect.itemAltPaper": "Warm paper texture sheet",
  "demo.media.lightboxDirect.itemAltIconSmall": "ZJ app icon 192px",
  "demo.media.lightboxDirect.itemAltIconLarge": "ZJ app icon 512px",
  "demo.media.lightboxDirect.resultsLightboxLabel":
    "Lightbox as ResultsLightbox (from /results) — search image results viewer",
  "demo.media.lightboxDirect.openResultsLightbox": "Open ResultsLightbox on imageResults",
  "demo.media.lightboxDirect.resultsNewTabLabel": "ResultsSettingsProvider resultsOnNewTab (link targets)",
  "demo.media.lightboxDirect.resultsLightboxNote":
    "Renders results/image/ImageLightbox with results, index, onNavigate and onClose. It rides the upstream #image-viewer hash-dismiss contract (pushed via history.pushState so the playground route hash is preserved and restored on close), showing resolution, format, filesize, source chips, formats links and zoom/pan.",
  "demo.layout.panelMatrixLabel": "Variants",
  "demo.layout.panelHeaderSimpleTitle": "Reading settings",
  "demo.layout.panelHeaderSimpleCap": "Title only · no onClose, no actions",
  "demo.layout.panelHeaderBadge": "Pinned view",
  "demo.layout.panelHeaderPin": "Pin panel",
  "demo.layout.panelHeaderEyebrow": "INSPECTOR",
  "demo.layout.panelHeaderFullTitle": "Inspector details",
  "demo.layout.panelHeaderCustomClose": "Close inspector panel",
  "demo.layout.panelHeaderBody":
    "eyebrow + Badge + IconButton actions + custom closeLabel. Clicking close unmounts this specimen so you can reopen it.",
  "demo.layout.panelHeaderClosed": "Panel closed by PanelHeader onClose.",
  "demo.layout.panelHeaderReopen": "Reopen panel",
  "demo.layout.panelLocaleLabel": "closeLabel default vs explicit",
  "demo.layout.panelDefaultCloseTitle": "Default closeLabel",
  "demo.layout.panelCustomCloseTitle": "Explicit closeLabel",
  "demo.layout.panelLangBtn": "Switch UI language",
  "demo.layout.panelLocaleNote":
    "Hover the close icon in each header to compare tooltips. When closeLabel is omitted, PanelHeader reads misc.close from useZjT() (LocaleProvider), so it follows the playground language toggle; an explicit closeLabel always wins.",
  "demo.layout.panelStickyLabel": "Sticky inside a scrolling panel",
  "demo.layout.panelStickyBadge": "10 rows",
  "demo.layout.panelStickyTitle": "Session schedule",
  "demo.layout.panelRowText": "Review item on warm surface",
  "demo.layout.panelStickyHint":
    "Scroll inside the box: the header sticks to top-0 on its opaque bg-surface strip so scrolling rows never bleed through.",
  "demo.layout.panelPopoverLabel": "Inside a live Popover via title prop",
  "demo.layout.panelPopoverBtn": "Open titled Popover",
  "demo.layout.panelPopoverTitle": "Quick filters",
  "demo.layout.panelPopoverSwitch": "Only unread items",
  "demo.layout.panelPopoverBody":
    "Popover renders its own sticky PanelHeader from title and wires its close IconButton to Popover onClose.",
  "demo.layout.panelPopoverHint": "Click outside or press Escape to close the Popover and return focus to the trigger.",
} as const;
