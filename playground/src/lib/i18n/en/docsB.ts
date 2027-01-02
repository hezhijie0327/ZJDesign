// Domain wordbook module: docsB — owned exclusively by detail-page agent B
// (Navigation/Layout + Data + Charts (navigation-layout, data-display, charts-visualization)). Append-only entries: add new keys in this file and the matching
// zh/docsB.ts pair only; never edit, reorder or duplicate keys owned by another
// module. Composed in en.ts -> StringKey automatically. Keep EN/ZH keys in exact parity.
export const enDocsB = {
  "demo.docsB.commonClassCn":
    "className merges through cn() (tailwind-merge) after base classes, so conflicting caller utilities override defaults without !important.",
  "demo.docsB.commonLinkProps":
    "linkComponent receives LinkProps ({ href, className, children, ariaCurrent, ariaLabel, title, onClick }). Forward href/className, map ariaCurrent/ariaLabel to aria-current/aria-label and call onClick before navigating; BareLink is the reference.",
  "demo.docsB.bcWhen":
    "Breadcrumb shows the hierarchical trail above a detail or nested page so readers know where they are and can step back up. It is a passive trail of links, not a step-by-step progress wizard.",
  "demo.docsB.bcVarLast":
    'The last item always renders as plain ink text with aria-current="page", even when given an href, avoiding a self-link on the current page.',
  "demo.docsB.bcVarNonLast":
    "Renders through linkComponent (default BareLink) when href is provided; without href it renders a plain muted span.",
  "demo.docsB.bcVarLabel":
    "Names the <nav> landmark for screen readers; omitted it falls back to the package catalog key breadcrumb.label via useZjT().",
  "demo.docsB.bcPropItems":
    "Ordered root-to-current trail. Each item is { label: ReactNode; href?: string }; the final entry is always treated as current.",
  "demo.docsB.bcPropLabel":
    'aria-label on the nav landmark. Pass a localized name for multi-breadcrumb pages; otherwise it uses built-in t("breadcrumb.label").',
  "demo.docsB.bcPropLink":
    "Host SPA link component satisfying LinkComponent; omitted it uses BareLink (a plain <a> forwarding href, className and aria-current).",
  "demo.docsB.bcInheritClass":
    "className lands on the outer nav after META and layout classes. Override layout only to keep the shared mono meta typography.",
  "demo.docsB.bcBehLast":
    'Last item renders span aria-current="page" text-ink and unlinked earlier items plain spans; only non-last items with href render through linkComponent.',
  "demo.docsB.bcBehWrap":
    "Root is a flex-wrap nav with gap-1 and mono META text, so long trails wrap onto multiple lines instead of overflowing narrow screens.",
  "demo.docsB.bcBehRtl":
    "ChevronRight separators (size-3 text-ink-3, aria-hidden) render before items with index > 0 and mirror under RTL via rtl:-scale-x-100.",
  "demo.docsB.bcBehLink":
    "Breadcrumb passes only className and href to linkComponent on crumb links; the current page renders as plain text without ariaCurrent.",
  "demo.docsB.bcMatSummary":
    "Text navigation on paper: mono META ink-3 labels, accent link hover, ink current page and hairline chevrons — no card shell, glass or shadow.",
  "demo.docsB.bcMatTrail":
    "Base typography comes from META (font-mono text-xs text-ink-3): the 12px informational floor with quiet mono tracking.",
  "demo.docsB.bcMatLink":
    "Linked crumbs add transition-colors hover:text-accent while the current crumb switches to text-ink for contrast.",
  "demo.docsB.bcMatFrag":
    "Breadcrumb.tsx consumes the exported META fragment from fragments.ts, keeping family mono ink typography consistent.",
  "demo.docsB.bcRelPostNav":
    "Adjacent previous/next article links placed at the foot of a detail page rather than a hierarchy trail.",
  "demo.docsB.bcRelSideNav": "Vertical section navigation rail for switching sibling views inside one area.",
  "demo.docsB.bcRelAnchor": "In-page heading jump rail with scroll-spy for long single-page documents.",
  "demo.docsB.bcRelSiteNav": "Top site bar pairing brand, desktop pill links and the mobile menu sheet.",
  "demo.docsB.bcExBasicTitle": "Hierarchy trail with current page",
  "demo.docsB.bcExBasicWhy":
    'Pass the trail from root to current page; earlier items link and the final crumb becomes the aria-current="page" text.',
  "demo.docsB.bcExSpaTitle": "Host SPA linkComponent with hash-safe routes",
  "demo.docsB.bcExSpaWhy":
    "Supply a linkComponent to route clicks through client-side navigation and tag links with data-spa for delegated handlers.",
  "demo.docsB.pgWhen":
    "Switches pages of results, tables or archives: use compact for data panels, labeled for server-driven GET pagers and arrows for client-side slices.",
  "demo.docsB.pgVarCompact":
    "Default numbered window with chevron arrows and ellipsis gaps — the dense data-panel face.",
  "demo.docsB.pgVarLabeled":
    "Outlined prev/next pills (text from sm up) with size-9 bordered page circles — suited to server-driven pagers.",
  "demo.docsB.pgVarArrows":
    "Chevron circle buttons around a mono tabular n / m readout for client slices; shows ? when pageCount is unknown.",
  "demo.docsB.pgVarServer":
    "Omit pageCount and pass hasNext to show only verified pages from max(1, page - 4) up to page, plus page + 1 while hasNext is true.",
  "demo.docsB.pgPropPage":
    "1-based current page number. Fully controlled: changing pages requires the host to update page from onPageChange.",
  "demo.docsB.pgPropPageCount":
    'Total pages. When omitted, window math switches to hasNext-driven verified neighbours and arrows shows "?" as total.',
  "demo.docsB.pgPropHasNext":
    "Whether a next page exists. Read only when pageCount is undefined (unknown total); also gates whether the component renders at page 1.",
  "demo.docsB.pgPropOnChange":
    "Called with the 1-based target page when activating a non-current, enabled item; does not fire for the current page.",
  "demo.docsB.pgPropHrefFor":
    "Builds an href for each page so items render crawlable/openable <a> links (via BareLink) instead of <button>.",
  "demo.docsB.pgPropSiblings":
    "Numbered pages shown on each side of current. Window width is 2 * siblings + 1; ellipses appear once pageCount exceeds window + 4.",
  "demo.docsB.pgPropVariant":
    'Layout skin: "compact", "labeled" or "arrows". All three share page-window math, PagerItem contracts and aria-current handling.',
  "demo.docsB.pgPropLabels":
    'Partial { prev?: string; next?: string } override for prev/next labels, defaulting to package i18n t("previous_page") and t("next_page").',
  "demo.docsB.pgPropLabel":
    'aria-label for the nav landmark (default t("pagination.nav")); give distinct labels when multiple pagers share a page.',
  "demo.docsB.pgInheritClass":
    "className merges onto the <nav> root after variant layout classes (e.g. override centering or spacing); layout classes stay on 4px grid.",
  "demo.docsB.pgBehNull":
    "Returns null when known pageCount <= 1, or when total is unknown, page is 1 and hasNext is falsy — no extra page to navigate to.",
  "demo.docsB.pgBehUnknown":
    "Unknown-total mode uses start = max(1, page - 4) and end = hasNext ? page + 1 : page. Page 1 is prepended when start <= 2, with an ellipsis also prepended when start > 2.",
  "demo.docsB.pgBehKnown":
    'Known-total mode pins pages 1 and pageCount, clamps [page - siblings, page + siblings] inside [2, pageCount - 1] and inserts aria-hidden "…" gaps between jumps.',
  "demo.docsB.pgBehLinks":
    'With hrefFor, enabled items render BareLink anchors: plain left click calls onPageChange via preventDefault, while modifier or middle/right clicks stay native. Disabled links render span aria-disabled="true".',
  "demo.docsB.pgBehButtons":
    'Without hrefFor, items are Button variant="bare" with type="button", native disabled on prev/next bounds and aria-current="page" on current.',
  "demo.docsB.pgBehLabeled":
    "labeled renders prev/next pills only while hasPrev/more holds (hidden at bounds rather than disabled) and hides pill text below sm.",
  "demo.docsB.pgMatSummary":
    "Round size-8 bare page buttons with press feedback and a solid amber stamp on current page — flat paper chrome with no enclosing card.",
  "demo.docsB.pgMatBtn":
    "PAGER_BTN fragment: size-8 rounded-full grid circle with PRESS motion, tabular-nums digits and disabled pointer-events-none at 40% opacity.",
  "demo.docsB.pgMatOn":
    "Active page disc: bg-accent-strong text-accent-contrast font-medium — solid stamp contrast in every theme tier.",
  "demo.docsB.pgMatOutline":
    "Used by labeled prev/next controls (h-9 bg-surface pills) and hovers toward accent border/text.",
  "demo.docsB.pgMatMeta":
    "Ellipsis markers and mono meta numbers use META so gap text recedes visually behind interactive pages.",
  "demo.docsB.pgMatFrag":
    "All four fragments are exported from src/styles/fragments.ts and composed in Pagination.tsx for consistent page-cell styling.",
  "demo.docsB.pgRelSortHeader": "Column sort control that pairs with server/client pagers on tabular data views.",
  "demo.docsB.pgRelBareLink": "Plain-anchor fallback underlying BareLink-based pager items and LinkComponent adapters.",
  "demo.docsB.pgRelButton": 'Button atom (variant="bare") rendering non-link pager items and their disabled state.',
  "demo.docsB.pgRelTable":
    "Semantic hairline data table whose server result pages pair naturally with a pager below it.",
  "demo.docsB.pgExCompactTitle": "Controlled compact ellipsis window",
  "demo.docsB.pgExCompactWhy":
    "Keep page in host state; with 42 pages and siblings=1 the middle window collapses distant pages into ellipses.",
  "demo.docsB.pgExServerTitle": "Unknown-total server pager with crawlable hrefs",
  "demo.docsB.pgExServerWhy":
    "Omit pageCount and pass hasNext plus hrefFor: links open in new tabs on modifier clicks while plain clicks route through onPageChange.",
  "demo.docsB.pgExArrowsTitle": "Arrows slice pager with localized labels",
  "demo.docsB.pgExArrowsWhy":
    "Best for small client-known slices: shows a tabular n / m readout and round prev/next arrows with custom accessible labels.",
  "demo.docsB.stepsWhen":
    "Shows position in a multi-stage flow (checkout, setup, onboarding): steps before current read complete, current active and later ones pending.",
  "demo.docsB.stepsVarDone":
    "Steps before current render as a solid accent disc with a contrast Check glyph and text-ink-2 title.",
  "demo.docsB.stepsVarCurrent":
    'Index i === current: hollow ink-ringed disc on bg-surface with text-ink number and aria-current="step".',
  "demo.docsB.stepsVarPending":
    "Indices i > current: hairline border-line disc and quiet text-ink-3 title/description for unreached work.",
  "demo.docsB.stepsPropItems":
    "Ordered step descriptors { title: ReactNode; description?: ReactNode }. Steps renders them in array order.",
  "demo.docsB.stepsPropCurrent":
    "0-based index of the active step (0 marks the first item active, 1 marks it done and second item active). Not a 1-based display number.",
  "demo.docsB.stepsInheritClass":
    'className merges onto the outer ol (flex-col vertical by default, full-width row for horizontal, 24px discs for size="sm"). Variants change geometry only, not token colors or disc semantics.',
  "demo.docsB.stepsBehVertical":
    'Steps defaults to vertical orientation for dense flows; use orientation="horizontal" for wide steppers and size="sm" for 24px discs. For AI macro-stages with ping/warn states, prefer PhaseStrip.',
  "demo.docsB.stepsBehConnector":
    "Connectors animate a bg-accent-strong fill over a bg-line track via scale-y or scale-x transform (RTL-aware) rather than width/height. Numerals crossfade with Check inside a fixed disc slot.",
  "demo.docsB.stepsBehPassive":
    "Steps has no onSelect or onClick prop: li rows are non-interactive status readouts. Place host Back/Next buttons beside it to update current.",
  "demo.docsB.stepsBehDesc":
    "Descriptions render only when item.description is truthy, in text-xs leading-relaxed text-ink-3 below the 14px title.",
  "demo.docsB.stepsRelBreadcrumb":
    "Hierarchical location trail for non-linear pages rather than sequential completion stages.",
  "demo.docsB.stepsRelRunHeader":
    "Run header and PhaseStrip macro-stage spine for live AI run progress rather than user-driven flows.",
  "demo.docsB.stepsRelPagination":
    "Page-number navigation when steps represent pages of a list rather than workflow milestones.",
  "demo.docsB.stepsExTitle": "Release checklist at stage three",
  "demo.docsB.stepsExWhy":
    "Two completed steps (indices 0 and 1), current at index 2 and a final pending step — static semantic <ol> output.",
  "demo.docsB.anchorWhen":
    "Compact on-page table-of-contents rail that highlights the heading inside the reading band and jumps to sections via native anchor links.",
  "demo.docsB.anchorVarL1": "level 1 (or omitted): flush base padding inside the flex column rail.",
  "demo.docsB.anchorVarL2": "level 2 subsection: adds ps-5 (20px) inline-start indent to show hierarchy.",
  "demo.docsB.anchorVarL3": "level 3 subsection: adds ps-8 (32px) inline-start indent for nested detail headings.",
  "demo.docsB.anchorPropItems":
    "Ordered heading targets { id, label, level?: 1 | 2 | 3 }. Pass in document order because useScrollSpy walks array order to resolve the active heading.",
  "demo.docsB.anchorPropLabel":
    'Accessible aria-label on the <nav>; falls back to package catalog t("toc.label") when omitted.',
  "demo.docsB.anchorInheritClass":
    'className merges onto the <nav className="flex flex-col gap-0.5"> rail (e.g. width or sticky placement on a page rail).',
  "demo.docsB.anchorBehSpy":
    "Uses useScrollSpy with a 30%–45% viewport reading band, rAF-coalesced scroll/resize updates and a page-bottom fallback that lights the last heading so short trailing sections still highlight.",
  "demo.docsB.anchorBehFallback":
    'Before scroll spy reports an active id, Anchor highlights items[0]. The active row gets bg-surface-2, medium ink text, aria-current="location" and a 2px accent bar.',
  "demo.docsB.anchorBehHash":
    'Anchor renders plain a href="#id" links without a click handler. Under hash routing (#/group/id), following a bare hash link overwrites the route hash and returns the app to home.',
  "demo.docsB.anchorBehHashFix":
    "In hash-routed hosts, wrap Anchor in a div with onClickCapture that preventDefaults internal link clicks and scrolls to getElementById(id). Give target headings scroll-mt-* so they clear a sticky header.",
  "demo.docsB.anchorBehLevels":
    "Level 2 applies ps-5 and level 3 applies ps-8 via logical properties, keeping indentation direction correct in both LTR and RTL.",
  "demo.docsB.anchorRelSideNav":
    "Section-level navigation between sibling views rather than headings inside one document.",
  "demo.docsB.anchorRelToc":
    "TableOfContents layout component for article/reader outlines with richer heading hierarchy chrome.",
  "demo.docsB.anchorRelStoryBar": "Sticky horizontal chapter bar for long landing pages (also shares useScrollSpy).",
  "demo.docsB.anchorRelBreadcrumb": "Hierarchy location trail above the page for moving up the site structure.",
  "demo.docsB.anchorExTitle": "Hash-safe in-page jump rail",
  "demo.docsB.anchorExWhy":
    "The onClickCapture wrapper intercepts native #id clicks before the hash router and scrolls to matching section headings inside the specimen.",
  "demo.docsB.snWhen":
    "Vertical section rail for settings or sidebars: icon, label and optional trailing count per row, with active item on a warm ground.",
  "demo.docsB.snVarBtn":
    'Items without href render Button variant="bare" rows and fire item.onClick on click — best for in-place panel state switching.',
  "demo.docsB.snVarLink":
    "Items with href render through linkComponent (default BareLink) as real anchors — best for route navigation across pages.",
  "demo.docsB.snVarActive":
    "activeId drives only the visual highlight and aria-current; the host owns selection state and updates it from item.onClick.",
  "demo.docsB.snPropItems":
    "Row descriptors { id, label, icon?, trailing?, href?, disabled?, onClick? }. Rows are keyed by item.id.",
  "demo.docsB.snPropLabel":
    "Required accessible label for the nav aria-label landmark; SideNav does not supply a default label.",
  "demo.docsB.snPropActiveId":
    "id of the active item (compared with === against item.id). Omit when no item should appear selected.",
  "demo.docsB.snPropLink":
    'SPA link component used only for items carrying href. Receives ariaCurrent="page" on the active row.',
  "demo.docsB.snInheritClass":
    "className merges onto the outer nav (flex flex-col gap-0.5). Give the parent a bounded width such as w-56 max-w-full so label truncation works.",
  "demo.docsB.snBehAria":
    'aria-current differs by row type: links pass ariaCurrent="page" to BareLink, while buttons set aria-current to "true" when active or undefined otherwise.',
  "demo.docsB.snBehDisabled":
    "On button rows disabled sets native disabled with opacity-40. On href link rows it only sets pointer-events-none opacity-40 and omits onClick, so Enter can still open href. Omit href or guard in linkComponent to disable fully.",
  "demo.docsB.snBehTrailing":
    "Non-null trailing renders in a shrink-0 META tabular-nums span at the end, while label truncates in min-w-0 flex-1 before pushing the count.",
  "demo.docsB.snBehRows":
    "Rows are min-h-9 (36px) rounded-lg px-3 text-control: active gets surface-2 ground, medium weight and accent text; idle hovers to surface-2 and ink.",
  "demo.docsB.snMatSummary":
    "Quiet matte paper rows: surface-2 wash on active and hover, accent text on active and mono META numerals in the trailing slot.",
  "demo.docsB.snMatBare":
    'Button rows compose Button variant="bare" and dress the row layout via className, keeping one focus ring and native disabled behavior.',
  "demo.docsB.snMatMeta":
    "Trailing counts and meta readouts use the META fragment (font-mono text-xs text-ink-3) plus tabular-nums.",
  "demo.docsB.snMatFrag":
    "META is the only style fragment imported by SideNav.tsx; row surfaces are token utilities merged with cn().",
  "demo.docsB.snRelTree":
    "Hierarchical nested tree with expand/collapse for file or category trees instead of a flat section list.",
  "demo.docsB.snRelAnchor": "Scroll-spy driven in-page heading jump list rather than controlled view selection.",
  "demo.docsB.snRelSiteNav": "Top horizontal site navigation bar with mobile sheet for global brand navigation.",
  "demo.docsB.snRelBreadcrumb": "Breadcrumb trail complementing the current section for nested hierarchies.",
  "demo.docsB.snExBtnTitle": "Controlled button rail with trailing counts",
  "demo.docsB.snExBtnWhy":
    "Items without href act as buttons: item.onClick updates activeId so the warm active row and aria-current move with selection.",
  "demo.docsB.snExLinkTitle": "Link rows with SPA linkComponent",
  "demo.docsB.snExLinkWhy":
    'Items with href route through your linkComponent (here intercepting navigation for demo isolation) and carry aria-current="page" when active.',
  "demo.docsB.treeWhen":
    "Nested file or taxonomy hierarchy in one ARIA tree with indentation, branch expansion, leaf selection and roving keyboard focus.",
  "demo.docsB.treeVarBranch":
    "Nodes with non-empty children show a chevron, toggle on click with aria-expanded, and do not fire selection callbacks.",
  "demo.docsB.treeVarLeaf":
    "Nodes with missing or empty children get a fixed icon spacer and fire both tree onSelect(id) and node.onSelect() on click.",
  "demo.docsB.treeVarSelected":
    "Node with id === selectedId gets soft accent face (bg-accent-soft font-medium text-accent) and the single roving tab stop.",
  "demo.docsB.treeVarDisabled":
    "Disabled nodes set native disabled plus aria-disabled, cannot expand or select, and are skipped by arrow and Home/End navigation.",
  "demo.docsB.treePropNodes":
    "Recursive TreeNode[] ({ id, label, icon?, children?, onSelect?, disabled? }). Ids must be unique tree-wide as React and expansion-set keys.",
  "demo.docsB.treePropSelected":
    "Controlled selected node id. Clicking a leaf does NOT change selectedId internally — update it inside onSelect.",
  "demo.docsB.treePropOnSelect":
    "Tree-level callback fired with the node id when a leaf is activated; branch clicks toggle expansion instead.",
  "demo.docsB.treePropDefaultExpanded":
    "Seeds initial uncontrolled expanded ids once via useState(() => new Set(defaultExpanded ?? [])). Omitted means all branches start closed.",
  "demo.docsB.treePropLabel": 'Required accessible label on the root <div role="tree" aria-label={label}>.',
  "demo.docsB.treeInheritClass":
    'className merges onto the root role="tree" flex column (gap-0.5). Wrap in a bounded-width container so labels truncate cleanly.',
  "demo.docsB.treeBehExpand":
    "Expansion is ALWAYS uncontrolled internal state: there is no expanded/onExpandedChange prop, and changing defaultExpanded after mount has no effect. Remount with a React key to reset expansion programmatically.",
  "demo.docsB.treeBehCallbacks":
    "Leaf click calls onSelect?.(id) and node.onSelect?.() in sequence: keep selection state in tree onSelect and per-node side effects (e.g. opening a file) in node.onSelect.",
  "demo.docsB.treeBehDom":
    'ARIA nesting mirrors DOM: role="tree" → role="treeitem" → role="group". Collapsed subtrees are not rendered at all (branch && open), so hidden rows are neither tabbable nor announced.',
  "demo.docsB.treeBehKeys":
    "Roving tabindex sits on the selected (or first) enabled row. ArrowUp/Down move between visible enabled rows; ArrowRight opens and ArrowLeft closes the current branch without moving focus; Home/End jump to ends; Enter/Space click.",
  "demo.docsB.treeBehIndent":
    "Indent uses inline paddingInlineStart: depth * 16 + 8 px (logical, RTL-safe). Leaves get a size-3.5 spacer and collapsed chevrons mirror via rtl:-scale-x-100.",
  "demo.docsB.treeRelSideNav": "Flat one-level section rail when there are no nested parent/child branches.",
  "demo.docsB.treeRelCollapse":
    "Standalone Collapse disclosure primitive for arbitrary panels rather than a hierarchical tree of nodes.",
  "demo.docsB.treeRelAccordion":
    "Accordion disclosure group for stacked FAQ/panel sections with single-open or multi-open sections.",
  "demo.docsB.treeRelDataList": "Flat List surface for non-hierarchical rows that do not expand into child nodes.",
  "demo.docsB.treeExSelTitle": "Controlled selection with leaf open actions",
  "demo.docsB.treeExSelWhy":
    "defaultExpanded seeds the src folder open; leaf clicks update selectedId via tree onSelect and record the opened file via node.onSelect.",
  "demo.docsB.treeExDisTitle": "Disabled nodes and deep nesting",
  "demo.docsB.treeExDisWhy":
    "Locked branches and files carry disabled with aria-disabled and drop out of roving keyboard focus while enabled nodes stay reachable.",
  "demo.docsB.ctxWhen":
    "Attaches a right-click menu to any content surface (file rows, cards, tiles). Use Dropdown instead when the menu opens from a visible click button.",
  "demo.docsB.ctxVarSurface":
    "Target surface node for right-click (wrap it in cursor-context-menu with a hint); right-clicking inside opens the menu at pointer coordinates.",
  "demo.docsB.ctxVarItem":
    "Standard menuitem with optional icon and onSelect; choosing it runs onSelect and closes the menu.",
  "demo.docsB.ctxVarDanger":
    "danger: true tints the row text-danger with hover:bg-danger-soft for destructive actions like delete or remove.",
  "demo.docsB.ctxVarDisabled":
    "disabled items set native disabled and opacity-40 and are skipped by keyboard ArrowUp/ArrowDown navigation.",
  "demo.docsB.ctxPropItems":
    'Menu entries { id, label, icon?, danger?, disabled?, onSelect? }. Items map to Button variant="bare" atoms with role="menuitem" keyed by item.id.',
  "demo.docsB.ctxPropChildren":
    "The target React node receiving right-clicks (onContextMenu preventDefault is handled on the wrapper div).",
  "demo.docsB.ctxPropContainer":
    "Portal host element (null defaults to document.body). Pass an enclosing native dialog or overlay container so the fixed menu stacks correctly inside it.",
  "demo.docsB.ctxInheritClass":
    "className merges onto the outer relative wrapper div around children (trigger zone layout), not onto the portalled menu panel.",
  "demo.docsB.ctxBehCoords":
    "Position computes in a layout effect from clientX/clientY, clamped to viewport margins. Menu is fixed at z-90, width 176px; window scroll or resize closes it to avoid stale coordinates.",
  "demo.docsB.ctxBehFocus":
    "On open, focus lands on the first enabled menuitem. ArrowUp/Down wrap through enabled items and Home/End jump to ends (all preventDefault); trapFocus is false so focus is not trapped.",
  "demo.docsB.ctxBehEscape":
    "Escape runs through the shared overlay stack (useOverlayLayer, escapeEnabled: true), closing only the topmost overlay without firing underlying page handlers.",
  "demo.docsB.ctxBehDismiss":
    "Closes on item pick, outside pointerdown (document capture), window scroll (capture) or window resize. Trigger onContextMenu is preventDefaulted to suppress native menu.",
  "demo.docsB.ctxBehExit":
    "Uses useExitPresence: closing plays animate-glass-out with pointer-events-none and inert before unmounting. Entry plays animate-glass-in from --glass-in-x/y origin offsets.",
  "demo.docsB.ctxMatSummary":
    "ContextMenu is floating chrome above content: strong glass MENU shell with glass-optics refraction, backdrop blur and pop shadow — glass rather than paper card.",
  "demo.docsB.ctxMatMenu":
    "MENU combines GLASS_STRONG, rounded-menu and p-1: floating glass reserved for menus and floating chrome, not reading prose or dialogs.",
  "demo.docsB.ctxMatRow":
    "MENU_ROW gives consistent row spacing on bare Buttons so labels and icons align inside the glass menu.",
  "demo.docsB.ctxMatFrag":
    "MENU and MENU_ROW are both exported from src/styles/fragments.ts and imported directly by ContextMenu.tsx.",
  "demo.docsB.ctxRelDropdown": "Click-triggered menu anchored to a button with the same glass menu language.",
  "demo.docsB.ctxRelPopover": "Richer interactive popover panel for forms or content beyond simple menuitem lists.",
  "demo.docsB.ctxRelButton": 'Button variant="bare" atom that renders each menuitem row.',
  "demo.docsB.ctxExTitle": "Right-click file surface",
  "demo.docsB.ctxExWhy":
    "Right-click the dashed paper surface to open the portalled glass menu at your pointer. The initial closed state adds zero overlay DOM.",
  "demo.docsB.hkWhen":
    "Displays a shortcut combo as passive Kbd keycaps beside labels or menu items. Use HotkeyInput for recording combos and Keycap (./keyboard) for interactive HID keys.",
  "demo.docsB.hkVarSeq":
    'Pass keys in pressing order with modifiers first, using canonical names like ["Ctrl", "K"] or ["Ctrl", "Shift", "P"]; each renders as one Kbd.',
  "demo.docsB.hkVarPlatform":
    'Hotkey maps modifier labels via useIsMac(): Ctrl/Control/Mod becomes ⌘ on Apple (Ctrl elsewhere), Shift becomes ⇧ and Alt becomes ⌥ on Apple. Explicit labels like "Cmd" or "⌘" pass through unchanged.',
  "demo.docsB.hkPropKeys":
    "Ordered canonical key names (use Ctrl/Shift/Alt for modifiers). Each label renders as a Kbd with counted React keys, so repeated labels do not cause duplicate-key warnings.",
  "demo.docsB.hkInheritClass":
    'className merges via cn() onto the outer inline-flex span (default gap-1.5 items-center). Utilities like "gap-1 mt-1" cleanly override gap and add margin.',
  "demo.docsB.hkBehPassive":
    "Purely presentational: renders a span-based Kbd list with no buttons, keydown listeners or command execution. Bind shortcuts in a host listener or ShortcutLayer.",
  "demo.docsB.hkBehKbd":
    "Each key renders as a span Kbd using MONO_CHIP, rounded-field, bg-surface and shadow-keycap: a matte keycap with a bottom lip and no hover/press motion.",
  "demo.docsB.hkBehLayer":
    "ShortcutLayer on the Playground hotkey route is mounted by the global App shell for its help sheet, not rendered by Hotkey itself.",
  "demo.docsB.hkRelKbd": 'Single keycap atom underneath Hotkey — one shell per physical key, with as="kbd" option.',
  "demo.docsB.hkRelHotkeyInput":
    "Interactive shortcut recorder that displays recorded combos with Hotkey inside a button.",
  "demo.docsB.hkRelCommandPalette":
    "Command palette opened by Ctrl/⌘+K and advertising shortcut hints in its header/footer.",
  "demo.docsB.hkExTitle": "Inline shortcut hints in prose",
  "demo.docsB.hkExWhy":
    "Compose Hotkey beside descriptive labels with flex-wrap so long key sequences wrap cleanly on narrow screens.",
  "demo.docsB.hkiWhen":
    "Input control for recording a shortcut combo (modifiers plus one key) in settings panels. Manages a key array; it is neither a text field nor a shortcut runtime.",
  "demo.docsB.hkiVarIdle":
    "When idle, displays current combo via Hotkey (or the label text in muted ink when current.length === 0).",
  "demo.docsB.hkiVarRecording":
    'Recording state shows an animated mono "…" on soft accent ground (border-accent bg-accent-soft) and sets aria-pressed="true".',
  "demo.docsB.hkiVarDisabled":
    "disabled blocks the underlying button so recording cannot start while a keybinding is locked.",
  "demo.docsB.hkiPropLabel":
    "Required accessible aria-label on the recording button AND the visible placeholder text shown when value is empty.",
  "demo.docsB.hkiPropValue":
    'Controlled recorded combo (e.g. ["Ctrl", "K"]). When value !== undefined the component is controlled and commit does not mutate inner state.',
  "demo.docsB.hkiPropDefaultValue":
    "Initial combo used only for uncontrolled mode (when value is undefined): seeds inner state via useState(defaultValue ?? []).",
  "demo.docsB.hkiPropOnChange":
    "Fires with normalized readonly string[] parts when a non-modifier key completes a recording, and stops recording in the same handler.",
  "demo.docsB.hkiPropDisabled":
    "Native button disabled (disables pointer events and lowers opacity). Toggling it mid-recording keeps the window listener mounted until recording stops or the component unmounts.",
  "demo.docsB.hkiInheritClass":
    'className merges onto Button variant="bare" after its shell classes (h-9 min-w-28 rounded-field border bg-surface px-3).',
  "demo.docsB.hkiBehCapture":
    "While recording, window keydown is listened on capture phase with preventDefault and stopPropagation, so bubble-phase global shortcuts such as ⌘K CommandPalette do not fire.",
  "demo.docsB.hkiBehModifiers":
    "Modifier-only keydowns accumulate without committing or stopping recording. Parts order is Ctrl, meta (⌘), Alt, Shift, then the normalized main key label.",
  "demo.docsB.hkiBehPretty":
    'Key labels normalize via PRETTY map: ctrl→Ctrl, meta→⌘, escape→"Esc", enter→Enter, space→Space; single chars uppercase (a→A) and named keys like F5 or Tab pass through.',
  "demo.docsB.hkiBehEscape":
    'Escape is NOT a cancel key here: it is a non-modifier key so pressing Escape commits ["Esc"] (or ["Ctrl", "Esc"] with Ctrl) and stops recording. To cancel recording without changing value, click the button a second time.',
  "demo.docsB.hkiBehStop":
    "Click toggles recording via setRecording(v => !v). Despite the doc comment mentioning blur, no onBlur is wired: recording stops on second click, key commit or unmount.",
  "demo.docsB.hkiBehControlled":
    "Display is current = value ?? inner and setInner runs only when value is undefined. Controlled value={[]} keeps showing the empty label until onValueChange updates it.",
  "demo.docsB.hkiMatSummary":
    "HotkeyInput is a bare Button styled as a compact chip: solid bg-surface (not field-optics), rounded-field border, mono Kbd caps and accent-soft wash while recording.",
  "demo.docsB.hkiMatIdle":
    "Idle shell: h-9 min-w-28 rounded-field border border-line bg-surface px-3 with hover:border-ink-3/50 and focus-visible:border-accent + ring-2 ring-accent/25.",
  "demo.docsB.hkiMatRec":
    'Recording adds border-accent bg-accent-soft and an animate-pulse mono "…" glyph, showing capture state without layout shift.',
  "demo.docsB.hkiMatFrag":
    "HotkeyInput uses a bare Button rounded-field chip rather than INPUT: Input and SearchBox field use INPUT field-optics, while HotkeyInput is a keycap-like chip.",
  "demo.docsB.hkiRelHotkey": "Passive Kbd keycap row used by HotkeyInput to render the committed combination.",
  "demo.docsB.hkiRelInput":
    "Text Input on the shared INPUT field-optics shell for free-text values rather than key recordings.",
  "demo.docsB.hkiRelKbd":
    "Lower-level keycap primitive if you need custom keycap arrangement without recording behavior.",
  "demo.docsB.hkiRelSearchBox":
    "TipTap-backed field/search input for query strings — including multi-line or plain-text field surfaces.",
  "demo.docsB.hkiExControlledTitle": "Controlled shortcut binding",
  "demo.docsB.hkiExControlledWhy":
    "Pass value and onValueChange so host state owns the recorded keys; clicking the field and pressing e.g. Ctrl+Shift+J commits the normalized array.",
  "demo.docsB.hkiExStatesTitle": "Empty placeholder and disabled states",
  "demo.docsB.hkiExStatesWhy":
    "With defaultValue omitted and value=[], uncontrolled display shows the label text; disabled prevents entering recording mode.",
  "demo.docsB.bcCodeWhen":
    "Renders linear symbologies (Code 128, Code 39, EAN-13, EAN-8, UPC-A) as pure vector SVG from a payload string. Hosts own payload generation and pre-mount validation.",
  "demo.docsB.bcCodeVarRetail":
    "EAN-13, EAN-8 and UPC-A carry guard bars extending 5 modules below data bars, colored by guardColor (amber by default, echoing QRCode eyes).",
  "demo.docsB.bcCodeVarGeneral":
    "Code 128 and Code 39 draw no guard bars so guardColor is unused; all bars use color. Code 128 auto-switches A/B/C subsets to pack digit runs compactly.",
  "demo.docsB.bcCodeVarMargin":
    "ISO quiet zone defaults per format (10/10/11/7/9 modules on each side); margin overrides all four sides in narrow modules.",
  "demo.docsB.bcCodeVarBench":
    "Workbench model differs from BarcodeProps: BARCODE_DEFAULTS sets showText=true (component default false), toBarcodeProps fixes lightbox=true, and extraMargin maps to margin = ISO quietZone + extraMargin.",
  "demo.docsB.bcCodePropValue":
    "Payload string: non-empty ASCII (<= 127) for Code 128, Code 39 alphabet (case-insensitive, uppercased) for Code 39, digits only for EAN/UPC. Invalid values throw during render, so validate user text first.",
  "demo.docsB.bcCodePropFormat":
    'Symbology: "code128", "code39", "ean13", "ean8" or "upca". Switching format re-encodes value under the new rules and throws if value is incompatible.',
  "demo.docsB.bcCodePropModuleWidth":
    "Width of one narrow module in viewBox units. SVG width = (modules + 2 × quietZone) × moduleWidth; with showText font size scales as max(10, round(moduleWidth × 6)).",
  "demo.docsB.bcCodePropHeight":
    "Data bar height in px. Retail guard bars extend height + 5 × moduleWidth; SVG viewBox height adds quiet zones and optional text band automatically.",
  "demo.docsB.bcCodePropMargin":
    "Quiet zone width in narrow modules per side (overrides symbol.quietZone): default 10 for Code 128/39, 11 for EAN-13, 7 for EAN-8, 9 for UPC-A. Keep non-zero for scannable codes.",
  "demo.docsB.bcCodePropColor":
    'Bar fill (also default text fill), defaulting to var(--ink) across light/dark/black tiers. Set guardColor to "color" for single-ink output.',
  "demo.docsB.bcCodePropGuardColor":
    "Fill for EAN/UPC start, center and end guard bars (default amber var(--accent)). Ignored by Code 128 and Code 39, which draw no guard bars.",
  "demo.docsB.bcCodePropBg":
    "Background rect fill behind bars and quiet zones (default paper var(--paper)). Keep high contrast with bar color for reliable scanning.",
  "demo.docsB.bcCodePropBarStyle":
    '"square" (default) draws crispEdges rectangles; "rounded" sets rx = min(moduleWidth / 2, moduleWidth / (2φ)) per bar run and removes crispEdges.',
  "demo.docsB.bcCodePropShowText":
    "Draws symbol.text centered below bars in var(--font-mono). EAN/UPC text includes the full normalized digits with check digit; Code 128 display strips non-printable characters.",
  "demo.docsB.bcCodePropTextColor":
    "Fill color for the human-readable <text> element; falls back to color (textColor ?? color) when undefined. Only visible when showText is true.",
  "demo.docsB.bcCodePropLightbox":
    'Wraps the svg in a clickable span (role="group", data-zjs-figure, aria-label={value}) for an enclosing LightboxRoot gallery. It does not mount LightboxRoot itself; the host must provide it.',
  "demo.docsB.bcCodeInheritClass":
    "With lightbox=false, className merges onto the svg after shrink-0. With lightbox=true it merges onto the outer wrapper span while the svg keeps block h-auto w-full.",
  "demo.docsB.bcCodeInheritEncode":
    "Pure encodeBarcode(format, value) is exported from the main entry for pattern/guards/text/quietZone data without React, using the same validation and throwing rules.",
  "demo.docsB.bcCodeBehThrow":
    "Invalid input throws during render (encodeBarcode): Code 128 rejects empty/non-ASCII; Code 39 rejects chars outside 0-9 A-Z - . space $ / + % after uppercasing; EAN/UPC reject bad digits, lengths or check digits.",
  "demo.docsB.bcCodeBehRetail":
    "Length convenience: EAN-13 accepts 12/13 digits, EAN-8 accepts 7/8, UPC-A accepts 11/12. Length-1 input synthesizes the Modulo-10 check digit; full length verifies it and throws on mismatch.",
  "demo.docsB.bcCodeBehWorkbench":
    'Workbench guards Stage with validate plus inspectBarcode (non-throwing probe): invalid input shows an inline role="status" message and disables copy and PNG/SVG download. StageBoundary catches render throws with local Reset.',
  "demo.docsB.bcCodeBehA11y":
    'The svg always has role="img" and localized aria-label from catalog barcode.label (not value). With lightbox, the outer span adds role="group", aria-label={value} and zoom-in cursor.',
  "demo.docsB.bcCodeBehSvg":
    "Pure vector SVG: adjacent bars merge into single rect runs computed from module indices and quietZone — no canvas or raster, so LightboxRoot clones stay sharp at any zoom.",
  "demo.docsB.bcCodeMatGround":
    "Symbol fills use color tokens, not CSS optical layers: ground rect fills bg var(--paper), bars fill var(--ink) and EAN/UPC guards fill var(--accent). No paper-optics layers sit inside the SVG.",
  "demo.docsB.bcCodeMatQuiet":
    "Quiet zones are part of SVG geometry (ground rect spans full svgWidth × svgHeight), so scaling moduleWidth inside a bordered card never eats into scannable quiet space.",
  "demo.docsB.bcCodeRelQr":
    "Two-dimensional QR symbol with matching amber-eye default palette, rounded optics and LightboxRoot gallery support.",
  "demo.docsB.bcCodeRelShareSheet":
    "Sheet combining shareable links and QR codes for mobile handoff rather than linear SKUs.",
  "demo.docsB.bcCodeRelColorPicker":
    "Token-safe color swatches and custom color picker when customizing bar, guard or background ink.",
  "demo.docsB.bcCodeRelPosterShare": "Poster share sheet scene pairing typography, paper optics and QR codes.",
  "demo.docsB.bcCodeExFormatsTitle": "Three symbologies side by side",
  "demo.docsB.bcCodeExFormatsWhy":
    "Side-by-side Code 128 (all ink bars, quiet zone 10), EAN-13 (amber extended guards, quiet zone 11) and Code 39 (uppercase alphabet, quiet zone 10) with showText.",
  "demo.docsB.bcCodeExRoundedTitle": "φ rounded terminals and custom text ink",
  "demo.docsB.bcCodeExRoundedWhy":
    'barStyle="rounded" uses golden-ratio radius moduleWidth / (2φ) without crispEdges, paired with custom moduleWidth and distinct textColor.',
  "demo.docsB.bcCodeExCheckDigitTitle": "Retail check-digit synthesis from 12 digits",
  "demo.docsB.bcCodeExCheckDigitWhy":
    'Passing 12 digits to EAN-13 appends the computed 13th check digit to bars and text; setting guardColor="color" gives a single-ink retail face.',
  "demo.docsB.tbWhen":
    "Semantic hairline data table on an opaque paper shell, for genuinely tabular row-and-column data needing shared rhythm without a heavy grid engine.",
  "demo.docsB.tbVarPlain":
    "Default table (no onRowClick): pure static readout rows on bg-surface, no hover wash and no pointer cursor.",
  "demo.docsB.tbVarInteractive":
    "With onRowClick, rows get hover:bg-surface-2, cursor-pointer and row click dispatch; add inner links or buttons for keyboard access.",
  "demo.docsB.tbVarSticky":
    "stickyHeader pins th at top-0 z-10 on opaque bg-surface. Set a bounded max-height via Table className so vertical scrolling happens inside the shell.",
  "demo.docsB.tbVarRender":
    "TableColumn.render customizes cell nodes (badges, links, figures); omit it for plain string or number fields.",
  "demo.docsB.tbPropColumns":
    "Ordered column descriptors { key, label?, title?, render?, className? }. key identifies the column and default field lookup key on each row.",
  "demo.docsB.tbPropRows":
    "Row records of generic R (inferred from rows/columns). An empty array renders a table with zero body rows and no built-in empty state.",
  "demo.docsB.tbPropRowKey":
    "Stable unique key extractor (row) => string, forwarded to TableBase so React row keys come from data rather than array index.",
  "demo.docsB.tbPropCaption":
    "Accessible table caption rendered in an sr-only caption element for screen readers, not drawn as a visible heading above the table.",
  "demo.docsB.tbPropOnRowClick":
    "Row callback (row) => void bound to tr onClick, enabling interactive hover styling; it adds no row tabindex or keyboard handler.",
  "demo.docsB.tbPropSticky":
    "Forwards to TableBase (which defaults stickyHeader = false) to add sticky top-0 z-10 bg-surface to header cells.",
  "demo.docsB.tbInheritClass":
    "className merges onto the outer TABLE_SHELL scroll div (overflow-x-auto border shell) rather than table — useful for max-h-* scroll bounds or margins.",
  "demo.docsB.tbBehHeader":
    'Header resolves label ?? title. Default cell content resolves render(row) or String(row[column.key] ?? "") — null fields become empty string and objects without render stringify to "[object Object]".',
  "demo.docsB.tbBehColumnClass":
    'TableColumn.className merges into both th and td base classes, so "text-end tabular-nums" right-aligns header and body cells with tabular figures.',
  "demo.docsB.tbBehAria":
    'Renders a text-sm table inside TableBase with th scope="col" headers, hairline body dividers and an sr-only caption. TableColumn has no thProps, so pass aria-sort via SortHeader or a custom table.',
  "demo.docsB.tbBehInteractive":
    "interactive={Boolean(onRowClick)} adds hover and cursor styling only on interactive tables. Activation uses tr onClick (pointer), so put a focusable a or button inside a cell when keyboard users need to trigger it.",
  "demo.docsB.tbBehShell":
    "TABLE_SHELL scrolls wide columns horizontally inside overflow-x-auto. Because overflow-y becomes auto, stickyHeader sticks to the shell's scrollport — set a max-height via className (e.g. max-h-64) to bound it.",
  "demo.docsB.tbBehState":
    "Table owns no sort, filter, pagination or selection state. Keep state in the host (useSortState + SortHeader, Pagination) and pass already-sorted/sliced rows.",
  "demo.docsB.tbMatSummary":
    "Table is a matte paper data surface in a hairline shell: opaque bg-surface, calm TABLE_TH header band and text-ink cells, without glass or heavy drop shadows.",
  "demo.docsB.tbMatShell":
    "TABLE_SHELL (overflow-x-auto rounded-card border border-line bg-surface): hairline rounded frame that clips corners and holds horizontal scrolling.",
  "demo.docsB.tbMatHead":
    "Header row: border-b border-line bg-surface-2/50 (soft tinted band separating column labels from data).",
  "demo.docsB.tbMatTh":
    "Header cell rhythm: px-4 py-2.5 text-xs font-medium text-ink-3 — 12px medium muted ink labels with 16px horizontal gutter.",
  "demo.docsB.tbMatTd":
    'Body cell base px-4 py-2 align-middle text-ink-2 — Table then merges cn("text-start text-ink", className), so default body text resolves to text-ink.',
  "demo.docsB.tbMatFrag":
    "All four fragments are shared with TableBase / ProTable / ComparisonTable so every family table keeps identical cell rhythm.",
  "demo.docsB.tbRelSortHeader": "Sort button header cell content with useSortState 3-state cycle for sortable columns.",
  "demo.docsB.tbRelProTable": "Higher-level data table family surface when richer toolbar/column features are needed.",
  "demo.docsB.tbRelComparison": "Side-by-side feature/plan comparison table built on the same TableBase renderer.",
  "demo.docsB.tbRelDescriptions":
    "Key-value description list for single-record attribute sheets rather than many-row datasets.",
  "demo.docsB.tbExAlignTitle": "Custom render cells and numeric alignment",
  "demo.docsB.tbExAlignWhy":
    'Numeric load column passes className="text-end tabular-nums" to right-align th and td, render formats custom cells, and a title-only column shows label ?? title.',
  "demo.docsB.tbExStickyTitle": "Sticky header inside a bounded scrollport",
  "demo.docsB.tbExStickyWhy":
    'stickyHeader with className="max-h-40" bounds TABLE_SHELL so the opaque header sticks while 8 body rows scroll inside.',
  "demo.docsB.tbExSortTitle": "Client-sorted rows with host state",
  "demo.docsB.tbExSortWhy":
    "The host owns sort state (useSortState) and sorts rows before passing them to Table, which never sorts internally.",
  "demo.docsB.shWhen":
    "Clickable column label and direction arrow inside a th; handles presentation and click dispatch while sort state lives in useSortState or host state.",
  "demo.docsB.shVarActiveAsc":
    'sort.key === columnKey and sort.asc: accent label text-accent with ArrowUp glyph and aria-sort="ascending" on your <th>.',
  "demo.docsB.shVarActiveDesc":
    'sort.key === columnKey and !sort.asc: accent label with ArrowDown glyph (caller sets aria-sort="descending" on <th>).',
  "demo.docsB.shVarIdle":
    "Inactive columns (sort.key !== columnKey, including null) render in text-ink-3 with hover:text-ink and no arrow icon.",
  "demo.docsB.shPropLabel":
    "Visible header label content (string or ReactNode) rendered inside the button before the arrow slot.",
  "demo.docsB.shPropColumnKey":
    "Column identifier K (string literal union recommended) passed back to onCycle on click and compared against sort.key.",
  "demo.docsB.shPropSort":
    "Current SortState<K> ({ key, asc }). Pass the same sort object to every SortHeader so only one column shows accent and arrow.",
  "demo.docsB.shPropOnCycle":
    "Callback (key: K) => void invoked on button click with this header's columnKey. Pair with useSortState's cycleSort.",
  "demo.docsB.shBehTriCycle":
    "useSortState cycles three ways: new column → { key, asc: true }, same column again → asc: false, third click → { key: null, asc: true } restoring natural unsorted order.",
  "demo.docsB.shBehAria":
    'SortHeader\'s inner button omits aria-sort (valid only on columnheader). Set aria-sort={"ascending" | "descending" | "none"} on the wrapping th yourself.',
  "demo.docsB.shBehTableLabel":
    "TableColumn.label accepts ReactNode (fits SortHeader), but Table sets neither thProps nor aria-sort on th. For aria-sort semantics, use a plain table with th aria-sort, TableBase or ProTable.",
  "demo.docsB.shBehOnlyProps":
    "SortHeader accepts only the four documented props (no className, size or icon). Set layout and padding on the wrapping th, or pass custom label content.",
  "demo.docsB.shBehButtonSkin":
    'Built on bare Button with type="button" so it never submits a parent form, styled with inline-flex, gap-1 and text-control medium weight.',
  "demo.docsB.shRelTable":
    "Semantic Table shell — use custom <table> or SortHeader cells when you need aria-sort on headers.",
  "demo.docsB.shRelProTable":
    "Full-featured table component with built-in sorting/column pipelines when you outgrow manual headers.",
  "demo.docsB.shRelPagination":
    "Page navigation companion for sorted datasets whose page window is controlled by the host.",
  "demo.docsB.shRelButton": "Bare button atom underlying SortHeader's header button.",
  "demo.docsB.shExCycleTitle": "Full aria-sort table cycle",
  "demo.docsB.shExCycleWhy":
    "Native table with aria-sort on each sortable th and rows sorted only when sort.key is non-null; three header clicks return to natural order.",
  "demo.docsB.shExTwoColTitle": "Independent column switching",
  "demo.docsB.shExTwoColWhy":
    "Starting on the name column ascending; clicking category switches key immediately to ascending category before descending.",
  "demo.docsB.mtWhen":
    "Meter is a proportion bar on a surface-2 track; RingProgress is its circular SVG ring companion for compact context or todo readouts. Both are passive proportional indicators.",
  "demo.docsB.mtVarProgressbar":
    'role="progressbar" (Meter default) for task or stream completion; pass ariaLabel to name the progressbar track.',
  "demo.docsB.mtVarMeter":
    'role="meter": a static scalar measurement within a known range (usage quota, load, capacity) rather than an advancing task.',
  "demo.docsB.mtVarMinFill":
    "Minimum fill percentage floor (default 0 paints a true 0% with no sliver). Set e.g. minFill={3} only when a chart style needs a minimum visible dot.",
  "demo.docsB.mtVarRing":
    "RingProgress draws an SVG arc with pathLength=100 (dashoffset is a direct percentage), rotated -90 degrees to start at 12 o'clock.",
  "demo.docsB.mtPropValue":
    "Current numeric value, clamped to [0, max] before computing aria-valuenow and fill ratio so values never paint outside 0–100%.",
  "demo.docsB.mtPropMax":
    "Upper bound denominator. When max <= 0 Meter returns null and renders NO track at all (guard denominators before mounting).",
  "demo.docsB.mtPropTrack":
    'Track span Tailwind classes (default "h-1.5 w-24", 96px fixed width) — include height and width/flex classes, using "h-1.5 w-full" or "h-1.5 flex-1" for fluid rows.',
  "demo.docsB.mtPropFill":
    'Tailwind background class for the inner fill span (default "bg-accent-strong"). Pass token classes like bg-accent, bg-ok or bg-danger rather than hex strings, since the value merges as classes.',
  "demo.docsB.mtPropAria":
    "Accessible name for the track role, set as aria-label only when non-empty. Omit when a visible adjacent label already names it.",
  "demo.docsB.mtPropMinFill":
    "Minimum visual fill percentage (0–100): ratio = min(1, max(minFill / 100, clamped / max)). Only paint lifts to the floor; aria-valuenow stays truthful.",
  "demo.docsB.mtPropRole":
    '"progressbar" (default) or "meter" set on the track span role, which always carries aria-valuemin={0}, aria-valuemax={max} and clamped aria-valuenow.',
  "demo.docsB.mtInheritTrack":
    "Meter takes no className prop; pass track geometry and background via trackClassName and fill classes via fillClassName.",
  "demo.docsB.mtBehScaleX":
    "Meter fill scales a full-size span via transform scaleX(ratio) on a dur-base ease-spring track (liquid swell and recoil, compositor-only with no reflow) and layers the non-color liquid-progress-fill meniscus crest over its own background-color.",
  "demo.docsB.mtBehAriaClamp":
    "Meter sets aria-valuenow to the raw clamped number (unrounded) plus aria-valuemin={0} and aria-valuemax={max} on the role span, inside a rounded overflow-hidden bg-surface-2 track.",
  "demo.docsB.mtBehRingProps":
    "RingProgress props: value (required), max=100 (falls back to 1 when <= 0), size=16 (px attributes, overridable via className), strokeWidth=2.5 (viewBox units), trackClassName, fillClassName, ariaLabel and className.",
  "demo.docsB.mtBehRingCap":
    'RingProgress uses strokeLinecap="round" only when pct > 0 and "butt" at 0 so an empty ring draws no cap dot. Fill uses stroke-* classes and animates stroke-dashoffset.',
  "demo.docsB.mtBehRingA11y":
    'Without ariaLabel, RingProgress renders only a decorative aria-hidden svg. With ariaLabel it wraps the svg in a span with role="progressbar", aria-valuemin={0}, aria-valuemax={max} and rounded aria-valuenow.',
  "demo.docsB.mtRelProgressBar": "Top-of-viewport fixed 2px route/loading strip rather than an inline card gauge.",
  "demo.docsB.mtRelGauge": "Full chart-tier GaugeChart for instrument dashboards with dial scales and ticks.",
  "demo.docsB.mtRelStatistic":
    "Headline numeric readout with label/unit/delta slots often paired beside a Meter or RingProgress.",
  "demo.docsB.mtRelSparkline":
    "Compact trend history sparkline when direction over time matters more than current ratio.",
  "demo.docsB.mtExRolesTitle": "Static meter vs progressbar tracks",
  "demo.docsB.mtExRolesWhy":
    'Same Meter geometry on role="meter" (quota) and role="progressbar" (sync job), each with its own ariaLabel and default minFill=0.',
  "demo.docsB.mtExRingTitle": "RingProgress stroke palette and sizes",
  "demo.docsB.mtExRingWhy":
    "strokeClass uses stroke-* classes (stroke-accent-strong/ok/warning/danger) on pathLength=100 arcs; pass ariaLabel on standalone rings for progressbar semantics.",
  "demo.docsB.setWhen":
    "SettingsCard, SettingRow and SectionLabel form shared preference-panel furniture: icon-tile rows with right-hand or stacked controls in one divided paper card.",
  "demo.docsB.setVarInline":
    "Default SettingRow: horizontal on sm+ (icon and text start, shrink-0 control end) and stacked in a gap-3 column below sm.",
  "demo.docsB.setVarStacked":
    "stacked keeps the title row horizontal and places children below in mt-4 sm:ps-14 (56px indent at sm+, aligning past the 40px icon and 16px gap).",
  "demo.docsB.setVarCardLabel":
    "SettingsCard supplies divide-y separators; SectionLabel is a bg-surface-2 band row placed directly inside SettingsCard alongside SettingRow.",
  "demo.docsB.setPropIcon":
    "Leading glyph node inside the 40px rounded accent-soft IconTile; pass a size-4 lucide icon with aria-hidden.",
  "demo.docsB.setPropTitle": "Primary setting name (ReactNode) rendered in text-sm font-medium text-ink.",
  "demo.docsB.setPropDesc":
    "Secondary explanatory line under title in text-xs leading-relaxed text-ink-3; rendered only when truthy.",
  "demo.docsB.setPropChildren":
    "Control slot (Switch, Select, Segmented or readout) placed right in inline rows or below the title in stacked mode; omit for read-only info rows.",
  "demo.docsB.setPropStacked":
    "Truthy forces the control below the label block; omitted/false uses responsive column-below-sm / row-at-sm+ layout.",
  "demo.docsB.setTypes":
    "Companion types: SettingsCardProps = { children: ReactNode; className?: string } for the outer card, and SectionLabelProps = { label: string; actions?: ReactNode } for section rows.",
  "demo.docsB.setInheritClass":
    "SettingRow takes no className — set width and spacing on a wrapper or use SettingsCard className, which merges after CARD_FLAT and divide-y.",
  "demo.docsB.setBehShell":
    "SettingsCard uses CARD_FLAT (rounded border, bg-surface, no shadow) with divide-y and overflow-hidden. Dividers come from the parent card rather than per-row borders, with no entrance animation.",
  "demo.docsB.setBehRowPad":
    "Inline SettingRow uses px-5 py-5 (sm:px-6), hover:bg-surface-2/40 and sm:gap-8; stacked uses the same padding with an mt-4 child offset.",
  "demo.docsB.setBehLabel":
    "SectionLabel renders a p label (text-xs medium text-ink-3) on a bg-surface-2 band rather than an h3 heading, and emits no divider of its own.",
  "demo.docsB.setMatSummary":
    "Flat matte paper surfaces: CARD_FLAT with divide-line hairlines and ICON_TILE_SOFT accent-soft icon discs, suited to drawers and settings sheets.",
  "demo.docsB.setMatCard":
    "CARD_FLAT = rounded-card border border-line bg-surface — the shadowless flat card tier for dense lists and settings groups.",
  "demo.docsB.setMatTile":
    "ICON_TILE_SOFT is a centered shrink-0 circle with bg-accent-soft and text-accent; IconTile overrides it to rounded-xl and size-10.",
  "demo.docsB.setMatFrag":
    "Both fragments come from src/styles/fragments.ts and compose inside SettingParts.tsx; reuse them for settings row styling.",
  "demo.docsB.setRelSwitch": "Standard right-hand boolean control for SettingRow children.",
  "demo.docsB.setRelSegmented":
    "Compact mode selector for stacked SettingRow children (e.g. quality/theme tier choice).",
  "demo.docsB.setRelSelect": "Dropdown choice control for inline or stacked setting rows.",
  "demo.docsB.setRelSlider": "Numeric range control for volume/brightness-style settings rows.",
  "demo.docsB.setExMixedTitle": "Inline rows, SectionLabel and stacked row",
  "demo.docsB.setExMixedWhy":
    "One SettingsCard with a SectionLabel band and three SettingRow children: two inline rows and one stacked row.",
  "demo.docsB.setExSwitchTitle": "Live Switch control inside SettingRow",
  "demo.docsB.setExSwitchWhy":
    "Wire SettingRow children to a controlled Switch for immediate binary preferences inside one divided SettingsCard.",
  "demo.docsB.pbarWhen":
    "Top-of-viewport 2px accent strip for route transitions or indeterminate loading — viewport chrome rather than an inline card bar (use Meter for inline gauges).",
  "demo.docsB.pbarVarIndet":
    'Without value (indeterminate): role="presentation" aria-hidden sliding third-width chunk animated by the progress keyframes.',
  "demo.docsB.pbarVarDet":
    'value provided (0–100): determinate role="progressbar" with clamped width percentage and smooth width transition.',
  "demo.docsB.pbarPropValue":
    "Optional 0–100 value: presence (value !== undefined, including 0) switches from indeterminate to determinate mode.",
  "demo.docsB.pbarInheritClass":
    "className merges onto the outer fixed track div (h-0.5 bg-surface-2) and can override h-*; the inner fill span has no separate class prop.",
  "demo.docsB.pbarBehFixed":
    "Both modes render fixed inset-x-0 top-0 z-70 h-0.5: ProgressBar sits in the browser viewport top and occupies no layout space in its container, above NavBar (z-50) and Drawer (z-60).",
  "demo.docsB.pbarBehAria":
    'Indeterminate mode uses role="presentation" and aria-hidden="true" (pair with host text or region aria-busy). Determinate mode exposes role="progressbar" with 0/100 bounds and rounded aria-valuenow.',
  "demo.docsB.pbarBehMotion":
    "When useMotionAllowed() is false, indeterminate mode renders a static full-width accent strip and determinate mode drops its width transition, keeping loading visible without motion.",
  "demo.docsB.pbarMatTokens":
    "Track and fill use bg-surface-2 and bg-accent-strong token colors; the determinate fill adds a rounded meniscus nose and non-color liquid-progress-fill optical sheen, never glass blur.",
  "demo.docsB.pbarRelMeter": "Inline proportion bar/meter for cards and rows instead of viewport-fixed chrome.",
  "demo.docsB.pbarRelSkeleton":
    "Skeleton placeholders for first-load content shape rather than a global top progress strip.",
  "demo.docsB.pbarRelPingDot": "Inline liveness ping dot for compact run/stream indicators.",
  "demo.docsB.skWhen":
    "Loading placeholder bar using .zjs-skeleton from tokens/skeleton.css to reserve layout geometry for async text, cards or lists before they arrive.",
  "demo.docsB.skVarClass":
    'Sets bar geometry via cn() over default block h-4 w-full — pass h-*, w-* or rounded-* overrides such as "h-5 w-2/3" or "size-10 rounded-full".',
  "demo.docsB.skVarChildren":
    'Optional children pass inside the span (rarely needed for bars); everything renders inside the aria-hidden="true" decorative node.',
  "demo.docsB.skInheritClass":
    "SkeletonProps only has className and children — no width, height, radius, variant or animated props. Geometry comes from Tailwind classes.",
  "demo.docsB.skBehAria":
    'Skeleton renders a span with aria-hidden="true" and zjs-skeleton base classes. Keep it hidden from screen readers and mark busy state with aria-busy="true" plus a text live region on the host region.',
  "demo.docsB.skBehCss":
    "Skin comes from .zjs-skeleton and its ::after zjs-skeleton-sweep shimmer in tokens/skeleton.css, not from fragments.ts. Without importing the tokens stylesheet, skeletons render without the sweep.",
  "demo.docsB.skBehMotion":
    "Sweep opacity follows --skeleton-sweep-alpha: reduced-motion or MotionProvider off stops the sweep while keeping the static matte skeleton surface so loading geometry stays.",
  "demo.docsB.skBehBench":
    "Playground starts at loading=true and resolves after 1800ms, unmounting all skeletons on the page; Replay restarts it. Hosts should swap skeletons on data arrival with matching geometry to avoid CLS.",
  "demo.docsB.skRelSpinner":
    "Pair indeterminate ring Spinner (inline small waits) with Skeleton blocks (content placeholders) from the atoms spinner/skeleton page.",
  "demo.docsB.skRelProgressBar": "Top-of-viewport thin amber route transport strip for page-level navigation waits.",
  "demo.docsB.skRelStatistic":
    "Final numeric readout whose geometry skeleton placeholders should mirror while loading.",
  "demo.docsB.ufWhen":
    "Shared settled run footer row: soft model pill on the left, mono icon metric clusters in a hidden-scrollbar scroller, optional halt note and pinned outcome stamp on the right.",
  "demo.docsB.ufVarModel":
    'model={{ name, title?, icon? }} renders a max-w-56 neutral soft Badge with BrainCircuit fallback icon and truncated dir="auto" name.',
  "demo.docsB.ufVarSegments":
    "segments render inline as icon plus pre-formatted value, each wrapped in a Tooltip titled seg.title ?? seg.label so numbers stay readable and details sit in tooltips.",
  "demo.docsB.ufVarHalt":
    "halt={{ label, detail?, icon? }} renders a warning guard note with a fallback Flag icon; full detail text sits in a Tooltip to keep the meta row compact.",
  "demo.docsB.ufVarOutcome":
    "outcome={{ tone, text, icon? }} renders a shrink-0 trailing stamp (ok/warn/danger/neutral) so finish states such as truncation or refusal stay visible.",
  "demo.docsB.ufPropModel":
    "Model info { name, title?, icon? } | null; the pill renders only when model?.name is non-empty and stays hidden when model is null or omitted.",
  "demo.docsB.ufPropSegments":
    "UsageSegment[] ({ key?, icon?, title?, label?, value? }) rendered in array order inside one horizontal scroller. value is pre-formatted (use formatTokens for tokens).",
  "demo.docsB.ufPropHalt":
    "{ label: string; detail?: string; icon?: ReactNode } | null — Tooltip mounts only when halt.detail is truthy and differs from halt.label.",
  "demo.docsB.ufPropOutcome":
    'UsageOutcome { tone: "ok" | "warn" | "danger" | "neutral"; text: string; icon?: ReactNode } | null, pinned at the far end outside the metrics scroller.',
  "demo.docsB.ufInheritClass":
    "className merges onto the outer zjs-print-hide row div. Keep full-width and min-w-0 in flex parents so the internal scroller can shrink.",
  "demo.docsB.ufBehScoller":
    "Layout is one nowrap row: left metric cluster scrolls horizontally with hidden scrollbar (SCROLLBAR_NONE) and touch swipe intact, while outcome sits outside shrink-0 so it never scrolls away.",
  "demo.docsB.ufBehTones":
    "outcome.tone maps to text color only (ok → text-ok, warn → text-warning, danger → text-danger, neutral → text-ink-3). The text label always renders beside any icon so color is not the sole signal.",
  "demo.docsB.ufBehFormat":
    'formatTokens formats millions with M and thousands with k rounded to at most one decimal (Math.round(v*10)/10), else raw string — e.g. 1,000,000 becomes "1M" and 128,400 becomes "128.4k".',
  "demo.docsB.ufBehAdapter":
    "buildTokenUsageView(input, t) maps usage into model, segments and outcome: i18n labels, cache % from cacheHitPercent or cachedTokens/inputTokens, and status-to-tone mapping, with formatTokens and labels overrides.",
  "demo.docsB.ufMatSummary":
    "Quiet metadata row: soft neutral Badge for model, tabular mono figures for tokens, glass Tooltip bubbles on hover, and warning/danger ink reserved for halt and outcome tones.",
  "demo.docsB.ufMatScroll":
    "SCROLLBAR_NONE hides both scrollbar-width and webkit scrollbars on the left metric cluster, keeping it horizontally scrollable without visible scrollbar chrome.",
  "demo.docsB.ufMatBadge":
    'Model pill uses Badge with tone="neutral" and variant="soft" (bg-surface-2 text-ink-2) for quiet metadata styling.',
  "demo.docsB.ufMatFrag":
    "SCROLLBAR_NONE is imported from fragments.ts by UsageFooter.tsx; Badge and Tooltip are composed from their canonical components.",
  "demo.docsB.ufRelAiFooter": "AI-domain adapter mapping finish/haltReason/AiUsage wire fields onto UsageFooter.",
  "demo.docsB.ufRelRunHeader": "Run header row with count and trailing meta that precedes a run card and its footer.",
  "demo.docsB.ufRelProgressBar": "Top-of-page active progress strip for in-flight work before the footer settles.",
  "demo.docsB.ufExTokensTitle": "Model pill, token segments and ok outcome",
  "demo.docsB.ufExTokensWhy":
    "Pass formatTokens-formatted figures in segments with descriptive Tooltip titles and a positive ok outcome stamp on the trailing edge.",
  "demo.docsB.ufExHaltTitle": "Guard halt note and warning outcome",
  "demo.docsB.ufExHaltWhy":
    "halt.label stays compact inline while halt.detail carries the full guard explanation in its Tooltip, beside a warn outcome.",
  "demo.docsB.txtWhen":
    "Typography atom for component and inline copy on token font tracks, scales and ink tones, replacing ad-hoc font-size/color utility strings.",
  "demo.docsB.txtVarSerif":
    'font="serif" at size="lg" or above for editorial pull quotes, card subtitles and display lines.',
  "demo.docsB.txtVarSans":
    'font="sans" (default) for UI body copy — pair size="sm" (default) or "base" with tone="ink" or "ink-2".',
  "demo.docsB.txtVarMono":
    'font="mono" with tone="ink-3" and size="xs" for machine metadata lines (dates, counters, token readouts) at 12px.',
  "demo.docsB.txtVarTone":
    "Semantic text color family only: ink/ink-2/ink-3, accent/accent-hover, danger, warning and ok token colors.",
  "demo.docsB.txtPropChildren": "Text content node (ReactNode, required). Rendered as-is inside the chosen tag.",
  "demo.docsB.txtPropSize":
    "TextSize scale step. The family floor for information text is xs (12px), even though smaller micro/chip steps exist in the scale.",
  "demo.docsB.txtPropTone":
    'Semantic text color from TextTone (default "ink"). Accent tone is for emphasis/links-on-paper, not body paragraphs.',
  "demo.docsB.txtPropWeight":
    'Weight on the 400/500/600/700 ladder ("normal", "medium", "semibold", "bold"); omitted inherits parent weight.',
  "demo.docsB.txtPropFont": 'Font track: "sans" (UI, default), "serif" (editorial voice), or "mono" (meta and code).',
  "demo.docsB.txtPropItalic":
    "Italic emphasis (default false): Latin text gets true italics while CSS font-synthesis: weight prevents faux slanting on CJK.",
  "demo.docsB.txtPropAs":
    'Rendered element tag: "span" (default inline), "p" (paragraph) or "div" (block box); does not render heading tags (use SectionHeading for headings).',
  "demo.docsB.txtInheritClass":
    "className merges onto the chosen tag after size/tone/weight/font classes so caller layout/margin utilities compose cleanly.",
  "demo.docsB.txtRelIcon": "Icon wrapper atom for pairing sized lucide glyphs beside Text labels.",
  "demo.docsB.txtRelStatistic": "Numeric KPI readout with label/unit/delta composition rather than plain prose.",
  "demo.docsB.txtRelSectionHeading":
    "Semantic section title component when the copy is a heading rather than body text.",
  "demo.docsB.txtRelProse": "Full article typography surface for build-time HTML long-form reading.",
  "demo.docsB.txtExTitle": "Four family voice tracks",
  "demo.docsB.txtExWhy":
    "Serif editorial voice, sans body text, mono meta readout and accent emphasis on default semantic tones.",
  "demo.docsB.icnWhen":
    "Wraps a glyph (typically lucide svg) in a fixed square box with decorative or labelled semantics. Use IconButton when the icon itself should be clickable.",
  "demo.docsB.icnVarDecorative":
    'label omitted: wrapper renders aria-hidden="true" with no role — right next to visible text that already names the meaning.',
  "demo.docsB.icnVarLabelled":
    'label provided (non-empty string): wrapper renders role="img" aria-label={label} for screen readers.',
  "demo.docsB.icnVarSizes":
    "Five-step numeric size ladder: 3 (12px), 3.5 (14px), 4 (16px, default), 4.5 (18px), 5 (20px) mapped to size-* classes.",
  "demo.docsB.icnPropChildren":
    "Glyph node (ReactNode) — pass one lucide icon element. Direct <svg> children are constrained by [&>svg]:size-full so the svg fills the square box.",
  "demo.docsB.icnPropSize":
    "IconSize numeric key (3 | 3.5 | 4 | 4.5 | 5) — not a Tailwind string and not arbitrary px numbers.",
  "demo.docsB.icnPropLabel":
    'Accessible label; truthy label switches root from aria-hidden decorative span to role="img" with aria-label.',
  "demo.docsB.icnInheritClass":
    "className merges after the inline-flex square wrapper classes (shrink-0, items-center, [&>svg]:size-full and size-*).",
  "demo.docsB.icnBehSquare":
    "Wrapper classes include [&>svg]:size-full and shrink-0 so default 24px lucide svg children fill the box without flex-squeezing.",
  "demo.docsB.icnBehInnerAria":
    'Icon does not modify child props. When passing label, keep aria-hidden="true" on the lucide child so screen readers announce only once.',
  "demo.docsB.icnRelIconButton": "Interactive clickable icon button when the glyph triggers an action.",
  "demo.docsB.icnRelServiceIcon":
    "Brand/service glyph avatar when showing third-party service marks rather than UI icons.",
  "demo.docsB.icnRelTypography": "Text atom for labels that sit beside decorative Icons.",
  "demo.docsB.icnExTitle": "Labelled and decorative icon sizes",
  "demo.docsB.icnExWhy":
    'Standalone labelled icon renders role="img"; decorative size samples beside it omit label and rely on adjacent text.',
  "demo.docsB.secWhen":
    "Groups three section atoms: SectionHeading (rule/plain titles), EmptyState (card or bare notice) and Typewriter (reveal line). The API table lists SectionHeading; types and behavior cover the other two.",
  "demo.docsB.secVarRule":
    'variant="rule" (default): mono eyebrow, serif title (text-xl sm:text-2xl at level 2), flex-1 hairline and optional META hint after the rule outside Heading. Shares Heading core and root className with plain.',
  "demo.docsB.secVarPlain":
    'variant="plain": list-page header with mono eyebrow, larger serif title (text-2xl sm:text-3xl at level 2), description below and right hint/actions. Root takes className; Heading takes id and scroll-mt-20.',
  "demo.docsB.secVarLevels":
    "level 2 (default) is section scale and level 1 is page-title scale (bold); as overrides the HTML tag independently while keeping the level's visual recipe.",
  "demo.docsB.secPropTitle":
    "Heading content node (required ReactNode), always rendered. Use EmptyState when the title should be optional.",
  "demo.docsB.secPropLevel":
    "Visual and default semantic level: 2 (default h2) or 1 (h1), driving title size and weight in both variants.",
  "demo.docsB.secPropAs":
    'Tag override "h1" | "h2" | "h3" | "p": defaults to h1 at level=1 else h2 (as="p" makes a non-heading title).',
  "demo.docsB.secPropVariant":
    '"rule" (default hairline-to-edge showcase rhythm) or "plain" (list-page header block). Controls which slots actually render.',
  "demo.docsB.secPropEyebrow":
    "Accent mono index/eyebrow before the title. Uses one shared skin (font-mono text-sm font-medium text-accent) in both rule and plain variants.",
  "demo.docsB.secPropEn":
    "Small English mono eyebrow rendered after the title with EYEBROW classes (pass empty/omit to hide).",
  "demo.docsB.secPropHint":
    "Muted meta text beside the header, rendered in META outside the Heading element so it does not enter the accessible name — after the hairline in rule and beside actions in plain.",
  "demo.docsB.secPropDesc":
    'Muted line under title (mt-1 max-w-2xl text-sm text-ink-2) — rendered ONLY in variant="plain"; rule variant ignores description.',
  "demo.docsB.secPropActions":
    'Trailing buttons/pills slot — rendered ONLY in variant="plain" on the right with hint (rule variant has no actions slot).',
  "demo.docsB.secPropId": "DOM id placed on the Heading element (useful for aria-labelledby or anchor targets).",
  "demo.docsB.secInheritClass":
    "className merges onto the outer root in both variants. Anchor id and scroll-mt-20 always land on the inner Heading element rather than the outer wrapper.",
  "demo.docsB.secBehEmptyProps":
    'EmptyState props: icon (in a 56px soft disc), eyebrow, title (omitted when falsy), line, children, action (one centered slot), hint, heading ("h2" default, "h1" for page title), id, progress, bare (false), className.',
  "demo.docsB.secBehEmptyProgress":
    "EmptyState uses a centered CARD shell unless bare=true renders a plain div. progress shows label and Meter when total > 0, a static 0 track otherwise, plus Cancel only when both cancelLabel and onCancel are set.",
  "demo.docsB.secBehTypewriter":
    "Typewriter mounts every character from frame one inside hidden spans for unrevealed text, locking balanced line breaks (data-next marks the caret). Reduced motion reveals all text immediately without caret or timer.",
  "demo.docsB.secMatSummary":
    "SectionHeading and EmptyState pair matte paper cards, bg-line hairlines, mono META/EYEBROW labels and soft accent icon discs — paper-and-ink furniture without glass.",
  "demo.docsB.secMatEyebrow":
    "EYEBROW (font-mono text-xs uppercase tracking widest, text-ink-3) styles SectionHeading en labels and EmptyState eyebrows.",
  "demo.docsB.secMatMeta":
    "META (font-mono text-xs text-ink-3) styles the hint readout in both variants; eyebrow uses accent mono and en uses EYEBROW across both.",
  "demo.docsB.secMatCard":
    "CARD = rounded-card border border-line bg-surface paper-optics shadow-card — EmptyState's default card shell when bare=false.",
  "demo.docsB.secMatTile":
    "ICON_TILE_SOFT = soft accent disc ground (bg-accent-soft text-accent) used by EmptyState's 56px icon disc.",
  "demo.docsB.secMatFrag":
    "SectionHeading.tsx uses EYEBROW and META; EmptyState.tsx imports CARD and ICON_TILE_SOFT. All four are exported fragments.",
  "demo.docsB.secRelSectionOutline":
    "Reader & TOC layout surface for document outlines rather than section title chrome.",
  "demo.docsB.secRelNotFound": '404 page composition built on bare EmptyState inside a PAPER_CARD with heading="h1".',
  "demo.docsB.secRelDetailHeader": "Full detail-page header block with cover/actions/meta/tag slots and page h1.",
  "demo.docsB.secExPlainTitle": "Plain heading with eyebrow, hint and as override",
  "demo.docsB.secExPlainWhy":
    'level={2} with as="h3" keeps the 2xl serif visual recipe while emitting an h3 tag; hint and description render in plain variant.',
  "demo.docsB.secExRuleTitle": "Default rule heading with hairline to edge",
  "demo.docsB.secExRuleWhy":
    'Default variant="rule" shows accent mono eyebrow, h2 and flex-1 hairline with META hint after it; description and actions only render in plain.',
  "demo.docsB.pcWhen":
    "Selected-work paper card: straight PAPER_CARD (0° tilt, no tape) inside one wrapping link, pairing aspect-controlled cover, meta, serif title and clamped description.",
  "demo.docsB.pcVarPhi":
    'mediaAspect="phi" (default): cover uses aspect-phi (var(--aspect-phi), 1.618:1) for standard project covers.',
  "demo.docsB.pcVarWide":
    'mediaAspect="wide": cover uses a 21/9 banner ratio, the clean alternative to deep [&_.aspect-phi] overrides in compact grids.',
  "demo.docsB.pcVarCompact":
    "compact tightens body padding (px-2 pt-3 pb-2) and scales down text-base title, text-xs description and text-4xl cover initial (default text-sm / text-5xl).",
  "demo.docsB.pcVarCover":
    "With image renders load-aware Image atom (cover, 640×396); without image renders branded paper cover with large initial and shortName.",
  "demo.docsB.pcPropTitle":
    'Card title string (required). Also drives shortName (text before " - " or " — " separator) used on the branded cover initial.',
  "demo.docsB.pcPropLink": "Destination href passed to linkComponent (default BareLink) on the outer wrapping anchor.",
  "demo.docsB.pcPropIndex":
    'Required 0-based index formatted as String(index + 1).padStart(2, "0") in the mono meta line (index 0 renders "01").',
  "demo.docsB.pcPropMediaAspect": '"phi" (default, aspect-phi 1.618:1) or "wide" (aspect-[21/9] 21:9 banner).',
  "demo.docsB.pcPropHeading":
    'Heading tag for the card title: "h2" (default on list pages) or "h3" (inside an h2 section).',
  "demo.docsB.pcPropCompact":
    "Compact skin flag (default false) tightening cover type, paddings and title/description sizes.",
  "demo.docsB.pcPropShowDate":
    "Shows the date line below the description only when showDate and date are both truthy (default true).",
  "demo.docsB.pcPropDescription":
    "Optional summary clamped to 2 lines (line-clamp-2) inside a flex-1 wrapper so flex blockification does not break clamping.",
  "demo.docsB.pcPropImage":
    "Optional cover src passed to Image atom with size-full className and fallbackClassName so failed loads keep cover geometry.",
  "demo.docsB.pcPropDomain":
    "Optional domain/hostname label in the meta line after the vertical Divider (truncates on long domains).",
  "demo.docsB.pcPropDate":
    "Optional date string rendered under the description (respects showDate). Pure date string, not formatted by component.",
  "demo.docsB.pcPropLinkComponent":
    "SPA link component for internal routes; defaults to BareLink. Receives className (group group-lift block h-full rounded-card) and href.",
  "demo.docsB.pcInheritClass":
    "className merges onto the outer Link anchor (not inner article) for grid alignment; the inner article keeps its PAPER_CARD surface.",
  "demo.docsB.pcBehIconMap":
    "Link icon follows the target automatically: /^https?:\\/\\//i renders ExternalLink (external URL), otherwise ArrowUpRight (internal family jump).",
  "demo.docsB.pcBehLift":
    "Outer Link uses group group-lift and inner article group-lift-face, triggering paper lift and shadow-pop on fine-pointer hover only (not focus-within, touch or reduced motion). Card is a flat 0° PAPER_CARD.",
  "demo.docsB.pcBehConcentric":
    "Concentric cover corners: article p-2 (8px) padding plus cover radius calc(var(--radius-card) - 0.5rem) so inner radius plus inset equals outer radius (17 - 8 = 9px).",
  "demo.docsB.pcBehCoverText":
    "Branded cover takes shortName = title.split(/\\s+[-—]\\s+/)[0], drawing its first character in large accent serif above mono tracked shortName text.",
  "demo.docsB.pcMatSummary":
    "Pure paper content card: straight PAPER_CARD matte optics with contact shadow and hover shadow-pop, serif CARD_TITLE and mono META.",
  "demo.docsB.pcMatCard":
    "PAPER_CARD = rounded-card bg-paper paper-optics shadow-card — cotton paper stock for reading/showcase cards.",
  "demo.docsB.pcMatTitle":
    "CARD_TITLE serif typography (with compact size adjustment and group-hover:text-accent link emphasis).",
  "demo.docsB.pcMatMeta": "META mono typography on the zero-padded index + domain line and the optional date line.",
  "demo.docsB.pcMatFrag":
    "ProjectCard.tsx imports all three fragments directly, keeping paper-optics paper stock on content cards.",
  "demo.docsB.pcRelProfile":
    "Person/entity identity card (ProfileCard) for people and organizations rather than projects.",
  "demo.docsB.pcRelScenesProfile": "Entity profile scene card with richer structured fields.",
  "demo.docsB.pcRelDetailHeader": "Detail header hero block a ProjectCard grid links through to.",
  "demo.docsB.pcRelPostList": "Vertical divided article list alternative for text-first editorial entries.",
  "demo.docsB.pcExWideCompactTitle": "Wide 21:9 compact card with h3 title",
  "demo.docsB.pcExWideCompactWhy":
    'mediaAspect="wide" with compact and no image renders a 21:9 branded cover, keeping the title at h3 under an h2 section.',
  "demo.docsB.tabsWhen":
    "Switches sibling panels on one APG tablist core via TabButton. Use Segmented or ToggleGroup when filtering in place without tabpanel semantics.",
  "demo.docsB.tabsVarUnderline":
    "underline (default): bare TabButton row (px-4 py-2 text-control) with accent underline bar — results-tab pattern.",
  "demo.docsB.tabsVarPill":
    "pill: rounded-full bordered pills — active wears solid accent fill (bg-accent-strong, text-accent-contrast) and idle ones have border-line.",
  "demo.docsB.tabsVarTouch":
    "touch: wraps cells in TABLIST shell (rounded-2xl border bg-surface p-2) using SEGMENT_TOUCH cells that wrap as whole units on narrow screens.",
  "demo.docsB.tabsVarStandalone":
    'Standalone TabButton (without role="tab") renders an aria-pressed toggle button for filter chips rather than a tab.',
  "demo.docsB.tabsPropTabs":
    "Tab descriptors { id, label, icon?, title?, badge?, key?, controls? } over generic Id extends string.",
  "demo.docsB.tabsPropSelected":
    "Selected tab id (controlled). If selected matches no tab.id, the first tab receives the roving tabIndex=0 fallback.",
  "demo.docsB.tabsPropOnSelect":
    "Callback (id: Id, event: MouseEvent | KeyboardEvent) => void fired on click AND on arrow/Home/End key navigation (automatic activation).",
  "demo.docsB.tabsPropVariant": 'Skin selection across the single APG behavior core: "underline" | "pill" | "touch".',
  "demo.docsB.tabsPropIdPrefix":
    'Sets each tab button id to idPrefix + "-" + tab.id so controlled panels can wire aria-labelledby against it.',
  "demo.docsB.tabsPropAriaLabel":
    'aria-label on the role="tablist" container. Pass ariaLabel to give screen readers clear context for the tab set.',
  "demo.docsB.tabsInheritClass":
    "className merges onto the tablist shell: underline and pill use flex rows (pill adds gap-2) and touch uses TABLIST. None adds overflow-x-auto by default.",
  "demo.docsB.tabsBehKeyboard":
    "Shared APG keyboard map across variants: ArrowRight/Down next (wrap), ArrowLeft/Up previous (wrap), Home/End first/last. Each move prevents default, focuses the tab and calls onSelect(nextId, event).",
  "demo.docsB.tabsBehAria":
    'With role="tab" inside Tabs, TabButton sets aria-selected and tabIndex={0|-1} without aria-pressed. Standalone TabButton omits aria-selected and sets aria-pressed={selected}.',
  "demo.docsB.tabsBehIcon":
    'TabIcon = ComponentType<{ className?: string }> | ReactNode. Tabs.tsx computes iconClass = variant === "pill" ? "size-4 shrink-0" : "size-3.5 shrink-0" and passes iconClassName = variant === "underline" ? undefined : iconClass: pill icons get "size-4 shrink-0", touch icons get "size-3.5 shrink-0", and underline passes undefined so TabButton\'s default parameter ("mt-[3px] size-3.5 shrink-0") applies. Component icons render <Icon className={iconClassName} /> directly; non-component ReactNode icons render inside <span aria-hidden="true" className={cn("inline-flex shrink-0 items-center justify-center", iconClassName)}> so the wrapper holds the size box and inner custom icon classes are never overwritten.',
  "demo.docsB.tabsBehControls":
    'tab.controls forwards to aria-controls and tab.badge renders after the label in all variants. Pair with idPrefix and host-rendered role="tabpanel" divs (id=tab.controls); Tabs does not render panels.',
  "demo.docsB.tabsBehReveal":
    "On selection or count change, Tabs scrolls the nearest horizontal scroller (overflowX auto|scroll) via scrollBy({ left }) to reveal the active tab without touching vertical scroll, honoring motionAllowed.",
  "demo.docsB.tabsBehTabButton":
    'TabButton takes icon, required label, selected=false, badge, indicator=true and iconClassName (default "mt-[3px] size-3.5 shrink-0"), omitting children. Underline indicator toggles opacity.',
  "demo.docsB.tabsMatSummary":
    "Three registers on paper: hairline accent underline on bare paper, solid accent stamp pills, and accent segment cells inside a recessed TABLIST tray.",
  "demo.docsB.tabsMatTablist":
    "TABLIST = flex flex-wrap gap-1.5 rounded-2xl border border-line bg-surface p-2 — the touch variant's wrapping tray.",
  "demo.docsB.tabsMatTouch":
    "SEGMENT_TOUCH base cell geometry (content-basis growing cells) paired with ACTIVE / IDLE state skins.",
  "demo.docsB.tabsMatActive":
    "SEGMENT_TOUCH_ACTIVE: bg-accent-strong font-medium text-accent-contrast — solid gold stamp fill on selected touch segment.",
  "demo.docsB.tabsMatIdle":
    "SEGMENT_TOUCH_IDLE: text-ink-2 hover:bg-surface-2 hover:text-ink — quiet matte idle segments in the tray.",
  "demo.docsB.tabsMatFrag":
    "All four fragments are imported by Tabs.tsx and applied on touch variant only; underline and pill style TabButton directly.",
  "demo.docsB.tabsRelSegmented": "Single-choice segmented control for option/mode switching without tabpanel ARIA.",
  "demo.docsB.tabsRelToggleGroup": "Pressed-state toggle group for formatting or multi/single filter controls.",
  "demo.docsB.tabsRelSideNav": "Vertical section navigation rail alternative for settings/sidebars.",
  "demo.docsB.tabsRelDropdown": "Space-saving dropdown menu alternative when many views exceed a tab strip.",
  "demo.docsB.tabsExPillTitle": "Pill tabs with badge counts",
  "demo.docsB.tabsExPillWhy":
    'Controlled selected state with variant="pill" and per-tab badge nodes; arrow keys wrap and activate automatically.',
  "demo.docsB.tabsExTouchTitle": "Touch tabs wired to real tabpanels",
  "demo.docsB.tabsExTouchWhy":
    'idPrefix and tab.controls pair each role="tab" with its matching host-rendered role="tabpanel" via id and aria-labelledby.',
  "demo.docsB.pnWhen":
    "Footer adjacent previous/next article cards on detail pages for linear reading within a section.",
  "demo.docsB.pnVarPair":
    "When both prev and next are present, renders a 2-column grid from sm up (single column below sm): prev start-aligned, next end-aligned.",
  "demo.docsB.pnVarBoundary":
    "With only one side set, missing prev leaves an empty span in column 1 so next still aligns end-side in column 2; missing next leaves column 2 empty.",
  "demo.docsB.pnVarHrefs":
    'When hrefFor is provided it builds the full URL; otherwise items fall back to hrefBase + slug + "/".',
  "demo.docsB.pnPropPrev":
    "Previous post { slug: string; title: string } computed by the host's adjacent query; PostNav does not infer adjacency itself.",
  "demo.docsB.pnPropNext": "Next adjacent post { slug: string; title: string } or omitted at series end.",
  "demo.docsB.pnPropHrefBase":
    'Base path prepended before slug when hrefFor is omitted — must end with "/" if you want separation because default href is hrefBase + slug + "/".',
  "demo.docsB.pnPropHrefFor":
    "Optional full URL builder (item: PostNavLinkItem) => string overriding hrefBase + slug for hash routers or query URLs.",
  "demo.docsB.pnPropLink":
    "Host SPA link component (LinkComponent) defaulting to BareLink; receives href and card className.",
  "demo.docsB.pnPropLabels":
    'Partial { nav?: string; prev?: string; next?: string } override — defaults to package catalog t("post.nav"), t("post.prev"), t("post.next").',
  "demo.docsB.pnInheritClass":
    "className merges onto the outer nav (default print-hide mt-12 two-column grid with top border on sm). Pass mt-4 or mt-0 to tighten top spacing.",
  "demo.docsB.pnBehNull":
    "Returns null when neither prev nor next is set, producing no DOM and no empty nav landmark at list boundaries.",
  "demo.docsB.pnBehLabels":
    "Prev eyebrow pairs ArrowLeft + L.prev in left-aligned META; next pairs L.next + ArrowRight with text-end so title and arrow align right.",
  "demo.docsB.pnBehPrint":
    "Carries print-hide plus mt-12 border-t pt-8: adjacent article links are interactive chrome kept off printed pages.",
  "demo.docsB.pnMatSummary":
    "PostNav links are paper content cards with hover lift (CARD_HOVER_LIFT), warm accent border on hover and mono META eyebrows.",
  "demo.docsB.pnMatLift":
    "CARD_HOVER_LIFT combines CARD with card-lift and hover shadow-pop transitions, used here with p-4 and hover:border-accent.",
  "demo.docsB.pnMatMeta": "META styles the mono prev/next directional eyebrow above each truncated card title.",
  "demo.docsB.pnMatFrag": "CARD_HOVER_LIFT and META are imported by PostNav.tsx from fragments.ts.",
  "demo.docsB.pnRelBreadcrumb":
    "Upward hierarchy trail at the top of an article rather than lateral adjacent articles.",
  "demo.docsB.pnRelPostList": "Full chronological post list from which PostNav adjacency is computed.",
  "demo.docsB.pnRelBareLink": "Default plain anchor underlying PostNav links when linkComponent is omitted.",
  "demo.docsB.pnExTitle": "Adjacent post pair with custom hrefs",
  "demo.docsB.pnExWhy":
    "Uses hrefFor for hash-safe URLs and a linkComponent that intercepts demo clicks so inspecting the specimen stays on the page.",
  "demo.docsB.agWhen":
    'Covers SearchBox variant="field" with singleLine={false} — the family multi-line auto-growing plain-text field since AutoGrowTextarea retired, sharing one TipTap engine.',
  "demo.docsB.agVarField":
    'variant="field" renders a generic TipTap field on the INPUT field-optics rounded shell, omitting role="searchbox", form role="search" and default magnifier.',
  "demo.docsB.agVarGrow":
    "With singleLine={false} on field, shell switches from min-h-10 items-center to min-h-16 items-start and grows until maxHeight, then scrolls inside.",
  "demo.docsB.agVarPlain":
    'format defaults to "text" on variant="field": literal *, # and < stay plain text rather than being markdown-escaped or parsed as HTML.',
  "demo.docsB.agVarVsCapsule":
    "Compare capsule (h-12 search form with magnifier, clear and solid submit circle) against field (generic recessed input shell without search chrome).",
  "demo.docsB.agPropValue":
    "Required controlled string value updated via onChange (SearchBox has no defaultValue prop).",
  "demo.docsB.agPropOnChange":
    'Value change callback (value: string) => void fired on every editor update with serialized plain text (for field format="text").',
  "demo.docsB.agPropVariant":
    '"capsule" (default h-12 search form), "panel" (bordered filter field, no form), "bare" (chrome-less composer) or "field" (generic INPUT text field).',
  "demo.docsB.agPropFormat":
    '"markdown" or "text": omitted defaults to "text" on field and undefined (TipTap "markdown") elsewhere. singleLine=true always emits plain getText() regardless.',
  "demo.docsB.agPropSingleLine":
    "Resolves to singleLine ?? !isBareVariant: defaults to true on field (single-line) and false on bare. Pass singleLine={false} explicitly for multiline growth.",
  "demo.docsB.agPropMaxHeight":
    'CSS max-height length (e.g. "120px" or "8rem"), not a Tailwind class. Forwarded to TipTapEditor maxHeight and applied as inline max-height with internal vertical scroll on overflow.',
  "demo.docsB.agPropPlaceholder":
    'Placeholder text: defaults to empty string "" on variant="field" and t("search.placeholder") on other variants; pass explicitly for field.',
  "demo.docsB.agPropLabel":
    'aria-label on the editable surface (default t("search.inputLabel") from package i18n). Sets the accessible name only, with no visible label element.',
  "demo.docsB.agPropInvalid":
    'Invalid state (default false): switches shell focus ring to INPUT_INVALID (danger border/ring tokens) and sets aria-invalid="true" on the editor.',
  "demo.docsB.agPropDisabled":
    "Disabled state (default false) sets TipTap editable=false without recreating the editor, plus pointer-events-none opacity-40 on the shell.",
  "demo.docsB.agPropPrefix":
    'Leading ReactNode slot on variant="field" (in a shrink-0 text-ink-3 span with size-4 svgs). Panel and capsule render the Search magnifier instead and ignore prefix.',
  "demo.docsB.agPropSuffix":
    "Trailing ReactNode slot (unit label or icon) before the clear button, rendered in a shrink-0 text-ink-3 [&>svg]:size-4 span.",
  "demo.docsB.agPropHideSubmit":
    "Capsule-only flag (default false) hiding the accent submit circle. Field variant never renders a submit circle regardless.",
  "demo.docsB.agInheritClass":
    "className merges onto SearchBox's outer wrapper div (wrapping field shell and suggestion Popover) rather than directly on the inner INPUT shell.",
  "demo.docsB.agBehSingleDefault":
    "On field variant, defaults resolve to singleLine=true, toolbar=false and compact=true (from !isBareVariant). Passing singleLine={false} enables multiline growth.",
  "demo.docsB.agBehTipTap":
    'Built on TipTapEditor: multiline format="text" emits getText({ blockSeparator: "\\n" }) without escaping # or *. singleLine=true flattens pasted newlines to spaces via transformPastedText.',
  "demo.docsB.agBehClear":
    'Non-panel variants show an X clear button when value is non-empty. Click calls onClear() alone when provided (host must clear value), else onChange("") plus setOpen(true); both refocus the editor.',
  "demo.docsB.agBehSubmit":
    "Capture handler submits on plain Enter for single-line/panel/capsule and Ctrl/Cmd+Enter for multiline field when onSubmit is set, enabled and not composing. Shift+Enter inserts a newline; submit closes panel and calls onSubmit(value).",
  "demo.docsB.agBehFocusOpen":
    "Root onFocus opens suggestions when !isPanel and !disabled; onBlur closes only when focus leaves both root and popover. Panel shows only for !isPanel && isOpen with non-empty suggestions or footer.",
  "demo.docsB.agMatSummary":
    "field variant uses recessed paper: INPUT field-optics fill, rounded-field border and surface stock with the INPUT_FOCUS_WITHIN focus ring — opaque paper rather than glass or a pill.",
  "demo.docsB.agMatInput":
    "INPUT fragment: field-optics, rounded-field, hairline border, bg-surface paper fill, px-3 text-sm ink text and disabled pointer-events-none at 40% opacity.",
  "demo.docsB.agMatFocus":
    "INPUT_FOCUS_WITHIN fragment: border-line with muted hover border, focus-within accent border and 2px accent/25 ring around the contenteditable group.",
  "demo.docsB.agMatInvalid":
    "INPUT_INVALID shell: danger/60 border plus focus-within danger border and 2px danger/20 ring for invalid input feedback.",
  "demo.docsB.agMatFrag":
    "All three INPUT fragments are imported and combined in SearchBox.tsx — use className overrides sparingly so optical shells stay intact.",
  "demo.docsB.agRelSearchBox": "Main SearchBox studio covering capsule, panel and bare variants alongside field.",
  "demo.docsB.agRelInput": "Plain native <input> atom on the same INPUT shell for simple single-line values.",
  "demo.docsB.agRelTextarea":
    "Native <textarea> element primitive when non-TipTap plain textarea semantics are explicitly wanted.",
  "demo.docsB.agRelInlineEdit":
    'Inline title/note editor also built on TipTap format="text" inside INPUT + INPUT_FOCUS_WITHIN.',
  "demo.docsB.agExGrowTitle": "Multi-line plain-text auto-grow field",
  "demo.docsB.agExGrowWhy":
    'singleLine={false} with field default format="text" and maxHeight="7rem" keeps literal # and * and scrolls after growing to maxHeight.',
  "demo.docsB.agExSingleTitle": "Single-line field with prefix and submit",
  "demo.docsB.agExSingleWhy":
    "On field singleLine defaults to true, so plain Enter submits via onSubmit (IME-safe) while prefix shows a leading glyph.",
  "demo.docsB.capWhen":
    "Shows the first cap items of a long list and folds the tail behind one inline count chip or Show more button inside a single flex container.",
  "demo.docsB.capVarMore":
    'variant="more" (default): vertical Show more / Show less button (CapMoreButton) on its own full-width mt-2 row.',
  "demo.docsB.capVarCount":
    'variant="count": inline +N CapChip sharing the head flex-wrap row, switching to ChevronLeft plus collapse label when expanded.',
  "demo.docsB.capVarReverse":
    "Newest-first mode: head shows the last cap items in reverse order and tail holds the earlier remainder.",
  "demo.docsB.capPropItems":
    "Source item array T[] (typed as a mutable array, never mutated by CapList; reverse creates a copy with [...items].reverse()).",
  "demo.docsB.capPropRenderItem":
    "Item renderer (item: T, index: number) => ReactNode. index is computed arithmetically as the original array index (not items.indexOf), even when reversed.",
  "demo.docsB.capPropCap":
    "Number of items shown in the head before folding (default 4 — note Playground specimens override to 3 and 2).",
  "demo.docsB.capPropExpanded":
    "Controlled open flag — list is controlled ONLY when expanded !== undefined. Pass a boolean and update it via onToggle.",
  "demo.docsB.capPropOnToggle":
    "Toggle callback (next: boolean) => void on chip/button click. Passing onToggle without expanded still lets internal state update; pass expanded for full control.",
  "demo.docsB.capPropReverse":
    "Newest-first flag (default false) reversing display order while preserving original-index math for renderItem.",
  "demo.docsB.capPropListRole":
    'When true sets role="list" on the single root container so li items across head and tail share one list parent (default false).',
  "demo.docsB.capInheritClass":
    'headClassName styles the outer root (no inner head div): used verbatim as root className if it contains "flex", else appended to "flex flex-col ". tailClassName styles the inner div inside tail Collapse.',
  "demo.docsB.capBehOneRow":
    "Head items, tail Collapse and toggle are direct siblings in one root flex container, so expanded tail items join the same flex-wrap flow instead of dropping to a new block row.",
  "demo.docsB.capBehUnmount":
    "Tail sits in Collapse with unmountAfterHide, so collapsed tail items unmount from the DOM rather than just folding height and cannot receive focus or match queries.",
  "demo.docsB.capBehChip":
    'CapChip returns null when hidden <= 0, else a bare Button with aria-expanded showing "+" + hidden when closed or rotated ChevronLeft plus t("misc.collapse") when open. Uses CAP_CHIP_CLASS unless chipClassName is set.',
  "demo.docsB.capBehMore":
    'CapMoreButton labels itself from labels.showMore/showLess or package t("ai.decision.showMore"/"showLess"). CapList passes no labels override; use CapMoreButton directly for custom toggle text.',
  "demo.docsB.capMatSummary":
    "CapList renders no chrome of its own: styling comes from your renderItem nodes plus compact outline toggle chips matching family meta rows.",
  "demo.docsB.capMatChipOutline":
    "CHIP_OUTLINE_SM is the 12px outline chip base composed into CapChip's CAP_CHIP_CLASS recipe (idle border-line text-ink-3).",
  "demo.docsB.capMatFrag":
    'CHIP_OUTLINE_SM lives in fragments.ts and is composed by CapChip.tsx used for variant="count".',
  "demo.docsB.capRelClampReveal": "Single-block text clamp with reveal toggle rather than item-list capping.",
  "demo.docsB.capRelCollapse":
    "Low-level height Collapse primitive (with unmountAfterHide option) that CapList uses internally for the tail.",
  "demo.docsB.capRelTag": "Tag chip atom often rendered inside CapList renderItem for tag clouds.",
  "demo.docsB.capExCountTitle": "Count variant inline +N chip",
  "demo.docsB.capExCountWhy":
    "cap={3} on 6 items leaves hidden=3 so a +3 CapChip sits in the same flex-wrap row and unfolds the remaining 3 inline.",
  "demo.docsB.capExMoreTitle": "Controlled reverse newest-first list",
  "demo.docsB.capExMoreWhy":
    "Host holds expanded via onToggle; reverse={true} shows the newest 2 items first while renderItem still receives original array indices.",
  "demo.docsB.dhWhen":
    "Shared detail-page header above long-form content: serif display h1 with aligned cover, actions, description, meta, tags and CTA slots.",
  "demo.docsB.dhVarActions":
    "actions (such as ExportActions or PrintButton) sit right of the title inside a print-hide flex wrapper, hidden automatically in print output.",
  "demo.docsB.dhVarMeta":
    "meta (dates, stats, chips) renders in the mono META_ROW line under description; tags below meta typically holds TagList.",
  "demo.docsB.dhVarPrint":
    "Pair with printDocument by marking body content with [data-print-source]: DetailHeader renders header chrome outside that printable region.",
  "demo.docsB.dhPropTitle":
    "Required title string rendered as the page h1 (serif text-3xl sm:text-4xl bold tracking-editorial); use only one page h1 per page.",
  "demo.docsB.dhPropCover": "Optional cover node rendered directly above the title row inside the <header>.",
  "demo.docsB.dhPropActions":
    "Right-side action node (e.g. TOOLBAR glass capsule like ExportActions) wrapped in a print-hide flex shrink-0 items-center container.",
  "demo.docsB.dhPropDesc":
    "Optional lede paragraph string (string, not ReactNode) under the title row in max-w-2xl text-base leading-relaxed text-ink-2.",
  "demo.docsB.dhPropMeta":
    "Optional meta row node wrapped in META_ROW (flex-wrap mono text-xs text-ink-3 with mt-5 and gap-x-4 gap-y-2).",
  "demo.docsB.dhPropTags":
    "Optional tag row slot (ReactNode — e.g. TagList or chip row) rendered directly after meta with no extra margin wrapper of its own.",
  "demo.docsB.dhPropChildren":
    "Optional trailing slot at the end of the header (e.g. a primary CTA block) rendered after tags.",
  "demo.docsB.dhInheritClass":
    'className merges onto the outer header (mb-10 mt-8 border-b border-line pb-8); pass className="mt-0" when nested under an existing page header.',
  "demo.docsB.dhBehSlots":
    "Fixed slot order in header: cover, title h1 with actions, description, meta, tags, children. Truthy slots render independently; empty strings for description or meta hide those slots.",
  "demo.docsB.dhBehH1":
    "Title is always an h1 (no level prop) in editorial serif at text-3xl sm:text-4xl. Header carries a bottom hairline border-b and vertical spacing (mt-8, pb-8, mb-10).",
  "demo.docsB.dhBehExport":
    "Playground passes ExportActions (from @hezhijie0327/zjdesign/print) into actions and wraps body copy in data-print-source. Keep interactive buttons outside [data-print-source] for clean print output.",
  "demo.docsB.dhMatSummary":
    "Unframed editorial header on open paper: serif display ink, hairline bottom rule and mono META_ROW letting body copy continue on the page.",
  "demo.docsB.dhMatMetaRow":
    "META_ROW: flex-wrap mono xs meta line (mt-5, text-ink-3, gap-x-4 gap-y-2) that wraps cleanly on narrow viewports without horizontal overflow.",
  "demo.docsB.dhMatFrag":
    "META_ROW is imported from fragments.ts by DetailHeader.tsx; every other slot keeps its own caller-supplied classes.",
  "demo.docsB.dhRelExport":
    "ExportActions print/export cluster (from ./print) designed for the DetailHeader actions slot.",
  "demo.docsB.dhRelPrintButton": "Standalone PrintButton atom when a single print action suffices.",
  "demo.docsB.dhRelBreadcrumb": "Breadcrumb trail placed above DetailHeader on deep detail routes.",
  "demo.docsB.ieWhen":
    "Turns a display title into an in-place plain-text editor without opening a modal. Self-closes on save/cancel via internal state, and also works with host conditional mounting.",
  "demo.docsB.ieVarOneLine":
    "autoGrow=false (default): one-line row (singleLine TipTap, Enter saves) with confirm/cancel IconButtons beside the field.",
  "demo.docsB.ieVarAutoGrow":
    "autoGrow=true: multi-line prose draft — Enter inserts a newline and Ctrl/Cmd+Enter saves.",
  "demo.docsB.ieVarFooter":
    "footer render prop replaces default Check/X icons with custom content stacked below the field, preserving focus/select and keyboard behavior.",
  "demo.docsB.iePropValue":
    "Initial value string seeding internal draft via useState(value); changing value after mount does not reset an in-progress draft.",
  "demo.docsB.iePropOnSave":
    "Called on confirm with the trimmed draft; empty or whitespace-only drafts never trigger it. Host typically unmounts InlineEdit here.",
  "demo.docsB.iePropOnCancel":
    "Optional callback for Escape or cancel button. InlineEdit always closes its own session on cancel, so hosts need not unmount it just to close.",
  "demo.docsB.iePropLabel":
    "Required accessible label forwarded to TipTap label and the editable surface aria-label via editableProps.",
  "demo.docsB.iePropPlaceholder":
    "Optional placeholder forwarded to TipTapEditor Placeholder extension (empty when omitted).",
  "demo.docsB.iePropAutoGrow":
    "Multiline switch (default false) controlling singleLine={!autoGrow}, row vs column field layout and Enter vs Ctrl/Cmd+Enter commit.",
  "demo.docsB.iePropMaxLength":
    "Max character length applied by code-point slicing (Array.from) outside IME composition and on compositionEnd, keeping surrogate pairs intact and avoiding rewrites mid-composition.",
  "demo.docsB.iePropFooter":
    "Render prop (draft, commit) => ReactNode shown below the field in place of default Check/X icons, while an empty w-11 slot spacer preserves the same text width as rest.",
  "demo.docsB.iePropSurface":
    '"field" (default) uses the INPUT optical shell with identical rest/edit geometry and a fixed w-11 right slot (Pencil at rest, Check/X in edit). "line" is an underline field inheriting surrounding typography and baseline.',
  "demo.docsB.iePropOpen":
    "Controlled open state paired with onOpenChange: when provided, open is the single source of truth and internal state does not override it. Open/close requests only fire onOpenChange(next).",
  "demo.docsB.iePropDefaultOpen":
    "Initial open state when open is uncontrolled (default true: mounts directly into editor and closes itself on save/cancel). Pass defaultOpen={false} for a bare rest trigger that opens a fresh session on click.",
  "demo.docsB.iePropOnOpenChange":
    "Fires with the next boolean on open/close requests (trigger click, Enter/Ctrl+Enter save, Escape or cancel). Acts as notification in uncontrolled mode and state setter in controlled mode.",
  "demo.docsB.iePropTriggerLabel":
    "aria-label for the bare Button edit trigger (defaults to label). Set it for a shorter trigger name or to distinguish multiple InlineEdit rows with long labels.",
  "demo.docsB.ieInheritClass":
    "className merges onto the same outer wrapper in rest and edit. Line surface keeps leading-[inherit] and matching padding/border so font or line-height classes reach trigger and editor identically.",
  "demo.docsB.ieBehFocus":
    "Opening InlineEdit mounts a fresh session from latest value and focuses with full-draft DOM Range selection; save or cancel unmounts it. Conditionally rendering {editing && <InlineEdit/>} also opens directly in the editor.",
  "demo.docsB.ieBehTrim":
    "Commit trims draft first and returns without saving if empty, so onSave never receives whitespace-only or untrimmed values. Default Check button is disabled when draft.trim() is empty.",
  "demo.docsB.ieBehKeys":
    "TipTap onKeyDownCapture calls stopPropagation on every key to keep host shortcuts quiet, then returns early on IME composition (isComposing or keyCode 229) so composition Enter/Escape never commits or cancels.",
  "demo.docsB.ieBehKeyRules":
    "Escape prevents default, calls optional onCancel and closes without closing parent Modal. Enter saves via onSave(next) when metaKey, ctrlKey or !autoGrow and not Shift; Shift+Enter keeps a newline. Both respect IME composition.",
  "demo.docsB.ieBehFormat":
    'Inner editor is fixed to format="text", toolbar={false}, singleLine={!autoGrow} with dir="auto" on editableProps, so plain text containing * or # is never markdown-escaped.',
  "demo.docsB.ieMatSummary":
    "In field mode Check/X sit inside the 44px right slot of the INPUT shell and .zjs-editor-inplace removes paragraph margin so rest and edit align. In line mode text edits directly on the underline without box chrome.",
  "demo.docsB.ieMatInput":
    "Rest trigger and edit shell share fieldShellClass (INPUT + INPUT_FOCUS_WITHIN). Editor flexes beside Check/X in a fixed w-11 right slot matching the Pencil slot at rest.",
  "demo.docsB.ieMatIcons":
    'Confirm/cancel ride IconButton size="sm" atoms (save text-accent, cancel default) rather than raw text links.',
  "demo.docsB.ieMatFrag":
    "INPUT and INPUT_FOCUS_WITHIN come from src/styles/fragments.ts and are shared with SearchBox and Input.",
  "demo.docsB.ieRelInput": "Persistent native single-line Input when inline view/edit swap is unnecessary.",
  "demo.docsB.ieRelSearchBox": "SearchBox field variant for search, quantity and persistent prompt fields.",
  "demo.docsB.ieRelAutoGrow": 'Persistent multi-line plain-text auto-grow field via SearchBox variant="field".',
  "demo.docsB.ieRelTipTap":
    "Full TipTapEditor engine documentation including ghost text, mentions and markdown format.",
  "demo.docsB.grpWhen":
    "Six-dot grip mark for drag handles on floating toolbars, virtual keyboard headers or panels. Signals draggability visually without handling pointer drag itself.",
  "demo.docsB.grpVarDots":
    "Fixed 10×14 SVG grid with six r=1.2 circles (cx 2 and 8, cy 2, 7, 12); dimensions and viewBox are fixed.",
  "demo.docsB.grpVarColor":
    'Paint uses fill="currentColor" with zero className of its own — inherits color from parent text-* classes (e.g. text-ink-3 or text-accent).',
  "demo.docsB.grpBehZeroProps":
    "GripDots takes zero parameters and exports no Props interface, so className, size or onPointerDown are TS errors and ignored at runtime. Wrap it in a styled span or div instead.",
  "demo.docsB.grpBehAria":
    'Root svg is always aria-hidden="true" (pure decoration); provide accessible names and keyboard alternatives on the draggable container.',
  "demo.docsB.grpBehDrag":
    "Pair with useDragPosition (from hooks) on a parent with touch-none select-none for smooth pointer dragging without text selection.",
  "demo.docsB.grpRelSortable": "Full sortable-list interaction surface where row handles often use GripDots.",
  "demo.docsB.grpRelKeyboard":
    "VirtualKeyboard floating window whose header grip uses GripDots beside the close button.",
  "demo.docsB.grpRelFloatPanel": "Floating overlay panel surface often paired with a GripDots drag header.",
  "demo.docsB.fpWhen":
    "Anchored hover/preview panel portalled to document.body so overflow or transformed ancestors cannot clip it, on a paper surface with keep/closeSoon grace and smooth exit.",
  "demo.docsB.fpVarRoleGroup":
    'role="group" (default) for a passive preview containing links or buttons, named via ariaLabel.',
  "demo.docsB.fpVarRoleButton":
    'role="button" with onClick makes the whole panel one action (such as jumping to source); root Enter/Space also fires onClick.',
  "demo.docsB.fpVarPortal":
    "Portals to container ?? document.body at fixed z-90 so viewport coordinates (x, y) and stacking with popovers/menus stay predictable.",
  "demo.docsB.fpPropPanel":
    "FloatPanelState ({ x, y, w }) | null. Required key: pass panel={null} to close rather than omitting the prop.",
  "demo.docsB.fpPropKeep":
    "Required onMouseEnter callback () => void cancelling the pending close timer so moving from trigger onto the panel keeps it open.",
  "demo.docsB.fpPropCloseSoon":
    "Required onMouseLeave callback () => void starting the host leave grace timer (120ms in useFloatPanel) rather than closing immediately.",
  "demo.docsB.fpPropOnEscape":
    "Escape handler — when supplied, activates useOverlayLayer top-layer-only Escape and local Escape stopPropagation.",
  "demo.docsB.fpPropOnClick":
    "Activation handler for the panel root, firing only on the root itself (click or root Enter/Space) rather than from bubbled child clicks.",
  "demo.docsB.fpPropAriaLabel":
    'Accessible aria-label on the panel root (strongly recommended when role="button" or role="group").',
  "demo.docsB.fpPropRole":
    'ARIA role on the panel root: "group" (default) for preview content or "button" when the whole panel acts as an interactive action.',
  "demo.docsB.fpPropTabIndex":
    'Root tabIndex (default -1: focusable programmatically via focus(), not in Tab order; pass 0 for a Tab stop with role="button").',
  "demo.docsB.fpPropContainer":
    "Portal target element (defaults to document.body). Pass native dialog/overlay root when floating inside a top-layer container.",
  "demo.docsB.fpPropChildren":
    "Panel body content (ReactNode) — your preview card body, header grip and close controls.",
  "demo.docsB.fpInheritClass":
    'className merges onto the fixed portalled panel div after "fixed z-90", PANEL and animation classes.',
  "demo.docsB.fpBehExit":
    "lastPanelRef keeps the last non-null panel while useExitPresence(Boolean(panel)) drives exit. Setting panel=null plays animate-paper-out with pointer-events-none and inert before unmounting.",
  "demo.docsB.fpBehPosition":
    "FloatPanel writes style left/top/width from panel.x/y/w in px without clamping. Use useFloatPanel() for viewport-clamped placement or clamp coordinates yourself (Playground clamps to window bounds minus 8px).",
  "demo.docsB.fpBehHook":
    "useFloatPanel() returns { panel, openPanel, keepPanel, closeSoon, close }. openPanel clamps x and places y above or below anchor; closeSoon starts a 120ms close timer that keepPanel cancels. Wire keepPanel/closeSoon on trigger and panel.",
  "demo.docsB.fpBehClickGuard":
    "Enter/Space calls onClick only when onClick is set and event.target === event.currentTarget, so interactive children never fire the panel's own click handler.",
  "demo.docsB.fpBehEscape":
    "Escape is handled by the shared overlay stack (trapFocus: false) and local onKeyDown on unhandled Escape (stopPropagation plus onEscape). Focus trap stays off so focus can move between trigger and panel.",
  "demo.docsB.fpMatSummary":
    "Opaque paper preview card (PANEL: bg-surface, rounded-panel, shadow-pop) rather than glass, keeping preview text legible over busy backgrounds without backdrop blur.",
  "demo.docsB.fpMatPanel":
    "PANEL = rounded-panel border border-line bg-surface shadow-pop — tighter radius + pop shadow for floating paper panels.",
  "demo.docsB.fpMatMotion":
    "Uses animate-paper-in on entry and animate-paper-out on exit — paper sheet settle/fade rather than glass refraction.",
  "demo.docsB.fpMatFrag": "PANEL is imported by FloatPanel.tsx from src/styles/fragments.ts.",
  "demo.docsB.fpRelTooltip": "Short non-interactive hint bubble for simple labels rather than rich preview cards.",
  "demo.docsB.fpRelPopover":
    "Click-anchored Popover for persistent interactive content rather than hover-grace panels.",
  "demo.docsB.fpRelContextMenu": "Pointer-position right-click menu rather than anchor-rect hover preview.",
  "demo.docsB.blWhen":
    "Zero-skin anchor wrapper bridging LinkProps (camelCase ariaCurrent/ariaLabel) with native anchor attributes; default linkComponent fallback across family navigation.",
  "demo.docsB.blVarLinkProps":
    'LinkProps shorthand fields: ariaCurrent ("page" | "location" | "step" | "true") and ariaLabel map onto aria-current / aria-label attributes.',
  "demo.docsB.blVarNative":
    "Native anchor passthrough: target, rel, download, style, data-* and aria-* attributes forward directly via {...rest}.",
  "demo.docsB.blVarUnstyled":
    "Zero default classes: text color, underline, font, padding and hover states are 100% caller-supplied via className.",
  "demo.docsB.blPropHref":
    "Destination URL string (required via LinkProps). BareLink sets plain href without resolving SPA routes itself.",
  "demo.docsB.blPropAriaCurrent":
    'CamelCase alias for aria-current, rendered as aria-current={rest["aria-current"] ?? ariaCurrent} — native rest attribute wins if both are set.',
  "demo.docsB.blPropAriaLabel":
    'CamelCase alias for aria-label — rendered as aria-label={rest["aria-label"] ?? ariaLabel}.',
  "demo.docsB.blPropOnClick":
    "Native anchor click handler receiving MouseEvent (with preventDefault). BareLinkProps omits LinkProps' narrower () => void onClick signature to expose the full event.",
  "demo.docsB.blInheritClass":
    "className passes straight to the anchor with no cn merge and no base classes — BareLink adds no styling of its own.",
  "demo.docsB.blBehJsx":
    "Renders an anchor spreading {...rest} first, then explicit className, href, onClick, title and aria-current/aria-label (rest value wins when present) over children.",
  "demo.docsB.blBehContract":
    "Implements LinkComponent = (props: LinkProps) => ReactNode. Components resolve Link = linkComponent ?? BareLink and pass LinkProps; BareLink maps camelCase aria fields onto real DOM attributes.",
  "demo.docsB.blBehSpa":
    "BareLink has no router logic. For SPA navigation with new-tab support, pass a linkComponent to host components that renders router Link or an anchor checking modifier keys and button.",
  "demo.docsB.blRelButton":
    "Button for non-navigation actions such as commands or toggles, where a button semantics fits better than an anchor.",
  "demo.docsB.blRelBreadcrumb": "Breadcrumb links default to BareLink when linkComponent is omitted.",
  "demo.docsB.blRelPostNav": "Adjacent post links built on LinkComponent ?? BareLink.",
  "demo.docsB.blRelSideNav": 'SideNav link rows that pass ariaCurrent="page" through LinkComponent.',
  "demo.docsB.blExTitle": "Unstyled anchors with caller typography",
  "demo.docsB.blExWhy":
    'BareLink supplies semantic anchor and ARIA aliases only; caller className adds accent underline and ariaCurrent="page" marks the active item.',
  "demo.docsB.capPropVariant":
    '"more" (default Show more/Show less button below head) or "count" (inline +N CapChip inside the wrap row).',
  "demo.docsB.bdgWhen":
    "Passive status pill for tones, counts and labels rather than actions. For clickable actions or interactive pills, use Button or CHIP_* button recipes.",
  "demo.docsB.bdgVarTone":
    "tone (5 values): neutral, accent, ok, danger, warning — semantic color families mapped to tone-specific Badge fragments.",
  "demo.docsB.bdgVarVariant":
    "variant (3 values): soft (tinted background, default), solid (high-contrast filled stamp) or outline (hairline border on transparent background).",
  "demo.docsB.bdgVarSize":
    'size: "sm" (default, min-h-6 = 24px pill) or "xs" (min-h-5 = 20px compact inline readout with tighter padding and leading-4).',
  "demo.docsB.bdgVarBench":
    'Workbench model defaults tone to "accent" (BADGE_DEFAULTS) while Badge itself defaults to "neutral". The snippet omits Badge component defaults: neutral / soft / sm / false.',
  "demo.docsB.bdgPropTone": 'Semantic tone family: BadgeTone = "neutral" | "accent" | "ok" | "danger" | "warning".',
  "demo.docsB.bdgPropVariant": 'Fill/border material variant: BadgeVariant = "soft" | "solid" | "outline".',
  "demo.docsB.bdgPropSize": 'Height/density tier: BadgeSize = "sm" | "xs" (sm min-h-6, xs min-h-5 leading-4).',
  "demo.docsB.bdgPropMono":
    "Adds font-mono to the label span for numerals/codes while keeping the exact same tone face, padding and height.",
  "demo.docsB.bdgPropChildren":
    "Required chip content (ReactNode) — text, number or tiny inline node inside the <span>.",
  "demo.docsB.bdgInheritClass":
    "className merges last via cn() after BADGE base, size, mono and TONES fragments, so caller utilities win conflicts such as px or text case.",
  "demo.docsB.bdgBehSpan":
    "Badge renders a passive span with no role, tabindex, onClick, disabled or dot prop. Compose children explicitly or use StatusChip when dot or icon semantics are needed.",
  "demo.docsB.bdgBehMatrix":
    "All 15 faces come from static lookup TONES[variant][tone] in fragments.ts (soft/solid/outline × 5 tones) using fragment tokens rather than dynamic class strings.",
  "demo.docsB.bdgBehXs":
    'size="xs" merges min-h-5, tighter padding and leading-4 after base BADGE through tailwind-merge, overriding min-height and spacing cleanly.',
  "demo.docsB.bdgMatSummary":
    "Badges are flat matte tonal marks on paper: soft uses soft tint tokens, solid uses solid fills with on-color text, outline pairs hairline borders with colored text. No glass, shadow or sheen.",
  "demo.docsB.bdgMatBase":
    "BADGE = inline-flex min-h-6 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium — shared 12px pill geometry.",
  "demo.docsB.bdgMatSoft":
    "BADGE_SOFT_ACCENT = bg-accent-soft text-accent (soft family pattern: *-soft ground with matching semantic ink).",
  "demo.docsB.bdgMatSolid":
    "BADGE_SOLID_ACCENT = bg-accent-strong text-accent-contrast — solid amber stamp face with accent-contrast ink.",
  "demo.docsB.bdgMatOutline":
    "BADGE_OUTLINE_ACCENT = border border-accent-strong/40 text-accent — transparent ground with toned hairline border.",
  "demo.docsB.bdgMatFrag":
    "All 15 BADGE_* fragments are exported from src/styles/fragments.ts and imported by Badge.tsx; the design-token chips page also showcases them directly.",
  "demo.docsB.bdgRelButton":
    "Use Button (CHIP_OUTLINE or pill stamps) when the element triggers an action rather than displaying status.",
  "demo.docsB.bdgRelTag": "Tag atom for taxonomy labels and removable tag pills.",
  "demo.docsB.bdgRelMeta": "Mono meta readout atom for dates, counts and quiet metadata text without a pill face.",
  "demo.docsB.bdgExMatrixTitle": "Tone faces across soft and outline",
  "demo.docsB.bdgExMatrixWhy":
    "Pure passive Badge spans across semantic tones in soft (default component default neutral) and outline skins — zero buttons or handlers.",
  "demo.docsB.bdgExMonoTitle": "Mono numeric readouts and xs size",
  "demo.docsB.bdgExMonoWhy":
    "mono={true} keeps tone faces while switching glyphs to monospace, paired here with xs 20px height badges.",
  "demo.docsB.avWhen":
    "Circular identity disc showing photo src when loaded, or custom fallback / first grapheme of name on missing or failed image, without collapsing its slot.",
  "demo.docsB.avVarTone":
    'tone: "accent" (default — bg-accent-soft text-accent warm gold initial) or "neutral" (bg-surface-2 text-ink-2 muted initial).',
  "demo.docsB.avVarDecorative":
    'decorative={true} sets aria-hidden="true" with no role (beside visible name text); default false sets role="img" and aria-label={name}.',
  "demo.docsB.avVarFallback":
    "Custom fallback node (e.g. <Bot/>) shown instead of the name initial whenever fallback !== undefined; otherwise firstGrapheme(name) renders.",
  "demo.docsB.avPropName":
    'Display name (default "") — drives the fallback grapheme via Intl.Segmenter and accessible aria-label when non-decorative.',
  "demo.docsB.avPropSrc":
    "Optional image URL. Omitted or empty src starts directly in fallback state (no broken <img> request); failures fire onError → markFailed.",
  "demo.docsB.avPropSize":
    'AvatarSize: "xs" (size-5, text-micro), "sm" (size-6, text-xs), "md" (default size-8, text-sm) or "lg" (size-10, text-base).',
  "demo.docsB.avPropTone":
    'AvatarTone: "accent" (default bg-accent-soft text-accent) or "neutral" (bg-surface-2 text-ink-2).',
  "demo.docsB.avPropFallback":
    "Custom fallback ReactNode. Check is fallback !== undefined: undefined shows the name initial, whereas passing null renders an empty disc.",
  "demo.docsB.avPropDecorative":
    "Decorative disc flag (default false): true sets aria-hidden={true} and drops role/aria-label.",
  "demo.docsB.avInheritClassStyle":
    "Avatar accepts className and style (React.CSSProperties) on the outer span; pass size-* or ring overrides via className, which merges through cn().",
  "demo.docsB.avBehGrapheme":
    'firstGrapheme uses Intl.Segmenter (granularity "grapheme") with Array.from fallback on error, keeping multi-codepoint emoji like "🧑‍💻" intact instead of splitting surrogate or ZWJ sequences.',
  "demo.docsB.avBehReset":
    "Uses useImgFallback(src): failed starts as !src and resets on src change, so swapping to a corrected URL retries immediately instead of staying on fallback.",
  "demo.docsB.avBehDom":
    'Root span is rounded-full and overflow-hidden with role="img" and aria-label={name}. Inner image uses alt="" so its accessible name comes from the wrapper rather than being announced twice.',
  "demo.docsB.avRelGroupAvatar": "Stacked group of overlapping avatars for participants/members rows.",
  "demo.docsB.avRelFavicon": "Favicon atom for site/domain identity marks rather than people avatars.",
  "demo.docsB.avRelProfileCard": "ProfileCard scene card embedding identity header details around an avatar.",
  "demo.docsB.avRelServiceIcon": "ServiceIcon for third-party integration logos with brand backplates.",
  "demo.docsB.avExTitle": "Grapheme initials, neutral tone and custom fallback",
  "demo.docsB.avExWhy":
    "Omits src so fallback renders synchronously: ZWJ emoji keeps its full grapheme, neutral tone changes palette and fallback icon overrides initial.",
  "demo.docsB.ssWhen":
    "Pairs Spinner (inline loading ring on the family 1.6s spin token) with Skeleton (geometry placeholder bars). API table covers Spinner; behavior covers Skeleton classes.",
  "demo.docsB.ssVarLabelled":
    'label provided: <span role="status" aria-label={label}> — announced to assistive tech as a polite status.',
  "demo.docsB.ssVarDeco":
    'label omitted: <span aria-hidden="true"> decorative ring — host supplies its own visible label or live text.',
  "demo.docsB.ssVarSizes":
    "SpinnerSize numeric ladder: 3 (size-3 border-[1.5px]), 3.5 (default size-3.5 border-2), 4 (size-4 border-2), 5 (size-5 border-2).",
  "demo.docsB.ssPropSize":
    "Numeric SpinnerSize key (3, 3.5, 4 or 5) choosing both outer box size and ring border width classes.",
  "demo.docsB.ssPropLabel":
    'Accessible label string; presence of non-empty label switches Spinner to role="status" with aria-label.',
  "demo.docsB.ssInheritClass":
    "className merges after the ring span's border classes; tint the ring with text-* utilities like text-accent rather than a separate color prop.",
  "demo.docsB.ssBehSpin":
    "Ring spins via animate-spin bound to family token --animate-spin (1.6s linear, calmer than Tailwind's 1s default) on a border circle with border-t-transparent.",
  "demo.docsB.ssBehSkeleton":
    "Skeleton({ className, children }) renders an aria-hidden span with zjs-skeleton base classes. Sizing comes from caller classes; skin comes from .zjs-skeleton in tokens/skeleton.css.",
  "demo.docsB.ssBehBusy":
    "Put aria-busy on the outer region rather than on individual aria-hidden Skeleton spans. Toggling region aria-busy to false pauses the sweep without unmounting skeletons.",
  "demo.docsB.ssRelSkeleton": "Dedicated Skeleton timing/story route with the 1800ms load-to-content replay.",
  "demo.docsB.ssRelProgressBar": "Top-of-viewport linear route progress strip for page transitions.",
  "demo.docsB.ssRelElapsed": "ElapsedTime live duration readout for elapsed time beside a busy indicator.",
  "demo.docsB.imgWhen":
    "Image handles loading and failure states over a bare img with a fallback tile, and ImageGrid arranges them into a container-query square grid — avoiding hand-rolled onError swaps.",
  "demo.docsB.imgVarFit":
    'fit is "cover" (default object-cover) or "contain" (object-contain) on the img alongside transition-opacity dur-base.',
  "demo.docsB.imgVarFade":
    "fade (default true) keeps img at opacity-0 until load then transitions to opacity-100; set explicit dimensions in className to hold layout space meanwhile.",
  "demo.docsB.imgVarGridWall":
    "ImageGrid passive wall (omit onImageClick) renders plain <div> tiles; supplying onImageClick upgrades tiles to clickable Button tiles.",
  "demo.docsB.imgPropSrc":
    "Image URL string (optional). Omitted or empty src starts directly in failed state without requesting an image.",
  "demo.docsB.imgPropFit": '"cover" (default) or "contain" object-fit preset.',
  "demo.docsB.imgPropCaption":
    "When true and alt is non-empty, prints alt as a text-xs caption below the failure glyph inside the tile (default false).",
  "demo.docsB.imgPropFallback":
    'Custom failure node replacing default <ImageOff aria-hidden="true" className="size-4" /> glyph inside the failed tile.',
  "demo.docsB.imgPropFallbackClass":
    'Classes for the failed span tile (defaults to MEDIA_FAILED with no width/height). Match its geometry to the img className (e.g. "h-28 w-full" or "size-full") to avoid layout shifts.',
  "demo.docsB.imgPropHideOnError":
    "Failure policy (default false): when true, error renders null instead of a fallback tile, so the caller must preserve outer slot dimensions.",
  "demo.docsB.imgPropGraceMs":
    "Optional hung-request timeout in ms. No timer runs by default: timeout arms only when graceMs is set and the request has started without loading or failing.",
  "demo.docsB.imgPropEager":
    'Loading shortcut: resolves loading as loading ?? (eager ? "eager" : "lazy"), so explicit loading wins over eager (default false).',
  "demo.docsB.imgPropLoading":
    'Native loading="eager" | "lazy" attribute override (undefined default → lazy unless eager=true).',
  "demo.docsB.imgPropFade":
    "Fade-in opacity transition flag (default true). Pass fade={false} for instant opacity with no transparent pre-load state.",
  "demo.docsB.imgInheritNative":
    'ImageProps omits src, onLoad and onError from native img props: alt (defaults to ""), width, height, srcSet, sizes and data-* pass through to img. mergedRef attaches caller and internal refs together.',
  "demo.docsB.imgInheritClass":
    "className applies to the live img (merged after object-fit and opacity classes), while fallbackClassName applies to the failed span — kept separate.",
  "demo.docsB.imgBehHandlers":
    "Caller handlers chain after internal state updates: onError runs markFailed() then caller onError, and onLoad runs markLoaded(true) then caller onLoad.",
  "demo.docsB.imgBehFailureAria":
    'Failed tile renders a span (MEDIA_FAILED plus fallbackClassName) with role="img" and aria-label when alt is non-empty, or aria-hidden="true" when alt is empty; it renders no inner img.',
  "demo.docsB.imgBehGrace":
    'useImgFallback clears its grace timer on load (also bound on ref for cached images), resets failed/loaded on src change, and defaults decoding to "async".',
  "demo.docsB.imgBehGrid":
    "ImageGrid is a 2-column @container grid; columns (2, 3 default, 4) apply from @sm up. Square tiles key on item.src (must be unique) and fire onImageClick(i) when set; the host opens any lightbox itself.",
  "demo.docsB.imgMatSummary":
    "Failed slots use MEDIA_FAILED on matte surface-2 with a muted glyph instead of a browser broken-image icon or red box; grid tiles sit on bg-surface-2.",
  "demo.docsB.imgMatFailed":
    "MEDIA_FAILED fragment (centered grid on bg-surface-2 in text-ink-3) stacks a muted glyph with an optional caption on a quiet ground.",
  "demo.docsB.imgMatFrag":
    "MEDIA_FAILED is imported by Image.tsx from fragments.ts and shared with FailedImage for one consistent failure surface.",
  "demo.docsB.imgRelFailedImage": "Static failure tile primitive itself (for non-React HTML fallback slots).",
  "demo.docsB.imgRelProgressive": "ProgressiveImage for LQIP/blur-up progressive loading patterns.",
  "demo.docsB.imgRelFallbackMedia": "Media lightbox / failure-slot gallery showing Image failure handling in context.",
  "demo.docsB.imgRelLightbox": "LightboxRoot/LightboxViewer family when image grids open zoomable galleries.",
  "demo.docsB.imgExFailTitle": "Deterministic failure slot with caption and custom glyph",
  "demo.docsB.imgExFailWhy":
    'Empty src="" starts failed=true without any network request, rendering MEDIA_FAILED tiles with role="img" aria-label and custom or default glyphs.',
  "demo.docsB.imgExGridTitle": "Passive ImageGrid wall (no button tiles)",
  "demo.docsB.imgExGridWhy":
    "Without onImageClick, tiles render as non-focusable divs in a 4-item container-query grid backed by inline SVG data URIs (no network fetches).",
  "demo.docsB.roWhen":
    "A sampler gallery of numeric, time, progress and typography atoms (Statistic, AnimatedNumber, Meter, ElapsedTime, Typewriter, Text) rather than one component. Follow Related links for each API.",
  "demo.docsB.roVarNumbers":
    "Numeric KPI group: Statistic (label, value, unit, delta), AnimatedNumber (tweened value) and Meter (proportion bar).",
  "demo.docsB.roVarTimeType":
    "Time and typography group: ElapsedTime (live duration), Typewriter (character reveal) and Text (serif/sans/mono tracks).",
  "demo.docsB.roRelStatistic": "Full Statistic props (value/label/unit/delta/tone) and examples.",
  "demo.docsB.roRelAnimated": "AnimatedNumber tween duration/decimals/prefix/suffix contract.",
  "demo.docsB.roRelElapsed": "ElapsedTime from/to/running ticking rules.",
  "demo.docsB.roRelText": "Text scale/tone/font tracks (also includes Meter size notes on data/meter).",
  "demo.docsB.rhWhen":
    "Covers RunHeader (title/count row), PhaseStrip (stages), RunProcess (timeline shell) and RunIntentRow together. The API table lists RunHeader props; companion contracts live under types and behavior.",
  "demo.docsB.rhVarHeader":
    "RunHeader aligns component icon, title heading (h3 by default), optional mono count and trailing slot on one baseline.",
  "demo.docsB.rhVarSpine":
    "PhaseStrip macro-stage spine: active pill with live PingDot, done checks in green, and stopped/error with earlier steps done plus warning current step.",
  "demo.docsB.rhVarProcess":
    "RunProcess collapsible shell: Waypoints icon, label, neutral call-count Badge and accent round Badge, right meta/actions and timeline body.",
  "demo.docsB.rhPropIcon":
    'Component reference (e.g. icon={ListTodo}), not a JSX element. RunHeader instantiates it with className size-4 shrink-0 text-ink-3 and aria-hidden="true".',
  "demo.docsB.rhPropTitle":
    "Header title content (ReactNode, required) rendered inside the semantic heading tag in text-sm font-semibold text-ink.",
  "demo.docsB.rhPropCount":
    'Optional tool/step count (string | number) in mono xs tabular ink-3 when count !== undefined && count !== ""; count={0} renders "0".',
  "demo.docsB.rhPropTrailing":
    "Extra trailing content (countdown, meta, chip) rendered right after count with no wrapper; add ms-auto on your node to push it to the row end.",
  "demo.docsB.rhPropHeadingLevel":
    "Heading tag level: 3 (default h3 inside h2 cards), 2 (top-level card h2 under page h1) or 4 (nested h4); never renders h1.",
  "demo.docsB.rhInheritClass":
    "RunHeader className merges onto its outer flex row (items-center gap-2 px-1); RunProcess, PhaseStrip and RunIntentRow each merge className onto their own root.",
  "demo.docsB.rhTypesPs":
    "PhaseStrip stage states: streaming/awaiting pings the current segment, done marks all green, stopped/error keep reached segments green and warn the current one.",
  "demo.docsB.rhBehPhaseNull":
    "PhaseStrip returns null when !current or segments is empty. Omit current when a run has no phase events so only the full timeline below shows.",
  "demo.docsB.rhBehPhaseStates":
    "Fixed label box and size-3.5 icon slot prevent shift. Active shows bg-accent-soft pill with live PingDot; done shows Check; stopped/error keep earlier items done and mark current with text-warning and CircleStop/CircleAlert; pending is a hollow PingDot.",
  "demo.docsB.rhBehPhaseConnect":
    "Connectors are fixed w-5 bg-line tracks with scale-x fills: bg-accent-strong up to active, bg-warning entering a failed current segment. Unknown current falls back to index 0; omitted current or empty segments return null.",
  "demo.docsB.rhBehPhaseSegmentsOf":
    'phaseSegmentsOf(stage, t) in ./ai maps "ideate" to one segment, "plan"/"research"/"write" to three, and unknown/empty to [] (PhaseStrip returns null). Omitting t falls back to raw catalog keys.',
  "demo.docsB.rhBehProcessState":
    "Controlled when open is set; onOpenChange fires in both modes. Uncontrolled initial open is defaultOpen ?? streaming. Auto-opens on stream start and collapses on settle only if collapseOnSettle (default true) and not manually toggled.",
  "demo.docsB.rhBehProcessDom":
    "Root sets aria-busy while streaming. Bare Button toggle (aria-expanded) pairs icon, label and callCount/round badges. Collapse keeps opened bodies mounted with inert (unmountAfterHide={false}); emptyText follows children.",
  "demo.docsB.rhBehIntent":
    'RunIntentRow renders a flex row with default Lightbulb (dimmed by muted, custom icon is not) and text-control (13px) leading-relaxed copy in dir="auto", colored text-ink-2 or text-ink-3 when muted.',
  "demo.docsB.rhRelPingDot": "PingDot liveness indicator embedded inside PhaseStrip's active and pending segments.",
  "demo.docsB.rhRelRunFooter":
    "Settled run footer summarizing model, token usage, finish and guard halt after phases complete.",
  "demo.docsB.rhRelCallRow": "Individual tool-call row entries that populate a run timeline under the header.",
  "demo.docsB.rhRelSteps":
    "Vertical non-run user workflow stepper (checkout/setup) rather than live streaming macro stages.",
  "demo.docsB.rhExHeaderTitle": "RunHeader with icon component and PhaseStrip",
  "demo.docsB.rhExHeaderWhy":
    "icon={ListTodo} passes a component reference, headingLevel={4} nests under the example card h3, trailing brings its own ms-auto and PhaseStrip shows research live.",
  "demo.docsB.rhExStatesTitle": "Halt honesty vs completion spine",
  "demo.docsB.rhExStatesWhy":
    "stopped/error mark the current segment with warning tone while earlier segments stay done; done marks all segments complete.",
  "demo.docsB.rhExProcessTitle": "RunProcess shell with intent narration rows",
  "demo.docsB.rhExProcessWhy":
    "defaultOpen opens the timeline initially with a neutral callCountLabel badge and RunIntentRow lines comparing active vs muted superseded notes.",
  "demo.docsB.pdWhen":
    "Status indicator dot: accent core with expanding halo while streaming, still accent core once settled, and hollow ring for pending work.",
  "demo.docsB.pdVarActiveLive":
    'state="active" + live={true} (default): solid accent core plus expanding halo ring while motion is allowed.',
  "demo.docsB.pdVarSettled":
    'state="active" with live={false} renders a static solid accent core with no halo DOM node, leaving no running animation.',
  "demo.docsB.pdVarPending":
    'state="pending": hollow grey border dot (size-1.5 border border-ink-3 bg-transparent) for work not yet reached.',
  "demo.docsB.pdPropState":
    'Dot state: "active" (default accent dot with optional ping halo) or "pending" (hollow grey dot).',
  "demo.docsB.pdPropLive":
    "Whether the run is currently streaming (default true). Gates ONLY the ping halo on active dots; ignored for pending dots.",
  "demo.docsB.pdInheritClass":
    "className merges onto the 6px dot span in pending state, but the 12px outer wrapper span in active state. Use className for spacing rather than size-* overrides that break inner alignment.",
  "demo.docsB.pdBehAria":
    'Every PingDot renders aria-hidden="true" (inner spans included) as pure decoration. Pair it with visible text or an accessible name on the parent.',
  "demo.docsB.pdBehHaloGate":
    "Halo renders only when live && motionAllowed via useMotionAllowed(), so settled runs and reduced-motion or data-motion=off modes omit the DOM node entirely instead of hiding it with CSS.",
  "demo.docsB.pdBehHaloBox":
    "Geometry detail from source: animate-ping scales paint to 2x, so a 12px halo would spill 6px past its box and get clipped by overflow-hidden rows or neighbours. PingDot uses a 6px (size-1.5) halo inside a 12px (size-3) wrapper so at peak expansion the halo lands exactly on the wrapper's 12px bounds and never clips.",
  "demo.docsB.pdRelRunHeader": "Run header and PhaseStrip family that embeds PingDot for live and pending phases.",
  "demo.docsB.pdRelRunFooter": "Settled outcome stamp row after live ping indicators turn static.",
  "demo.docsB.pdRelProgressBar":
    "Viewport-top progress strip alternative for route-level loading rather than row-level liveness.",
  "demo.docsB.pdExTitle": "Live, settled and pending dots side by side",
  "demo.docsB.pdExWhy":
    "Three labelled states with text labels outside the aria-hidden dots; only live active renders the animate-ping halo.",
  "demo.docsB.dpWhen":
    "DebugPane is a machine-voice scroll pane for tool arguments and raw feeds: boxed READ_PANE ground with a corner CopyButton chip, distinct from reading prose.",
  "demo.docsB.dpVarDir":
    'dir is "ltr" (default, for code or JSON) or "auto" (for mixed or RTL prose, letting browser bidi choose alignment).',
  "demo.docsB.dpVarError":
    "With error={true} only text turns text-danger on the same matte surface-2 ground, without red background or border.",
  "demo.docsB.dpPropLabel":
    'Muted caption above the pane (e.g. "Arguments") rendered as a text-xs medium text-ink-3 div rather than a heading.',
  "demo.docsB.dpPropContent":
    "Pane text string (formatted JSON or raw feed) displayed with whitespace-pre-wrap and copied verbatim by CopyButton.",
  "demo.docsB.dpPropDir": 'Text direction attribute on the scroll pane: "ltr" (default) or "auto".',
  "demo.docsB.dpPropMaxH":
    'Tailwind max-height class merged via cn() (default "max-h-40"). Pass classes like "max-h-24"; raw CSS values like "120px" are not classes and do not apply.',
  "demo.docsB.dpPropError":
    "Error styling flag (default false) adding text-danger after READ_PANE so it overrides READ_PANE's text-ink-2.",
  "demo.docsB.dpPropChildren":
    "Optional content rendered below the pane and copy button (e.g. a mono timing line), outside the group/debug hover area.",
  "demo.docsB.dpInheritClass":
    "className merges onto the outer wrapper div (mt-1 plus className) around label and children, not onto the inner scroll pane.",
  "demo.docsB.dpBehPane":
    "Pane combines READ_PANE, maxH, overflow-y-auto, overscroll-contain and error text-danger. READ_PANE right padding keeps text clear of the corner CopyButton; overscroll-contain prevents wheel chaining to the page.",
  "demo.docsB.dpBehCopy":
    "Corner CopyButton (icon variant, sm size, toast feedback) sits on an opaque chip. Hidden at rest, it appears on group-hover/debug, group-focus-within/debug or focus-visible so outer row hover does not reveal it.",
  "demo.docsB.dpBehTouch":
    "Focus-visible and group-focus-within reveal the copy chip for keyboard users, and pointer: coarse media rules keep it visible on touch devices. Toast feedback and failure handling live in CopyButton.",
  "demo.docsB.dpMatSummary":
    "DebugPane uses a recessed matte bg-surface-2/50 READ_PANE box with 12px mono text, while its corner CopyButton chip is opaque bg-surface paper so text never bleeds under it.",
  "demo.docsB.dpMatReadPane":
    "READ_PANE fragment: rounded-lg, soft surface-2/50 ground, pe-10 clearance for copy button, xs text in text-ink-2 with relaxed pre-wrap breaking. Shared with ThinkPane.",
  "demo.docsB.dpMatFrag":
    "READ_PANE is imported by DebugPane.tsx from fragments.ts; copy chip skin is composed from CopyButton atom props and scoped utility overrides.",
  "demo.docsB.dpRelCallRow":
    "CallRow debugContent hosts paired DebugArgs/DebugFeed panes and CallResults result cells.",
  "demo.docsB.dpRelRunHeader":
    "Run header family (RunHeader, PhaseStrip, RunProcess) framing debug panes in run timelines.",
  "demo.docsB.dpRelCopyButton": "CopyButton atom providing clipboard write, feedback toast and icon variants.",
  "demo.docsB.dpExArgsTitle": "LTR JSON arguments with footer meta",
  "demo.docsB.dpExArgsWhy":
    'Default dir="ltr" for pretty-printed JSON args with a capped maxH="max-h-28" and an optional mono timing line in children below the pane.',
  "demo.docsB.dpExErrorTitle": "Danger-ink error feed in auto direction",
  "demo.docsB.dpExErrorWhy":
    'error={true} switches text to text-danger on the same matte ground while dir="auto" handles mixed-script executor output.',
  "demo.docsB.ovWhen":
    "OverviewCard is the AI answer card on matte PAPER_CARD stock: streaming think/answer split, RunProcess fold, cited Markdown answer, run footer and optional follow-up composer. OverviewTrigger is its disclosure button.",
  "demo.docsB.ovVarPhases":
    "OverviewPhase is idle, streaming, done or error: streaming shows live thinking until answer tokens arrive, done shows footer/follow-up, and error (or empty done) counts as failed.",
  "demo.docsB.ovVarTrigger":
    'hasContent gates disclosure: true renders chevron, aria-expanded and aria-controls="ai-answer-card"; false renders a plain action button without chevron or aria-expanded.',
  "demo.docsB.ovVarStateShape":
    "Full controlled run contract (OverviewState) returned by host useOverview: the card does not fetch or start runs itself; start, toggle, regenerate and reset callbacks stay host-owned.",
  "demo.docsB.ovPropState":
    "Required OverviewState ({ phase, query, text, open, error, threadId, steps, start, toggle, regenerate, reset }). text is streamed wire text with think markers and trailing meta sentinel; steps drive RunProcess.",
  "demo.docsB.ovPropSourceMeta":
    "Source metadata array AiSourceMeta[] for citation chips/links in the answer and thinking panes (defaults to [] when omitted).",
  "demo.docsB.ovPropOnCite":
    "Citation click callback (index: number) => void wired into markdown citation markers and source chips so host can scroll/open matching source card.",
  "demo.docsB.ovPropQ":
    'Original query string: when truthy at phase === "done", shows the follow-up block below the answer (renderFollowup slot or built-in SearchBox form).',
  "demo.docsB.ovPropHost":
    'Optional Pick<AiHost, "followupThread">. Follow-up submits call host.followupThread(state.threadId, { q, mode, attachments }) with trimmed q; without host the built-in submit is a no-op.',
  "demo.docsB.ovPropRenderFollowup":
    "Optional render prop (submit) => ReactNode replacing the built-in follow-up form with a host composer while reusing OverviewCard's submit helper.",
  "demo.docsB.ovInheritClass":
    "Neither OverviewCard nor OverviewTrigger takes className (root card is fixed PAPER_CARD p-4 inside #ai-answer-card). Wrap them in your own container to adjust placement.",
  "demo.docsB.ovBehSplit":
    "extractRunMeta strips the meta sentinel before splitAnswerStream splits think and answer. Think fold auto-opens while thinkLive and collapses to plain chat.thought once done; reasoning preview appears only on manual fold while live.",
  "demo.docsB.ovBehProcess":
    'Process fold defaults to processForced ?? (streaming && !hasAnswer). With steps it renders RunProcess counting status === "done" steps in callCountLabel, with a live PingDot during pre-answer streaming and family tool rows.',
  "demo.docsB.ovBehFooterFollow":
    'At phase "done" with !failed and meta, AiRunFooter gets finish/model/tokensPerSecond/usage (no haltReason). Truthy q renders a print-hidden follow-up form (rounded-field radii, field SearchBox) submitting on non-Shift Enter.',
  "demo.docsB.ovBehIdUnique":
    'OverviewCard hardcodes outer id="ai-answer-card" and OverviewTrigger hardcodes aria-controls={hasContent ? "ai-answer-card" : undefined} — mount ONE OverviewCard per document for unique DOM ids and valid aria-controls. OverviewTrigger label switches by phase: streaming → t("ai_overview_running"), error → t("ai_overview_failed"), otherwise t("ai_overview").',
  "demo.docsB.ovBehBench":
    "The Playground drives OverviewState with a scripted timer and wraps the card in host-controlled Collapse, showing that OverviewCard renders state without owning disclosure or timers.",
  "demo.docsB.ovMatSummary":
    "OverviewCard is reading content on warm paper: straight PAPER_CARD optical stock with contact shadow, serif/answer prose and print-hide controls — opaque paper rather than frosted glass.",
  "demo.docsB.ovMatPaper":
    'PAPER_CARD = rounded-card bg-paper paper-optics shadow-card — used on OverviewCard\'s inner card box (cn(PAPER_CARD, "p-4")).',
  "demo.docsB.ovMatTrigger":
    "OverviewTrigger applies META_TOGGLE on a bare Button: compact inline-flex meta row (min-h-6, text-control) with hover ink transition for quiet disclosure.",
  "demo.docsB.ovMatFrag":
    "PAPER_CARD and META_TOGGLE are real fragments exported from src/styles/fragments.ts (used in OverviewCard.tsx and OverviewTrigger.tsx).",
  "demo.docsB.ovRelFooter": "AiRunFooter mounted by OverviewCard when trailing run meta is present on settle.",
  "demo.docsB.ovRelSources":
    "Sources rail with cited filter and citation-locate expansion matching overview source numbering.",
  "demo.docsB.ovRelDecisions":
    "DecisionsCard for calibrated gate/referee judgments in the run rail alongside an overview.",
  "demo.docsB.ovRelRunHeader": "RunHeader, PhaseStrip and RunProcess primitives OverviewCard composes internally.",
  "demo.docsB.dcWhen":
    "Renders calibrated decision/referee judgments (loop gates or evaluate results) newest-first with threshold gauges, verdict badges and collapsible evidence bodies.",
  "demo.docsB.dcVarCalibrated":
    "Calibrated view (decision.view.items plus threshold): 4px ScoreGauge with a 2px ink threshold tick and pass/warn/fail fill colors.",
  "demo.docsB.dcVarLegacy":
    "Legacy payloads (answer / record / record_questions without view) go through normalizeDecisionView to normalize noul/choice/score values without fabricating scores or thresholds.",
  "demo.docsB.dcPropDecisions":
    "Chronological AiDecision[] (oldest first); DecisionsCard reverses a mapped copy to show newest first and returns null on an empty array.",
  "demo.docsB.dcPropThreshold":
    "Optional explicit fallback threshold (0..1) from real config (no 0.5 default). Item/decision/view thresholds take precedence; ratioOf normalizes ratios.",
  "demo.docsB.dcPropLabels":
    "Optional { showMore?: string; showLess?: string } labels forwarded to CapMoreButton beyond 4 items (defaulting to package i18n).",
  "demo.docsB.dcPropOnCite":
    "Citation handler (n: number) => void. Citation chips become clickable with onClick calling onCite(n) only when provided; otherwise passive.",
  "demo.docsB.dcInheritClass":
    'className merges onto the root section (cn("mb-5", className)) with aria-label t("ai_decisions_card"); note the default mb-5 bottom margin.',
  "demo.docsB.dcBehHeadCap":
    "RunHeader shows Scale icon, title and count. With judged items, a trailing tone-coded Badge shows passTotal/judged.length. First 4 show initially; useCapExpand and CapMoreButton toggle a Collapse tail that unmounts on hide.",
  "demo.docsB.dcBehOpenKey":
    'Single-open accordion state openKey (string | null, initial null) tracks one expanded row, closing any previous row on click. Row key is decision.id ?? purpose + "-" + originalIndex, stable across reversal.',
  "demo.docsB.dcBehGauge":
    'ScoreGauge sits outside the toggle button. It clamps score/threshold to 0..1 and returns null when both are absent. A score renders role="meter" (0–100 ARIA) with a status-colored fill; threshold alone draws a marker.',
  "demo.docsB.dcBehCalibrate":
    "decisionView.ts keeps missing threshold, polarity or score undefined (no 0.5 default). Verdict uses producer verdict or score - threshold against 0.1 margin (reversed for against). Item/decision/record thresholds win over prop.",
  "demo.docsB.dcBehBodyImages":
    "Expanded DecisionBody renders question/target context, structured or legacy verdict rows (with Citation chips wired to onCite) and visual evidence via DecisionImages when images exist.",
  "demo.docsB.dcMatSummary":
    "DecisionsCard uses run-rail paper chrome: RunHeader label, SURFACE_CELL row boxes and solid token gauge bars (bg-ok/warning/danger/accent-strong) with a 2px ink threshold tick — no glass.",
  "demo.docsB.dcMatCell":
    "SURFACE_CELL = rounded-field border border-line bg-surface — solid surface box used inside DecisionsCard item containers.",
  "demo.docsB.dcMatGauge":
    "ScoreGauge track is a 4px rounded bg-surface-2 bar; fill scales with origin-left (rtl:origin-right) and dur-base ease-standard transition for compositor-only animation.",
  "demo.docsB.dcMatFrag":
    "SURFACE_CELL is imported by DecisionsCard.tsx from fragments.ts; status colors map strictly to semantic tokens.",
  "demo.docsB.dcRelOverview": "AI Overview card whose research loop can produce gate decisions.",
  "demo.docsB.dcRelCallRow": "Tool-call rows representing the individual tool invocations behind decisions.",
  "demo.docsB.dcRelRunFooter": "Run footer summarizing token spend and finish state once decisions settle.",
  "demo.docsB.dcRelSources": "Cited sources rail where citation chips from DecisionsCard jump via onCite.",
  "demo.docsB.dcExCalibratedTitle": "Calibrated gate items with real thresholds",
  "demo.docsB.dcExCalibratedWhy":
    'Two items with view.items score/threshold/status render role="meter" bars with threshold ticks and pass/warn fills (under the cap of 4).',
  "demo.docsB.dcExNoThresholdTitle": "No fabricated threshold when omitted",
  "demo.docsB.dcExNoThresholdWhy":
    "Items with scores but no threshold omit data-threshold-marker (no 0.5 default); pass the threshold prop only from real config.",
  "demo.docsB.arfWhen":
    "AI-domain adapter from wire run fields (finish, model, AiUsage, haltReason, tokensPerSecond) to UsageFooter, mapping protocol values into localized labels, icons and outcome tones.",
  "demo.docsB.arfVarFinish":
    "finish tone mapping: stop → ok, length → warn, content_filter/refusal → danger, tool_calls → neutral, and any other non-empty non-stop string → warn with reason.",
  "demo.docsB.arfVarHalt":
    "haltReason (stalled, time_budget, round_budget, loop_detected) renders a warning Flag note with detail in Tooltip, still shown when finish is stop.",
  "demo.docsB.arfPropFinish":
    'Finish reason string from wire (e.g. "stop", "length", "content_filter", "refusal", "tool_calls", or other non-stop reason → warning outcome).',
  "demo.docsB.arfPropModel":
    "Model name string rendered in UsageFooter's soft model pill (BrainCircuit icon + model title tooltip) when truthy.",
  "demo.docsB.arfPropUsage":
    "Consolidated AiUsage object (input, output, thoughts, cached, cache_write plus optional buckets such as rerank, decision and embedding) driving the token segments.",
  "demo.docsB.arfPropTps":
    'Output throughput (output tokens per generation second) shown as "N tok/s" only when tokensPerSecond > 0; zero or negative values are omitted.',
  "demo.docsB.arfPropHalt":
    "Machine halt key (stalled, time_budget, round_budget, loop_detected family) rendered with a text-warning Flag icon, short label via haltLabelText and Tooltip detail via haltReasonText.",
  "demo.docsB.arfTypesUsage":
    "AiUsage fields: input and output are total tokens; cached shows hit rate % (min(100, round(cached/input*100))) when input is truthy; other buckets show when truthy.",
  "demo.docsB.arfInheritClass":
    "AiRunFooter takes only its five data props (no className). Its underlying UsageFooter row is full-width min-w-0 with zjs-print-hide.",
  "demo.docsB.arfBehNull":
    "Returns null when finish, usage, model and haltReason are all falsy — even if tokensPerSecond is passed alone. Supply at least one of those four for tokensPerSecond to appear.",
  "demo.docsB.arfBehSegments":
    "Usage order: input, output, thoughts, cached (% of input when input is truthy), cache_write, rerank, decision (plus +output), embedding, then tokensPerSecond when > 0. Labels come from package i18n via useZjT().",
  "demo.docsB.arfBehAdapterOnly":
    "AiRunFooter owns no markup of its own: it builds { model, segments, halt, outcome } and delegates to UsageFooter, sharing overflow scroll, Tooltip wrapping and print hiding in one component.",
  "demo.docsB.arfRelUsageFooter": "The family UsageFooter row AiRunFooter delegates all rendering to.",
  "demo.docsB.arfRelOverview": "OverviewCard embeds AiRunFooter on phase done when trailing meta exists.",
  "demo.docsB.arfRelRunHeader": "RunHeader header family for the run above a run footer.",
  "demo.docsB.arfExFinishTitle": "Settled stop with throughput vs length truncation",
  "demo.docsB.arfExFinishWhy":
    'Complete AiUsage objects (with thoughts, cached and cache_write) render token segments plus "38.4 tok/s" on stop and a warn outcome on length.',
  "demo.docsB.arfExHaltTitle": "Guard haltReason beside stop finish",
  "demo.docsB.arfExHaltWhy":
    'haltReason="time_budget" adds a warning Flag label (detail in Tooltip) alongside finish="stop", showing halt notes still appear on normal-looking stops.',
  "demo.docsB.tpWhen":
    "Shared reasoning pane for chat ThinkBlock and AI ThinkScroll: buffered smooth reveal, scroll-yielding tail follow, live mask/caret and hover CopyButton.",
  "demo.docsB.tpVarLive":
    "active={true} sets aria-busy=true on the pane, enables live fade mask (zjs-think-live-mask) and slim caret (.zj-think-caret), and follows tail when autoScroll is true.",
  "demo.docsB.tpVarSettled":
    "active={false} settles mode: useStreamReveal drains remaining buffer to final text with no caret or mask and omits aria-busy.",
  "demo.docsB.tpVarMd":
    "markdown={false} (default) renders pre-wrap plain text; markdown={true} renders StreamingBlocks while CopyButton still copies raw trimmed text.",
  "demo.docsB.tpPropActive":
    "True while the reasoning stream is still growing — controls aria-busy, live mask, caret, smooth-reveal settle flag and tail-follow.",
  "demo.docsB.tpPropText":
    "Reasoning text, trimmed internally via text.trim(); smooth reveal, copy payload and empty check all use the trimmed text.",
  "demo.docsB.tpPropMaxH":
    'Tailwind max-height class on the scroll pane (default "max-h-40", ZJSearch ThinkScroll tier). Pass max-h-* classes rather than px lengths.',
  "demo.docsB.tpPropAutoScroll":
    "Tail-follow switch (default true): pane follows the bottom via useTailFollow only when active and autoScroll are both true, yielding once the reader scrolls up.",
  "demo.docsB.tpPropMarkdown":
    "Parses reasoning text as Markdown via StreamingBlocks (default false for plain text) and adds whitespace-normal over READ_PANE pre-wrap.",
  "demo.docsB.tpPropMdComp":
    "Markdown component overrides (same shape as answer body: citations, links, tables, code) forwarded to StreamingBlocks components.",
  "demo.docsB.tpPropTransformMd":
    "Pre-render transform (text) => string applied to smoothed text before StreamingBlocks (e.g. citation rewriting); CopyButton still copies untransformed trimmed text.",
  "demo.docsB.tpPropRenderText":
    "Custom renderer (text: string) => ReactNode for smoothed text, taking precedence over both markdown and default plain text rendering.",
  "demo.docsB.tpInheritClass":
    "className merges onto the outer relative wrapper div (group/think relative min-w-0) rather than the inner scroll pane.",
  "demo.docsB.tpBehReveal":
    'Uses useStreamReveal(trimmed, !active, "balanced") to release buffered chunks with bounded lag while active and settle immediately once inactive. settled = !active && smooth === trimmed lets StreamingBlocks freeze blocks only after settling.',
  "demo.docsB.tpBehCopy":
    'CopyButton renders only for non-empty trimmed text at the top-end corner with label t("copy"). Hidden until group-hover/think, group-focus-within/think or focus-visible, scoped to the named think group.',
  "demo.docsB.tpBehPaneClasses":
    'Pane merges READ_PANE with vertical scrolling, overscroll-contain, text-ink-3 (quieter than answer ink), whitespace-normal for markdown, maxHeightClassName and live mask while active, with dir="auto".',
  "demo.docsB.tpMatSummary":
    "ThinkPane uses the shared READ_PANE machine ground (bg-surface-2/50, 12px text, pe-10 copy clearance) with quieter text-ink-3 so reasoning recedes behind the answer.",
  "demo.docsB.tpMatRead":
    "READ_PANE base box plus ThinkPane overrides (ps-3 text-ink-3, overflow-y-auto overscroll-contain and maxHeightClassName).",
  "demo.docsB.tpMatFrag":
    "READ_PANE is imported by ThinkPane.tsx from src/styles/fragments.ts — same fragment as DebugPane.",
  "demo.docsB.tpRelRunHeader":
    "Process fold shell (RunProcess) for multi-step research where ThinkPane shows reasoning inside folds.",
  "demo.docsB.tpRelOverview": "OverviewCard splits stream text into think preview/pane and answer body internally.",
  "demo.docsB.tpRelDebugPane": "DebugPane for raw tool arguments/JSON on the same READ_PANE ground with ltr defaults.",
  "demo.docsB.tpExTitle": "Settled plain-text reasoning pane",
  "demo.docsB.tpExWhy":
    "active={false} settled text under a tighter maxHeightClassName: pre-wrap plain text with corner CopyButton and no live caret.",
  "demo.docsB.crWhen":
    "Shared tool-call row skeleton: status and tool icons, truncating label, right-aligned mono metric cluster, fold toggle and optional Bug button; companions cover results and debug output.",
  "demo.docsB.crVarExpandable":
    "expandable requires both children and onToggle (Boolean(children) && Boolean(onToggle)). Only then does CallRow render an aria-expanded button, chevron and Collapse body; otherwise a plain non-button div.",
  "demo.docsB.crVarStatus":
    "status values: pending (label shimmers when motion allowed), ok, approval, interrupted, duplicate and error (danger text plus default failed tail when metric is omitted).",
  "demo.docsB.crVarDebug":
    "debuggable adds an IconButton bug chip beside (outside) the fold toggle, and debugContent lives in its own Collapse independent of the body fold.",
  "demo.docsB.crPropStatus":
    'CallRowStatus union: "pending" | "ok" | "approval" | "interrupted" | "duplicate" | "error".',
  "demo.docsB.crPropIcon":
    'Tool glyph as ReactNode (e.g. <Search className="size-3.5 shrink-0" />) placed after CallStatusIcon. Unlike RunHeader, CallRow expects a node, not a component type.',
  "demo.docsB.crPropLabel":
    'Human-readable tool summary (required ReactNode) in a truncating flex-1 span with dir="auto"; wrapped in SHIMMER_TEXT while status is pending and motion is allowed.',
  "demo.docsB.crPropMetric":
    'Right-aligned result metric string ("12 hits", "128×212"). Explicit metric overrides default settled status tail (metric ?? settledText).',
  "demo.docsB.crPropMs":
    "Wall time in ms formatted via formatMs in an end-aligned mono span (min-w 3.75rem), preceded by a middle dot when rowMetric is present.",
  "demo.docsB.crPropOpen":
    "Body fold open flag (default false) — controls body Collapse open, chevron rotate-180 and row aria-expanded.",
  "demo.docsB.crPropOnToggle":
    "Body fold callback. Both children and onToggle are needed for the row to render an expandable toggle button.",
  "demo.docsB.crPropChildren":
    "Rendered result body content inside body Collapse (only when expandable — needs onToggle too).",
  "demo.docsB.crPropDebuggable":
    "Shows the Bug debug IconButton (default false) whenever debuggable is true, independent of whether the body is expandable.",
  "demo.docsB.crPropDebugOpen":
    "Debug panes visibility flag (default false) — sets debug IconButton active state and debugContent Collapse open.",
  "demo.docsB.crPropOnToggleDebug": "Callback for debug IconButton click (pass onToggleDebug to open/close debugOpen).",
  "demo.docsB.crPropDebugContent":
    "Debug panes rendered inside the debug Collapse beside the body fold (outside the header row), never inside the toggle button.",
  "demo.docsB.crPropLabels":
    "Optional CallRowLabels overrides: debug, interrupted, duplicate, approval, failed — omitted fields fall back to built-in run.* catalog via useZjT().",
  "demo.docsB.crInheritClass":
    "className lands on CallRow's outer root div, wrapping the header row, debug Collapse and body Collapse.",
  "demo.docsB.crBehMetricTail":
    "When metric is omitted, settled tail uses labels for interrupted, duplicate, approval or failed (none for ok/pending). The metric cluster uses text-danger on error (including explicit metric/ms), else text-ink-2/ink-3.",
  "demo.docsB.crBehStructure":
    "Header uses text-xs (text-danger on error, else text-ink-3). Expandable rows wrap content in bare Button with aria-expanded; others use a div with an aria-hidden size-6 spacer. Debug button uses Bug size-3.",
  "demo.docsB.crBehCollapses":
    "Both body and debugContent use Collapse with default unmountAfterHide=false, so previously opened content stays mounted (folded, inert) and keeps local state. Open chevron rotates 180 degrees.",
  "demo.docsB.crBehCompanions":
    "Companions in ./ai: CallResults maps results to cells (more unnumbered, head prepended); DebugArgs and DebugFeed wrap DebugPane (max-h-40, feed label follows error); ReadMarkdown folds broken link text in READ_PANE.",
  "demo.docsB.crMatSummary":
    "CallRow keeps minimal chrome on open run paper: bare buttons, compact mono timing text, semantic status icons, and SHIMMER_TEXT on pending labels only when motion is allowed.",
  "demo.docsB.crMatShimmer":
    'SHIMMER_TEXT = "zjs-shimmer-text" — the family streaming shimmer text class gated by motionAllowed.',
  "demo.docsB.crMatFrag":
    "SHIMMER_TEXT is imported by CallRow.tsx from fragments.ts; Button and IconButton atoms own row interactivity skins.",
  "demo.docsB.crRelRunHeader": "Run header and process fold that group CallRow timelines.",
  "demo.docsB.crRelDebugPane": "DebugPane atom underlying debugContent args/feed panes.",
  "demo.docsB.crRelDecisions": "Decision/referee card for gate judgments produced around tool calls.",
  "demo.docsB.crRelSources": "Full sources rail for all cited search sources from tool calls.",
  "demo.docsB.crExTitle": "Expandable ok row and pending non-expandable row",
  "demo.docsB.crExWhy":
    "First CallRow passes both children and onToggle for an aria-expanded fold button; second omits them and stays a plain non-button row.",
  "demo.docsB.asWhen":
    "Run-rail cited-source list with cited/crawled/all filter chips, cap-4 expandable cards on a container-query grid, citation-locate protection and structured answer lanes.",
  "demo.docsB.asVarFilter":
    "Filter chips are cited (initial default), crawled and all, each showing its count; the active chip uses CHIP_OUTLINE_SM_ACTIVE.",
  "demo.docsB.asVarCitedAttr":
    "Cited cards carry data-ai-cited and data-ai-n attributes; host CSS draws the dashed cited outline via [data-ai-cited].",
  "demo.docsB.asVarAnswer":
    'Sources with kind === "answer" render DirectAnswerCard itself without a duplicate raw title above it, using the answers map entry or text fallback.',
  "demo.docsB.asPropSources":
    "Source list AiSearchSource[] (fields n, runNo, round, callId, title, url, netloc, favicon), rendered in array order. Hosts pass ascending [n] so answer chips index it; empty array returns null.",
  "demo.docsB.asPropCited":
    "Set of [n] numbers cited by the answer (Set<number>, required) — marks cards with data-ai-cited and counts citedCount for filter chip.",
  "demo.docsB.asPropExpanded":
    "Controlled outer CapList expansion (required boolean) for the cap-4 source rail fold; parent expands on citation click and user toggles collapse.",
  "demo.docsB.asPropOnToggle":
    "Required callback (next: boolean) => void wired to CapList onToggle so host updates expanded.",
  "demo.docsB.asPropLocate":
    'Citation number to locate (default null). Only computes hidesTarget so active filters fall back to "all" rather than hiding the target card. SourceCard ignores it and the host performs the scroll.',
  "demo.docsB.asPropOnFilter":
    "Filter chip callback (() => void) fired before internal setFilter(chip.id), letting the host clear locateN when the user changes filters.",
  "demo.docsB.asPropAnswers":
    'Optional ReadonlyMap from source [n] to AnswerSurfaceData. Missing entries fall back to { text: source.content || source.title } for kind="answer" sources or plain text-line fallback for legacy records.',
  "demo.docsB.asInheritClass":
    'AiSearchSources takes no className prop; its root section uses fixed classes (@container mb-5) and aria-label from t("ai_search_sources").',
  "demo.docsB.asBehFilterFallback":
    'Filter defaults to "cited" (by cited or crawled). Effective filter falls back to "all" when a non-all filter yields no results or hidesTarget is true, keeping uncited pages non-empty and locate targets visible.',
  "demo.docsB.asBehRailCap":
    "Outer CapList caps cards at RAIL_CAP = 4 via controlled expanded. Inside DefaultCard, EnginesLine shows the first engine plus a +N CapChip, an Award badge for numeric score, and a cache chip when cacheUrl is available.",
  "demo.docsB.asBehCardVariants":
    'SourceCard reuses DefaultCard on ResultItem with 2-line Snippet and EnginesLine; kind "answer" uses compact DirectAnswerCard. Wrappers set data-ai-cited and data-ai-n. AiSearchSourcesSkeleton matches its geometry.',
  "demo.docsB.asMatSummary":
    "Run-rail paper chrome: container-query card layouts, CHIP_OUTLINE_SM filter chips, paper source cards (SURFACE_CELL) and mono META rows — paper surfaces rather than glass.",
  "demo.docsB.asMatChip":
    'CHIP_OUTLINE_SM family (CHIP_OUTLINE_SM_ACTIVE vs CHIP_OUTLINE_SM_IDLE) drives filter chip selected/idle faces on Button variant="bare".',
  "demo.docsB.asMatFrag":
    "AiSearchSources.tsx imports CHIP_OUTLINE_SM, CHIP_OUTLINE_SM_ACTIVE, CHIP_OUTLINE_SM_IDLE, META_ROW_SWIPE and CHIP_META_OUTLINE from fragments.ts.",
  "demo.docsB.asRelOverview": "AI Overview card that shares source numbering and citation jumps with this rail.",
  "demo.docsB.asRelCallRow":
    "CallResults / CallRow inline result cells for tool calls (rail aggregates them by global [n]).",
  "demo.docsB.asRelDecisions": "DecisionsCard whose citation chips can locate cards in this rail via onCite.",
  "demo.docsB.asExTitle": "Default cited filter and filter counts",
  "demo.docsB.asExWhy":
    "With 3 sources (1 cited, 2 crawled), initial cited filter shows only source [1], while switching filter chips falls back cleanly if a filter would be empty.",
  "demo.docsB.tteWhen":
    "TipTapEditor is the family rich-text and plain-text input engine on TipTap 3.x (ProseMirror), used by Markdown fields, search boxes, composers and InlineEdit. Lexical was retired over IME regressions.",
  "demo.docsB.tteVarMd":
    'format="markdown" (default) with singleLine=false converts #, -, > and bold markers in place and round-trips Markdown strings.',
  "demo.docsB.tteVarText":
    'Multiline format="text" (singleLine=false) enters plainMode, keeping literal #, * and < unescaped and emitting newline-joined plain text.',
  "demo.docsB.tteVarSingle":
    "With singleLine=true output uses plain getText(), Enter is swallowed without splitting a paragraph, and pasted newlines become spaces.",
  "demo.docsB.tteVarMention":
    "Non-undefined mentionPeople array mounts the @ MentionMenu extension and hot-updates candidates via setMentionMenuPeople without recreating the editor.",
  "demo.docsB.tteVarLangSelect":
    "CodeLanguageSelect is a standalone fence-language Dropdown over CODE_LANGS on the same page; TipTap code blocks do not auto-mount a NodeView language picker.",
  "demo.docsB.ttePropValue":
    'Controlled string value: Markdown in format="markdown" (non-singleLine), literal plain text in format="text" or singleLine (plainTextDoc paragraphs keep # and * unparsed).',
  "demo.docsB.ttePropOnChange":
    "Update callback (value: string) => void called on editor onUpdate with the latest serialized value via a ref, avoiding stale closures.",
  "demo.docsB.ttePropLabel":
    "Required accessible label applied as aria-label on .zjs-editor (overridable by editableProps aria-label) and passed as the editor label default.",
  "demo.docsB.ttePropFormat":
    '"markdown" (default) vs "text": multiline text emits getText({ blockSeparator: "\\n" }) and suppresses Markdown toolbar/menus via plainMode. singleLine always emits getText().',
  "demo.docsB.ttePropSingleLine":
    "Single-line mode (default false): forces plainMode, emits getText(), swallows Enter and replaces pasted \\r?\\n with spaces via transformPastedText (adds zjs-editor-single).",
  "demo.docsB.ttePropToolbar":
    'Master toolbar/menu switch (default true): renders toolbar, slash and bubble menus only when toolbar && !plainMode, so singleLine or format="text" hides all three.',
  "demo.docsB.ttePropPlaceholder":
    'Placeholder string passed to Placeholder.configure (default ""). Changing placeholder is in useEditor deps and recreates the editor instance.',
  "demo.docsB.ttePropMentionPeople":
    "People directory (readonly string[]) for the @ palette. A non-null value (including []) mounts MentionMenu with people; updates hot-patch via setMentionMenuPeople without recreating the editor.",
  "demo.docsB.ttePropDisabled":
    'Live toggle (default false): calls editor.setEditable(!disabled, false) without firing onChange, and adds pointer-events-none opacity-50 on wrapper plus aria-disabled="true" on .zjs-editor.',
  "demo.docsB.ttePropAutoFocus":
    "Autofocus on editor creation (default false). Changing autoFocus later re-creates the editor instance (in useEditor deps).",
  "demo.docsB.ttePropMinHeight":
    'CSS min-height length (e.g. "18rem" or "120px") written to inline min-height on .zjs-editor — a CSS length, not a Tailwind class.',
  "demo.docsB.ttePropMaxHeight":
    "CSS max-height length string (not a Tailwind class) written into inline style on .zjs-editor with overflow-y:auto once set.",
  "demo.docsB.ttePropGhostText":
    "Inline ghost completion text (default null) shown in a span.zjs-editor-ghost widget at the cursor, never inserted into document or exported text. Clears on any edit and hides on non-empty selection.",
  "demo.docsB.ttePropCompact":
    "Compact type tier (default false): true gives 16px text with no padding class; false gives p-3 with 16px text below sm (iOS zoom guard) and 14px from sm up.",
  "demo.docsB.ttePropToolbarClass":
    "Extra className forwarded to TipTapToolbar on markdown non-plainMode editors (ignored when toolbar is false or plainMode).",
  "demo.docsB.ttePropEditableRef":
    "Ref to the live contenteditable HTMLDivElement: call focus() directly, or select all with a DOM Range selectNodeContents. Receives null on unmount.",
  "demo.docsB.tteInheritClass":
    "className merges onto the outer wrapper div (group relative, dimmed and pointer-events-none when disabled) around toolbar, editor and menus — not directly on .zjs-editor.",
  "demo.docsB.tteInheritProps":
    "editableProps omits className, style and ref. Combobox role and aria-* (plus aria-label) land together on the outer wrapper; other attributes go on .zjs-editor. Null/undefined values are stripped.",
  "demo.docsB.tteInheritKeys":
    "onKeyDownCapture binds on the outer wrapper in capture phase, before ProseMirror handleKeyDown and host handlers. Guard IME composition (isComposing or keyCode 229) and check event.defaultPrevented when chaining submits.",
  "demo.docsB.tteBehPlainDoc":
    "plainTextDoc splits plain text on \\n into paragraph JSON without HTML/Markdown parsing or escaping # and *. Output uses getText() for singleLine, blockSeparator \\n for multiline text, and unescaped getMarkdown() for Markdown.",
  "demo.docsB.tteBehBridge":
    "Matching lastExport skips setContent so typing round-trips keep selection. External changes apply via setContent(emitUpdate: false) with caret at doc end, deferred to compositionend while editor.view.composing is true.",
  "demo.docsB.tteBehRebuild":
    "Changing plainMode, singleLine, placeholder or autoFocus (useEditor deps) recreates the editor with current value. disabled, mentionPeople, ghostText, editableProps and onChange update in place without recreation.",
  "demo.docsB.tteBehGhostDetail":
    'GhostText (PluginKey "zjsGhostText") clears state on tr.docChanged and dispatches ghostText via tr.setMeta. It renders one span.zjs-editor-ghost widget at the cursor only when non-empty and selection is collapsed.',
  "demo.docsB.tteBehI18nIme":
    "TipTap is the sole input engine after Lexical's IME regressions. Host Enter/Escape shortcuts should use onKeyDownCapture with isComposing or keyCode 229 guards; ./chat lazy-loads TipTap behind a guarded textarea fallback.",
  "demo.docsB.tteBehLangSelect":
    "CodeLanguageSelect (./editor) wraps Dropdown over CODE_LANGS with LANG_LABELS, requiring value and onValueChange. Trigger is h-7; label sets ariaLabel. Hosts mount it in code chrome; code blocks add no NodeView picker.",
  "demo.docsB.tteMatSummary":
    "Editor body uses .zjs-editor token skin (bg-transparent, text-ink, leading-relaxed) inside a group relative wrapper. Fixed toolbar uses an opaque bg-surface paper bar; BubbleMenu uses floating chrome.",
  "demo.docsB.tteMatInput":
    'Outer field hosts (SearchBox variant="field", InlineEdit) wrap TipTapEditor in INPUT / INPUT_FOCUS_WITHIN (field-optics plus focus-within accent ring) so family text inputs share one shell.',
  "demo.docsB.tteMatFrag":
    "INPUT and INPUT_FOCUS_WITHIN in src/styles/fragments.ts dress field hosts around TipTapEditor, which itself uses .zjs-editor from editor.css.",
  "demo.docsB.tteRelSearchBox":
    'SearchBox wraps TipTapEditor with variant="field" / "capsule" / "bare" / "panel" presets.',
  "demo.docsB.tteRelInlineEdit": 'InlineEdit rides TipTapEditor format="text" with single-line/autoGrow key contracts.',
  "demo.docsB.tteRelEditorChrome": "Editor chrome and palettes gallery for toolbar, bubble and mention UI surfaces.",
  "demo.docsB.tteRelProse":
    "Read-only build-time HTML Prose surface (rendering counterpart, not the TipTap input engine).",
  "demo.docsB.tteExPlainTitle": "Plain-text multi-line notes (format=text)",
  "demo.docsB.tteExPlainWhy":
    'Multiline format="text" sets plainMode=true (suppressing toolbar even at toolbar=true), keeps # and * literal and emits newline-joined getText lines.',
  "demo.docsB.tteExMentionTitle": "Markdown editor with live @ mentions and ghost hint",
  "demo.docsB.tteExMentionWhy":
    "Markdown format with toolbar, minHeight 10rem, mentionPeople and ghostText — typing clears the ghost suggestion immediately via docChanged.",
  "demo.docsB.plWhen":
    "Renders chronological posts as divided editorial article rows rather than cards: date watermark, serif h2, status icons, meta and tags; BackLink, TagList and ViewAllLink shown alongside.",
  "demo.docsB.plVarHref":
    'Per-item link target priority: item.href, else hrefFor(item) when provided, else hrefBase + item.slug + "/".',
  "demo.docsB.plVarStatus":
    "locked and deck flags append inline Lock / Presentation icons (text-accent-strong) plus an sr-only parenthesized label for screen readers.",
  "demo.docsB.plVarCompanions":
    "Companion exports: BackLink (mono print-hide back link with ArrowLeft), ViewAllLink (accent link with ArrowRight) and TagList (#tag links or spans).",
  "demo.docsB.plPropItems":
    "Array of PostListItem objects. Each item renders an <article key={item.slug}> — keep slug unique across items (slug is the React key).",
  "demo.docsB.plPropHrefBase":
    'Base path used only when neither item.href nor hrefFor is set (default "/blogs/"). Fallback target is hrefBase + item.slug + "/".',
  "demo.docsB.plPropHrefFor":
    "Optional item-level href builder (item: PostListItem) => string — takes precedence over hrefBase but loses to item.href.",
  "demo.docsB.plPropLink":
    'Host SPA link component (default BareLink). The outer post link receives className="block" and href; inner tags do not receive linkComponent and stay plain spans.',
  "demo.docsB.plPropLabels":
    'Screen-reader label override { locked?: string; deck?: string } for status icons — defaults to package catalog t("post.locked") and t("post.deck").',
  "demo.docsB.plInheritClass":
    "PostList className merges onto the root div over DIVIDE_LIST (divide-y dividers). Companions also take className on their outer element: ViewAllLink root div, BackLink anchor and TagList div.",
  "demo.docsB.plBehStructure":
    "Each article clips horizontal overflow from ghost dates. Truthy displayDate (dateLabel ?? date) renders an aria-hidden GHOST_DATE watermark inside one block Link holding the serif h2 title and ArrowUpRight.",
  "demo.docsB.plBehMetaTags":
    "Meta row (date time with ISO dateTime, meta, xs Tag category) renders when any is present. TagList below excludes category and omits hrefFor, rendering plain spans rather than nested anchors.",
  "demo.docsB.plBehCompanions":
    "Companions: BackLink (href, label) renders an ArrowLeft back link; ViewAllLink (href, label) adds ArrowRight. TagList filters out exclude and renders #tag links via hrefFor (else spans), returning null when empty.",
  "demo.docsB.plMatSummary":
    "Text-first editorial paper: articles sit on divide-y hairlines without card boxes, backed by GHOST_DATE outline watermarks and mono META rows.",
  "demo.docsB.plMatMeta":
    "META = font-mono text-xs text-ink-3 — meta row typography and also the base of BackLink's keycap-like mono return label.",
  "demo.docsB.plMatFrag":
    "META, DIVIDE_LIST and GHOST_DATE are exported from src/styles/fragments.ts and composed in PostList.tsx (META is also used by BackLink.tsx).",
  "demo.docsB.plRelPostNav": "Adjacent prev/next post navigation at the end of a post from this list.",
  "demo.docsB.plRelDetailHeader": "Detail header block above a single post opened from PostList.",
  "demo.docsB.plRelTag": "Single Tag atom used for category pills and tag chips.",
  "demo.docsB.plRelBareLink": "Default plain anchor behind BackLink, ViewAllLink, PostList and TagList links.",
  "demo.docsB.plExTitle": "Editorial post rows with locked and deck states",
  "demo.docsB.plExWhy":
    "Three linked PostList rows (clicks intercepted in wrapper for hash isolation) demonstrating tag category exclusion and ghost date watermarks.",
  "demo.docsB.acWhen":
    "End-of-article sign-off card: a taped PaperSheet note with 48px avatar (glyph fallback), signature title/subtitle and optional decorative postmark.",
  "demo.docsB.acVarTape":
    'Deterministic tape and tilt: PaperSheet receives tape={{ corner: "end", seed: seed ?? name }} and tilt="auto", deriving angle via cardTilt(seed).',
  "demo.docsB.acVarAvatar":
    "Avatar uses Image atom at 48px with UserRound fallback and matching fallbackClassName so missing or failed images keep the circle size.",
  "demo.docsB.acPropName":
    "Required author/signer name — used as avatar alt text, default title and default tape seed.",
  "demo.docsB.acPropTitle": "Primary signature line ReactNode — defaults to name (title ?? name) when omitted.",
  "demo.docsB.acPropSubtitle":
    "Optional secondary line ReactNode (license link, bio, attribution) in text-xs text-ink-3 — supports links or plain text.",
  "demo.docsB.acPropAvatar":
    'Optional avatar image URL passed to Image atom (alt={name}, width/height 48, fit="cover"); omit to show the UserRound fallback immediately.',
  "demo.docsB.acPropPostmark":
    "Optional { top, bottom } postmark lines: top maps to Postmark date and bottom to label. Hidden below sm: breakpoint and pointer-events-none.",
  "demo.docsB.acPropSeed":
    "Deterministic tape seed string (defaults to name via seed ?? name) driving PaperSheet corner tape and auto cardTilt.",
  "demo.docsB.acInheritClass":
    'className merges onto the outer wrapper with base "print-hide mt-12" (pass className="mt-0" inside self-spaced cards). The wrapper is hidden in print output.',
  "demo.docsB.acBehSheet":
    'AuthorCard places a PaperSheet (end-corner tape seeded by seed ?? name, tilt="auto", p-5 flex row) inside a print-hide mt-12 div. tilt="auto" derives a deterministic cardTilt angle from a single non-center tape seed.',
  "demo.docsB.acBehAvatarText":
    "Title renders in text-sm medium ink and optional subtitle in xs ink-3 (only when truthy). Text block sits in a min-w-0 flex-1 wrapper so long copy wraps without pushing the postmark off-screen.",
  "demo.docsB.acRelPaperNote": "PaperSheet / paper note physical stock used underneath AuthorCard.",
  "demo.docsB.acRelPostmark": "Physical Postmark stamp used inside AuthorCard, shown on sm screens and above.",
  "demo.docsB.acRelAvatar":
    "Standalone Avatar atom when a compact identity disc suffices without the paper sign-off card.",
  "demo.docsB.acExTitle": "Signoff with CC license link and postmark",
  "demo.docsB.acExWhy":
    "Omits avatar to render the UserRound fallback immediately, overrides mt-0 for card embedding and sets an explicit seed independent of name.",
  "demo.docsB.nfWhen":
    "Standard 404 / missing-route composition: centered straight PAPER_CARD wrapping a bare EmptyState with page h1 and one accent action.",
  "demo.docsB.nfVarAction":
    "Action form follows onAction: with onAction it renders primary Button (ignoring href); without it, renders Link (linkComponent ?? BareLink) styled with BTN_PRIMARY.",
  "demo.docsB.nfVarH1":
    'Renders the page h1 through EmptyState heading="h1" — on a dedicated 404 page, avoid placing a second h1 beside it.',
  "demo.docsB.nfPropTitle": 'Large status heading string (default "404") — passed to EmptyState title.',
  "demo.docsB.nfPropDescription":
    'Supporting notice text string — defaults to package catalog t("notFound.description") when undefined.',
  "demo.docsB.nfPropActionLabel":
    'Return-home action label string — defaults to t("notFound.action") (used as button text or link text).',
  "demo.docsB.nfPropHref":
    'Return target href (default "/"), ignored when onAction is set. Under hash routing a plain "/" link leaves the app for the server root unless linkComponent intercepts it.',
  "demo.docsB.nfPropOnAction":
    "Optional click handler () => void: passing onAction switches the action from a link to a solid Button for imperative navigation or feedback.",
  "demo.docsB.nfPropLinkComponent":
    "Host SPA link component used in link mode (default BareLink). Pass router Link so the return link navigates client-side instead of reloading.",
  "demo.docsB.nfPropIcon":
    "Custom leading icon ReactNode (defaults to a size-7 Compass). EmptyState clones element icons to size-7.",
  "demo.docsB.nfInheritClass":
    "className merges onto the outer centering wrapper (default px-4 pt-24 pb-24 flex centering with fade-up). Playground passes py-10 to trim vertical padding inside cards.",
  "demo.docsB.nfBehTree":
    'NotFound centers one PAPER_CARD wrapping EmptyState with bare, heading="h1", default Compass icon and title/description fallbacks. With bare EmptyState, the outer card is the only paper surface.',
  "demo.docsB.nfBehHref":
    'In hash-routed apps, pass onAction or an SPA linkComponent: default link mode uses href="/", which bypasses the hash router and requests / from the server.',
  "demo.docsB.nfMatSummary":
    "Matte paper on action card: flat unruled PAPER_CARD (0° tilt, no tape) with bare EmptyState and a solid BTN_PRIMARY amber stamp, clean in print.",
  "demo.docsB.nfMatPaper":
    "PAPER_CARD = rounded-card bg-paper paper-optics shadow-card — cotton paper stock carrying the empty-state content.",
  "demo.docsB.nfMatPrimary":
    "Applies BTN_PRIMARY stamp classes directly on the Link anchor in link mode for the same look as a primary Button.",
  "demo.docsB.nfMatFrag": "PAPER_CARD and BTN_PRIMARY are imported by NotFound.tsx from src/styles/fragments.ts.",
  "demo.docsB.nfRelSectionHeading":
    "EmptyState primitive (documented on SectionHeading / EmptyState page) underlying NotFound.",
  "demo.docsB.nfRelButton": "Primary Button rendered when onAction is supplied to NotFound.",
  "demo.docsB.nfRelBreadcrumb":
    "Breadcrumb trail for optional contextual navigation alongside a custom not-found layout.",
  "demo.docsB.gcWhen":
    "Embeds GitHub Discussions via @giscus/react as a lazy viewport-mounted section: no first-paint requests, placeholder when unconfigured, and live theme-tier swaps that keep drafts.",
  "demo.docsB.gcVarUnconfigured":
    "When any of repo, repoId, category or categoryId is empty, renders a bare EmptyState placeholder without loading external scripts or iframes.",
  "demo.docsB.gcVarLazy":
    "Once configured and in view (useInView once: true), mounts Giscus inside a reserved min-h-32 box and keeps it mounted afterwards.",
  "demo.docsB.gcVarTheme":
    "light/dark/black tiers swap theme URL via watchThemeTier without changing React key (draft survives); routeKey change remounts for the new discussion.",
  "demo.docsB.gcPropRepo": `GiscusConfig repo in "owner/name" form or "" — exact TS type is \${string}/\${string} | "" (template-literal union of strings containing "/" plus the empty-string unconfigured sentinel). Empty string renders the placeholder card. All four GiscusConfig fields (repo, repoId, category, categoryId) are required keys in TS — pass "" when unset to get the placeholder.`,
  "demo.docsB.gcPropRepoId":
    "Repository GraphQL node ID from giscus.app (string) — required key; empty string marks config unconfigured.",
  "demo.docsB.gcPropCategory":
    'Discussion category name (e.g. "Announcements") — required key; empty string marks config unconfigured.',
  "demo.docsB.gcPropCategoryId":
    "Discussion category GraphQL ID from giscus.app — required key; empty string marks config unconfigured.",
  "demo.docsB.gcPropRouteKey":
    "Route identity string (e.g. pathname or article slug) — REQUIRED prop. Passed as key={routeKey} to <Giscus>: changing routeKey remounts the widget so SPA navigation loads the matching discussion cleanly.",
  "demo.docsB.gcPropLang":
    'UI locale forwarded to giscus (e.g. "zh-CN", "en") — defaults to active locale from package LocaleProvider (lang ?? locale).',
  "demo.docsB.gcPropMapping":
    'Discussion mapping strategy: "pathname" (default), "url", "title", "og:title", "specific" or "number".',
  "demo.docsB.gcPropThemeFor":
    'Optional custom theme URL resolver (dark: boolean) => string receiving dark = (tier !== "light"). Default builds {window.location.origin}/giscus-{tier}.css (e.g. giscus-light.css, giscus-dark.css, giscus-black.css served by ZJDesign\'s giscusThemeAssets Vite plugin).',
  "demo.docsB.gcPropLabels":
    "Optional Partial<GiscusCommentsLabels> overrides for title (heading text), notConfigured and notConfiguredBlurb — defaults come from package i18n catalog (comments.title etc.).",
  "demo.docsB.gcInheritClass":
    'className merges onto outer <section className={cn("print-hide mt-14 border-t border-line pt-8", className)}> — pass mt-0 border-t-0 pt-0 when embedding inside DemoCards/panels (as Playground does). Always print-hidden.',
  "demo.docsB.gcBehConfigured":
    'configured = Boolean(repo && repoId && category && categoryId) — all four must be non-empty strings to mount Giscus. Outer <section> and <h2> title (CARD_TITLE classes with MessageSquare size-4 icon + L.title) ALWAYS render even when unconfigured, then either the placeholder div (CARD px-6 py-8 wrapping EmptyState bare with line=notConfiguredBlurb title=notConfigured) or the widget inside <div className="min-h-32">.',
  "demo.docsB.gcBehInView":
    "Viewport lazy mount via useInView<HTMLElement>({ once: true }) on the section container ref: widget subtree only mounts when visible is true — zero giscus network/script/iframe requests until reader scrolls to comments, and once loaded never unmounts when scrolling back up. Placeholder branch renders immediately without waiting for viewport intersection.",
  "demo.docsB.gcBehThemeSync":
    'Three-tier theme without draft loss: tier state initialized from resolveThemeTier() (guarded typeof window !== "undefined" ? ... : "light") and kept live via useEffect(() => watchThemeTier(setTier), []). theme prop passed to <Giscus> is themeFor ? themeFor(dark) : {origin}/giscus-{tier}.css (empty string during SSR); because React key is routeKey (NOT theme), theme changes update @giscus/react props (which relays theme message to iframe) rather than remounting iframe — typed comment drafts survive theme switches! Fixed giscus props: emitMetadata="0", inputPosition="top", reactionsEnabled="1", strict="0".',
  "demo.docsB.gcBehPeer":
    "Optional peer & CSS contract: GiscusComments imports @giscus/react (optional peer dependency — host apps using comments must install it) from ./comments subpath and uses three CSS mirrors giscus-light.css / giscus-dark.css / giscus-black.css exported via ./comments/*.css. In Vite apps the giscusThemeAssets() plugin from @hezhijie0327/zjdesign/comments/vite serves all three in dev and emits them at client outDir root (Node/Vite-only — never import from browser comments barrel).",
  "demo.docsB.gcMatSummary":
    "GiscusComments section chrome is paper: CARD_TITLE serif heading with muted icon, CARD surface placeholder for unconfigured state and transparent giscus theme stylesheets mirroring warm paper / dark / OLED tiers.",
  "demo.docsB.gcMatCard":
    "CARD = rounded-card border border-line bg-surface paper-optics shadow-card — unconfigured placeholder card surface.",
  "demo.docsB.gcMatTitle":
    "CARD_TITLE = font-serif text-lg font-semibold tracking-editorial text-ink text-pretty — section h2 title typography.",
  "demo.docsB.gcMatFrag": "CARD and CARD_TITLE are imported by GiscusComments.tsx from src/styles/fragments.ts.",
  "demo.docsB.gcRelProse": "Article Prose surface above which comments typically mount at the end of a blog post.",
  "demo.docsB.gcRelPostList": "Article PostList pages linking into posts that carry GiscusComments at the foot.",
  "demo.docsB.gcRelReader": "Reader layout shell for long-form articles that place comments after the article body.",
  "demo.docsB.gcRelFooter": "Page footer below the comments section in site layouts.",
  "demo.docsB.cpWhen":
    "CommandPalette is the Ctrl/⌘+K quick-jump command modal: top-anchored scrim, strong-glass combobox panel, TipTap SearchBox input with listbox active-descendant, ranked matching and keyboard-first selection.",
  "demo.docsB.cpVarStatic":
    "Static items: pass items array directly — source resolves staticItems ?? loadedItems, and non-empty query ranks items by matchRank.",
  "demo.docsB.cpVarLazy":
    "Lazy items via loadItems: ONLY runs when items is OMITTED (staticItems === undefined) — passing items={[]} disables loadItems!",
  "demo.docsB.cpVarUncontrolled":
    "Uncontrolled mode (omit open): palette opens itself on Ctrl/⌘+K or window CustomEvent (openEvent). Controlled mode passes open + onOpenChange.",
  "demo.docsB.cpPropItems":
    "Static item array T extends CommandPaletteItem (id, title required; description?, tags?, badge?, icon? optional). If undefined and loadItems given, palette lazy-loads on first open.",
  "demo.docsB.cpPropLoadItems":
    "Async item loader () => Promise<T[]> invoked ONCE per mounted instance on first open, ONLY when items prop is undefined. Result cached in loadedItems state (never refetched on later opens of the same mounted instance — unmount/remount to refetch).",
  "demo.docsB.cpPropOnSelect":
    "Required selection callback (item: T) => void — called AFTER setOpen(false) closes palette in choose(item) (so close state commits before/on select handler).",
  "demo.docsB.cpPropOpen":
    "Controlled open flag: controlled when open !== undefined (open = openProp; setOpen only updates internal state when uncontrolled).",
  "demo.docsB.cpPropOnOpenChange":
    "Callback (open: boolean) => void fired by setOpen in BOTH controlled and uncontrolled modes — required in controlled mode so host updates open.",
  "demo.docsB.cpPropHotkey":
    "Register global Ctrl/⌘+K toggle shortcut on window keydown (default true). Pass hotkey={false} when host shell already provides a global palette so two palettes don't both toggle.",
  "demo.docsB.cpPropOpenEvent":
    "Optional window CustomEvent name string that OPENS palette (setOpen(true) on event — never toggles closed; detail payload unused).",
  "demo.docsB.cpPropLabels":
    "Optional Partial<CommandPaletteLabels> overrides — each field falls back individually to package search.* catalog labels.",
  "demo.docsB.cpPropEmptyLimit":
    "Max items shown when trimmed query is empty (default 8) — plain source.slice(0, emptyLimit) preserving original order.",
  "demo.docsB.cpPropResultLimit":
    "Max ranked results shown for non-empty query (default 12) — applied after filtering matchRank !== null and sorting ascending by rank.",
  "demo.docsB.cpInheritClass":
    'className merges onto the inner role="dialog" panel box (after MENU, max-w-xl width and animation classes), NOT the outer scrim overlay.',
  "demo.docsB.cpBehSetOpen":
    "Controlled/uncontrolled state: internalOpen starts false; open = isControlled ? openProp : internalOpen. setOpen(next) updates internalOpen only when !isControlled and ALWAYS calls onOpenChange?.(next). Escape is owned solely by useDialogFocus (onEscape → setOpen(false)) — palette adds NO window Escape listener so Escape never double-fires or bubbles to page shortcuts.",
  "demo.docsB.cpBehLazyCatch":
    "Lazy loader details: effect guard is (!open || staticItems !== undefined || !loadItems || loadedItems !== null) return — so it fetches on first open when items is undefined and loadItems exists, caching result; .catch(...) sets loadedItems = [] (loader failure degrades to empty-state message rather than spinning forever). While source === null (lazy not yet loaded and no staticItems) listbox renders loading label L.loading; when source loaded but 0 matches shows L.noResults (non-empty query) or L.empty (empty query).",
  "demo.docsB.cpBehRankHighlight":
    'matchRank is case-insensitive SUBSTRING ranking, not fuzzy: title includes needle → rank 0; else any tag includes needle → rank 1; else description includes needle → rank 2; else null (filtered out). Ties keep original array order (stable sort). Empty trimmed query returns source.slice(0, emptyLimit). Highlight splits hit segments into inline <mark> with classes "inline bg-transparent p-0 font-semibold text-accent before:hidden" — deliberately overriding global <mark> bottom-strip/padding so single-letter hits never break kerning.',
  "demo.docsB.cpBehKeys":
    'Input keyboard navigation in SearchBox onKeyDownCapture: FIRST returns early on IME composition (e.nativeEvent.isComposing || e.keyCode === 229) so CJK candidate Enter/Arrows pass through untouched. ArrowDown clamps (Math.min(i+1, results.length-1)) and ArrowUp clamps (Math.max(0, i-1)) — they DO NOT wrap! Home jumps to 0 and End to last when results non-empty. Enter ALWAYS calls preventDefault() (even with 0 results — prevents TipTap newline and SearchBox submit branch because SearchBox checks event.defaultPrevented after capture hook) and only choose()s if results[active] exists. MouseEnter on option also sets activeIndex(i), and active option scrolls into view with scrollIntoView({ block: "nearest" }) on active change.',
  "demo.docsB.cpBehFocusExit":
    'Lifecycle & focus: useExitPresence(open) gives render/closing (portal mounts one commit after open flips). Palette focuses the TipTap contenteditable once portal renders (immediate focus() + requestAnimationFrame fallback cancelled on cleanup). Query and activeIndex reset ONLY after exit animation completes (!render effect sets query="", activeIndex=0) so text never flashes blank mid-fade. useScrollLock(render) reference-counts background scroll lock. Closing state sets inert + pointer-events-none + animate-glass-out / scrim animate-fade-out.',
  "demo.docsB.cpBehDomA11y":
    'ARIA & portal structure: createPortal into document.body (or overlay panel container via useOverlayPanel) — outer scrim role="presentation" with MODAL_SCRIM (fixed) or MODAL_SCRIM_PANEL (absolute inside overlay panel) + "items-start pt-[12vh]" top-anchored at 12vh; onMouseDown dismisses only when !closing && event.target === event.currentTarget (click on scrim itself, never on panel). Inner dialog role="dialog" aria-modal="true" aria-label={L.title} tabIndex={-1} w-full max-w-xl overflow-hidden + MENU. Input row is SearchBox variant="bare" compact dense singleLine format="text" with editableProps role="combobox", aria-autocomplete="list", aria-expanded: true, aria-controls={listId}, aria-activedescendant={results.length > 0 ? optionPrefix-active : undefined} and trailing <Kbd>ESC</Kbd>; listbox div role="listbox" id={listId} max-h-80 overflow-y-auto with Button role="option" tabIndex={-1} aria-selected options; active option is bg-accent-soft text-accent (badge turns accent soft vs neutral outline); footer shows Kbd hints (↑↓ hintSelect, ↵ hintOpen, ESC hintClose).',
  "demo.docsB.cpBehShellHotkey":
    "Playground App shell note: Playground's global header CommandPalette passes hotkey={false} (App.tsx), so on this demo page only the page-level CommandPalette (hotkey default true) responds to Ctrl/⌘+K — avoiding double-toggle. The Playground palette starts closed (open=false) behind its Open button so it never covers page text on load.",
  "demo.docsB.cpMatSummary":
    'CommandPalette is floating navigation chrome ABOVE content — strong glass MENU panel with glass-optics refraction and pop shadow on a scrim — while its input uses chrome-less SearchBox variant="bare" so glass sits once, never glass-on-glass.',
  "demo.docsB.cpMatMenu":
    "MENU = GLASS_STRONG + rounded-menu p-1 (panel overrides padding via inner input row px-4 py-1.5 and listbox p-2 sections).",
  "demo.docsB.cpMatScrim":
    "MODAL_SCRIM / MODAL_SCRIM_PANEL: shared --scrim backdrop with blur-scrim — registered modal scrim surface, never tinted raw black.",
  "demo.docsB.cpMatMeta":
    "META mono footer hint row (font-mono text-xs text-ink-3) with Kbd keycaps above a top hairline border-t border-line.",
  "demo.docsB.cpMatFrag":
    "MENU, META, MODAL_SCRIM and MODAL_SCRIM_PANEL are all imported by CommandPalette.tsx from src/styles/fragments.ts.",
  "demo.docsB.cpRelSearchBox": 'SearchBox variant="bare" combobox input nested inside CommandPalette.',
  "demo.docsB.cpRelHotkey": "Passive Kbd keycap hints displayed in CommandPalette header and footer.",
  "demo.docsB.cpRelKbd": "Single Kbd keycap atom used for ESC, ↑↓ and ↵ hints inside the palette.",
  "demo.docsB.cpRelModal":
    "Modal dialog surface when you need forms/documents on paper rather than a glass command menu.",
  "demo.docsB.lsWhen":
    "LockScreen is the sealed-letter passphrase form for unlocking encrypted dossiers/content: native password Input field (never contenteditable), reveal IconButton suffix, primary submit Button and in-flow Postmark seal on straight paper.",
  "demo.docsB.lsVarSubmit":
    'Submit lifecycle: pending disables Input and primary Button (label switches to labels.pending); resolving false shows inline role="alert" error and keeps typed password; resolving true leaves success navigation to the host.',
  "demo.docsB.lsVarReveal":
    "Reveal toggle switches Input type between password and text via an IconButton suffix (active={reveal}), never re-mounting the input so typed value stays intact.",
  "demo.docsB.lsPropSeed":
    "Required string in LockScreenProps for host API compatibility — NOTE source truth: LockScreen function signature destructures ONLY { onSubmit, labels, className } and never reads seed at runtime (straight PAPER_CARD has no tape/tilt needing a seed). Still pass a meaningful content id for type-check compliance.",
  "demo.docsB.lsPropOnSubmit":
    "Required async unlock attempt (password: string) => Promise<boolean>: return true on correct passphrase, false on wrong passphrase. IMPORTANT: component uses try/finally with NO catch — if onSubmit rejects, handleSubmit's promise rejects unhandled; host MUST catch its own crypto/network errors inside onSubmit and resolve false.",
  "demo.docsB.lsPropLabels":
    "Optional Partial<LockScreenLabels> overrides for all 11 strings (eyebrow, title, description, label, placeholder, show, hide, submit, pending, wrong, stamp) — each independently falls back to package lock.* catalog strings.",
  "demo.docsB.lsInheritClass":
    'className merges onto outer <div className={cn("mx-auto mt-2 w-full max-w-md", className)}> wrapping the PAPER_CARD box.',
  "demo.docsB.lsBehSubmitFlow":
    'handleSubmit exact flow (form onSubmit, event.preventDefault() first): guard if (pending || password === "") return; (double-submit blocked and empty password never submits); setPending(true); setFailed(false); try { const ok = await onSubmit(password); if (!ok) setFailed(true); } finally { setPending(false); }. Note: password passed to onSubmit is NOT trimmed by LockScreen — exact typed string is passed.',
  "demo.docsB.lsBehErrorAria":
    'Error wiring: inputId = useId(), errorId = {inputId}-error; Input gets invalid={failed}, aria-describedby={failed ? errorId : undefined} and disabled={pending}; failed paragraph below has id={errorId} role="alert" text-xs text-danger and L.wrong text. Typing in Input immediately clears failed via onChange (setPassword(value); setFailed(false)). Submit Button disabled={pending || password === ""} shows L.pending when pending else L.submit.',
  "demo.docsB.lsBehInputQ2":
    'Passwords NEVER enter contenteditable (Q2 boundary): LockScreen uses the native <input> atom Input with type={reveal ? "text" : "password"}, autoComplete="off", mono tracking font ([&_input]:font-mono [&_input]:tracking-[0.2em]) and suffix revealToggle IconButton (size="xs" variant="bare" active={reveal} label={reveal ? L.hide : L.show}). Input wrapper gets h-9 w-full.',
  "demo.docsB.lsBehSuccessHost":
    "LockScreen itself has NO unlocked state and NEVER renders a success screen: when onSubmit resolves true it simply finishes setPending(false) with failed=false (form stays showing the password). The host must react to true by swapping to unlocked content or navigating — as LockScreenDemo does by setting unlocked=true and replacing LockScreen with an unlocked paper note + Seal again button.",
  "demo.docsB.lsMatSummary":
    "Sealed form paper material law: unruled cotton PAPER_CARD at 0° (straight form paper — NO torn clip, NO corner tape, NO tilt on a password form), an in-flow pointer-events-none Postmark seal beside heading (never absolute overlay and never a tall footer strip), and ink primary Button stamp.",
  "demo.docsB.lsMatPaper":
    'PAPER_CARD inner box uses cn(PAPER_CARD, "p-5 sm:p-6") — cotton paper ground with contact shadow.',
  "demo.docsB.lsMatEyebrow":
    "EYEBROW mono tracked labels on the top eyebrow line and form field label (label htmlFor={inputId} linked to native input id).",
  "demo.docsB.lsMatFrag":
    "PAPER_CARD and EYEBROW are imported by LockScreen.tsx from src/styles/fragments.ts; Postmark is physical ./paper component.",
  "demo.docsB.lsRelSealedDossier": "SealedDossier matter scene combining unlock flow with dossier display.",
  "demo.docsB.lsRelCryptoUnlock":
    "Unlock submit helper / crypto unlock primitives that pair with LockScreen's onSubmit(password) contract.",
  "demo.docsB.lsRelInput":
    "Native Input field shell (FieldShell + Input atom) used inside LockScreen for password text.",
  "demo.docsB.lsExTitle": "Standalone lock form with demo passphrase",
  "demo.docsB.lsExWhy":
    'Passphrase "paper" resolves true (try it in input); any other non-empty string resolves false to show inline error without clearing input. Custom labels avoid colliding with playground button names.',
  "demo.docsB.sn2When":
    "SiteNav is the family site header composition: NavBar bar with brand on the left, centered desktop pill links on md+ and hamburger-driven MobileMenu sheet below md, owning sheet open state and auto-folding on navigation.",
  "demo.docsB.sn2VarDesktop":
    'Desktop links row is <nav className="hidden items-center gap-1 md:flex"> — hidden below 768px (md breakpoint).',
  "demo.docsB.sn2VarMobile":
    'Hamburger IconButton has className="md:hidden" and mobile sheet lists the same items with rounded-field active pills.',
  "demo.docsB.sn2VarClass":
    'SiteNav className forwards directly to inner NavBar (which is sticky/fixed chrome by default) — pass className="static" for in-flow embedding inside a page section or card.',
  "demo.docsB.sn2PropBrand":
    "Left brand zone ReactNode (typically the host's Wordmark link, e.g. <Wordmark>ZJBlog</Wordmark>) — passed as NavBar children.",
  "demo.docsB.sn2PropItems":
    "Nav items array { href: string; label: string; active?: boolean } (all strings except active boolean) — rendered in desktop center nav and mobile sheet (keyed by item.href).",
  "demo.docsB.sn2PropActions":
    "Right action cluster ReactNode (search, theme, install buttons…) rendered before the hamburger in NavBar's actions slot (mobile sheet carries page links ONLY — actions already live in top bar).",
  "demo.docsB.sn2PropLink":
    "Host SPA link component defaulting to BareLink. Receives LinkProps including camelCase ariaCurrent and onClick on mobile sheet entries.",
  "demo.docsB.sn2PropLabels":
    'Optional Partial<SiteNavLabels> { menu?, open?, close? } overrides — defaults to package catalog t("nav.mobileNav"), t("nav.openMenu"), t("nav.closeMenu").',
  "demo.docsB.sn2PropMenuId":
    "Element id for the mobile sheet (MobileMenu id={menuId}) matching hamburger's aria-controls={menuId} — pass a stable unique id per page.",
  "demo.docsB.sn2PropCollapseKey":
    "Collapse trigger value (pass current SPA route or href): effect setOpen(false) runs whenever collapseKey changes (also runs on mount when non-undefined). Pair with route pathname so sheet folds on back/forward and link navigation.",
  "demo.docsB.sn2InheritClass":
    "className is passed straight to NavBar className prop (SiteNav fragment <> wraps <NavBar> and <MobileMenu> — no extra wrapper div!).",
  "demo.docsB.sn2BehAria":
    'Desktop link active skin: ariaCurrent={item.active ? "page" : undefined} (BareLink renders aria-current="page") plus relative rounded-full px-3 py-1.5 text-sm font-medium text-accent and a bottom accent hairline span (absolute inset-x-3 bottom-0 h-px rounded-full bg-accent — underline indicator independent of color). Mobile sheet active row uses bg-accent-soft font-medium text-accent rounded-field and closes sheet via onClick.',
  "demo.docsB.sn2BehHamburger":
    'Hamburger IconButton props: aria-controls={menuId}, expanded={open} (IconButton maps expanded to aria-expanded), className="md:hidden", label = open ? L.close : L.open, glyph Menu vs X (size-4 aria-hidden). Desktop <nav> center renders Link items via linkComponent ?? BareLink.',
  "demo.docsB.sn2BehLinkOnClick":
    "Custom linkComponent MUST call props.onClick (and forward ariaCurrent) for mobile-sheet auto-close to work: SiteNav passes onClick={() => setOpen(false)} to mobile sheet <Link> — a custom linkComponent that ignores onClick prevents both sheet close and link-side behavior (Playground's SiteNavDemo calls onClick?.() before updating active state). Escape and overlay dismissal also close the sheet via MobileMenu onClose.",
  "demo.docsB.sn2MatSummary":
    "SiteNav reuses NavBar glass/material chrome above content with matte pill links on desktop and a paper/sheet MobileMenu drawer on mobile — active indicators use amber accent + hairline, never heavy boxes.",
  "demo.docsB.sn2MatDesktop":
    "Desktop pill classes rounded-full px-3 py-1.5 text-sm transition-colors (active text-accent font-medium, idle text-ink-2 hover:text-ink).",
  "demo.docsB.sn2MatMobile":
    "Mobile sheet item classes rounded-field px-3 py-2 text-sm transition-colors (active bg-accent-soft font-medium text-accent).",
  "demo.docsB.sn2RelMobileMenu": "MobileMenu sheet drawer component rendered by SiteNav below md.",
  "demo.docsB.sn2RelLayoutNav": "NavBar chassis bar composed inside SiteNav (brand + center + actions slots).",
  "demo.docsB.sn2RelWordmark": "Wordmark brand logo component designed for the SiteNav brand slot.",
  "demo.docsB.sn2ExTitle": "Static inline SiteNav with SPA link adapter",
  "demo.docsB.sn2ExWhy":
    'className="static" disables NavBar sticky positioning so it sits cleanly inside the card; custom linkComponent calls onClick and prevents page navigation in the demo.',
  "demo.docsB.sbWhen":
    "StoryBar is the sticky horizontal chapter/section bar for long landing pages (01 Projects · 02 Writing · …) with numbered section links, rAF scroll-spy and horizontal scrolling on narrow viewports.",
  "demo.docsB.sbVarSticky":
    'Default chrome is sticky below top bar (top: calc(3.5rem + env(safe-area-inset-top))) with GLASS blur on z-40 — pass className="static block" for non-sticky inline preview.',
  "demo.docsB.sbVarSpy":
    "Active chapter tracked by shared useScrollSpy: 30%–45% viewport reading band + page-bottom fallback; active link shows bg-surface-2 text-accent and accent film number.",
  "demo.docsB.sbPropSections":
    'Chapter descriptors { id: string; no: string; label: string }[] — id is the target element id AND used in href="#" + section.id; no is the mono film number string (e.g. "01"); label is link text. Pass in document order.',
  "demo.docsB.sbPropLabel":
    "Required left-hand mono eyebrow text AND <nav aria-label> accessible name (rendered with Clapperboard size-3.5 icon in tracking-[0.18em] mono text-xs text-ink-3).",
  "demo.docsB.sbPropTrailing":
    'Optional right-hand trailing slot (e.g. an archive/blog link) — falls back to a decorative <span aria-hidden="true" className="hidden lg:block" /> when omitted.',
  "demo.docsB.sbPropOnJump":
    "Custom anchor click handler (event: MouseEvent<HTMLAnchorElement>, id: string) => void — defaults to jumpToSection from hooks/animateScroll. Pass custom handler to control hash updates in hash-routed apps.",
  "demo.docsB.sbInheritClass":
    'className merges onto root <nav aria-label={label}> AFTER GLASS sticky classes — cn() resolves sticky vs static conflict (pass static to neutralize sticky, block or appropriate display as needed; demo uses "static block").',
  "demo.docsB.sbBehSpy":
    'Scroll-spy comes from shared useScrollSpy(ids) where ids = useMemo(() => sections.map(s => s.id), [sections]): bottom-of-page (scrollY + innerHeight >= scrollHeight - 2) highlights last existing section; otherwise reading band [30% vh, 45% vh] picks lastAbove ?? firstInBand (activeId starts null, so before first heading crosses band NO link is active — StoryBar does not fall back to first item). Active link gets aria-current="location" and bg-surface-2 text-accent (inactive text-ink-3 hover:text-ink); film number span uses film-number font-mono text-micro (text-accent active, text-ink-3 idle).',
  "demo.docsB.sbBehJumpHash":
    'Default onJump = jumpToSection (src/hooks/animateScroll.ts): ignores modified or non-left clicks (metaKey/ctrlKey/shiftKey/altKey or button !== 0); if target element exists calls event.preventDefault(), scrollIntoViewAnimated(target, "start"), then window.history.replaceState(null, "", "#" + id) and moves focus (sets tabIndex=-1 if missing, focus({ preventScroll: true })). Note replaceState writes a BARE "#id" hash without firing hashchange: in hash-routed SPAs ("#/...") prefer a custom onJump that prevents default and scrolls without rewriting router hash (Playground demo\'s onJump uses preventDefault + toast, and the example uses preventDefault + scrollIntoView).',
  "demo.docsB.sbBehOverflow":
    "Inner bar layout: MEASURE flex h-11 items-center justify-between gap-4 row; left label span is shrink-0; middle section strip is flex min-w-0 items-center gap-1 overflow-x-auto where each <a> is shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-control — on narrow phones chapters scroll horizontally inside the strip and are NEVER dropped or wrapped into overlapping rows. When the spy promotes another section the strip recentres the active link on the row's horizontal centre (row scrolled directly via animateScroll, clamped to [0, scrollWidth - clientWidth]; tween cancels on touch/wheel so manual panning never fights the follow).",
  "demo.docsB.sbMatSummary":
    "StoryBar is floating chrome above content using GLASS (glass-optics static refraction + backdrop blur) with a hairline bottom border — interactive chapter navigation chrome, while section links themselves are quiet matte text accents.",
  "demo.docsB.sbMatGlass":
    "GLASS fragment composes glass ground with glass-optics, backdrop-blur-glass and shadow-glass — StoryBar overrides border-x/t to 0 keeping bottom border.",
  "demo.docsB.sbMatMeasure":
    "MEASURE = mx-auto w-full max-w-7xl px-4 — inner content measure aligning StoryBar with page frame gutters.",
  "demo.docsB.sbMatFrag": "GLASS and MEASURE are imported by StoryBar.tsx from src/styles/fragments.ts.",
  "demo.docsB.sbRelAnchor": "Vertical Anchor rail alternative using the same useScrollSpy hook for sidebars.",
  "demo.docsB.sbRelSiteNav": "Top SiteNav global navigation bar above which/below which StoryBar docks on long pages.",
  "demo.docsB.sbRelLayoutPageFrame":
    "PageFrame layout measure and chassis structure that StoryBar's MEASURE aligns to.",
  "demo.docsB.sbExTitle": "Static chapter strip with hash-safe jump",
  "demo.docsB.sbExWhy":
    'className="static block" turns off sticky inside card and custom onJump preventDefaults and scrolls locally without touching the router hash.',
  "demo.docsB.prWhen":
    "Prose renders PRE-COMPILED article HTML (build-time markdown/deck compiler output or decrypted plaintext) into the family .prose reading surface and progressively hydrates interactive islands (Mermaid, embedded decks, STL, code copy, lightbox gallery, failed images). Pass Markdown strings to Markdown/Streamdown instead — Prose expects HTML.",
  "demo.docsB.prVarHtml":
    'html string is injected via dangerouslySetInnerHTML into <div className={cn("prose max-w-none", className)}> — trusted build-time/decrypted HTML ONLY (Prose does not sanitize HTML).',
  "demo.docsB.prVarKatex":
    "needsKatex + onNeedsKatex: host injects KaTeX CSS on demand when formula HTML is present — Prose never statically bundles KaTeX stylesheet.",
  "demo.docsB.prVarIslands":
    "Islands hydrate into appended child divs under IslandLocale (LocaleProvider syncDocumentLang={false}) so locale switches re-render islands without mutating document lang.",
  "demo.docsB.prPropHtml":
    "Required pre-compiled HTML body string (trusted build-time or decrypted content — host owns sanitization before passing!). Changing html re-injects body and re-runs island mount/cleanup effects.",
  "demo.docsB.prPropNeedsKatex":
    "Boolean flag telling Prose the article contains math formulas (in island effect deps: changing needsKatex re-runs island mount effect).",
  "demo.docsB.prPropOnNeedsKatex":
    "Host callback () => void called inside island effect when needsKatex is true — use it to lazy-load/inject KaTeX stylesheet (e.g. ensureKatexStyles). Stored in a ref so callback identity changes alone do not re-mount islands.",
  "demo.docsB.prPropLabels":
    "Optional ProseLabels overrides for copy-code idle/copied labels, night-tier image reveal label, embedded DeckViewer labels and LightboxViewer labels.",
  "demo.docsB.prPropDeckPrint":
    'Optional print metadata forwarded as print prop to every embedded DeckViewer island (typed DeckViewerProps["print"]).',
  "demo.docsB.prInheritClass":
    'className merges onto the .prose content div (cn("prose max-w-none", className)) — Prose returns a fragment <> with that div plus a sibling LightboxViewer only when preview is open (no extra wrapping section).',
  "demo.docsB.prBehIslands":
    'Island mount effect (deps [html, locale, needsKatex]) scans container for: .mermaid-placeholder → MermaidBlock (chart from data-chart, lightbox prop true); .deck-embed → reads style[data-deck-css] textContent as css and [data-deck-content] innerHTML as body (skips when no sourceContent or empty body), sets sourceContent.style.display = "none" and mounts <DeckViewer embedded css html labels deckLabelsRef.current mountExtras={mountDeckIslands} print={deckPrintRef.current} /> into an APPENDED sibling mountEl div so original CSS/content source nodes survive effect cleanups and locale re-mounts; .stl-placeholder → StlBlock (code from data-stl). Each island root mounts into a FRESH mountEl <div> via createRoot and wraps content in <IslandLocale locale> (<LocaleProvider locale syncDocumentLang={false}>).',
  "demo.docsB.prBehTeardown":
    'Island cleanup follows React 19 root-safety law: removes every mountEl from DOM SYNCHRONOUSLY first and restores deck sourceContent.style.display = "", then schedules unmountRootAsync(root) (deferred microtask root.unmount() via src/lib/unmountRoot.ts) — never synchronous root.unmount() during host commit phase (avoids React warning and never reuses a container node for a new root before old root unmounted). Changing html or locale intentionally re-mounts islands so embedded UI labels follow locale.',
  "demo.docsB.prBehCopy":
    'Delegated .copy-code clipboard door (effect deps [copyLabel, copiedLabel, failedCopyLabel, html]): on effect run, syncs idle button text to copyLabel for every .copy-code <button> EXCEPT those currently having dataset.copied (in-flight Copied labels not clobbered on label/locale switch). Click delegation finds button = target.closest(".copy-code") and code = button?.closest(".code-card")?.querySelector("pre code") — both button instanceof HTMLButtonElement AND code inside .code-card required. Copies code.textContent via copyText (hooks/useCopy) then flash(): sets textContent to labels?.copied ?? t("copy.copied") + data-copied="true" on success, or failedCopyLabel (t("copy.failed")) with data-copied deleted on failure, resetting to copyLabel (labels?.copyCode ?? t("copy.idle")) after COPY_RESET_MS = 1600ms via per-button timers cleared on cleanup.',
  "demo.docsB.prBehLightbox":
    'Delegated lightbox gallery (mount-once effect on container click): ignores targets inside .deck-embed or inside any button; handles closest("img") or closest("[data-zjs-figure]") (rendered SVG figures like Mermaid). Collects items across all non-excluded "img, [data-zjs-figure]" in container: HTMLImageElement → { alt: node.alt, kind: "img", src: node.currentSrc || node.src } and SVG figure → { alt: aria-label, html: svg.outerHTML, kind: "svg" }. Calls event.preventDefault(), remembers lastTriggerRef and sets preview { items, index } rendering <LightboxViewer initialIndex items labels={labels?.lightbox} onClose={closePreview} /> (not portalled inside html div — rendered as sibling in fragment). closePreview focuses back the trigger (tabIndex = -1, focus({ preventScroll: true })) and clears preview.',
  "demo.docsB.prBehFallback":
    'Night reveal & failed-image doors: mountImageReveal(container, labels?.imageReveal ?? t("lightbox.reveal")) wires night-tier hover reveal chips (effect deps [labels?.imageReveal, t]); delegateImgFallback(container) (effect deps [html]) attaches CAPTURE-phase error listener (image error events do not bubble!), calls rearmSettledImage on existing imgs, measures dead img slot via offsetWidth/Height (or width/height attributes with inline style width) preserving computed margins, and swaps dead <img> via replaceWith a display:contents host mounting a fresh createRoot FailedImage tile (caption shown when measured height >= 96px CAPTION_MIN_HEIGHT, else rounded-field border) — skipping imgs with no parentNode (already swapped by outer door), and unmounting tile roots via unmountRootAsync on teardown.',
  "demo.docsB.prMatSummary":
    "Prose typography lives in tokens/prose.css under the .prose class (token-driven serif/sans/mono voices, ink hierarchy, mark em-bottom strip, kbd keycaps and code-card shells) — not class fragments and never glass behind reading text.",
  "demo.docsB.prRelMarkdown": "Markdown component for rendering a Markdown string rather than pre-compiled HTML.",
  "demo.docsB.prRelStreamdown": "Streamdown preset for streaming markdown answers in AI surfaces.",
  "demo.docsB.prRelReader": "Reader layout with measure/TOC for long-form Prose articles.",
  "demo.docsB.prRelFailedImage": "FailedImage tile swapped into article bodies for dead images.",
  "demo.docsB.fiWhen":
    "FailedImage is the static failure slot tile a dead image leaves behind — MEDIA_FAILED ground, glyph, optional alt caption and data-media-failed marker. It is NOT a load-aware <img> (for loading-aware src rendering use Image atom); pair with delegateImgFallback for non-React HTML images.",
  "demo.docsB.fiVarGlyph":
    'children custom glyph node — defaults to <ImageOff aria-hidden="true" className="size-6" /> (24px glyph; note Image atom\'s inline fallback uses size-4 while FailedImage tile defaults to size-6).',
  "demo.docsB.fiVarAria":
    'alt non-empty → role="img" aria-label={alt}; alt empty/omitted → aria-hidden={true} decorative (caption prints only when caption && alt both truthy).',
  "demo.docsB.fiPropAlt":
    'Dead image\'s alt string (default "") — names failure tile when non-empty, or makes tile decorative aria-hidden when empty.',
  "demo.docsB.fiPropCaption":
    'Show alt text under glyph flag (default false) — renders <span className="px-4 text-center text-xs">{alt}</span> below icon ONLY when caption && alt.',
  "demo.docsB.fiPropChildren":
    "Custom glyph content (ReactNode) — omitted/undefined uses default ImageOff size-6 icon (null renders nothing inside grid).",
  "demo.docsB.fiInheritClassStyle":
    "FailedImageProps also accepts className and style (CSSProperties): className merges via cn(MEDIA_FAILED, className) on the root <span> — caller MUST supply box dimensions (size-16 rounded-full, h-32 w-56 etc.) because MEDIA_FAILED itself carries no width or height!",
  "demo.docsB.fiBehStatic":
    "Pure stateless static markup: FailedImage renders ONE <span> directly with data-media-failed attribute and NEVER mounts an <img> or listens to error events itself. Render it directly when you ALREADY know the image failed, or via load-aware <Image> atom / delegateImgFallback when you need automatic detection.",
  "demo.docsB.fiBehDelegate":
    'Companion non-React door delegateImgFallback(container) from ./media (src/media/FailedImage.tsx, NOT a component): returns teardown () => void. Listens error in CAPTURE phase (addEventListener("error", onError, true) because img error doesn\'t bubble) + calls rearmSettledImage on existing container imgs. Measures slotOf(img) (offsetWidth/Height when >0, else width/height attributes scaled by inline style width, else null) and computed marginBottom/marginTop; replaces img with a display:contents <span> hosting a fresh createRoot mounting FailedImage with className cn("rounded-field border border-line", !slot && "px-4 py-8") and style aspectRatio/maxWidth/width/margins and caption = slot.height >= 96; skips imgs already detached (!img.parentNode). Teardown removes capture listener and calls unmountRootAsync on every mounted root.',
  "demo.docsB.fiMatSummary":
    "Failure tiles use recessed matte surface-2 MEDIA_FAILED ground with ink-3 glyph and optional 12px caption — calm placeholder surface, never red error boxes or broken-browser icon chrome.",
  "demo.docsB.fiMatFailed":
    "MEDIA_FAILED = grid place-items-center content-center gap-2 bg-surface-2 text-ink-3 — shared failure slot grid with 8px gap centering icon above caption.",
  "demo.docsB.fiMatFrag":
    "MEDIA_FAILED is imported by src/atoms/FailedImage/FailedImage.tsx (public barrel @hezhijie0327/zjdesign/media) from src/styles/fragments.ts.",
  "demo.docsB.fiRelImageAtom":
    "Load-aware Image atom that swaps to a failure face automatically on error (and supports hideOnError, graceMs).",
  "demo.docsB.fiRelFallbackMedia": "Image failure slot demo page showing failure handling in media compositions.",
  "demo.docsB.fiRelProgressive": "ProgressiveImage for progressive loading before failure handling.",
  "demo.docsB.fiRelProse":
    "Prose uses delegateImgFallback so build-time HTML images swap into FailedImage tiles automatically.",
  "demo.docsB.fiExTitle": "Avatar-disc and figure failure slots",
  "demo.docsB.fiExWhy":
    'Caller supplies geometry via className on MEDIA_FAILED: a 48px circle with custom glyph (decorative alt="") and a wide figure tile with caption and role="img".',
  "demo.docsB.vkWhen":
    "VirtualKeyboard is a floating (desktop) or bottom-sheet (mobile/narrow) on-screen keyboard that emits standard 8-byte USB HID boot-protocol keyboard reports through onReport. It is transport-decoupled: serial (ZJKVM WebSerial), WebSocket or demo echo belongs to the host.",
  "demo.docsB.vkVarFull":
    'variant="full" (default): main alphanumeric block + control/navigation cluster + numeric numpad — full desktop keyboard.',
  "demo.docsB.vkVarCompact":
    'variant="compact": main + control clusters without numpad (tenkeyless TKL) — narrower floating footprint.',
  "demo.docsB.vkVarNumpad":
    'variant="numpad": numeric keypad cluster only — compact keypad for PIN/quantity entry on remote machines.',
  "demo.docsB.vkVarMobile":
    "Mobile/narrow auto-adaptation: when mobile device (useIsMobile) OR viewport matches (max-width: 767px), switches from fixed glass window to SHEET bottom sheet with mobile symbol layers. Explicit `mobile={true}` instead renders the mobile layer UI as a CONTAINED INLINE phone-width preview (`MOBILE_PREVIEW_SHELL`: `relative mx-auto w-full max-w-[24rem] rounded-panel`, never viewport-fixed full width) — for demos and embedded previews; `mobile={false}` forces desktop floating chrome.",
  "demo.docsB.vkPropOnReport":
    "Required HID report sink (report: number[]) => void | Promise<void>. Receives an 8-byte boot-protocol report array per key/latch event — may be synchronous or async (VirtualKeyboard awaits it inside its internal sender).",
  "demo.docsB.vkPropVariant":
    'Cluster selection: "full" (default), "compact" (TKL without numpad) or "numpad". Changing variant re-renders different key set and resets roving focus index synchronously.',
  "demo.docsB.vkPropPosition":
    "Desktop floating position { x, y } in px (DragPos | null). Controlled when position !== undefined (note: position={null} IS controlled!). Uncontrolled only when omitted (undefined). Ignored in mobile SHEET mode.",
  "demo.docsB.vkPropOnPosChange":
    "Position persist callback (pos: DragPos) => void. REQUIRED in practice for controlled position: in controlled mode commitPos ONLY calls onPositionChange and never updates inner state.",
  "demo.docsB.vkPropLabels":
    'Optional VirtualKeyboardLabels { title?, close? }: title names the board role="group" aria-label (defaults to package keyboard catalog title); close labels the header close IconButton (defaults to t("keyboard.close")).',
  "demo.docsB.vkPropTopClearance":
    "Viewport-top clearance in px for position clamping (default 64) — pass sticky app bar height plus margin so window never hides under fixed header.",
  "demo.docsB.vkPropIsMac":
    "macOS target flag — swaps MX modifier legends and positions for macOS. When omitted (undefined) auto-detected via /Mac|iPhone|iPad/i.test(navigator.userAgent).",
  "demo.docsB.vkPropOnClose":
    "Close callback () => void: renders header close IconButton when supplied AND automatically enables Escape-to-close (closeOnEscape: Boolean(onClose) passed to useFloatingWindow).",
  "demo.docsB.vkPropClosing":
    "Exit-animation flag (default false) from host's useExitPresence: while true plays animate-glass-out, sets inert and pointer-events-none and pauses Escape close.",
  "demo.docsB.vkInheritNote":
    "VirtualKeyboardProps has NO className prop (window chrome is fixed GLASS_STRONG on desktop or SHEET on mobile). Adjust outer footprint via variant, and position via position/topClearance.",
  "demo.docsB.vkTypesDragPos": "Position shape shared with useDragPosition and FloatingTouchpad.",
  "demo.docsB.vkBehHid8":
    "HID report format (KeyboardReport in src/keyboard/keyboardReport.ts): 8-byte array [modifierByte, 0, key1..key6] — byte 0 modifier bitmask, byte 1 reserved 0, bytes 2–7 up to SIX simultaneous non-modifier keycodes (6-key rollover; keys beyond 6 are ignored, unknown codes with no keymap entry are skipped). Modifier bits accumulate/clear per modifier bit.",
  "demo.docsB.vkBehRelease":
    "Transport rule — forward BOTH press and release reports: keyDown/keyPress emits report with key pressed and keyUp/keyRelease emits updated report with key removed (releasing the last key emits all-zero [0,0,0,0,0,0,0,0]). If a host forwards only press reports, keys stay held down forever on the target machine. VirtualKeyboard never types into an HTML input — it only emits reports to your transport.",
  "demo.docsB.vkBehMobileSheet":
    'Responsive split source details: isMobile = mobile ?? (deviceMobile || narrow) (narrow matches "(max-width: 767px)"), and inlineMobile = mobile === true. Root div className is cn("z-90 select-none", isMobile ? (inlineMobile ? MOBILE_PREVIEW_SHELL : SHEET) : cn(GLASS_STRONG, "fixed flex max-w-[calc(100vw-1rem)] flex-col rounded-panel"), closing ? ... : "animate-glass-in") with inert={closing}, role="group", aria-label={title} and style={!isMobile ? windowStyle : undefined}. In any mobile mode useFloatingWindow enabled=false so no floating position/drag runs and mobile layer keys switch symbol layers (layer state MobileLayer) instead of sending HID; inlineMobile swaps the fixed inset-x-0 bottom-0 docking of SHEET for an inline centered max-w-[24rem] shell so embedded previews never stretch to viewport width or pin to page bottom.',
  "demo.docsB.vkBehPlacement":
    'Placement & clamp math (useFloatingWindow): useLayoutEffect on mount commits clampToViewport(saved ?? fresh) where fresh = { x: Math.round((innerWidth - offsetWidth) / 2), y: Math.max(8, innerHeight - offsetHeight - 48) } (bottom-center default). clampToViewport returns x = max(8, min(innerWidth - width - 8, pos.x)) and y = max(topClearance, min(innerHeight - height - 8, pos.y)). windowStyle while enabled = { left: pos?.x ?? -9999, top: pos?.y ?? -9999, opacity: pos ? 1 : 0 } — if controlled position is passed without a working onPositionChange, initial placement cannot commit and window stays parked invisible at -9999 / opacity 0! A window "resize" listener re-clamps current position into viewport.',
  "demo.docsB.vkBehDragInertia":
    "Header drag handle (cursor-grab touch-none active:cursor-grabbing, GripDots + EYEBROW title label): drives useDragPosition with inertia: true (bounded release momentum coast / friction glide that stops rAF when settled). shouldIgnore blocks non-left buttons (event.button !== 0), pointerdown starting inside ANY nested <button> (close button never drags the window!), missing pos or disabled floating placement. Moves commit clamped position and onEnd always emits final onPositionChange(posRef.current).",
  "demo.docsB.vkBehEscLatch":
    "Escape & modifiers overview: VirtualKeyboard passes closeOnEscape: Boolean(onClose) to useFloatingWindow — providing onClose opts into Escape close (document keydown listener active only when closeOnEscape && !closing && onClose; ignores event.defaultPrevented and never calls preventDefault itself — non-swallowing, so host layers that already handled Escape keep priority). Header close button renders ONLY when onClose is supplied (IconButton size='sm' className='size-8' label={close} with X size-4). Modifier latch semantics (one-shot latch on modifier tap, 5s timeout, release-on-combo, unmount/blur all-zero reset report) live in useModifierLatch — detailed in the next note. Default isMac reads navigator.userAgent (/Mac|iPhone|iPad/i) during render — mount on client.",
  "demo.docsB.vkBehLayoutSpace":
    'Layout reservation on host pages: because the desktop keyboard is position:fixed, it floats above document flow and does not push surrounding content down — reserve a stage band (Playground renders an aria-hidden h-[380px] spacer div) or place it in a dedicated overlay zone so it never covers its own controls/description. Playground\'s demo starts at variant "full" with controlled position centered near top 320 and displays hex bytes of last onReport in a MONO_CHIP badge.',
  "demo.docsB.vkMatSummary":
    "VirtualKeyboard is floating glass chrome above the desktop and a bottom SHEET on mobile — never matte paper content and never glass over reading prose except as an intentional on-screen peripheral window. Keys inside are physical Keycap shells.",
  "demo.docsB.vkMatGlass":
    "GLASS_STRONG shell on desktop floating window gives strong glass refraction, backdrop blur and pop shadow for a peripheral control window.",
  "demo.docsB.vkMatSheet":
    "SHEET fragment renders bottom sheet chrome anchored to viewport bottom for AUTO-detected mobile (<768px or mobile device); explicit mobile={true} uses inline MOBILE_PREVIEW_SHELL instead.",
  "demo.docsB.vkMatEyebrow":
    "EYEBROW label on the keyboard header (mono uppercase tracked label with GripDots drag affordance).",
  "demo.docsB.vkMatFrag":
    "GLASS_STRONG, SHEET and EYEBROW are all imported by VirtualKeyboard.tsx from src/styles/fragments.ts.",
  "demo.docsB.vkRelKeycap": "Physical sculpted keycap button rendered for every key on this board.",
  "demo.docsB.vkRelTouchpad": "Pointer gesture surface paired with VirtualKeyboard for remote KVM input.",
  "demo.docsB.vkRelFloatingTouchpad":
    "Draggable glass window housing a bare Touchpad for pointer control beside the keyboard.",
  "demo.docsB.vkRelKbd": "Passive matte Kbd keycap hint atom — visual shortcut label only, never sends HID reports.",
  "demo.docsB.kcWhen":
    "Keycap is the physical sculpted PBT-style HID keycap primitive inside VirtualKeyboard — an interactive hardware-like button with 2px key travel, spring return and dual-OS legends. Use passive Kbd instead for non-interactive shortcut hints.",
  "demo.docsB.kcVarLegends":
    "Dual legends: modifier caps print symbol + short name stack (Mac vs Win by board.isMac / isMobile); shifted letter pairs stack shift glyph over base glyph; upperActive/capsOn flips letter case.",
  "demo.docsB.kcVarHeld":
    "Pressed visual state comes from board.pressed (and CapsLock && capsOn) — NOT internal state. Keycap tells board via onPress/onRelease and host updates pressed Set.",
  "demo.docsB.kcVarMac":
    "isMac and isMobile on board control modifier symbol ordering and compact mobile legend typography (font-sans on mobile vs font-mono on desktop).",
  "demo.docsB.kcPropK":
    'Key descriptor VKey { code, label, width?, shift?, shifted?, layer?, icon? }: code is physical key code (e.g. "KeyQ", "ShiftLeft") used for pressed Set membership and HID mapping; label base legend; width in key units (default 1 unit geometry when omitted); shift shifted glyph; shifted mobile auto-shift tap flag; layer mobile layer-switch marker (never sends HID); icon optional Lucide icon.',
  "demo.docsB.kcPropBoard":
    "Shared board state & callbacks KeycapBoard: { isMac, isMobile, pressed: Set<string>, capsOn, upperActive, onPress(key), onRelease(key) }. All fields required on the board object.",
  "demo.docsB.kcPropExtraClass":
    "Extra Tailwind classes merged LAST on the keycap <button> via cn() — KeycapProps has NO className prop, use extraClass for custom skin/layout classes (e.g. KEYCAP_SPECIAL / KEYCAP_ACTION).",
  "demo.docsB.kcPropFullHeight":
    'When truthy sets inline style height: "auto", minHeight: "100%" so cap fills spanning grid rows/cells instead of fixed 40px h-10 height.',
  "demo.docsB.kcPropSkipWidth":
    "When truthy sets inline minWidth: 0 (removes key.width * 2rem minimum width floor) for tight mobile grids.",
  "demo.docsB.kcPropGrow":
    'When truthy sets inline flex: "(key.width ?? 1) 1 0%" and minWidth: 0 so caps distribute proportionally in a flex row.',
  "demo.docsB.kcPropTabIndex":
    "Explicit tabIndex number passed to <button tabIndex={tabIndex}> — VirtualKeyboard supplies roving tabIndex (0 on focused key, -1 on others); omit for native button tab stop.",
  "demo.docsB.kcPropOnFocus":
    "Optional focus callback () => void on the physical <button> (used by VirtualKeyboard to sync roving focus index).",
  "demo.docsB.kcInheritRef":
    "Root element is the physical <button> itself with NO wrapper (KeycapProps has no className prop — pass extraClass instead). ./keyboard also exports three reusable cap-skin string recipes: KEYCAP_SHELL (base physical cap classes), KEYCAP_SPECIAL (matte surface-2 mobile layer-switch cap) and KEYCAP_ACTION (accent-soft action cap like Enter).",
  "demo.docsB.kcBehDom":
    "Physical shell: renders raw <button type='button' ref={ref}> (the registered Q2 raw-button exception for HID keycap). Base KEYCAP_SHELL: h-10 (40px cap height) min-w-9 (36px min-width floor) rounded-md border border-line bg-surface px-1 text-ink leading-none whitespace-nowrap shadow-keycap, transition on background/border/color/transform/box-shadow with dur-base ease-spring (spring return), select-none touch-none, hover border-accent-strong/45 bg-paper and data-pressed: variants (data-pressed:translate-y-[2px] data-pressed:dur-press data-pressed:shadow-keycap-held). Typography: font-sans everywhere (sans-serif keycap legends, uniform regular weight); stacked (shifted symbol pairs on desktop) adds KEYCAP_STACK (flex-col gap-1). Inline style (deliberately inline because unlayered CSS min-width would beat the min-w-0 utility): if skipWidth → minWidth: 0; else if key.width (truthy — note key.width 0 is falsy!) → minWidth: {key.width * 2}rem (2rem = 32px per key unit at default root font); else minWidth omitted. grow adds flex: {key.width ?? 1} 1 0% and minWidth: 0; fullHeight adds height: 'auto' and minHeight: '100%'.",
  "demo.docsB.kcBehHeld":
    "Held state and visual travel: held = board.pressed.has(key.code) || (key.code === 'CapsLock' && board.capsOn). Sets data-pressed={held || undefined} (attribute present only while held) and merges KEYCAP_HELD (private recipe: 'border-accent-strong bg-accent-strong text-accent-contrast hover:border-accent-strong hover:bg-accent-strong hover:text-accent-contrast translate-y-[2px] dur-press shadow-keycap-held' — its hover: classes pin the amber fill on hover so KEYCAP_SHELL's hover:bg-paper cannot put dark paper behind dark --accent-contrast text when a latched/CapsLock cap is hovered) on top of KEYCAP_SHELL — cap physically drops 2px into solid amber stamp with tight pressed lip shadow and contrasting ink text (held legend sub-spans switch from text-ink-3 to text-accent-contrast). Remember: Keycap does NOT add to board.pressed itself; host must add key.code in onPress and remove it in onRelease.",
  "demo.docsB.kcBehChannel":
    'Anti-double-fire / anti-stick channel guard (heldChannelRef: "pointer" | "keyboard" | null): pressFrom(channel) returns early if another channel already holds the cap; releaseFrom(channel) releases ONLY if that exact channel holds it — touching and pressing Enter simultaneously never double-fires onPress or releases each other early. onBlur releases the active channel so losing focus never leaves a key stuck down on a remote machine.',
  "demo.docsB.kcBehPointer":
    'Pointer rules: onPointerDown calls event.preventDefault() then focuses cap with focus({ preventScroll: true }) (tapping keycap never scrolls page) then pressFrom("pointer"); onPointerUp/onPointerCancel release pointer channel; onPointerLeave releases ONLY non-modifier keys (if (!isModifier(key.code)) releaseFrom("pointer")) — sliding finger off a held Shift/Ctrl modifier cap keeps modifier pressed; onContextMenu preventDefault.',
  "demo.docsB.kcBehKeyboard":
    "Keyboard rules on focused cap: Enter or Space (' ') onKeyDown calls event.preventDefault() + event.stopPropagation() and ignores event.repeat (holding Enter never auto-repeats onPress!) then pressFrom('keyboard'); onKeyUp ALSO calls preventDefault() + stopPropagation() then releaseFrom('keyboard'). onBlur releases whichever channel (pointer OR keyboard) currently holds heldChannelRef — losing focus never leaves a key stuck down on the remote machine.",
  "demo.docsB.kcBehLegendsK":
    "Legends, aria-label and K helper: K(code, label?, width?, shift?) returns { code, label: label ?? code, width, shift }. Inside Keycap, key = macModifierOrder(rawKey, isMac); primary = key.label || key.code (so K('Space', '', 6) renders a visually BLANK spacebar while aria-label falls back to code 'Space'). The pure capFace helper picks a visual plan by board.isMobile / board.isMac / board.upperActive (letter case), while aria-label is always plain text: shifted symbol pairs (!isMobile && key.shift) render two text-xs rows first (key.shift over key.label, inactive row dimmed); mobile narrow caps render size-4.5 vector icons on action/modifier keys (ChevronUp for Mac ControlLeft, Option/Command for Mac modifier legends, ArrowBigUp for Shift, Delete for Backspace, CornerDownLeft for Enter/NumpadEnter, fallback key.icon) and mobile-label text for other keys (letters flip case with upperActive). Desktop letters are centered lowercase by default and flip to uppercase only while Shift is latched or CapsLock is on (board.upperActive, rendered on the same text-sm text face so font size never changes with case; aria-label stays lowercase primary); F1–F12 also use that text-sm text face; lowercase left-center action words esc/tab/caps lock/shift/backspace (aria-label Backspace)/enter (aria-label Enter) on one start line (justify-start + paddingInlineStart 0.5rem, vertically centered by items-center; NumpadEnter renders centered 'enter' (`word-center` at text-chip) with aria-label Enter); and MX Keys dual-zone modifier caps — two zones split by a tall h-5 hairline divider with gap-1 and the ACTIVE platform zone first (Mac zone = size-2.5 Option/Command icon stacked above a text-micro opt/cmd word, Win zone = text-micro start/alt/ctrl word; ControlLeft = plain ctrl text, so narrow 1.35u modifier caps keep ≥2px side/vertical air), with single-platform aria-labels (Win / ⌥ Opt / ⌘ Cmd / Alt etc.). Desktop font sizes are fixed by key role, never by string length: `text` face (A–Z letters and F1–F12 — F-keys return the exact same `text` face so F10–F12 never shrink) and numpad digits/symbols (`label` face) render `text-sm font-normal leading-none`; every word legend (`word-left` for esc/tab/caps lock/shift/enter/ctrl, centered `word-center` for backspace — MX Keys centers backspace — plus prtsc/scrlk/pause/ins/home/pgup/del/end/pgdn/num/fn and numpad enter) renders `text-chip font-normal leading-none` (11px token, one size that fits backspace's 1.6u cap and 1u numpad enter alike); only dual-zone subwords stay `text-micro` so narrow modifier zones fit with side air; Space stays blank. ./keyboard exports ROWS, NUMPAD, CONTROL_KEYS, ARROWS, MODIFIER_LEGENDS, MAC_LABELS_COMPACT, macModifierOrder and useModifierLatch too.",
  "demo.docsB.kcRelKeyboard":
    "Full VirtualKeyboard board that composes Keycap rows with modifier latch and HID reports.",
  "demo.docsB.kcRelKbd":
    "Passive Kbd keycap hint for static shortcut documentation — zero pointer/key handlers and no 2px travel.",
  "demo.docsB.kcRelButton":
    "General family Button atom for UI actions (Keycap is specialized physical hardware keycap).",
  "demo.docsB.kcExHeldTitle": "Interactive keycap board with live pressed state",
  "demo.docsB.kcExHeldWhy":
    "Host holds pressed Set in useState and updates it from board.onPress/onRelease so clicking/tapping caps lights KEYCAP_HELD and drops 2px — KeyW starts held.",
  "demo.docsB.kcExMacTitle": "Mac modifier legends and CapsLock capsOn",
  "demo.docsB.kcExMacWhy":
    "board.isMac + board.capsOn + upperActive switches Mac modifier legends and uppercase letters while CapsLock itself renders held via capsOn without pressed membership.",
  "demo.docsB.tpadWhen":
    "Touchpad is a laptop-style relative pointer gesture surface — drag moves cursor with left button down, tap left-clicks, two-finger vertical drag scrolls and 800ms long-press right-clicks — emitting typed TouchpadEvent callbacks to your transport.",
  "demo.docsB.tpadVarGlass":
    'bare={false} (default): outer GLASS floating glass panel shell with role="group" — standalone trackpad widget.',
  "demo.docsB.tpadVarBare":
    'bare={true}: opaque recessed bg-surface-2 matte tray without outer role="group" — for embedding inside an existing glass window like FloatingTouchpad (never glass-on-glass).',
  "demo.docsB.tpadVarClickBar":
    "clickBar={true} (default) draws physical left/right click bar buttons under the h-44 pad surface; clickBar={false} hides the bar.",
  "demo.docsB.tpadPropOnMouse":
    "Required gesture event sink (event: TouchpadEvent) => void — receives move {dx,dy}, button {button,down} and wheel {deltaY} events. Host owns pointer transport.",
  "demo.docsB.tpadPropLabels":
    'Optional TouchpadLabels { title?, leftClick?, rightClick? }: title labels outer group (when !bare) and inner role="application" pad (default t("touchpad.title")); leftClick/rightClick label physical click-bar buttons (defaults t("touchpad.left") / t("touchpad.right")).',
  "demo.docsB.tpadPropWheelInterval":
    "Minimum milliseconds between two-finger wheel reports (default 50) — two-finger scroll events faster than this interval are skipped.",
  "demo.docsB.tpadPropWheelDirection":
    "Wheel sign multiplier (default 1): +1 means dragging finger down scrolls down; pass -1 for natural/reverse scrolling. Multiplies the ±1 direction unit.",
  "demo.docsB.tpadPropClickBar":
    "Render physical left/right click buttons below surface (default true) — when true two ClickBarButton buttons separated by vertical Divider emit button 0 and button 2 press/release.",
  "demo.docsB.tpadPropBare":
    'Embedding flag (default false): true removes outer GLASS glass and role="group" and draws rounded-card border bg-surface-2 p-1.5 shadow-pressed matte tray — inner role="application" pad aria-label remains.',
  "demo.docsB.tpadInheritClass":
    "className merges onto the OUTER wrapper div (GLASS rounded-panel shell or bare rounded-card tray) after its shell classes.",
  "demo.docsB.tpadBehEvents":
    'TouchpadEvent union (exported from ./touchpad): { type: "move"; dx: number; dy: number } (relative per-step deltas from lastPos, never cumulative from touch start) | { type: "button"; button: 0 | 1 | 2; down: boolean } (W3C button numbers: 0 left, 1 middle, 2 right — gestures/clickBar synthesize 0 and 2) | { type: "wheel"; deltaY: number }. Pure recognizer createTouchpadHandlers(state, options) and TOUCHPAD_THRESHOLDS are exported from ./touchpad for non-React reuse.',
  "demo.docsB.tpadBehThresholds":
    "Exact TOUCHPAD_THRESHOLDS constants: TAP = 8 (px travel under which a press can count as a tap), DRAG = 10 (px travel that starts a drag), VELOCITY = 0.3 (px/ms — fast movement starts drag when distance > TAP && velocity > VELOCITY), LONG_PRESS = 800 (ms hold for right click). Combined drag start rule: distance > 10 OR (distance > 8 && velocity > 0.3). Move {dx,dy} events are emitted ONLY while isDragging or isLongPress, so tiny finger jitter before a click never moves the remote cursor.",
  "demo.docsB.tpadBehTapDrag":
    "Tap vs drag event sequences: clean tap (!hasMoved && !isLongPress && pressedButton === null) emits button { button: 0, down: true } on pointerup followed by button { button: 0, down: false } after a 50ms setTimeout (two separate events 50ms apart!). Drag start (when !isDragging && !isLongPress && pressedButton === null) sets isDragging=true and emits button { button: 0, down: true } (left button held down) before subsequent move steps; release calls releaseHeld() to emit matching button up.",
  "demo.docsB.tpadBehLongPress":
    'Long-press right click: 800ms timer sets isLongPress=true, pressedButton=2, calls navigator.vibrate?.(50) (50ms haptic vibration tick on supported devices) and emits { type: "button", button: 2, down: true }; finger moves during long press emit relative move deltas and release emits button 2 up via releaseHeld. Surface onContextMenu is preventDefault so browser context menu never opens over pad.',
  "demo.docsB.tpadBehWheel":
    "Two-finger wheel direction units (NOT pixels!) + physical wheel over pad: (a) Two-finger scroll — second finger pointerdown pushes pointerIds, calls clearLongPress() and releaseHeld() (ends any left drag cleanly by emitting button 0 up!), sets scrollPointerId to second finger. Moves on scrollPointerId emit { type: 'wheel', deltaY } ONLY when now - lastScrollTime >= wheelInterval (default 50ms throttle) AND e.clientY !== lastScrollY, where deltaY = (e.clientY - lastScrollY > 0 ? 1 : -1) * wheelDirection — quantized ±1 direction steps scaled by wheelDirection, never raw pixel distance! When scroll pointer lifts, recognizer sets scrollPointerId=null AND pointerIds=[] and resetGesture() — remaining finger must lift and re-press for a fresh gesture (no jump from leftover finger). (b) Physical mouse wheel / trackpad scroll over the pad ALSO scrolls the remote machine: Touchpad attaches a NON-PASSIVE native listener pad.addEventListener('wheel', onWheel, { passive: false }) (because React's onWheel is passive) calling e.preventDefault() (page never scrolls!) and handlers.handleWheel(e.deltaY) which emits deltaY = (deltaY > 0 ? 1 : -1) * wheelDirection (note deltaY === 0 yields -1 * wheelDirection). Host multiplies ±1 by its own HID wheel step.",
  "demo.docsB.tpadBehDomKeys":
    "Surface DOM & keyboard control: inner pad is <Button variant='bare' role='application' aria-label={title} tabIndex={0}> (role='application', NOT button role!) with classes 'relative h-44 w-full touch-none select-none bg-surface-2 cursor-grab outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/35' and a decorative center dot (size-1.5 bg-line). Keyboard on focused pad: ArrowLeft/Right/Up/Down emit { type: 'move', dx, dy } of step = event.shiftKey ? 24 : 8 px (preventDefault); Enter or Space emits button { button: 0, down: true } on keydown (guarded by padKeyRef and !event.repeat) and button 0 down:false on keyup; onBlur releases held keyboard button (if padKeyRef) and calls handlers.handlePointerCancel() (cancels drag/long-press and releases held pointer button). Recognizer lifecycle: handlers = useMemo(() => createTouchpadHandlers(stateRef.current, { onEvent: e => onMouseRef.current(e), wheelInterval, wheelDirection }), [wheelInterval, wheelDirection]) — onMouse is read through onMouseRef.current so inline host callbacks never rebuild recognizer or wipe in-flight gesture state; unmount cleanup calls handlers.cleanup() which clears pending long-press timer.",
  "demo.docsB.tpadMatSummary":
    "Touchpad material obeys the glass-on-glass ban: standalone Touchpad sits in a GLASS floating chrome shell around an opaque bg-surface-2 matte pad tray; bare Touchpad forgoes glass for a matte bg-surface-2 rounded-card tray with shadow-pressed inset feel.",
  "demo.docsB.tpadMatGlass":
    "GLASS fragment (glass background + glass-optics + backdrop-blur-glass + shadow-glass) on outer rounded-panel p-2 wrapper when bare=false.",
  "demo.docsB.tpadMatBare":
    'bare=true tray classes: "rounded-card border border-line bg-surface-2 p-1.5 select-none shadow-pressed" — opaque recessed surface, zero backdrop blur.',
  "demo.docsB.tpadMatFrag": "GLASS is imported by Touchpad.tsx from src/styles/fragments.ts.",
  "demo.docsB.tpadRelKeyboard": "VirtualKeyboard pairs with Touchpad for full remote keyboard + pointer input.",
  "demo.docsB.tpadRelFloating": "Draggable glass window that wraps Touchpad with bare={true} inside.",
  "demo.docsB.tpadRelKeycap": "Physical HID Keycap for keyboard key surfaces.",
  "demo.docsB.tpadExTitle": "Bare natural-scroll trackpad with live event log",
  "demo.docsB.tpadExWhy":
    "bare={true} matte tray inside a borderless card wrapper with wheelDirection={-1} natural scrolling and onMouse appending emitted TouchpadEvent JSON to a rolling log below.",
  "demo.docsB.kcPropRef":
    "Optional React ref (Ref<HTMLButtonElement>) attached directly to the keycap <button> element — used by VirtualKeyboard to collect button nodes for arrow-key focus navigation.",
  "demo.docsB.vkBehLatchMachine":
    "Exact useModifierLatch state machine (internal to VirtualKeyboard and also exported from ./keyboard): (1) isModifier(code) = code in ModifierMap (only Control/Shift/Alt/Meta Left+Right — CapsLock is NOT a modifier, its HID keycode is 0x39). Modifier press when unlatched adds to latchedRef + visualPress + sends keyDown(mod); pressing an ALREADY latched modifier removes it and sends keyUp(mod) alone; keyRelease on a modifier is a no-op so modifier stays latched after finger lift. (2) Normal key keyPress sends optional ShiftLeft keyDown when key.shifted (mobile US shifted glyph), then keyDown(code) (KeyboardReport merges held modifier bit + keycode in one 8-byte report); keyRelease sends keyUp(code) then releases EVERY latched modifier one by one (keyUp(mod) each) and disarms timer. CapsLock follows this normal-key branch: sends keycode 0x39 down/up to target and flips local capsOn mirror on keyRelease. (3) Anti-stuck 5s timeout: armReleaseTimer resets a 5000ms timer on every modifier latch — if no normal key completes the combo within 5s, all latched modifiers get keyUp and visual release. (4) Unmount & window blur guards: mount-scoped unmount cleanup calls releaseAll({ caps: true }) (KeyboardReport.reset() sends all-zero report + clears latched and capsOn); window 'blur' event calls releaseAll({ visuals: true }) (sends all-zero report + clears latched/pressed visuals, keeps capsOn). (5) Mobile non-base layer auto-return: when isMobile && layer !== 'base', keyPress immediately sends keyUp(code) (+ reversed ShiftLeft up for shifted keys), visualRelease and toBase() inside keyPress — switching layer unmounts the key button so a later pointerup would land nowhere and stick the key down. Callback stability: onReport is read via onReportRef so inline host arrows never re-run mount-scoped release effects.",
  "demo.docsB.vkBehRovingKeys":
    "Board-level roving focus (VirtualKeyboard root onKeyDown): every rendered Keycap gets tabIndex={rovingIdx === idx ? 0 : -1} (ONE Tab stop for the whole keyboard) and onFocus={() => setRovingIdx(idx)}. ArrowRight/ArrowLeft move ±1 clamped to [0, len-1] (no wrap); ArrowDown/ArrowUp use verticalNeighbor geometric matching (picks key in adjacent row with closest center-X within rowDelta threshold; jsdom no-rect fallback uses row stride 4); Home → 0, End → last. Handled navigation keys call event.preventDefault() + event.stopPropagation() then setRovingIdx(next) and els[next]?.focus(). Changing shapeKey ({String(isMobile)}-{variant}-{layer}) resets rovingIdx to 0 synchronously during render (derived state). Enter/Space press-release on a focused Keycap is handled inside Keycap itself (not root).",
  "demo.docsB.vkBehDesktopTray":
    "Desktop unified MX Keys unit grid inside glass shell: wrapper px-3 pt-1.5 pb-3 contains an opaque recessed matte tray (overflow-x-auto rounded-card border border-line bg-surface-2 p-2.5 shadow-pressed — solid key bed inside glass chassis; on windows narrower than the board it scrolls horizontally inside the tray while the panel stays within max-w-[calc(100vw-1rem)]). Inside one relative stage every desktop Keycap sits in an absolute flex wrapper (left/top/width/height in inline px, Keycap w-full fullHeight skipWidth) on ONE shared MX Keys grid from layouts.ts DESKTOP_LAYOUT: DESKTOP_U_PITCH = DESKTOP_ROW_PITCH = 46px slot pitch, DESKTOP_KEY_HEIGHT = 40px cap height, DESKTOP_KEY_GAP = 6px gap, so 1u caps render 40×40px square (cap left = u*46, width = w*46-6). Main rows use ROWS widths via prefix sum from u=0: row 0 esc 1.75u + F1–F12 1u; row 1 13×1u + backspace 1.6u; row 2 tab 1.5u + 12×1u + \\ 1.1u; row 3 caps lock 1.75u + 11×1u + enter 1.85u; row 4 left shift 2.25u + 10×1u + right shift 2.35u (backspace/\\/enter/right shift right edges all meet at 14.6u); row 5 ctrl 1.5u, opt|start (MetaLeft pos) 1.35u, cmd|alt (AltLeft pos) 1.45u, Space 6.2u (left edge aligned with C at 4.3u), then three keys right of Space — cmd|alt (AltRight) 1.4u, fn (K(\"Fn\", \"fn\", 1.4): anchors MX Keys bottom-row geometry; KeyboardReport has no Fn keycode in boot HID so it emits no keycode byte for Fn), opt|ctrl (ControlRight) 1.3u (all main-block right edges including bottom opt|ctrl land flush at 14.6u, and nav/arrow left edges share u = 14.85u). Nav/arrows share one 3-column grid (DESKTOP_NAV_COL_U = [14.85, 15.82, 16.79], DESKTOP_NAV_COL_W = 0.97): row 0 prtsc/scrlk/pause (above ins/home/pgup; desktop CONTROL_KEYS and NumLock use lowercase labels matching esc/tab/fn), row 1 ins/home/pgup, row 2 del/end/pgdn, ↑ in col 2 row 4 directly above ↓, ← ↓ → in cols 1–3 row 5. Numpad sits on 4 columns DESKTOP_NP_COL_U = [17.9, 18.87, 19.84, 20.81] (DESKTOP_NP_COL_W = 0.97) on rows 1–5: Num row aligns with number row, 7 row with tab row, 1 row with shift row (aligned with ↑), 0 row with bottom row; + and NumpadEnter span 2 rows (rowSpan 2, height 86px, tallTop adds items-start pt-2.5), Numpad0 spans 2 numpad columns (w = 2*0.97 = 1.94). Items sort row-major by (row, u) for DOM and roving tabindex; ArrowLeft/Right move ±1 in that order, ArrowUp/Down use verticalNeighbor geometric matching, shapeKey resets rovingIdx. Variants: full = main + nav + numpad, compact = main + nav only, numpad = numpad cluster only shifted to its own u=0 / row=0 origin. Mobile (isMobile) tray: rounded-card border bg-surface-2 p-1.5 shadow-pressed — variant 'numpad' renders MOBILE_PAD 3-col grid (h-11 caps) plus a full-width close Button (KEYCAP_SHELL + KEYCAP_ACTION) when onClose is passed; other variants render MOBILE_BASE / MOBILE_FN / MOBILE_NUM / MOBILE_SYM rows (layer-switch keys with k.layer render <Button variant='bare'> with KEYCAP_SHELL + KEYCAP_SPECIAL that call setLayer(k.layer) and NEVER send HID; regular keys render Keycap h-11 flex-1 skipWidth), bottom toggle row has 123/ABC (aria-pressed on num/sym), Fn (aria-pressed on fn), Space (flex-[4.2], label '') and accent Enter (KEYCAP_ACTION, flex-[2]).",
  "demo.docsB.ftWhen":
    "FloatingTouchpad wraps a bare (glass-free, recessed matte) Touchpad inside ONE draggable GLASS_STRONG floating window with a grip header and optional close button — for remote pointer control panels that sit above page content without glass-on-glass blur stacking.",
  "demo.docsB.ftVarWindow":
    "Always a fixed floating window: root has fixed z-90 w-80 (320px wide) max-w-[calc(100vw-1rem)] rounded-panel — unlike VirtualKeyboard it NEVER switches to a mobile bottom SHEET on narrow screens; width simply caps at 100vw - 16px and position clamps to viewport.",
  "demo.docsB.ftVarBare":
    "Inner Touchpad is hardcoded bare={true}: outer window is the single glass layer (exactly one .backdrop-blur-glass and one role=group in the whole widget), and the inner trackpad bed is an opaque bg-surface-2 shadow-pressed matte tray.",
  "demo.docsB.ftVarEscape":
    "closeOnEscape defaults to FALSE (opt-in — deliberately different from VirtualKeyboard which opts in automatically when onClose is set) so global hotkeys and embedded hosts never collide; also requires onClose to be supplied.",
  "demo.docsB.ftPropOnMouse":
    "Required gesture event sink (event: TouchpadEvent) => void forwarded straight to inner Touchpad — receives move {dx,dy}, button {button,down} and wheel {deltaY} events. Host owns transport and cursor accumulation.",
  "demo.docsB.ftPropPosition":
    "Desktop floating position { x, y } px (DragPos | null). Controlled when position !== undefined — passing position={null} IS controlled. Omit (undefined) for uncontrolled bottom-center auto placement.",
  "demo.docsB.ftPropOnPositionChange":
    "Position persist callback (pos: DragPos) => void — required in practice with controlled position: commitPos in controlled mode ONLY calls onPositionChange and never updates inner state.",
  "demo.docsB.ftPropLabels":
    "Optional FloatingTouchpadLabels { title?, close? }: title labels outer window group + header eyebrow AND inner Touchpad pad aria-label; close labels header close IconButton (default title = t('touchpad.title'), close = t('keyboard.close')). Only { title } is passed to inner Touchpad labels — inner leftClick/rightClick click-bar labels always use Touchpad's own catalog defaults.",
  "demo.docsB.ftPropTopClearance":
    "Viewport-top clamp clearance in px (default 64) — pass sticky header height + margin so window never slides under fixed top chrome (Playground passes 80).",
  "demo.docsB.ftPropOnClose":
    "Close callback () => void: renders header close IconButton (X glyph) when supplied and is the action invoked by Escape when closeOnEscape is true. Does NOT unmount FloatingTouchpad by itself — host flips its open state.",
  "demo.docsB.ftPropWheelDirection":
    "Wheel delta sign forwarded to inner Touchpad (+1 = dragging down scrolls down). Prop default is undefined which triggers Touchpad's own default of 1; pass -1 for natural scrolling.",
  "demo.docsB.ftPropWheelInterval":
    "Minimum ms between two-finger wheel reports forwarded to inner Touchpad — prop default undefined falls back to Touchpad's default 50ms throttle.",
  "demo.docsB.ftPropClosing":
    "Exit phase flag from host's useExitPresence (default false): sets animate-glass-out, pointer-events-none and inert on root and pauses Escape close while exit animation plays.",
  "demo.docsB.ftPropCloseOnEscape":
    "Opt-in Escape-to-close (default false): document keydown listener active only when closeOnEscape && !closing && onClose. Ignores event.defaultPrevented (already-handled Escape never double-fires) and does not call preventDefault itself.",
  "demo.docsB.ftInheritNoClass":
    "FloatingTouchpadProps has NO className prop (unlike bare Touchpad which has className): outer window classes are fixed by the component (w-80 max-w-[calc(100vw-1rem)] GLASS_STRONG rounded-panel). Customize placement via position/topClearance and labels via labels — wrap or style host-side layout around where it is mounted if needed.",
  "demo.docsB.ftBehHostExit":
    "Host-owned mount & exit lifecycle: FloatingTouchpad has NO internal open state, NO portal and NO built-in unmount timer — it returns its fixed-position div directly in place in the React tree. The host MUST own open state + useExitPresence(open) and mount conditionally: const { render, closing } = useExitPresence(open); render {render ? <FloatingTouchpad closing={closing} onClose={() => setOpen(false)} ... /> : null}. On open=false, useExitPresence keeps rendering with closing=true for the exit animation window before flipping render=false and unmounting. Because there is NO createPortal, the fixed div lives inside its parent DOM subtree (with z-90 above page content).",
  "demo.docsB.ftBehPlacement":
    "Position & clamping (useFloatingWindow enabled: true ALWAYS — even on mobile, unlike VirtualKeyboard — and inertia: true): uncontrolled innerPos starts null, so pre-layout windowStyle = { left: -9999, top: -9999, opacity: 0 } hides it offscreen; useLayoutEffect then measures offsetWidth/Height and commits clampToViewport(saved ?? { x: round((innerWidth - width)/2), y: max(8, innerHeight - height - 48) }) before browser paint (opacity flips to 1 at bottom-center). Controlled position (including position={null}) without a working onPositionChange leaves pos null/uncommitted and windowStyle stranded at left/top -9999 opacity 0 — always wire both or omit both. clampToViewport keeps x within [8, innerWidth - width - 8] and y within [topClearance, innerHeight - height - 8]; a window resize listener re-clamps current pos. Header drag uses useDragPosition inertia: bounded release coast (friction glide) with rAF stopping when settled; shouldIgnore blocks non-left buttons (event.button !== 0), pointerdown inside any nested <button> (close button never drags window) and !posRef.current.",
  "demo.docsB.ftBehEscapeClose":
    "Close affordances exact wiring: (1) Header close IconButton rendered ONLY when onClose is truthy — <IconButton label={close} onClick={onClose} className='size-8' size='sm'><X aria-hidden='true' className='size-4' /></IconButton>. (2) Escape document keydown effect guard: if (!closeOnEscape || closing || !onClose) return — so closeOnEscape=true with NO onClose registers ZERO listeners. When active, handler ignores event.key !== 'Escape' and event.defaultPrevented, then calls onClose() without preventDefault(). Playground's FloatingTouchpadShowcaseDemo defaults closeOnEscape=true via a Switch and uses useExitPresence so clicking close or pressing Escape plays glass-out before unmount.",
  "demo.docsB.ftBehDomInner":
    "Exact DOM & forwarded props: root <div ref={panelRef} role='group' aria-label={title} inert={closing} style={windowStyle} className={cn('fixed z-90 w-80 max-w-[calc(100vw-1rem)] rounded-panel select-none', GLASS_STRONG, closing ? 'animate-glass-out pointer-events-none' : 'animate-glass-in')}> → header div ('flex cursor-grab touch-none items-center justify-between px-4 pt-2.5 active:cursor-grabbing', onPointerDown={onHeaderPointerDown}) with <p className={cn(EYEBROW, 'flex items-center gap-2')}> (GripDots inside aria-hidden span + title) and optional close IconButton → body wrapper 'px-3 pt-1.5 pb-3' containing <Touchpad bare wheelDirection={wheelDirection} wheelInterval={wheelInterval} onMouse={onMouse} labels={{ title }} />. Because clickBar is NOT passed to inner Touchpad, inner clickBar defaults to true — the physical left/right click bar (Button 0 and Button 2 with vertical Divider) ALWAYS renders inside FloatingTouchpad and cannot be hidden via FloatingTouchpad props.",
  "demo.docsB.ftBehEventsHost":
    "Event & transport contract: every TouchpadEvent from the inner Touchpad is forwarded unchanged to onMouse — move { type: 'move', dx, dy } (per-step relative pixel deltas while dragging or long-pressing, plus keyboard arrow steps of 8px / 24px with Shift), button { type: 'button', button: 0 | 2, down } (tap left 0 after 50ms down/up gap, drag holds button 0 down, 800ms long-press right 2 with haptic vibrate(50), click-bar buttons 0 and 2), and wheel { type: 'wheel', deltaY } (quantized +1/-1 times wheelDirection). Host maps them to its own HID mouse reports and accumulates dx/dy itself (Playground's FloatingTouchpadDemo integrates dx/dy into a virtual cursor x/y badge starting at 320,240 and keeps the newest 12 human-readable log lines).",
  "demo.docsB.ftMatSummary":
    "FloatingTouchpad is floating control chrome above content: ONE strong glass GLASS_STRONG rounded-panel shell (glass-optics refraction + backdrop blur + pop shadow) around an opaque bg-surface-2 shadow-pressed recessed matte pad tray — glass over matte is intentional (control well inside chrome), while glass-on-glass is forbidden and never used. Peripheral chrome never uses paper or tape.",
  "demo.docsB.ftMatGlass":
    "GLASS_STRONG on outer fixed window gives bg-glass-strong, glass-optics, backdrop-blur-glass, backdrop-saturate-125 and shadow-glass — one strong glass surface only.",
  "demo.docsB.ftMatEyebrow":
    "EYEBROW mono tracked header title style paired with GripDots grip indicator (text-ink-3).",
  "demo.docsB.ftMatFrag":
    "GLASS_STRONG and EYEBROW are imported by FloatingTouchpad.tsx from src/styles/fragments.ts; the inner Touchpad uses bare mode without importing GLASS.",
  "demo.docsB.ftRelTouchpad":
    "Bare / standalone Touchpad gesture surface and gesture thresholds used inside FloatingTouchpad.",
  "demo.docsB.ftRelKeyboard":
    "Companion on-screen HID keyboard window sharing useFloatingWindow placement/drag mechanics.",
  "demo.docsB.ftRelKeycap":
    "Physical HID keycap used inside VirtualKeyboard when pairing keyboard and touchpad windows.",
  "demo.docsB.arfBehNarrowOutcome":
    "Narrow-viewport containment (real browser 320px finding): UsageFooter places the right-hand outcome chip OUTSIDE its left metrics overflow-x-auto scroller — outcome is <span class='inline-flex min-h-6 shrink-0 items-center gap-1'> inside a root 'flex w-full min-w-0 flex-nowrap items-center justify-between gap-3' row. EN ai_finish_length ('Hit the model's output limit — the answer may be cut short') renders a ~347px non-shrinking single-line badge. AiRunFooterProps has NO className prop (it does not forward className to UsageFooter), so inside a 220px phone card finish='length' (or long content_filter text) overflows the page horizontally by default! Host containment: wrap <AiRunFooter> in an outer <div className='overflow-x-auto'> (or give it a wider track) — Playground's playground and finish-outcomes example wrap it this way so switching to 'truncated' at 320px never widens documentElement.",
  "demo.docsB.ufBehOutcomeNowrap":
    "Left scroller vs right outcome asymmetry: the left group (model + segments + halt) lives in a 'flex min-w-0 flex-1 basis-0 flex-nowrap items-center gap-x-3 overflow-x-auto overscroll-contain whitespace-nowrap' div with SCROLLBAR_NONE — it scrolls horizontally invisibly and never pushes page width. The right outcome chip ({ outcome ? <span className={cn('inline-flex min-h-6 shrink-0 items-center gap-1', OUTCOME_TONE_CLASS[outcome.tone])}> : null }) sits OUTSIDE that scroller with shrink-0 and no truncate. UsageFooter DOES accept className (merged onto root after flex-nowrap), so for long outcome labels on narrow screens pass className='flex-wrap' (cn/tailwind-merge replaces flex-nowrap with flex-wrap) or wrap UsageFooter in overflow-x-auto. Remember AiRunFooter does NOT expose className — wrap AiRunFooter externally instead.",
  "demo.docsB.tabsBehNarrowScroll":
    "Narrow-width shell wrapping vs scrolling: shellClass in Tabs.tsx is 'touch' → cn(TABLIST, className) where TABLIST = 'flex flex-wrap gap-1.5 rounded-2xl border border-line bg-surface p-2' (wraps whole cells on narrow screens), whereas 'pill' → cn('flex shrink-0 items-center gap-2', className) and 'underline' → cn('flex shrink-0 items-center', className) — underline and pill have NO flex-wrap and NO overflow-x by default, so several non-shrinking TabButton labels can push document horizontal scroll on a 320px phone (EN Results/Images/Knowledge pill row overflows by ~6px in a 262px card body). Fix via className (merged by cn): pass className='max-w-full overflow-x-auto' — which ALSO hooks into Tabs's built-in selection reeling (selection effect starts scroller search at row itself looking for overflowX 'auto'/'scroll' and scrollBy's selected tab into view when selectionKey changes) — or className='flex-wrap'.",
} as const;
