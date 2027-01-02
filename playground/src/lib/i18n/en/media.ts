// Domain wordbook module: media. Composed in en.ts — do not edit generated counts by hand; add keys here.
export const enMedia = {
  "demo.media.fallbackImage": "Load-failure fallback: a broken source degrades to an icon tile inside the same slot.",
  "demo.media.progressiveImage": "Thumbnail first, then swaps to the full image once preloaded off-DOM.",
  "demo.media.imageReveal":
    "Dark- and black-tier hover reveal button that opens the undimmed original via the image's own click.",
  "demo.media.modelViewer":
    "Lazy three.js orbit stage for glTF/GLB, STL, and OBJ, with an optional poster gate before WebGL and Lightbox expansion.",
  "demo.media.modelViewerNote":
    "Drag to orbit, scroll to zoom, or use the bottom-right glass toolbar to reset or expand into Lightbox. Left stage auto-rotates, right stage is manual. three stays an optional lazy peer.",
  "demo.media.mediaTile":
    "Square picker-grid cell with lazy thumbnail, failed-tile fallback, video Film icon badge, and selection ring (aria-pressed).",
  "demo.print.printButton":
    "PrintButton resolves [data-print-source] by default and drives printDocument with automatic teardown on unmount.",
  "demo.print.exportActions": "Floating glass toolbar pairing copy-Markdown and print buttons with a divider.",
  "demo.media.audio": "Theme-following paper-bar audio player (bg-surface) with an amber play/pause button.",
  "demo.media.video":
    "Theme-following video player with a bg-surface paper frame, fixed-black media well, recessed seek bar, and fullscreen toggle.",
  "demo.media.monitorFrame":
    "Matte monitor housing where transparent status, tab, control, and dock seams share one paper-optics field around a pure-black optical-free media well, with overlay and dock slots.",
  "demo.media.embed": "Sandboxed 16:9 iframe embed on a black ground, native lazy loading by default.",
  "demo.media.camera":
    "getUserMedia camera preview on a fixed-dark stage; failures report via onError and tracks stop on unmount.",
  "demo.layout.backToTop":
    "Floating glass back-to-top disc that appears once window scrolling exceeds threshold (400px by default).",
  "demo.layout.footer":
    "Family footer band with a hairline top border and centered muted copyright text on the shared MEASURE track.",
  "demo.layout.frame":
    "PageFrame shares the 80rem MEASURE column with NavBar and Footer. width caps main at 48rem (reading), 64rem (wide), or the full track; FRAME is the opt-in wider tool track.",
  "demo.print.print":
    "The print pipeline: clone content, mount a light-theme paper preview with wordmark, and open the browser print dialog.",
  "layout.backToTop": "Back to top",
  "layout.backToTopNote":
    "The floating back-to-top disc appears once window scrollY passes 400px (default threshold). Scroll the page to see it.",
  "layout.frameNote":
    "Live readouts: viewport width, MEASURE inner track, and FRAME inner track, measured from real layout boxes. Breakpoint chips light up by tier; the last lit chip marks the active breakpoint.",
  "layout.measureTrackLabel": "MEASURE — shared chrome + page column (max-w-7xl, px-4)",
  "layout.frameTrackLabel": "FRAME — opt-in wide tool track (--frame-measure)",
  "layout.edgeAligned": "Live edge alignment (NavBar left / end rail right vs Footer)",
  "layout.railLabel": "On this page",
  "layout.tocItemIntro": "Overview",
  "layout.tocItemMeasure": "Measure & rails",
  "layout.tocItemRhythm": "Vertical rhythm",
  "layout.intentEditorialTitle": "Editorial: a bounded reading measure",
  "layout.editorialBody1":
    'Long-form copy reads best on a bounded column: PageFrame width="reading" caps the track at 48rem, and Reader narrows text to 72ch (roughly 65–75 Latin characters or 34–40 CJK glyphs per line). The table-of-contents rail docks flush with the page\'s end content edge and stays one gap-10 pair with the body.',
  "layout.editorialBody2":
    "Detail rails stay on the 4px grid (15rem at lg, 18rem at xl+) rather than a forced 61.8/38.2 split. Below lg the rail hides so the reading column takes the full track, and nested PageFrames inside a shell's main column reuse that track instead of stacking a second px-4 gutter.",
  "layout.footerTrackLabel": "Footer — same MEASURE inner content track",
  "layout.mainTrackLabel": "Main column",
  "layout.intentEditorialLabel": "Intent 1 · Editorial (reading + TOC)",
  "layout.editorialTitle": "One reading column, one explicit measure",
  "layout.intentEditorialDesc":
    'Recipe: AppShell + PageFrame width="reading" asideSide="end" (or Reader with toc). Body copy uses .prose / Prose with table scrolling; TOC rails do not use GRID_PHI.',
  "layout.intentShowcaseLabel": "Intent 2 · Showcase (real φ composition)",
  "layout.showcaseHeroTitle": "Make the first screen say something worth reading.",
  "layout.showcaseHeroLead":
    "HERO is a statement band with min-height 100dvh / φ (61.8dvh) rather than a card spacer. It holds a serif headline, a concise lead, and two actions on cotton paper.",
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
    "Below lg, GRID_PHI collapses to one column; at lg and above, the first column takes 61.8% of the track after --card-gap and the companion panel 38.2%.",
  "layout.intentInstrumentLabel": "Intent 3 · Instrument (viewport / media-driven)",
  "layout.instrumentStageTitle": "Fixed 16:9 media well on a full-width tool track",
  "layout.instrumentOverlayBtn": "Rule-of-thirds overlay",
  "layout.intentInstrumentDesc":
    'Instruments let viewport geometry and source aspect (16:9 in a fixed-black media well here) size the box instead of HERO or GRID_PHI. Pick one measure per route: PageFrame width="full" with MEASURE chrome, AppShell fullBleed with header={false} for immersive canvases, or FRAME across every band of a wide tool page so edges align. Sticky offsets track NavBar\'s 3.5rem height plus safe-area inset.',
  "layout.usageLabel": "Usage — three intents, existing APIs",
  // map
  "map.zoomIn": "Zoom in",
  "map.zoomOut": "Zoom out",
  "map.zoomWorld": "Fit the whole map",
  "map.fly": "Replay the route",
  "map.note":
    "Scroll, pinch, or drag on the map; the Replay route button flies the camera to each stop in sequence, then resets.",
  // media
  "media.cameraStart": "Start camera",
  "media.cameraNote":
    "Requests camera access through getUserMedia and exposes the stream via onStream; tracks are released automatically on unmount.",
  "media.cameraFailed": "Camera unavailable — denied, no device, or insecure context.",
  // print
  "print.close": "Close",
  "print.hint": "Embedded webviews silently no-op window.print() — output via the browser's Print menu.",
  "print.title": "Print this sheet",
  "print.note": "printDocument clones the content into a print view (wordmark, light paper) and opens the dialog.",
  "print.sheetTitle": "Printable sheet sample",
  "print.sheetBody":
    "The clone removes .zjs-print-hide elements and buttons, then reflows on the light theme to the paper size chosen in the print dialog.",
  "print.sheetPoint1": "Opens the browser print dialog over the live paper preview",
  "print.sheetPoint2": "Saving as PDF produces a selectable, system-font document",
  // ── demo titles (the component names carry i18n: EN keeps the verbatim
  // name, ZH gets the family name) ──
  "demo.layout.chassis":
    "The family chassis (AppShell + PageFrame) and three layout intents — Editorial (reading + TOC), Showcase (HERO + GRID_PHI), and Instrument (viewport/media-driven) — built from existing primitives.",
  "layout.chassisNote":
    "This Playground page already runs inside AppShell (SiteNav header, Footer, BackToTop, and skip link). Below are the three layout intents composed live from PageFrame, HERO, GRID_PHI, and MEASURE — no extra layout API.",
  "demo.media.failedImage":
    "FailedImage keeps slot geometry and optional caption; delegateImgFallback extends the same fallback to non-React HTML.",
  "demo.layout.siteNav":
    "Site navigation combining NavBar, desktop pill-shaped links with an active underline, and a hamburger-driven MobileMenu sheet.",
  "demo.layout.storyBar": "Sticky chapter navigation strip with film-sprocket numerals and rAF scrollspy.",
  "demo.media.videoLabel": "Demo video",
  "demo.media.embedTitle": "Embed demo",
  "demo.media.breakCover": "Simulate broken cover",
  "demo.media.fallbackNote":
    "A failed source swaps to a failed tile carrying fallbackClassName (ImageOff icon by default), so the slot keeps its size and the layout stays put.",
  "demo.media.swapStaged": "Thumbnail to full swap",
  "demo.media.altTwoStage": "Two-stage progressive image sample",
  "demo.media.progressiveNote":
    "With the switch on, the thumbnail paints first and the full image preloads off-DOM after delayMs (600 ms default) before swapping in. Identical URLs keep the thumbnail.",
  "demo.media.tileNote":
    "Square grid cell: failed tiles keep their square, video tiles carry a Film icon, and the accent ring marks selection. Selected: {n}",
  "demo.media.revealChip": "Reveal raw image",
  "demo.media.revealNote":
    "Switch to the dark or black theme tier and hover the figure: the corner button re-dispatches a click on the image, which the lightbox shows raw and undimmed. Hidden in the light tier and on scroll.",
  // crypto (unlock-submit demo)
  "demo.print.pbNote1": "PrintButton resolves the",
  "demo.print.pbNote2": "selector, drives the same printDocument pipeline, and tears itself down on unmount.",
  "demo.print.pbTitle": "Print button demo",
  "demo.print.pbSheetTitle": "One-click export",
  "demo.print.pbSheetBody":
    'The button above mounts a white paper preview and opens print. paper="a4" flows to the dialog\'s paper size; .print-hide elements and buttons are stripped from the clone.',
  "demo.print.pbPoint1": "The brand wordmark line prints above the content",
  "demo.print.pbPoint2": "Optional trailing source links are passed to printDocument via sources",
  "demo.print.exportTitle": "Tape physics, annotated",
  "demo.print.exportDesc":
    "Detail-page action pair: copy fetches markdownUrl (or uses markdown) and throws on non-2xx responses; print forwards the paper option to PrintButton.",
  "demo.print.exportNote":
    "Sheet body text; the export toolbar above carries print-hide and is removed from the printed clone.",
  "demo.print.exportDemoTitle": "Export actions demo",
  // tokens
  "demo.layout.panelHeaderDesc":
    "Opaque bg-surface panel header suited to sticky placement, with optional eyebrow, actions, and an i18n close button when onClose is set.",
  "demo.media.lightboxDirect":
    "Three lightbox patterns side by side: controlled Lightbox shell, mount-driven LightboxViewer, and results ImageLightbox.",
  "demo.media.lightboxDirect.shellLabel": "Lightbox (from /media) — controlled open shell with custom children",
  "demo.media.lightboxDirect.openShellImage": "Open image sheet (open = true)",
  "demo.media.lightboxDirect.openShellVideo": "Open video sheet (open = true)",
  "demo.media.lightboxDirect.closeShellExternal": "Close externally (set open = false)",
  "demo.media.lightboxDirect.shellDialogLabel": "Controlled custom lightbox dialog",
  "demo.media.lightboxDirect.shellNote":
    "Lightbox supplies a native <dialog>, the --scrim backdrop, a fullscreen toggle, and exit fade. Panel content and any close button are yours to render; Esc or backdrop click calls onClose.",
  "demo.media.lightboxDirect.videoCaption": "Local clip inside custom Lightbox children",
  "demo.media.lightboxDirect.viewerLabel": "LightboxViewer (from /media) — mount-driven gallery with custom labels",
  "demo.media.lightboxDirect.openViewerFirst": "Open viewer at index 0",
  "demo.media.lightboxDirect.openViewerLast": "Open viewer at last index (2)",
  "demo.media.lightboxDirect.viewerMounted": "LightboxViewer mounted",
  "demo.media.lightboxDirect.viewerUnmounted": "LightboxViewer unmounted",
  "demo.media.lightboxDirect.viewerNote":
    "LightboxViewer has no open prop: mount it to open at initialIndex and clear state in onClose (called once after the exit fade). Left/Right arrows page images, +/- zoom, 0 resets zoom, Esc closes, and wheel zooms; button labels come from the labels prop.",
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
  "demo.media.lightboxDirect.resultsNewTabLabel": "ResultsSettingsProvider resultsOnNewTab (open links in a new tab)",
  "demo.media.lightboxDirect.resultsLightboxNote":
    "Renders results/image/ImageLightbox with results, index, onNavigate, and onClose. Pre-pushes #image-viewer via history.pushState so useHashDismiss adopts it without triggering the Playground hash router. The top bar lists resolution, format, size, source text, and format links, with zoom and pan support.",
  "demo.layout.panelMatrixLabel": "Basic variants",
  "demo.layout.panelHeaderSimpleTitle": "Reading settings",
  "demo.layout.panelHeaderSimpleCap": "Title only · no onClose, no actions",
  "demo.layout.panelHeaderBadge": "Pinned view",
  "demo.layout.panelHeaderPin": "Pin panel",
  "demo.layout.panelHeaderEyebrow": "INSPECTOR",
  "demo.layout.panelHeaderFullTitle": "Inspector details",
  "demo.layout.panelHeaderCustomClose": "Close inspector panel",
  "demo.layout.panelHeaderBody":
    "Combines eyebrow, Badge, IconButton actions, and a custom closeLabel. Closing unmounts this card and shows a reopen button.",
  "demo.layout.panelHeaderClosed": "Panel closed by PanelHeader onClose.",
  "demo.layout.panelHeaderReopen": "Reopen panel",
  "demo.layout.panelLocaleLabel": "closeLabel default vs explicit",
  "demo.layout.panelDefaultCloseTitle": "Default closeLabel",
  "demo.layout.panelCustomCloseTitle": "Explicit closeLabel",
  "demo.layout.panelLangBtn": "Switch UI language",
  "demo.layout.panelLocaleNote":
    "Hover each close icon to compare tooltips. Omitting closeLabel falls back to misc.close from useZjT() (LocaleProvider), following the Playground language toggle; an explicit closeLabel always takes precedence.",
  "demo.layout.panelStickyLabel": "Sticky inside a scrolling panel",
  "demo.layout.panelStickyBadge": "10 rows",
  "demo.layout.panelStickyTitle": "Session schedule",
  "demo.layout.panelRowText": "Review item on warm surface",
  "demo.layout.panelStickyHint":
    "Scroll inside the box: the sticky header stays at top-0 on an opaque bg-surface strip so rows scrolling underneath never show through.",
  "demo.layout.panelPopoverLabel": "Inside a live Popover via title prop",
  "demo.layout.panelPopoverBtn": "Open titled Popover",
  "demo.layout.panelPopoverTitle": "Quick filters",
  "demo.layout.panelPopoverSwitch": "Only unread items",
  "demo.layout.panelPopoverBody":
    "Popover renders its own sticky PanelHeader from title and wires its close IconButton to Popover onClose.",
  "demo.layout.panelPopoverHint": "Click outside or press Escape to close the Popover and return focus to the trigger.",
} as const;
