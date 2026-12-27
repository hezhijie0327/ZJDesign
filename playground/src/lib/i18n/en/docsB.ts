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
    'Pass keys in pressing order (modifiers first, e.g. ["Ctrl", "Shift", "P"] or ["⌘", "K"]); every string renders as one Kbd cap.',
  "demo.docsB.hkVarPlatform":
    "Hotkey does not translate Ctrl to ⌘ automatically — pass platform-appropriate glyphs yourself (or read navigator.platform in host code) for Mac vs Windows legends.",
  "demo.docsB.hkPropKeys":
    "Ordered list of keycap legend strings. Each piece renders as <Kbd>{key}</Kbd> with key={key} — duplicate strings in one array produce duplicate React keys.",
  "demo.docsB.hkInheritClass":
    'className on the outer <span>: when omitted it defaults to "inline-flex items-center gap-1.5". Passing className REPLACES that default string (it is not cn-merged), so include inline-flex/items-center yourself.',
  "demo.docsB.hkBehPassive":
    "Purely presentational: renders no <button>, registers no keydown listeners and never triggers commands. Wire actual shortcut execution in a host keydown listener or ShortcutLayer.",
  "demo.docsB.hkBehKbd":
    'Each key renders through Kbd with default as="span" and bare=false: MONO_CHIP + rounded-field bg-surface px-1.5 shadow-keycap — a quiet matte keycap with bottom lip, never hover/press motion.',
  "demo.docsB.hkBehLayer":
    "On the Playground navigation/hotkey route the canonical ShortcutLayer token is mounted by the global App shell (which opens the keyboard-shortcuts help sheet), not by Hotkey itself.",
  "demo.docsB.hkRelKbd": 'Single keycap atom underneath Hotkey, with bare and as="kbd" options.',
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
} as const;
