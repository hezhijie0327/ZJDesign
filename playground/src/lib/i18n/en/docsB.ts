// Domain wordbook module: docsB — owned exclusively by detail-page agent B
// (Navigation/Layout + Data + Charts (navigation-layout, data-display, charts-visualization)). Append-only entries: add new keys in this file and the matching
// zh/docsB.ts pair only; never edit, reorder or duplicate keys owned by another
// module. Composed in en.ts -> StringKey automatically. Keep EN/ZH keys in exact parity.
export const enDocsB = {
  "demo.docsB.commonClassCn":
    "className merges through cn() after the component's own classes (tailwind-merge), so conflicting caller utilities override defaults cleanly without !important.",
  "demo.docsB.commonLinkProps":
    "linkComponent receives the family LinkProps ({ href, className, children, ariaCurrent, ariaLabel, title, onClick }). Forward href and className, map camelCase ariaCurrent/ariaLabel onto real aria-current/aria-label attributes, and invoke onClick before navigating — BareLink is the plain-anchor reference implementation.",
  "demo.docsB.bcWhen":
    "Breadcrumb shows the hierarchical trail above a detail or nested page so readers know where they are and can step back up. It is a passive trail of links, not a step-by-step progress wizard.",
  "demo.docsB.bcVarLast":
    'Always renders as plain ink text with aria-current="page", even if that item carries an href — never a self-link on the current page.',
  "demo.docsB.bcVarNonLast":
    "Renders through linkComponent (default BareLink) when href is provided; without href it renders a plain muted span.",
  "demo.docsB.bcVarLabel":
    "Names the <nav> landmark for screen readers; omitted it falls back to the package catalog key breadcrumb.label via useZjT().",
  "demo.docsB.bcPropItems":
    "Ordered root-to-current trail. Each item is { label: ReactNode; href?: string }; the final entry is always treated as current.",
  "demo.docsB.bcPropLabel":
    "Accessible aria-label on the <nav> landmark. Pass a localized label for multi-breadcrumb pages or rely on the built-in breadcrumb.label catalog string.",
  "demo.docsB.bcPropLink":
    "Host SPA link component satisfying LinkComponent; omitted it uses BareLink (a plain <a> forwarding href, className and aria-current).",
  "demo.docsB.bcInheritClass":
    "className lands on the outer <nav> (merged after META and layout classes). Keep className overrides layout-only so mono meta sizing stays consistent.",
  "demo.docsB.bcBehLast":
    'The last item renders <span aria-current="page" className="text-ink"> and earlier href-less items render plain spans; only linked non-last items wrap label in linkComponent.',
  "demo.docsB.bcBehWrap":
    "Root is a flex flex-wrap nav with gap-1 and mono META text, so deep trails wrap onto multiple lines instead of causing horizontal overflow on 320px screens.",
  "demo.docsB.bcBehRtl":
    "Separators are ChevronRight glyphs (size-3 text-ink-3, aria-hidden) inserted only before items with index > 0 and mirrored with rtl:-scale-x-100 under RTL locales.",
  "demo.docsB.bcBehLink":
    "Breadcrumb passes only className and href to linkComponent here (no ariaCurrent prop on crumb links — current state is rendered as plain text instead).",
  "demo.docsB.bcMatSummary":
    "Breadcrumb is text chrome on paper: mono META ink-3 labels, accent hover on links, ink current page and hairline chevrons — no card shell, glass or shadow.",
  "demo.docsB.bcMatTrail":
    "Base typography comes from META (font-mono text-xs text-ink-3): the 12px informational floor with quiet mono tracking.",
  "demo.docsB.bcMatLink":
    "Linked crumbs add transition-colors hover:text-accent while the current crumb switches to text-ink for contrast.",
  "demo.docsB.bcMatFrag":
    "META is the exported fragment consumed by Breadcrumb.tsx; never substitute raw text-xs/gray colors for family ink tokens.",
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
    "Pagination moves between pages of search results, tables or article archives. Use compact for data panels, labeled for server-driven GET/result pagers, and arrows for compact client-side slice pagers.",
  "demo.docsB.pgVarCompact":
    "Default numbered window with chevron arrows and ellipsis gaps — the dense data-panel face.",
  "demo.docsB.pgVarLabeled":
    "Outlined prev/next pills with text labels from sm: up plus size-9 bordered page circles — the server-pager face.",
  "demo.docsB.pgVarArrows":
    'Chevron circle pair around a tabular-nums "n / m" mono readout — ideal for known client slices; shows "?" for unknown pageCount.',
  "demo.docsB.pgVarServer":
    "Omit pageCount and pass hasNext: only verified past pages down to max(1, page - 4) and page + 1 (while hasNext) ever render.",
  "demo.docsB.pgPropPage":
    "1-based current page number. Fully controlled: changing pages requires the host to update page from onPageChange.",
  "demo.docsB.pgPropPageCount":
    'Total page count. When omitted, window construction switches to verified-neighbour mode driven by hasNext; arrows shows "?" as total.',
  "demo.docsB.pgPropHasNext":
    "Whether a next page exists. Read only when pageCount is undefined (unknown total); also gates whether the component renders at page 1.",
  "demo.docsB.pgPropOnChange":
    "Called with the 1-based target page on user activation of a non-current, non-disabled item. Never fires for the current page.",
  "demo.docsB.pgPropHrefFor":
    "Builds an href for each page so items render crawlable/openable <a> links (via BareLink) instead of <button>.",
  "demo.docsB.pgPropSiblings":
    "Numeric pages shown on each side of current before collapsing. Internal window width is 2 * siblings + 1; ellipses appear once pageCount exceeds window + 4.",
  "demo.docsB.pgPropVariant":
    'Visual layout skin ("compact" | "labeled" | "arrows"). All three share the same page-window math, PagerItem link/button contract and aria-current handling.',
  "demo.docsB.pgPropLabels":
    'Partial { prev?: string; next?: string } override for accessible arrow/prev-next labels. Defaults to t("previous_page") and t("next_page") from package i18n.',
  "demo.docsB.pgPropLabel":
    'Accessible aria-label on the <nav aria-label>. Defaults to t("pagination.nav"); give distinct labels when rendering multiple pagers on one page.',
  "demo.docsB.pgInheritClass":
    "className merges onto the <nav> root after variant layout classes (e.g. override centering or spacing); layout classes stay on 4px grid.",
  "demo.docsB.pgBehNull":
    "Returns null (renders nothing at all) when a known pageCount <= 1, or when pageCount is unknown and page is not > 1 with hasNext falsy — page 1 holding everything needs no pager.",
  "demo.docsB.pgBehUnknown":
    "Unknown-total mode never invents future numbers: start = max(1, page - 4), end = page + 1 only when more (hasNext) else page. Page 1 and a leading ellipsis render when start > 1.",
  "demo.docsB.pgBehKnown":
    'Known-total mode always pins page 1 and pageCount, slices [page - siblings, page + siblings] clamped inside [2, pageCount - 1], and inserts non-interactive aria-hidden "…" gap markers between jumps.',
  "demo.docsB.pgBehLinks":
    'With hrefFor, enabled items render BareLink anchors with real href. Plain left clicks preventDefault and call onPageChange (unless already current); Ctrl/⌘/Shift/Alt or non-left clicks are left to the browser so new-tab opening works. Disabled link items render a non-link <span aria-disabled="true">.',
  "demo.docsB.pgBehButtons":
    'Without hrefFor, items are Button variant="bare" with type="button", native disabled on prev/next bounds and aria-current="page" on current.',
  "demo.docsB.pgBehLabeled":
    "labeled variant conditionally renders prev/next pills only when hasPrev/more is true (they disappear at bounds instead of disabling) and hides prev/next text below sm:.",
  "demo.docsB.pgMatSummary":
    "Pager circles are round size-8 bare buttons with mechanical press feedback and an amber ink stamp on the current page — flat paper chrome with no enclosing card of its own.",
  "demo.docsB.pgMatBtn":
    "size-8 grid circle with rounded-full, PRESS motion and disabled:pointer-events-none disabled:opacity-40; tabular-nums keeps digits aligned.",
  "demo.docsB.pgMatOn":
    "Active page disc: bg-accent-strong text-accent-contrast font-medium — solid stamp contrast in every theme tier.",
  "demo.docsB.pgMatOutline":
    "Used by labeled prev/next controls (h-9 bg-surface pills) and hovers toward accent border/text.",
  "demo.docsB.pgMatMeta":
    "Ellipsis markers and mono meta numbers use META so gap text recedes visually behind interactive pages.",
  "demo.docsB.pgMatFrag":
    "All four fragments come from src/styles/fragments.ts and are composed in Pagination.tsx — never hand-roll parallel circle buttons.",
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
    "Steps shows where a multi-stage flow (checkout, setup, onboarding, release pipeline) currently sits. Steps before current read complete, current reads active and later ones pending.",
  "demo.docsB.stepsVarDone":
    "Indices i < current: solid gold disc with a white/contrast Check glyph and warm text-ink-2 title.",
  "demo.docsB.stepsVarCurrent":
    'Index i === current: hollow ink-ringed disc on bg-surface with text-ink number and aria-current="step".',
  "demo.docsB.stepsVarPending":
    "Indices i > current: hairline border-line disc and quiet text-ink-3 title/description for unreached work.",
  "demo.docsB.stepsPropItems":
    "Ordered step descriptors { title: ReactNode; description?: ReactNode }. Steps renders them in array order.",
  "demo.docsB.stepsPropCurrent":
    "0-based index of the active step (0 marks the first item active, 1 marks it done and second item active). Not a 1-based display number.",
  "demo.docsB.stepsInheritClass":
    'className merges onto the outer <ol className="flex flex-col gap-0">. Default layout is a vertical stack on every viewport.',
  "demo.docsB.stepsBehVertical":
    "Steps always renders a vertical <ol> (flex-col) with dashed vertical connectors between discs — it does not switch to a horizontal stepper on wide screens.",
  "demo.docsB.stepsBehConnector":
    "Each non-last <li> has pb-6 and a flex-1 dashed border-s line (border-accent/50 once that step is done, border-line otherwise) that stretches to fill the item height.",
  "demo.docsB.stepsBehPassive":
    "Steps has no onSelect or onClick prop: <li> rows are non-interactive status readouts. Keep your own Back/Next buttons beside Steps to advance current.",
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
    "Anchor is a compact on-page table-of-contents rail that highlights the heading inside the reader's viewport band and jumps to sections via native anchor links.",
  "demo.docsB.anchorVarL1": "level 1 (or omitted): flush base padding inside the flex column rail.",
  "demo.docsB.anchorVarL2": "level 2 subsection: adds ps-5 (20px) inline-start indent to show hierarchy.",
  "demo.docsB.anchorVarL3": "level 3 subsection: adds ps-8 (32px) inline-start indent for nested detail headings.",
  "demo.docsB.anchorPropItems":
    "Ordered heading targets { id: string; label: string; level?: 1 | 2 | 3 }. Pass them in document order — useScrollSpy walks the array order when resolving the active heading.",
  "demo.docsB.anchorPropLabel":
    'Accessible aria-label on the <nav>; falls back to package catalog t("toc.label") when omitted.',
  "demo.docsB.anchorInheritClass":
    'className merges onto the <nav className="flex flex-col gap-0.5"> rail (e.g. width or sticky placement on a page rail).',
  "demo.docsB.anchorBehSpy":
    "Shares useScrollSpy: reading band between 30% and 45% of viewport height, rAF-coalesced scroll/resize updates, and a page-bottom fallback (scrollY + innerHeight >= scrollHeight - 2) that lights the last existing heading so short trailing sections still highlight.",
  "demo.docsB.anchorBehFallback":
    'Before any heading enters the band useScrollSpy returns null and Anchor highlights items[0] (currentId = activeId ?? items[0]?.id). The active row wears bg-surface-2, font-medium text-ink and aria-current="location" plus a bg-accent-strong 2px bar.',
  "demo.docsB.anchorBehHash":
    'Anchor emits plain <a href={"#" + item.id}> links with NO built-in click handler. In hash-router SPAs where routes are #/<group>/<id>, following a bare #heading link overwrites the router hash and drops the app back to Home.',
  "demo.docsB.anchorBehHashFix":
    "In hash-routed hosts, wrap <Anchor> in a div with onClickCapture that calls event.preventDefault() for internal <a> clicks and scrolls to document.getElementById(id) (or use path-based history routing). Also give target headings scroll-mt-* / scrollMarginTop to clear a sticky top bar.",
  "demo.docsB.anchorBehLevels":
    "level 2 applies ps-5 and level 3 applies ps-8 via logical properties, so indentation follows reading direction under both LTR and RTL.",
  "demo.docsB.anchorRelSideNav":
    "Section-level navigation between sibling views rather than headings inside one document.",
  "demo.docsB.anchorRelToc":
    "TableOfContents layout component for article/reader outlines with richer heading hierarchy chrome.",
  "demo.docsB.anchorRelStoryBar": "Sticky horizontal chapter bar for long landing pages (also shares useScrollSpy).",
  "demo.docsB.anchorRelBreadcrumb": "Hierarchy location trail above the page for moving up the site structure.",
  "demo.docsB.anchorExTitle": "Hash-safe in-page jump rail",
  "demo.docsB.anchorExWhy":
    "The onClickCapture wrapper intercepts native #id clicks before the hash router sees them and scrolls to matching section headings inside the specimen.",
  "demo.docsB.snWhen":
    "SideNav is the vertical section rail inside settings panels, consoles or sidebars — rows of icon + label + optional trailing count, with one active item highlighted on warm ground.",
  "demo.docsB.snVarBtn":
    'Items without href render Button variant="bare" rows and fire item.onClick on click — best for in-place panel state switching.',
  "demo.docsB.snVarLink":
    "Items with href render through linkComponent (default BareLink) as real anchors — best for route navigation across pages.",
  "demo.docsB.snVarActive":
    "activeId drives only the visual highlight and aria-current; the host owns selection state and updates it from item.onClick.",
  "demo.docsB.snPropItems":
    "Row descriptors { id, label, icon?, trailing?, href?, disabled?, onClick? }. Rows are keyed by item.id.",
  "demo.docsB.snPropLabel":
    "Required accessible name for the <nav aria-label> landmark — SideNav never falls back to a default landmark label.",
  "demo.docsB.snPropActiveId":
    "id of the active item (compared with === against item.id). Omit when no item should appear selected.",
  "demo.docsB.snPropLink":
    'SPA link component used only for items carrying href. Receives ariaCurrent="page" on the active row.',
  "demo.docsB.snInheritClass":
    'className merges onto the outer <nav className="flex flex-col gap-0.5">. Give the parent a bounded width (e.g. w-56 max-w-full) so label truncation engages.',
  "demo.docsB.snBehAria":
    'Exact aria-current differs by row type: link rows pass ariaCurrent="page" (which BareLink renders as aria-current="page"), while button rows set aria-current={on ? "true" : undefined}.',
  "demo.docsB.snBehDisabled":
    "disabled on button rows applies native button disabled plus opacity-40. On href link rows it only adds pointer-events-none opacity-40 and omits onClick — keyboard Enter can still follow the anchor href because there is no aria-disabled or click guard. Omit href (or guard in linkComponent) for truly disabled destinations.",
  "demo.docsB.snBehTrailing":
    "Non-null trailing renders in a shrink-0 META tabular-nums span at the inline end; labels sit in a min-w-0 flex-1 truncate span so long labels ellipsize before the count.",
  "demo.docsB.snBehRows":
    "Rows are min-h-9 (36px) rounded-lg px-3 text-control: active gets bg-surface-2 font-medium text-accent and idle rows hover to bg-surface-2 text-ink.",
  "demo.docsB.snMatSummary":
    "SideNav rows are quiet matte paper rows — warm surface-2 wash on active/hover, amber accent text on active and mono META readouts in the trailing slot.",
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
    "Tree renders nested file, folder or taxonomy hierarchies with indentation, branch expansion, leaf selection and roving keyboard focus in one ARIA tree.",
  "demo.docsB.treeVarBranch":
    "Nodes with a non-empty children array show a chevron, toggle expansion on click, and carry aria-expanded. They do NOT fire selection callbacks.",
  "demo.docsB.treeVarLeaf":
    "Nodes with no children (or children: []) get a fixed icon spacer and fire both tree onSelect(id) and node.onSelect() on click.",
  "demo.docsB.treeVarSelected":
    "Node whose id equals selectedId gets the soft gold face (bg-accent-soft font-medium text-accent) and the single roving tab stop.",
  "demo.docsB.treeVarDisabled":
    "disabled nodes set native disabled + aria-disabled, never toggle/select, and are skipped by ArrowUp/ArrowDown and Home/End.",
  "demo.docsB.treePropNodes":
    "Recursive hierarchy of TreeNode objects { id, label, icon?, children?, onSelect?, disabled? }. Node ids must be unique across the whole tree (used as React keys and expansion set keys).",
  "demo.docsB.treePropSelected":
    "Controlled selected node id. Clicking a leaf does NOT change selectedId internally — update it inside onSelect.",
  "demo.docsB.treePropOnSelect":
    "Tree-level selection callback fired on leaf activation with the node's id. Branch clicks never call it.",
  "demo.docsB.treePropDefaultExpanded":
    "Initial expanded node ids used once to seed internal state: useState(() => new Set(defaultExpanded ?? [])). Omit for all branches collapsed.",
  "demo.docsB.treePropLabel": 'Required accessible label on the root <div role="tree" aria-label={label}>.',
  "demo.docsB.treeInheritClass":
    'className merges onto the root role="tree" flex column (gap-0.5). Wrap in a bounded-width container so labels truncate cleanly.',
  "demo.docsB.treeBehExpand":
    "Expansion is ALWAYS uncontrolled internal state: there is no expanded/onExpandedChange prop, and changing defaultExpanded after mount has no effect. Remount with a React key to reset expansion programmatically.",
  "demo.docsB.treeBehCallbacks":
    "Leaf click calls onSelect?.(id) AND node.onSelect?.() back to back. Put host selection state in tree onSelect and per-node side effects (like opening a file) in node.onSelect without duplicating selection logic.",
  "demo.docsB.treeBehDom":
    'ARIA hierarchy matches DOM nesting: role="tree" → role="treeitem" rows → role="group" containers. Collapsed child subtrees are NOT rendered in the DOM at all (branch && open condition), so hidden files are not tabbable or announced.',
  "demo.docsB.treeBehKeys":
    "Roving tabindex sits on the selected enabled row (or first enabled row). ArrowUp/ArrowDown move across visible enabled rows; ArrowRight opens a closed branch and ArrowLeft closes an open branch ONLY (neither jumps focus into child or parent rows); Home/End jump to first/last enabled row; Enter/Space click natively.",
  "demo.docsB.treeBehIndent":
    "Depth indents via inline style paddingInlineStart: depth * 16 + 8 px (logical property, RTL safe). Leaves get a size-3.5 spacer and collapsed chevrons mirror with rtl:-scale-x-100.",
  "demo.docsB.treeRelSideNav": "Flat one-level section rail when there are no nested parent/child branches.",
  "demo.docsB.treeRelCollapse":
    "Standalone Collapse disclosure primitive for arbitrary panels rather than a hierarchical tree of nodes.",
  "demo.docsB.treeRelAccordion":
    "Accordion disclosure group for stacked FAQ/panel sections with single-open or multi-open sections.",
  "demo.docsB.treeRelDataList": "Flat data List surface for non-hierarchical rows that do not expand into children.",
  "demo.docsB.treeExSelTitle": "Controlled selection with leaf open actions",
  "demo.docsB.treeExSelWhy":
    "defaultExpanded seeds the src folder open; leaf clicks update selectedId via tree onSelect and record the opened file via node.onSelect.",
  "demo.docsB.treeExDisTitle": "Disabled nodes and deep nesting",
  "demo.docsB.treeExDisWhy":
    "Locked branches and files carry disabled with aria-disabled and drop out of roving keyboard focus while enabled nodes stay reachable.",
  "demo.docsB.ctxWhen":
    "ContextMenu attaches a right-click action menu to any content surface (file row, canvas card, asset tile). Use Dropdown when the menu must open from a visible click button.",
  "demo.docsB.ctxVarSurface":
    "children is the target surface (wrap it in a div carrying cursor-context-menu and a hint). Right-clicking anywhere inside opens the menu at pointer coordinates.",
  "demo.docsB.ctxVarItem":
    "Regular menuitem with optional icon and onSelect; picking it runs onSelect and closes the menu.",
  "demo.docsB.ctxVarDanger":
    "danger: true tints the row text-danger with hover:bg-danger-soft for destructive actions like delete or remove.",
  "demo.docsB.ctxVarDisabled":
    "disabled items set native disabled and opacity-40 and are skipped by keyboard ArrowUp/ArrowDown navigation.",
  "demo.docsB.ctxPropItems":
    'Menu entries { id, label, icon?, danger?, disabled?, onSelect? }. Items map to Button variant="bare" atoms with role="menuitem" keyed by item.id.',
  "demo.docsB.ctxPropChildren":
    "The target React node receiving right-clicks (onContextMenu preventDefault is handled on the wrapper div).",
  "demo.docsB.ctxPropContainer":
    "Portal host element (or null for default document.body). Pass a native <dialog> or overlay panel container when rendering inside one so the fixed menu stacks correctly.",
  "demo.docsB.ctxInheritClass":
    "className merges onto the outer relative wrapper div around children (useful for width/layout of the trigger zone, not the portalled menu panel).",
  "demo.docsB.ctxBehCoords":
    "Position is computed in a layout effect from event.clientX/clientY, clamped horizontally with clampViewportX and vertically inside FLOAT_MARGIN of the viewport. Menu is fixed z-90 w-44 (176px) so viewport resize or scroll closes it before stale positioning can linger.",
  "demo.docsB.ctxBehFocus":
    'On open, focus moves to the first enabled [role="menuitem"]:not([disabled]). ArrowDown/ArrowUp wrap through enabled items and Home/End jump to ends (all preventDefault); focus trap is OFF (trapFocus: false).',
  "demo.docsB.ctxBehEscape":
    "Escape is handled through the shared overlay stack (useOverlayLayer with escapeEnabled: true), so only the topmost overlay closes and page-level Escape handlers underneath never fire.",
  "demo.docsB.ctxBehDismiss":
    "Closes on menuitem pick, outside pointerdown (capture phase on document), window scroll (capture, any scrollable ancestor) and window resize. Trigger context menu is suppressed via onContextMenu preventDefault.",
  "demo.docsB.ctxBehExit":
    "Uses useExitPresence so closing plays animate-glass-out while the panel becomes pointer-events-none and inert, then unmounts. Open animation is animate-glass-in with --glass-in-x/y origin offsets.",
  "demo.docsB.ctxMatSummary":
    "ContextMenu is floating chrome above content: strong glass MENU shell with glass-optics refraction, backdrop blur and pop shadow — never paper card or matte surface.",
  "demo.docsB.ctxMatMenu":
    "MENU composes GLASS_STRONG with rounded-menu and p-1: floating menu glass reserved for menus, never reading prose or modal dialogs.",
  "demo.docsB.ctxMatRow":
    'MENU_ROW supplies consistent menu row rhythm on Button variant="bare" so labels and icons align cleanly inside the glass menu.',
  "demo.docsB.ctxMatFrag":
    "Both MENU and MENU_ROW are exported from src/styles/fragments.ts and imported directly by ContextMenu.tsx.",
  "demo.docsB.ctxRelDropdown": "Click-triggered menu anchored to a button with the same glass menu language.",
  "demo.docsB.ctxRelPopover": "Richer interactive popover panel for forms or content beyond simple menuitem lists.",
  "demo.docsB.ctxRelButton": 'Button variant="bare" atom that renders each menuitem row.',
  "demo.docsB.ctxExTitle": "Right-click file surface",
  "demo.docsB.ctxExWhy":
    "Right-click the dashed paper surface to open the portalled glass menu at your pointer. The initial closed state adds zero overlay DOM.",
  "demo.docsB.hkWhen":
    "Hotkey renders a keyboard shortcut combination as a row of passive Kbd keycap hints beside labels, buttons or menu items. For editable shortcut recording use HotkeyInput; for interactive HID hardware keys use Keycap from ./keyboard.",
  "demo.docsB.hkVarSeq":
    'Pass keys in pressing order (modifiers first — write one canonical ["Ctrl", "K"] or ["Ctrl", "Shift", "P"]); every key renders as its own Kbd cap.',
  "demo.docsB.hkVarPlatform":
    'Hotkey translates platform modifier legends automatically via useIsMac(): Ctrl/Control/Mod → ⌘ on Apple platforms and Ctrl elsewhere, Shift → ⇧ and Alt → ⌥ on Apple platforms; explicit labels ("Cmd", "Option", "⌘") pass through — zero isMac ternaries in callers.',
  "demo.docsB.hkPropKeys":
    "Ordered list of cross-platform canonical key names (prefer Ctrl/Shift/Alt names for modifiers). Each mapped label renders as a <Kbd> with counted React keys, so repeated labels never trigger duplicate-key warnings.",
  "demo.docsB.hkInheritClass":
    'className on the outer <span>: default "inline-flex items-center gap-1.5" is merged via cn() with your className — passing "gap-1 mt-1" cleanly overrides the gap and adds margin while keeping inline-flex/items-center.',
  "demo.docsB.hkBehPassive":
    "Purely presentational: renders no <button>, registers no keydown listeners and never triggers commands. Wire actual shortcut execution in a host keydown listener or ShortcutLayer.",
  "demo.docsB.hkBehKbd":
    'Each key renders through Kbd with default as="span": MONO_CHIP + rounded-field bg-surface px-1.5 shadow-keycap — a quiet matte keycap with bottom lip, never hover/press motion.',
  "demo.docsB.hkBehLayer":
    "On the Playground navigation/hotkey route the canonical ShortcutLayer token is mounted by the global App shell (which opens the keyboard-shortcuts help sheet), not by Hotkey itself.",
  "demo.docsB.hkRelKbd": 'Single keycap atom underneath Hotkey — one shell per physical key, with as="kbd" option.',
  "demo.docsB.hkRelHotkeyInput":
    "Interactive shortcut recorder that displays recorded combos with Hotkey inside a button.",
  "demo.docsB.hkRelCommandPalette":
    "Command palette opened by Ctrl/⌘+K and advertising shortcut hints in its header/footer.",
  "demo.docsB.hkExTitle": "Inline shortcut hints in prose",
  "demo.docsB.hkExWhy":
    "Compose Hotkey beside descriptive labels with flex-wrap so long key sequences wrap cleanly on narrow screens.",
  "demo.docsB.hkiWhen":
    "HotkeyInput records a user-chosen keyboard shortcut combo (modifiers + one key) for settings panels and keybinding editors. It is an input control for combo arrays, not a text input and not a hotkey runtime.",
  "demo.docsB.hkiVarIdle":
    "When idle, displays current combo via Hotkey (or the label text in muted ink when current.length === 0).",
  "demo.docsB.hkiVarRecording":
    'After click/focus activation via click, recording state shows an animated "…" mono indicator on a soft accent ground (border-accent bg-accent-soft) and sets aria-pressed="true".',
  "demo.docsB.hkiVarDisabled":
    "disabled blocks the underlying button so recording cannot start while a keybinding is locked.",
  "demo.docsB.hkiPropLabel":
    "Required accessible aria-label on the recording button AND the visible placeholder text shown when value is empty.",
  "demo.docsB.hkiPropValue":
    'Controlled recorded combo (e.g. ["Ctrl", "K"]). When value !== undefined the component is controlled and never mutates inner state on commit.',
  "demo.docsB.hkiPropDefaultValue":
    "Initial combo used only for uncontrolled mode (when value is undefined): seeds inner state via useState(defaultValue ?? []).",
  "demo.docsB.hkiPropOnChange":
    "Called with the normalized readonly string[] parts whenever a non-modifier key completes a recording, and stops recording in the same handler.",
  "demo.docsB.hkiPropDisabled":
    "Native disabled on the Button atom (pointer-events-none + reduced opacity from bare/disabled classes). Never removes an in-progress window listener unless unmounted or recording toggled off.",
  "demo.docsB.hkiInheritClass":
    'className merges onto Button variant="bare" after its shell classes (h-9 min-w-28 rounded-field border bg-surface px-3).',
  "demo.docsB.hkiBehCapture":
    'While recording, listens on window keydown in CAPTURE phase (addEventListener("keydown", onKey, true)) and calls both event.preventDefault() and event.stopPropagation(). Global shortcuts like ⌘K CommandPalette (bound on bubble phase) never fire from the keystroke being recorded.',
  "demo.docsB.hkiBehModifiers":
    "Modifier-only keydowns (event.key in control/meta/alt/shift, case-insensitive) build parts but return early WITHOUT committing or stopping recording. Parts are ordered Ctrl, ⌘ (metaKey), Alt, Shift, then the pretty key label.",
  "demo.docsB.hkiBehPretty":
    'Key normalization (PRETTY map + uppercase single chars): ctrl→Ctrl, alt→Alt, shift→Shift, meta→"⌘", enter→Enter, escape→"Esc", space→Space; single characters are uppercased (a→A) and other named keys pass through as typed (e.g. F5, Tab, ArrowUp).',
  "demo.docsB.hkiBehEscape":
    'Escape is NOT a cancel key here: it is a non-modifier key so pressing Escape commits ["Esc"] (or ["Ctrl", "Esc"] with Ctrl) and stops recording. To cancel recording without changing value, click the button a second time.',
  "demo.docsB.hkiBehStop":
    "Clicking toggles recording via setRecording(v => !v). Although the source doc comment mentions blur, no onBlur handler is wired in code — recording stops on second click, key commit or component unmount (effect cleanup removes the window listener).",
  "demo.docsB.hkiBehControlled":
    "current = value ?? inner and commits only call setInner when value === undefined. Passing value={[]} controlled locks display to empty label until your onValueChange updates value.",
  "demo.docsB.hkiMatSummary":
    'HotkeyInput is a Button variant="bare" dressed as a compact field chip: solid bg-surface (NOT field-optics), rounded-field border, mono Kbd caps inside and an accent-soft recording wash.',
  "demo.docsB.hkiMatIdle":
    "Idle shell: h-9 min-w-28 rounded-field border border-line bg-surface px-3 with hover:border-ink-3/50 and focus-visible:border-accent + ring-2 ring-accent/25.",
  "demo.docsB.hkiMatRec":
    'Recording adds border-accent bg-accent-soft and an animate-pulse mono "…" glyph so capture state is visible without moving layout.',
  "demo.docsB.hkiMatFrag":
    "INPUT (field-optics recessed shell) is what Input and SearchBox field use; HotkeyInput intentionally uses a Button bare rounded-field chip instead — do not add field-optics expecting a text box.",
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
    "Barcode renders linear symbologies (Code 128, Code 39, EAN-13, EAN-8, UPC-A) as pure vector SVG bars from a string payload. It is a passive symbol renderer — hosts own payload generation, validation before mount and scan transport.",
  "demo.docsB.bcCodeVarRetail":
    "EAN-13, EAN-8 and UPC-A retail symbols carry guard bars that extend 5 narrow modules below the data bars and wear amber guardColor by default (mirroring QRCode's amber eyes).",
  "demo.docsB.bcCodeVarGeneral":
    "Code 128 and Code 39 have no guard mask, so all bars use color and guardColor is never painted; Code 128 auto-switches A/B/C sub-codes for compact digit packing.",
  "demo.docsB.bcCodeVarMargin":
    "ISO quiet zone defaults per format (10 / 10 / 11 / 7 / 9 narrow modules on all four sides); margin overrides the whole quiet zone in modules.",
  "demo.docsB.bcCodeVarBench":
    "The Workbench above is a studio model, not BarcodeProps: BARCODE_DEFAULTS sets showText=true (component default false), toBarcodeProps fixes lightbox=true (component default false), and demo-only extraMargin maps to real margin = ISO quietZone + extraMargin.",
  "demo.docsB.bcCodePropValue":
    "Symbol payload string. Non-empty ASCII (charCode <= 127) for Code 128; Code 39 alphabet for Code 39 (case-insensitive input is uppercased); digit-only strings for EAN/UPC. Invalid values THROW inside render — never mount Barcode on unvalidated user text.",
  "demo.docsB.bcCodePropFormat":
    'Symbology selector ("code128" | "code39" | "ean13" | "ean8" | "upca"). Changing format re-encodes value with that symbology\'s rules and can throw if value does not satisfy the new format.',
  "demo.docsB.bcCodePropModuleWidth":
    "Pixel width of one narrow module (viewBox units). Total SVG width = (pattern modules + 2 * quietZone) * moduleWidth. Font size also scales as max(10, round(moduleWidth * 6)) when showText is on.",
  "demo.docsB.bcCodePropHeight":
    "Data bar height in pixels. Retail guard bars draw height + 5 * moduleWidth tall; SVG viewBox height adds vertical quiet zones and optional text band automatically.",
  "demo.docsB.bcCodePropMargin":
    "Quiet zone in narrow modules on every side (overrides symbol.quietZone). Defaults to 10 for Code 128/Code 39, 11 for EAN-13, 7 for EAN-8 and 9 for UPC-A. Never set margin to 0 for scannable production codes.",
  "demo.docsB.bcCodePropColor":
    "Bar ink fill for non-guard bars (and default text ink). Defaults to token var(--ink) so bars adapt to light/dark/black palettes; pass color to make guard bars monochrome too.",
  "demo.docsB.bcCodePropGuardColor":
    "Fill for EAN/UPC guard bars only (start/center/end guards). Defaults to amber var(--accent); ignored by Code 128 and Code 39 because their guards mask is all false.",
  "demo.docsB.bcCodePropBg":
    "Background <rect> fill behind bars (and quiet zones). Defaults to cotton paper var(--paper); keep high contrast between bg and color for scanner reliability.",
  "demo.docsB.bcCodePropBarStyle":
    '"square" (default) paints crispEdges rectangles; "rounded" sets rx = min(moduleWidth / 2, moduleWidth / (2φ)) on each bar run and drops shapeRendering="crispEdges".',
  "demo.docsB.bcCodePropShowText":
    "Renders symbol.text centered below bars in var(--font-mono) mono font. EAN/UPC text always includes the 13/8/12-digit normalized payload (with synthesized or validated check digit); Code 128 text strips non-printable chars from display.",
  "demo.docsB.bcCodePropTextColor":
    "Fill color for the human-readable <text> element; falls back to color (textColor ?? color) when undefined. Only visible when showText is true.",
  "demo.docsB.bcCodePropLightbox":
    'Wraps the <svg> in a <span role="group" data-zjs-figure aria-label={value}> click target for a surrounding LightboxRoot gallery. Marking alone does not mount a LightboxRoot — the Workbench\'s wrapStage supplies LightboxRoot around Stage + gallery only.',
  "demo.docsB.bcCodeInheritClass":
    'className target depends on lightbox: when lightbox=false it merges onto the <svg> after "shrink-0"; when lightbox=true it merges onto the outer wrapper <span> while the <svg> keeps fixed "block h-auto w-full".',
  "demo.docsB.bcCodeInheritEncode":
    "Pure encoder encodeBarcode(format, value) is exported from the main entry if you need the binary pattern/guards/text/quietZone without rendering React; it shares the exact same throwing validation rules.",
  "demo.docsB.bcCodeBehThrow":
    "Invalid payloads throw Error during render (useMemo → encodeBarcode): Code 128 rejects empty or non-ASCII (>127); Code 39 rejects empty or characters outside 0-9 A-Z - . space $ / + % after uppercasing; EAN/UPC reject non-digits, wrong lengths or wrong check digits.",
  "demo.docsB.bcCodeBehRetail":
    'EAN/UPC length convenience: EAN-13 accepts 12 or 13 digits, EAN-8 accepts 7 or 8 and UPC-A accepts 11 or 12. Passing length-1 digits synthesizes the standard Modulo-10 check digit; passing full length verifies it and throws "check digit should be N" on mismatch.',
  "demo.docsB.bcCodeBehWorkbench":
    'The Workbench guards Stage with validate + inspectBarcode (non-throwing encoder probe): invalid payloads show inline role="status" validation feedback instead of calling renderStage, and StageBoundary catches residual render throws with a local Reset. Payload copy and PNG/SVG download disable while invalid.',
  "demo.docsB.bcCodeBehA11y":
    'The <svg> always carries role="img" and localized aria-label from the package catalog key barcode.label, not value. When lightbox wraps it, the outer span adds aria-label={value} with role="group" and cursor-zoom-in.',
  "demo.docsB.bcCodeBehSvg":
    "Pure vector output: adjacent bars in pattern merge into single <rect> runs with x/width computed from module indices and quietZone — no canvas, no raster image, so LightboxRoot cloning keeps sharp vector geometry at any zoom.",
  "demo.docsB.bcCodeMatGround":
    "Paper & ink material pairing: ground rect paints bg (var(--paper)), bars paint color (var(--ink)) and EAN/UPC guards accent var(--accent). These are SVG fill tokens, not CSS background-image layers — paper-optics optical paint never sits inside the symbol.",
  "demo.docsB.bcCodeMatQuiet":
    "Quiet zone clearance is baked into SVG geometry (ground rect spans full svgWidth × svgHeight including quiet zones) so framing a Barcode in a bordered stage card never eats into scannable quiet space when moduleWidth scales.",
  "demo.docsB.bcCodeRelQr":
    "Two-dimensional QR symbol with matching amber-eye default palette, rounded optics and LightboxRoot gallery support.",
  "demo.docsB.bcCodeRelShareSheet":
    "Sheet combining shareable links and QR codes for mobile handoff rather than linear SKUs.",
  "demo.docsB.bcCodeRelColorPicker":
    "Token-safe color swatches and custom color picker when customizing bar, guard or background ink.",
  "demo.docsB.bcCodeRelPosterShare": "Poster share sheet scene pairing typography, paper optics and QR codes.",
  "demo.docsB.bcCodeExFormatsTitle": "Three symbologies side by side",
  "demo.docsB.bcCodeExFormatsWhy":
    "Code 128 (all ink bars, ISO quiet zone 10), EAN-13 (amber extended guards, quiet zone 11) and Code 39 (uppercase alphabet, quiet zone 10) with showText enabled and lightbox omitted.",
  "demo.docsB.bcCodeExRoundedTitle": "φ rounded terminals and custom text ink",
  "demo.docsB.bcCodeExRoundedWhy":
    'barStyle="rounded" applies the golden-ratio corner radius (moduleWidth / (2φ)) without crispEdges, paired with custom moduleWidth and a distinct textColor.',
  "demo.docsB.bcCodeExCheckDigitTitle": "Retail check-digit synthesis from 12 digits",
  "demo.docsB.bcCodeExCheckDigitWhy":
    'Passing 12 digits to EAN-13 synthesizes the 13th check digit into both bars and human-readable text — set guardColor="color" for a single-ink retail face.',
  "demo.docsB.tbWhen":
    "Table is the family's semantic hairline data table on a paper surface shell. Use it when data is genuinely row-and-column tabular and you want a shared header/row rhythm without a heavy grid engine.",
  "demo.docsB.tbVarPlain":
    "Default table (no onRowClick): pure static readout rows on bg-surface, no hover wash and no pointer cursor.",
  "demo.docsB.tbVarInteractive":
    "With onRowClick: rows gain hover:bg-surface-2 wash, cursor-pointer and row click dispatch — pair with inner links/buttons for keyboard access.",
  "demo.docsB.tbVarSticky":
    "stickyHeader pins <th> at top-0 z-10 on solid bg-surface (never glass over scrolling rows) — give Table a bounded max-h-* via className so vertical scrolling happens inside the shell.",
  "demo.docsB.tbVarRender":
    "TableColumn.render customizes each cell node (chips, badges, links, mono figures); omit it only for plain string/number fields.",
  "demo.docsB.tbPropColumns":
    "Ordered column descriptors { key, label?, title?, render?, className? }. key identifies the column and default field lookup key on each row.",
  "demo.docsB.tbPropRows":
    "Row records of generic type R (inferred from the rows/columns pair). An empty array renders a table with zero body rows — no built-in empty placeholder.",
  "demo.docsB.tbPropRowKey":
    "Stable unique key extractor (row) => string. Table passes it explicitly to TableBase so React row keys never fall back to the array index.",
  "demo.docsB.tbPropCaption":
    'Accessible table caption — rendered as <caption className="sr-only">, visually hidden for screen readers rather than drawn as a visible title above the table.',
  "demo.docsB.tbPropOnRowClick":
    "Row activation callback (row) => void attached as <tr onClick>. Supplying it turns on interactive hover styling; it does not add row tabindex or Enter/Space handling.",
  "demo.docsB.tbPropSticky":
    "Forwards to TableBase (which defaults stickyHeader = false) to add sticky top-0 z-10 bg-surface to header cells.",
  "demo.docsB.tbInheritClass":
    "className merges onto the outer TABLE_SHELL div (the overflow-x-auto border shell), NOT onto <table>. Use it for max-h-* scroll bounds or outer margin overrides.",
  "demo.docsB.tbBehHeader":
    'Header content resolves label ?? title (label wins when both are set; title is the ProColumn alias). Default cell content resolves render(row) or String(row[column.key] ?? "") — null/undefined fields become "", and object values without render become "[object Object]".',
  "demo.docsB.tbBehColumnClass":
    'TableColumn.className is merged into BOTH thClassName (cn("text-start", className)) and tdClassName (cn("text-start text-ink", className)). Passing "text-end tabular-nums" right-aligns both header and body cells of that column.',
  "demo.docsB.tbBehAria":
    'Renders <table className="w-full border-collapse text-sm"> inside TableBase with <th scope="col"> column headers, hairline divide-y divide-line body rows and <caption className="sr-only">. TableColumn exposes no thProps, so per-column aria-sort is not forwarded (see SortHeader for custom <th> wiring).',
  "demo.docsB.tbBehInteractive":
    "Table passes interactive={Boolean(onRowClick)} to TableBase: hover:bg-surface-2 and cursor-pointer appear only for interactive tables. Because activation is <tr onClick> (mouse/pointer click on the row), include a focusable <a> or <button> inside a cell render prop whenever keyboard users must trigger the action.",
  "demo.docsB.tbBehShell":
    "TABLE_SHELL is overflow-x-auto: narrow viewports scroll wide columns horizontally INSIDE the shell so the page never overflows horizontally. Because overflow-x auto makes overflow-y compute to auto, stickyHeader sticks to the shell's own scrollport — bound that scrollport with className (e.g. max-h-64) rather than expecting page-level sticky.",
  "demo.docsB.tbBehState":
    "Table owns NO sort, filter, pagination or selection state. Keep state in the host (useSortState + SortHeader for sorting, Pagination for paging) and slice/sort the rows array before passing it in.",
  "demo.docsB.tbMatSummary":
    "Table is a matte paper data surface on a hairline shell — opaque bg-surface, muted mono-free TABLE_TH header band and calm text-ink cells, never glass or drop-shadow heavy chrome.",
  "demo.docsB.tbMatShell":
    "overflow-x-auto rounded-card border border-line bg-surface — card-corner hairline frame that clips corners cleanly and hosts horizontal scrolling.",
  "demo.docsB.tbMatHead":
    "Header row: border-b border-line bg-surface-2/50 (soft tinted band separating column labels from data).",
  "demo.docsB.tbMatTh":
    "Header cell rhythm: px-4 py-2.5 text-xs font-medium text-ink-3 — 12px medium muted ink labels with 16px horizontal gutter.",
  "demo.docsB.tbMatTd":
    'Body cell base: px-4 py-2 align-middle text-ink-2 — note Table merges cn("text-start text-ink", className) after it, so default body text resolves to text-ink.',
  "demo.docsB.tbMatFrag":
    "All four fragments are shared with TableBase / ProTable / ComparisonTable so every family table keeps identical cell rhythm.",
  "demo.docsB.tbRelSortHeader": "Sort button header cell content with useSortState 3-state cycle for sortable columns.",
  "demo.docsB.tbRelProTable": "Higher-level data table family surface when richer toolbar/column features are needed.",
  "demo.docsB.tbRelComparison": "Side-by-side feature/plan comparison table built on the same TableBase renderer.",
  "demo.docsB.tbRelDescriptions":
    "Key-value description list for single-record attribute sheets rather than many-row datasets.",
  "demo.docsB.tbExAlignTitle": "Custom render cells and numeric alignment",
  "demo.docsB.tbExAlignWhy":
    'Numeric load column uses className="text-end tabular-nums" so both th and td right-align, render formats custom cell nodes, and a title-only column exercises the label ?? title alias.',
  "demo.docsB.tbExStickyTitle": "Sticky header inside a bounded scrollport",
  "demo.docsB.tbExStickyWhy":
    'stickyHeader plus className="max-h-40" bounds TABLE_SHELL vertically so header cells stick on solid bg-surface while 8 rows scroll underneath.',
  "demo.docsB.tbExSortTitle": "Client-sorted rows with host state",
  "demo.docsB.tbExSortWhy":
    "Host owns sort state (useSortState) and sorts rows before passing them to Table — Table itself never sorts internally.",
  "demo.docsB.shWhen":
    "SortHeader renders the clickable label + direction arrow inside a <th> for sortable tables. It owns presentation and click dispatch only; sort state lives in useSortState (or your own state machine).",
  "demo.docsB.shVarActiveAsc":
    'sort.key === columnKey and sort.asc: accent label text-accent with ArrowUp glyph and aria-sort="ascending" on your <th>.',
  "demo.docsB.shVarActiveDesc":
    'sort.key === columnKey and !sort.asc: accent label with ArrowDown glyph (caller sets aria-sort="descending" on <th>).',
  "demo.docsB.shVarIdle":
    "Other columns (sort.key !== columnKey, including null sort): text-ink-3 with hover:text-ink and NO arrow glyph rendered at all.",
  "demo.docsB.shPropLabel":
    "Visible header label content (string or ReactNode) rendered inside the button before the arrow slot.",
  "demo.docsB.shPropColumnKey":
    "Column identifier K (string literal union recommended) passed back to onCycle on click and compared against sort.key.",
  "demo.docsB.shPropSort":
    "Current SortState<K> ({ key: K | null; asc: boolean }). Pass the same sort object to every column's SortHeader so only one wears accent + arrow.",
  "demo.docsB.shPropOnCycle":
    "Callback (key: K) => void invoked on button click with this header's columnKey. Pair with useSortState's cycleSort.",
  "demo.docsB.shBehTriCycle":
    "useSortState implements the 3-click cycle back to natural order: clicking a NEW column sets { key, asc: true }; clicking the SAME ascending column sets { key, asc: false }; clicking it again resets to { key: null, asc: true } (unsorted!). Never a permanent forced sort.",
  "demo.docsB.shBehAria":
    'SortHeader\'s inner Button has no aria-sort (aria-sort is only valid on <th>/columnheader). You MUST put aria-sort={sort.key === key ? (sort.asc ? "ascending" : "descending") : "none"} on the wrapping <th> yourself.',
  "demo.docsB.shBehTableLabel":
    'TableColumn.label accepts ReactNode, so <SortHeader> fits in Table\'s label slot — but TableColumn has no thProps and Table never sets aria-sort on its <th>. Use a plain <table> with your own <th aria-sort className="px-4 py-2.5"> (as in the playground) or TableBase/ProTable when aria-sort is required.',
  "demo.docsB.shBehOnlyProps":
    "SortHeaderProps has ONLY the four props above — there is no className, size or icon prop. Style layout/padding on the parent <th> and override label styles via label ReactNode if needed.",
  "demo.docsB.shBehButtonSkin":
    'Rides Button variant="bare" with type="button" and inline-flex items-center gap-1 text-control font-medium transition-colors — safe inside forms and never submits.',
  "demo.docsB.shRelTable":
    "Semantic Table shell — use custom <table> or SortHeader cells when you need aria-sort on headers.",
  "demo.docsB.shRelProTable":
    "Full-featured table component with built-in sorting/column pipelines when you outgrow manual headers.",
  "demo.docsB.shRelPagination":
    "Page navigation companion for sorted datasets whose page window is controlled by the host.",
  "demo.docsB.shRelButton": "Bare button atom underlying SortHeader's header button.",
  "demo.docsB.shExCycleTitle": "Full aria-sort table cycle",
  "demo.docsB.shExCycleWhy":
    "Plain <table> with explicit <th aria-sort> on each sortable column and rows re-sorted only while sort.key is non-null — click a header three times to return to natural order.",
  "demo.docsB.shExTwoColTitle": "Independent column switching",
  "demo.docsB.shExTwoColWhy":
    "Starting on the name column ascending; clicking category switches key immediately to ascending category before descending.",
  "demo.docsB.mtWhen":
    "Meter is a proportion bar on a surface-2 track (task progress or static gauge) and RingProgress is its circular SVG ring companion for compact context/todo readouts. Both are purely proportional and passive.",
  "demo.docsB.mtVarProgressbar":
    'role="progressbar" (Meter default): task/stream completion toward a known target. Always pass ariaLabel to name the track.',
  "demo.docsB.mtVarMeter":
    'role="meter": a static scalar measurement within a known range (usage quota, load, capacity) rather than an advancing task.',
  "demo.docsB.mtVarMinFill":
    "minFill (percent, default 0) sets a minimum painted fill floor — default 0 paints true 0% with no fake gold sliver; pass e.g. minFill={3} only for minimum-dot chart styling.",
  "demo.docsB.mtVarRing":
    "RingProgress draws an SVG arc with pathLength=100 (dashoffset is a plain percentage) starting at 12 o'clock via rotate(-90).",
  "demo.docsB.mtPropValue":
    "Current numeric value. Clamped to [0, max] before both aria-valuenow and fill ratio are computed — negative values and overflow values never paint below 0% or above 100%.",
  "demo.docsB.mtPropMax":
    "Upper bound denominator. When max <= 0 Meter returns null and renders NO track at all (guard denominators before mounting).",
  "demo.docsB.mtPropTrack":
    'Tailwind classes for the track <span>: MUST include height and width/flex classes — default is "h-1.5 w-24" (96px fixed width); use "h-1.5 w-full" or "h-1.5 flex-1" for fluid rows.',
  "demo.docsB.mtPropFill":
    'Tailwind background fill class for the inner bar span (default "bg-accent-strong"). Use token classes like bg-accent, bg-ok, bg-warning, bg-danger — never raw hex strings (string is merged as class names).',
  "demo.docsB.mtPropAria":
    "Accessible name for the track role: added as aria-label ONLY when non-empty. Omit only when decorative beside an already-labelling text node.",
  "demo.docsB.mtPropMinFill":
    "Minimum fill percentage (0–100 scale divided by 100) floor on ratio = max(minFill / 100, clamped / max), then capped at 1. Does NOT change aria-valuenow (ARIA stays truthful while only paint floor lifts).",
  "demo.docsB.mtPropRole":
    '"progressbar" (default, advancing task) or "meter" (static gauge). Sets role={role} on the track span and always exposes aria-valuemin={0}, aria-valuemax={max}, aria-valuenow={clamped}.',
  "demo.docsB.mtInheritTrack":
    "MeterProps has NO className prop — pass geometry/track classes through trackClassName and fill classes through fillClassName.",
  "demo.docsB.mtBehScaleX":
    "Meter fill animates transform: scaleX(ratio) on a full-size span from origin-left (rtl:origin-right in RTL) with transition-transform dur-base ease-standard — compositor-only transform animation with zero per-frame layout reflow.",
  "demo.docsB.mtBehAriaClamp":
    "Meter sets aria-valuenow to the raw clamped number (not Math.round) and aria-valuemin={0}/aria-valuemax={max} on the role span; outer element is a block overflow-hidden rounded-full bg-surface-2 <span>.",
  "demo.docsB.mtBehRingProps":
    'RingProgress props: value (required), max=100 (max<=0 falls back to safeMax 1), size=16 (px width/height attributes; className size-* overrides CSS box), strokeWidth=2.5 (viewBox units; radius = 11 - strokeWidth/2), trackClassName="stroke-surface-2", fillClassName="stroke-accent-strong", ariaLabel and className.',
  "demo.docsB.mtBehRingCap":
    'RingProgress uses strokeLinecap="round" only when pct > 0 and "butt" at exactly 0% (so 0 never paints a round dot cap). Fill uses stroke-* classes (not bg-*) and transition-[stroke-dashoffset] dur-base.',
  "demo.docsB.mtBehRingA11y":
    'RingProgress without ariaLabel renders ONLY a decorative <svg aria-hidden="true">; with ariaLabel it wraps that svg in <span role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.round(clamped)} aria-label={ariaLabel}>. RingProgress role is always progressbar (no meter variant prop).',
  "demo.docsB.mtRelProgressBar": "Top-of-viewport fixed 2px route/loading strip rather than an inline card gauge.",
  "demo.docsB.mtRelGauge": "Full chart-tier GaugeChart for instrument dashboards with dial scales and ticks.",
  "demo.docsB.mtRelStatistic":
    "Headline numeric readout with label/unit/delta slots often paired beside a Meter or RingProgress.",
  "demo.docsB.mtRelSparkline":
    "Compact trend history sparkline when direction over time matters more than current ratio.",
  "demo.docsB.mtExRolesTitle": "Static meter vs progressbar tracks",
  "demo.docsB.mtExRolesWhy":
    'Same Meter geometry on role="meter" (quota) and role="progressbar" (sync job), each with its own ariaLabel and minFill=0 default.',
  "demo.docsB.mtExRingTitle": "RingProgress stroke palette and sizes",
  "demo.docsB.mtExRingWhy":
    "strokeClass fills (stroke-accent-strong, stroke-ok, stroke-warning, stroke-danger) on pathLength=100 arcs — pass ariaLabel on standalone rings for progressbar semantics.",
  "demo.docsB.setWhen":
    "SettingParts (SettingsCard, SettingRow, SectionLabel) are the shared panel furniture for preferences, knowledge and stats sheets — icon-tile rows with right-hand or stacked controls inside one divided paper card.",
  "demo.docsB.setVarInline":
    "Default SettingRow: horizontal row on sm+ with icon + title/description left and shrink-0 control right; below sm it naturally stacks into a column with gap-3.",
  "demo.docsB.setVarStacked":
    "stacked: title row stays horizontal while children render below in a mt-4 sm:ps-14 block (indented 56px at sm+ to align with title text past 40px icon + 16px gap).",
  "demo.docsB.setVarCardLabel":
    "SettingsCard draws divide-y separators; SectionLabel is a bg-surface-2 band row meant to be placed directly inside SettingsCard alongside SettingRow fragments.",
  "demo.docsB.setPropIcon":
    "Required leading glyph node — rendered inside the 40px accent-soft rounded-xl IconTile (pass a size-4 lucide icon with aria-hidden).",
  "demo.docsB.setPropTitle": "Primary setting name (ReactNode) rendered in text-sm font-medium text-ink.",
  "demo.docsB.setPropDesc":
    "Secondary explanatory line under title in text-xs leading-relaxed text-ink-3; rendered only when truthy.",
  "demo.docsB.setPropChildren":
    "The control slot (Switch, Select, Segmented or readout) — placed on the right in inline rows or below title in stacked mode. Omit for a read-only info row.",
  "demo.docsB.setPropStacked":
    "Truthy forces the control below the label block; omitted/false uses responsive column-below-sm / row-at-sm+ layout.",
  "demo.docsB.setTypes":
    "Companion props on the same page: SettingsCardProps = { children: ReactNode; className?: string } (outer card shell) and SectionLabelProps = { label: string; actions?: ReactNode } (in-card section band with right slot).",
  "demo.docsB.setInheritClass":
    "SettingRow has NO className prop — style width/spacing on a wrapper or customize SettingsCard via its className. SettingsCard className merges after CARD_FLAT divide-y classes.",
  "demo.docsB.setBehShell":
    "SettingsCard is CARD_FLAT (rounded-card border border-line bg-surface, no drop shadow) + divide-y divide-line overflow-hidden — dividers come from the card parent, never per-row border-t, and passive cards carry no entrance animation.",
  "demo.docsB.setBehRowPad":
    "Inline SettingRow padding is px-5 py-5 (sm:px-6) with hover:bg-surface-2/40 transition-colors and sm:gap-8 column separation; stacked variant uses the same px/py rhythm with mt-4 child offset.",
  "demo.docsB.setBehLabel":
    "SectionLabel renders a <p> label (text-xs font-medium text-ink-3) inside a bg-surface-2 band (px-5 py-2.5 sm:px-6) — it is a visual band <p>, not an <h3> heading, and emits no divider of its own.",
  "demo.docsB.setMatSummary":
    "SettingParts are flat matte paper surfaces: CARD_FLAT ground with divide-line hairlines and warm ICON_TILE_SOFT accent-soft icon discs — calm inside drawers and settings sheets.",
  "demo.docsB.setMatCard":
    "CARD_FLAT = rounded-card border border-line bg-surface — the shadowless flat card tier for dense lists and settings groups.",
  "demo.docsB.setMatTile":
    "ICON_TILE_SOFT = grid shrink-0 place-items-center rounded-full bg-accent-soft text-accent, squared to rounded-xl and size-10 by IconTile.",
  "demo.docsB.setMatFrag":
    "Both fragments come from src/styles/fragments.ts and are composed inside SettingParts.tsx — reuse them instead of hand-rolling settings row skins.",
  "demo.docsB.setRelSwitch": "Standard right-hand boolean control for SettingRow children.",
  "demo.docsB.setRelSegmented":
    "Compact mode selector for stacked SettingRow children (e.g. quality/theme tier choice).",
  "demo.docsB.setRelSelect": "Dropdown choice control for inline or stacked setting rows.",
  "demo.docsB.setRelSlider": "Numeric range control for volume/brightness-style settings rows.",
  "demo.docsB.setExMixedTitle": "Inline rows, SectionLabel and stacked row",
  "demo.docsB.setExMixedWhy":
    "One SettingsCard with a SectionLabel band and three SettingRow children: two inline (status meta and tag chip) plus one stacked row.",
  "demo.docsB.setExSwitchTitle": "Live Switch control inside SettingRow",
  "demo.docsB.setExSwitchWhy":
    "Wire SettingRow children to a controlled Switch for immediate binary preferences inside one divided SettingsCard.",
  "demo.docsB.pbarWhen":
    "ProgressBar is the top-of-viewport 2px amber loading strip for route changes, print/screening transports and indeterminate transitions — not an inline bar for cards (use Meter for inline gauges).",
  "demo.docsB.pbarVarIndet":
    'value omitted (indeterminate): role="presentation" aria-hidden sliding third-width chunk riding the progress keyframes.',
  "demo.docsB.pbarVarDet":
    'value provided (0–100): determinate role="progressbar" with clamped width percentage and smooth width transition.',
  "demo.docsB.pbarPropValue":
    "Optional 0–100 progress value. Presence (value !== undefined, including value={0}) switches from indeterminate to determinate mode.",
  "demo.docsB.pbarInheritClass":
    "className merges onto the outer fixed track div (h-0.5 bg-surface-2) — geometry stays 2px tall unless you override h-*; inner fill span has no separate class prop.",
  "demo.docsB.pbarBehFixed":
    "Both modes render fixed inset-x-0 top-0 z-70 h-0.5: ProgressBar is viewport chrome, NOT an in-flow child — it never occupies space inside your DemoCard/container and always sits at the top of the browser viewport. z-70 sits above NavBar (z-50) and Drawer (z-60), below popovers/menus (z-90).",
  "demo.docsB.pbarBehAria":
    'Indeterminate mode hides the bar from assistive tech (role="presentation", aria-hidden="true" — pair with host text or aria-busy on the loading region if needed). Determinate mode exposes role="progressbar" with aria-valuemin={0}, aria-valuemax={100} and aria-valuenow={Math.round(value)} (rounded integer ARIA value, clamped 0–100 fill width).',
  "demo.docsB.pbarBehMotion":
    'When useMotionAllowed() is false (prefers-reduced-motion or <html data-motion="off"> / MotionProvider disabled), indeterminate mode collapses to a static full-width solid accent strip (w-full, no animate-progress) and determinate mode drops transition-[width] dur-base — loading state stays visible without motion.',
  "demo.docsB.pbarMatTokens":
    "Track paints bg-surface-2 and fill paints bg-accent-strong via token classes only — no gradients, no glass blur and no sheen layer on this 2px functional indicator.",
  "demo.docsB.pbarRelMeter": "Inline proportion bar/meter for cards and rows instead of viewport-fixed chrome.",
  "demo.docsB.pbarRelSkeleton":
    "Skeleton placeholders for first-load content shape rather than a global top progress strip.",
  "demo.docsB.pbarRelPingDot": "Inline liveness ping dot for compact run/stream indicators.",
  "demo.docsB.skWhen":
    "Skeleton is the loading-ghost bar (the .zjs-skeleton CSS primitive from tokens/skeleton.css) for holding content geometry before async text, cards or lists arrive. Its only job is reserving exact layout space.",
  "demo.docsB.skVarClass":
    "className sets slot geometry — default is block h-4 w-full (a 1rem full-width bar) and cn() merges your h-*/w-*/rounded-* overrides on top (e.g. h-5 w-2/3 or size-10 rounded-full).",
  "demo.docsB.skVarChildren":
    'children pass through inside the <span> (rarely needed for solid bars) — everything inside stays inside an aria-hidden="true" decorative node.',
  "demo.docsB.skInheritClass":
    "Only className and children exist on SkeletonProps — there are no width, height, radius, variant or animated props (geometry is pure Tailwind classes).",
  "demo.docsB.skBehAria":
    'Skeleton ALWAYS renders <span aria-hidden="true" className={cn("zjs-skeleton block h-4 w-full", className)}>. Never remove aria-hidden; communicate busy state on the surrounding region via aria-busy="true" and real text live-region status outside the skeleton.',
  "demo.docsB.skBehCss":
    "Visual skin comes from .zjs-skeleton in skeleton.css (shipped with @hezhijie0327/zjdesign/tokens), including its ::after zjs-skeleton-sweep shimmer — it is NOT a fragment from fragments.ts. Without the tokens stylesheet imported, .zjs-skeleton has no sweep paint.",
  "demo.docsB.skBehMotion":
    "Sweep intensity/motion honors the family reduced-motion and MotionProvider switches via --skeleton-sweep-alpha (off tiers stop the sweep while keeping the static matte skeleton surface so loading geometry never vanishes).",
  "demo.docsB.skBehBench":
    "The Playground above starts with loading=true and auto-resolves after an 1800ms timer to settled content, unmounting every .zjs-skeleton on this page (including any below) — press Replay to re-run. Real hosts swap skeleton out once data arrives and must match loaded card tracks to avoid CLS.",
  "demo.docsB.skRelSpinner":
    "Pair indeterminate ring Spinner (inline small waits) with Skeleton blocks (content placeholders) from the atoms spinner/skeleton page.",
  "demo.docsB.skRelProgressBar": "Top-of-viewport thin amber route transport strip for page-level navigation waits.",
  "demo.docsB.skRelStatistic":
    "Final numeric readout whose geometry skeleton placeholders should mirror while loading.",
  "demo.docsB.ufWhen":
    "UsageFooter is the single settled run footer row shared by LLM/token reports: soft model pill on the left, mono icon metric clusters in a hidden-scrollbar scroller, optional guard halt note and pinned outcome stamp on the right.",
  "demo.docsB.ufVarModel":
    'model={{ name, title?, icon? }}: renders a max-w-56 neutral soft Badge pill with BrainCircuit fallback icon and dir="auto" truncate name.',
  "demo.docsB.ufVarSegments":
    "segments: metric clusters (icon + pre-formatted value) each wrapped in a Tooltip labeled by seg.title ?? seg.label — numbers themselves stay inline, explanations in tooltips.",
  "demo.docsB.ufVarHalt":
    "halt={{ label, detail?, icon? }}: warning-colored guard note with Flag fallback icon; full sentence detail lives in a Tooltip so a guard note never stretches the meta row.",
  "demo.docsB.ufVarOutcome":
    "outcome={{ tone, text, icon? }}: trailing shrink-0 stamp (ok/warn/danger/neutral) — every finish state gets a visible stamp and truncation/refusal are never swallowed.",
  "demo.docsB.ufPropModel":
    "Model info { name: string; title?: string; icon?: ReactNode } | null. Renders pill only when model?.name is non-empty; model null/omitted hides the pill.",
  "demo.docsB.ufPropSegments":
    "UsageSegment[] ({ key?, icon?, title?, label?, value? }) rendered in array order inside the single horizontal scroller. Value is pre-formatted (use formatTokens for token counts).",
  "demo.docsB.ufPropHalt":
    "{ label: string; detail?: string; icon?: ReactNode } | null — tooltip only mounts when halt.detail is truthy AND differs from halt.label (halt.detail !== halt.label).",
  "demo.docsB.ufPropOutcome":
    'UsageOutcome { tone: "ok" | "warn" | "danger" | "neutral"; text: string; icon?: ReactNode } | null — always pinned to the far end outside the metrics scroller.',
  "demo.docsB.ufInheritClass":
    "className merges onto the outer zjs-print-hide row div. Keep it full-width and min-w-0 inside flex parents so the internal scroller can shrink.",
  "demo.docsB.ufBehScoller":
    "Layout is one flex-nowrap row: left cluster is flex min-w-0 flex-1 basis-0 flex-nowrap overflow-x-auto whitespace-nowrap with SCROLLBAR_NONE (scrollbar hidden, touch swipe preserved on 320px screens), while outcome sits outside as shrink-0 and never gets scrolled away.",
  "demo.docsB.ufBehTones":
    "outcome.tone maps to text color only: ok → text-ok, warn → text-warning, danger → text-danger, neutral → text-ink-3. Text label always renders beside optional icon, so color is never the sole signal.",
  "demo.docsB.ufBehFormat":
    'formatTokens(count): >= 1,000,000 returns round1(count / 1e6) + "M"; >= 1,000 returns round1(count / 1e3) + "k"; else String(count). round1 keeps at most 1 decimal (Math.round(v*10)/10), so 1_000_000 formats as "1M" and 128_400 as "128.4k".',
  "demo.docsB.ufBehAdapter":
    'buildTokenUsageView(input, t) is the pure mapper returning Pick<UsageFooterProps, "model" | "segments" | "outcome">: builds input/output/thoughts(speed)/cost/cache/reasoning/extraMetrics segments with package i18n labels (via useZjT() or translateZj(locale)), computes cache % from cacheHitPercent or cachedTokens/inputTokens, maps status done/interrupted/error to outcome tone and accepts formatTokens/labels overrides.',
  "demo.docsB.ufMatSummary":
    "UsageFooter is quiet metadata chrome on the run surface: soft neutral Badge for model, mono tabular numerals for token figures, glass Tooltip bubbles on hover and warning/danger ink reserved for guard/outcome tones.",
  "demo.docsB.ufMatScroll":
    "SCROLLBAR_NONE applies [scrollbar-width:none] and webkit scrollbar hiding to the left metric cluster so the single-line strip has no visible scrollbar chrome while staying scrollable.",
  "demo.docsB.ufMatBadge":
    'Model pill uses Badge tone="neutral" variant="soft" (bg-surface-2 text-ink-2) — never a loud gold stamp for metadata.',
  "demo.docsB.ufMatFrag":
    "SCROLLBAR_NONE is imported by UsageFooter.tsx from fragments.ts; Badge and Tooltip are composed from their canonical atoms/elements.",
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
    "Text is the typography atom for inline/component copy on token-driven font tracks, type scales and ink tones. Use it instead of hand-writing font-size/color class strings on spans and paragraphs.",
  "demo.docsB.txtVarSerif":
    'font="serif" + size="lg" or larger: editorial voice for pull quotes, card subtitles and display lines.',
  "demo.docsB.txtVarSans":
    'font="sans" (default): UI body copy — pair size="sm" (default) or "base" with tone="ink" / "ink-2".',
  "demo.docsB.txtVarMono":
    'font="mono" with tone="ink-3" and size="xs": machine meta line (dates, counters, token readouts) at the 12px info floor.',
  "demo.docsB.txtVarTone":
    "tone carries semantic color only (ink/ink-2/ink-3, accent/accent-hover, danger/warning/ok) — never raw hex colors.",
  "demo.docsB.txtPropChildren": "Text content node (ReactNode, required). Rendered as-is inside the chosen tag.",
  "demo.docsB.txtPropSize":
    "Type scale rung from TextSize. Source comment marks xs (12px) as the family informational floor even though micro/chip rungs exist in the ladder.",
  "demo.docsB.txtPropTone":
    'Semantic text color from TextTone (default "ink"). Accent tone is for emphasis/links-on-paper, not body paragraphs.',
  "demo.docsB.txtPropWeight":
    'Font weight on the 400/500/600/700 ladder ("normal" | "medium" | "semibold" | "bold"). Omitted (undefined) leaves weight inherited.',
  "demo.docsB.txtPropFont": 'Font track: "sans" (UI, default), "serif" (editorial voice), or "mono" (meta and code).',
  "demo.docsB.txtPropItalic":
    "Italic emphasis (default false): applies true italic faces on Latin while family CSS font-synthesis: weight keeps CJK from faux-slanting.",
  "demo.docsB.txtPropAs":
    'Rendered element tag: "span" (default, inline), "p" (paragraph block) or "div" (block box). Never renders heading tags (use SectionHeading for headings).',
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
    "Icon wraps a glyph (typically a lucide <svg>) in a fixed square sizing box with explicit decorative vs labelled semantics. Prefer IconButton when the icon itself must be clickable.",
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
    "className merges onto the square wrapper <span> after inline-flex shrink-0 items-center justify-center [&>svg]:size-full and size class.",
  "demo.docsB.icnBehSquare":
    "Wrapper classes include [&>svg]:size-full and shrink-0: a 24px-default lucide <svg> never gets width-squeezed into a non-square glyph inside flex rows.",
  "demo.docsB.icnBehInnerAria":
    'Icon does not touch the inner child\'s props — keep aria-hidden="true" on the lucide child when using label (as recommended) or pass decorative svg so screen readers never double-announce.',
  "demo.docsB.icnRelIconButton": "Interactive clickable icon button when the glyph triggers an action.",
  "demo.docsB.icnRelServiceIcon":
    "Brand/service glyph avatar when showing third-party service marks rather than UI icons.",
  "demo.docsB.icnRelTypography": "Text atom for labels that sit beside decorative Icons.",
  "demo.docsB.icnExTitle": "Labelled and decorative icon sizes",
  "demo.docsB.icnExWhy":
    'Standalone status icon with label=role="img" beside a decorative size row labelled by adjacent text.',
  "demo.docsB.secWhen":
    "This page groups three section/composition atoms: SectionHeading (rule/plain section titles), EmptyState (zero-data card or bare notice) and Typewriter (character-reveal line). SectionHeading's API is tabled below; the other two contracts are documented in types and behavior.",
  "demo.docsB.secVarRule":
    'variant="rule" (default): mono META index + bold serif title + flex-1 hairline bg-line running to the edge + optional META hint.',
  "demo.docsB.secVarPlain":
    'variant="plain": ZJBlog list-page heading block — accent mono eyebrow, serif title, optional hidden-below-sm en EYEBROW, description and right hint/actions.',
  "demo.docsB.secVarLevels":
    "level 2 (default) is a section heading; level 1 renders page-title type scale (bold 700) — use as to override the HTML tag independently while keeping level's visual recipe.",
  "demo.docsB.secPropTitle":
    "Heading content node (required ReactNode). SectionHeading always renders it (use EmptyState when an optional non-rendered title is desired).",
  "demo.docsB.secPropLevel":
    "Visual + default semantic level: 2 (default, h2) or 1 (h1). Drives font size and weight in both variants.",
  "demo.docsB.secPropAs":
    'Explicit tag override "h1" | "h2" | "h3" | "p": defaults to h1 when level=1 else h2 (as="p" makes a decorative non-heading title).',
  "demo.docsB.secPropVariant":
    '"rule" (default hairline-to-edge showcase rhythm) or "plain" (list-page header block). Controls which slots actually render.',
  "demo.docsB.secPropEyebrow":
    "Small mono index/eyebrow before the title — rendered with META in rule variant and with font-mono text-sm font-medium text-accent in plain variant.",
  "demo.docsB.secPropEn":
    "Small English mono eyebrow rendered after the title with EYEBROW classes and hidden below sm: (pass empty/omit to hide).",
  "demo.docsB.secPropHint":
    "Right-side muted meta node (count or readout) rendered in META — sits after the hairline in rule and beside actions in plain.",
  "demo.docsB.secPropDesc":
    'Muted line under title (mt-1 max-w-2xl text-sm text-ink-2) — rendered ONLY in variant="plain"; rule variant ignores description.',
  "demo.docsB.secPropActions":
    'Trailing buttons/pills slot — rendered ONLY in variant="plain" on the right with hint (rule variant has no actions slot).',
  "demo.docsB.secPropId": "DOM id placed on the Heading element (useful for aria-labelledby or anchor targets).",
  "demo.docsB.secInheritClass":
    "className target differs by variant: merges onto the <Heading> flex row in rule variant (which has mb-5 scroll-mt-20 mt-[var(--section-gap)]), and onto the outer wrapper <div> in plain variant (mb-10 flex flex-wrap items-end justify-between gap-4).",
  "demo.docsB.secBehEmptyProps":
    'EmptyState props: icon? (ReactNode — cloned to size-7 when element/svg, shown in a 56px ICON_TILE_SOFT size-14 disc with aria-hidden), eyebrow?, title? (heading omitted entirely if title falsy — never an empty heading!), line?, children? (supporting body, NOT action buttons), action? (ONE centered action slot), hint?, heading? ("h2" default or "h1" for sole-page-heading scenes), id?, progress?, bare? (false default), className?.',
  "demo.docsB.secBehEmptyProgress":
    "EmptyState shells and progress: default wraps content in CARD mx-auto max-w-lg px-6 py-10 text-center; bare=true drops shell to a plain text-center div for hosts that already provide a card (like NotFound). progress renders label + Meter (max=total, value=done, h-1 w-full) when total > 0, a static 0-value progressbar track when total <= 0, and a ghost Cancel Button ONLY when both progress.cancelLabel and progress.onCancel are supplied.",
  "demo.docsB.secBehTypewriter":
    'Typewriter({ text, interval = 60, className }): renders <p className={cn("zj-typewriter", className)}>. EVERY character mounts in the DOM from frame one, with unrevealed characters wrapped in an invisible (visibility: hidden) inner span — text-wrap: balance line breaks are locked from the start and never re-balance while typing. data-next="" marks the active caret character in behaviors.css. When motion is disallowed, all characters show immediately with no caret and no timer.',
  "demo.docsB.secMatSummary":
    "SectionHeading and EmptyState combine matte paper cards, hairline bg-line rules, mono META/EYEBROW eyebrows and soft gold icon discs — classic paper-and-ink section furniture without glass.",
  "demo.docsB.secMatEyebrow":
    "EYEBROW = font-mono text-xs uppercase tracking-[0.2em] text-ink-3 — the tracked mono eyebrow for SectionHeading en labels and EmptyState eyebrows.",
  "demo.docsB.secMatMeta":
    "META = font-mono text-xs text-ink-3 — rule variant index/hint and plain variant hint typography.",
  "demo.docsB.secMatCard":
    "CARD = rounded-card border border-line bg-surface paper-optics shadow-card — EmptyState's default card shell when bare=false.",
  "demo.docsB.secMatTile":
    "ICON_TILE_SOFT = soft accent disc ground (bg-accent-soft text-accent) used by EmptyState's 56px icon disc.",
  "demo.docsB.secMatFrag":
    "EYEBROW and META are used by SectionHeading.tsx; CARD and ICON_TILE_SOFT are imported by EmptyState.tsx — all four are real exported fragments.",
  "demo.docsB.secRelSectionOutline":
    "Reader & TOC layout surface for document outlines rather than section title chrome.",
  "demo.docsB.secRelNotFound": '404 page composition built on bare EmptyState inside a PAPER_CARD with heading="h1".',
  "demo.docsB.secRelDetailHeader": "Full detail-page header block with cover/actions/meta/tag slots and page h1.",
  "demo.docsB.secExPlainTitle": "Plain heading with eyebrow, hint and as override",
  "demo.docsB.secExPlainWhy":
    'level={2} with as="h3" keeps the 2xl serif visual recipe while emitting an h3 tag; hint and description render in plain variant.',
  "demo.docsB.secExRuleTitle": "Default rule heading with hairline to edge",
  "demo.docsB.secExRuleWhy":
    'Default variant="rule" emits an h2 flex row with META eyebrow, text-xl serif title and flex-1 bg-line rule — description/actions would be ignored here.',
  "demo.docsB.pcWhen":
    "ProjectCard is the ZJBlog selected-work paper card: a straight PAPER_CARD (0° tilt, no tape) inside one wrapping link, pairing an aspect-controlled cover with index/domain meta, serif title and clamped description.",
  "demo.docsB.pcVarPhi":
    'mediaAspect="phi" (default): cover box uses aspect-phi (var(--aspect-phi) = 1.618:1) — canonical portrait-ish project cover.',
  "demo.docsB.pcVarWide":
    'mediaAspect="wide": cover box uses aspect-[21/9] banner — the canonical replacement for deep [&_.aspect-phi] overrides in compact grids.',
  "demo.docsB.pcVarCompact":
    "compact: tighter body padding (px-2 pt-3 pb-2), text-base title, text-xs description and text-4xl branded initial instead of default text-sm/text-5xl.",
  "demo.docsB.pcVarCover":
    "image provided renders load-aware Image atom (fit cover, width 640 height 396); omitted renders branded paper cover with big initial + shortName.",
  "demo.docsB.pcPropTitle":
    'Card title string (required). Also drives shortName (text before " - " or " — " separator) used on the branded cover initial.',
  "demo.docsB.pcPropLink": "Destination href passed to linkComponent ?? BareLink on the outer wrapping <a>.",
  "demo.docsB.pcPropIndex":
    '0-based card index (required number): formatted as String(index + 1).padStart(2, "0") in the mono meta line (index 0 renders "01").',
  "demo.docsB.pcPropMediaAspect": '"phi" (default, aspect-phi 1.618:1) or "wide" (aspect-[21/9] 21:9 banner).',
  "demo.docsB.pcPropHeading":
    'Heading tag for the card title: "h2" (default on list pages) or "h3" (inside an h2 section).',
  "demo.docsB.pcPropCompact":
    "Compact skin flag (default false) tightening cover type, paddings and title/description sizes.",
  "demo.docsB.pcPropShowDate":
    "Whether to print the date line under the description — renders only when showDate && date are both truthy (default true).",
  "demo.docsB.pcPropDescription":
    "Optional summary clamped with line-clamp-2 (two lines max) inside a flex-1 wrapper div so -webkit-box clamp is not blockified away.",
  "demo.docsB.pcPropImage":
    'Optional cover image src passed to the Image atom with size-full/fallbackClassName="size-full" so failed images keep cover geometry.',
  "demo.docsB.pcPropDomain":
    "Optional domain/hostname label in the meta line after the vertical Divider (truncates on long domains).",
  "demo.docsB.pcPropDate":
    "Optional date string rendered under the description (respects showDate). Pure date string, not formatted by component.",
  "demo.docsB.pcPropLinkComponent":
    "SPA link component for internal routes; defaults to BareLink. Receives className (group group-lift block h-full rounded-card) and href.",
  "demo.docsB.pcInheritClass":
    "className merges onto the outer Link (<a>) element (not the inner <article>) — useful for grid item alignment; card paper shell stays on inner PAPER_CARD article.",
  "demo.docsB.pcBehIconMap":
    "Icon map boundary is automatic: link matching /^https?:\\/\\//i renders lucide ExternalLink (third-party external URL), otherwise ArrowUpRight (internal family/SPA jump) — never hand-override with the wrong direction glyph.",
  "demo.docsB.pcBehLift":
    "Outer Link carries group group-lift and inner article carries group-lift-face: paper lift + shadow-pop run on fine-pointer hover only (never focus-within, touch or reduced-motion traps), and inner card is 0° PAPER_CARD with no tape.",
  "demo.docsB.pcBehConcentric":
    "Concentric cover corners: article has p-2 (8px) padding and cover box uses rounded-[calc(var(--radius-card)-0.5rem)] so inner radius + inset equals outer card radius (17 - 8 = 9px).",
  "demo.docsB.pcBehCoverText":
    "Branded cover (no image) takes shortName = title.split(/\\s+[-—]\\s+/)[0] and renders shortName.charAt(0) as large serif accent initial above mono tracked shortName text.",
  "demo.docsB.pcMatSummary":
    "ProjectCard is pure paper content: straight cotton PAPER_CARD matte optics with contact shadow and lift-on-hover shadow-pop, serif CARD_TITLE voice and mono META metadata.",
  "demo.docsB.pcMatCard":
    "PAPER_CARD = rounded-card bg-paper paper-optics shadow-card — cotton paper stock for reading/showcase cards.",
  "demo.docsB.pcMatTitle":
    "CARD_TITLE serif typography (with compact size adjustment and group-hover:text-accent link emphasis).",
  "demo.docsB.pcMatMeta": "META mono typography on the zero-padded index + domain line and the optional date line.",
  "demo.docsB.pcMatFrag":
    "All three fragments are imported directly by ProjectCard.tsx — never replace paper-optics with glass on content cards.",
  "demo.docsB.pcRelProfile":
    "Person/entity identity card (ProfileCard) for people and organizations rather than projects.",
  "demo.docsB.pcRelScenesProfile": "Entity profile scene card with richer structured fields.",
  "demo.docsB.pcRelDetailHeader": "Detail header hero block a ProjectCard grid links through to.",
  "demo.docsB.pcRelPostList": "Vertical divided article list alternative for text-first editorial entries.",
  "demo.docsB.pcExWideCompactTitle": "Wide 21:9 compact card with h3 title",
  "demo.docsB.pcExWideCompactWhy":
    'mediaAspect="wide" + compact without image renders the branded cover on a 21:9 box and keeps semantic heading at h3 inside an h2 section.',
  "demo.docsB.tabsWhen":
    "Tabs switches between sibling panels or filtered views inside one surface. All three skins ride ONE APG tablist implementation via TabButton; use Segmented or ToggleGroup instead when the control filters in-place without tabpanel semantics.",
  "demo.docsB.tabsVarUnderline":
    "underline (default): bare TabButton row (px-4 py-2 text-control) with amber indicator bar — the ZJSearch results-tab language.",
  "demo.docsB.tabsVarPill":
    "pill: rounded-full bordered pills — active one is solid gold (border-accent-strong bg-accent-strong font-medium text-accent-contrast), idle ones have border-line.",
  "demo.docsB.tabsVarTouch":
    "touch: wraps cells in TABLIST shell (rounded-2xl border bg-surface p-2) using SEGMENT_TOUCH cells that wrap whole instead of overlapping on narrow screens.",
  "demo.docsB.tabsVarStandalone":
    'TabButton alone (without role="tab") renders an aria-pressed toggle button (filter chips) rather than role="tab".',
  "demo.docsB.tabsPropTabs":
    "Tab descriptors { id: Id; label: ReactNode; icon?: TabIcon; title?: string; badge?: ReactNode; key?: string; controls?: string } (generic Id extends string).",
  "demo.docsB.tabsPropSelected":
    "Selected tab id (controlled). If selected matches no tab.id, the first tab receives the roving tabIndex=0 fallback.",
  "demo.docsB.tabsPropOnSelect":
    "Callback (id: Id, event: MouseEvent | KeyboardEvent) => void fired on click AND on arrow/Home/End key navigation (automatic activation).",
  "demo.docsB.tabsPropVariant": 'Skin selection across the single APG behavior core: "underline" | "pill" | "touch".',
  "demo.docsB.tabsPropIdPrefix":
    'Sets each tab button id to idPrefix + "-" + tab.id so controlled panels can wire aria-labelledby against it.',
  "demo.docsB.tabsPropAriaLabel":
    'aria-label placed on the role="tablist" container div (Tabs itself is the tablist row). Always pass ariaLabel for screen-reader context.',
  "demo.docsB.tabsInheritClass":
    "className merges onto the tablist shell: underline uses flex shrink-0 items-center, pill uses flex shrink-0 items-center gap-2, and touch uses TABLIST — none adds overflow-x-auto by default.",
  "demo.docsB.tabsBehKeyboard":
    "One APG keyboard handler across all variants: ArrowRight/ArrowDown wrap to next tab, ArrowLeft/ArrowUp wrap to previous, Home jumps to first and End to last — every move calls onSelect(nextId, event), preventDefault()s and focuses the target tab (automatic activation, roving tabindex).",
  "demo.docsB.tabsBehAria":
    'Inside Tabs, TabButton receives role="tab" so it sets aria-selected (and NEVER aria-pressed) and tabIndex={0|-1}. Standalone TabButton (role undefined) omits aria-selected and sets aria-pressed={selected} — one button primitive, correct ARIA per context.',
  "demo.docsB.tabsBehIcon":
    'TabIcon = ComponentType<{ className?: string }> | ReactNode. Tabs.tsx computes iconClass = variant === "pill" ? "size-4 shrink-0" : "size-3.5 shrink-0" and passes iconClassName = variant === "underline" ? undefined : iconClass: pill icons get "size-4 shrink-0", touch icons get "size-3.5 shrink-0", and underline passes undefined so TabButton\'s default parameter ("mt-[3px] size-3.5 shrink-0") applies. Component icons render <Icon className={iconClassName} /> directly; non-component ReactNode icons render inside <span aria-hidden="true" className={cn("inline-flex shrink-0 items-center justify-center", iconClassName)}> so the wrapper holds the size box and inner custom icon classes are never overwritten.',
  "demo.docsB.tabsBehControls":
    'tab.controls forwards to aria-controls on the tab button and tab.badge renders after the label in ALL variants (counts or status dots). Pair with idPrefix + host-rendered <div role="tabpanel" id={tab.controls} aria-labelledby={idPrefix + "-" + tab.id}> panels — panels are rendered by the host, not Tabs.',
  "demo.docsB.tabsBehReveal":
    "On selection or tabs.length change, Tabs finds the nearest ancestor (or self) whose computed overflowX is auto|scroll and scrollWidth > clientWidth, then calls scroller.scrollBy({ left }) to bring the selected tab into horizontal view — horizontal-only scrolling that never touches vertical page scroll and respects motionAllowed (smooth vs instant).",
  "demo.docsB.tabsBehTabButton":
    'TabButton props beyond Tabs usage: icon, label (required), selected=false, badge, indicator=true, iconClassName="mt-[3px] size-3.5 shrink-0" plus native ButtonHTMLAttributes (children omitted — pass label instead). Indicator bar is absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent-strong whose opacity toggles 100/0.',
  "demo.docsB.tabsMatSummary":
    "Tabs separates into three material registers on paper: hairline amber underline on bare paper, solid gold stamp pills, and a recessed surface TABLIST tray with gold segment cells.",
  "demo.docsB.tabsMatTablist":
    "TABLIST = flex flex-wrap gap-1.5 rounded-2xl border border-line bg-surface p-2 — the touch variant's wrapping tray.",
  "demo.docsB.tabsMatTouch":
    "SEGMENT_TOUCH base cell geometry (content-basis growing cells) paired with ACTIVE / IDLE state skins.",
  "demo.docsB.tabsMatActive":
    "SEGMENT_TOUCH_ACTIVE: bg-accent-strong font-medium text-accent-contrast — solid gold stamp fill on selected touch segment.",
  "demo.docsB.tabsMatIdle":
    "SEGMENT_TOUCH_IDLE: text-ink-2 hover:bg-surface-2 hover:text-ink — quiet matte idle segments in the tray.",
  "demo.docsB.tabsMatFrag":
    "All four fragments are imported by Tabs.tsx and applied only on the touch variant; underline and pill compose TabButton class overrides.",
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
    "PostNav renders adjacent previous/next article cards at the foot of an editorial detail page so readers can continue linearly inside a section.",
  "demo.docsB.pnVarPair":
    "Both prev and next: two cards in a 2-column grid from sm: up (1 column below sm) — prev left-aligned, next right-aligned.",
  "demo.docsB.pnVarBoundary":
    "Only prev or only next (first/last post boundary): missing prev leaves an empty <span /> in column 1 so next still aligns right in column 2; missing next simply leaves column 2 empty.",
  "demo.docsB.pnVarHrefs":
    "hrefFor override vs default base + slug + trailing slash: full href builder wins whenever provided, otherwise trailing slash after slug is automatic.",
  "demo.docsB.pnPropPrev":
    "Previous adjacent post { slug: string; title: string } — computed by the host (adjacent query), never inferred by PostNav.",
  "demo.docsB.pnPropNext": "Next adjacent post { slug: string; title: string } or omitted at series end.",
  "demo.docsB.pnPropHrefBase":
    'Base path prepended before slug when hrefFor is omitted — must end with "/" if you want separation because default href is hrefBase + slug + "/".',
  "demo.docsB.pnPropHrefFor":
    "Optional full href builder (item: PostNavLinkItem) => string — overrides hrefBase+slug for hash routers or query URLs.",
  "demo.docsB.pnPropLink":
    "Host SPA link component (LinkComponent) defaulting to BareLink; receives href and card className.",
  "demo.docsB.pnPropLabels":
    'Partial { nav?: string; prev?: string; next?: string } override — defaults to package catalog t("post.nav"), t("post.prev"), t("post.next").',
  "demo.docsB.pnInheritClass":
    'className merges onto the outer <nav> which defaults to "print-hide mt-12 grid grid-cols-1 gap-3 border-t border-line pt-8 sm:grid-cols-2" — override mt-12 for tighter placement.',
  "demo.docsB.pnBehNull":
    "Returns null when neither prev nor next is supplied — boundary empty state produces zero DOM output and no empty nav landmark.",
  "demo.docsB.pnBehLabels":
    "Prev card eyebrow row pairs ArrowLeft + L.prev in META (left aligned); next card eyebrow row pairs L.next + ArrowRight in META and uses text-end on the link so title and arrow align right.",
  "demo.docsB.pnBehPrint":
    "Always carries print-hide plus mt-12 border-t pt-8 — adjacent article navigation is interactive chrome kept off printed pages.",
  "demo.docsB.pnMatSummary":
    "PostNav links are paper content cards with paper lift on hover (CARD_HOVER_LIFT) and a warm accent border on hover, with mono META eyebrow labels.",
  "demo.docsB.pnMatLift":
    "CARD_HOVER_LIFT = CARD + transition-shadow dur-base hover:shadow-pop + card-lift paper-lift behavior, combined here with p-4 hover:border-accent.",
  "demo.docsB.pnMatMeta": "META styles the mono prev/next directional eyebrow above each truncated card title.",
  "demo.docsB.pnMatFrag": "CARD_HOVER_LIFT and META are imported by PostNav.tsx from fragments.ts.",
  "demo.docsB.pnRelBreadcrumb":
    "Upward hierarchy trail at the top of an article rather than lateral adjacent articles.",
  "demo.docsB.pnRelPostList": "Full chronological post list from which PostNav adjacency is computed.",
  "demo.docsB.pnRelBareLink": "Default plain anchor underlying PostNav links when linkComponent is omitted.",
  "demo.docsB.pnExTitle": "Adjacent post pair with custom hrefs",
  "demo.docsB.pnExWhy":
    "Uses hrefFor for hash-safe URLs and a linkComponent that intercepts demo clicks so inspecting the specimen never navigates away.",
  "demo.docsB.agWhen":
    'This page documents SearchBox variant="field" with singleLine={false} — the family\'s multi-line auto-growing plain-text field after AutoGrowTextarea was retired. All editable text/search/chat/inline fields ride the ONE TipTap input engine.',
  "demo.docsB.agVarField":
    'variant="field": generic TipTap text field on INPUT field-optics rounded-field shell — NO role="searchbox", NO <form role="search"> and NO default magnifier.',
  "demo.docsB.agVarGrow":
    "singleLine={false} on field: shell switches from min-h-10 items-center to min-h-16 items-start and grows with content until maxHeight, then scrolls inside.",
  "demo.docsB.agVarPlain":
    'format defaults to "text" on variant="field": literal *, #, < characters stay plain text and are NEVER markdown-escaped or parsed as HTML.',
  "demo.docsB.agVarVsCapsule":
    'Compare variant="capsule" (h-12 search pill in <form role="search"> with magnifier, clear and gold submit circle) vs variant="field" (generic input trigger/body shell).',
  "demo.docsB.agPropValue":
    "Controlled text value (string, required). Pass through onChange to update state — never use defaultValue (not a prop).",
  "demo.docsB.agPropOnChange":
    'Value change callback (value: string) => void fired on every editor update with serialized plain text (for field format="text").',
  "demo.docsB.agPropVariant":
    '"capsule" (default h-12 search pill), "panel" (bordered filter field, no form), "bare" (chrome-less composer in wrapping card) or "field" (generic text field INPUT shell).',
  "demo.docsB.agPropFormat":
    '"markdown" | "text". Omitted: defaults to "text" on variant="field", otherwise undefined (TipTap default "markdown"). Note singleLine=true always emits plain getText() regardless of format.',
  "demo.docsB.agPropSingleLine":
    'Resolved internally as singleLine ?? !isBareVariant — so on variant="field" it defaults to TRUE (one-line)! Pass singleLine={false} explicitly for multi-line auto-grow. On bare it defaults to false.',
  "demo.docsB.agPropMaxHeight":
    'CSS max-height string (e.g. "120px" or "8rem") forwarded to TipTapEditor\'s maxHeight — applied as inline max-height with overflow-y: auto once content grows past it (a CSS length, NOT a Tailwind class).',
  "demo.docsB.agPropPlaceholder":
    'Placeholder text. Defaults to "" (empty string!) on variant="field" and to t("search.placeholder") on other variants — pass placeholder explicitly for field.',
  "demo.docsB.agPropLabel":
    'Accessible aria-label on the editable surface; defaults to package catalog t("search.inputLabel") when omitted. Does not draw a visible label above the box.',
  "demo.docsB.agPropInvalid":
    'Invalid state (default false): switches shell focus ring to INPUT_INVALID (border-danger/60 focus-within:ring-danger/20) and sets aria-invalid="true" on editor.',
  "demo.docsB.agPropDisabled":
    "Disabled state (default false): sets TipTap editable=false (editor not recreated) and adds pointer-events-none opacity-40 on the field shell.",
  "demo.docsB.agPropPrefix":
    'Leading ReactNode slot rendered inside a shrink-0 text-ink-3 [&>svg]:size-4 span on variant="field" (on panel/capsule the default Search magnifier renders instead and prefix is ignored).',
  "demo.docsB.agPropSuffix":
    "Trailing ReactNode slot (unit label or icon) before the clear button, rendered in a shrink-0 text-ink-3 [&>svg]:size-4 span.",
  "demo.docsB.agPropHideSubmit":
    "Capsule-only flag (default false) hiding the gold submit circle. Field never renders a submit circle regardless of hideSubmit.",
  "demo.docsB.agInheritClass":
    'className merges onto SearchBox\'s outer wrapper <div className="w-full relative ..."> (around the field shell and suggestion Popover), NOT directly on the INPUT inner shell.',
  "demo.docsB.agBehSingleDefault":
    "Defaults on field: singleLine = singleLine ?? !isBareVariant = true, toolbar = toolbar ?? (isBareVariant && !singleLineFinal) = false, compact = compact ?? !isBareVariant = true. Only singleLine={false} unlocks multi-line growth.",
  "demo.docsB.agBehTipTap":
    'Rides TipTapEditor directly: format="text" + multi-line emits current.getText({ blockSeparator: "\\n" }) in onChange (preserves line breaks as \\n, never escapes # or *). singleLine=true flattens pasted newlines to spaces via transformPastedText and uses getText().',
  "demo.docsB.agBehClear":
    'On non-panel variants (including field), an IconButton clear (X) button renders whenever value.length > 0. Clicking runs clear(): if onClear prop is provided it calls ONLY onClear() (your handler must clear value!), else calls onChange("") + setOpen(true); both paths re-focus the editor afterwards.',
  "demo.docsB.agBehSubmit":
    "Enter submit is owned by SearchBox's capture handler (runs only when onSubmit is provided, !disabled, not composing (isComposing || keyCode !== 229) and !event.defaultPrevented): single-line / panel / capsule submit on plain Enter, while multi-line field submits ONLY on Ctrl/Cmd+Enter (metaKey || ctrlKey). Shift+Enter never submits (!event.shiftKey). On submit it calls preventDefault(), setOpen(false) and onSubmit(value).",
  "demo.docsB.agBehFocusOpen":
    "Root wrapper onFocus opens suggestions (if (!isPanel && !disabled) setOpen(true)) and onBlur closes only when focus leaves both root and suggestion popover (panelDomId). Suggestion panel only shows when showPanel (!isPanel && isOpen && (suggestions?.length > 0 || footer)) — without suggestions/footer no popover ever appears on field.",
  "demo.docsB.agMatSummary":
    "Field variant sits on recessed paper: INPUT field-optics optical fill, rounded-field border and surface stock with INPUT_FOCUS_WITHIN focus ring — never glass and never a search-pill silhouette.",
  "demo.docsB.agMatInput":
    "INPUT = field-optics rounded-field border bg-surface px-3 text-sm text-ink transition-colors outline-none placeholder:text-ink-3 disabled:pointer-events-none disabled:opacity-40.",
  "demo.docsB.agMatFocus":
    "Idle focus shell: INPUT_FOCUS_WITHIN = border-line hover:border-ink-3/50 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/25 (group focus-within ring around contenteditable).",
  "demo.docsB.agMatInvalid":
    "Invalid shell: INPUT_INVALID border-danger/60 plus focus-within:border-danger focus-within:ring-2 focus-within:ring-danger/20 danger halo.",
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
    'singleLine={false} with format="text" (default on field) and maxHeight="7rem": type # or * literally and grow until maxHeight, then scroll.',
  "demo.docsB.agExSingleTitle": "Single-line field with prefix and submit",
  "demo.docsB.agExSingleWhy":
    "On field, singleLine defaults to true so plain Enter submits via onSubmit (guarded against IME composition) while prefix shows a leading glyph.",
  "demo.docsB.capWhen":
    "CapList (cap-and-expand) shows the first cap items of a long list and folds the tail behind one inline chip or Show more/Show less button inside a single flex container.",
  "demo.docsB.capVarMore":
    'variant="more" (default): vertical Show more / Show less button (CapMoreButton) on its own mt-2 w-full row.',
  "demo.docsB.capVarCount":
    'variant="count": inline +N chip (CapChip) that sits in the same flex-wrap row as head items and morphs into ChevronLeft + collapse label when expanded.',
  "demo.docsB.capVarReverse":
    "reverse: newest-first mode — head shows the LAST cap items (reversed) and tail holds the earlier remainder.",
  "demo.docsB.capPropItems":
    "Source item array T[] (mutable array type in signature — CapList never mutates it; reverse makes a copy with [...items].reverse()).",
  "demo.docsB.capPropRenderItem":
    "Item renderer (item: T, index: number) => ReactNode. The index argument is always the ORIGINAL array index computed arithmetically (never items.indexOf), even when reverse.",
  "demo.docsB.capPropCap":
    "Number of items shown in the head before folding (default 4 — note Playground specimens override to 3 and 2).",
  "demo.docsB.capPropExpanded":
    "Controlled open flag — list is controlled ONLY when expanded !== undefined. Pass a boolean and update it via onToggle.",
  "demo.docsB.capPropOnToggle":
    "Toggle listener (next: boolean) => void called on chip/button click. Passing onToggle ALONE without expanded does NOT freeze the list closed — internal state still updates.",
  "demo.docsB.capPropReverse":
    "Newest-first flag (default false) reversing display order while preserving original-index math for renderItem.",
  "demo.docsB.capPropListRole":
    'When true adds role="list" to the single root container so child <li> items share ONE list parent across head and tail (default false).',
  "demo.docsB.capInheritClass":
    'headClassName and tailClassName + chipClassName: IMPORTANT — headClassName styles the OUTER root flex container (there is no separate inner head wrapper div!). When headClassName includes "flex" it is used verbatim as root className, otherwise root class becomes "flex flex-col " + headClassName. tailClassName goes on the inner div inside tail Collapse.',
  "demo.docsB.capBehOneRow":
    "Head items, tail Collapse and the toggle control are ALL direct siblings inside that single root flex container — so in wrap layouts the expanded tail participates in the same flex-wrap flow as head items instead of dropping to a new block row.",
  "demo.docsB.capBehUnmount":
    "Tail sits inside <Collapse open={open} unmountAfterHide> — when collapsed, tail content is UNMOUNTED from the DOM (not merely height-collapsed), so collapsed items are neither focusable nor findable by querySelector.",
  "demo.docsB.capBehChip":
    'CapChip returns null when hidden <= 0; when hidden > 0 it renders Button variant="bare" aria-expanded={open} with text "+" + hidden when collapsed or ChevronLeft (rtl:-scale-x-100) + t("misc.collapse") when expanded, using CAP_CHIP_CLASS when chipClassName is undefined.',
  "demo.docsB.capBehMore":
    'CapMoreButton (variant="more") labels itself from labels?.showMore/showLess or package catalog t("ai.decision.showMore")/t("ai.decision.showLess"). CapList passes NO labels override and exposes no labels prop — use variant or custom rendering if you need fully custom toggle wording.',
  "demo.docsB.capMatSummary":
    "CapList stays invisible as chrome — its skin comes from your renderItem nodes plus the small outline toggle chip/buttons that match family meta-row chips.",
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
    "expanded and onToggle hold open state in host while reverse={true} shows the newest 2 entries first and keeps original indices in renderItem.",
  "demo.docsB.dhWhen":
    "DetailHeader is the shared detail-page header block above long-form article or project detail content — serif display h1, optional cover/actions/description/meta/tags/CTA slots on one left edge.",
  "demo.docsB.dhVarActions":
    "actions (typically ExportActions or PrintButton) sits right of the title in a print-hide flex wrapper — hidden from printed output automatically.",
  "demo.docsB.dhVarMeta":
    "meta (dates, stats, chips) renders in the META_ROW mono line under description; tags slot below meta typically holds TagList.",
  "demo.docsB.dhVarPrint":
    "Print pipeline pairing: DetailHeader renders header chrome and your content marks [data-print-source] (see playground below) so printDocument extracts the printable body.",
  "demo.docsB.dhPropTitle":
    "Required title string rendered as the page <h1> (font-serif text-3xl sm:text-4xl font-bold tracking-editorial text-ink). Never render a second h1 on the same page.",
  "demo.docsB.dhPropCover": "Optional cover node rendered directly above the title row inside the <header>.",
  "demo.docsB.dhPropActions":
    "Right-side action cluster node (ReactNode — pass a TOOLBAR glass capsule such as ExportActions), wrapped by DetailHeader in flex shrink-0 items-center print-hide.",
  "demo.docsB.dhPropDesc":
    "Optional lede paragraph string (string, not ReactNode) under the title row in max-w-2xl text-base leading-relaxed text-ink-2.",
  "demo.docsB.dhPropMeta":
    "Optional meta row ReactNode wrapped in META_ROW (mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ink-3).",
  "demo.docsB.dhPropTags":
    "Optional tag row slot (ReactNode — e.g. TagList or chip row) rendered directly after meta with no extra margin wrapper of its own.",
  "demo.docsB.dhPropChildren":
    "Optional trailing slot at the end of the header (e.g. a primary CTA block) rendered after tags.",
  "demo.docsB.dhInheritClass":
    'className merges onto the outer <header className="mb-10 mt-8 border-b border-line pb-8"> — pass className="mt-0" when embedding under an existing page header.',
  "demo.docsB.dhBehSlots":
    "Fixed slot order inside <header>: {cover} → row[<h1>{title}</h1>, actions?] → description? → meta? → {tags} → {children}. Slots render independently whenever their value is truthy (description/meta check truthiness, so empty string hides them).",
  "demo.docsB.dhBehH1":
    "The title element is hardcoded to <h1> (no level/heading prop) and uses text-3xl sm:text-4xl tracking-editorial serif. Header carries a bottom hairline border-b border-line pb-8 and mb-10 mt-8 vertical rhythm.",
  "demo.docsB.dhBehExport":
    "The Playground passes ExportActions from @hezhijie0327/zjdesign/print into actions and wraps body copy in <div data-print-source> — keep interactive buttons outside [data-print-source] so print output stays clean.",
  "demo.docsB.dhMatSummary":
    "DetailHeader is unframed editorial paper (no card box): serif display ink, hairline bottom rule and mono META_ROW metadata — letting body content follow on warm paper.",
  "demo.docsB.dhMatMetaRow":
    "META_ROW = mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ink-3 — wrapping meta line that never overflows on narrow viewports.",
  "demo.docsB.dhMatFrag":
    "META_ROW is imported from fragments.ts by DetailHeader.tsx; every other slot keeps its own caller-supplied classes.",
  "demo.docsB.dhRelExport":
    "ExportActions print/export cluster (from ./print) designed for the DetailHeader actions slot.",
  "demo.docsB.dhRelPrintButton": "Standalone PrintButton atom when a single print action suffices.",
  "demo.docsB.dhRelBreadcrumb": "Breadcrumb trail placed above DetailHeader on deep detail routes.",
  "demo.docsB.ieWhen":
    "InlineEdit swaps a display title/name for an in-place plain-text editor on click — titles, labels and short notes edited without opening a modal. It is mounted only while editing and dropped by the host on save/cancel.",
  "demo.docsB.ieVarOneLine":
    "autoGrow=false (default): one-line row (singleLine TipTap, Enter saves) with confirm/cancel IconButtons beside the field.",
  "demo.docsB.ieVarAutoGrow":
    "autoGrow=true: multi-line prose draft — Enter inserts a newline and Ctrl/Cmd+Enter saves.",
  "demo.docsB.ieVarFooter":
    "footer render prop: replaces default Check/X icon row with your own stacked footer below the field while keeping focus/select and keyboard contract.",
  "demo.docsB.iePropValue":
    "Committed initial value string seeding internal draft via useState(value) — later changes to value after mount do NOT reset the in-progress draft.",
  "demo.docsB.iePropOnSave":
    "Called with the TRIMMED draft on confirm (button or keyboard) — never called with an empty/whitespace-only draft. Host should unmount InlineEdit here.",
  "demo.docsB.iePropOnCancel":
    "Called on Escape or the cancel IconButton — host drops the editor (unmounts InlineEdit) and discards draft.",
  "demo.docsB.iePropLabel":
    "Required accessible label applied both to InlineEdit's aria-label on the TipTap surface (via editableProps aria-label) and TipTap label.",
  "demo.docsB.iePropPlaceholder":
    "Optional placeholder forwarded to TipTapEditor Placeholder extension (empty when omitted).",
  "demo.docsB.iePropAutoGrow":
    "Multi-line mode switch (default false). Controls singleLine={!autoGrow}, field flex row vs column layout classes and Enter vs Ctrl/Cmd+Enter commit.",
  "demo.docsB.iePropMaxLength":
    "Optional max character length enforced by slicing incoming draft string in handleChange (next.slice(0, maxLength)) rather than native input maxlength.",
  "demo.docsB.iePropFooter":
    "Render prop (draft: string, commit: () => void) => ReactNode. Receives live draft and bound commit; renders under the field in a flex flex-col gap-2 stack instead of default icon buttons.",
  "demo.docsB.ieInheritClass":
    "className merges onto the outer wrapper (flex w-full flex-col gap-2 when footer is supplied, else flex w-full items-start gap-1.5).",
  "demo.docsB.ieBehFocus":
    "On first mount of the editable DOM node (guarded once by initializedRef), InlineEdit calls editorDom.focus() and selects the whole draft with a DOM Range (contenteditable has no .select()). Because mount steals focus and can scroll the viewport, mount it ONLY on explicit user intent (click-to-edit state) — never pre-mount hidden copies. (This is also why doc examples don't auto-mount InlineEdit on page load.)",
  "demo.docsB.ieBehTrim":
    "commit = useCallback: next = draft.trim(); if (!next) return; onSave(next). Save is impossible on empty/whitespace drafts and onSave never receives leading/trailing spaces; default Check IconButton is also disabled={!draft.trim()} (rendered in text-accent).",
  "demo.docsB.ieBehKeys":
    "TipTap onKeyDownCapture FIRST calls event.stopPropagation() on every key so typing never triggers host page shortcuts, then returns early on IME composition (event.nativeEvent.isComposing || event.keyCode === 229) so composition Enter/Escape never commits or cancels.",
  "demo.docsB.ieBehKeyRules":
    "Exact key rules (after IME guard): Escape → event.preventDefault() + onCancel(); Enter → commits when (event.metaKey || event.ctrlKey || !autoGrow) && !event.shiftKey (preventDefault first) — i.e. Enter saves in one-line mode, Ctrl/Cmd+Enter saves in autoGrow, and Shift+Enter never commits.",
  "demo.docsB.ieBehFormat":
    'Inner editor is fixed to format="text" toolbar={false} singleLine={!autoGrow} with dir="auto" on editableProps — plain text notes containing * or # never get markdown escapes.',
  "demo.docsB.ieMatSummary":
    "InlineEdit wraps its TipTap surface in the exact shared INPUT + INPUT_FOCUS_WITHIN optical field shell so inline editing feels identical to every other family text field.",
  "demo.docsB.ieMatInput":
    'Field shell uses cn(INPUT, INPUT_FOCUS_WITHIN, "min-w-0 flex-1 px-2.5 py-1.5", !autoGrow && "flex items-center py-1") — recessed field-optics paper with accent focus ring.',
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
    'GripDots is the six-dot tactile grip mark on floating-window drag handles (toolbar pills, virtual keyboard header, draggable panels). It signals "drag here" visually — it is not itself the drag handler.',
  "demo.docsB.grpVarDots":
    'Fixed geometry: <svg width="10" height="14" viewBox="0 0 10 14"> with two columns (cx 2 and 8) and three rows (cy 2, 7, 12) of r=1.2 circles.',
  "demo.docsB.grpVarColor":
    'Paint uses fill="currentColor" with zero className of its own — inherits color from parent text-* classes (e.g. text-ink-3 or text-accent).',
  "demo.docsB.grpBehZeroProps":
    "GripDots is declared as export function GripDots() with NO parameters and NO GripDotsProps interface: it accepts NO className, size or onPointerDown props (passing them is a TS error and ignored at runtime). Wrap it in a sized/styled parent span or div instead.",
  "demo.docsB.grpBehAria":
    'Root svg is always aria-hidden="true" (pure decoration). Provide accessible names and keyboard movement alternatives on the draggable surface or its handle container.',
  "demo.docsB.grpBehDrag":
    "Pair with useDragPosition (from hooks) on a parent element with touch-none select-none so pointer dragging is smooth and text selection never interferes (see the playground's draggable pill).",
  "demo.docsB.grpRelSortable": "Full sortable-list interaction surface where row handles often use GripDots.",
  "demo.docsB.grpRelKeyboard":
    "VirtualKeyboard floating window whose header grip uses GripDots beside the close button.",
  "demo.docsB.grpRelFloatPanel": "Floating overlay panel surface often paired with a GripDots drag header.",
  "demo.docsB.fpWhen":
    "FloatPanel is an anchored hover/preview overlay panel portalled to document.body so clamped or transformed ancestors never clip it — paper preview surface with keep/closeSoon hover grace and smooth exit.",
  "demo.docsB.fpVarRoleGroup":
    'role="group" (default): passive interactive-labelled preview containing links/buttons (with ariaLabel naming the group).',
  "demo.docsB.fpVarRoleButton":
    'role="button" + onClick: whole panel activates as one action (e.g. jump to source) — Enter/Space on the root itself triggers onClick.',
  "demo.docsB.fpVarPortal":
    "Portals to container ?? document.body at fixed z-90 so viewport coordinates (x, y) and popovers/menus stacking stay predictable.",
  "demo.docsB.fpPropPanel":
    "FloatPanelState ({ x, y, w }) | null — REQUIRED prop key (pass panel={null} explicitly to close; omitting the prop fails TypeScript).",
  "demo.docsB.fpPropKeep":
    "Required () => void hover-in callback (onMouseEnter) — cancels the host's pending close grace so moving from trigger onto panel keeps it open.",
  "demo.docsB.fpPropCloseSoon":
    "Required () => void hover-leave callback (onMouseLeave) — starts the host's leave grace (120ms in useFloatPanel's closeSoon) instead of closing immediately.",
  "demo.docsB.fpPropOnEscape":
    "Escape handler — when supplied, activates useOverlayLayer top-layer-only Escape and local Escape stopPropagation.",
  "demo.docsB.fpPropOnClick":
    "Activation handler for the panel root — only fires from root itself or root Enter/Space (never bubbled from child buttons/links).",
  "demo.docsB.fpPropAriaLabel":
    'Accessible aria-label on the panel root (strongly recommended when role="button" or role="group").',
  "demo.docsB.fpPropRole":
    'ARIA role of the panel root: "button" (interactive action preview) or "group" (default). Never bare static div.',
  "demo.docsB.fpPropTabIndex":
    'Root tabIndex (default -1: programmatically focusable via focus(), not in Tab order; pass 0 if role="button" needs a Tab stop).',
  "demo.docsB.fpPropContainer":
    "Portal target element (defaults to document.body). Pass native dialog/overlay root when floating inside a top-layer container.",
  "demo.docsB.fpPropChildren":
    "Panel body content (ReactNode) — your preview card body, header grip and close controls.",
  "demo.docsB.fpInheritClass":
    'className merges onto the fixed portalled panel div after "fixed z-90", PANEL and animation classes.',
  "demo.docsB.fpBehExit":
    "Exit presence keeps geometry alive: lastPanelRef stores the last non-null panel and useExitPresence(Boolean(panel)) drives render/closing. Setting panel=null plays animate-paper-out with pointer-events-none and inert={true} before unmounting (returns null only when !render || !activePanel).",
  "demo.docsB.fpBehPosition":
    "FloatPanel itself does NOT clamp or compute coordinates: it writes style={{ left: activePanel.x, top: activePanel.y, width: activePanel.w }} (px numbers). Use the companion useFloatPanel() hook for anchor-clamped placement or clamp coordinates yourself (as Playground's drag handler clamps to window bounds minus 8px).",
  "demo.docsB.fpBehHook":
    "Companion useFloatPanel() from hooks returns { panel, openPanel, keepPanel, closeSoon, close } and FloatPanelState { x, y, w }: openPanel(anchorEl, width, height) clamps x via clampViewportX(..., FLOAT_MARGIN) and places y below anchor (rect.bottom + 8) or flips above (max(8, rect.top - height - 8)); closeSoon sets a 120ms timer to setPanel(null), keepPanel clears it and close() closes immediately. Wire keepPanel/closeSoon on BOTH the trigger and FloatPanel props.",
  "demo.docsB.fpBehClickGuard":
    "Keyboard activation guard: Enter/Space calls onClick ONLY when onClick exists AND event.target === event.currentTarget — interactive children (buttons, links) inside the panel never accidentally fire the panel's own onClick.",
  "demo.docsB.fpBehEscape":
    'Escape runs on the shared overlay stack (useOverlayLayer active only while render && panel && !closing && onEscape, trapFocus false) AND locally onKeyDown when event.key === "Escape" && !event.defaultPrevented (calls stopPropagation + onEscape). Focus trap is OFF so focus can move between trigger and panel.',
  "demo.docsB.fpMatSummary":
    "FloatPanel is an opaque paper preview card (PANEL = bg-surface rounded-panel shadow-pop), NOT glass: reading text previews stay legible over busy backgrounds without backdrop blur.",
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
    "BareLink is the family's zero-skin plain <a> wrapper that bridges the LinkProps contract (camelCase ariaCurrent/ariaLabel) and full native anchor attributes. Family navigation components use it as their default linkComponent fallback.",
  "demo.docsB.blVarLinkProps":
    'LinkProps shorthand fields: ariaCurrent ("page" | "location" | "step" | "true") and ariaLabel map onto aria-current / aria-label attributes.',
  "demo.docsB.blVarNative":
    "Native anchor passthrough: target, rel, download, style, data-* and aria-* attributes forward directly via {...rest}.",
  "demo.docsB.blVarUnstyled":
    "Zero default classes: text color, underline, font, padding and hover states are 100% caller-supplied via className.",
  "demo.docsB.blPropHref":
    "Destination URL (string, required via LinkProps intersection). BareLink never resolves SPA routes itself — it sets plain href.",
  "demo.docsB.blPropAriaCurrent":
    'CamelCase alias for aria-current — rendered as aria-current={rest["aria-current"] ?? ariaCurrent} (native attribute in rest wins if both given).',
  "demo.docsB.blPropAriaLabel":
    'CamelCase alias for aria-label — rendered as aria-label={rest["aria-label"] ?? ariaLabel}.',
  "demo.docsB.blPropOnClick":
    "Native click handler (event: MouseEvent<HTMLAnchorElement>) => void — BareLinkProps explicitly omits LinkProps' narrower () => void onClick so handlers receive the full MouseEvent and can call preventDefault().",
  "demo.docsB.blInheritClass":
    "className is forwarded verbatim to <a> (no cn merge, no base styles — BareLink adds no classes of its own).",
  "demo.docsB.blBehJsx":
    'Exact output: <a {...rest} className={className} href={href} onClick={onClick} aria-current={rest["aria-current"] ?? ariaCurrent} aria-label={rest["aria-label"] ?? ariaLabel} title={title}>{children}</a> — spread first, explicit fields after.',
  "demo.docsB.blBehContract":
    "Satisfies LinkComponent = (props: LinkProps) => ReactNode: components do `const Link = linkComponent ?? BareLink` and pass LinkProps (href, className, children, ariaCurrent, ariaLabel, title, onClick) — BareLink translates camelCase fields into real DOM aria attributes.",
  "demo.docsB.blBehSpa":
    "For SPA interception (client navigation + new-tab support), pass a linkComponent to host navigation components that renders a router <Link> or an <a onClick> checking metaKey/ctrlKey/shiftKey/altKey/button — BareLink itself has no router logic.",
  "demo.docsB.blRelButton":
    "Action Button for non-navigation triggers (never navigate with <button> or click-handler BareLink when a plain href belongs there).",
  "demo.docsB.blRelBreadcrumb": "Breadcrumb links default to BareLink when linkComponent is omitted.",
  "demo.docsB.blRelPostNav": "Adjacent post links built on LinkComponent ?? BareLink.",
  "demo.docsB.blRelSideNav": 'SideNav link rows that pass ariaCurrent="page" through LinkComponent.',
  "demo.docsB.blExTitle": "Unstyled anchors with caller typography",
  "demo.docsB.blExWhy":
    'BareLink supplies semantic <a> and ARIA aliases only; caller className provides accent underline and ariaCurrent="page" marks the active link.',
  "demo.docsB.capPropVariant":
    '"more" (default Show more/Show less button below head) or "count" (inline +N CapChip inside the wrap row).',
  "demo.docsB.bdgWhen":
    "Badge is the status chip atom that reads state, not action — a passive rounded-full label for tones, counts, tags and statuses. For clickable actions or interactive pills use Button or the CHIP_* button recipes.",
  "demo.docsB.bdgVarTone":
    "tone (5 values): neutral, accent, ok, danger, warning — semantic color families mapped to tone-specific Badge fragments.",
  "demo.docsB.bdgVarVariant":
    "variant (3 values): soft (tinted background, default), solid (high-contrast filled stamp) or outline (hairline border on transparent background).",
  "demo.docsB.bdgVarSize":
    'size: "sm" (default, min-h-6 = 24px pill) or "xs" (min-h-5 = 20px compact inline readout with tighter padding and leading-4).',
  "demo.docsB.bdgVarBench":
    'Workbench model default tone is "accent" (BADGE_DEFAULTS) so the live Stage opens on an amber chip, whereas the Badge component\'s own default tone is "neutral". BadgeComponent defaults badgeSnippet omits are neutral / soft / sm / false.',
  "demo.docsB.bdgPropTone": 'Semantic tone family: BadgeTone = "neutral" | "accent" | "ok" | "danger" | "warning".',
  "demo.docsB.bdgPropVariant": 'Fill/border material variant: BadgeVariant = "soft" | "solid" | "outline".',
  "demo.docsB.bdgPropSize": 'Height/density tier: BadgeSize = "sm" | "xs" (sm min-h-6, xs min-h-5 leading-4).',
  "demo.docsB.bdgPropMono":
    "Adds font-mono to the label span for numerals/codes while keeping the exact same tone face, padding and height.",
  "demo.docsB.bdgPropChildren":
    "Required chip content (ReactNode) — text, number or tiny inline node inside the <span>.",
  "demo.docsB.bdgInheritClass":
    "className merges via cn() at the end after BADGE base, xs overrides, mono and TONES[variant][tone] fragment — caller utilities win conflicts (e.g. normal-case or custom px).",
  "demo.docsB.bdgBehSpan":
    "Badge renders ONLY a passive <span>: no role, no tabindex, no button reset, no onClick handler or disabled prop in BadgeProps. There is also no dot prop — compose explicit children or use StatusChip when you need icon/dot semantics.",
  "demo.docsB.bdgBehMatrix":
    "All 15 visual faces come from static lookup TONES[variant][tone] over fragments.ts (soft / solid / outline × 5 tones) — never generated color strings and never inline arbitrary values.",
  "demo.docsB.bdgBehXs":
    'size="xs" merges min-h-5 gap-0.5 px-1.5 py-0 leading-4 AFTER base BADGE (which has min-h-6 px-2 py-0.5), so min-height, padding and line-height all tighten cleanly via tailwind-merge.',
  "demo.docsB.bdgMatSummary":
    "Badges are flat matte tonal stamps on paper — soft variants use *-soft tint tokens, solid variants use solid token fills with matching on-color text, outline variants pair hairline borders with colored text. No glass, shadow or sheen on badges.",
  "demo.docsB.bdgMatBase":
    "BADGE = inline-flex min-h-6 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium — shared 12px pill geometry.",
  "demo.docsB.bdgMatSoft":
    "BADGE_SOFT_ACCENT = bg-accent-soft text-accent (soft family pattern: *-soft ground with matching semantic ink).",
  "demo.docsB.bdgMatSolid":
    "BADGE_SOLID_ACCENT = bg-accent-strong text-accent-contrast — solid amber stamp face with accent-contrast ink.",
  "demo.docsB.bdgMatOutline":
    "BADGE_OUTLINE_ACCENT = border border-accent-strong/40 text-accent — transparent ground with toned hairline border.",
  "demo.docsB.bdgMatFrag":
    "All 15 BADGE_* variants/tone fragments are exported from src/styles/fragments.ts and imported by Badge.tsx — ChipsDemo on feedback/chips showcases these raw fragment classes directly (design-token page).",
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
    "Avatar is the circular identity disc: shows a photo when src loads and falls back to a custom fallback node or the first grapheme of name on missing/failed images, always keeping its slot.",
  "demo.docsB.avVarTone":
    'tone: "accent" (default — bg-accent-soft text-accent warm gold initial) or "neutral" (bg-surface-2 text-ink-2 muted initial).',
  "demo.docsB.avVarDecorative":
    'decorative={true}: renders aria-hidden="true" with no role (for avatars adjacent to a visible name label); default false gives role="img" aria-label={name}.',
  "demo.docsB.avVarFallback":
    "fallback: custom node (e.g. <Bot/> glyph) replacing the name initial — precedence is fallback !== undefined ? fallback : firstGrapheme(name).",
  "demo.docsB.avPropName":
    'Display name (default "") — drives the fallback grapheme via Intl.Segmenter and accessible aria-label when non-decorative.',
  "demo.docsB.avPropSrc":
    "Optional image URL. Omitted or empty src starts directly in fallback state (no broken <img> request); failures fire onError → markFailed.",
  "demo.docsB.avPropSize":
    'AvatarSize: "xs" (size-5, text-micro), "sm" (size-6, text-xs), "md" (default size-8, text-sm) or "lg" (size-10, text-base).',
  "demo.docsB.avPropTone":
    'AvatarTone: "accent" (default bg-accent-soft text-accent) or "neutral" (bg-surface-2 text-ink-2).',
  "demo.docsB.avPropFallback":
    "Custom fallback ReactNode. Note exact check is fallback !== undefined: passing undefined shows name initial, while explicitly passing null renders an EMPTY disc.",
  "demo.docsB.avPropDecorative":
    "Decorative disc flag (default false): true sets aria-hidden={true} and drops role/aria-label.",
  "demo.docsB.avInheritClassStyle":
    "AvatarProps also accepts className and style (React.CSSProperties) applied to the outer <span> — pass width/ring overrides via className (size-* classes merge through cn()).",
  "demo.docsB.avBehGrapheme":
    'firstGrapheme uses new Intl.Segmenter("und", { granularity: "grapheme" }) with fallback Array.from(text)[0] on error — multi-codepoint emoji like "🧑‍💻" stay ONE intact glyph instead of splitting surrogate pairs or ZWJ sequences.',
  "demo.docsB.avBehReset":
    "Rides useImgFallback(src): failed state starts as !src and resets automatically when src changes (prevSrc tracking), so swapping in a corrected URL retries loading immediately instead of staying stuck in fallback.",
  "demo.docsB.avBehDom":
    'Root is <span> with rounded-full overflow-hidden grid place-items-center shrink-0 select-none font-medium. When showing an image, the inner <img alt="" className="size-full object-cover"> is always alt="" (decorative) because the wrapper <span role="img" aria-label={name}> already carries the accessible name.',
  "demo.docsB.avRelGroupAvatar": "Stacked group of overlapping avatars for participants/members rows.",
  "demo.docsB.avRelFavicon": "Favicon atom for site/domain identity marks rather than people avatars.",
  "demo.docsB.avRelProfileCard": "ProfileCard scene card embedding identity header details around an avatar.",
  "demo.docsB.avRelServiceIcon": "ServiceIcon for third-party integration logos with brand backplates.",
  "demo.docsB.avExTitle": "Grapheme initials, neutral tone and custom fallback",
  "demo.docsB.avExWhy":
    "Omits src so fallback renders synchronously: emoji ZWJ name keeps full grapheme, neutral tone swaps palette and fallback icon overrides initial.",
  "demo.docsB.ssWhen":
    "This page pairs Spinner (token-paced loading ring for small inline waits) with Skeleton (content-geometry ghost bars). Spinner's props are tabled below and Skeleton's class contract is summarized in behavior.",
  "demo.docsB.ssVarLabelled":
    'label provided: <span role="status" aria-label={label}> — announced to assistive tech as a polite status.',
  "demo.docsB.ssVarDeco":
    'label omitted: <span aria-hidden="true"> decorative ring — host supplies its own visible label or live text.',
  "demo.docsB.ssVarSizes":
    "SpinnerSize numeric ladder: 3 (size-3 border-[1.5px]), 3.5 (default size-3.5 border-2), 4 (size-4 border-2), 5 (size-5 border-2).",
  "demo.docsB.ssPropSize":
    "Numeric SpinnerSize key (3 | 3.5 | 4 | 5) selecting both box size and ring border thickness classes.",
  "demo.docsB.ssPropLabel":
    'Accessible label string; presence of non-empty label switches Spinner to role="status" with aria-label.',
  "demo.docsB.ssInheritClass":
    "className merges onto the ring <span> after border-current border-t-transparent and size/border-width classes — tint ring color with text-* utilities (e.g. text-accent), never a color prop.",
  "demo.docsB.ssBehSpin":
    "Ring spins via animate-spin which binds the family token --animate-spin (1.6s linear — deliberately calmer than Tailwind's 1s default for streaming UIs). Ring is a border circle with border-current and border-t-transparent.",
  "demo.docsB.ssBehSkeleton":
    'Skeleton({ className, children }) renders <span aria-hidden="true" className={cn("zjs-skeleton block h-4 w-full", className)}>. Geometry comes from caller classes; skin is .zjs-skeleton from tokens/skeleton.css.',
  "demo.docsB.ssBehBusy":
    "Put aria-busy on the outer region container, never on individual Skeleton spans (they are always aria-hidden). As the live toggle in Playground demonstrates, flipping region aria-busy to false stops the skeleton sweep while KEEPING every skeleton mounted (no DOM count change).",
  "demo.docsB.ssRelSkeleton": "Dedicated Skeleton timing/story route with the 1800ms load-to-content replay.",
  "demo.docsB.ssRelProgressBar": "Top-of-viewport linear route progress strip for page transitions.",
  "demo.docsB.ssRelElapsed": "ElapsedTime live duration readout for elapsed time beside a busy indicator.",
  "demo.docsB.imgWhen":
    "Image is the ONE load-aware image atom (bare <img> while loading/loaded, failure tile on error) and ImageGrid is a container-query square tile wall built from it. Hosts never hand-roll onError boolean swaps.",
  "demo.docsB.imgVarFit":
    'fit: "cover" (default object-cover) or "contain" (object-contain) — applied as class on <img> alongside transition-opacity dur-base.',
  "demo.docsB.imgVarFade":
    "fade (default true): <img> stays opacity-0 until onLoad marks loaded then transitions to opacity-100 — give className explicit size so layout space is held while transparent.",
  "demo.docsB.imgVarGridWall":
    "ImageGrid passive wall (omit onImageClick) renders plain <div> tiles; supplying onImageClick upgrades tiles to clickable Button tiles.",
  "demo.docsB.imgPropSrc":
    "Image source URL (optional string, redeclared from native img props). Falsy/omitted src starts immediately in failed=true state.",
  "demo.docsB.imgPropFit": '"cover" (default) or "contain" object-fit preset.',
  "demo.docsB.imgPropCaption":
    "When true AND alt is non-empty, prints the alt string as a text-xs line under the failure glyph inside the failed slot (default false).",
  "demo.docsB.imgPropFallback":
    'Custom failure node replacing default <ImageOff aria-hidden="true" className="size-4" /> glyph inside the failed tile.',
  "demo.docsB.imgPropFallbackClass":
    'Classes on the FAILED <span> tile (default MEDIA_FAILED only — no h/w!). Match geometry with className on <img>, e.g. both "h-28 w-full" or "size-full", to prevent layout jumps.',
  "demo.docsB.imgPropHideOnError":
    "Explicit opt-out failure policy (default false): when true, failed state returns null instead of rendering any tile — caller must preserve outer slot dimensions itself.",
  "demo.docsB.imgPropGraceMs":
    "Optional hung-request grace window in milliseconds. NO default timer exists when omitted: timeout failure arms only if graceMs !== undefined once fetch has started and not yet loaded/failed.",
  "demo.docsB.imgPropEager":
    'eager shortcut (default false): loading resolves as loading ?? (eager ? "eager" : "lazy") — explicit loading prop wins over eager.',
  "demo.docsB.imgPropLoading":
    'Native loading="eager" | "lazy" attribute override (undefined default → lazy unless eager=true).',
  "demo.docsB.imgPropFade":
    "Fade-in opacity transition flag (default true). Pass fade={false} for instant opacity with no transparent pre-load state.",
  "demo.docsB.imgInheritNative":
    'ImageProps extends Omit<ComponentPropsWithRef<"img">, "src" | "onLoad" | "onError">: alt (defaults to "" in destructure), width, height, srcSet, sizes, style, data-* all pass via {...rest} to <img>. ref is composed via mergedRef so caller ref AND internal fallback ref both receive the node.',
  "demo.docsB.imgInheritClass":
    "className targets the live <img> (merged after fit/object-fit and opacity classes) while fallbackClassName targets the failed span — they never cross over.",
  "demo.docsB.imgBehHandlers":
    "Caller onLoad and onError callbacks are CHAINED, never overwritten: internal onError runs markFailed() then onError?.(event); internal onLoad runs markLoaded(true) then onLoad?.(event).",
  "demo.docsB.imgBehFailureAria":
    'Failed tile is <span data-media-failed className={cn(MEDIA_FAILED, fallbackClassName)}> with alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true } — non-empty alt names the failure tile, empty alt makes it decorative. It does NOT render an inner <img> once failed.',
  "demo.docsB.imgBehGrace":
    'useImgFallback clears the grace timer once loaded (binding load on the element ref as well so cached/pre-loaded images never expire later into fallback) and resets failed/loaded when src changes. decoding defaults to "async".',
  "demo.docsB.imgBehGrid":
    'ImageGrid companion contract (props in types): root is "@container grid grid-cols-2" with columns at @sm: (columns 2 → @sm:grid-cols-2, 3 default → @sm:grid-cols-3, 4 → @sm:grid-cols-4 — below container @sm it is always 2 columns!). Tiles are square aspect-square overflow-hidden rounded-field bg-surface-2 keyed by item.src (keep src values unique!). Tiles get onImageClick(i) only when onImageClick is supplied; ImageGrid never opens a lightbox itself — host opens its own viewer in onImageClick.',
  "demo.docsB.imgMatSummary":
    "Failed image slots ride the shared MEDIA_FAILED matte surface-2 ground with muted ink glyph (never a broken-image browser icon or loud red error box); tiles sit on bg-surface-2.",
  "demo.docsB.imgMatFailed":
    "MEDIA_FAILED = grid place-items-center content-center gap-2 bg-surface-2 text-ink-3 — centered glyph + optional caption stack on quiet recessed ground.",
  "demo.docsB.imgMatFrag":
    "MEDIA_FAILED is imported by Image.tsx from fragments.ts (and shared with FailedImage) — same failure visual language everywhere.",
  "demo.docsB.imgRelFailedImage": "Static failure tile primitive itself (for non-React HTML fallback slots).",
  "demo.docsB.imgRelProgressive": "ProgressiveImage for LQIP/blur-up progressive loading patterns.",
  "demo.docsB.imgRelFallbackMedia": "Media lightbox / failure-slot gallery showing Image failure handling in context.",
  "demo.docsB.imgRelLightbox": "LightboxRoot/LightboxViewer family when image grids open zoomable galleries.",
  "demo.docsB.imgExFailTitle": "Deterministic failure slot with caption and custom glyph",
  "demo.docsB.imgExFailWhy":
    'Empty src="" starts failed=true immediately (zero network dependency), showing MEDIA_FAILED tiles with role="img" aria-label and custom/default glyphs.',
  "demo.docsB.imgExGridTitle": "Passive ImageGrid wall (no button tiles)",
  "demo.docsB.imgExGridWhy":
    "Omitting onImageClick renders non-focusable <div> tiles in a 4-item container-query wall using inline SVG data URIs so no network fetch is needed.",
  "demo.docsB.roWhen":
    "Readouts & Text is a sampler gallery of small numeric, time, progress and typographic atoms (Statistic, AnimatedNumber, Meter, ElapsedTime, Typewriter, Text) rather than one single component contract. Use the related links below for each atom's full props and dedicated page.",
  "demo.docsB.roVarNumbers":
    "Numeric KPI cluster: Statistic (label + value + unit + delta), AnimatedNumber (tweened value) and Meter (proportion fill).",
  "demo.docsB.roVarTimeType":
    "Time & voice cluster: ElapsedTime (live tick duration), Typewriter (character reveal) and Text (serif/sans/mono tracks).",
  "demo.docsB.roRelStatistic": "Full Statistic props (value/label/unit/delta/tone) and examples.",
  "demo.docsB.roRelAnimated": "AnimatedNumber tween duration/decimals/prefix/suffix contract.",
  "demo.docsB.roRelElapsed": "ElapsedTime from/to/running ticking rules.",
  "demo.docsB.roRelText": "Text scale/tone/font tracks (also includes Meter size notes on data/meter).",
  "demo.docsB.rhWhen":
    "This page documents the run-surface header family on one live page: RunHeader (section title/count/trailing row), PhaseStrip (macro-stage spine), RunProcess (collapsible process timeline shell) and RunIntentRow (compact intent narration). RunHeader's API is tabled below; the companion contracts are detailed in types and behavior.",
  "demo.docsB.rhVarHeader":
    "RunHeader: component icon (ComponentType) + title heading (h3 default) + optional mono count + trailing slot on one baseline.",
  "demo.docsB.rhVarSpine":
    "PhaseStrip macro spine: streaming/awaiting current pill with live PingDot, done all-green checks, stopped/error green-up-to-halt plus warning current step.",
  "demo.docsB.rhVarProcess":
    "RunProcess process fold: Waypoints icon + label + neutral call-count Badge + accent round Badge, meta/actions right, steps timeline inside.",
  "demo.docsB.rhPropIcon":
    'ComponentType reference (e.g. icon={ListTodo} or a custom function component receiving className and aria-hidden) — NOT a ReactNode element like icon={<ListTodo/>}. RunHeader instantiates it itself as <Icon className="size-4 shrink-0 text-ink-3" aria-hidden="true" />.',
  "demo.docsB.rhPropTitle":
    "Header title content (ReactNode, required) rendered inside the semantic heading tag in text-sm font-semibold text-ink.",
  "demo.docsB.rhPropCount":
    'Optional tool/step count (string | number). Rendered in font-mono text-xs tabular-nums text-ink-3 ONLY when count !== undefined && count !== "" — count={0} renders "0".',
  "demo.docsB.rhPropTrailing":
    "Extra live content pinned to the row's end (countdown, status meta, chip). Rendered directly after count with NO wrapper — pass ms-auto on your own node to push it right.",
  "demo.docsB.rhPropHeadingLevel":
    "Semantic heading tag selector: 3 (default h3 inside h2-headed cards), 2 (h2 for top-level cards directly under page h1) or 4 (h4 for nested sub-sections). Never emits h1.",
  "demo.docsB.rhInheritClass":
    "RunHeader className merges onto the outer flex row div (flex items-center gap-2 px-1); RunProcess/PhaseStrip/RunIntentRow className each merge onto their own root container.",
  "demo.docsB.rhTypesPs":
    "PhaseStrip state machine keys: streaming/awaiting = live ping on current segment; done = every segment green; stopped/error = reached segments green + current segment warned.",
  "demo.docsB.rhBehPhaseNull":
    "PhaseStrip returns null when !current OR segments.length === 0 — omit current when a run has no phase events so the timeline below remains the full record instead of showing a dead spine.",
  "demo.docsB.rhBehPhaseStates":
    'PhaseStrip state details: done sets active = segments.length so every segment renders Check (text-ok) + text-ink-2 label; failed (stopped/error) renders indices < active as done and index === active with text-warning label and CircleStop (stopped) or CircleAlert (error) glyph; live states (streaming AND awaiting both have live = true) wrap current label + PingDot in a soft accent Badge with -my-0.5 so outer line height stays identical across states. Other segments are text-ink-3 with a hollow PingDot state="pending".',
  "demo.docsB.rhBehPhaseConnect":
    "Connectors between segments are w-5 h-px hairlines (bg-accent-strong once preceding stage lands, bg-line unreached, bg-warning on segment active + 1 right after an error stage; transition-colors dur-slow). active = segments.findIndex(s => s.key === current): if current does NOT match any segment key, findIndex returns -1 and every segment renders as unreached pending — always pass a current key present in segments.",
  "demo.docsB.rhBehPhaseSegmentsOf":
    'phaseSegmentsOf(stage, t) from ./ai is the pure segment builder for PhaseStrip: stage "ideate" yields ONE segment [{ key: "ideate", label }] (single-stage spine, never fake 3 stages); "plan", "research", "write" yield the 3-segment spine [plan, research, write]; unknown/empty stage returns [] (which makes PhaseStrip render null). Labels translate via t (pass useZjT()\'s zjT); omitting t falls back to raw catalog key strings like ai_phase_plan.',
  "demo.docsB.rhBehProcessState":
    "RunProcess open lifecycle: controlled when open !== undefined (isOpen = open ?? uncontrolledOpen; onOpenChange(next) fires on toggle in BOTH modes). Initial uncontrolled open = defaultOpen ?? streaming. Auto-open/collapse effect skips controlled mode and skips initial mount (prevStreamingRef starts equal to streaming): on streaming false→true it resets manualRef=false and opens uncontrolled; on streaming true→false it collapses ONLY if collapseOnSettle (default true) AND !manualRef.current (user never manually toggled during the run). Manual toggle sets manualRef=true so settle never folds away a timeline the reader opened.",
  "demo.docsB.rhBehProcessDom":
    'RunProcess DOM details: root <section aria-busy={streaming || undefined} className={cn("min-w-0", className)}> (aria-busy omitted when not streaming). Toggle is Button variant="bare" aria-expanded={isOpen} with (icon ?? Waypoints — Waypoints text-accent when streaming else text-ink-3), truncating label and rotating ChevronDown; callCountLabel (neutral soft Badge) and roundLabel (accent soft tabular-nums Badge) sit BESIDE the button. meta wrapper carries ms-auto; actions wrapper carries ms-auto only when !meta. Body uses <Collapse open={isOpen} unmountAfterHide={false}> inside rounded-field bg-surface-2/40 p-2: once opened at least once, collapsing keeps the body mounted in DOM folded at grid-template-rows 0fr / opacity-0 with inert and aria-hidden="true" on the fold container (unlike CapList which passes unmountAfterHide to unmount its tail after DUR.base); a panel closed since initial mount returns null from Collapse until first opened. Optional (empty && emptyText) placeholder renders after children.',
  "demo.docsB.rhBehIntent":
    'RunIntentRow({ children, icon?, muted = false, className }): flex items-start gap-1.5 px-1 py-0.5 row with default Lightbulb (mt-1 size-3 text-ink-3, opacity-50 when muted — custom icon nodes are NOT auto-dimmed by muted) and text body min-w-0 flex-1 text-control leading-relaxed dir="auto" (text-ink-2 normal, text-ink-3 when muted). text-control is the compact 13px token tier, intentionally quieter than 16px answer prose.',
  "demo.docsB.rhRelPingDot": "PingDot liveness indicator embedded inside PhaseStrip's active and pending segments.",
  "demo.docsB.rhRelRunFooter":
    "Settled run footer summarizing model, token usage, finish and guard halt after phases complete.",
  "demo.docsB.rhRelCallRow": "Individual tool-call row entries that populate a run timeline under the header.",
  "demo.docsB.rhRelSteps":
    "Vertical non-run user workflow stepper (checkout/setup) rather than live streaming macro stages.",
  "demo.docsB.rhExHeaderTitle": "RunHeader with icon component and PhaseStrip",
  "demo.docsB.rhExHeaderWhy":
    "icon={ListTodo} passes a component reference; headingLevel={4} keeps semantic nesting inside example card h3; trailing supplies its own ms-auto; PhaseStrip shows research streaming.",
  "demo.docsB.rhExStatesTitle": "Halt honesty vs completion spine",
  "demo.docsB.rhExStatesWhy":
    "Stopped/error states warn the current segment and keep earlier ones green (never all green); done marks every segment complete.",
  "demo.docsB.rhExProcessTitle": "RunProcess shell with intent narration rows",
  "demo.docsB.rhExProcessWhy":
    "defaultOpen renders the collapsible timeline open with neutral callCountLabel Badge and RunIntentRow lines (active vs muted superseded note).",
  "demo.docsB.pdWhen":
    'PingDot is the run\'s "this is happening" indicator dot — an accent ping halo around a solid core while streaming, a still accent core once settled and a hollow ring for unreached pending work.',
  "demo.docsB.pdVarActiveLive":
    'state="active" + live={true} (default): solid accent core plus expanding halo ring while motion is allowed.',
  "demo.docsB.pdVarSettled":
    'state="active" + live={false}: settled run — static solid accent core with NO halo element in the DOM (zero lingering animation).',
  "demo.docsB.pdVarPending":
    'state="pending": hollow grey border dot (size-1.5 border border-ink-3 bg-transparent) for work not yet reached.',
  "demo.docsB.pdPropState":
    'Dot state: "active" (default accent dot with optional ping halo) or "pending" (hollow grey dot).',
  "demo.docsB.pdPropLive":
    "Whether the run is currently streaming (default true). Gates ONLY the ping halo on active dots; ignored for pending dots.",
  "demo.docsB.pdInheritClass":
    "className merges onto DIFFERENT root sizes by state: pending merges onto the 6px dot span itself, active merges onto the 12px outer wrapper span (size-3 relative flex). Use className for margins/spacing, never size-* overrides (they break inner core alignment).",
  "demo.docsB.pdBehAria":
    'Every PingDot element is aria-hidden="true" (and nested spans inside are aria-hidden too) — pure visual decoration. Always pair with a visible text label or parent accessible name (as Playground\'s live/pending rows do).',
  "demo.docsB.pdBehHaloGate":
    "Ping halo is rendered conditionally in JSX (live && motionAllowed ? <span animate-ping/> : null) via useMotionAllowed() — so settled runs (live=false) and reduced-motion/data-motion=off tiers omit the halo DOM node entirely rather than hiding it with CSS.",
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
    "DebugPane is the machine-voice scroll pane for tool-call arguments and executor raw feeds — boxed READ_PANE ground with a hover/focus/coarse-pointer CopyButton corner chip, never styled like answer prose.",
  "demo.docsB.dpVarDir":
    'dir: "ltr" (default for code/JSON arguments) or "auto" (for prose feeds with mixed or RTL scripts — browser bidi chooses alignment).',
  "demo.docsB.dpVarError":
    "error={true}: tints content text text-danger on the same quiet surface-2 ground (no red background or red border — ink only).",
  "demo.docsB.dpPropLabel":
    'Muted caption label above the pane (e.g. "Arguments" / "Raw feed") rendered as a text-xs font-medium text-ink-3 <div> (not a heading element).',
  "demo.docsB.dpPropContent":
    "Exact pane text string (pre-formatted JSON or raw feed text). Rendered verbatim with whitespace-pre-wrap and copied verbatim by the CopyButton.",
  "demo.docsB.dpPropDir": 'Text direction attribute on the scroll pane: "ltr" (default) or "auto".',
  "demo.docsB.dpPropMaxH":
    'Tailwind max-height utility class string merged via cn() (default "max-h-40"). Pass a class like "max-h-24" or "max-h-96" — a CSS value like "120px" is NOT a valid Tailwind class and will not apply.',
  "demo.docsB.dpPropError":
    "Error styling flag (default false) adding text-danger after READ_PANE so it overrides READ_PANE's text-ink-2.",
  "demo.docsB.dpPropChildren":
    'Optional extra content rendered BELOW the pane/copy-chip box (e.g. a mono timing line "web.search · 480 ms"), outside the group/debug hover area.',
  "demo.docsB.dpInheritClass":
    'className merges onto the outer wrapper <div className={cn("mt-1", className)}> (which also wraps label and children), not onto the inner scrolling box.',
  "demo.docsB.dpBehPane":
    'Scroll pane classes are cn(READ_PANE, maxH, "overflow-y-auto overscroll-contain", error && "text-danger") with dir={dir}: READ_PANE gives rounded-lg bg-surface-2/50 py-2 ps-3 pe-10 text-xs leading-relaxed whitespace-pre-wrap break-words text-ink-2 — pe-10 reserves right-end clearance so text never runs under the corner CopyButton, and overscroll-contain prevents wheel chaining to the page at scroll ends.',
  "demo.docsB.dpBehCopy":
    'Corner CopyButton is absolute end-2 top-2 z-10 on an opaque bg-surface rounded-lg shadow-card chip with value={content}, variant="icon", shape="square", size="sm", feedback="toast" and label={t("copy.idle")}. At rest it is opacity-0 pointer-events-none and becomes opacity-100 pointer-events-auto ONLY on group-hover/debug, group-focus-within/debug or focus-visible — because it keys on named group/debug, hovering an outer tool CallRow group never reveals inner debug copy chips.',
  "demo.docsB.dpBehTouch":
    "Touch & keyboard reachability: focus-visible / group-focus-within reveals the chip for keyboard users, and [@media(pointer:coarse)]:pointer-events-auto [@media(pointer:coarse)]:opacity-100 keeps it ALWAYS visible on touch/coarse pointers where hover does not exist — never an invisible hover-only trap. Feedback toast and copy failure handling live inside CopyButton.",
  "demo.docsB.dpMatSummary":
    "DebugPane is deliberately recessed machine voice: matte bg-surface-2/50 READ_PANE box with 12px mono-weight relaxed ink text, while the corner CopyButton chip itself is opaque bg-surface paper so underlying characters never bleed through the button.",
  "demo.docsB.dpMatReadPane":
    "READ_PANE = rounded-lg bg-surface-2/50 py-2 ps-3 pe-10 text-xs leading-relaxed whitespace-pre-wrap break-words text-ink-2 — shared family fragment also used by ThinkPane.",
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
    "OverviewCard is the AI Overview answer card on matte PAPER_CARD stock — streaming think/answer split, process RunProcess fold, cited markdown answer, trailing-meta run footer and optional follow-up composer. OverviewTrigger is its disclosure button.",
  "demo.docsB.ovVarPhases":
    'OverviewPhase is "idle" | "streaming" | "done" | "error": streaming reveals think live until answer tokens land, done shows footer/follow-up, and error (or done with neither think nor answer) counts as failed.',
  "demo.docsB.ovVarTrigger":
    'OverviewTrigger hasContent gates disclosure affordances: with content it renders chevron + aria-expanded + aria-controls="ai-answer-card"; without content it is a plain action button with neither chevron nor aria-expanded.',
  "demo.docsB.ovVarStateShape":
    "state (OverviewState) is the full controlled run contract returned by host useOverview — the card never fetches or starts runs itself; state callbacks start/toggle/regenerate/reset stay host-owned.",
  "demo.docsB.ovPropState":
    "Required OverviewState object ({ phase, query, text, open, error, threadId, steps, start, toggle, regenerate, reset }). text is the streamed wire text including think markers and trailing meta sentinel; steps drive the RunProcess fold.",
  "demo.docsB.ovPropSourceMeta":
    "Source metadata array AiSourceMeta[] for citation chips/links in the answer and thinking panes (defaults to [] when omitted).",
  "demo.docsB.ovPropOnCite":
    "Citation click callback (index: number) => void wired into markdown citation markers and source chips so host can scroll/open matching source card.",
  "demo.docsB.ovPropQ":
    'Original query string: when truthy on phase === "done", enables the follow-up block below the answer (either renderFollowup slot or the built-in SearchBox form).',
  "demo.docsB.ovPropHost":
    'Optional Pick<AiHost, "followupThread"> — follow-up submissions call host?.followupThread(state.threadId, { q, mode, attachments }) with trimmed q. Omitting host makes built-in follow-up submit a harmless no-op.',
  "demo.docsB.ovPropRenderFollowup":
    "Optional render prop (submit: (q: string, mode?: string, attachments?: unknown[]) => void) => ReactNode replacing the built-in follow-up form with host's own composer while reusing OverviewCard's submit helper.",
  "demo.docsB.ovInheritClass":
    "OverviewCardProps has NO className prop (root card styling is fixed PAPER_CARD p-4 inside #ai-answer-card). OverviewTrigger also has no className prop — style surrounding wrapper for placement.",
  "demo.docsB.ovBehSplit":
    'Stream parsing inside OverviewCard: extractRunMeta(state.text) strips the trailing meta sentinel into { meta, text: bareText } so the sentinel never prints in prose, then splitAnswerStream(bareText) separates { think, answer, thinking }. Think fold opens by default while thinkLive (streaming && thinking && !hasAnswer) and collapses to the plain chat.thought label (no reasoning preview) once thinking closes or answer starts; the getLatestReasoningLine preview appears only when manually folded while still thinkLive, and manual thinkForced resets to null via effect whenever phase becomes "streaming" again.',
  "demo.docsB.ovBehProcess":
    'Process fold uses processOpen = processForced ?? (streaming && !hasAnswer) (auto-opens during pre-answer streaming, yields when answer arrives unless user toggled). When state.steps.length > 0 it renders RunProcess with callCountLabel = stepDone/steps.length (count of steps with status === "done"), live PingDot in meta while streaming && !hasAnswer, and tool step rows driven by family tool view grammar.',
  "demo.docsB.ovBehFooterFollow":
    'On phase === "done": when !failed and meta sentinel exists, card renders AiRunFooter with meta.finish/model/tokensPerSecond/usage (haltReason is not passed by OverviewCard — it passes the four listed fields). Follow-up appears only when q is truthy and is wrapped in zjs-print-hide plus radius bounds ([&_.rounded-2xl]/3xl/sheet overridden to rounded-field so host composer never breaks card radius concentricity). Built-in fallback form uses SearchBox variant="field" format="text" singleLine={false} with its own capture Enter handler (Enter submits when !shiftKey && !composing, Shift+Enter newline) plus a gold submit Button.',
  "demo.docsB.ovBehIdUnique":
    'OverviewCard hardcodes outer id="ai-answer-card" and OverviewTrigger hardcodes aria-controls={hasContent ? "ai-answer-card" : undefined} — mount ONE OverviewCard per document for unique DOM ids and valid aria-controls. OverviewTrigger label switches by phase: streaming → t("ai_overview_running"), error → t("ai_overview_failed"), otherwise t("ai_overview").',
  "demo.docsB.ovBehBench":
    "The Playground above hand-builds OverviewState around a scripted OVERVIEW_RUN timer simulation (Replay / Fail / Reset buttons + OverviewTrigger + Collapse) and wraps the card in host-controlled Collapse open — it demonstrates that OverviewCard consumes state without owning Collapse disclosure or timers (OverviewCard itself renders its full content body; the host controls Collapse around it as in Playground).",
  "demo.docsB.ovMatSummary":
    "OverviewCard is reading content on warm cotton paper: straight PAPER_CARD optical paper with contact shadow, serif/answer prose typography and print-hide chrome controls — never frosted glass over answer text.",
  "demo.docsB.ovMatPaper":
    'PAPER_CARD = rounded-card bg-paper paper-optics shadow-card — used on OverviewCard\'s inner card box (cn(PAPER_CARD, "p-4")).',
  "demo.docsB.ovMatTrigger":
    'META_TOGGLE on OverviewTrigger\'s Button variant="bare" (inline-flex min-h-6 items-center gap-1 text-control transition-colors hover:text-ink) — quiet meta-row disclosure trigger.',
  "demo.docsB.ovMatFrag":
    "PAPER_CARD and META_TOGGLE are real fragments exported from src/styles/fragments.ts (used in OverviewCard.tsx and OverviewTrigger.tsx).",
  "demo.docsB.ovRelFooter": "AiRunFooter mounted by OverviewCard when trailing run meta is present on settle.",
  "demo.docsB.ovRelSources":
    "Sources rail with cited filter and citation-locate expansion matching overview source numbering.",
  "demo.docsB.ovRelDecisions":
    "DecisionsCard for calibrated gate/referee judgments in the run rail alongside an overview.",
  "demo.docsB.ovRelRunHeader": "RunHeader, PhaseStrip and RunProcess primitives OverviewCard composes internally.",
  "demo.docsB.dcWhen":
    "DecisionsCard renders calibrated decision/referee judgments (loop gates or evaluate tool results) as a newest-first decision list with calibrated 4px threshold gauges, verdict badges and collapsible evidence bodies.",
  "demo.docsB.dcVarCalibrated":
    "Calibrated view (decision.view.items + threshold): ScoreGauge 4px bar with ink threshold tick marker and pass/warn/fail fill colors.",
  "demo.docsB.dcVarLegacy":
    "Legacy/raw answers (answer / record / record_questions without view): normalizeDecisionView normalizes primitive noul/choice/score payloads without fabricating scores or thresholds.",
  "demo.docsB.dcPropDecisions":
    "Array of AiDecision in chronological append order (oldest first): DecisionsCard REVERSES a mapped copy to display NEWEST first (decisions.map(...).reverse()) — pass original chronological order. Empty array returns null.",
  "demo.docsB.dcPropThreshold":
    "Optional explicit fallback gate threshold (0..1) from real config — fallback only (item/decision/view thresholds win where present; ratioOf normalizes). Never defaults to 0.5.",
  "demo.docsB.dcPropLabels":
    "Optional { showMore?: string; showLess?: string } forwarded to the CapMoreButton for lists beyond 4 decisions (package catalog labels otherwise).",
  "demo.docsB.dcPropOnCite":
    "Citation-locate handler (n: number) => void: Citation chips render with onClick={() => onCite(n)} only when onCite is provided (passive chips otherwise).",
  "demo.docsB.dcInheritClass":
    'className merges onto the root <section aria-label={t("ai_decisions_card")} className={cn("mb-5", className)}> — note default mb-5 outer bottom margin.',
  "demo.docsB.dcBehHeadCap":
    'Header & cap: RunHeader shows Scale icon, title t("ai_decisions_card"), count={decisions.length}, and when judged items exist (status pass/warn/fail) a trailing summary Badge (tone danger if failCount > 0 else warning if warnCount > 0 else ok) showing passTotal/judged.length with ms-auto. Only head = ordered.slice(0, 4) shows initially; tail renders inside <Collapse open={expanded} unmountAfterHide> (unmounts tail after fold) controlled by useCapExpand(decisions.length, 4) and a CapMoreButton.',
  "demo.docsB.dcBehOpenKey":
    'Single-open accordion behavior: openKey local state (string | null, initial null) tracks which one decision row is expanded — clicking another row closes the previous one (open={openKey === key}). Row key is decision.id ?? (decision.purpose + "-" + originalIndex) so keys stay stable across reversal.',
  "demo.docsB.dcBehGauge":
    'ScoreGauge is rendered OUTSIDE the fold toggle <button> so role="meter" is never hidden inside a button\'s presentational descendants. It clamps finite score/threshold into 0..1 and returns null only when BOTH are undefined. Track is h-1 w-full bg-surface-2 with role="meter", data-decision-gauge, aria-valuemin=0, aria-valuemax=100, aria-valuenow=Math.round(score01*100), aria-valuetext including threshold text when present, and a scaleX(score01) fill colored by status (pass bg-ok, warn bg-warning, fail bg-danger, else bg-accent-strong). Threshold tick is an aria-hidden data-threshold-marker span at left: threshold01 * 100% (w-0.5 bg-ink). If only threshold exists (no score), track renders WITHOUT role="meter" and shows threshold text only.',
  "demo.docsB.dcBehCalibrate":
    "Calibration honesty (decisionView.ts): never fabricates thresholds (never defaults to 0.5), polarity or numeric scores absent from wire data — missing threshold/polarity/score stay undefined so UI omits gauges/markers rather than inventing values. View-level verdict (high/mixed/low) computes only when BOTH a numeric score and a real threshold exist: delta = score - threshold with VERDICT_MARGIN = 0.1 (delta >= 0.1 → high, delta <= -0.1 → low, between → mixed; inverted for against polarity), or uses an explicit producer verdict string. Threshold precedence resolves item/decision/record thresholds before prop fallback threshold.",
  "demo.docsB.dcBehBodyImages":
    "Expanded DecisionBody renders question/target context, structured or legacy verdict rows (with Citation chips wired to onCite when provided) and decision.images visual evidence via DecisionImages when decision.images.length > 0.",
  "demo.docsB.dcMatSummary":
    "DecisionsCard sits on run-rail paper chrome: calm section label via RunHeader, SURFACE_CELL boxes for decision rows and 4px solid token-colored gauge bars (bg-ok/bg-warning/bg-danger/bg-accent-strong) with a 2px ink threshold tick — no glass.",
  "demo.docsB.dcMatCell":
    "SURFACE_CELL = rounded-field border border-line bg-surface — solid surface box used inside DecisionsCard item containers.",
  "demo.docsB.dcMatGauge":
    "ScoreGauge 4px track h-1 rounded-full bg-surface-2 with origin-left (rtl:origin-right) scaleX transform and dur-base ease-standard transition — compositor-only fill animation.",
  "demo.docsB.dcMatFrag":
    "SURFACE_CELL is imported by DecisionsCard.tsx from fragments.ts; status colors map strictly to semantic tokens.",
  "demo.docsB.dcRelOverview": "AI Overview card whose research loop can produce gate decisions.",
  "demo.docsB.dcRelCallRow": "Tool-call rows representing the individual tool invocations behind decisions.",
  "demo.docsB.dcRelRunFooter": "Run footer summarizing token spend and finish state once decisions settle.",
  "demo.docsB.dcRelSources": "Cited sources rail where citation chips from DecisionsCard jump via onCite.",
  "demo.docsB.dcExCalibratedTitle": "Calibrated gate items with real thresholds",
  "demo.docsB.dcExCalibratedWhy":
    'Two items with view.items score/threshold/status render role="meter" bars with data-threshold-marker ticks and pass/warn colors (2 items stay under cap 4).',
  "demo.docsB.dcExNoThresholdTitle": "No fabricated threshold when omitted",
  "demo.docsB.dcExNoThresholdWhy":
    "Items with scores but no threshold omit data-threshold-marker entirely (threshold never defaults to 0.5) — pass prop threshold only from real config.",
  "demo.docsB.arfWhen":
    "AiRunFooter is the AI-domain adapter from wire run fields (finish, model, AiUsage, haltReason, tokensPerSecond) onto the family UsageFooter row — it maps protocol vocabulary to localized labels, glyphs and outcome tones.",
  "demo.docsB.arfVarFinish":
    "finish outcomes: stop → ok, length → warn, content_filter / refusal → danger, tool_calls → neutral, any other non-stop non-empty string → warn with reason.",
  "demo.docsB.arfVarHalt":
    "haltReason (e.g. stalled / time_budget / round_budget / loop_detected) becomes a warning Flag guard note with full detail in Tooltip — never silently swallowed even when finish is stop.",
  "demo.docsB.arfPropFinish":
    'Finish reason string from wire (e.g. "stop", "length", "content_filter", "refusal", "tool_calls", or other non-stop reason → warning outcome).',
  "demo.docsB.arfPropModel":
    "Model name string rendered in UsageFooter's soft model pill (BrainCircuit icon + model title tooltip) when truthy.",
  "demo.docsB.arfPropUsage":
    "Consolidated AiUsage object (required keys input, output, thoughts, cached, cache_write plus optional research/write/gates/rerank/decision/embedding buckets). Drives the token segment clusters.",
  "demo.docsB.arfPropTps":
    'Pure-generation output throughput (output tokens / generation window seconds) rendered as "N tok/s" — appended ONLY when tokensPerSecond > 0 (0 or negative values are omitted).',
  "demo.docsB.arfPropHalt":
    "Machine halt reason key (stalled / time_budget / round_budget / loop_detected family) mapped via haltLabelText (short inline label) and haltReasonText (Tooltip detail) with Flag icon in text-warning.",
  "demo.docsB.arfTypesUsage":
    "AiUsage core shape: input and output are total token figures; cached renders with hit-rate % = Math.min(100, round(cached/input*100)) only when input truthy; thoughts/cache_write/buckets render only when truthy.",
  "demo.docsB.arfInheritClass":
    "AiRunFooterProps has NO className prop (all five props are data fields). UsageFooter outer row is full-width min-w-0 with zjs-print-hide.",
  "demo.docsB.arfBehNull":
    "Returns null when !finish && !usage && !model && !haltReason — all four absent/falsy means nothing renders, EVEN IF tokensPerSecond is supplied alone (pass model, usage, finish or haltReason for tokensPerSecond to appear).",
  "demo.docsB.arfBehSegments":
    "Usage segment order built when usage truthy: input (ArrowUp + formatTokens), output (ArrowDown + formatTokens), thoughts (Brain, if truthy), cached (Database + formatTokens(cached) plus (X%) when usage.input truthy — hit rate denominator is total input alone), cache_write (DatabaseZap, if truthy), rerank (ArrowUpDown tokens), decision (Scale tokens plus +output suffix when decision.output truthy), embedding (Network tokens); then tokensPerSecond segment when > 0. Every segment label comes from package i18n via asAiTranslate(useZjT()).",
  "demo.docsB.arfBehAdapterOnly":
    "AiRunFooter owns NO presentation markup of its own — it builds { model, segments, halt, outcome } and delegates 100% to <UsageFooter .../> (so overflow scrolling, Tooltip wrapping and zjs-print-hide all live in one shared row component).",
  "demo.docsB.arfRelUsageFooter": "The family UsageFooter row AiRunFooter delegates all rendering to.",
  "demo.docsB.arfRelOverview": "OverviewCard embeds AiRunFooter on phase done when trailing meta exists.",
  "demo.docsB.arfRelRunHeader": "RunHeader header family for the run above a run footer.",
  "demo.docsB.arfExFinishTitle": "Settled stop with throughput vs length truncation",
  "demo.docsB.arfExFinishWhy":
    'Complete AiUsage objects (thoughts/cached/cache_write keys included) produce token segments plus "38.4 tok/s" on the stop row and warn outcome on length.',
  "demo.docsB.arfExHaltTitle": "Guard haltReason beside stop finish",
  "demo.docsB.arfExHaltWhy":
    'haltReason="time_budget" adds the warning guard Flag label (full sentence in Tooltip) even though finish is stop, proving halt notes never get swallowed.',
  "demo.docsB.tpWhen":
    "ThinkPane is the machine-voice reasoning pane shared by chat ThinkBlock and AI ThinkScroll — jitter-buffered smooth reveal, tail-follow that yields to reader scroll, live fade mask/caret and a hover-reveal CopyButton.",
  "demo.docsB.tpVarLive":
    "active={true}: aria-busy=true on pane, live fade mask (zjs-think-live-mask), slim caret (.zj-think-caret) and tail-follow enabled when autoScroll is true.",
  "demo.docsB.tpVarSettled":
    "active={false}: settle mode — useStreamReveal drains remaining jitter buffer to final text, no caret and no live mask, aria-busy omitted.",
  "demo.docsB.tpVarMd":
    "markdown={false} (default) renders plain pre-wrap text; markdown={true} renders StreamingBlocks (rich markdown reasoning) while CopyButton still copies raw trimmed text.",
  "demo.docsB.tpPropActive":
    "True while the reasoning stream is still growing — controls aria-busy, live mask, caret, smooth-reveal settle flag and tail-follow.",
  "demo.docsB.tpPropText":
    "Reasoning text string. Trimmed internally (const trimmed = text.trim()) — smooth reveal, copy payload and empty check all operate on trimmed text.",
  "demo.docsB.tpPropMaxH":
    'Tailwind max-height utility class on the scroll pane (default "max-h-40", ZJSearch ThinkScroll tier) — pass Tailwind max-h-* classes, not px values.',
  "demo.docsB.tpPropAutoScroll":
    "Tail-follow gate (default true): pane tail-follows only when active && autoScroll are both true via useTailFollow (which yields once reader scrolls away from bottom).",
  "demo.docsB.tpPropMarkdown":
    "Parse reasoning text as markdown via StreamingBlocks (default false = plain text). Adds whitespace-normal overriding READ_PANE whitespace-pre-wrap.",
  "demo.docsB.tpPropMdComp":
    "Component overrides map for markdown renderer (same mapping shape as answer body — citations, links, tables, code) forwarded to StreamingBlocks components.",
  "demo.docsB.tpPropTransformMd":
    "Pre-render transform (text: string) => string applied to smoothed text before StreamingBlocks (e.g. citation link rewriting); CopyButton still copies raw untransformed trimmed text.",
  "demo.docsB.tpPropRenderText":
    "Custom rich renderer (text: string) => ReactNode for smoothed text — takes precedence over BOTH markdown and default plain rendering (renderText ? renderText(smooth) : markdown ? ... : smooth).",
  "demo.docsB.tpInheritClass":
    'className merges onto the outer relative wrapper <div className={cn("group/think relative min-w-0", className)}>, not the scroll pane itself.',
  "demo.docsB.tpBehReveal":
    'Smooth reveal pipeline: smooth = useStreamReveal(trimmed, !active, "balanced") — while active it jitters/releases buffered chunks with bounded lag ("balanced" preset); when !active second argument immediate=true settles. settled = !active && smooth === trimmed is passed to StreamingBlocks so markdown incremental blocks freeze only once settled.',
  "demo.docsB.tpBehCopy":
    'CopyButton renders ONLY when trimmed is non-empty (empty text mounts zero copy button): absolute end-2 top-2 size-7 rounded-lg bg-surface/90 corner chip with value={trimmed}, label={t("copy")}. Hidden by opacity-0 and revealed on group-hover/think (named group/think scope, so outer groups never reveal it), group-focus-within/think or focus-visible.',
  "demo.docsB.tpBehPaneClasses":
    'Scroll pane classes merge cn(READ_PANE, "overflow-y-auto overscroll-contain ps-3 text-ink-3", markdown && "whitespace-normal", maxHeightClassName, active && "zjs-think-live-mask") with dir="auto" on the pane div — text defaults to ink-3 (quieter than answer ink) on READ_PANE ground.',
  "demo.docsB.tpMatSummary":
    "ThinkPane shares the family machine-voice READ_PANE ground (bg-surface-2/50, 12px text, pe-10 copy clearance) with muted ink-3 text so reasoning visibly recedes behind the answer prose.",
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
    "active={false} settled text with a tighter maxHeightClassName cap — plain pre-wrap output with corner CopyButton and no live caret.",
  "demo.docsB.crWhen":
    "CallRow is the shared tool-call row skeleton: status mark + tool icon, truncating label, right-aligned metric/timing mono cluster, fold disclosure and an optional adjacent debug BUG chip. CallResults/DebugArgs/DebugFeed complete the wire result surfaces on this page.",
  "demo.docsB.crVarExpandable":
    "expandable = Boolean(children) && Boolean(onToggle): ONLY when BOTH children and onToggle exist does CallRow render a Button with aria-expanded + chevron and a Collapse body — otherwise a plain non-button div (never a dead button).",
  "demo.docsB.crVarStatus":
    "status: pending (shimmer label when motion allowed), ok, approval, interrupted, duplicate, error (danger text and default failed tail when metric omitted).",
  "demo.docsB.crVarDebug":
    "debuggable reveals an IconButton bug chip beside (never inside) the fold toggle; debugContent sits in its own Collapse independent of the body fold.",
  "demo.docsB.crPropStatus":
    'CallRowStatus union: "pending" | "ok" | "approval" | "interrupted" | "duplicate" | "error".',
  "demo.docsB.crPropIcon":
    'Tool\'s own glyph as ReactNode (e.g. <Search className="size-3.5 shrink-0" />) rendered right after CallStatusIcon (unlike RunHeader, CallRow icon is a node, not a component type).',
  "demo.docsB.crPropLabel":
    'Human tool summary label (ReactNode, required) — wrapped in min-w-0 flex-1 truncate text-start dir="auto" span (and SHIMMER_TEXT span when status === "pending" && motionAllowed).',
  "demo.docsB.crPropMetric":
    'Right-aligned result metric string ("12 hits", "128×212"). Explicit metric overrides default settled status tail (metric ?? settledText).',
  "demo.docsB.crPropMs":
    "Call wall time in milliseconds, formatted via formatMs and shown in a min-w-[3.75rem] text-end mono span (with a · separator when rowMetric present).",
  "demo.docsB.crPropOpen":
    "Body fold open flag (default false) — controls body Collapse open, chevron rotate-180 and row aria-expanded.",
  "demo.docsB.crPropOnToggle":
    "Toggle callback for body fold — REQUIRED together with children to make row expandable (row omits expandable button without it).",
  "demo.docsB.crPropChildren":
    "Rendered result body content inside body Collapse (only when expandable — needs onToggle too).",
  "demo.docsB.crPropDebuggable":
    "Reveals the BUG debug IconButton (default false) — chip renders whenever debuggable is true regardless of expandability.",
  "demo.docsB.crPropDebugOpen":
    "Debug panes visibility flag (default false) — sets debug IconButton active state and debugContent Collapse open.",
  "demo.docsB.crPropOnToggleDebug": "Callback for debug IconButton click (pass onToggleDebug to open/close debugOpen).",
  "demo.docsB.crPropDebugContent":
    "Debug panes node rendered inside debug Collapse — sits BESIDE the body fold (outside header row), never inside the toggle button.",
  "demo.docsB.crPropLabels":
    "Optional CallRowLabels overrides: debug, interrupted, duplicate, approval, failed — omitted fields fall back to built-in run.* catalog via useZjT().",
  "demo.docsB.crInheritClass":
    "className lands on CallRow's outer root <div className={className}> (wrapping header row, debug Collapse and body Collapse).",
  "demo.docsB.crBehMetricTail":
    'Default settled tail labels when metric omitted: interrupted → labels.interrupted (t("run.settled.interrupted")), duplicate → labels.duplicate, approval → labels.approval, error → labels.failed (t("run.settled.failed")); ok/pending have undefined settled tail. Right metric cluster text color is text-danger on status === "error" (even for explicit metric and ms!) else text-ink-2/text-ink-3.',
  "demo.docsB.crBehStructure":
    'Header row container has min-h-6 w-full animate-fade-in items-center gap-1.5 px-1 text-xs and base text color (status === "error" ? "text-danger" : "text-ink-3"). Non-expandable rows render rowInner in a plain <div className="flex min-w-0 flex-1 items-center gap-1.5"> (no dead button and no chevron, though an aria-hidden size-6 spacer keeps alignment); expandable rows wrap rowInner in Button variant="bare" aria-expanded={open}. debugIconButton uses label L.debug (t("run.debug")) and icon Bug size-3.',
  "demo.docsB.crBehCollapses":
    "Both debugContent and body Collapse use Collapse WITHOUT unmountAfterHide (default false) — once opened they stay mounted folded (0fr/inert/aria-hidden) preserving inner component state. Open chevron adds rotate-180 with transition-transform dur-base.",
  "demo.docsB.crBehCompanions":
    'Companion exports on this page: CallResults (from ./ai, props { results: AiSearchSource[]; more?: AiSearchResultMore[]; head?: ReactNode[] } with more/head defaulting to []) maps source results into shared result cells/grids (more items are display-only without [n] numbering; head inserts leading nodes like infobox lane). DebugArgs ({ rawArgs }) is a thin DebugPane with label t("ai.debug.args") (ltr default, max-h-40); DebugFeed ({ feed, error = false }) renders DebugPane dir="auto" maxH="max-h-40" with label error ? t("ai.debug.error") : t("ai.debug.feed") — summary feeds are never mislabeled as raw ground truth (CallDebugPanes gives raw call.raw max-h-96). ReadMarkdown renders Markdown with foldBrokenLinkText in a READ_PANE wrapper (props { text: string; className?: string }).',
  "demo.docsB.crMatSummary":
    "CallRow keeps chrome minimal on open run paper: bare buttons, compact 12–13px mono timing tokens, semantic status icons and SHIMMER_TEXT only on pending labels when motion is allowed (never shimmer under reduced motion).",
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
    "First CallRow passes children + onToggle so it renders a real aria-expanded button with open body; second omits them so it stays a non-button row.",
  "demo.docsB.asWhen":
    "AiSearchSources is the run rail's cited-source list — cited/crawled/all filter chips, cap-4 expandable source cards on a container-query grid, citation-locate protection and structured direct-answer lanes.",
  "demo.docsB.asVarFilter":
    "Filter chips: cited (default initial filter), crawled and all — each chip shows its count and active chip wears CHIP_OUTLINE_SM_ACTIVE.",
  "demo.docsB.asVarCitedAttr":
    "Cited marking uses data attributes (data-ai-cited + data-ai-n), and the dashed cited outline is drawn by host CSS on [data-ai-cited] — package emits the hook attributes.",
  "demo.docsB.asVarAnswer":
    'Direct-answer sources (kind === "answer") render DirectAnswerCard panel itself as the card (no duplicate raw title above widget), using answers map entry or text fallback.',
  "demo.docsB.asPropSources":
    "Sources array AiSearchSource[] (required fields n, runNo, round, callId, title, url, netloc, favicon). Rendered in the array order given — host normally passes ascending [n] order so answer [n] chips index this list. Empty sources returns null.",
  "demo.docsB.asPropCited":
    "Set of [n] numbers cited by the answer (Set<number>, required) — marks cards with data-ai-cited and counts citedCount for filter chip.",
  "demo.docsB.asPropExpanded":
    "CONTROLLED outer card-list open state (boolean, required): controls the CapList cap-4 fold of the source rail — parent expands it on citation click and folds it again on user toggle.",
  "demo.docsB.asPropOnToggle":
    "Required callback (next: boolean) => void wired to CapList onToggle so host updates expanded.",
  "demo.docsB.asPropLocate":
    'Pending citation-locate target [n] (default null). Used ONLY to compute hidesTarget so the active filter never hides the target card (forces effective filter "all") — SourceCard does NOT receive locateN and AiSearchSources itself does NOT scroll or ring-highlight it. Host\'s scroll effect scrolls to the card once guaranteed in list.',
  "demo.docsB.asPropOnFilter":
    "Filter-chip click callback (() => void) called BEFORE internal setFilter(chip.id) so host clears locateN (reader's own filter choice drops forced list).",
  "demo.docsB.asPropAnswers":
    'Optional ReadonlyMap<number, AnswerSurfaceData> mapping source [n] to structured direct-answer lane payloads (answers?.get(source.n)); absent entry falls back to { text: source.content || source.title } for kind="answer" sources or text-line fallback for legacy records.',
  "demo.docsB.asInheritClass":
    'AiSearchSources props has NO className prop (root is <section aria-label={t("ai_search_sources")} className="@container mb-5"> — fixed mb-5 and @container).',
  "demo.docsB.asBehFilterFallback":
    'Filter resilience: local filter state defaults to "cited" (useState<SourceFilter>("cited")); filtered = sources filtered by cited.has(s.n) or s.crawled; effective filter automatically falls back to "all" whenever filter !== "all" AND (filtered.length === 0 OR hidesTarget). So a direct-answer overview citing nothing never renders an empty rail on default cited filter, and a citation locate is never eaten by an active filter.',
  "demo.docsB.asBehRailCap":
    'Two separate caps not to confuse: (1) outer RAIL_CAP = 4 passed to <CapList cap={RAIL_CAP} expanded={expanded} onToggle={onToggleExpanded} ...> folds source cards beyond 4 under outer controlled expanded; (2) inside each shared DefaultCard, EnginesLine caps engine badges at the first engine plus a CapChip +N toggle for remaining engines (score renders as an Award Badge when typeof score === "number", plus cache chip when CacheUrlProvider supplies cacheUrl).',
  "demo.docsB.asBehCardVariants":
    'SourceCard reuses the shared DefaultCard (same component as SERP text results and knowledge source cards) mapped onto ResultItem at natural content height (p-3, no min-h floor, 2-line Snippet with reserveSpace={false}, score/engines/cache EnginesLine, thumbnail zoom when source.img exists and media toggle when iframe/audio exists): kind === "answer" keeps DirectAnswerCard compact with #n mono trailing; every card sits inside a rounded-card wrapper carrying data-ai-cited={cited || undefined} and data-ai-n={source.n}, with urlTrailing holding crawled/history/pastRefs badges and the [n] Citation chip. Skeleton companion AiSearchSourcesSkeleton renders matching natural-height p-3 card ghosts on DefaultCard tracks.',
  "demo.docsB.asMatSummary":
    "AiSearchSources uses calm run-rail chrome: @container width-aware card layouts, CHIP_OUTLINE_SM filter chips, SURFACE_CELL / card paper sources and mono META metadata rows — paper content surfaces, not glass rails.",
  "demo.docsB.asMatChip":
    'CHIP_OUTLINE_SM family (CHIP_OUTLINE_SM_ACTIVE vs CHIP_OUTLINE_SM_IDLE) drives filter chip selected/idle faces on Button variant="bare".',
  "demo.docsB.asMatFrag":
    "CHIP_OUTLINE_SM, CHIP_OUTLINE_SM_ACTIVE, CHIP_OUTLINE_SM_IDLE, META_ROW_SWIPE and CHIP_META_OUTLINE are imported by AiSearchSources.tsx from fragments.ts.",
  "demo.docsB.asRelOverview": "AI Overview card that shares source numbering and citation jumps with this rail.",
  "demo.docsB.asRelCallRow":
    "CallResults / CallRow inline result cells for tool calls (rail aggregates them by global [n]).",
  "demo.docsB.asRelDecisions": "DecisionsCard whose citation chips can locate cards in this rail via onCite.",
  "demo.docsB.asExTitle": "Default cited filter and filter counts",
  "demo.docsB.asExWhy":
    "With 3 sources (1 cited, 2 crawled) and cited containing only 1, initial cited filter shows just source [1] with zero-count-safe fallbacks if filter chips change.",
  "demo.docsB.tteWhen":
    "TipTapEditor is the family's ONE rich-text and plain-text input engine on TipTap 3.x (ProseMirror) — Markdown fields, plain-text fields, search boxes, chat composers and InlineEdit all ride it. Lexical was retired wholesale after persistent IME composition regressions; never build parallel input engines.",
  "demo.docsB.tteVarMd":
    'format="markdown" (default) + singleLine=false: typing # , - , > , **bold** converts in place and value round-trips Markdown.',
  "demo.docsB.tteVarText":
    'format="text" on multi-line (singleLine=false): plain-text mode (plainMode=true) that keeps literal #, * and < characters and emits newline-joined plain text.',
  "demo.docsB.tteVarSingle":
    "singleLine=true: plain getText() output, Enter never splits a paragraph (PM handleKeyDown swallows Enter) and pasted newlines flatten to spaces.",
  "demo.docsB.tteVarMention":
    "mentionPeople: non-undefined directory array configures the @ MentionMenu ProseMirror extension and hot-updates people in place via setMentionMenuPeople.",
  "demo.docsB.tteVarLangSelect":
    "CodeLanguageSelect (on the same page) is a standalone fence-language Dropdown preset over CODE_LANGS — TipTap code blocks do NOT auto-mount a NodeView language picker.",
  "demo.docsB.ttePropValue":
    'Controlled string value: markdown string in format="markdown" (when not singleLine), literal plain text in format="text" or singleLine (initial insertion wraps via plainTextDoc paragraphs so #/* never parse as markdown).',
  "demo.docsB.ttePropOnChange":
    "Update callback (value: string) => void invoked in editor onUpdate with the latest serialized value (always through latest onChange ref — never a stale closure).",
  "demo.docsB.ttePropLabel":
    "Required accessible label: applied as aria-label on the .zjs-editor contenteditable (unless editableProps aria-label overrides) and passed to label default.",
  "demo.docsB.ttePropFormat":
    '"markdown" (default) vs "text": format="text" emits getText({ blockSeparator: "\\n" }) on multi-line and suppresses markdown toolbar/menus via plainMode. singleLine=true always emits plain getText().',
  "demo.docsB.ttePropSingleLine":
    "Single-line mode (default false): plain getText() export, Enter swallowed in PM handleKeyDown, transformPastedText flattens \\r?\\n to space, and zjs-editor-single class added. Also forces plainMode=true.",
  "demo.docsB.ttePropToolbar":
    'Toolbar/menus master switch (default true): renders TipTapToolbar, TipTapSlashMenu AND TipTapBubbleMenu ONLY when toolbar && !plainMode (so singleLine or format="text" suppresses all three even with toolbar=true).',
  "demo.docsB.ttePropPlaceholder":
    'Placeholder text passed to TipTap Placeholder.configure({ placeholder: placeholder ?? "" }) (empty string default). Changing placeholder re-creates the editor instance (in useEditor deps).',
  "demo.docsB.ttePropMentionPeople":
    "People directory readonly string[] for the @ mention palette: when truthy (note [] is truthy in JS) adds MentionMenu.configure({ people }) extension; updates hot-patch via setMentionMenuPeople without recreating editor.",
  "demo.docsB.ttePropDisabled":
    'Live disabled toggle (default false): effect calls editor.setEditable(!disabled, false) (emitUpdate false — never fires onChange) AND outer wrapper adds pointer-events-none opacity-50 plus .zjs-editor aria-disabled="true".',
  "demo.docsB.ttePropAutoFocus":
    "Autofocus on editor creation (default false). Changing autoFocus later re-creates the editor instance (in useEditor deps).",
  "demo.docsB.ttePropMinHeight":
    'CSS min-height length string (e.g. "18rem" or "120px") written into inline style on .zjs-editor (min-height:<value>) — a CSS length, NOT a Tailwind class.',
  "demo.docsB.ttePropMaxHeight":
    "CSS max-height length string written into inline style on .zjs-editor together with overflow-y:auto (max-height:<value>;overflow-y:auto) once set — CSS length, NOT Tailwind class.",
  "demo.docsB.ttePropGhostText":
    'Inline ghost completion string (default null) rendered via PM Decoration.widget at cursor head in a span.zjs-editor-ghost — NEVER inserted into document text or exported markdown/plain text. Plugin state clears to "" on any tr.docChanged and hides whenever selection is a non-empty range.',
  "demo.docsB.ttePropCompact":
    "Compact type tier (default false): when true .zjs-editor uses text-base (16px) with NO padding class; default false uses p-3 max-sm:text-base sm:text-sm (12px padding, 16px below sm: for iOS zoom-guard, 14px from sm: up).",
  "demo.docsB.ttePropToolbarClass":
    "Extra className forwarded to TipTapToolbar on markdown non-plainMode editors (ignored when toolbar is false or plainMode).",
  "demo.docsB.ttePropEditableRef":
    "Ref<HTMLDivElement> (callback ref or RefObject) to the live contenteditable HTMLDivElement — focus() works directly; for select-all use a DOM Range with selectNodeContents (as InlineEdit does). Cleared to null on unmount.",
  "demo.docsB.tteInheritClass":
    'className merges onto the OUTER wrapper <div className={cn("group relative", disabled && "pointer-events-none opacity-50", className)}> around toolbar, editor content and bubble/slash/menus — not directly on .zjs-editor.',
  "demo.docsB.tteInheritProps":
    'editableProps (Omit<HTMLAttributes<HTMLDivElement>, "className"|"style"|"ref"|"children"|"defaultValue"|"defaultChecked"|"suppressContentEditableWarning">) is split by splitEditableProps into contentAttrs on .zjs-editor and wrapperProps on outer div: combobox attributes (role, aria-* when editableProps.role === "combobox", plus aria-label on wrapper) live on the wrapper together; other attributes go on editor. Null/undefined attribute values are stripped before reaching ProseMirror so they never stringify into "undefined".',
  "demo.docsB.tteInheritKeys":
    "onKeyDownCapture (React.KeyboardEvent<HTMLDivElement> handler) is attached on the outer wrapper in CAPTURE phase — runs BEFORE ProseMirror handleKeyDown and before SearchBox/host handlers; guard IME composition (event.nativeEvent.isComposing || event.keyCode === 229) and check event.defaultPrevented when chaining submits.",
  "demo.docsB.tteBehPlainDoc":
    'Plain-text safety bridge: initial/external insertion in plainMode uses plainTextDoc(value) — splits on \\n into ProseMirror paragraph JSON nodes with literal text children (never HTML or markdown parsing, never escapes leading # or *). onUpdate serializes singleLine via getText(), format="text" multi-line via getText({ blockSeparator: "\\n" }), and markdown via unescapeHtmlEntities(markdown.getMarkdown() ?? getText()).',
  "demo.docsB.tteBehBridge":
    "Controlled bridge with IME safety: lastExport ref records the last locally emitted value, so external value === lastExport.current skips setContent entirely (normal controlled typing round-trip NEVER resets cursor or selection!). When external value genuinely differs from last export: if editor.view.composing is true, update is parked in pending ref until DOM compositionend applies it (setContent with emitUpdate:false then setTextSelection to doc end); when not composing it applies immediately with setContent(emitUpdate:false) + caret to end (no onChange feedback loop).",
  "demo.docsB.tteBehRebuild":
    'Which props recreate vs hot-update the editor: useEditor dependency array is [plainMode, singleLine, placeholder, autoFocus] — changing any of those four (including toggling format between "text" and "markdown" when it flips plainMode) re-creates the TipTap instance and initializes content from current value. By contrast disabled (setEditable), mentionPeople (setMentionMenuPeople), ghostText (meta dispatch on ghostKey), editableProps attributes (reactive setOptions effect because useEditor with deps only refreshes deps) and onChange (ref) update in place WITHOUT recreation.',
  "demo.docsB.tteBehGhostDetail":
    'GhostText PM extension mechanics (PluginKey "zjsGhostText"): apply(tr, value) returns "" whenever tr.docChanged (typing any character dismisses the ghost immediately) else keeps old value; effect dispatches tr.setMeta(ghostKey, ghostText ?? "") on ghostText prop changes. Decorations build ONE Decoration.widget($head.pos, span.zjs-editor-ghost, { side: 1, ignoreSelection: true }) only when ghost non-empty AND selection.empty (collapsed cursor); cleared on document change and never part of document JSON.',
  "demo.docsB.tteBehI18nIme":
    "Lexical was retired wholesale (2026-12) after cancelled/stuck composition bugs persisted across three pinned versions — TipTap/ProseMirror in src/editor/tiptap/ is the only input engine. Hosts wrapping TipTap fields with their own Enter/Escape shortcuts must guard isComposing/keyCode 229 and call onKeyDownCapture with IME guards (ChatFieldEditor inside ./chat additionally lazy-loads TipTap behind a native textarea Suspense fallback with keyCode 229 guard so static ./chat stays TipTap-free).",
  "demo.docsB.tteBehLangSelect":
    'CodeLanguageSelect companion on this page (from @hezhijie0327/zjdesign/editor): props { value, onValueChange } required plus { className, label, disabled } — wraps family Dropdown with options from CODE_LANGS (highlighter whitelist) mapped through LANG_LABELS (friendly labels like TypeScript/C++ or raw lang fallback), ariaLabel = label ?? t("editor.codeLanguage"), h-7 min-w-32 font-mono trigger and font-mono strong-glass menu. TipTap code block nodes do NOT auto-mount a NodeView picker — hosts mount CodeLanguageSelect themselves in code chrome.',
  "demo.docsB.tteMatSummary":
    "Editor surface skin is CSS-token driven (.zjs-editor in editor.css: bg-transparent text-ink leading-relaxed) over a group relative wrapper; fixed toolbar and menus compose ZJDesign chrome — toolbar uses opaque bg-surface paper bar (not glass over typing text) and BubbleMenu rides floating chrome.",
  "demo.docsB.tteMatInput":
    'INPUT / INPUT_FOCUS_WITHIN fragments (field-optics + focus-within accent ring) are what outer field hosts (SearchBox variant="field", InlineEdit) wrap around TipTapEditor so all family text inputs share one optical field shell.',
  "demo.docsB.tteMatFrag":
    "INPUT and INPUT_FOCUS_WITHIN live in src/styles/fragments.ts and dress field hosts around TipTapEditor (which itself applies .zjs-editor classes from editor.css).",
  "demo.docsB.tteRelSearchBox":
    'SearchBox wraps TipTapEditor with variant="field" / "capsule" / "bare" / "panel" presets.',
  "demo.docsB.tteRelInlineEdit": 'InlineEdit rides TipTapEditor format="text" with single-line/autoGrow key contracts.',
  "demo.docsB.tteRelEditorChrome": "Editor chrome and palettes gallery for toolbar, bubble and mention UI surfaces.",
  "demo.docsB.tteRelProse":
    "Read-only build-time HTML Prose surface (rendering counterpart, not the TipTap input engine).",
  "demo.docsB.tteExPlainTitle": "Plain-text multi-line notes (format=text)",
  "demo.docsB.tteExPlainWhy":
    'format="text" on a multi-line editor (plainMode=true suppresses toolbar even though toolbar defaults true) keeps # and * literal and emits getText lines joined by newlines.',
  "demo.docsB.tteExMentionTitle": "Markdown editor with live @ mentions and ghost hint",
  "demo.docsB.tteExMentionWhy":
    "Markdown format (toolbar enabled, minHeight 10rem) with mentionPeople directory and a ghostText suggestion — type characters to watch ghost clear via docChanged.",
  "demo.docsB.plWhen":
    "PostList renders chronological article rows as divided editorial <article> items (not card boxes) with ghost date watermark, serif h2 title, status badges, meta row and tags. The same page shows its companion link/tag parts BackLink, TagList and ViewAllLink.",
  "demo.docsB.plVarHref":
    'Link target priority per item: item.href first, else hrefFor(item), else hrefBase + item.slug + "/" — exact priority chain item.href ?? (hrefFor ? hrefFor(item) : hrefBase + item.slug + "/").',
  "demo.docsB.plVarStatus":
    "locked and deck flags add inline lucide Lock / Presentation icons (text-accent-strong) plus an sr-only parenthesized label so screen readers announce status.",
  "demo.docsB.plVarCompanions":
    "Companions on this page: BackLink (mono back link with leading ArrowLeft, print-hide), ViewAllLink (right-aligned accent link with trailing ArrowRight) and TagList (#tag row of links or spans).",
  "demo.docsB.plPropItems":
    "Array of PostListItem objects. Each item renders an <article key={item.slug}> — keep slug unique across items (slug is the React key).",
  "demo.docsB.plPropHrefBase":
    'Base path used ONLY when item.href and hrefFor are both absent (default "/blogs/"). Default concatenation appends "/" after slug: hrefBase + item.slug + "/".',
  "demo.docsB.plPropHrefFor":
    "Optional item-level href builder (item: PostListItem) => string — takes precedence over hrefBase but loses to item.href.",
  "demo.docsB.plPropLink":
    'Host SPA link component defaulting to BareLink. Outer post link receives className="block" and href; companion tags never pass linkComponent (they are plain spans).',
  "demo.docsB.plPropLabels":
    'Screen-reader label override { locked?: string; deck?: string } for status icons — defaults to package catalog t("post.locked") and t("post.deck").',
  "demo.docsB.plInheritClass":
    "className on PostList merges onto root <div className={cn(DIVIDE_LIST, className)}> — default dividers come from DIVIDE_LIST (divide-y divide-line/70). Companions accept className too (ViewAllLink root div, BackLink link, TagList outer div).",
  "demo.docsB.plBehStructure":
    'Each row is <article className="group relative overflow-x-clip py-8 first:pt-0"> — horizontal clip prevents ghost date watermarks from causing narrow-screen horizontal overflow. Date watermark (displayDate = item.dateLabel ?? item.date) renders only when truthy as aria-hidden GHOST_DATE span. Whole row content wraps in ONE <Link className="block"> containing an <h2> title (font-serif text-xl sm:text-2xl group-hover:text-accent) and a trailing ArrowUpRight icon (family internal jump glyph per icon map rule).',
  "demo.docsB.plBehMetaTags":
    'Meta row renders only when displayDate || item.meta || item.category truthy, using META (mono 12px ink-3): semantic <time dateTime={item.date ?? displayDate}>{displayDate}</time> (dateTime prefers raw ISO item.date), optional meta text span and category as <Tag size="xs">. TagList renders below description with exclude={item.category} and hoverable and NO hrefFor — so tags become plain non-link <span> elements and never nest <a> inside the outer post <a>. Description <p> clamps max-w-2xl leading-relaxed.',
  "demo.docsB.plBehCompanions":
    'Exact companion contracts (PostListItem = { slug, title, date?, dateLabel?, meta?, category?, description?, tags?, locked?, deck?, href? }): BackLink requires href and label (string), optional linkComponent/className — META mono + print-hide link with leading ArrowLeft size-3.5 and hover:text-ink. ViewAllLink requires href and label — outer div mt-8 text-right wrapping Link with inline-flex text-sm text-accent hover:underline and trailing ArrowRight size-3.5. TagList requires tags: string[], optional exclude, hoverable (default undefined/falsy), hrefFor, linkComponent, className: visible = exclude ? tags.filter(t => t !== exclude) : tags; returns null when visible.length === 0; renders "#" + tag text in flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-3 container — <Link> (hover:text-accent) when hrefFor supplied else <span>, with group-hover:text-ink-2 when hoverable.',
  "demo.docsB.plMatSummary":
    "PostList is text-first editorial paper: no boxes around articles, just divide-y hairlines, GHOST_DATE outlined watermark behind serif headings and mono META lines — calm paper rhythm.",
  "demo.docsB.plMatMeta":
    "META = font-mono text-xs text-ink-3 — meta row typography and also the base of BackLink's keycap-like mono return label.",
  "demo.docsB.plMatFrag":
    "META is imported by BackLink.tsx/PostList.tsx context (PostList.tsx uses META and GHOST_DATE and DIVIDE_LIST from styles/fragments.ts — META, DIVIDE_LIST and GHOST_DATE are all real exported fragments).",
  "demo.docsB.plRelPostNav": "Adjacent prev/next post navigation at the end of a post from this list.",
  "demo.docsB.plRelDetailHeader": "Detail header block above a single post opened from PostList.",
  "demo.docsB.plRelTag": "Single Tag atom used for category pills and tag chips.",
  "demo.docsB.plRelBareLink": "Default plain anchor behind BackLink, ViewAllLink, PostList and TagList links.",
  "demo.docsB.plExTitle": "Editorial post rows with locked and deck states",
  "demo.docsB.plExWhy":
    "Three PostList items with href links (clicks intercepted in specimen wrapper for hash isolation), category exclusion on tags and ghost date watermarks.",
  "demo.docsB.acWhen":
    "AuthorCard is the end-of-article letter-signoff card: a PaperSheet note with corner tape, 48px avatar with glyph fallback, signature title/subtitle and an optional decorative postmark.",
  "demo.docsB.acVarTape":
    'Tape and tilt are deterministic: PaperSheet gets tape={{ corner: "end", seed: seed ?? name }} and tilt="auto" (corner-tape auto tilt via cardTilt(seed)).',
  "demo.docsB.acVarAvatar":
    "Avatar uses Image atom at 48px with UserRound fallback glyph and matching fallbackClassName so a failed/missing avatar never collapses the circle.",
  "demo.docsB.acPropName":
    "Required author/signer name — used as avatar alt text, default title and default tape seed.",
  "demo.docsB.acPropTitle": "Primary signature line ReactNode — defaults to name (title ?? name) when omitted.",
  "demo.docsB.acPropSubtitle":
    "Optional secondary line ReactNode (license link, bio, attribution) in text-xs text-ink-3 — supports links or plain text.",
  "demo.docsB.acPropAvatar":
    'Optional avatar image URL passed to Image atom (alt={name}, width/height 48, fit="cover"); omit to show the UserRound fallback immediately.',
  "demo.docsB.acPropPostmark":
    "Optional { top: string; bottom: string } postmark lines — NOTE mapping: top is passed as Postmark date={postmark.top} and bottom as Postmark label={postmark.bottom}. Hidden below sm: (hidden sm:grid) and pointer-events-none.",
  "demo.docsB.acPropSeed":
    "Deterministic tape seed string (defaults to name via seed ?? name) driving PaperSheet corner tape and auto cardTilt.",
  "demo.docsB.acInheritClass":
    'className merges onto outer wrapper div with base "print-hide mt-12" — pass className="mt-0" when placing inside a card with its own spacing (as Playground does). Root is always print-hidden on printed pages.',
  "demo.docsB.acBehSheet":
    'Outer structure: wrapper div (print-hide mt-12) → <PaperSheet className="flex items-center gap-4 p-5" tape={{ corner: "end", seed: seed ?? name }} tilt="auto">. PaperSheet\'s tilt="auto" applies cardTilt(firstTapeSeed ?? "paper") when there is exactly 1 non-center tape item — a deterministic corner-tape torque tilt rather than an arbitrary angle. Content flex row has gap-4 and p-5.',
  "demo.docsB.acBehAvatarText":
    'Text block: title in text-sm font-medium text-ink (<p>), optional subtitle in text-xs text-ink-3 (<p className="mt-0.5 ...">, only when truthy). Root wrapper of flex row has min-w-0 flex-1 around text so long text wraps without pushing postmark off-screen.',
  "demo.docsB.acRelPaperNote": "PaperSheet / paper note physical stock used underneath AuthorCard.",
  "demo.docsB.acRelPostmark": "Standalone physical Postmark stamp component used inside AuthorCard for sm+ screens.",
  "demo.docsB.acRelAvatar":
    "Standalone Avatar identity atom when a compact avatar disc without paper signoff suffices.",
  "demo.docsB.acExTitle": "Signoff with CC license link and postmark",
  "demo.docsB.acExWhy":
    "Omits avatar to render the UserRound fallback immediately, overrides mt-0 for card embedding and sets an explicit seed independent of name.",
  "demo.docsB.nfWhen":
    "NotFound is the family 404 / missing-route page composition — a centered straight PAPER_CARD carrying a bare EmptyState with the page h1 and one gold-pill action.",
  "demo.docsB.nfVarAction":
    'Action mode is chosen by onAction: passing onAction renders <Button variant="primary"> (ignores href); omitting onAction renders Link (linkComponent ?? BareLink) with BTN_PRIMARY classes.',
  "demo.docsB.nfVarH1":
    'Owns the page h1 via EmptyState heading="h1": on a dedicated 404 route do NOT render another page h1 alongside it.',
  "demo.docsB.nfPropTitle": 'Large status heading string (default "404") — passed to EmptyState title.',
  "demo.docsB.nfPropDescription":
    'Supporting notice text string — defaults to package catalog t("notFound.description") when undefined.',
  "demo.docsB.nfPropActionLabel":
    'Return-home action label string — defaults to t("notFound.action") (used as button text or link text).',
  "demo.docsB.nfPropHref":
    'Return destination href (default "/") — IGNORED when onAction is supplied. In hash-router SPAs a plain "/" href navigates away to server root unless linkComponent intercepts.',
  "demo.docsB.nfPropOnAction":
    "Optional click handler () => void — supplying onAction switches action from link to primary Button (imperative router navigation / toast).",
  "demo.docsB.nfPropLinkComponent":
    "Host SPA link component used ONLY in link mode (linkComponent ?? BareLink) — pass router Link so clicking return link preserves SPA navigation instead of full reload.",
  "demo.docsB.nfPropIcon":
    'Custom leading icon ReactNode — defaults to <Compass aria-hidden="true" className="size-7" /> (EmptyState clones element icons to size-7).',
  "demo.docsB.nfInheritClass":
    'className merges onto outer centering wrapper (default "mx-auto flex w-full flex-1 flex-col items-center justify-center px-4 pb-24 pt-24 animate-fade-up") — Playground passes className="py-10" to override tall pb-24/pt-24 inside a card.',
  "demo.docsB.nfBehTree":
    'Exact structure: outer centering div → <div className={cn(PAPER_CARD, "w-full max-w-xl")}> → <EmptyState action={...} bare className="px-6 py-14 sm:px-10" heading="h1" icon={icon ?? <Compass/>} line={description ?? t("notFound.description")} title={title} />. Because EmptyState is bare it adds NO nested card box of its own — NotFound\'s outer PAPER_CARD is the single paper surface.',
  "demo.docsB.nfBehHref":
    'In hash-router hosts (like Playground #/...) either pass onAction with router navigation, or pass linkComponent that maps LinkProps onto SPA links — otherwise default link mode\'s href="/" leaves the hash router entirely and requests "/" from the server.',
  "demo.docsB.nfMatSummary":
    "NotFound follows the paper-form law: straight unruled cotton PAPER_CARD (0° tilt, no tape on an action card) and solid amber ink stamp BTN_PRIMARY action — decisive, calm and print-clean (EmptyState bare).",
  "demo.docsB.nfMatPaper":
    "PAPER_CARD = rounded-card bg-paper paper-optics shadow-card — cotton paper stock carrying the empty-state content.",
  "demo.docsB.nfMatPrimary":
    "BTN_PRIMARY stamp classes applied directly on the <Link> anchor in link mode so the link looks identical to a primary Button stamp.",
  "demo.docsB.nfMatFrag": "PAPER_CARD and BTN_PRIMARY are imported by NotFound.tsx from src/styles/fragments.ts.",
  "demo.docsB.nfRelSectionHeading":
    "EmptyState primitive (documented on SectionHeading / EmptyState page) underlying NotFound.",
  "demo.docsB.nfRelButton": "Primary Button rendered when onAction is supplied to NotFound.",
  "demo.docsB.nfRelBreadcrumb":
    "Breadcrumb trail for optional contextual navigation alongside a custom not-found layout.",
  "demo.docsB.gcWhen":
    "GiscusComments embeds GitHub Discussions comments via @giscus/react as a lazy viewport-mounted section — zero comment requests on first paint, placeholder card when config incomplete, and live three-tier theme swap without losing comment drafts.",
  "demo.docsB.gcVarUnconfigured":
    "Unconfigured (any of repo, repoId, category, categoryId empty): renders EmptyState bare placeholder card inside the section — zero external iframe/script loads.",
  "demo.docsB.gcVarLazy":
    "Configured + in view (useInView { once: true }): once section enters viewport, mounts <Giscus> inside a reserved min-h-32 box and stays mounted afterwards.",
  "demo.docsB.gcVarTheme":
    "Theme tiers light / dark / black: watchThemeTier drives theme URL swap without changing React key (iframe draft survives); routeKey changes remount widget for the new discussion.",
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
