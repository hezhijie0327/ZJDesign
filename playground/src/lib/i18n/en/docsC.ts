// Domain wordbook module: docsC — owned exclusively by detail-page agent C
// (Feedback + Paper + Media (feedback-overlays, paper-editorial, media-devices)). Append-only entries: add new keys in this file and the matching
// zh/docsC.ts pair only; never edit, reorder or duplicate keys owned by another
// module. Composed in en.ts -> StringKey automatically. Keep EN/ZH keys in exact parity.
export const enDocsC = {
  "demo.docsC.aiDocMatFragNote":
    "From /styles: ReportPaper uses PAPER_CARD (paper-optics ivory card) and EYEBROW (spaced uppercase mono label); DocumentView uses META_TOGGLE for think folds and SHIMMER_TEXT (zjs-shimmer-text) for active streaming labels. Compose these directly for matching document chrome.",
  "demo.docsC.aiDocMatPaperCard":
    'PAPER_CARD = "rounded-card bg-paper paper-optics shadow-card" from styles — straight cotton paper with static diffuse light layers that remain painted under reduced motion.',
  "demo.docsC.aiDocMatProse":
    ".zjs-prose typography class on ReportPaper article scopes heading sizes via var(--prose-*) tokens and body leading — rely on it rather than nesting another prose root.",
  "demo.docsC.aiDocMatSummary":
    "Report and document bodies rest on opaque matte cotton paper (PAPER_CARD: bg-paper with paper-optics and shadow-card) suited to long-form reading. Slides and gallery tiles compose their own stage grounds without glass under prose.",
  "demo.docsC.aiDocMatThink":
    "Thinking folds use quiet META_TOGGLE text buttons, with SHIMMER_TEXT sweep applied to the label only during active thinking and motion enabled. Settled stamps pick up the accent Postmark tone.",
  "demo.docsC.aiDocVarDeckGallery":
    "DeckView compiles raw section markdown to slides asynchronously; AnswerGallery renders cited image tiles with built-in viewer.",
  "demo.docsC.aiDocVarDocument":
    "Multi-section report with outline anchors, per-section streaming/settling and thinking folds on ReportPaper.",
  "demo.docsC.aiDocVarMarkdown":
    "Unframed streaming markdown with citation markers; pass markdown pre-linked via citeToLinks and an explicit settled flag.",
  "demo.docsC.aiDocVarReport":
    "Straight 0° matte cotton paper article with cover header, optional postmark stamp on settled and action footer.",
  "demo.docsC.aiDocWhen":
    "This scene presents long-form AI outputs: ReportPaper (paper document shell + filing postmark), MarkdownAnswer (streaming markdown + citations), DocumentView (sectioned report over ReportPaper), DeckView (live-compiling Marp slides with print pipeline) and AnswerGallery (cited image gallery with built-in viewer). API below documents ReportPaper; Behavior specifies citation linking, streaming, compile and gallery callback contracts for all five.",
  "demo.docsC.alertBehAnatomy":
    "Fixed layout: shrink-0 size-4 aria-hidden leading icon (mt-0.5), middle flex-col min-w-0 text block with actions docked via sm:flex-row sm:items-center sm:justify-between, and trailing shrink-0 action group.",
  "demo.docsC.alertBehLiveRole":
    'Root sets role={tone === "danger" ? "alert" : "status"}: danger announcements are assertive (role=alert), info/ok/warning are polite status updates. Do not mount transient rapidly-changing counters inside a live-region Alert.',
  "demo.docsC.alertBehPresentational":
    "Purely presentational: no internal state, no timers and no built-in dismiss button. To make an Alert dismissible, pass an IconButton or Button in actions that unmounts it in host state.",
  "demo.docsC.alertBehToneUnions":
    "Tone unions differ across the three feedback surfaces: AlertTone is info, ok, warning, danger; StatusTone (StatusChip and StatusRow) is ok, pending, demo, idle, danger; toast() accepts accent, ok, warning, danger. Pass the matching literal union for each API.",
  "demo.docsC.alertExTitleOnlyTitle": "Title-only alerts with trailing actions",
  "demo.docsC.alertExTitleOnlyWhy":
    "Omits children to show the compact title-only rhythm (no mb-1 gap under title) and verifies actions sit inline from sm upward.",
  "demo.docsC.alertInherit":
    "AlertProps has no HTMLAttributes base or ref: role is fixed by tone and cannot be overridden. Only className reaches the root element.",
  "demo.docsC.alertPropActions":
    "Trailing action slot (such as a small Button) in a shrink-0 flex-wrap row. Stacks below the text block below sm and docks at the row end from sm up.",
  "demo.docsC.alertPropChildren":
    "Optional body copy in a leading-relaxed div inheriting root text-sm. Rendered as a div rather than a paragraph, so both phrasing and flow content are valid.",
  "demo.docsC.alertPropClassName":
    "Merged on the root div after base layout and tone surface classes, so spacing or border overrides win cleanly.",
  "demo.docsC.alertPropTitle":
    "Optional headline rendered in a font-medium paragraph; bottom margin is added only when children is also truthy.",
  "demo.docsC.alertPropTone":
    "Selects icon, surface color and live-region behavior together: info (amber accent), ok, warning or danger.",
  "demo.docsC.alertVarDanger":
    'ShieldAlert on soft danger surface (bg-danger-soft, danger border and text), promoted to role="alert" for assertive announcement of urgent failures.',
  "demo.docsC.alertVarInfo":
    'Info icon on amber-accent soft ground rather than blue. Uses role="status" polite announcement for neutral guidance or context.',
  "demo.docsC.alertVarOk":
    'CircleCheck icon on soft ok green surface with role="status", suited to completed saves or successful checks.',
  "demo.docsC.alertVarWarning":
    'TriangleAlert on soft warning surface with role="status", suited to non-blocking cautions that still merit attention.',
  "demo.docsC.alertWhen":
    "Persistent inline feedback tied to a page region or action state that stays visible until the condition changes. Use Toast for transient events and StatusChip or StatusRow for compact status badges.",
  "demo.docsC.ansBehDirectCardCanonical":
    'DirectAnswerCard takes inline { answer, compact = true, trailing?, className? } and draws its own shell (data-direct-answer) with a Zap icon, accent direct-answer label, engine chip (leading "plugin:" stripped) and trailing slot. compact defaults to true, forcing tier sm even for unit_conversion or weather; pass compact={false} for kind-derived sizing. Its body renders AnswerSurface. Canonical gallery location is results:DirectAnswerCard on ai/tool-views.',
  "demo.docsC.ansBehFramingTruth":
    "Outer card ownership: Answers and DirectAnswerCard always draw their own shell and accept no framed prop; AnswerSurface never frames and only renders inner content or ANSWER_CELL wells; CalculatorAnswer alone exposes framed (default true). Avoid wrapping framed owners in an extra padded card, which doubles borders and clips fixed-height tiers.",
  "demo.docsC.ansBehStockLocaleAndPercent":
    "StockAnswer formats change as {sign}{change.toFixed(2)} ({sign}{change_percent.toFixed(2)}%) where change_percent is already in percentage points. Trend icons are ArrowUpRight/ArrowDownRight, and market color follows locale: Chinese locales color up red (text-danger) and down green (text-ok), others invert. Non-compact includes range pills (ranges with >1 candles), keyboard-accessible crosshair chart (1D uses SegmentLine and previous_close, others RangeLine) and stats dl. Compact omits pills, stats and timestamp.",
  "demo.docsC.ansBehSurfaceDispatch":
    "Answers maps template to leaf: translations.html, weather.html, stock.html and legacy.html fall back to LegacyAnswer or GeneralAnswer text when data is missing. AnswerSurface renders GeneralAnswer when answer.data is falsy; otherwise normalizeAnswer dispatches kind to connectivity (tor_check/self), hash, stats, time, value, unit_conversion, weather, stock or translations leaves, with unknown kinds falling back to GeneralAnswer. Malformed fields are coerced to finite defaults rather than throwing.",
  "demo.docsC.ansBehTierSizes":
    "AnswerShell tiers from ANSWER_SIZE_SPECS: sm is h-44 (compact always maps to sm, plus non-compact time, value, hash, stats, tor_check and self); md is h-56 (translations and unit_conversion); lg is h-108 (weather, stock and calculator); auto is natural height p-3 (general text and GeneralAnswer fallbacks). Fixed-height tiers use overflow-hidden, so size leaf content to fit its tier.",
  "demo.docsC.ansBehTranslations":
    "TranslationsAnswer returns null when answer.translations[0] is missing; it renders the first entry and folds slice(1). query strips leading !bang operators and language prefixes (falling back to first.text). The language-pair chip parses answer.url path or query params (source/target, sl/tl, from/to). Non-compact with definitions shows headword, first 4 definitions, up to 2 examples and 6 synonym chips, folding the rest in a Collapse; without definitions it shows CopyValueRow plus up to 3 examples. Compact renders a two-band summary.",
  "demo.docsC.ansBehUnitConverter":
    'Prop name is data rather than answer. Initial units and input read once from data.from_unit, to_unit and from_value; target value is recomputed live via SI conversion rather than data.to_value. Units sort alphabetically; special units support only °C, °F and Bft (others show "–"). Display uses up to 6 decimals (4 in compact) and copy up to 10. Swap carries the converted value into the input. Native decimal text inputs sit inside two recessed ANSWER_CELL panels.',
  "demo.docsC.ansBehWeatherLeaf":
    "WeatherAnswer requires sources (pass [] for none) and renders unframed at tier lg, or sm when compact. Hero shows rounded °C and °F, localized condition and optional feels-like, wind, humidity and pressure meta. Non-compact adds a 24-slot trend chart (3+ slots), daily forecast cards (2+ dates) and source chips capped at 3 (linked sources open externally, unlinked ones render Tags). Compact shows only the two-band hero and two-column meta.",
  "demo.docsC.ansBehWeatherMerge":
    "Answers returns null for an empty answers array, otherwise rendering a section with aria-label t(\"answers\"). All weather answers merge into one with the largest forecasts array, placed at the first weather entry's position with every weather source credited in sources; other answers keep payload order. Each shell sets data-ai-source to answer:<slot> using the longest weather entry's original index.",
  "demo.docsC.ansInherit":
    "CalculatorAnswerProps from /results declares only calc and framed, with no className prop. AnswerData and DirectAnswerData types are also exported from /results for sibling payloads.",
  "demo.docsC.ansMatCalcFr":
    "CalculatorAnswer imports META and PRESS fragments from styles for its key/mono details and uses primary Button for the = key; key shells and ANSWER_CELL references stay local.",
  "demo.docsC.ansMatCard":
    "Local ANSWER_CARD combines rounded-card, a 35% accent-strong border and bg-surface with tier height, padding and overflow-hidden via answerShellClass(tier). Defined inside the answers module rather than fragments.ts.",
  "demo.docsC.ansMatCell":
    'ANSWER_CELL ("rounded-field border border-line/80 bg-bg px-3 py-2") is exported as a string constant from @hezhijie0327/zjdesign/results rather than ./styles. Use it for paired recessed input/output wells such as unit converter panels; single-readout answers sit directly on card paper.',
  "demo.docsC.ansMatFragNote":
    "From /styles: META sets 12px monospace muted labels and PRESS supplies the active scale press micro-interaction. ANSWER_CELL exports from /results for recessed wells, while ANSWER_CARD is local to the answer shell.",
  "demo.docsC.ansMatSummary":
    "Plugin answers use an ivory bg-surface card with a 35% accent-strong hairline border (local ANSWER_CARD), reserving recessed bg-bg wells (ANSWER_CELL) for paired input/output panels. This warm bordered shell distinguishes direct answers from neutral search result rows.",
  "demo.docsC.ansPropCalc":
    'Seeds the expression input from calc.expr once at mount (later calc.expr changes need a key remount). Displayed result is computed live from the expression via tryEvaluateExpression rather than reading calc.value. Type via CalculatorAnswerProps["calc"].',
  "demo.docsC.ansPropFramed":
    "When true (default), CalculatorAnswer wraps its body in the lg tier shell (fixed h-108 height, p-4, overflow-hidden) with fade-in entry. Pass framed={false} when a host card already supplies the border and background.",
  "demo.docsC.ansVarAnswers":
    "Collection shell that frames each result itself and merges multiple weather payloads into one widest-forecast card. Accepts neither framed nor className.",
  "demo.docsC.ansVarCalcFramed":
    "Only component with framed prop: true draws lg shell (h-108), false returns bare interactive body for host frames.",
  "demo.docsC.ansVarDirectCard":
    "Self-framed ivory and amber card with a title and engine header; compact defaults to true so pass compact={false} for weather or unit tiers.",
  "demo.docsC.ansVarSurface":
    "Unframed leaf dispatcher rendering only inner widget content or recessed wells, with no outer card and no framed prop.",
  "demo.docsC.ansWhen":
    "Direct-answer and plugin result blocks for the top of search results: weather, stocks, translation, unit conversion, calculator, hash, time and value. Choose CalculatorAnswer for framed arithmetic expressions, or compose AnswerSurface and specialized leaves through Answers to handle heterogeneous engine answers automatically.",
  "demo.docsC.avExShapesTitle": "AnswerValue's three bespoke decision shapes",
  "demo.docsC.avExShapesWhy":
    "Shows noul, choice and score rendering their meters/probability rows instead of JSON — numbers, booleans and other shapes intentionally fall back to DebugPane (explained above).",
  "demo.docsC.bpBehActionMarkGeometry":
    'Coordinates scale by view.w and view.h (falling back to configured viewport size), with box and label percentages clamped to 0..100%. Cursor pixels multiply fractions by the ResizeObserver-measured overlay size and apply via translate3d, animating only when motion is allowed. Boxes and drag lines use accent-strong strokes, point cursors use a ringed pointer with a click ripple for pk === "click", and label pills flip left past 55% width and sit above the box or below the point.',
  "demo.docsC.bpBehActionMarkPk":
    'ActionMark is a pointer-events-none absolute overlay (parent needs position relative, as FrameImage provides) with no className prop. It returns null only when point, 4-number box and computed label are all absent. Recognized pk verbs are "click", "type", "hover", "select", "shot" and "drag", and each shows a label pill even without coordinates. Labels format type as verb "name", others as verb name or verb px,py, and drag as "verb px,py → x2,y2" when x2/y2 exist.',
  "demo.docsC.bpBehFrameImageSrc":
    'frameSrc turns empty strings into "", passes data: URLs through unchanged, and prefixes every other string with "data:image/jpeg;base64,". view.img must therefore be a data URL or raw base64 screenshot; an https:// URL becomes an invalid data URL and triggers the fallback. Aspect ratio uses view.w/view.h with sessionViewport() defaults (configureBrowserViewport), so pass non-zero dimensions. Renders a relative wrapper with decoding="async" img, imgClassName and overlay sibling.',
  "demo.docsC.bpBehFrameOverlayFallback":
    'FrameImage tracks failure from initial !view.img, img onError, resetting when view.img changes. When failed or empty it renders FramePlaceholder without overlay at all, so essential controls placed in overlay disappear on placeholder frames. FramePlaceholder renders role="img" with t("ai_browser_frame_live") label, a VideoOff disc, view.title or hostname and caption; compact (default false) shrinks the disc from size-11 to size-8.',
  "demo.docsC.bpBehLightboxEscapeAndInput":
    "BrowserLightbox portals a modal dialog with scroll and focus lock, dismissing layers in order: open panel, native fullscreen, picture fullscreen, then onClose (host flips open). waitLeft always reads sessions.lead. Desktop uses MonitorFrame plus BrowserToolbar, mobile uses ActionDock and sheets, and immersive mode floats an auto-hiding glass toolbar. Pointer input scales to view.w/h (8px drag threshold), wheel throttles at 250ms (±600 delta), and key forwarding skips IME, modifiers, dialogs and interactive targets.",
  "demo.docsC.bpBehLightboxTabIsSession":
    'In BrowserLightbox, tab is the active session id (such as "lead" or "S1") rather than a page-tab index, and onTab fires on session change from SessionMenu. PageTabs callbacks instead send switch_tab and close_tab browser input actions. Sessions come from sessions entries with img or url (falling back to lead: view), resolving activeId to tab, then "lead", then first entry. SessionMenu shows for >1 sessions and PageTabs for >1 tabs; className merges on the inner dialog.',
  "demo.docsC.bpBehLocationOutbound":
    'LocationLine renders only http(s) URLs as external links (target="_blank" rel="noopener noreferrer") with an ExternalLink icon; relative or non-http URLs render as plain divs. Label is page.title or pageLabel(page.url) (hostname plus decoded path and search, root "/" omitted), with the formatted address also shown in a mono meta slot above sm.',
  "demo.docsC.bpBehMultiStepsData":
    'MultiSteps separates requested plan (call.args.steps), text log lines (call.feed) and structured results (call.steps with sections and string-indexed errors). Status icon resolves danger on error or "error:" feed tail, warning on non-fatal d.errors, otherwise ok. Rows render a 1-based badge, action icon and localized verb (honoring history/tab op). Document reads open StepReadRow panes with autoOpen only when the whole batch has exactly one document.',
  "demo.docsC.bpBehMultiStepsNull":
    'MultiSteps returns null in two cases: call.args?.steps is not a non-empty array, or call.status === "ok" with neither numbered feed lines (/^\\d+\\. /) nor non-error structured call.steps entries carrying url, text or sections. Settled "ok" fixtures therefore need a numbered feed string or structured step details; pending calls can render from args.steps alone.',
  "demo.docsC.bpBehOutlineRefsGuard":
    'BrowserOutline splits snapshot on "\\n" and treats lines matching /^(?:f\\d+)?e\\d+\\t/ as interactive ref rows. If zero lines match, it renders only a single empty-state paragraph t("ai_browser_outline_empty"), even when the snapshot contains Page context lines. Include real ref rows in the snapshot to display the outline list.',
  "demo.docsC.bpBehOutlineRendering":
    'BrowserOutline renders untrusted page strings strictly as text: "-- frame <id> (<url>)" lines become Layers-icon frame bands; tab-separated rows split into accent mono ref Badge, role icon (ROLE_ICONS with ListTree fallback), mono role and name, with f<digits>e refs indented; other non-empty lines render Globe context rows with leading "Page: " stripped. The max-h-64 scroll pane keeps right clearance for an always-visible corner CopyButton copying the raw snapshot.',
  "demo.docsC.bpBehPageTabsIndex":
    'PageTabs callbacks receive the wire tab.index rather than array position. Outer tablist wraps Button role="tab" items with roving tabIndex and label tab.title, hostname or #<n>. Arrow keys and Home/End move focus only without calling onPick. Close IconButtons are siblings of the tab button, always visible on the active tab and revealed on hover, focus or coarse pointers otherwise. Standalone PageTabs renders any count passed; BrowserLightbox mounts it only when tabs.length > 1.',
  "demo.docsC.bpBehSessionMenu":
    'SessionMenu is a fully controlled session picker (open, onOpenChange, entries, activeId, onPick). Its Popover uses role="dialog" and strong glass variant; pass container={dialogNode} inside takeovers so Escape closes only the menu. Picking any row calls onPick(id) then onOpenChange(false), even for the active session. Primary labels show session identity (lead label or agent short code), with page title only in the subtitle alongside tab count and a check mark.',
  "demo.docsC.bpBehTabStripPassive":
    'TabStripView is a passive flex-wrap strip of Badge size="xs" chips: active tabs use tone="accent" variant="soft" with a Check icon, inactive tabs use neutral outline. Each chip shows mono [index] and truncated title or url (full url in title attribute), with no click handlers (use PageTabs for interactive switching). t is called only for an sr-only t("ai_browser_act_tab") suffix.',
  "demo.docsC.bpBehToolbarUrlSafety":
    "BrowserToolbar back, forward and reload buttons send actions without awaiting. With editable=false, a static pill shows host and pathname (query omitted, full URL in title). With editable=true, a SearchBox URL field validates via httpNavigationUrl: trims, rejects internal whitespace and non-http(s) schemes, and prepends https:// to bare hosts. Valid input sends navigate with normalized href; stale async replies are ignored, and blur or external url changes clear the draft.",
  "demo.docsC.bpBehTranslateAndTransport":
    "Components taking t (BrowserOutline, MultiSteps, TabStripView) expect an AiTranslate function (pass asAiTranslate(useZjT())). PageTabs, BrowserToolbar, ActionMark and FramePlaceholder use package useZjT internally and take no t prop. Browser actions send through postBrowserInput over the transport configured by configureAiTransport; when unconfigured or on error it resolves null so MirrorSend resolves false.",
  "demo.docsC.bpBehTypeExports":
    '/ai exports MirrorView, MirrorSend, AiTranslate, AiSourceMeta and BrowserInputPayload, plus Props interfaces for SessionMenu, PageTabs, BrowserToolbar, ActionMark and BrowserLightbox. BrowserInputAction is not re-exported on /ai (use BrowserInputPayload or MirrorSend parameter inference), and BrowserOutline, MultiSteps, LocationLine, TabStripView, FrameImage and FramePlaceholder use inline prop types. MirrorView requires url, title, img (may be ""), w and h.',
  "demo.docsC.bpMatFragNote":
    "From /styles: READ_PANE is the muted machine-output pane (surface-2/50, pre-wrap, right clearance), SURFACE_CELL is the bordered bg-surface inner cell, and TOOLBAR combines lighter GLASS with glass-sheen as a rounded pill (BrowserLightbox also uses ICON_BTN and TOOLBAR_DIVIDER).",
  "demo.docsC.bpMatReadPane":
    "READ_PANE is a recessed machine-output ground on surface-2/50 with pre-wrap text and pe-10 right clearance reserved for the corner overlay CopyButton.",
  "demo.docsC.bpMatSummary":
    "Material by layer: passive browser readouts use paper/surface panes (READ_PANE, SURFACE_CELL); live remote browser frames sit on pure-black MONITOR_WELL wells inside matte MonitorFrame housings; immersive takeover chrome floats on glass. Glass is never placed on reading text.",
  "demo.docsC.bpMatSurfaceCell":
    "SURFACE_CELL = rounded-field border border-line bg-surface — opaque paper cells for LocationLine URLs and compact metadata.",
  "demo.docsC.bpMatToolbar":
    "Immersive BrowserLightbox pill composes TOOLBAR (lighter glass plus glass-sheen) with TOOLBAR_DIVIDER separators and ICON_BTN icon buttons above the picture. Frame wells underneath stay on pure-black MONITOR_WELL.",
  "demo.docsC.bpVarChrome":
    "Interactive mirror controls with built-in package i18n: PageTabs for page switching, BrowserToolbar for navigation and URLs, SessionMenu for session choice.",
  "demo.docsC.bpVarMulti":
    "Multi-step browse call summary combining planned steps, numbered feed lines and structured results with status icons and expandable document reads.",
  "demo.docsC.bpVarReadout":
    "Passive readouts for tool-call bodies: LocationLine for the current URL, BrowserOutline for accessibility snapshots and TabStripView for non-interactive page chips.",
  "demo.docsC.bpVarStage":
    "Screenshot stage surfaces: FrameImage renders base64 or data URL frames, ActionMark overlays action marks and FramePlaceholder covers loading or failed captures.",
  "demo.docsC.bpWhen":
    "Browser readouts and remote-browser mirror chrome: passive outlines and status strips (LocationLine, BrowserOutline, TabStripView, MultiSteps) pair with interactive mirror controls (PageTabs, BrowserToolbar, FrameImage, ActionMark, FramePlaceholder, SessionMenu) and the BrowserLightbox takeover dialog. Props are inline per component rather than one merged interface, so behavior contracts are grouped by layer.",
  "demo.docsC.bttBehAbsoluteNoBottom":
    'Absolute mode class string is "absolute end-6 z-20" (no bottom-6) — mounting position="absolute" without bottom in style/className leaves vertical position at its static auto position rather than bottom of container.',
  "demo.docsC.bttBehExitPresence":
    "Uses useExitPresence(effectiveVisible) (150ms DUR.fast): while closing, root gets animate-glass-out pointer-events-none and inner button gets inert + aria-hidden + tabIndex={-1}; returns null when !render.",
  "demo.docsC.bttBehJumpMotion":
    'Default click runs animateScroll(window, { top: direction === "top" ? 0 : document.documentElement.scrollHeight }) — rAF tween of instant scroll steps lasting min(600, max(240, distance*0.45)) ms, collapsing to instant under reduced motion and cancelling on user wheel/touch/key. onJump bypasses all of this.',
  "demo.docsC.bttBehShellAlreadyMounts":
    "AppShell mounts the unified PageNavDock capsule (TOC + top/bottom) by default on non-fullBleed pages rather than a lone BackToTop disc — use PageNavDock for page chrome and reserve standalone BackToTop for embedded scrollers such as ChatList.",
  "demo.docsC.bttBehThreshold":
    "BackToTop listens passively to window scroll unless visible is controlled. Top direction shows when scrollY > threshold; bottom direction computes max = scrollHeight - innerHeight and shows when max > threshold and scrollY < max - threshold. Controlled visible skips the scroll listener entirely.",
  "demo.docsC.bttInherit":
    "BackToTop renders one ghost IconButton, accepting className and style without spreading other ButtonHTMLAttributes. Extra onClick or aria-* props are not forwarded.",
  "demo.docsC.bttMatFragNote":
    "GLASS (from /styles) gives BackToTop's floating disc its 70% bg-glass optical glass, glass-optics refraction and backdrop blur. cn() merges optical-paint classes cleanly so overriding background classes does not stack duplicate optical layers.",
  "demo.docsC.bttMatGlass":
    "Button sits as a 40px round ghost IconButton over GLASS (70% bg-glass optical glass with blur and glass shadow), keeping floating page navigation light and translucent rather than a solid ink stamp.",
  "demo.docsC.bttMatStack":
    'FAB_STACK (src/lib/fabStack.ts) defines baseBottom "bottom-6", aboveBottom "bottom-20" (above a standalone BackToTop) and abovePageNav "bottom-40" (above the multi-button PageNavDock) so hosts never stack floating buttons on collision.',
  "demo.docsC.bttMatSummary":
    "BackToTop floats above page content as small glass chrome — a classic floating affordance where translucent strong-enough glass blur is permitted (unlike reading surfaces).",
  "demo.docsC.bttPropClassName":
    "Merged on the IconButton after positioning and size classes, useful for overriding end or bottom offsets.",
  "demo.docsC.bttPropDirection":
    "Selects arrow icon, scroll visibility direction, default jump target (top or bottom of document) and the fallback accessible label.",
  "demo.docsC.bttPropLabel":
    'Accessible label forwarded to IconButton (aria-label and title). When omitted, falls back to t("misc.backToTop") for top or t("misc.jumpToBottom") for bottom.',
  "demo.docsC.bttPropOnJump":
    "Click action override. When provided, click calls onJump() only and skips animateScroll(window); wire your own scroll container's scrollTo here.",
  "demo.docsC.bttPropPosition":
    '"fixed" pins to the viewport bottom-end with z-40; "absolute" positions inside a positioned container with z-20 and omits bottom-*, so supply bottom via style or className.',
  "demo.docsC.bttPropStyle":
    'Inline CSSProperties merged onto the underlying IconButton. Pass bottom and right offsets here when position="absolute" because bottom-* is omitted.',
  "demo.docsC.bttPropThreshold":
    "Scroll distance in pixels before appearing. Top mode requires scrollY strictly greater than threshold; bottom mode also requires being more than threshold px from the bottom.",
  "demo.docsC.bttPropVisible":
    "Controlled visibility override: when !== undefined, BackToTop skips its window scroll listener. Either way, mounting and unmounting run through a 150ms useExitPresence transition.",
  "demo.docsC.bttVarBottom":
    "ChevronDown icon shown only when scrollable height exceeds threshold and the viewport is still more than threshold px from the bottom. Label defaults to misc.jumpToBottom.",
  "demo.docsC.bttVarControlled":
    "Passing visible (including false) skips the window scroll listener and uses visible directly. Pair with an onScroll handler on your inner scroll container.",
  "demo.docsC.bttVarPosition":
    "fixed pins to viewport end-6 bottom-6 at z-40; absolute places the button inside a relative container at end-6 z-20 without bottom-*, expecting bottom from style or className.",
  "demo.docsC.bttVarTop":
    "ChevronUp icon, appearing when window.scrollY exceeds threshold and scrolling to top 0 by default. Label defaults to misc.backToTop.",
  "demo.docsC.bttWhen":
    'Standalone BackToTop fits inner scroll containers (such as chat lists with position="absolute" and controlled visible/onJump). For whole-page navigation combining TOC, top and bottom jumps, use PageNavDock, already included in AppShell.',
  "demo.docsC.bubBehCornerRule":
    'Corner and alignment follow placement per tone. Neutral bubbles add only ml-auto at placement="end" (or nothing at "start"), keeping symmetric rounded-2xl corners. Accent and paper tones add BUBBLE_END (ml-auto rounded-br-md) at "end" and BUBBLE_START (rounded-bl-md) otherwise. Use placement="end" explicitly for right-aligned user bubbles.',
  "demo.docsC.bubBehPureContent":
    "Bubble renders a single content div with BUBBLE, tone, corner and className classes and no role, aria-label or built-in action, avatar or meta slots. Place ChatActions, timestamps or ChatAttachments in a sibling wrapper aligned to placement.",
  "demo.docsC.bubBehToneStyles":
    'BubbleTone ("accent", "paper", "neutral" default) and BubblePlacement ("start" default, "end") are exported from /chat. Accent uses bg-accent-soft with relaxed leading, paper uses border-line on bg-bg with 24px leading, and neutral uses bg-surface-2. Base bubble geometry is max-w-[88%] rounded-2xl px-3 py-2 text-sm with break-words and dir="auto" on the root div.',
  "demo.docsC.bubbleExCornersTitle": "Neutral margin vs accent/paper corner notches",
  "demo.docsC.bubbleExCornersWhy":
    "Compares tones at both placements: neutral keeps symmetric rounded-2xl corners with only ml-auto changing, while paper and accent apply start or end corner notches.",
  "demo.docsC.cAccBehMaxOneAndMinFill":
    "Fixed domain max={1} (not data-dependent). Like Funnel, BarRow passes minFill={3} to Meter -> even a score of 0 paints a 3% sliver due to Meter's minFill floor formula.",
  "demo.docsC.cAccBehReadoutFormat":
    'Readout text is (item.score * 100).toFixed(1) — e.g. score 0.912 renders "91.2" (no percent sign). It formats raw score without pre-clamping to [0,1], so score 1.2 prints "120.0" even though bar is capped.',
  "demo.docsC.cAccBehRolesAndSlots":
    'AccuracyBarChart wraps rows in a div with role="img" and aria-label={label}, which flattens inner role="meter" semantics for assistive technology; include key values in label or surrounding text. BarRow uses w-28 label, h-5 track and w-12 mono value columns. AccuracyBar ({ name, score, target? }) is not root-exported, so inline the shape or extract via ComponentProps.',
  "demo.docsC.cAccBehTargetLine":
    "Marker visibility checks target !== undefined ONLY (not truthiness): target={0} DOES render a 0% target marker, while omitting target (undefined) renders none. BarRow computes targetPct = clamp(0, 100, (target / safeMax) * 100) where safeMax is max > 0 ? max : 1 (max=1 in AccuracyBarChart), and draws an aria-hidden w-0.5 rounded-full bg-ink-2 hairline at insetInlineStart: calc(targetPct% - 1px). Out-of-range targets clamp to 0% or 100%.",
  "demo.docsC.cAccVarReadout": 'Numeric label is (score*100).toFixed(1) WITHOUT "%" suffix.',
  "demo.docsC.cAccVarScore": "score expected 0–1; fill width uses Meter clamped to max=1 but floored at 3%.",
  "demo.docsC.cAccVarTarget": "Optional target hairline at clamped target * 100% position.",
  "demo.docsC.cAccWhen":
    "Benchmark or SLO metrics expressed as 0–1 scores against optional target thresholds (accuracy, coverage, latency SLO). Compact rows pair an accent bar with a target hairline; use BarChart for multi-category counts instead.",
  "demo.docsC.cBarBehGeometry":
    "Bar heights max at 88 viewBox units with positive-bar minimum height 0.6 (tiny sliver for very small positives). Group width = 100 / max(labels.length, 1) with groupGap = 4 between groups; inner series share remaining group width. Baseline grid via ChartGrid baselineY={98} (ticks 0,25,50,75).",
  "demo.docsC.cBarBehNegativeClamp":
    "Negative values draw height 0 (no downward bars below baseline), yet native <title> tooltip still prints the raw negative v — supply non-negative data or handle negatives in a diverging chart instead.",
  "demo.docsC.cBarBehScale":
    "Scale is zero-based: max = Math.max(1, ...allValues) — even if all data values are below 1 or negative, denominator is at least 1. Height formula yOf clamps negatives via Math.max(0, v).",
  "demo.docsC.cBarBehTitlesAndLegend":
    'Each <rect> includes native <title> "<labelText> · <seriesName>: <raw value>". <Legend> renders when series.length > 1. svg is h-56 w-full viewBox="0 0 100 100" preserveAspectRatio="none" role="img".',
  "demo.docsC.cBarBehXLabels":
    "All labels render below in equal flex columns with truncate text-center — long labels ellipsize rather than wrapping or overlapping.",
  "demo.docsC.cBarInherit":
    "Closed BarChartProps interface with no HTMLAttributes spread or ref. Values and labels align by series index within each category group.",
  "demo.docsC.cBarPropClassName": "Merged on the outer wrapper div; the inner svg keeps its fixed h-56 (224px) height.",
  "demo.docsC.cBarPropLabel": 'Required accessible label for <svg role="img" aria-label={label}>.',
  "demo.docsC.cBarPropLabels":
    "Required category labels (one bar group per label). Unlike LineChart, labels are always required.",
  "demo.docsC.cBarPropSeries":
    "Required series array { name: string; values: number[] } (BarSeries). Values map to bar heights inside each label's group.",
  "demo.docsC.cBarVarDomain":
    "Bar heights scale against max = max(1, ...values) up to 88 of the 100-unit viewBox height, with positive values keeping at least a 0.6-unit sliver and negatives drawing zero height.",
  "demo.docsC.cBarVarLabels": "One bar group per label; group count denominator is max(labels.length, 1).",
  "demo.docsC.cBarVarSeries":
    "Series share inner group width; colors from CHART_SERIES; Legend auto-shown when series.length > 1.",
  "demo.docsC.cBarWhen":
    "Comparing discrete categories across one or more grouped series (suite scores, request counts) where groups sit side by side per label on a zero-based scale. Choose LineChart for continuous ordered trends.",
  "demo.docsC.cBenchColBehLabelA11y":
    "BarChart label prop is required for svg aria-label — provide a metric-specific name (e.g. benchmark suite scores) so screen readers hear more than a generic graphic.",
  "demo.docsC.cBenchColBehRecipeOnly":
    "BarChart scales bars against max = Math.max(1, ...all values) into 88% of plot height (values > 0 keep a 0.6% minimum sliver) and renders a Legend above when series.length > 1.",
  "demo.docsC.cBenchColBehUsesBarChart":
    'Rendered component is BarChart from root ".": grouped non-negative bars on 0..max (floor 1) with negative height clamped to 0, h-56 svg role="img" with native <title> per bar, auto Legend for series.length > 1, and HTML labels below.',
  "demo.docsC.cBenchColVarLabels": "Suite names passed as BarChart labels (HTML x labels below groups).",
  "demo.docsC.cBenchColVarSeries":
    "Model scores passed as BarChart series [{ name, values }] — auto Legend appears for 2 models.",
  "demo.docsC.cBenchColWhen":
    "For benchmark column comparisons, use BarChart directly rather than a BenchmarkColumnChart wrapper (not a package export). Grouped bars sit side by side on a zero-based scale so suite or model scores compare cleanly.",
  "demo.docsC.cBenchRankBehBarListScale":
    "BarList normalizes each bar to the largest non-negative weight (minimum scale max 1) and preserves caller array order without sorting. Readout defaults to valueLabel or weight.toLocaleString().",
  "demo.docsC.cBenchRankBehListA11y":
    'BarList has NO label prop — it renders <ul className="space-y-2"> with <li> per item (semantic list, not role="img"). Inner BarRow Meter gets role="meter" and aria-label only when item.label is a string; ReactNode labels leave ariaLabel unset beside visible label text. Slot widths: label w-32 text-sm, value w-12.',
  "demo.docsC.cBenchRankBehRecipeOnly":
    'BenchmarkRankingChart symbol does not exist in src/ — recipe uses <BarList items={...} /> from root "." with rank-prefixed label strings ("1 · GLM-5.3-Flash") and unit-suffixed valueLabel.',
  "demo.docsC.cBenchRankBehZeroAndNegative":
    "Unlike Funnel (minFill 8) and AccuracyBar (minFill 3), BarList omits minFill (defaults to 0) — zero-weight rows paint exact scaleX(0) and remain visible with their readout (pinned by family tests). Negative weights clamp bar fill to 0 while an un-overridden valueLabel still prints raw weight.",
  "demo.docsC.cBenchRankVarCanonical":
    "Horizontal ranked bars scaled to the maximum non-negative weight, with full prop docs at charts/bar-list. Use valueLabel here to preview custom formatted score readouts.",
  "demo.docsC.cBenchRankVarValueLabel":
    'Optional preformatted ReactNode readout (e.g. "88.4 pts") overriding weight.toLocaleString().',
  "demo.docsC.cBenchRankVarWeight": "weight normalized against the maximum non-negative weight in items (not max 100).",
  "demo.docsC.cBenchRankWhen":
    "For benchmark leaderboards, compose BarList directly rather than a BenchmarkRankingChart wrapper (not a package export). Use valueLabel to pass preformatted score strings so rankings stay easy to scan.",
  "demo.docsC.cBenchScatBehRecipeOnly":
    "ScatterChart colors points by series index from CHART_SERIES, renders a Legend above for multiple series and exposes point details through native hover titles plus optional xLabel and yLabel captions.",
  "demo.docsC.cBenchScatBehTooltipIdentity":
    'Dot identity is exposed via native <title> "<series> · <point.name>: (<x>, <y>)" — browser tooltips only appear on hover over a dot, with no always-on model labels and no keyboard-focusable dots. Pair with an adjacent table/list when exact model labels must be readable without hovering.',
  "demo.docsC.cBenchScatBehUsesScatter":
    "Because ScatterChart scales x and y independently to observed min/max (not 0–1), small cost differences (0.35 vs 0.42) expand across the full plot width. Plot is aspect meet with round dots r=1.6 and axis hairlines.",
  "demo.docsC.cBenchScatVarAxes":
    "x values hold cost ($ / 1M tokens), y values hold benchmark score; xLabel and yLabel captions label axes in HTML.",
  "demo.docsC.cBenchScatVarName": "Each point's name (model identifier) surfaces in native <title> hover tooltip.",
  "demo.docsC.cBenchScatWhen":
    "For cost-versus-quality benchmark plots, use ScatterChart directly (BenchmarkScatterChart is not a package export). Independent min/max scaling on each axis suits comparing metrics measured in different units.",
  "demo.docsC.cCandleBehBodyBounds":
    "Per candle slot is 100 / candles.length; body width = max(slot * 0.55, 0.8) and body height = max(|closeY - openY|, 0.6) so tiny ranges and dojis remain visible. Custom grid ticks sit at [6, 31, 56, 81] with no baseline rule.",
  "demo.docsC.cCandleBehDojiAndGold":
    "up = c.close >= c.open (a flat doji where open === close counts as UP gold body with minimum 0.6 height). Up body is solid accent-strong; down body is hollow var(--surface) paper with 0.5px ink-3 outline. Do not expect var(--ok)/var(--danger) tokens here.",
  "demo.docsC.cCandleBehDomain":
    "Domain spans exact min(lows) to max(highs) with span = max - min || 1 and maps onto SVG y 92 down to 4 (y(v) = 4 + (1 - (v-min)/span)*88) — zero extra vertical padding above highest high or below lowest low.",
  "demo.docsC.cCandleBehSvgClassAndTitles":
    'CandlestickChart renders an svg with role="img", aria-label, h-56 w-full (className merges on the svg so you can override height), viewBox="0 0 100 100" and preserveAspectRatio="none". Each candle carries a native title reading "<time> · O <open> H <high> L <low> C <close>".',
  "demo.docsC.cCandleVarDown":
    "Close below open draws a hollow surface-colored body with ink-3 outline and wick, keeping the candle readable without red/green fills.",
  "demo.docsC.cCandleVarEmpty":
    "Returns null when candles is an empty array rather than drawing an empty frame, so render your own empty placeholder conditionally.",
  "demo.docsC.cCandleVarUp":
    "Close at or above open (including doji) fills a solid accent-strong body with an accent wick, contrasting with hollow down candles.",
  "demo.docsC.cCandleWhen":
    "Compact OHLC price bars over ordered trading intervals, styled in the family amber up and hollow paper down language rather than red/green. Choose Sparkline for lightweight single-series trends without OHLC range.",
  "demo.docsC.cCompBehBarOrderAndColors":
    'Bars draw first (drawn under lines) at opacity="0.7" with CHART_SERIES[si], group width = groupSlot * 0.72, positive minimum bar height 0.6, and native <title> on bar rects. Negative values clamp to 0 height.',
  "demo.docsC.cCompBehLabelsSlots":
    "labels is required and sets category slot count (points). Keep labels.length aligned with series values — bars slices values to points || s.values.length, and lines map their values; labels render in HTML below like BarChart.",
  "demo.docsC.cCompBehLegendSlots":
    "Legend renders when bars.length + lines.length > 1, listing bars then lines with contiguous CHART_SERIES color indices matching the drawn strokes.",
  "demo.docsC.cCompBehLineNoTitles":
    "ComposedChart draws lines at category centers (xCenter(i) = i*groupSlot + groupSlot/2) with CHART_SERIES colors indexed after the bar color slots ((si + bars.length) % 12) and non-scaling 2px strokes. Line vertices have no title elements and the chart has no hover tooltip.",
  "demo.docsC.cCompBehSharedScale":
    "Shared scale formula: max = Math.max(1, ...allBarAndLineValues), yOf(v) = 98 - (Math.max(0, v) / max) * 88. In the Playground fixture above, token bars (~320–520) dwarf 0.72–0.86 quality ratios so lines sit near baseline — in real usage scale both to comparable units (or pre-scale ratio to percentage points of a comparable magnitude).",
  "demo.docsC.cCompVarBars": "bars drawn first as background ground (opacity 0.7) with native <title> per bar.",
  "demo.docsC.cCompVarLines":
    "Line series drawn over the bars at category centers with 2px non-scaling strokes. Vertices carry no native title and there is no hover tooltip.",
  "demo.docsC.cCompVarSharedScale":
    "Bars and lines share one y-axis normalized to the maximum of all values, so keep both series in comparable units or pre-scale ratios.",
  "demo.docsC.cCompWhen":
    "Overlaying line series on bar groups at the same category positions when both share a comparable unit and scale. Both draw on one shared y-axis (no secondary right axis), so avoid mixing unrelated magnitudes.",
  "demo.docsC.cDbBehBarsDomain":
    "Sparkline bars mode uses max = max(...data, 0.0001) and min = min(0, ...data) with span = max - min || 1. Bar heights span the full 0..100 viewBox height without padding, drawn upward from y = 100. Bars divide 100 / max(n, 1) slots at width max(slot * 0.62, 0.6) filled with var(--accent-strong). Negative values lower min only; bars still draw upward rather than downward.",
  "demo.docsC.cDbBehLineAreaDomain":
    "Sparkline line and area modes always include 0 and 1 in the domain (max = max(...data, 1), min = min(...data, 0)) and map values into y 5..95 rather than stretching to the edges. The x step is 100 / max(data.length - 1, 1), placing a single point at x = 0.",
  "demo.docsC.cDbBehRetiredExports":
    "Sparkline implements line, area and bars directly in one component switched by variant rather than delegating to separate AreaChart or DataBars exports. Colors come from family tokens per variant, with no strokeWidth or color prop.",
  "demo.docsC.cDbBehStrokeAndFill":
    "Variant skins: line = polyline fill none, stroke var(--chart-gold), strokeWidth 3 (round cap/join, vectorEffect non-scaling-stroke); area = same stroke geometry with strokeWidth 2.5 backed by a closed polygon fill var(--accent-soft); bars = solid rects fill var(--accent-strong) with no <title> tooltips on individual bars.",
  "demo.docsC.cDbBehSvgAndEmpty":
    'All three Sparkline variants render an svg with role="img", aria-label={label}, viewBox="0 0 100 100" and preserveAspectRatio="none" in an h-12 w-full box merged with className. Non-uniform scaling stretches horizontal spacing only while non-scaling strokes keep constant width. An empty data array still renders the labelled empty svg rather than null.',
  "demo.docsC.cDbInherit":
    "Closed SparklineProps with no HTMLAttributes spread or ref and no strokeWidth or color props; colors follow family tokens per variant.",
  "demo.docsC.cDbPropClassName":
    'Merged on the svg after its default h-12 w-full sizing, so overrides like className="h-8 w-24" control compact inline dimensions.',
  "demo.docsC.cDbPropData":
    "Values mapped onto a 0..100 viewBox (typed as mutable number[]). Passing an empty array still renders the labelled empty svg.",
  "demo.docsC.cDbPropLabel":
    'Required accessible name for the svg role="img". Describe the trend being summarized because Sparkline draws no text axis labels or values.',
  "demo.docsC.cDbPropVariant":
    "Chooses line (default), area or bars geometry. SparklineVariant is not re-exported from the root entry, so derive with ComponentProps or a literal union.",
  "demo.docsC.cDbVarArea":
    "Polyline with a soft accent polygon fill beneath it on the same 0-to-1 inclusive domain, adding weight to compact trends.",
  "demo.docsC.cDbVarBars":
    "Micro vertical bars scaled from a zero baseline to the list maximum (with a tiny positive floor), suited to discrete bucket comparisons.",
  "demo.docsC.cDbVarLine":
    "Default polyline variant on a domain that always includes 0 and 1, leaving headroom above high values rather than stretching to the top edge.",
  "demo.docsC.cDbWhen":
    "Inline card sparklines using Sparkline with variant line, area or bars (DataBars is not a package export). Choose bars for discrete bucket counts, and line or area for compact continuous trends.",
  "demo.docsC.cFunBehBarRowRoles":
    'FunnelChart wraps BarRow rows in an outer div with role="img" and aria-label={label}. Descendants of role="img" are flattened to presentational by assistive technology, hiding inner role="meter" semantics, so convey exact values through the outer label or surrounding text or table. BarRow sets Meter aria-label only for string labels.',
  "demo.docsC.cFunBehEightPercentSliver":
    "Meter computes ratio = min(1, max(minFill/100, clamped/max)) — therefore minFill={8} paints an 8% bar even when stage.value === 0 (or negative). Inherit this behavior knowingly; BarList omits minFill for exact 0.",
  "demo.docsC.cFunBehEmptyStages":
    'Empty stages array does NOT return null — it renders an empty labelled role="img" container div. Guard with stages.length if you prefer hiding an empty funnel.',
  "demo.docsC.cFunBehShareOfFirst":
    "safeFirst = stages[0]?.value > 0 ? stages[0].value : 1; share = stage.value / safeFirst. Meter gets value={stage.value} max={safeFirst} (track clamps fill to max). This is top-of-funnel share, not step conversion rate.",
  "demo.docsC.cFunBehUnclampedText":
    "Readout text uses raw share Math.round(share * 100)% without clamping to 100 — if a later stage has a larger value than stage 0 it prints >100% even though the bar fill is capped at 100%. Sort stages descending upstream if they represent a funnel.",
  "demo.docsC.cFunVarMinFill":
    "Meter receives minFill={8} — even a zero stage paints a small 8% sliver for visual continuity.",
  "demo.docsC.cFunVarReadout":
    "Right column prints raw stage.value and rounded share percent (text not capped at 100%).",
  "demo.docsC.cFunVarShareFirst":
    "Width share = stage.value / (stages[0].value > 0 ? stages[0].value : 1) — monotonic drop-off expected.",
  "demo.docsC.cFunWhen":
    "Ordered conversion stages from a single starting cohort (ask, plan, search, write). Each bar scales against stage 0 rather than the previous stage; use BarChart when stages are independent categories.",
  "demo.docsC.cGaugeBehDialStroke":
    'Half-dial svg viewBox="0 0 100 58", radius 40, strokeWidth 6: background arc track var(--line) and value sweep var(--accent-strong). Pure stroke geometry — no fill gradient or ink-stamp.',
  "demo.docsC.cGaugeBehFigureAria":
    'GaugeChart puts role="img" and aria-label={label} on a centered figure of fixed w-56 (224px, capped to max-w-full); the inner svg has no independent role or label. The caption shows label plus optional unit after a dot separator, but the accessible name is label alone, so include the unit in label if screen readers should announce it.',
  "demo.docsC.cGaugeBehTicksPlusOne":
    "Default ticks = 10 renders ticks + 1 = 11 tick lines at angles π - π*i/ticks for i = 0..ticks (inclusive endpoints). Passing ticks={0} would divide by zero — always pass positive integers.",
  "demo.docsC.cGaugeBehValuePercent":
    "v = clamp(0, 1, value). Visible center readout is Math.round(v*100)% in serif text-2xl font-bold tabular-nums — fractional precision is rounded to whole percent.",
  "demo.docsC.cGaugeVarTicks":
    "Controls radial tick density by drawing ticks + 1 tick lines along the arc. Keep ticks >= 1 to avoid division by zero.",
  "demo.docsC.cGaugeVarUnit": 'Optional unit/context text appended to caption as "label · unit".',
  "demo.docsC.cGaugeVarValue": "Current reading clamped to 0..1 and displayed as Math.round(v*100)%.",
  "demo.docsC.cGaugeWhen":
    "A single bounded 0–1 ratio (quota usage, disk pressure, completion rate) where a radial dial reads faster than a number. Best in pairs or small grids rather than comparing dozens of metrics.",
  "demo.docsC.cHeatBehContinuousMix":
    "Color ramp via heatColor(v): clamps finite v to [0, 1] (non-finite -> 0), applies the golden-ratio curve t^φ (φ≈1.618034) and returns color-mix(in oklab, var(--accent-strong) <Math.round(t^φ×100)>%, var(--surface-2)) — gentle paper lows and rich amber highs, continuous rather than discrete buckets. Missing cells values[ri]?.[ci] default to 0.",
  "demo.docsC.cHeatBehOverflowX":
    "Outer div carries overflow-x-auto and merges className there — wide matrices scroll horizontally inside the card rather than widening document.scrollWidth.",
  "demo.docsC.cHeatBehRawTitle":
    "Each cell is size-5 (20px) rounded-xs with native title formatted as row × col: (v*100).toFixed(0) percent computed from RAW v — out-of-range inputs clamp color to 0%/100% but their tooltip text can read -20% or 140%. Keep values normalized 0–1 upstream.",
  "demo.docsC.cHeatBehTableSemantics":
    'Accessibility structure: <table> with <caption className="sr-only">{label}</caption>, column headers <th> in <thead>, row headers <th scope="row"> right-aligned mono micro. Do not also wrap it in role="img" (would hide table cell navigation from AT).',
  "demo.docsC.cHeatVarMatrix": "rows labels in tbody th scope=row, columns labels in thead th.",
  "demo.docsC.cHeatVarTable":
    'Native <table> + sr-only <caption>{label}</caption>, not role="img" — screen readers navigate rows/columns.',
  "demo.docsC.cHeatVarValues":
    "Cell intensities expected in 0..1: the chart clamps colors to that range but never re-normalizes from observed min and max.",
  "demo.docsC.cHeatWhen":
    "Row by column intensity matrices already normalized to 0–1 (day by hour activity, category by model scores). Unlike SVG charts in this family it renders a semantic HTML table.",
  "demo.docsC.cLineBehAutoLegend":
    'When series.length > 1 LineChart renders its own <Legend className="mb-2"> with series names — do not add a second external Legend with the same labels above it (as the curated example intentionally relies on the built-in one).',
  "demo.docsC.cLineBehGeometry":
    'Fixed inner <svg className="h-56 w-full" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label={label}>: baseline grid y=98, custom ticks [8, 33, 58, 83], polylines stroke CHART_SERIES[si % 12], strokeWidth=2 with vectorEffect="non-scaling-stroke" (2px stroke regardless of stretch).',
  "demo.docsC.cLineBehHoverTooltip":
    "Pointer movement clamps crosshair index to 0..points-1 and draws the vertical crosshair and series dots for valid indices. The tooltip card renders only when labels?.[hover] is non-empty. The svg uses a 100-unit-high viewBox with point y positions derived from yPct.",
  "demo.docsC.cLineBehLegendItems":
    'Legend accepts items as strings or LegendItem objects ({ label, value?, hint?, color? }), reversed and className. LegendItem is exported only from Legend.tsx rather than the root barrel, so derive it via ComponentProps<typeof Legend>["items"][number].',
  "demo.docsC.cLineBehLegendReversed":
    'Legend picks item.color first, else CHART_SERIES[i % 12], or CHART_SERIES[items.length - 1 - i] when reversed is true (reversed index has no modulo, so keep reversed lists to 12 items or fewer). Items render as a ul/li list with decorative dot; value and hint show when !== undefined and label truncates. Pass className="flex-col items-start" for vertical orientation.',
  "demo.docsC.cLineBehScalePool":
    "makeChartScale filters non-finite values from series plus domain extras, takes min/max (span fallback 1), and maps yPct with 8% headroom top and bottom (max around 6.9%, min around 93.1%) so peaks stay off the svg edges.",
  "demo.docsC.cLineBehXLabels":
    "HTML X-label row below svg: all labels shown when length <= 8; above 8 labels shows indices at stride Math.ceil(labels.length / 8) plus the last index, with empty <span> placeholders keeping flex alignment.",
  "demo.docsC.cLineInherit":
    "LineChartProps is a closed interface without HTMLAttributes spread or ref. Import CHART_SERIES and makeChartScale from the root entry when matching colors in custom chrome.",
  "demo.docsC.cLinePropClassName":
    "Merged on the outer wrapper div rather than the svg; LineChart's inner svg height stays fixed at h-56 (224px).",
  "demo.docsC.cLinePropDomain":
    "Extra numeric values fed into the makeChartScale domain pool. They widen the min/max range only and draw no reference line; pass a constant series to draw a target line.",
  "demo.docsC.cLinePropLabel":
    'Accessible label set as aria-label on the svg role="img"; not displayed visually as a chart title.',
  "demo.docsC.cLinePropLabels":
    "Optional x-axis tick labels, also used for hover tooltips: crosshair and dots show on valid hover, but the floating text card appears only when labels[hover] is non-empty.",
  "demo.docsC.cLinePropSeries":
    "Named series to plot. The x denominator comes from series[0]?.values.length and every series maps against it, so align all series lengths to prevent squashed or overhanging lines.",
  "demo.docsC.cLineVarDomain":
    "Extra numeric values added to the min/max domain pool for headroom (such as a target bound); does not draw any reference line.",
  "demo.docsC.cLineVarLabels":
    "X tick labels below the plot; hover crosshair and dots always draw on valid hover, while the floating text tooltip appears only when labels[hoverIndex] is non-empty.",
  "demo.docsC.cLineVarLegend":
    "Renders a Legend row above the svg when series.length > 1. The standalone Legend is also exported from the root entry for custom placement.",
  "demo.docsC.cLineVarSeries":
    "One or more { name, values } series stroked in CHART_SERIES order (12 color slots modulo index).",
  "demo.docsC.cLineWhen":
    "Continuous trends over ordered categories (time series, latency percentiles, rates) as an accessible SVG polyline chart with an automatic Legend when multiple series are present. Legend is also exported standalone.",
  "demo.docsC.cRadarBehAxisFooter":
    'Below the Legend/footer area, a mono micro line prints axes.join(" · ") under a top border — long axis lists wrap/flow as one text line rather than spaced labels. Root className merges on the outer flex container.',
  "demo.docsC.cRadarBehClampAndRings":
    "Values clamp to 0..1 around center (50, 50) at radius 42 so outliers stay inside the outer polygon, with reference rings at 0.25, 0.5, 0.75 and 1.",
  "demo.docsC.cRadarBehClockwiseOrder":
    "Spoke angle for axis index i starts at -Math.PI/2 and advances by (2π / axes.length) clockwise — keep every series values array in the exact same axes order.",
  "demo.docsC.cRadarBehFillAndTitle":
    'Polygons stroke CHART_SERIES[si] (width 1.5) with fillOpacity="0.18" translucent fill and native <title>{s.name}</title> (hover over filled area to see series name; there is no per-vertex value tooltip).',
  "demo.docsC.cRadarBehSquareSvg":
    "Radar svg stays square at h-56 w-56 max-w-full (224px) with default aspect meet rather than stretched scaling, keeping rings circular beside the vertical Legend.",
  "demo.docsC.cRadarVarAxes": "One spoke name per axis (start at 12 o'clock -π/2, proceed clockwise).",
  "demo.docsC.cRadarVarLegend":
    'Vertical <Legend className="flex-col items-start"> always rendered beside chart (even for 1 series).',
  "demo.docsC.cRadarVarSeries":
    "Each series values aligned to axes order and normalized 0–1 by caller (renderer also clamps).",
  "demo.docsC.cRadarWhen":
    "Comparing a small set of profiles across three or more named dimensions normalized to 0–1, pairing a square SVG radar with a persistent vertical Legend. For two dimensions or dense category lists prefer bars.",
  "demo.docsC.cRelAccuracy": "Target-marker metric bars on a fixed 0–1 track with toFixed(1) readouts.",
  "demo.docsC.cRelBarChart": "Grouped vertical bars on a 0..max scale with per-bar title readouts.",
  "demo.docsC.cRelBarList": "Horizontal ranked bars normalized to list maximum weight with custom valueLabel support.",
  "demo.docsC.cRelCandlestick": "OHLC financial candles in gold vs hollow paper styling.",
  "demo.docsC.cRelComposed": "Bars plus overlaid lines on one shared y-scale for same-unit series.",
  "demo.docsC.cRelDonut": "Part-to-whole ring chart for compact category proportions.",
  "demo.docsC.cRelFunnel": "Stage-by-stage funnel bars showing share relative to the first stage.",
  "demo.docsC.cRelGauge": "Half-dial 0–1 percentage gauge with deterministic arc ticks.",
  "demo.docsC.cRelHeatmap": "Accessible table-based matrix heatmap on a caller-normalized 0–1 color ramp.",
  "demo.docsC.cRelLineChart": "Polyline series chart with crosshair hover and automatic Legend for multiple series.",
  "demo.docsC.cRelRadar": "Normalized 0–1 multi-axis radar comparison with vertical Legend.",
  "demo.docsC.cRelRangeLine": "Range/area line chart primitive used by stock and weather trend views.",
  "demo.docsC.cRelResultsAnswers":
    "Results answer tier home of StockAnswer (ArrowUpRight/DownRight and zh red-up market colors).",
  "demo.docsC.cRelSankey": "Two-column source-to-target flow ribbons on a shared value budget.",
  "demo.docsC.cRelScatter": "Independent x/y min-max scatter plot preserving round point geometry.",
  "demo.docsC.cRelSparkline": "Inline micro-trends in line, area and bars modes.",
  "demo.docsC.cRelStockTicker": "Compact symbol/price/change ticker strip with TrendingUp/Down icons.",
  "demo.docsC.cRelTracker": "Week-column activity cell tracker sharing the continuous heat ramp.",
  "demo.docsC.cRelTreemap": "One-dimensional weighted strip of category shares.",
  "demo.docsC.cSankeyBehFixedNodeGaps":
    "Vertical flow budget is 90 of 100 units, and each node stack advances its cursor by height + 3 in array order with fixed 3-unit gaps not scaled by total. Many nodes (such as 20 sources adding 60 gap units) overflow the 100-unit viewBox bottom and get clipped.",
  "demo.docsC.cSankeyBehNodeLabels":
    'Labels are SVG <text> fontSize 4.5 fill var(--ink): source labels right-aligned (textAnchor="end") to the left of left bars, target labels to the right of right bars. Long CJK/English names are NOT truncated in SVG — keep node names short. No legend or hover tooltip component is rendered beyond native <title>.',
  "demo.docsC.cSankeyBehRibbonsAndOrder":
    'Node height equals incident flow sum divided by total times 90 (outgoing for sources, incoming for sinks). Ribbons stack per source and target in flows order at thickness (value / total) * 90 as cubic-bezier bands in CHART_SERIES colors at 0.35 opacity with "from → to: value" titles; node bars are 2.5 units wide in accent-strong.',
  "demo.docsC.cSankeyBehSvgClassAspect":
    'svg uses cn("h-72 w-full", className) so className overrides default 288px height, with role="img" and default aspect meet (no preserveAspectRatio="none"), so wide containers letterbox horizontally rather than stretching ribbons.',
  "demo.docsC.cSankeyBehTotalIncludesUnknown":
    "total = (sum of ALL flows' value) || 1 — computed before endpoint lookup. Code skips unknown endpoints (if (!l || !r) return null) but their values already inflated total, making every valid node and ribbon thinner than expected. Ensure every flow.from is in sources and flow.to is in targets.",
  "demo.docsC.cSankeyVarFlows":
    "flows: Array<{ from: string; to: string; value: number }> — ribbons drawn in flows iteration order.",
  "demo.docsC.cSankeyVarNodes":
    "sources (ordered left nodes) and targets (ordered right nodes) are separate string arrays; flow from/to must match these strings exactly.",
  "demo.docsC.cSankeyVarUnknown":
    "Flows whose from or to name matches neither sources nor targets are skipped on screen but still add to the total denominator, shrinking other ribbons. Validate endpoints upstream.",
  "demo.docsC.cSankeyWhen":
    "Simple two-column flow allocation from left sources to right sinks where one stage branches into buckets. The layout is fixed to two columns rather than a multi-stage DAG.",
  "demo.docsC.cScatBehAspectMeet":
    'Uses DEFAULT preserveAspectRatio (meet) — unlike Line/Bar which set "none" — so circles stay round regardless of container aspect ratio, with letterboxing inside the viewBox when wide.',
  "demo.docsC.cScatBehCaptionsLegend":
    "Legend appears only when series.length > 1 (place external Legend yourself for single-series named groups). When either xLabel or yLabel is truthy, a caption row renders yLabel on the left and xLabel on the right.",
  "demo.docsC.cScatBehClassOnSvg":
    'ScatterChart forwards className as svgClassName onto cn("h-56 w-full", svgClassName), so pass className="h-80" to override chart height. Outer wrapper stays min-w-0.',
  "demo.docsC.cScatBehDotsAndTitles":
    'Marks are circles r=1.6 with fillOpacity=0.85 and <title> "<series>[ · <point.name>]: (<x>, <y>)" (brackets when name omitted). Two axis hairlines at x=2 and y=94 in var(--line) — no numeric tick labels and no hover crosshair box.',
  "demo.docsC.cScatBehEqualValuesEdge":
    "Degenerate-domain edge case: when all x values are equal, xSpan falls back to 1 and (x - xMin) = 0, placing every dot at x = 4 (left edge); when all y values are equal, dots sit at y = 94 (bottom edge) rather than vertical midpoint. Spread or pad inputs if you need centering.",
  "demo.docsC.cScatBehIndependentAxes":
    "ScatterChart scales x and y independently across all points into 4..96 and 94..6 of the viewBox (span fallback 1). Larger y sits higher, and the two axes never share a span.",
  "demo.docsC.cScatVarAxisLabels":
    "Optional HTML captions under plot (yLabel left, xLabel right) — no numeric tick labels drawn on axes.",
  "demo.docsC.cScatVarClassName":
    'className is forwarded as svgClassName and merged directly on the svg rather than a wrapper div, so pass className="h-80" to override default height.',
  "demo.docsC.cScatVarPoints":
    "series: { name, points: Array<{ x, y, name? }> }[]; dot native title shows series, point.name (if any) and raw (x, y).",
  "demo.docsC.cScatWhen":
    "Two-dimensional relationships between quantities with different units (price vs score, size vs latency) where x and y scale independently to their observed min/max. Use BarChart when x is categorical.",
  "demo.docsC.cStockBehColorsFixed":
    'Change span color is fixed text-ok for up and text-danger for down in ALL locales — StockTicker does NOT apply StockAnswer\'s Chinese red-up convention (redUp = locale.startsWith("zh")). Symbol is font-medium text-ink; row font is font-mono text-xs.',
  "demo.docsC.cStockBehFractionalChange":
    'Change text formula: up = row.change >= 0; text = (up ? "+" : "") + (change*100).toFixed(2) + "%". So 0.0124 -> "+1.24%", 0 -> "+0.00%", -0.0082 -> "-0.82%" (minus comes from toFixed itself). Contrast StockAnswer which uses change_percent already in percentage points without multiplying by 100.',
  "demo.docsC.cStockBehIconsTrending":
    "Source-verified icons: StockTicker imports TrendingUp / TrendingDown from lucide-react (size-3, aria-hidden) — NOT ArrowUpRight/ArrowDownRight (AGENTS.md's Stock icon note refers to StockAnswer, which does use ArrowUpRight/ArrowDownRight at StockAnswer.tsx). Keep ticker sparklines paired with the matching Trending pair if replacing icons.",
  "demo.docsC.cStockBehPriceUnformatted":
    'Price renders raw {row.price} in tabular-nums text-ink-2 — 88.0 displays as "88" (not "88.00") and no currency/unit prefix is added. Pre-format upstream only if you can change TickerRow (type requires price: number, so round upstream before passing).',
  "demo.docsC.cStockBehTableRoleOnly":
    'StockTicker\'s outer wrapper has role="table" and aria-label={label} in both layouts, but inner rows and cells are plain divs or spans without row or cell roles, so ARIA table navigation does not apply. Write label as a concise summary of the ticker group.',
  "demo.docsC.cStockBehUniqueSymbols":
    'Row React key is row.symbol — duplicate ticker symbols in rows produce duplicate-key warnings. stacked falsy layout is flex flex-wrap items-center gap-x-5 gap-y-1.5; stacked truthy layout is divide-y divide-line/60 with rows flex items-center justify-between py-1.5. className merges on outer role="table" div.',
  "demo.docsC.cStockVarChange":
    "change is a decimal ratio (0.0124 displays as +1.24%), multiplied by 100 inside the component. Do not pre-multiply it as StockAnswer does.",
  "demo.docsC.cStockVarPrice":
    "price rendered raw as {row.price} — no currency symbol, locale grouping or decimal padding.",
  "demo.docsC.cStockVarStacked": "false (default): horizontal wrapping row strip; true: vertical divide-y rows.",
  "demo.docsC.cStockWhen":
    "Compact strips or vertical stacks of ticker symbol, last price and percent change (watchlist headers, market bars). For full stock cards with charts and range switching, use StockAnswer from results.",
  "demo.docsC.cTrackBehContinuousHeat":
    'Cell color: v > 0 uses heatColor(v) (oklab mix from surface-2 to accent-strong mapped by the t^φ golden-ratio curve); v <= 0 uses CHART_HEAT[0] = var(--surface-2). Native cell title is Math.round(v*100)% for v > 0 (using raw v) and "—" for v <= 0.',
  "demo.docsC.cTrackBehGridFlowCol":
    "Layout: grid grid-flow-col grid-rows-7 gap-[3px] — 7 rows per column (each column is one 7-day week) and columns advance chronologically with grid-flow-col. Each cell is size-3 rounded-xs (12×12px) separated by 3px gaps.",
  "demo.docsC.cTrackBehHardcodedWeekdayLetters":
    'Tracker prepends 0 cells with unshift(0) until length % 7 === 0 so the last cell sits at the bottom of its week column, without computing the actual weekday of the first date. Weekday headers are fixed strings ["M","T","W","T","F","S","S"] rather than localized catalog labels.',
  "demo.docsC.cTrackBehSingleImgRole":
    'Outer container is <div aria-label={label} role="img"> — individual cells carry only native title (for mouse hover) and no aria-label/role, so AT perceives one image named by label. Provide a textual summary for non-visual users.',
  "demo.docsC.cTrackVarHeadPad":
    "Pads 0 at the START until cell count is a multiple of 7 — input order is oldest first and no date math happens.",
  "demo.docsC.cTrackVarValues": "Day cells 0–1 ordered oldest first; 0 means no activity (shown as surface-2).",
  "demo.docsC.cTrackVarWeekdays": "Optional header row of 7 Latin letters above the 7 grid rows (off by default).",
  "demo.docsC.cTrackWhen":
    "Daily contribution or activity grids (build streaks, daily usage) on a 0–1 intensity scale using the shared amber heat ramp. Choose HeatmapChart when both axes are arbitrary categories rather than days.",
  "demo.docsC.cTreeBehGapsAndNegatives":
    "Weights are NOT clamped before dividing by total — negative node values produce negative CSS width percentages (invalid/ignored width) and negative share text. Filter or floor inputs to non-negative values upstream.",
  "demo.docsC.cTreeBehHeightClass":
    'Outer container classes include h-40 (160px), w-full, overflow-hidden, rounded-card bg-surface-2 p-1 and role="img" aria-label={label}. className merges on this outer strip (so className="h-48" overrides height via cn).',
  "demo.docsC.cTreeBehStripWidths":
    "Layout is flex row gap-1 of tiles with inline style width = (value / total) * 100% where total = sum(node.value) || 1. Because gap-1 spaces and flex-shrink are also in play, actual pixel widths are slightly smaller than pure percentages — proportional visually, not mathematically exact pixel partitions.",
  "demo.docsC.cTreeBehTileContrast":
    'Each tile is bg-surface paper with a top h-2 CHART_SERIES[i % 12] swatch and solid text-ink label plus mono share readout below — deliberately avoids white/accent-contrast text on arbitrary saturated series fills, keeping text AA-legible in dark/black themes too. Native title is "name: value".',
  "demo.docsC.cTreeVarShare": "Displays rounded Math.round((value/total)*100)% share text under each label.",
  "demo.docsC.cTreeVarStrip":
    "Each node gets width = (value / total) * 100% inside a single flex row — one level only, no nested rectangles.",
  "demo.docsC.cTreeVarSwatch": "Color appears as a top h-2 swatch per tile while text sits on solid bg-surface paper.",
  "demo.docsC.cTreeWhen":
    "Quick proportional overview of category weights (budget share, traffic mix) as a single horizontal weighted strip. Despite the name it is a one-dimensional strip, not a 2D squarified treemap.",
  "demo.docsC.calcExFramedTitle": "CalculatorAnswer framed={false} inside a host card",
  "demo.docsC.calcExFramedWhy":
    "Embeds CalculatorAnswer framed={false} inside a caller bordered shell to avoid double card rings, showing that the readout evaluates live from expression input.",
  "demo.docsC.chassisBehClassOnMain":
    "className merges on main (with min-w-0 flex-1) rather than the fixed bg-bg outer shell. The skip link stays sr-only until keyboard focus, then appears as a fixed amber pill at top-left.",
  "demo.docsC.chassisBehFooterRules":
    "Footer body precedence: custom footer prop replaces the copyright <p> inside Footer via children; footerCopyright={null} with footer={null} removes the Footer element completely. PageNavDock is hidden under fullBleed.",
  "demo.docsC.chassisBehHeaderFalseMenu":
    "Edge case from source: with header={false} AND menu set, NEITHER branch renders a burger trigger (built-in NavBar branch is skipped, custom-header branch is skipped by false), while shell's menuOpen state still exists — host custom chrome must provide its own trigger in that combination (or omit menu).",
  "demo.docsC.chassisBehNoNestedExamples":
    "AppShell header resolution: header={false} renders no top bar; a custom ReactNode header renders alongside a mobile burger strip below it whenever menu is provided; omitting header mounts NavBar with brand, center and actions. The skip link appears only for skipLabel={true} or a non-empty string and targets #mainId (default main-content). PageNavDock is hidden under fullBleed.",
  "demo.docsC.chassisBehSheetDismiss":
    "Mobile menu sheet locks body scroll, registers Escape on the overlay stack (topmost only, focus not trapped) and closes on hashchange navigation. The SCRIM veil closes on self mousedown. Inner nav uses GLASS_STRONG with 150ms glass in/out presence (inert while exiting) and max-height calc(100dvh - 3.5rem - safe-area) over its own scrollable body.",
  "demo.docsC.chassisBehThreeIntents":
    'Three layout compositions built from shared primitives: Editorial pairs PageFrame width="reading" with an end TOC rail and max-w-[72ch] body on 4px-grid rails; Showcase combines a HERO band (min-h var(--band-phi)) with GRID_PHI and aspect-phi media; Instrument places full-bleed viewport stages on MONITOR_WELL at aspect-video without HERO or GRID_PHI.',
  "demo.docsC.chassisInherit":
    "AppShellProps extends no HTMLAttributes and accepts no ref. Set mainId and className for the shell or place ids on child elements.",
  "demo.docsC.chassisMatFragNote":
    "From /styles: GLASS_STRONG provides the 92% strong glass sheet for mobile navigation links, and SCRIM (bg-scrim-modal plus blur) veils page content behind the sheet. Neither is applied to reading surfaces.",
  "demo.docsC.chassisMatIntents":
    "HERO, GRID_PHI and MONITOR_WELL are layout and stage primitives from /styles used in the showcase compositions on this page, rather than internal imports of AppShell itself.",
  "demo.docsC.chassisMatNav":
    "Mobile <nav> sheet composes GLASS_STRONG (92% glass-optics strong glass) with border-x-0 border-t-0 so it hangs seamlessly below the app bar.",
  "demo.docsC.chassisMatScrim":
    "Mobile sheet backdrop uses SCRIM (theme-adaptive warm --scrim-modal veil with blur), so dark and black tiers stay softly veiled without the colder fixed black used under lightboxes.",
  "demo.docsC.chassisMatSummary":
    "AppShell supplies only a neutral bg-bg page ground. Material lives in its regions: glass NavBar, strong-glass mobile sheet over a warm scrim, and paper content cards, avoiding a global glass wash.",
  "demo.docsC.chassisPropActions":
    "Right action slot of the built-in NavBar. When menu is set, AppShell appends its burger button inside this area; ignored when header is custom or false.",
  "demo.docsC.chassisPropBackToTopLabel":
    'Label for the built-in PageNavDock top button (string overrides t("misc.backToTop")). Passing false disables PageNavDock when pageNav itself is omitted.',
  "demo.docsC.chassisPropBrand":
    "Left brand slot (such as a Wordmark) of the built-in NavBar. Ignored when header is false or a custom node.",
  "demo.docsC.chassisPropCenter":
    "Center slot forwarded to built-in NavBar center. Ignored when header is custom or false.",
  "demo.docsC.chassisPropCenterClass":
    "Visibility classes forwarded to NavBar centerClass. Leaving it undefined lets NavBar apply its own default hidden md:block.",
  "demo.docsC.chassisPropChildren":
    "Page body rendered inside main with id={mainId} and tabIndex={-1}; AppShell's only required prop.",
  "demo.docsC.chassisPropClassName":
    "Merged via cn() onto main alongside min-w-0 flex-1, not onto the fixed outer flex min-h-dvh wrapper.",
  "demo.docsC.chassisPropFooter":
    "Custom body rendered inside Footer, replacing its copyright line. When footer is non-nullish, Footer renders even if footerCopyright is null.",
  "demo.docsC.chassisPropFooterCopyright":
    "Copyright holder text for the built-in Footer. Footer renders only when !fullBleed and either footer or footerCopyright is non-null; pass footerCopyright={null} with no footer to hide it.",
  "demo.docsC.chassisPropFullBleed":
    "Viewport-canvas mode hiding Footer and PageNavDock. Header, loading bar and skip link still render normally.",
  "demo.docsC.chassisPropPageNav":
    "Floating glass dock combining TOC and top/bottom navigation, enabled by default on non-fullBleed shells. Pass false to hide it, or a PageNavDockProps object to customize autoHide (default true, fading after 2500ms idle and waking on scroll). While the desktop rail TOC is visible the dock hides its TOC button; otherwise the button opens the outline popover.",
  "demo.docsC.chassisPropHeader":
    "Three-way header: undefined or null renders built-in NavBar; false renders no header and suppresses the mobile burger strip even with menu set; a ReactNode renders custom chrome (plus a burger strip if menu is provided).",
  "demo.docsC.chassisPropLoading": "Renders an indeterminate top ProgressBar above the shell while true.",
  "demo.docsC.chassisPropMainId":
    "Id applied to main and targeted by the skip link href. Override when another element on the page already uses main-content.",
  "demo.docsC.chassisPropMenu":
    "Mobile navigation content. When truthy, AppShell renders the burger trigger and overlay sheet and manages its open state; navigation via hashchange closes it.",
  "demo.docsC.chassisPropMenuLabel":
    'Label for the burger aria-label, sheet nav aria-label and sheet header text, defaulting to t("nav.mobileNav").',
  "demo.docsC.chassisPropSkipLabel":
    'Opt-in skip link: true uses t("misc.skipToContent"), a non-empty string uses that label, and omitted, false or empty string renders no skip link.',
  "demo.docsC.chassisVarChromeLabels":
    "Groups label and toggle props: skipLabel opts into the skip link (true or custom text), backToTopLabel sets or disables the dock label, pageNav configures the dock and footerCopyright sets footer text.",
  "demo.docsC.chassisVarFullBleed":
    "Hides Footer and PageNavDock for viewport-filling tool canvases while keeping header, loading bar and skip link. Omit for standard document pages.",
  "demo.docsC.chassisVarHeader":
    "Omit for built-in NavBar from brand, center and actions; pass false for no header (and no mobile burger strip); pass a node for custom chrome plus an optional mobile trigger strip.",
  "demo.docsC.chassisVarMenu":
    "When provided, AppShell owns mobile menu state, renders a burger below lg and shows a GLASS_STRONG sheet with scroll lock, Escape dismissal and hashchange close.",
  "demo.docsC.chassisWhen":
    "Root page shell for family applications, mounted once per page. It owns the min-h-dvh column, optional skip link, top header (built-in NavBar, custom node or none), mobile menu sheet, loading bar, main landmark, optional Footer and floating PageNavDock. Compose PageFrame inside main for reading, showcase or instrument layouts.",
  "demo.docsC.chatAttachBehSummary":
    'ChatAttachments returns null for empty items. density="composer" renders compact wrapping chips with thumbnails, inline progress meters and error text; density="message" (default) groups images first (1 column for one, 2 columns square otherwise) above full-width file rows. Remove calls stopPropagation then onRemove(item, originalIndex), keeping the original array index despite reordering. Items require type and name; src, status, progress and other fields are optional.',
  "demo.docsC.chatHeaderBehCanonicalHome":
    "ChatHeader from /chat renders a PANEL_HEADER bar with optional leading avatar (preferred) or icon, a truncated h2 title plus optional subtitle and status row, and a trailing actions/trailing group when either is provided. All props except className are optional ReactNode. Its canonical gallery token is chat:ChatHeader on ai/chat-bits.",
  "demo.docsC.chatPMatBubble":
    "Bubbles layer flat surface tones (BUBBLE_NEUTRAL surface-2, BUBBLE_ACCENT accent-soft, BUBBLE_PAPER hairline on bg-bg) over BUBBLE geometry, adding corner notches only on non-neutral tones.",
  "demo.docsC.chatPMatFragNote":
    "From /styles: SEND_BTN_STOP styles the round ink stop button, and the BUBBLE family separates geometry (BUBBLE, BUBBLE_START, BUBBLE_END) from surface tones (BUBBLE_ACCENT, BUBBLE_NEUTRAL, BUBBLE_PAPER). Pair one tone with placement corner fragments.",
  "demo.docsC.chatPMatInk":
    "The enabled split capsule pairs bg-accent-strong with text-accent-contrast and the CSS ink-stamp sheen utility from optics.css (a stylesheet class rather than a JS fragment). Disabled swaps to flat bg-surface-2 with an inset ring.",
  "demo.docsC.chatPMatStop":
    'SEND_BTN_STOP styles a 36px circular solid ink button (bg-ink text-bg, rounded-full, hover shadow lift and PRESS scale) for busy mode; stopTone="danger" swaps to a bg-danger text-on-danger circle with the same geometry.',
  "demo.docsC.chatPMatSummary":
    "Chat primitives pair paper message surfaces with ink and amber stamps: SendButton's enabled split capsule is an amber ink-stamp, Stop defaults to solid ink SEND_BTN_STOP (with a danger option), and Bubble tones sit on accent-soft, paper or surface-2. ComposerShell itself is a plain bg-surface paper frame.",
  "demo.docsC.chatPVarBubble":
    "Message bubble varying tone and placement: accent and paper tones shift a bottom corner notch, while neutral only shifts horizontal alignment via ml-auto.",
  "demo.docsC.chatPVarHeader":
    "Conversation header bar pairing optional avatar (preferred) or icon with a truncated h2 title, subtitle or status line and trailing action buttons.",
  "demo.docsC.chatPVarSend":
    "Adapts to state: a round ink (or danger) Stop button with a square glyph when busy, a send-and-chevron split capsule when split is true, or a round primary Send IconButton when split is false.",
  "demo.docsC.chatPVarShell":
    "Paper card frame with focus-within accent ring, organizing editor row plus optional toolbar and status. Renders a form when onSubmit is passed and a div otherwise.",
  "demo.docsC.chatPWhen":
    "Product-agnostic chat composition primitives from /chat: ComposerShell frames an editor with optional toolbar, status, actions and form submission; SendButton covers send, stop and split-capsule triggers; Bubble renders message text by tone and placement. Pair with ChatHeader and ChatAttachments for complete conversation rows.",
  "demo.docsC.chipBehCapChip":
    'CapChip returns null when hidden <= 0 and renders a Button variant="bare" with className={className ?? CAP_CHIP_CLASS}, so passing className replaces the default chip classes entirely (compose with imported CAP_CHIP_CLASS to extend). Collapsed content is "+{hidden}"; expanded content is a RTL-aware chevron plus t("misc.collapse"). Pair with useCapExpand(total, cap) for state.',
  "demo.docsC.chipBehCapMore":
    "CapMoreButton returns null when hidden <= 0 and merges className onto its outline-pill Button. Text labels come from labels.showLess or labels.showMore, each falling back to its ai.decision catalog string.",
  "demo.docsC.chipBehClickToCopyGone":
    'ClickToCopy is not exported by the package. Pair selectable text with CopyButton, or use CopyButton variant="pill". CopyButtonProps is a discriminated union on variant: icon mode (variant optional "icon") omits icon and text, while pill mode requires variant="pill" and accepts optional icon and text.',
  "demo.docsC.chipBehCopyContract":
    'CopyButton value accepts a string or sync/async getter (awaited when a function). Defaults: label t("copy.idle"), toastText t("copy.copied"), plus optional copiedLabel. Copying uses navigator.clipboard.writeText without execCommand fallback, so a secure context is required. Getter or clipboard errors are caught and reported as failure rather than thrown.',
  "demo.docsC.chipBehCopyFeedback":
    'feedback defaults to "swap" with feedbackMs 1600: on success the icon swaps Copy to Check, and visible text swaps only when copiedLabel is set. feedback="toast" passes 0ms to useCopy and pushes a success toast (requires a mounted Toaster). Failures push t("copy.failed") danger toast in both modes without setting copied. Icon mode renders the default ghost IconButton since variant selects "icon" or "pill".',
  "demo.docsC.chipBehNoSharedApi":
    "className and prop forwarding differ across these exports: CapChip replaces CAP_CHIP_CLASS, whereas CapMoreButton, Snippet and CopyButton merge className via cn. CopyButton pill inherits remaining ButtonProps (icon inherits IconButtonProps) with onClick omitted, and Snippet textClass replaces the default text classes.",
  "demo.docsC.chipBehSnippetClampAndSpace":
    "Snippet defaults to previewPx 46, clampLines 2, reserveSpace true and chipToggle false. clampLines 2 applies line-clamp-2 with min-h-[3.25em] (ignoring previewPx); lines 1, 3 or 4 use their clamp class plus inline minHeight. Overflow is measured via ResizeObserver. The toggle row renders when reserveSpace or overflow holds; reserveSpace=false renders it only on overflow. Labels flip immediately on click, with height expansion after double-rAF.",
  "demo.docsC.chipBehSnippetSecurity":
    'Snippet renders contentHtml via dangerouslySetInnerHTML on a dir="auto" paragraph with no internal sanitization. Pass only upstream-sanitized inline HTML from your build pipeline (or escape plain text first) to avoid XSS.',
  "demo.docsC.chipExCopyTitle": "CopyButton pill swap vs toast feedback",
  "demo.docsC.chipExCopyWhy":
    'Contrasts feedback="swap" with copiedLabel (visible label swaps for 1600ms) against feedback="toast" using an async value getter and custom toastText.',
  "demo.docsC.chipMatChipOutline":
    "CapChip (via CAP_CHIP_CLASS) and CapMoreButton both share CHIP_OUTLINE_SM geometry and CHIP_OUTLINE_SM_IDLE colors. Because their className handling differs (replace vs merge), compose overrides accordingly.",
  "demo.docsC.chipMatFragNote":
    "From /styles: OUTLINE_PILL is the 36px bordered action pill, CHIP_OUTLINE_SM with IDLE state forms compact 24px outline chips, META_TOGGLE styles quiet text toggles and CHIP_META_OUTLINE styles 20px meta chips. CAP_CHIP_CLASS exports from the root entry.",
  "demo.docsC.chipMatPill":
    'CopyButton pill uses Button variant="bare" on OUTLINE_PILL resized to h-9 px-3 py-0, turning border and text ok-green during copied feedback rather than switching to an amber stamp.',
  "demo.docsC.chipMatSnippetToggle":
    "Snippet toggle defaults to quiet text-row META_TOGGLE (min-h-6, hover ink text); chipToggle={true} swaps it for a bordered 20px CHIP_META_OUTLINE chip to match adjacent meta chips.",
  "demo.docsC.chipMatSummary":
    "Visible controls here are quiet flat outline pills and text toggles on surface paper using hover color shifts or press scale rather than amber ink stamps, keeping them secondary to page primary actions.",
  "demo.docsC.chipVarCapChip":
    "Inline +N count chip that turns into a chevron plus collapse label when expanded. Renders no collapsible panel itself; pair with your own Collapse.",
  "demo.docsC.chipVarCapMore":
    "Outline pill below capped vertical lists showing Show more or Show less text without a count. Merges className onto its Button rather than replacing it.",
  "demo.docsC.chipVarCopy":
    'Copy action button supporting icon-only mode (default, IconButtonProps) or a bordered pill with text and optional icon (variant="pill", ButtonProps).',
  "demo.docsC.chipVarSnippet":
    "Clamps sanitized inline HTML to a CSS line count with animated max-height expansion, an overflow-measured toggle and an optional reserved button row.",
  "demo.docsC.chipWhen":
    "Pick by task: CopyButton for clipboard actions, CapChip for inline +N expansion, CapMoreButton for a full-width show more/less pill under lists, and Snippet for clamped HTML text. Each keeps its own independent props.",
  "demo.docsC.clampBehCollapseRaf":
    "Collapsing first drops capless (re-applying pixel maxHeight = contentPx while expanded is still true), then flips expanded=false after a double-rAF so the browser has a starting frame to ease down to previewPx. As a result, the button label/aria-expanded flips at that rAF step on collapse (unlike Snippet, which flips label immediately).",
  "demo.docsC.clampBehExpandCapless":
    "Expanding animates maxHeight from previewPx to measured contentPx, then lifts the pixel cap entirely (maxHeight undefined) on transitionend so late-loading images or fonts are not clipped. Reduced motion skips straight to uncapped.",
  "demo.docsC.clampBehHysteresis":
    "ClampReveal clamps when active && (contentPx === null || contentPx > previewPx + 24). Unmeasured content renders scrim and toggle on the first frame to avoid a late button pop-in; once measured, overflow within a 24px hysteresis band is left unclamped.",
  "demo.docsC.clampBehMeasure":
    "Uses ResizeObserver on the inner content div (skipped gracefully when ResizeObserver is undefined) and sets contentPx = Math.ceil(rect.height) + 1 (+1px guard against sub-pixel last-line clipping). Observer effect runs once on mount.",
  "demo.docsC.clampExGroundTitle": "Page-ground scrim color and explicit labels",
  "demo.docsC.clampExGroundWhy":
    'Matches scrimClassName="from-bg" to a bg-bg ground and overrides labels and buttonClassName (passing complete pill geometry because buttonClassName replaces defaults).',
  "demo.docsC.clampInherit":
    "ClampRevealProps accepts only its declared props with no HTMLAttributes spread or ref: id, aria-* and event handlers on the outer box are not forwarded.",
  "demo.docsC.clampPropActive":
    "Master switch for clamping. When false, ClampReveal never clamps and relaxes maxHeight to contentPx or undefined.",
  "demo.docsC.clampPropButton":
    'Replaces the entire default class string of the toggle Button (rendered with variant="bare", aria-expanded and aria-controls). Include full geometry and color classes when overriding.',
  "demo.docsC.clampPropChildren":
    "Content measured inside an inner relative flow-root wrapper so child margins are contained and included in the measured height.",
  "demo.docsC.clampPropClassName":
    "Extra classes on the outer relative overflow-hidden wrapper. overflow-hidden stays applied even when expanded to prevent margin collapse.",
  "demo.docsC.clampPropLabels":
    "Partial label overrides where expand and collapse fall back independently to the package expand and collapse catalog strings.",
  "demo.docsC.clampPropPreviewPx":
    "Collapsed pixel height assigned to outer style.maxHeight. Aim for roughly two to four lines of body copy so the preview remains meaningful.",
  "demo.docsC.clampPropScrim":
    "Classes merged into the bottom gradient scrim (h-10, to-transparent, pointer-events-none). Stays mounted at opacity-0 when expanded.",
  "demo.docsC.clampVarActive":
    "Set active={false} while content is still streaming so scrim and toggle stay hidden and no preview height cap is applied.",
  "demo.docsC.clampVarButton":
    "Replaces the default button class string through ?? rather than cn merge. Include your own layout classes such as mt-2, inline-flex, h-8 and rounded-full when overriding.",
  "demo.docsC.clampVarPreview":
    "Collapsed max-height in pixels. Content clamps only after measured height exceeds previewPx plus the 24px hysteresis margin.",
  "demo.docsC.clampVarScrim":
    "Bottom gradient color class merged onto the fade overlay. Match your card background token (from-bg on bg-bg surfaces) so the fade blends seamlessly.",
  "demo.docsC.clampWhen":
    "Multi-paragraph rich blocks or custom content (lists, figures, notes) needing a pixel-height preview with fade scrim and expand toggle. For plain search snippets clamped by CSS lines, prefer Snippet.",
  "demo.docsC.clarifyExGateTitle": "ClarifyGate open state, Skip/Escape and empty confirm",
  "demo.docsC.clarifyExGateWhy":
    "Starts closed (null dialog DOM) and records the exact onSubmit payload below the trigger — try Skip/Escape, or press Confirm with nothing selected to observe both pass null.",
  "demo.docsC.collapseBehDataAttr":
    'data-collapse={open ? "open" : "closed"} reflects the open prop synchronously, whereas aria-hidden, inert and gridTemplateRows follow expanded (which lags by a double-rAF when animateOnMount is enabled). Tests should assert the right signal for each phase.',
  "demo.docsC.collapseBehGrid":
    'Animates CSS grid-template-rows between "0fr" and "1fr" plus inner opacity between 0 and 1 using dur-base (DUR.base = 243ms) ease-standard, on transform-free layout height so arbitrary content sizes work without measuring pixel heights.',
  "demo.docsC.collapseBehInert":
    "While folded (expanded=false), wrapper has aria-hidden={true} and boolean inert — so links, buttons and inputs inside are removed from tab order and interaction even though they remain mounted by default.",
  "demo.docsC.collapseBehReducedMotion":
    'When motion is disallowed (prefers-reduced-motion or data-motion="off"), opening sets present/expanded immediately and unmountAfterHide unmounts immediately on close with no 243ms timer.',
  "demo.docsC.collapseExUnmountTitle": "unmountAfterHide lifecycle",
  "demo.docsC.collapseExUnmountWhy":
    "Uses unmountAfterHide={true} so children leave the DOM after each fold and mount fresh on reopen. With initial mount open, animateOnMount={false} skips mount reveal while later reopens still animate.",
  "demo.docsC.collapseInherit":
    "CollapseProps extends HTMLAttributes<HTMLDivElement> and spreads rest first onto the outer div, forwarding onClick, id and data/aria attributes. There is no ref prop.",
  "demo.docsC.collapseInheritProtected":
    "Props applied after rest override caller values: aria-hidden, inert, data-collapse (open or closed) and style.gridTemplateRows cannot be set from outside.",
  "demo.docsC.collapsePropAnimate":
    "Gates only whether an initially-open panel plays its 0fr-to-1fr reveal on mount. Later false-to-true opens always start at 0fr and expand via double rAF (with a 150ms DUR.fast fallback timer) regardless of this flag.",
  "demo.docsC.collapsePropChildren":
    "Content inside the overflow-hidden grid child (typed optional via HTMLAttributes). Closed panels stay inert and aria-hidden while kept mounted.",
  "demo.docsC.collapsePropClassName":
    "Merged on the outer grid fold wrapper (transition-[grid-template-rows]). Add margins or spacing here without conflicting with inline gridTemplateRows.",
  "demo.docsC.collapsePropOpen":
    "Controlled target open state. Closed content is visually hidden and marked inert plus aria-hidden even when retained in the DOM.",
  "demo.docsC.collapsePropUnmount":
    "When true, unmounts content after the close animation duration (DUR.base, about 243ms). Timers cancel if reopened or if motion settings change mid-close.",
  "demo.docsC.collapseVarAnimate":
    "Only when true does an initially open panel start folded at 0fr and reveal on mount. Later closed-to-open transitions always play that reveal whether or not animateOnMount is set.",
  "demo.docsC.collapseVarOpen":
    "Controlled open state driving grid rows, opacity, aria-hidden and inert together, while data-collapse reflects open immediately for styling hooks.",
  "demo.docsC.collapseVarUnmount":
    "Keeps children mounted during closing and removes them from the React tree after DUR.base (243ms), resetting local child state on the next open.",
  "demo.docsC.collapseWhen":
    "Controlled disclosure of supplementary content where smooth height animation and preserved child state matter. Collapse supplies no trigger or ARIA wiring itself, so pair it with a Button carrying aria-expanded and aria-controls.",
  "demo.docsC.composerExModTitle": "Cmd/Ctrl+Enter send-key mode with host key handler",
  "demo.docsC.composerExModWhy":
    'Demonstrates "mod-enter-send" with a host Textarea onKeyDown handler guarding IME composition, since SendButton only manages menu selection and never listens for Enter itself. A dedicated sendKeyStorageKey keeps demo changes isolated.',
  "demo.docsC.confirmBehButtons":
    'Both buttons inherit Button\'s default type="button" — neither submits a surrounding form implicitly. Cancel is variant="ghost" first, confirm is second with variant danger ? "danger" : "primary".',
  "demo.docsC.confirmBehModalDefaults":
    'Built on <Modal className="max-w-md" label={title} onClose={onCancel} open={open}>: showClose is false (no X), dismissible is true, and scrim/Escape both invoke onCancel. The Modal scrim and paper-optics panel rules apply unchanged.',
  "demo.docsC.confirmBehNoForm":
    "Wraps content in no form and registers no dialog-level Enter shortcut; initial focus lands on the dialog panel because showClose is off. Enter activates only a focused button, and hosts guard repeated onConfirm clicks since there is no busy prop.",
  "demo.docsC.confirmExDangerTitle": "Default destructive confirm (soft cinnabar)",
  "demo.docsC.confirmExDangerWhy":
    "Omits danger to show its true default (true) and soft cinnabar button skin; Escape and scrim route to onCancel without touching onConfirm.",
  "demo.docsC.confirmExNeutralTitle": "Neutral confirmation via danger={false}",
  "demo.docsC.confirmExNeutralWhy":
    "Shows the amber primary confirm skin that non-destructive flows need — without setting danger={false}, an archive action would wear the cinnabar danger styling.",
  "demo.docsC.confirmInherit":
    "ConfirmDialogProps is a closed interface without className, children, ref or HTML attribute pass-through. Modal renders at max-w-md with fixed body and footer spacing.",
  "demo.docsC.confirmPropCancelLabel": "Visible text of the leading ghost Cancel button.",
  "demo.docsC.confirmPropConfirmLabel":
    "Visible label of the confirm button, placed after Cancel in DOM order. Prefer outcome-specific verbs over generic OK.",
  "demo.docsC.confirmPropDanger":
    "Selects confirm button variant: true renders danger (soft cinnabar) for destructive intent and false renders primary (amber ink stamp).",
  "demo.docsC.confirmPropMessage":
    "Rendered inside a single text-sm muted paragraph. Pass plain text or inline elements only, since divs or nested paragraphs produce invalid HTML.",
  "demo.docsC.confirmPropOnCancel":
    "Called by the Cancel button, Escape and scrim mousedown (Modal dismissible stays true). Keep cancel handling side-effect free of destructive work.",
  "demo.docsC.confirmPropOnConfirm":
    "Called when confirm is clicked. Does not close the dialog or disable the button by itself, so close open and guard duplicate submissions in the host for async work.",
  "demo.docsC.confirmPropOpen":
    "Controlled open state forwarded to Modal. Modal plays the 150ms exit fade itself; keep ConfirmDialog mounted with open={false} until dismissal finishes.",
  "demo.docsC.confirmPropTitle":
    "String rendered as the visible h3 heading and passed as Modal's aria-label, so keep it concise and descriptive.",
  "demo.docsC.confirmVarDanger":
    'Confirm button renders Button variant="danger" in soft cinnabar (border-danger/50, bg-danger-soft, text-danger with PRESS), not a solid red fill.',
  "demo.docsC.confirmVarNeutral":
    'Confirm button renders Button variant="primary" in the amber ink stamp. Use for non-destructive actions such as archiving, publishing or applying changes.',
  "demo.docsC.confirmWhen":
    "Use ConfirmDialog for a binary confirm/cancel question before consequential or irreversible actions when no custom form fields are needed. It composes Modal at max-w-md with built-in pending, cancel and submit wiring; reach for Modal or FormDialog directly for custom layouts or inputs.",
  "demo.docsC.cpBehAnswerValueBranches":
    'AnswerValue takes { answer: unknown } and renders bespoke views for three shapes: noul (record.type === "noul" or a "noul" key, checked first) draws a clamped 0..1 Meter and highlighted Yes/No percentages; choice and score render probability rows. Numbers, booleans, strings, arrays, null and other objects fall through to a raw JSON DebugPane (max-h-40).',
  "demo.docsC.cpBehAnswerValueProbRow":
    "In choice mode, record.probabilities entries render as label, Meter (max 1, accent fill when highlighted) and monospace percentage rows (probabilities passed in 0..1); record.choice gets a check icon and accent highlight, with covered/uncovered localized and optional confidence footer. In score mode, a large accent score shows optional /max level above rows labeled by legend[level] ?? level, highlighting Number(level) === Math.round(score). Uses useZjT internally.",
  "demo.docsC.cpBehDirectoryTrailingZero":
    'DirectoryGrid renders entries (mutable array of { key, label, title?, trailing? }) into an auto-fill minmax(8rem, 1fr) grid of SURFACE_CELL cells with native title tooltips and truncated labels. Non-empty trailing nodes render inside a mono size="xs" Badge; the check excludes only undefined, null and "", so numeric 0 renders as a badge.',
  "demo.docsC.cpBehGateFormDialog":
    'ClarifyGate renders FormDialog open={open && ask !== null} with localized clarify title, optional intro description and skip/confirm labels. FormDialog leaves Modal dismissible, so Escape and scrim clicks both call skip and emit onSubmit?.(null). The cancel button is type="button" so skipping never triggers form submit. With initial open=false or ask=null no dialog DOM mounts; after closing, a fading inert dialog stays up to 150ms.',
  "demo.docsC.cpBehNullOnEmptyConfirm":
    'On submit, ClarifyGate builds localized per-question lines (joining options, falling back to t("ai_clarify_none"), plus non-blank notes) and emits onSubmit?.(hasInput ? lines.join("\\n") : null). Confirming with no selected options and an empty note therefore emits null, identical to Skip, so hosts cannot distinguish the two from the argument alone. Note-only submissions mark unanswered questions with the localized none label.',
  "demo.docsC.cpBehResetKey":
    'A ref lock blocks duplicate submit or skip within one open session and resets alongside picked and note state when open turns true or askKey changes. askKey combines intro with each question\'s q and options.join(","), excluding question.type, so changing only single/multi with identical text and options preserves current selections.',
  "demo.docsC.cpBehSelectionModes":
    'Each question group is a div with role="group" and aria-label={question.q} holding bare Buttons with aria-pressed and CHIP_OUTLINE states. Single mode clears to [] on re-click and replaces selection otherwise; multi mode toggles membership in click order. The note input is a single-line SearchBox (format="text", variant="field") with IME-safe submit, wrapped in a div to avoid nesting forms inside FormDialog.',
  "demo.docsC.cpBehSmallParts":
    'BodyRow and CopyValue are exported from /ai. BodyRow wraps children in a padded SURFACE_CELL div merging className. CopyValue requires value and host translator t, rendering full-precision monospace text (break-all, dir="auto") beside a CopyButton with feedback="toast" and label t("copy"), so pass a translator where "copy" resolves to a localized Copy label.',
  "demo.docsC.cpBehSourceFaviconCollision":
    "The public SourceFavicon exported from /ai lives in rowBase.tsx and requires src and host strings, with no className or size prop. It delegates to Favicon (iconSize 14), so empty src falls back to the host glyph and broken URLs use Favicon's fallback chain. AiSearchSources.tsx has a separate unexported local SourceFavicon taking { source }; pass src and host to the public component.",
  "demo.docsC.cpBehSourcesVsSkeleton":
    'AiSearchSourcesSkeleton renders an aria-busy section with header, three filter chips and four card skeletons. AiSearchSources takes sources, cited (Set<number>), expanded, onToggleExpanded and optional locateN, answers, onFilter, and returns null for empty sources. Filter chips start on "cited" and widen to "all" when that filter is empty or hides locateN, calling onFilter before switching. CapList caps rows at 4; cards expose data-ai-cited and data-ai-n, with answer sources rendered as compact DirectAnswerCard.',
  "demo.docsC.cpInherit":
    "ClarifyGateProps exported from /ai has only ask, open and onSubmit (no className or labels override). Title, skip and confirm strings come from package i18n keys ai_clarify_title, ai_clarify_skip and ai_clarify_confirm.",
  "demo.docsC.cpMatChip":
    "CHIP_OUTLINE with CHIP_OUTLINE_IDLE / CHIP_OUTLINE_ACTIVE gives rounded pill option buttons with clear selected border/fill states and aria-pressed.",
  "demo.docsC.cpMatFragNote":
    "From /styles: CHIP_OUTLINE geometry pairs with CHIP_OUTLINE_ACTIVE (accent border and soft ground) or CHIP_OUTLINE_IDLE (hairline neutral) for choice buttons, while SURFACE_CELL supplies bordered bg-surface containers. Compose states rather than hand-rolling chip borders.",
  "demo.docsC.cpMatModal":
    "ClarifyGate inherits FormDialog -> Modal's bg-paper MODAL_PANEL with paper-optics and INPUT field-optics on its SearchBox note field.",
  "demo.docsC.cpMatSummary":
    "Question options use CHIP_OUTLINE pills on the paper dialog and evidence cells use SURFACE_CELL (bordered bg-surface). The dialog itself sits on FormDialog's opaque MODAL_PANEL, keeping glass away from reading content.",
  "demo.docsC.cpMatSurfaceCell":
    'SURFACE_CELL = "rounded-field border border-line bg-surface" — shared by BodyRow, CopyValue and DirectoryGrid cells for consistent surface-tier grouping.',
  "demo.docsC.cpPropAsk":
    'Clarification payload { intro, questions } or null when not waiting (AiAskQuestion has q, type "single" or "multi", options). Reset ask to null rather than only closing open when a gate resolves.',
  "demo.docsC.cpPropOnSubmit":
    "Optional callback receiving the formatted answer text on non-empty confirm, or null on Skip, Escape, scrim click or an empty confirm.",
  "demo.docsC.cpPropOpen":
    "Controlled flag forwarded to FormDialog as open={open && ask !== null}. Turning true from false resets the submit lock, picked options and note text.",
  "demo.docsC.cpVarAnswerValue":
    "Renders noul / choice / score decision objects — other payloads fall back to a raw JSON DebugPane.",
  "demo.docsC.cpVarGate":
    "Modal clarification step asking single- or multi-select questions plus a note, emitting one formatted transcript string or null for skip and empty confirm.",
  "demo.docsC.cpVarSmall": "BodyRow, CopyValue, DirectoryGrid (bodyParts.tsx) and public SourceFavicon (rowBase.tsx).",
  "demo.docsC.cpVarSources":
    "Pair AiSearchSourcesSkeleton during initial source loading with AiSearchSources once data arrives to keep rail height and filter chip placement steady.",
  "demo.docsC.cpWhen":
    "ClarifyGate pauses an AI run to collect single- or multi-choice answers (with optional notes) in a modal before continuing. When you need custom form fields or free layout rather than question groups, compose FormDialog directly.",
  "demo.docsC.csBehAboveOutsideForm":
    'above sits outside the inner form, suited to interactive queue trays whose buttons must not submit the composer. header sits inside the form above the editor, suited to attachment chips and context pills whose buttons should be type="button".',
  "demo.docsC.csBehBottomRowWrap":
    "Default bottom row container mt-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-2 splits into left toolbar (min-w-0 flex-1 basis-56) and right ms-auto shrink-0 cluster (status then actions) — at narrow widths the right cluster wraps together onto a clean second right-aligned row rather than staircase wrapping individual icons.",
  "demo.docsC.csBehDisabledScope":
    "disabled dims the shell and blocks its own form submit callback; it is not cloned onto slotted editors or buttons. A SendButton inside actions still fires onClick unless you also pass disabled to SendButton or guard inside onSend.",
  "demo.docsC.csBehFooterOverrideAll":
    'ComposerShell slots render in order: header (when truthy), editor row (children), error box (when non-nullish, with role="alert" for immediate screen-reader announcement), then either footer or the default toolbar/status/actions bottom row. Passing footer replaces the entire default row, so put custom controls inside footer if you need them alongside it.',
  "demo.docsC.csBehFormVsDiv":
    "ComposerShell renders a p-3 form when onSubmit is provided (adding opacity-60 when disabled and preventing default submit, calling onSubmit() only when !disabled), otherwise a div with the same padding. Single-line inputs and submit buttons trigger native form submission; multiline Textarea inserts newlines on Enter unless your onKeyDown prevents default and submits with an IME guard.",
  "demo.docsC.csInherit":
    "ComposerShellProps on /chat exposes its declared props only, with no HTMLAttributes spread or ref (no id or aria-label prop on the card). Import ComposerShell from /chat rather than the root entry.",
  "demo.docsC.csPropAbove":
    "Docked tray content rendered inside the card top but outside the inner form/div. Buttons inside above never trigger composer form submit or nest forms (suited to queue trays).",
  "demo.docsC.csPropActions":
    "Right send/stop slot (typically SendButton) placed at the end of the right cluster. Omitted from rendering when footer !== undefined.",
  "demo.docsC.csPropChildren":
    'Editor slot rendered in <div className="flex min-w-0 items-end gap-2"> — compose a real field engine such as Textarea (as in our example), SearchBox or a TipTapEditor surface with aria-label. In the default bottom bar below it, ComposerShell arranges two toolbar groups: the left toolbar group (flex-1 basis-56 wrapping row of toolbar controls) and the right cluster grouping status then actions (send/stop stamps); passing footer (!== undefined) replaces that whole toolbar/status/actions row with your custom footer bar.',
  "demo.docsC.csPropClassName":
    "className merges on the outer card div after its paper surface, focus-within accent border and elevation classes. Outer overflow stays visible by design so slash and mention menus are not clipped.",
  "demo.docsC.csPropDisabled":
    "Adds opacity-60 to both the outer card and inner form/div and blocks the shell's own onSubmit callback. Slotted editors and action buttons are not disabled automatically, so pass disabled to Textarea and SendButton yourself.",
  "demo.docsC.csPropError":
    'Renders in a role="alert" danger text box below the editor row whenever error is neither undefined nor null (an empty string still renders the alert box).',
  "demo.docsC.csPropFooter":
    "Full bottom-row override gated by footer !== undefined: even null or false suppresses toolbar, status and actions together. Leave undefined to render the default bottom row.",
  "demo.docsC.csPropHeader":
    'Optional slot above the editor row for attachment strips (such as ChatAttachments density="composer") or context chips.',
  "demo.docsC.csPropInvalid":
    "Switches outer border and focus-within border classes to danger. Purely visual: does not set aria-invalid on slotted editors, so wire that on your field yourself.",
  "demo.docsC.csPropOnSubmit":
    "Zero-argument callback. Passing a function renders a form that prevents default and calls it unless disabled; omitting it renders a div, avoiding nested forms inside an outer form.",
  "demo.docsC.csPropStatus":
    "Compact context slot (such as a ContextMeter or model hint) placed inside the right-aligned ms-auto cluster immediately before actions, rather than under toolbar. Not rendered when footer is provided.",
  "demo.docsC.csPropToolbar":
    "Left slot of the default bottom row in a flex-1, min-width-0, wrapping row for compact controls. Omitted when footer !== undefined.",
  "demo.docsC.dataBarsExVariantsTitle": "One dataset across line, area and bars",
  "demo.docsC.dataBarsExVariantsWhy":
    "Uses a 0–1 series across all three Sparkline variants so you can compare the shared 0..1 domain of line/area against the stretched 0–1 bars scale.",
  "demo.docsC.deckViewBehCitationsAndPrint":
    'On screen, click delegation on .deck-canvas intercepts a[href^="#ref-"] anchors, parses positive integer n and calls onCite(n) directly without filtering by meta. Print wiring mounts only when settled: clicking switches to stacked mode via flushSync, builds a local citation map from meta n values, renumbers cloned chips to contiguous [1..N] with local anchors, and calls printDocument (wordmark false, paper "deck", cited sources). Screen numbers stay global while print uses local numbering.',
  "demo.docsC.deckViewBehFallback":
    "If Marp compilation fails, DeckView falls back to MarkdownAnswer (galleries=[] and citeToLinks applied to the title joined with non-empty section texts), passing meta, onCite and settled so readers still get readable markdown and working global citations.",
  "demo.docsC.deckViewBehPropsAndCompile":
    'DeckView takes outline, required sections record, meta, required onCite, settled and optional fileTag, brand (outline type via DeckViewProps["outline"]). Pass raw [n] markdown: it runs deckCompileSource then citeToLinks, prepends a cover slide, compiles every non-empty section in outline order, and lazy-loads Marp and KaTeX CSS. Recompiles are debounced 350ms while unsettled and immediate once settled; player chrome covers paging, notes, fullscreen and print.',
  "demo.docsC.docViewBehPropsAndRawMd":
    "DocumentView requires run (runNo, non-null outline with sections, required galleries array and optional sections/sectionThink maps — narrow AiSearchRun.outline before passing), meta, onCite (required) and settled, with optional stamp (ms epoch). It wraps sections in ReportPaper (stamp converted to local YYYY-MM-DD). Pass raw [n] markdown in run.sections because DocumentView calls citeToLinks itself.",
  "demo.docsC.docViewBehSectionStates":
    'Sections render in outline order with anchor id zjs-report-<runNo>-<id>. Pending sections with no text return null, and the exact failed placeholder "*Section generation failed upstream*" is treated as empty. Headers show a two-digit index, h2 title, Spinner while liveWriting (writing and !settled) or danger icon when failed. Each MarkdownAnswer gets settled when document or section is done/failed; a 3-line Skeleton shows only when liveWriting with empty body and thinking.',
  "demo.docsC.docViewBehThinkFold":
    'SectionThink renders when run.sectionThink?.[section.id] has non-blank text. Its META_TOGGLE label is t("ai_thinking") with SHIMMER_TEXT only while liveWriting with no body text and motion allowed, switching to t("chat.thought") once text exists or the run settles. The fold starts open while active (unless toggled manually), and ThinkPane applies citeToLinks so thinking citations link too.',
  "demo.docsC.dockBehAriaSwitch":
    "ActionDock items set aria-expanded={item.expanded} and aria-pressed only when expanded is undefined (then equal to active). Passing expanded={false} still selects disclosure mode (aria-expanded=false, no aria-pressed); omit expanded to get toggle-button aria-pressed semantics.",
  "demo.docsC.dockBehGroupNotToolbar":
    'Root is <div role="group" aria-label={label}> — deliberately NOT role="toolbar" or role="tablist": there is no arrow-key roving tabindex, no aria-orientation and no aria-current. Standard Tab moves between item buttons.',
  "demo.docsC.dockBehHostToggle":
    "Because onSelect fires unconditionally with key, toggle-off behavior must be implemented in host onSelect (e.g. setKey(cur => cur === key ? null : key)) — as shown in Playground and the example below.",
  "demo.docsC.dockBehItemChrome":
    'Each ActionDock item is a Button variant="bare" with ACTION_DOCK_ITEM and state colors: the icon sits in an aria-hidden wrapper sizing direct svg children to 20px, and the label truncates at text-control size (13px).',
  "demo.docsC.dockBehVisualToneSplit":
    "Visual tone is driven solely by active = item.key === activeKey, NOT by item.expanded. A disclosure item with expanded={true} but mismatched activeKey gets aria-expanded=true yet idle text-ink-2 colors — keep activeKey in sync with expanded in host state.",
  "demo.docsC.dockExMixTitle": "Mixed toggle and disclosure items in one dock",
  "demo.docsC.dockExMixWhy":
    "Shows both ARIA contracts side by side and keeps activeKey synced for the disclosure item so its active tone appears when its panel opens.",
  "demo.docsC.dockInherit":
    "ActionDockProps has no HTMLAttributes base or ref, accepting only items, activeKey, onSelect, label and className. Item buttons take accessible names from their visible label text.",
  "demo.docsC.dockMatFragNote":
    "ACTION_DOCK (from /styles) lays out items in an evenly spaced flex row, and ACTION_DOCK_ITEM defines the min-h-12 flex-1 icon-over-label cell with PRESS physics already included, leaving active and idle colors to the component.",
  "demo.docsC.dockMatItem":
    "ACTION_DOCK_ITEM defines a 48px-min-height flex-1 column cell with icon above 13px label, rounded-field corners and built-in PRESS scale physics. State colors layer on top.",
  "demo.docsC.dockMatShell":
    'ACTION_DOCK = "flex items-center gap-1 px-2 py-1.5" — single horizontal row with 4px gaps and small vertical inset; items flex-1 to share available width.',
  "demo.docsC.dockMatSummary":
    "ActionDock paints no shell of its own: it is an unpainted flex strip whose cells carry rounded-field active or hover fills and press feedback. The hosting bar supplies any border, paper or glass container.",
  "demo.docsC.dockMatTone":
    "Active items paint bg-accent-soft with text-accent; idle items keep text-ink-2 over hover surface-2. Pure token pairs preserve contrast across light, dark and black tiers.",
  "demo.docsC.dockPropActiveKey":
    "Controlled active item key matched strictly against item.key. undefined or null leaves every item unhighlighted.",
  "demo.docsC.dockPropClassName":
    'Merged on the root role="group" div after ACTION_DOCK track classes; equal item widths come from each cell\'s flex-1.',
  "demo.docsC.dockPropItems":
    "Item descriptors requiring key, label and icon on every entry, plus optional expanded (see aria contract). An empty array renders an empty group container.",
  "demo.docsC.dockPropLabel":
    'Required accessible group label set as aria-label on the root role="group" div (e.g. "Canvas tools"). Not rendered visually.',
  "demo.docsC.dockPropOnSelect":
    "Called with item.key on every click. ActionDock never mutates activeKey itself, so the host decides whether re-selecting toggles off to null.",
  "demo.docsC.dockVarActiveKey":
    "Item whose key strictly equals activeKey receives the accent-soft active tone. Sync it with open panel state so disclosure visuals and aria-expanded agree.",
  "demo.docsC.dockVarDisclosure":
    "Setting expanded to any boolean (even false) switches the item to disclosure semantics: aria-expanded takes that boolean and aria-pressed is omitted.",
  "demo.docsC.dockVarToggle":
    "Leaving expanded undefined switches the item to toggle semantics with aria-pressed equal to activeKey === item.key. Host decides whether re-clicking clears activeKey.",
  "demo.docsC.dockWhen":
    "Compact icon-plus-label tool strips (viewer tools, editor modes, panel switchers). ActionDock is a button group rather than a tab bar: it emits onSelect(key) and leaves selection state to the host.",
  "demo.docsC.drawerBehDualMode":
    "Exact dual contract: presence = useExitPresence(open ?? true); render = open !== undefined ? presence.render : true; isClosing = Boolean(closing) || (open !== undefined && presence.closing). Supplying both open and closing ORs the closing flags together.",
  "demo.docsC.drawerBehFocusLock":
    "useDialogFocus(active) focuses the header X via data-dialog-close on activation, traps Tab while active, and conditionally restores prior focus. useScrollLock(active) releases body scroll during exit.",
  "demo.docsC.drawerBehHeaderX":
    "Escape uses the shared stack with escapeEnabled: true and onEscape only when dismissible (so non-dismissible drawers swallow Escape). Scrim ignores clicks while closing; header X always calls onClose.",
  "demo.docsC.drawerBehInPlace":
    "Drawer does NOT call createPortal — its wrapper renders fixed inset-0 z-60 where the component sits in the React tree. Keep it outside transformed/filtered ancestors (which create fixed-position containing blocks) or mount near root.",
  "demo.docsC.drawerBehNestedModal":
    "Drawer carries data-zjs-overlay-panel and provides OverlayPanelContext, so a nested Modal portals inside the drawer with absolute MODAL_SCRIM_PANEL scrim centered on the drawer. Popovers inside Drawer still portal to body unless you pass a container.",
  "demo.docsC.drawerExDisTitle": "Non-dismissible Escape/scrim, live header X",
  "demo.docsC.drawerExDisWhy":
    "Makes the dismissible caveat visible and interactive: Escape and outside scrim clicks do nothing, whereas the header X and the explicit body button both close cleanly.",
  "demo.docsC.drawerExOpenTitle": "Controlled open with built-in exit",
  "demo.docsC.drawerExOpenWhy":
    "Shows the modern one-state integration: pass open and onClose without a host useExitPresence hook. The drawer plays animate-slide-out-inline itself before leaving the DOM.",
  "demo.docsC.drawerInherit":
    "DrawerProps declares className, label, closeLabel, title and ref (panel div) without HTMLAttributes inheritance. Place id, data-* and inline styles on an inner wrapper.",
  "demo.docsC.drawerPropChildren":
    "Rendered inside the drawer's built-in flex-1 overflow-y-auto body with horizontal padding below the fixed header. Avoid adding a second full-height scroll container.",
  "demo.docsC.drawerPropClassName":
    "Merged on the inner panel after default max-w-3xl bg-bg surface classes. Use it to override width (for example max-w-md); positioning stays inset-y-0 end-0.",
  "demo.docsC.drawerPropCloseLabel":
    "Label for the header close IconButton; defaults to the built-in misc.close catalog string.",
  "demo.docsC.drawerPropClosing":
    "Host-driven exit flag ORed with internal presence closing when open is controlled, switching to slide-out animation and inert on the panel.",
  "demo.docsC.drawerPropDismissible":
    "Gates Escape and scrim-click dismissal only. The header close button stays visible and active, so guard mandatory flows inside onClose if needed.",
  "demo.docsC.drawerPropLabel":
    'aria-label on the inner role="dialog" panel, resolving to label ?? title. Omit when the visible title already names the panel clearly.',
  "demo.docsC.drawerPropOnClose":
    "Fired by the always-visible header close button, Escape (when dismissible) and scrim click (when dismissible). Host is responsible for updating open or closing.",
  "demo.docsC.drawerPropOpen":
    "When defined, enables self-managed presence via useExitPresence(open ?? true). Omit only for legacy host-managed mounting with closing.",
  "demo.docsC.drawerPropRef":
    'Ref to the inner role="dialog" panel div. Attached through a callback that also tracks Drawer focus and overlay-panel context, cleaning up with null.',
  "demo.docsC.drawerPropTitle":
    "Rendered as the serif h2 header title and used as the default aria-label of the dialog panel when label is omitted.",
  "demo.docsC.drawerVarControlled":
    "Pass open to let Drawer manage its own 150ms exit presence: host flips open to false and Drawer unmounts after sliding out. Preferred for new code.",
  "demo.docsC.drawerVarLegacy":
    "Leave open undefined and conditionally mount Drawer from host useExitPresence(open, 260) passing closing. Host keeps Drawer mounted until its slide-out window ends.",
  "demo.docsC.drawerVarNonDismiss":
    "Disables Escape and scrim click only; the header close button always renders and still calls onClose. Guard inside onClose for flows that must not close early.",
  "demo.docsC.drawerVarWidth":
    "Default panel cap is max-w-3xl (48rem). Override width with className (such as max-w-md) which cn merges after the default max-width utility.",
  "demo.docsC.drawerWhen":
    "End-docked side panels (filters, inspectors, carts, detail rails) sliding in over the page while keeping context visible. Unlike Modal, Drawer also supports a legacy host-mounted closing-prop mode.",
  "demo.docsC.footerBehGroundTrack":
    "Outer band is flat bg-bg (page ground) with top hairline and safe-area bottom padding; inner track is MEASURE py-8 text-center text-xs text-ink-3 — intentionally no paper-optics or glass.",
  "demo.docsC.footerBehNullContrast":
    "Contrast the two nulls: <Footer copyright={null} /> renders an empty band (footer element + inner div.py-8), whereas AppShell omits <Footer> altogether when !fullBleed && footer == null && footerCopyright === null.",
  "demo.docsC.footerBehYearClock":
    "Year comes from local client clock new Date().getFullYear() inside <p suppressHydrationWarning> — suppressHydrationWarning guards an SSR/client year-boundary mismatch without changing markup structure.",
  "demo.docsC.footerExChildrenTitle": "Custom footer body via children",
  "demo.docsC.footerExChildrenWhy":
    "Replaces the copyright paragraph with an inline nav/meta row while keeping the standard MEASURE track and center alignment.",
  "demo.docsC.footerExNullTitle": "Null copyright empty hairline band",
  "demo.docsC.footerExNullWhy":
    "Shows the real standalone Footer copyright={null} output (band and py-8 wrapper remain, text line omitted).",
  "demo.docsC.footerInherit":
    "FooterProps declares only copyright, children and className, with no HTMLAttributes spread, id or ref pass-through.",
  "demo.docsC.footerMatFragNote":
    "MEASURE (from /styles, mx-auto w-full max-w-7xl px-4) centers Footer's inner track on the shared page measure so left and right edges line up with NavBar and PageFrame.",
  "demo.docsC.footerMatGround":
    "Flat bg-bg keeps footer visually subordinate to cards and paper sheets above; pb-[env(safe-area-inset-bottom)] prevents iOS home-indicator overlap.",
  "demo.docsC.footerMatMeasure":
    'MEASURE = "mx-auto w-full max-w-7xl px-4" (80rem cap, 16px gutters) shared byte-identically with PageFrame and NavBar inner tracks.',
  "demo.docsC.footerMatSummary":
    "Footer belongs to the quiet page ground rather than elevated cards: hairline separation, flat background and MEASURE edge alignment.",
  "demo.docsC.footerPropChildren":
    "Replaces the copyright line inside the centered MEASURE inner div, inheriting its text-xs muted defaults unless overridden.",
  "demo.docsC.footerPropClassName":
    "Merged onto the outer footer element (after border-t, bg-bg and safe-area bottom padding), not onto the inner content track.",
  "demo.docsC.footerPropCopyright":
    "Holder name interpolated into © {year} {copyright}. Passing null hides only the copyright paragraph; children always replaces that line.",
  "demo.docsC.footerVarChildren":
    "Pass children to replace the copyright paragraph with custom footer content such as links or locale switchers; copyright is ignored whenever children is non-nullish.",
  "demo.docsC.footerVarDefault":
    "Without props renders a centered © {year} Zhijie Online line inside the hairline band, inheriting the default copyright holder.",
  "demo.docsC.footerVarHolder": 'Pass copyright="Acme" to keep the © {year} prefix and replace only the holder name.',
  "demo.docsC.footerVarNull":
    "Passing copyright={null} without children still renders the empty hairline band and its padding. Pass footerCopyright={null} to AppShell instead to omit the band entirely.",
  "demo.docsC.footerWhen":
    "Standard bottom hairline band of an AppShell or standalone page, aligning inner content to the same MEASURE track (max-w-7xl px-4) used by NavBar and PageFrame.",
  "demo.docsC.formBehCallbackNoEvent":
    "Because onSubmit receives no event, call async submit logic directly from state. Also note native HTML required/pattern constraints on Input only block submission when submitted through native browser validation paths (Submit button or implicit Enter).",
  "demo.docsC.formBehDismissDuringBusy":
    "Important behavior: inner Modal gets dismissible default true and onClose={onCancel} unconditionally. So while busy is true, Escape and scrim mousedown STILL call onCancel and the Cancel button stays enabled. If closing mid-request must be prevented, guard inside your onCancel (e.g. if (busy) return) or own cancellation in the host.",
  "demo.docsC.formBehFieldsEditable":
    "FormDialog keeps input fields editable while busy and locks only submission. Snapshot field values before starting async work if edits made during the in-flight request must not affect your pending submission.",
  "demo.docsC.formBehInitialFocus":
    "Modal mounts with showClose=false so there is no [data-dialog-close]: useDialogFocus focuses the dialog panel itself initially. A child Input with autoFocus will override that because useDialogFocus checks dialog.contains(document.activeElement).",
  "demo.docsC.formBehNativeForm":
    'Submits via a real <form className="p-5" onSubmit={submit}> using browser native implicit submission — no custom Enter keydown listener. Enter inside native Input/Textarea submits according to browser rules, while contenteditable TipTap fields follow their own key handling and do not implicitly submit.',
  "demo.docsC.formExBusyTitle": "Busy submit lock with live Cancel & Escape",
  "demo.docsC.formExBusyWhy":
    "Puts a busy Switch inside the dialog so you can toggle busy while open and observe submit locking while fields and onCancel remain interactive.",
  "demo.docsC.formInherit":
    "FormDialogProps has no HTMLAttributes spread or ref: onSubmit is a custom () => void callback rather than React's form event handler, and name, method or action are not forwarded.",
  "demo.docsC.formPropBusy":
    "Disables the submit button and blocks its submit handler. Inputs, Cancel button, Escape and scrim dismissal remain active.",
  "demo.docsC.formPropCancelLabel":
    'Label for the leading ghost Cancel button. Rendered as type="button" so clicking it never submits the form.',
  "demo.docsC.formPropChildren":
    "Form fields stacked with vertical spacing above the footer. Compose Field for label, hint and error association with Input, Select or Textarea.",
  "demo.docsC.formPropClassName":
    'Passed to Modal via cn("max-w-md", className), so passing max-w-xl or max-w-lg overrides the default 28rem width cap.',
  "demo.docsC.formPropDescription":
    "Optional helper text explaining the form's purpose or constraints above the fields.",
  "demo.docsC.formPropOnCancel":
    "Close-request callback wired to Cancel, Escape and scrim click. Not blocked by busy, so guard inside it if mid-request closing is disallowed.",
  "demo.docsC.formPropOnSubmit":
    "Zero-argument callback called after preventDefault and a !busy check. Receives no FormEvent; read values from host controlled state or refs.",
  "demo.docsC.formPropOpen":
    "Forwarded to inner Modal open state. Close by setting open to false once async work settles (or immediately for optimistic updates).",
  "demo.docsC.formPropSubmitLabel": 'Label of the trailing type="submit" primary button, which is disabled while busy.',
  "demo.docsC.formPropTitle": "Rendered as an h3 heading inside the form body and passed to Modal as aria-label.",
  "demo.docsC.formVarBusy":
    "While busy is true, the submit button is disabled and the submit handler returns early, blocking both repeated clicks and programmatic requestSubmit() calls.",
  "demo.docsC.formVarCallbacks":
    "Zero-argument callbacks: onSubmit runs on form submit (button click or Enter in fields), while onCancel runs on Cancel, Escape or scrim click.",
  "demo.docsC.formVarDescription":
    "Optional plain-text helper paragraph between title and fields (text-sm muted), for stating constraints such as naming rules or impact.",
  "demo.docsC.formVarFields":
    "Children sit in a spaced vertical stack with no fieldset disabled wrapper, so controlled fields stay editable while busy.",
  "demo.docsC.formWhen":
    "Short modal forms (rename, metadata edit, small settings) needing native Enter submission and a single submit/cancel footer built from Modal and a native form. For long multi-step flows choose a full page or Drawer.",
  "demo.docsC.frameBehAlignment":
    'Exact align logic: !aside -> (width === "full" ? "" : "mx-auto"); with aside -> asideSide === "end" ? "ml-auto" : "". Base wrapper is flex flex-col gap-10 pb-20 pt-8 lg:flex-row.',
  "demo.docsC.frameBehMeasureNotFrame":
    "PageFrame uses MEASURE = max-w-7xl px-4 (80rem cap), NOT FRAME. FRAME fragment (max-w-[var(--frame-measure)] px-4) is an opt-in wider dashboard/tool frame where --frame-measure is min(240rem, calc(100vw / var(--phi) + 80rem / var(--phi) / var(--phi))) — do not mix MEASURE chrome with FRAME body expecting 0px edge delta.",
  "demo.docsC.frameBehNavBarCenter":
    'Pairs with layout NavBar whose inner row sits on MEASURE at h-14. NavBar centerClass defaults to "hidden md:block" and replaces that class list rather than merging with it.',
  "demo.docsC.frameBehNestedRule":
    'NESTED_MEASURE on PageFrame is "[.zj-page-frame-body_>&]:px-0 [.zj-page-frame-body_>&]:pt-4 [.zj-page-frame-body_>&]:pb-8": a PageFrame rendered as a DIRECT DOM child of another PageFrame\'s .zj-page-frame-body drops its own px-4 gutters and gets tighter vertical padding automatically.',
  "demo.docsC.frameBehRailBreakpoints":
    'Rail outer classes: RAIL_ASIDE = "hidden w-72 shrink-0 lg:block" plus "lg:w-60 xl:w-72" — hidden below 1024px, 15rem (240px) at lg–xl, 18rem (288px) at xl+. Sticky top is calc(4.5rem + env(safe-area-inset-top)); inner scroll cap is calc(100dvh - 6rem - env(safe-area-inset-top)).',
  "demo.docsC.frameExCapTitle": "Outer full track with inner reading cap",
  "demo.docsC.frameExCapWhy":
    "Demonstrates mainClassName narrowing the inner text column independently of the outer flex track (and avoids a 240px rail inside a half-width doc card).",
  "demo.docsC.frameInherit":
    "PageFrameProps is a closed interface with no HTMLAttributes spread or ref; only its declared layout props are accepted.",
  "demo.docsC.frameMatFragNote":
    "From /styles: MEASURE centers the outer track at max-w-7xl, RAIL_ASIDE hides sidebars below lg and fixes width at w-72, and RAIL_STICKY sticks rails below the 4.5rem top offset plus safe-area inset.",
  "demo.docsC.frameMatFrame":
    "PageFrame builds its outer track on MEASURE (max-w-7xl) plus inner body width caps rather than the FRAME fragment (--frame-measure), keeping reading columns predictable alongside rails.",
  "demo.docsC.frameMatMeasure":
    "MEASURE aligns PageFrame's outer gutters (px-4, max-w-7xl mx-auto) with NavBar and Footer so left/right content edges match within 0px.",
  "demo.docsC.frameMatRail":
    'RAIL_ASIDE = "hidden w-72 shrink-0 lg:block" — phone and tablet portrait readers see main column only (navigation belongs in AppShell\'s mobile sheet).',
  "demo.docsC.frameMatSticky":
    'RAIL_STICKY = "sticky top-[calc(4.5rem+env(safe-area-inset-top))]" — clears the 56px bar plus extra breathing room below it.',
  "demo.docsC.frameMatSummary":
    "PageFrame itself paints no card background — it is pure measure/rail geometry on bg-bg so cards, prose and media inside choose their own material layer.",
  "demo.docsC.framePropAside":
    "Optional rail content. Omitted entirely when falsy; when present it renders as a rail column hidden below lg.",
  "demo.docsC.framePropAsideSide":
    'Side where the rail docks: "start" for navigation rails and "end" for TableOfContents or metadata rails.',
  "demo.docsC.framePropChildren":
    "Main column content placed in the flex-1 min-w-0 body wrapper, ideal for prose or Reader compositions.",
  "demo.docsC.framePropClassName":
    "Merged on the outer MEASURE flex wrapper. Use it for padding or gap overrides without affecting inner body width caps.",
  "demo.docsC.framePropMainClassName":
    "Merged on the inner body element after width cap and alignment classes, handy for max-w-[72ch] reading measure or horizontal padding.",
  "demo.docsC.framePropSticky":
    "Makes the rail sticky below the header with its own constrained-height scroll track, so rail children need no extra sticky wrappers.",
  "demo.docsC.framePropWidth":
    "Caps only the inner body column (max-w-3xl for reading, max-w-6xl for wide, uncapped for full); the outer MEASURE wrapper always stays max-w-7xl.",
  "demo.docsC.frameVarAsideSide":
    '"start" places the rail before main in DOM and left-aligns bounded content; "end" places main first and adds ml-auto so bounded text sits beside an end TOC rail.',
  "demo.docsC.frameVarMainClass":
    "Merged on the inner body element after its width cap. Narrowing with max-w-[72ch] keeps the outer flex track extended to meet the rail.",
  "demo.docsC.frameVarSticky":
    "Pins the rail below the header with its own max-height and internal vertical scrolling. Pass sticky={false} for a static rail in short sidebars.",
  "demo.docsC.frameVarWidth":
    "Body width cap only: reading maps to max-w-3xl, wide to max-w-6xl and full removes max-width so the body fills the available flex track.",
  "demo.docsC.frameWhen":
    "Placing a bounded body (reading, wide or full width) beside an optional start or end rail on the shared MEASURE track. Because NavBar and Footer share MEASURE edges, the whole page aligns to one grid.",
  "demo.docsC.galleryBehBuiltInViewer":
    "AnswerGallery manages its own preview state and mounts LightboxViewer inline (native dialog top layer, no portal and no #image-viewer hash change) with all gallery items mapped to img items. The viewer opens at the clicked tile's array index rather than item.n. Clicking opens the viewer only when the tile contains a loaded img element, so failed-image placeholders stay closed.",
  "demo.docsC.galleryBehItemAndCallback":
    'AnswerGallery takes inline { gallery: AiSearchGallery[]; onCite? } where each item has required url, n and title, returning null when gallery is empty. onCite receives item.n (global citation number), not the array index. Tiles render Image (referrerPolicy="no-referrer") with a corner Citation n={item.n}; without onCite the Citation has no link or preview and renders as a passive chip.',
  "demo.docsC.gaugeExUnitTitle": "Custom unit captions and tick counts",
  "demo.docsC.gaugeExUnitWhy":
    "Adds unit context to the caption and varies ticks (8 -> 9 marks, 5 -> 6 marks) beyond the Playground's default 10 ticks.",
  "demo.docsC.imgGridBehCaptions":
    "Bottom title caption sits on a scrim gradient over each tile: revealed on fine-pointer hover and focus-within, and always visible on coarse touch pointers. Truncates title_text to two lines.",
  "demo.docsC.imgGridBehContainerGrid":
    'Outer wrapper div className is literally layout === "strip" ? STRIP_SCROLLER : "@container" — in grid mode the outer div has the exact single class "@container" (no cn() merge and no className prop on ImageResultsGridProps), and @container sits on this outer wrapper rather than the grid itself. Inner grid classes: grid grid-cols-2 gap-2 with @[27rem]:grid-cols-3, @[40rem]:grid-cols-4, @[48rem]:grid-cols-5 and @5xl:grid-cols-6. Tiles are borderless Button variant="bare" aspect-[7/5] rounded-xl bg-surface-2 w-full; first 4 images get loading="eager" fetchPriority="high", the rest loading="lazy"; broken images fall back to ImageOff icon.',
  "demo.docsC.imgGridBehFailedCount":
    'ImageResultsGrid aggregates unique failed tile keys; once the count reaches 3 or more it renders one muted summary line t("images_thumbs_failed", { n: failedCount }) above the grid, surfacing a broken image source once instead of leaving unexplained empty tiles.',
  "demo.docsC.imgGridBehFilterFirst":
    'ImageResultsGrid first filters results to entries with template === "images" or a thumbnail_src or img_src. Tile clicks set openIndex within that filtered array and pass the same filtered list to ImageLightbox, keeping viewer indices aligned even if non-image results were mixed in. Thumbnails use thumbnail_src or img_src, and tile buttons carry data-ai-url={result.url}.',
  "demo.docsC.imgGridBehInternalDesk":
    'Clicking a tile sets openIndex; useExitPresence keeps lastIndex during the 150ms fade-out, and ImageLightbox portals to document.body with filtered results, viewIndex, closing, onClose and onNavigate. ImageLightbox takes results, index, onClose, onNavigate and optional closing (no open or labels props) and calls useHashDismiss("image-viewer"), which writes #image-viewer into location.hash (mind hash-routed SPAs). External links follow ResultsSettingsProvider resultsOnNewTab (default false).',
  "demo.docsC.imgGridBehStrip":
    "Strip layout uses STRIP_SCROLLER (overflow-x-auto pb-2 plus SCROLLBAR_NONE) around STRIP_TRACK (flex w-max max-w-none flex-nowrap items-stretch gap-3 overflow-visible pb-1), with each tile wrapped in w-44 shrink-0 (176px fixed width, same 7/5 tile aspect). Horizontal scrolling is contained inside the strip so page scrollWidth is unaffected.",
  "demo.docsC.imgGridExStripTitle": 'layout="strip" horizontal rail',
  "demo.docsC.imgGridExStripWhy":
    'Renders layout="strip" with compact inline image ResultItems, mounted closed so #image-viewer hash stays untouched until a user clicks a tile to open the built-in desk viewer.',
  "demo.docsC.imgGridInherit":
    "Exported ImageResultsGridProps has only results and layout (no className, onOpen, onClose or labels). Lightbox labels come from package useZjT() and new-tab links from optional ResultsSettingsProvider.",
  "demo.docsC.imgGridMatFragNote":
    "SCROLLBAR_NONE (from /styles) hides scrollbar gutters via scrollbar-width and webkit pseudo rules while keeping touch scrolling. ImageResultsGrid composes it into STRIP_SCROLLER so horizontal strips do not show a track gutter.",
  "demo.docsC.imgGridMatScrim":
    "Caption gradient uses dark over-media scrim with text-white text (sanctioned over-media exemption — stays legible on bright photos in light theme too).",
  "demo.docsC.imgGridMatStrip":
    "SCROLLBAR_NONE hides strip horizontal scrollbar appearance while keeping native touch/trackpad scrolling active.",
  "demo.docsC.imgGridMatSummary":
    "Tiles rest on bg-surface-2 rounded-xl grounds with scrim-backed white captions over imagery. The built-in lightbox desk itself follows theme tokens (bg-bg desk, bg-surface bars) rather than forced black.",
  "demo.docsC.imgGridMatTile":
    "Tiles use borderless bg-surface-2 rounded-xl aspect-[7/5] with object-cover thumbnails and ImageOff error placeholder.",
  "demo.docsC.imgGridPropLayout":
    "Chooses between container-query grid and horizontal strip. Purely controlled layout geometry with no built-in switcher button.",
  "demo.docsC.imgGridPropResults":
    "Mutable ResultItem[] array (spread readonly arrays first). Entries are filtered to image-bearing results before indexing; provide valid thumbnail_src or img_src URLs.",
  "demo.docsC.imgGridVarGrid": "Default responsive grid with @container queries (2 -> 3 -> 4 -> 5 -> 6 columns).",
  "demo.docsC.imgGridVarLightbox":
    "Built-in portal-mounted ImageLightbox desk viewer with #image-viewer hash dismissal.",
  "demo.docsC.imgGridVarStrip": "Horizontal scrolling strip of fixed 176px (w-44) tiles with hidden scrollbars.",
  "demo.docsC.imgGridWhen":
    "Image vertical results laid out in a responsive container-query grid or horizontal strip with a built-in results-domain ImageLightbox viewer, requiring no external open or index state.",
  "demo.docsC.infoBehClamp288":
    "Infobox body content (attributes dl, content_html, urls and related_topics) sits inside ClampReveal with previewPx 288 (INFOBOX_PREVIEW_PX) and localized expand/collapse labels. Its default scrim gradient is from-surface while the card uses bg-paper. The title and header image render above ClampReveal and stay always visible.",
  "demo.docsC.infoBehFiguresLightbox":
    'Infobox images open a single-item LightboxViewer on click rather than LightboxRoot or the #image-viewer hash. Attribute figures use fit="contain" with hideOnError so broken sources disappear cleanly while label and value text stay. The header image uses aspect-phi and swaps to an ImageOff icon block on error.',
  "demo.docsC.infoBehLinksAndSearch":
    'Infobox urls links spread newTabLinkProps(globals.results_on_new_tab): true adds target="_blank" rel="noopener noreferrer", false keeps same-tab with rel="noreferrer". ExternalLink icons mark third-party URLs. related_topics groups render headings with SuggestionChip buttons calling onSearch(suggestion) without reloading.',
  "demo.docsC.infoBehNoExampleReason":
    "Infobox body renders attribute rows in two forms: entries with image_src show an InfoboxFigure above an optional value line, while text-only attributes render a dt/dd row (dt capped at max-w-[40%] with full label in title). content_html renders with accent underlined links, and root data-ai-source is set from sourceKey when provided.",
  "demo.docsC.infoBehSelfFramed":
    "Infobox root is already a framed PAPER_CARD surface (bg-paper with paper-optics, border-line and p-3) topped by a serif text-xl title. Render it directly in rails rather than nesting inside another padded card.",
  "demo.docsC.infoBehWireRequired":
    "InfoboxData required strings: title, content_html, img_src. Attribute objects require { label, value, image_src, image_alt } all strings (empty string allowed — falsy image_src takes text-row branch). content_html is injected via dangerouslySetInnerHTML from trusted wire data.",
  "demo.docsC.infoInherit":
    "Infobox takes inline { infobox, globals, onSearch, sourceKey? } with no exported InfoboxProps alias, className or ref on /results. InfoboxImage and InfoboxFigure are file-local helpers not re-exported from the /results barrel.",
  "demo.docsC.infoMatFragNote":
    "PAPER_CARD (from /styles) pairs rounded-card and bg-paper with static paper-optics diffuse light and a soft shadow-card lift, without a border of its own (Infobox adds border-line). Use it for knowledge panels rather than interactive list cards.",
  "demo.docsC.infoMatPaper":
    'PAPER_CARD = "rounded-card bg-paper paper-optics shadow-card" from styles; Infobox adds border border-line p-3 on top for hairline definition.',
  "demo.docsC.infoMatPhi":
    "Header image frame uses aspect-phi so thumbnails keep the family golden ratio without crop stretch, with ImageOff fallback on load failure.",
  "demo.docsC.infoMatSummary":
    "Infobox is a knowledge content card, so it rides matte cotton PAPER_CARD with paper-optics diffuse light — not glass — and uses aspect-phi imagery inside.",
  "demo.docsC.infoPropGlobals":
    "Full GlobalData object; Infobox reads globals.results_on_new_tab at runtime to set link target and rel on external URLs.",
  "demo.docsC.infoPropInfobox":
    'Requires title, content_html and img_src strings (pass img_src="" if absent). Optional attributes items also require image_src and image_alt strings even when empty.',
  "demo.docsC.infoPropOnSearch":
    "Called with the suggestion text when a related-topic chip is clicked. Wire it to the host search action, as Infobox never navigates on its own.",
  "demo.docsC.infoPropSourceKey":
    "Optional string written to the root data-ai-source attribute for AI citation locate and highlight hooks.",
  "demo.docsC.infoVarAttrImages":
    "Attribute rows with attribute.image_src render figure thumbnails (hideOnError); plain attributes render label/value rows.",
  "demo.docsC.infoVarImage":
    "When infobox.img_src is non-empty, renders aspect-phi header image with ImageOff fallback; click opens single-item LightboxViewer.",
  "demo.docsC.infoVarLinksPills":
    "urls list uses ExternalLink icons and newTabLinkProps; related_topics groups render SuggestionChip buttons calling onSearch.",
  "demo.docsC.infoVarSourceKey":
    "Optional data-ai-source={sourceKey} marker on root for AI citation locate jumps (Sidebar passes infobox:<index>).",
  "demo.docsC.infoWhen":
    "Entity knowledge panels (person, place, topic) in a search sidebar or knowledge rail. Infobox already carries a paper-optics frame, built-in 288px ClampReveal and lightbox-enabled images.",
  "demo.docsC.lbDirectBehDeskContextAndLinks":
    'ImageLightbox takes { results, index, onClose, onNavigate, closing = false } with no open or labels props; labels come from package i18n. It returns null when results[index] is missing, navigates via onNavigate((index ± 1) % length) without internal index state, resets zoom on index change, supports horizontal swipes over 48px, and closes on Escape or browser Back. New-tab links follow useResultsSettings() (context default false); download links stay same-tab with rel="noreferrer".',
  "demo.docsC.lbDirectBehDeskHash":
    'ImageLightbox uses useHashDismiss("image-viewer"): on mount it sets #image-viewer into location.hash, closes when the hash moves away, and calls history.back() on dismiss if still present. Under a hash router (#/...), pre-push with history.pushState(null, "", "#image-viewer") first so setting the hash does not navigate away. Backdrop policy is "none": close via Escape, close button or back.',
  "demo.docsC.lbDirectMatFragNote":
    "GLASS_ICON_BTN (from /styles) is a 36px round strong-glass icon button with PRESS physics, sized for over-stage controls that need contrast without a heavy background. MONITOR_WELL and TILE_BADGE belong to monitor housings and result badges, not lightbox stage chrome.",
  "demo.docsC.lbDirectMatGlassDisc":
    'Floating prev and next buttons use IconButton variant="glass" (GLASS_ICON_BTN plus glass-disc-sheen): strong glass discs with accent hover rim and PRESS physics, restricted to controls floating over imagery.',
  "demo.docsC.lbDirectMatPaper":
    "LightboxViewer frame uses opaque theme-following bg-surface with border-line, rounded-card and shadow-pop; the stage mat is a rounded-field bg-bg warm paper mat with a faint hairline border rather than a black MONITOR_WELL. The result desk variant fills the screen with bg-bg and bg-surface bars.",
  "demo.docsC.lbDirectMatScrim":
    "Dialog backdrop uses fixed physical black --scrim (rgb(0 0 0 / 0.6) in light, dark and black) via backdrop:bg-scrim, distinct from the warmer theme-adaptive --scrim-modal veil used by Modal and Drawer.",
  "demo.docsC.lbDirectMatSummary":
    "Viewer frames and controls follow the active theme on opaque bg-surface paper rather than glass shells or forced black chrome. Pure black is reserved for media wells like MonitorFrame's MONITOR_WELL.",
  "demo.docsC.lbDirectVarDesk":
    "Results-domain full-screen desk viewer with top and bottom bars, progressive thumbnails, touch swipe and #image-viewer hash dismiss. Controlled via index and onNavigate.",
  "demo.docsC.lbDirectVarKinds":
    "LightboxItem covers img (src), svg (inline markup string) and model (3D asset src). Video is not a kind; render a VideoPlayer inside Lightbox children for video.",
  "demo.docsC.lbDirectVarShell":
    "Controlled Lightbox shell taking open, label and custom children on a transparent dialog backdrop. Provides only a fullscreen button, leaving panel and close UI to you.",
  "demo.docsC.lbDirectVarViewer":
    "Full gallery dialog with counter, zoom, download, pan, fullscreen and paging controls. Omit open for mount-driven closing or pass open for controlled dismissal.",
  "demo.docsC.lbDirectWhen":
    "Pick by how much viewer you need: LightboxViewer is the full native-dialog viewer with zoom, paging and download; Lightbox is a controlled stage shell with only fullscreen chrome for custom children; results ImageLightbox adds desk browsing over search images.",
  "demo.docsC.lbRootBehExclusions":
    "Targets or gallery nodes inside button or [data-model-viewer] are skipped via closest(), so wrapping thumbnails in buttons excludes them from the gallery. Matched clicks call preventDefault(), so images wrapped in links open the viewer instead of navigating.",
  "demo.docsC.lbRootBehKeyboard":
    "Event delegation listens for click only and adds no tabIndex or keyboard handlers to images beforehand, so plain img thumbnails are not Tab-focusable until the viewer restores focus with tabIndex=-1 on close. For keyboard-first galleries, render thumbnails as real Buttons that open LightboxViewer at initialIndex.",
  "demo.docsC.lbRootBehNested":
    "Avoid nesting one LightboxRoot inside another: clicks call preventDefault without stopPropagation, so a single click bubbles to both roots and opens two modal viewers while the outer root also collects inner images. The open LightboxViewer renders inline inside the root div and uses native dialog top-layer stacking.",
  "demo.docsC.lbRootBehRevealChip":
    'LightboxRoot mounts a hover reveal chip via mountImageReveal (label t("lightbox.reveal"), cleaned up asynchronously on unmount). The disc appears on image hover only in dark or black theme, hidden inside .deck-embed, model viewers, buttons or failed-image states; clicking it opens the raw undimmed image through the same gallery handler.',
  "demo.docsC.lbRootBehSelector":
    'Click resolution checks target.closest("img") FIRST, then (only when not inside an img) target.closest("[data-zjs-figure]"). A plain <figure> tag without data-zjs-figure is NOT matched as a figure — only its inner <img> participates.',
  "demo.docsC.lbRootBehSvgItems":
    'The gallery is collected in document order at click time. Images map to { kind: "img", alt, src: currentSrc || src }. Non-image [data-zjs-figure] nodes join only if they contain an svg, cloned via stageSvgMarkup at click time (preserving theme colors and foreignObject, scaling longest viewBox side to 960px, clearing inline width/height/max-width). Clicking an uncollected node opens nothing (index -1).',
  "demo.docsC.lbRootBehViewerClose":
    "LightboxRoot mounts LightboxViewer in mount-driven mode (open omitted): dismissal plays the exit fade and calls onClose once after unmount. LightboxRoot's closePreview then sets tabIndex=-1 on the original trigger, focuses it with preventScroll and clears preview state, never touching location.hash.",
  "demo.docsC.lbRootExTwoTitle": "Standalone two-image LightboxRoot gallery",
  "demo.docsC.lbRootExTwoWhy":
    "Keeps its own isolated root with exactly two non-button images so its gallery contains only 1/2 and 2/2 (never mixed with the Playground root's images or with other doc sections).",
  "demo.docsC.lbRootInherit":
    "LightboxRootProps declares only children, labels, figures and className, with no ref, id or HTMLAttributes forwarding. Put extra attributes on an inner wrapper.",
  "demo.docsC.lbRootPropChildren":
    "Subtree whose images and svg figures are collected into the gallery. Wraps children in a plain div and renders the open viewer inline inside it via native dialog top layer.",
  "demo.docsC.lbRootPropClassName":
    "Applied via cn(className) on the wrapper div, which has no other default classes, so grid or flex layout classes belong here.",
  "demo.docsC.lbRootPropFigures":
    "Includes [data-zjs-figure] elements containing svg alongside plain img nodes when true; false restricts the gallery to images only.",
  "demo.docsC.lbRootPropLabels":
    "Forwarded directly to LightboxViewer labels for its nine control buttons. LightboxRoot has no label prop; each image's alt text labels its viewer dialog.",
  "demo.docsC.lbRootVarFigures":
    'Default selector is "img, [data-zjs-figure]": bitmap images and SVG-bearing figure blocks both join one gallery in DOM order.',
  "demo.docsC.lbRootVarImgsOnly":
    'Restricts selector to "img" — [data-zjs-figure] SVG figure cards are ignored and keep their own click behavior.',
  "demo.docsC.lbRootVarLabels":
    "Optional LightboxLabels object forwarded verbatim to the internal LightboxViewer (all 9 keys optional, falling back to package i18n catalog).",
  "demo.docsC.lbRootWhen":
    "Turns an existing static article, Markdown body or gallery block into a LightboxViewer gallery without wiring per-image state: one delegated click listener on a wrapper div collects matching images and svg figures and mounts a viewer. Choose explicit LightboxViewer triggers inside real Buttons when thumbnails must be keyboard-focusable before opening.",
  "demo.docsC.lbShellBehNoCloseChrome":
    "Lightbox is a controlled shell rendering children plus one floating glass fullscreen IconButton (top-right) and no close button. Escape or backdrop click calls the deduplicated onClose without mutating open itself; the host must set open=false. Include your own close button inside children for pointer users.",
  "demo.docsC.lbShellBehStageVariant":
    'Lightbox uses LightboxDialogShell variant="stage" (max-h-[92dvh] max-w-[92vw] transparent dialog) with backdrop policy "self", so only direct clicks on the dialog backdrop close it, never clicks inside child panels. The dialog itself is transparent; supply your own panel background, border, radius and shadow. Fullscreen labels default to deck.fullscreen and deck.exitFullscreen.',
  "demo.docsC.lbShellExTitle": "Lightbox shell with caller-owned panel & close",
  "demo.docsC.lbShellExWhy":
    "Demonstrates Lightbox's transparent stage with a bg-surface paper child panel, explicit close button (since shell has no X) and the only two supported labels keys.",
  "demo.docsC.lbViewerBehControlledVsMount":
    "Pair mount-driven mode (open omitted) with clearing your mount state inside onClose, which arrives after exit fade; pair controlled open with setting open=false inside onClose, which arrives immediately. Dismissal callbacks are deduplicated per session.",
  "demo.docsC.lbViewerBehModelItem":
    'For kind: "model" items, LightboxViewer renders ModelViewer (autoLoad, lightbox={false}) on a bg-surface-2/40 ground and hides zoom and download controls and ignores zoom keys. ArrowLeft and ArrowRight page items when items.length > 1. format (glb, gltf, stl, obj) is forwarded, whereas the optional poster field is not passed to ModelViewer.',
  "demo.docsC.lbViewerBehNativeShell":
    'Both viewers share LightboxDialogShell and useNativeDialog: an inline native <dialog> opened with showModal() into the browser top layer, with aria-modal, initial focus and focus restore, reference-counted scroll lock, and Fullscreen API with pseudo-fullscreen fallback (Escape exits pseudo-fullscreen first). Exit fade runs 150ms (DUR.fast) unless reduced motion is active. Backdrop policy is "outside-rect" for the viewer and "self" for Lightbox.',
  "demo.docsC.lbViewerBehZoomKeys":
    'Non-model dialog keys: ArrowLeft steps back when items.length > 1, ArrowRight steps forward when items.length > 1 but otherwise falls through to zoom in, "+"/"=" zoom in, "-" zooms out and "0" resets; all are ignored while closing. Prev/next wrap modulo items.length and reset zoom, with edge buttons shown for >1 items. Zoom clamps 0.5 to 5 at 1.15x steps; toolbar shows index counter and a percentage reset button.',
  "demo.docsC.lbViewerBehZoomPanScope":
    'Stage wheel zooms by 1.15x per notch anchored at the cursor, and double-click resets to 1x. Past 1x, drag pans img and svg items with spring-smoothed rubber-band, inertia and edge clamping; returning to 1x or paging resets offset. Download (img and svg only) saves URLs directly, writes decrypted blob/data bytes under alt plus MIME extension, and serializes svg item.html to a .svg file. Label defaults to t("download"), overridable via labels.download.',
  "demo.docsC.lbViewerExTitle": "Mount-driven LightboxViewer with img & svg items",
  "demo.docsC.lbViewerExWhy":
    "Mounts LightboxViewer on demand with different initialIndex values and clears state in onClose after exit fade completes. Items mix img URLs with inline svg markup without touching location.hash.",
  "demo.docsC.lbViewerInherit":
    'Neither LightboxViewer nor Lightbox spreads HTMLAttributes or accepts ref. Lightbox labels is Pick<LightboxLabels, "exitFullscreen" | "fullscreen"> only, so passing close or paging keys is a type error.',
  "demo.docsC.lbViewerPropClassName":
    "Merged on the dialog shell after variant classes (h-[min(92dvh,46rem)] w-[min(94vw,60rem)] paper frame, replaced by full-viewport sizing in fullscreen).",
  "demo.docsC.lbViewerPropInitialIndex":
    "Read once into state at mount. Changing initialIndex later does not navigate an already-mounted viewer; pass a new key to remount at a different slide.",
  "demo.docsC.lbViewerPropItems":
    "Ordered gallery items. An empty array leaves the stage without a current item; keep array and item references stable across renders to avoid resetting internal state.",
  "demo.docsC.lbViewerPropLabels":
    'Partial override for the nine control labels, each falling back to its package i18n string (lightbox.*, download, deck.fullscreen). Dialog aria-label uses current item alt or t("image_viewer").',
  "demo.docsC.lbViewerPropOnClose":
    "Called at most once per open session (ref-guarded). In mount-driven mode it fires after the exit fade finishes; with controlled open it fires immediately on dismissal.",
  "demo.docsC.lbViewerPropOpen":
    "Omit for mount-driven mode (opens immediately on mount, fades out before unmount and onClose). Pass controlled open to dismiss via immediate onClose and fade out once host flips open to false.",
  "demo.docsC.lineExDomainTitle": "Domain headroom pool & built-in Legend",
  "demo.docsC.lineExDomainWhy":
    "Shows domain={[120]} widening vertical scale above peak latency (leaving visual headroom without drawing a reference line) and relies on LineChart's automatic Legend for 2 series.",
  "demo.docsC.mdAnsBehCiteToLinks":
    "MarkdownAnswer does not call citeToLinks itself, so raw [1] stays literal text: pass markdown={citeToLinks(markdown)} or pre-linked anchors. citeToLinks(text) without a map turns [n] and [n,m] (including fullwidth commas) outside code, escapes and existing links into #ref-n links, keeps [*] literal and formats [META-04]-style rule ids as inline code. DocumentView and DeckView link citations internally, so pass them raw [n] text.",
  "demo.docsC.mdAnsBehGalleriesAndLightbox":
    "galleries (AiSearchGallery[][]) replaces {{zjs-gallery:i}} placeholders with AnswerGallery between markdown chunks, passing an empty gallery for out-of-range indices. When galleries is omitted or empty, markers stay literal text. figureLightbox (default false) wraps content in LightboxRoot so figures open in the gallery viewer. onCite is held in a ref so inline host callbacks do not break memoization.",
  "demo.docsC.mdAnsBehMetaResolution":
    "For anchors matching ^#ref-(\\d+)$, sourceByAnchor matches meta rows by integer n, falling back to positional meta[anchor - 1] only when no row has integer n or local. Resolved sources render a hover-preview marker plus Citation: click calls onCite(source.n ?? globalN) when provided, otherwise links externally to safe http(s) source.u. Unresolved numbers render a non-interactive span and never call onCite (unlike DeckView, which calls onCite for any numeric anchor).",
  "demo.docsC.mdAnsBehNoLocalMap":
    "Pass citeToLinks(markdown) without a local citation map to MarkdownAnswer. With a map, citeToLinks emits #ref-<local slot> anchors, while MarkdownAnswer's markdown renderer resolves anchors without a citationMap and treats #ref-1 as global source 1. Local renumbering belongs only to print pipelines such as DeckView print that map DOM links themselves.",
  "demo.docsC.mdAnsBehPropsAndDefaults":
    'MarkdownAnswer props: markdown, meta (AiSourceMeta[]) and settled are required (settled has no default); onCite, smoothing (default "balanced") and figureLightbox (default false) are optional. It renders no outer card and accepts no className, so wrap it in your own surface or ReportPaper. AiSourceMeta requires favicon, domain, t and u strings, with explicit global n recommended.',
  "demo.docsC.mdAnsBehSmoothing":
    'Streaming reveal runs inside MarkdownAnswer via useStreamReveal(markdown, settled, smoothing). SmoothPreset ("realtime", "balanced" default, "silky") is exported from @hezhijie0327/zjdesign/markdown rather than /ai: "realtime" shows wire chunks directly, "silky" spreads bursts with a <=120ms max lag, and settled or reduced-motion output is verbatim. Pass raw stream text and settled={true} for finished content.',
  "demo.docsC.mdAnswerExCiteTitle": "Standalone MarkdownAnswer with global citations",
  "demo.docsC.mdAnswerExCiteWhy":
    "Pre-links markdown with citeToLinks(markdown) (no map) so non-contiguous [1] and [7] resolve through meta row.n rather than array position. Wrapped in a plain surface card because MarkdownAnswer is unframed and settled.",
  "demo.docsC.mobileBehEscape":
    "Escape has two layers of protection when onClose is passed: primary handling through useOverlayLayer (top-layer only, inactive while closing, trapFocus=false, escapeEnabled=true) plus a bubble-phase window keydown fallback that skips event.defaultPrevented and checks isTopLayer(). Without onClose, neither listener is active.",
  "demo.docsC.mobileBehExit":
    "While closing, outer wrapper gets pointer-events-none, animate-glass-out and inert, so the sliding/fading sheet cannot swallow clicks on page controls underneath.",
  "demo.docsC.mobileBehInPlace":
    "Renders in place (no createPortal) as fixed inset-x-0 z-40 origin-top overflow-hidden rounded-b-menu border-x-0 border-t-0 on top of GLASS_STRONG. Its z-40 sits below NavBar/AppShell bar (z-50), Popover (z-90), Modal (z-100) and Toaster (z-110).",
  "demo.docsC.mobileBehItemClose":
    "MobileMenu attaches no click delegation on children: clicking a link or button inside does NOT close the menu automatically. Call your close setter in each item's onClick (as the example below does).",
  "demo.docsC.mobileBehNoScrimLock":
    "Deliberately omits scrim backdrop, outside-click dismissal, useScrollLock and focus trapping. Clicking page content outside the sheet does not auto-close it — host must close on outside trigger/blur logic if desired.",
  "demo.docsC.mobileExOffsetTitle": "Custom bar offset with link-owned closing",
  "demo.docsC.mobileExOffsetWhy":
    'Demonstrates topClass="top-20" for a taller header, id + aria-controls pairing, and host onClick handlers on each link closing the sheet after navigation.',
  "demo.docsC.mobileInherit":
    "MobileMenuProps is closed (8 declared props) with no HTMLAttributes, ref or style pass-through. Place data attributes or event handlers on an inner child.",
  "demo.docsC.mobileMatFragNote":
    "GLASS_STRONG (from /styles) combines glass-optics, hairline border, 92% bg-glass-strong and blur/saturate, giving text-dense dropdown labels legible optical glass. It also backs MENU and GLASS_SHEEN.",
  "demo.docsC.mobileMatGlass":
    "GLASS_STRONG combines 92% bg-glass-strong with glass-optics refraction and backdrop blur. Static optical layers stay painted under reduced motion while entrance and exit transitions simplify.",
  "demo.docsC.mobileMatSummary":
    "As lightweight floating navigation chrome above the page, MobileMenu uses strong optical glass (GLASS_STRONG) rather than opaque paper sheets like Modal or Drawer.",
  "demo.docsC.mobileMatZ":
    "Fixed wrapper owns z-40 and rounded-b-menu bottom corners with border-x-0 border-t-0 so its top edge fuses visually with the bar above.",
  "demo.docsC.mobilePropChildren":
    "Menu items rendered in a vertical stack inside a padded, scrollable list container. Supply your own links or buttons.",
  "demo.docsC.mobilePropClassName":
    "Merged onto the outer fixed GLASS_STRONG wrapper after topClass, handy for border or shadow tweaks.",
  "demo.docsC.mobilePropId":
    "Set on the inner nav element to pair with the trigger's aria-controls; the outer wrapper div carries no id.",
  "demo.docsC.mobilePropLabel": 'aria-label on the nav element; defaults to t("nav.mobileNav") from the active locale.',
  "demo.docsC.mobilePropMaxHeightClass":
    "Full Tailwind max-h-* class for the inner overflow-y-auto list container. Use a complete literal class name so consumer Tailwind scans it.",
  "demo.docsC.mobilePropOnClose":
    "Called on Escape while open. Also enables Escape capture: when omitted, MobileMenu ignores Escape so underlying overlays can handle it.",
  "demo.docsC.mobilePropOpen":
    "Controlled visibility running through a 150ms useExitPresence transition; returns null once exit completes.",
  "demo.docsC.mobilePropTopClass":
    "Full Tailwind top-* class merged on the fixed wrapper to clear your bar height. Pass a complete literal class name for consumer Tailwind scanning.",
  "demo.docsC.mobileVarId":
    "Places id on the inner <nav> landmark (not the outer fixed wrapper). Put the same value in your trigger's aria-controls.",
  "demo.docsC.mobileVarMaxHeight":
    "Caps the inner scrollable list height so long link lists scroll internally with overscroll-contain instead of being clipped off the bottom of the screen.",
  "demo.docsC.mobileVarTop":
    "Positions the fixed sheet top edge below the host bar. Default top-14 matches the family 56px (h-14) bar; pass top-20 etc. if your header is taller.",
  "demo.docsC.mobileWhen":
    "A lightweight fixed glass dropdown hanging below a mobile bar on narrow screens. It intentionally skips scrim, scroll lock, focus trap and portal (unlike Drawer), leaving focus and link handling to the host bar.",
  "demo.docsC.modalBehDismissMatrix":
    "Close X renders only when showClose, dismissible and onClose are all truthy. Scrim mousedown closes only when target equals currentTarget and the dialog is dismissible, has onClose and is not already closing, so dragging out from inside the panel never closes it.",
  "demo.docsC.modalBehEscape":
    "Escape is consumed at window capture by the shared overlay stack: the topmost layer prevents default and stops propagation before running onEscape. Non-dismissible modals therefore swallow Escape for themselves and every layer beneath them.",
  "demo.docsC.modalBehExitLock":
    "Body scroll lock via useScrollLock(render && !closing) is reference-counted and releases as soon as exit starts, while the panel stays clickable-inert (inert + pointer-events-none) during its 150ms animate-paper-out fade.",
  "demo.docsC.modalBehFocus":
    "useDialogFocus focuses [data-dialog-close] if present (the X button), otherwise the dialog panel itself. Tab cycles inside the topmost trapping layer, and on close focus returns to the previous element only if focus is not already inside a newer overlay.",
  "demo.docsC.modalBehPortal":
    "Portals via createPortal to an enclosing Drawer's panel (data-zjs-overlay-panel) or document.body. It also provides OverlayMenuHostContext around children, so nested Popovers portal into the modal panel and inherit its stacking context.",
  "demo.docsC.modalExBlockTitle": "Blocking gate with explicit child action",
  "demo.docsC.modalExBlockWhy":
    "Combines dismissible={false} with showClose to show that X is suppressed while an explicit Acknowledge button in children provides the exit, and Escape stays swallowed above lower overlays.",
  "demo.docsC.modalExCloseTitle": "Close X outside the scrolling body",
  "demo.docsC.modalExCloseWhy":
    'Uses showClose with a custom closeLabel and className="max-w-xl". The close control stays anchored above the inner scroll wrapper and receives initial focus on open.',
  "demo.docsC.modalInherit":
    "ModalProps forwards neither ref nor extra DOM props (no id, style, aria-describedby or onKeyDown pass-through). Attach ids and handlers on a wrapper inside children.",
  "demo.docsC.modalMatFragNote":
    "From /styles: MODAL_PANEL supplies the opaque paper-optics sheet on bg-paper, while MODAL_SCRIM and MODAL_SCRIM_PANEL pair SCRIM blur with fixed or panel-absolute centering. Reserve MODAL_PANEL for dialog layers, not reading cards.",
  "demo.docsC.modalMatPanel":
    "paper-optics relative w-full rounded-card bg-paper text-left text-ink shadow-pop — static diffuse lighting that stays painted even under reduced motion.",
  "demo.docsC.modalMatScrim":
    "Backdrop uses SCRIM (warm --scrim-modal veil plus blur): MODAL_SCRIM fixes it to the viewport at z-100, while MODAL_SCRIM_PANEL makes it absolute inside an enclosing Drawer panel.",
  "demo.docsC.modalMatScroll":
    "Outer panel keeps overflow-visible and shadow-pop so the close button and shadow never clip; only the inner wrapper scrolls with rounded-[inherit].",
  "demo.docsC.modalMatSummary":
    "Modal presents reading content on lifted opaque cotton paper (bg-paper with paper-optics diffuse light) above a warm blurred scrim, keeping text surfaces free of glass.",
  "demo.docsC.modalPropChildren":
    "Dialog body inside an inner overflow-y-auto container with inherited radius. Supply your own padding and leave end-top clearance when showClose is true.",
  "demo.docsC.modalPropClassName":
    "Merged on MODAL_PANEL after its default max-w-lg and max-h cap, so max-w-* utilities override cleanly.",
  "demo.docsC.modalPropCloseLabel":
    "Accessible label for the close IconButton; defaults to the built-in misc.close catalog string.",
  "demo.docsC.modalPropDismissible":
    "Master switch for Escape, scrim and X dismissal. When false, Escape is still intercepted on the overlay stack rather than bubbling to close overlays underneath.",
  "demo.docsC.modalPropLabel":
    "Accessible name written to aria-label on the dialog panel (which also sets aria-modal=true and tabIndex={-1}).",
  "demo.docsC.modalPropOnClose":
    "Called by Escape, scrim click and the optional close button. Optional in type, but required for any built-in dismissal path to notify the host.",
  "demo.docsC.modalPropOpen":
    "Controlled visibility kept mounted through a 150ms useExitPresence fade-out, or removed immediately when motion is off.",
  "demo.docsC.modalPropShowClose":
    "Opt-in close button (off by default, unlike Drawer), rendered only when showClose, dismissible and onClose are all truthy and positioned outside the scroll area.",
  "demo.docsC.modalVarBlock":
    "Suppresses Escape, scrim click and the X button (and still swallows Escape on the overlay stack). Include an explicit action button inside children calling onClose so users always have a visible exit.",
  "demo.docsC.modalVarClose":
    "Mounts an X IconButton at the top-end corner only when dismissible and onClose are also present; receives initial focus via data-dialog-close.",
  "demo.docsC.modalVarDismiss":
    "Escape and scrim mousedown both request close through onClose. Requires onClose to be provided; omitting onClose leaves dismissal inert even with dismissible=true.",
  "demo.docsC.modalVarNested":
    "Inside a Drawer, Modal reads useOverlayPanel() and portals into the drawer panel using an absolute scrim so the dialog centers on the drawer rather than the viewport.",
  "demo.docsC.modalWhen":
    'Centered decisions, short forms or focused reading on an opaque cotton-paper sheet above the page. Built on a role="dialog" div rather than native dialog, it expects the host to set open=false on dismissal.',
  "demo.docsC.noteRowBehArrowGlyph":
    "The trailing icon is always ArrowUpRight (muted ink, accent on group hover), matching the family rule that ArrowUpRight marks internal family destinations while ExternalLink marks third-party URLs.",
  "demo.docsC.noteRowBehDateFormat":
    'formatDateISO converts YYYY-MM-DD-prefixed strings to YYYY/MM/DD by splitting on "-", returning input unchanged when segments do not match. Pure string slicing never constructs a Date, avoiding timezone day shifts; time text renders in monospace META styling.',
  "demo.docsC.noteRowBehLinkProps":
    "LinkComponent receives only href, className and children. For SPA routing needs such as onClick or aria-current, bind them in a small wrapper component around your link.",
  "demo.docsC.noteRowBehSmallScreen":
    "Below sm (640px): category chip and dateEnd are hidden, title drops from sm:text-lg to text-base, date stays visible in text-xs, and LIST_ROW tightens gap/px (gap-4 px-5 -> sm:gap-6 sm:px-6). Lock/deck icons and trailing ArrowUpRight remain visible.",
  "demo.docsC.noteRowBehSrLabels":
    "locked/deck flags announce themselves via parenthesized sr-only spans adjacent to the title (since icons are aria-hidden and no title attribute tooltip is added). Always customize labels when the surrounding UI locale differs from package catalog language.",
  "demo.docsC.noteRowExMetaTitle": "Date range, deck and locked rows inside PaperSheet",
  "demo.docsC.noteRowExMetaWhy":
    "Shows dateEnd and category (visible from sm up) alongside deck and locked screen-reader labels on PaperSheet with list and NoteRow composition.",
  "demo.docsC.noteRowInherit":
    "NoteRow is exported only from @hezhijie0327/zjdesign/paper and forwards no id, style, onClick, target, rel or ref; its inner link receives only href, className and children.",
  "demo.docsC.noteRowMatCompose":
    "Pair with <PaperSheet list ...> so DIVIDE_LIST separates rows; locked/deck accent color is text-accent (amber), keeping semantic color restrained.",
  "demo.docsC.noteRowMatFragNote":
    "From /styles: LIST_ROW sets the group flex row rhythm, horizontal padding and surface-2 hover wash; META supplies monospace 12px muted date and meta text. NoteRow composes both without extra card chrome.",
  "demo.docsC.noteRowMatListRow":
    "LIST_ROW brings generous horizontal padding (px-5 on mobile, sm:px-6 above) plus a surface-2 hover wash. Pair bare NoteRow children with PaperSheet using light or zero extra face padding to avoid double insets.",
  "demo.docsC.noteRowMatMeta":
    'META = "font-mono text-xs text-ink-3" applied to the <time> element with shrink-0 sm:text-sm so date columns never squeeze or wrap.',
  "demo.docsC.noteRowMatSummary":
    "NoteRow is a text-first paper row on the hairline-divided list rhythm: LIST_ROW provides hover wash and group hover color, META anchors dates in mono numerals.",
  "demo.docsC.noteRowPropCategory":
    'Category string rendered in a size="xs" Tag that stays hidden below the sm breakpoint.',
  "demo.docsC.noteRowPropClassName":
    "Merged via cn(LIST_ROW, className) onto the root anchor (or custom link root, which must forward className).",
  "demo.docsC.noteRowPropDate":
    "Date string written verbatim to time dateTime and formatted for display via formatDateISO. Always visible at every breakpoint.",
  "demo.docsC.noteRowPropDateEnd":
    "Optional range end shown after formatDateISO(date) separated by an en dash, visible from sm up. Requires date to be set or nothing renders.",
  "demo.docsC.noteRowPropDeck":
    "When true, adds a screen-reader deck label plus a decorative accent Presentation icon before the date meta.",
  "demo.docsC.noteRowPropHref":
    "Destination passed to the link component. Use a real route hash (#/...) or URL so middle-click and open-in-new-tab work with BareLink.",
  "demo.docsC.noteRowPropLabels":
    'Screen-reader labels for locked and deck flags. labels.locked and labels.deck fall back individually to t("post.locked") and t("post.deck").',
  "demo.docsC.noteRowPropLinkComponent":
    "Custom link component of type LinkComponent, defaulting via linkComponent ?? BareLink to BareLink. Receives only href, className and children.",
  "demo.docsC.noteRowPropLocked":
    "When true, renders an sr-only parenthesized label plus a decorative accent Lock icon (no tooltip). Label text comes from labels.locked.",
  "demo.docsC.noteRowPropTitle":
    "Primary serif title on a flex-1 min-w-0 span, truncating with an ellipsis on a single line rather than wrapping.",
  "demo.docsC.noteRowVarCategory":
    'Optional Tag size="xs" chip placed before the trailing icon; carries hidden sm:inline-flex so it disappears on narrow phones.',
  "demo.docsC.noteRowVarDate":
    "date renders a <time> always visible; dateEnd appends an en-dash range only when date is also present and is hidden below sm.",
  "demo.docsC.noteRowVarFlags":
    "locked shows amber Lock icon, deck shows amber Presentation icon — each paired with parenthesized screen-reader-only label text.",
  "demo.docsC.noteRowVarLink":
    "linkComponent swaps the default BareLink for a host SPA link component conforming to LinkComponent (receives href, className, children).",
  "demo.docsC.noteRowWhen":
    "Journal or archive index rows inside paper lists. Compose PaperSheet with list and NoteRow children from @hezhijie0327/zjdesign/paper; the former NoteSheet wrapper is no longer part of the package.",
  "demo.docsC.outlineExRefsTitle": "BrowserOutline ref rows with frame nesting",
  "demo.docsC.outlineExRefsWhy":
    "Includes real e1/e2 and f1e3 ref rows so the /^(?:f\\d+)?e\\d+\\t/ guard passes and renders ref badges, role icons, indented frame rows and the pinned copy button.",
  "demo.docsC.panelBehCloseHook":
    'Close button carries data-dialog-close="": useDialogFocus inside any enclosing Modal/Drawer queries dialog.querySelector("[data-dialog-close]") on activation and focuses it first. Adding onClose to PanelHeader inside a Modal gives that Modal a focusable close X AND makes initial focus land there.',
  "demo.docsC.panelBehOpaqueSticky":
    "Header background is opaque bg-surface on plain border-b — deliberately neither glass nor paper-optics so when made sticky over scrolling rows no translucent text bleed or double gradient layers appear.",
  "demo.docsC.panelBehParentOwnsState":
    "onClose is a plain callback — clicking it does not unmount PanelHeader or change any ancestor open state unless your handler updates state. PanelHeader registers no Escape listener and no overlay layer.",
  "demo.docsC.panelBehRightCluster":
    "Right cluster renders iff (actions || onClose) with flex shrink-0 items-center gap-1: actions first, then close IconButton. Close icon is X size-4 (16px), slightly smaller than Modal/Drawer's size-4.5 (18px) close icons.",
  "demo.docsC.panelBehTextWrappers":
    "Slot wrappers are fixed HTML tags: title -> h2, eyebrow -> p, subtitle -> p. Do not pass block-level <div>, <p> or <section> into eyebrow/subtitle (invalid nesting inside p); pass plain strings or inline spans/Badges.",
  "demo.docsC.panelExSlotsTitle": "All slots populated plus explicit closeLabel",
  "demo.docsC.panelExSlotsWhy":
    "Shows leading, eyebrow, subtitle, actions and onClose composed in order, with a custom closeLabel instead of the default misc.close.",
  "demo.docsC.panelInherit":
    "PanelHeaderProps accepts only its declared props (no HTMLAttributes, ref, id or role pass-through). Its title is an h2, so keep page heading levels in order when placing several on one page.",
  "demo.docsC.panelMatFragNote":
    "PanelHeader builds from /styles: PANEL_HEADER is the hairline-divided bg-surface flex bar (px-4 py-2.5), CARD_TITLE_SM is the semibold serif title, and EYEBROW is the 12px uppercase spaced mono eyebrow.",
  "demo.docsC.panelMatOpaque":
    'No optical paint on PANEL_HEADER itself; trailing close button is IconButton default variant="ghost" (ICON_BTN + PRESS, 36px round circle, no glass).',
  "demo.docsC.panelMatShell":
    "PANEL_HEADER is an opaque bg-surface flex bar with a hairline bottom border and 16px by 10px padding. Pair with sticky classes only when pinning inside a scrolling panel.",
  "demo.docsC.panelMatSummary":
    "PanelHeader composes flat typographic hierarchy on a solid surface bar — contrast and alignment come from spacing and tokens rather than material effects.",
  "demo.docsC.panelMatType":
    "Typography pairs CARD_TITLE_SM (semibold serif title with editorial tracking) with EYEBROW (12px uppercase monospace muted overline at 0.2em tracking) for clear visual hierarchy.",
  "demo.docsC.panelPropActions":
    "Trailing slot placed immediately before the close button inside the right-hand action group (for example a Badge or pin IconButton).",
  "demo.docsC.panelPropClassName":
    "Merged via cn(PANEL_HEADER, className) on the root bar. Useful for sticky top-0, removing the bottom border or adjusting background.",
  "demo.docsC.panelPropCloseLabel":
    'Accessible label on the close IconButton, applied to both aria-label and title. Defaults to t("misc.close") for the active locale.',
  "demo.docsC.panelPropEyebrow":
    "Small overline above the title using EYEBROW styling (monospace, uppercase, 0.2em tracking), best kept short.",
  "demo.docsC.panelPropLeading":
    "Optional non-shrinking leading visual (avatar, back chevron or icon tile) placed before the text column.",
  "demo.docsC.panelPropOnClose":
    "Renders the header close IconButton when provided and calls it on click only. Escape and scrim handling stay with the enclosing Modal or Popover.",
  "demo.docsC.panelPropSubtitle":
    "Optional muted second line (text-xs) truncating with an ellipsis on one line rather than wrapping.",
  "demo.docsC.panelPropTitle":
    "Title node inside a serif CARD_TITLE_SM h2. Keep content phrasing-friendly (text or inline spans) rather than block elements.",
  "demo.docsC.panelVarClose":
    'Supplying onClose mounts a ghost IconButton with X and data-dialog-close; closeLabel sets its aria-label and title (default t("misc.close")).',
  "demo.docsC.panelVarSlots":
    "leading sits in a shrink-0 wrapper before the min-w-0 text block; eyebrow renders above title and subtitle below it (subtitle truncates).",
  "demo.docsC.panelVarSticky":
    'PanelHeader is NOT sticky by default — it sets shrink-0 only. Add className="sticky top-0 z-10" (or similar) to pin it inside a scrolling card or popover.',
  "demo.docsC.panelVarTitleOnly":
    "Only title renders in the left cluster and the right cluster is omitted entirely (since both actions and onClose are absent) — no empty trailing spacer.",
  "demo.docsC.panelWhen":
    "Top bars for cards, popovers, sheets or inspector panels needing a serif title plus optional eyebrow, subtitle, leading icon and actions or close. Presentational only, with no built-in open state or focus management.",
  "demo.docsC.paperBehAsymmetricAngles":
    'Three angle formulas: explicit ccw -> "-rotate-[0.35deg]" (-0.35°), explicit cw -> "rotate-[0.35deg]" (+0.35°); auto -> cardTilt(seed) = seedHash(seed) % 2 === 0 ? "-rotate-[0.35deg]" (-0.35°) : "rotate-[0.45deg]" (+0.45°). The +0.45° auto angle is intentionally NOT equal to cw\'s +0.35°.',
  "demo.docsC.paperBehAutoRules":
    'With tilt="auto", cardTilt(firstTapeSeed ?? "paper") applies only when there is exactly one tape whose corner is not "center". Zero tapes, a center-corner tape, or two or more tapes all lie flat at 0°.',
  "demo.docsC.paperBehNoSheetSeed":
    'PaperSheet has NO seed prop in 0.12 — passing seed to PaperSheet is a TypeScript error. The seed belongs to each tape entry (tape={{ seed, corner }} or tapes=[{ seed }]), and tilt="auto" reads the single tape\'s seed.',
  "demo.docsC.paperBehTapesPrecedence":
    'Precedence uses nullish coalescing, NOT truthiness: tapes={[]} overrides tape and yields zero tapes (also making tilt="auto" straight). Use distinct non-empty seeds so each Tape physics pose is stable and React keys are unique.',
  "demo.docsC.paperBehThreeLayers":
    "DOM stack: an outer relative tilt wrapper (unclipped, carries rotation) with sibling Tape strips (default w-28); inside it, .paper-contour casts layered drop-shadows (--paper-shadow-near, --paper-rim, --paper-shadow-far) along the silhouette; innermost div.paper-note merges list and className and applies clip-path var(--torn-note-clip) with var(--paper-optical-layers) background.",
  "demo.docsC.paperExBlankTitle": "ruled + list vs blank suppressing ruled",
  "demo.docsC.paperExBlankWhy":
    "Shows real 28px rules with list dividers on one sheet, and a second sheet passing both ruled and blank where blank wins and base cotton optics remain.",
  "demo.docsC.paperExTorqueTitle": "auto torque: single corner tape vs pair",
  "demo.docsC.paperExTorqueWhy":
    'Contrasts one non-center tape (qualifies for cardTilt seed angle) against two tapes (forced level) under identical tilt="auto", with distinct tape seeds.',
  "demo.docsC.paperInherit":
    "PaperSheetProps accepts only its declared props with no HTMLAttributes spread or ref. Wrap it in a positioned div for data-testid or aria hooks (which also contains negative-offset tape).",
  "demo.docsC.paperMatContour":
    ".paper-contour sits unclipped between tape and paper face so layered drop-shadow filters trace the torn alpha silhouette without cutting off tape corners or showing rectangular box-shadow edges.",
  "demo.docsC.paperMatFace":
    "Paper face (.paper-note) applies background-color var(--paper), background-image var(--paper-optical-layers) and clip-path var(--torn-note-clip) directly in CSS, referencing the same optical layer variable behind paper-optics rather than the Tailwind utility class name.",
  "demo.docsC.paperMatFragNote":
    "DIVIDE_LIST (from /styles) adds divide-y hairlines at line/70 opacity when PaperSheet renders list mode. Tape's TAPE fragment is applied inside each Tape child rather than by PaperSheet itself.",
  "demo.docsC.paperMatList":
    'DIVIDE_LIST = "divide-y divide-line/70" adds hairline separators between direct children (adjust for compound React children — Tailwind divide-y targets direct DOM siblings).',
  "demo.docsC.paperMatSummary":
    "PaperSheet is content paper, not a bordered card: cotton paper is opaque and diffuse-lit, with silhouette-following contour shadow and an unclipped tape layer.",
  "demo.docsC.paperPropBlank":
    "Suppresses ruled lines in favor of the blank modifier. Blank shares the base paper color and optical layers, giving clean unruled cotton paper.",
  "demo.docsC.paperPropChildren":
    "Rendered inside the torn-clip paper face in normal flow, naturally above optical layers. Text color is not overridden on children.",
  "demo.docsC.paperPropClassName":
    "Merged onto the inner .paper-note face rather than the outer tape and tilt wrapper, so padding and width classes size the paper face itself.",
  "demo.docsC.paperPropList":
    "Appends DIVIDE_LIST hairline dividers between direct children on the paper face, adding row separation only (give children their own padding).",
  "demo.docsC.paperPropRuled":
    "Applies ruled lines only when ruled is true and blank is false. Line pitch follows calc(var(--prose-size) * var(--prose-leading)), 28px at default tokens.",
  "demo.docsC.paperPropTape":
    "Single tape configuration merged with defaults (w-28, bg-accent-soft/80). Its className merges after those defaults.",
  "demo.docsC.paperPropTapes":
    "Multiple tape strips keyed by seed, so every item needs a unique seed. Overrides tape via items = tapes ?? (tape ? [tape] : []).",
  "demo.docsC.paperPropTilt":
    "Outer rotation preset: ccw and cw apply symmetric ±0.35° angles, while auto uses cardTilt(seed) (-0.35° or +0.45°) only for a single non-center tape.",
  "demo.docsC.paperVarBlank":
    "Selects .paper-note--blank and suppresses ruled (ruled && !blank). Keeps base cotton paper and optical layers.",
  "demo.docsC.paperVarRuledList":
    "ruled adds 28px prose-pitch horizontal rules; list adds DIVIDE_LIST hairline dividers between direct child rows.",
  "demo.docsC.paperVarTape":
    "Single-tape sugar vs multi-corner array. tapes wins whenever non-nullish — even tapes={[]}, which suppresses tape.",
  "demo.docsC.paperVarTilt":
    "none (0°), ccw (-0.35°), cw (+0.35°), or auto (seed torque only for exactly one non-center tape). Multi-tape and center-taped sheets stay straight under auto.",
  "demo.docsC.paperWhen":
    'Torn-edge cotton paper notes, field memos and index cards that benefit from diffuse paper light, contour drop-shadow and optional seeded Tape. Content lies flat by default (tilt="none"), and Tape strips mount outside the torn-clip face. Choose plain surface cards when clean rectangular corners fit better.',
  "demo.docsC.popBehDismiss":
    "Outside listeners: pointerdown (capture) exempts panel, anchor, and only listboxes linked via aria-controls; wheel exempts ctrlKey pinch-zoom and zero-delta; touchmove and resize also close. Escape closes only the topmost overlay layer; trapFocus is false and there is no body scroll lock.",
  "demo.docsC.popBehFocusRestore":
    "Focus restore runs in an effect when open or render becomes false — i.e. as soon as open flips to false — and returns focus to the element active on first open. Unmounting <Popover> directly from a parent while open is still true bypasses that effect and does not restore focus.",
  "demo.docsC.popBehHost":
    "Portal precedence is container ?? useOverlayMenuHost() ?? document.body. Modal provides OverlayMenuHost so Popovers inside Modal mount in the modal panel, whereas a Popover directly inside Drawer (outside Modal) portals to document.body unless container is passed. Position math uses fixedStyleInContainer for contained hosts.",
  "demo.docsC.popBehScroll":
    "Popover listens to capture-phase scroll to reposition smoothly, closing only if the anchor is disconnected, has a zero rect, lies outside an 8px viewport margin, or stops intersecting its clipping ancestor. A sticky bottom fade cue appears while bodyRef hides content below.",
  "demo.docsC.popBehSizing":
    "Defaults: w-76 (304px) width, inline maxWidth = vw - 16, inline maxHeight = min(384, max(120, round(room - 8))) and CSS max-h-[min(calc(100dvh-9rem),24rem)]. Anchors inside [data-zj-bar] attach to the bar's bottom/top. Panel starts visibility:hidden until layout-effect placement commits, then repositions on rAF-coalesced scroll frames.",
  "demo.docsC.popExMenuTitle": "Anchored headerless menu with toggle trigger",
  "demo.docsC.popExMenuWhy":
    "Wires ref={anchorRef}, aria-expanded, aria-controls and a toggling onClick together. Clicking the anchor is ignored by outside-pointerdown so the trigger's own state toggle never fights dismissal.",
  "demo.docsC.popExTitleTitle": "Titled paper settings popover with role",
  "demo.docsC.popExTitleWhy":
    'Adds title to switch to opaque paper + PanelHeader close button and passes role="dialog" explicitly since Popover omits ARIA role by default.',
  "demo.docsC.popInherit":
    "PopoverProps explicitly accepts id, role, style, className, onKeyDown and children without HTMLAttributes or ref. Place other aria-* attributes such as aria-labelledby on a child.",
  "demo.docsC.popMatFragNote":
    "MENU (from /styles) builds on GLASS_STRONG plus rounded-menu and p-1 for list-dense floating content; GLASS is the lighter 70% glass skin used by headerless Popover. Avoid nesting another rounded glass shell inside Popover children.",
  "demo.docsC.popMatGlass":
    "GLASS = glass-optics border border-glass-line bg-glass shadow-glass backdrop blur/saturate. Its bg-glass fill is --glass-bg (70% light / 68% dark / 76% black), NOT 78%; 78% on light/dark belongs to the --glass-line hairline (95% on black). By contrast GLASS_STRONG / MENU fill bg-glass-strong is 92% in every tier. Used here with rounded-menu only (no p-1), so children supply their own inset spacing.",
  "demo.docsC.popMatMenu":
    'MENU = cn(GLASS_STRONG, "rounded-menu p-1"): 92% strong glass, glass-optics static refraction, rounded-menu corners and 4px inner padding for rows.',
  "demo.docsC.popMatSummary":
    "Headerless Popovers act as floating chrome on glass, while passing title switches to opaque paper for titled settings or form surfaces. Reading dialogs belong on Modal paper rather than glass.",
  "demo.docsC.popMatTitled":
    "Titled panels use rounded-menu border border-line bg-surface paper-optics p-0 shadow-pop. Their sticky bottom scroll cue fades from-surface instead of from-glass-strong.",
  "demo.docsC.popPropAlign":
    "Cross-axis alignment relative to the anchor when width is not matched or pinned wide. Final horizontal offset is always clamped 8px inside the viewport.",
  "demo.docsC.popPropAnchorRef":
    "Ref to the trigger element. Presses inside this anchor are ignored by outside-dismiss, so trigger toggles work reliably; placement measures its bounding rect.",
  "demo.docsC.popPropChildren":
    'Body content inside a flex-1 overflow-y-auto scroller. Structure is unrestricted, but custom role="menu" usage requires valid menuitem descendants.',
  "demo.docsC.popPropClassName":
    "Merged on the fixed panel after layout and default width classes (w-76 unless width is matched to anchor or pinned wide).",
  "demo.docsC.popPropContainer":
    "Portal target overriding overlayMenuHost and document.body. Pass a native dialog or top-layer panel so Popover shares its stacking context.",
  "demo.docsC.popPropFocusOnOpen":
    "Moves focus on open into the first focusable child (or the panel itself at tabIndex -1) when focus is not already inside. Default leaves focus on the trigger.",
  "demo.docsC.popPropId":
    "Id set on the floating panel div. Reference it from the trigger's aria-controls alongside aria-expanded={open}.",
  "demo.docsC.popPropMatchWidth":
    "Sets panel width to the anchor's rounded bounding width for select-like triggers, leaving placement and max-height logic unchanged.",
  "demo.docsC.popPropOnClose":
    "Fired on top-layer Escape, outside pointer or touch interaction, window resize, or scrolling that hides the anchor. Must update host open state.",
  "demo.docsC.popPropOnKeyDown":
    "React keydown handler on the panel div, intended for your own ArrowUp/ArrowDown menu focus logic since Popover implements no menu key model.",
  "demo.docsC.popPropOpen":
    "Controlled state driven by a 150ms useExitPresence transition. While closing, the panel stays mounted but inert with pointer-events-none, playing glass-out or paper-out by material.",
  "demo.docsC.popPropRole":
    'Explicit ARIA role on the floating panel (such as "dialog" for settings forms). Unset by default even when titled, so pair aria-haspopup and aria-expanded on the trigger.',
  "demo.docsC.popPropSide":
    'Preferred edge: "auto" places below and flips above when space below is insufficient and space above is larger (with extra clearance heuristics for wide panels).',
  "demo.docsC.popPropStyle":
    "Inline styles merged after computed fixed positioning. Caller maxHeight is combined with the measured viewport-room cap via CSS min() so neither limit is dropped.",
  "demo.docsC.popPropTitle":
    "Sticky header content rendered via PanelHeader with a close button (label from misc.close). Switches the panel to an opaque paper surface with paper-in and paper-out transitions.",
  "demo.docsC.popPropVariant":
    "Selects glass skin for headerless panels. Ignored whenever title is set because titled Popovers always use opaque paper.",
  "demo.docsC.popVarGlass":
    'Headerless lighter glass: cn("rounded-menu", GLASS) using bg-glass (--glass-bg = --surface 70% on light, 68% on dark, --surface-2 76% on black) with glass-optics — no p-1 padding. For stronger 92% bg-glass-strong glass use the default strong/MENU variant.',
  "demo.docsC.popVarMatch":
    "Sets inline width to the anchor's rounded pixel width and skips the default w-76 (304px) width class; align offsets are ignored in this mode.",
  "demo.docsC.popVarStrong":
    "Default headerless surface: MENU fragment (GLASS_STRONG + rounded-menu p-1) on 92% strong optical glass with glass-optics refraction and built-in padding.",
  "demo.docsC.popVarTitled":
    "Switches away from glass to opaque rounded-menu border-line bg-surface paper-optics p-0 shadow-pop and renders a PanelHeader with close X at the top.",
  "demo.docsC.popWhen":
    "Anchor-attached menus, filter bars or compact settings that close on outside interaction without trapping Tab or locking scroll. Use Modal for modal decisions and Dropdown or Select for option lists.",
  "demo.docsC.rCardsBehPaperChips":
    'PaperCard footer chips render in fixed order: PDF (accent chip), HTML and DOI (outline chips, DOI in mono), Altmetric link (when doi exists) and Tag size="xs" hashtags. DOI base strips trailing slashes from globals.doi_resolver and prepends https:// unless already http. External links hardcode target="_blank" rel="noreferrer" rather than following results_on_new_tab.',
  "demo.docsC.rCardsBehPaperMeta":
    "PaperCard meta row is a single-line horizontally swipeable META_ROW_SWIPE strip showing formatDate(published_date), up to 3 authors (plus localized et_al beyond 3, falling back to author), journal volume/issue/pages and comments. Thumbnails render at 112px square (h-28 w-28) inside a ThumbZoomButton.",
  "demo.docsC.rCardsBehProductMeta":
    "ProductCard extends MetaLine with optional chips: price (font-semibold text-ink + tag icon), shipping (truck icon) and source_country (globe icon). Thumbnail uses h-28 w-28 ThumbZoomButton. Clean anatomy — no shopping-cart or price-history widget built in.",
  "demo.docsC.rCardsBehSnippetFallbacks":
    'Snippet fallbacks differ by card: DefaultCard and VideoCard fall back to t("no_description") when content_html is empty, whereas PaperCard and ProductCard omit Snippet entirely unless content_html is non-empty. Cards own their outer frame (TextResultCard uses CARD_FLAT at natural height), so render them directly without an extra wrapping card.',
  "demo.docsC.rCardsBehVideoIframe":
    "Inline playback requires result.iframe_src to mount MediaEmbed; a video watch page URL in result.url alone produces a normal link card with no preview.",
  "demo.docsC.rCardsBehVideoModes":
    "VideoCard layout depends on thumbnail: without one, an outline Play chip (aria-pressed) toggles an inline MediaEmbed; with one, a right-hand w-40 aspect-video thumbnail link shows a dark play-disc overlay when iframe_src exists. Playing swaps the thumbnail for a TilePreviewOverlay plus MediaEmbed with its own close button.",
  "demo.docsC.rCardsInherit":
    "CardProps is declared in cardParts.tsx and re-exported as a type from /results. The cards export only from @hezhijie0327/zjdesign/results (not root) and accept no className or ref through CardProps.",
  "demo.docsC.rCardsMatChips":
    "CHIP_META_ACCENT highlights the primary scholarly action (PDF) while secondary links use CHIP_META_OUTLINE — soft meta chips, not heavy stamps.",
  "demo.docsC.rCardsMatFragNote":
    "From /styles: META_ROW_SWIPE makes single-line metadata swipeable without a scrollbar, CHIP_META_ACCENT and CHIP_META_OUTLINE share the 20px meta-chip tier, and TILE_ACTION_DARK draws scrim-backed media action discs. RESULT_CARD is a cardParts constant extending CARD_FLAT.",
  "demo.docsC.rCardsMatPlayDisc":
    "TILE_ACTION_DARK is a fixed-dark over-media disc (bg-scrim backdrop, white glyph, accent hover fill with PRESS scale) for play buttons over video thumbnails, keeping contrast on bright posters.",
  "demo.docsC.rCardsMatSummary":
    "Category cards share the flat CARD_FLAT result shell overridden to p-3 at natural content height, so switching verticals keeps a steady rhythm. Accent or outline meta chips separate document links from media play discs.",
  "demo.docsC.rCardsMatSwipe":
    "META_ROW_SWIPE enables single-line horizontal touch scrolling of long author/venue lists without wrapping into tall meta blocks.",
  "demo.docsC.rCardsPropAutoOpenMap":
    "Shared CardProps field meant for map-template cards; PaperCard, VideoCard and ProductCard ignore it (DefaultCard ignores it too).",
  "demo.docsC.rCardsPropEager":
    "Used by VideoCard for thumbnail loading (and by DefaultCard), but ignored by PaperCard and ProductCard which do not forward eager to their thumbnails.",
  "demo.docsC.rCardsPropGlobals":
    "Full GlobalData required by type even though cards read only a few fields: results_on_new_tab for link targets and doi_resolver (PaperCard) for DOI URLs.",
  "demo.docsC.rCardsPropResult":
    "ResultItem wire object. PaperCard reads authors, venue and doi fields; VideoCard reads length, views, iframe_src and thumbnail; ProductCard reads price, shipping and source_country.",
  "demo.docsC.rCardsVarCardProps":
    "CardProps shared verbatim across DefaultCard, PaperCard, VideoCard and ProductCard.",
  "demo.docsC.rCardsVarPaper":
    "PaperCard: authors/venue meta row, optional abstract, PDF/HTML/DOI/Altmetric chips and #tags.",
  "demo.docsC.rCardsVarProduct":
    "ProductCard: price/shipping/country icons in meta line and optional abstract/thumbnail.",
  "demo.docsC.rCardsVarVideo":
    "VideoCard enables inline MediaEmbed preview only when result.iframe_src is truthy; otherwise renders thumbnail links with a play disc or an outline Play button.",
  "demo.docsC.rCardsWhen":
    "Specialized search verticals: PaperCard for scholarly papers, VideoCard for video results with optional inline playback, and ProductCard for shopping items. All three share CardProps from /results and draw their own card frame.",
  "demo.docsC.rFlowBehCardListKeys":
    "CardList takes entries, globals, selected, autoOpenMap (default false), spaced (default true) and optional renderItem. selected matches entry.index (global index) rather than array position. Default ResultCard sets autoOpenMap only for the first map entry (when autoOpenMap is true) and eager={index < 4}. spaced={false} removes vertical list spacing.",
  "demo.docsC.rFlowBehEntriesOf":
    "entriesOf(results) is a pure helper returning { result, index } pairs; CardListEntry is not exported from /results, so derive it with ReturnType<typeof entriesOf>. CardList keys combine content identity (url or title_text plus duplicate-occurrence suffix) rather than bare index, and renderItem receives (result, entry.index) with the page-global index.",
  "demo.docsC.rFlowBehMixedCategories":
    "MixedFlow folds items in the nine STRIP_CATEGORIES (images, stock images, videos, music, files, movies, packages, apps, products) into horizontal strips placed at each category's first result; other results keep their original order as ResultRow rows with selected matched to entry.index and ResultCard eager={index < 4}.",
  "demo.docsC.rFlowBehMixedSwitch":
    'Each category strip is a section with aria-label, translated heading (cat_<category> key with capitalized fallback), result count and an aria-pressed Button (initial false). Clicking switches Collection between variant="strip" and "grid" as a layout-mode toggle rather than a disclosure, keeping items mounted.',
  "demo.docsC.rFlowMatFragNote":
    "OUTLINE_PILL (from /styles) is the bordered pill action with accent hover used for manual Load more. CHIP_OUTLINE_SM and CHIP_OUTLINE_SM_IDLE give MixedFlow strips their compact 24px-min-height outline chips.",
  "demo.docsC.rFlowMatPill":
    'OUTLINE_PILL = inline-flex rounded-full border border-line bg-surface px-4 py-2 text-control — manual Load more button skin (error Retry uses Button variant="outline").',
  "demo.docsC.rFlowMatStripChip":
    "MixedFlow strip header toggle uses CHIP_OUTLINE_SM with CHIP_OUTLINE_SM_ACTIVE / CHIP_OUTLINE_SM_IDLE states plus PRESS.",
  "demo.docsC.rFlowMatSummary":
    "Pagination tail controls are quiet outline pills and divider lines on the page ground — no heavy card chrome around a list footer.",
  "demo.docsC.rFlowVarCardList":
    "CardList consumes entries from entriesOf(results) with spaced = true default and selected compared to entry.index.",
  "demo.docsC.rFlowVarMixed":
    "MixedFlow inline props: { results, globals, selected, autoOpenMap } — all four required, autoOpenMap has NO default.",
  "demo.docsC.rFlowVarSentinel":
    "Four-state tail sentinel combining IntersectionObserver auto-load with manual Load more button.",
  "demo.docsC.rFlowWhen":
    "Choose by flow layout: MixedFlow folds media verticals into horizontal strips while keeping web results in sequence, CardList renders a uniform card list with global indices, and InfiniteScrollSentinel sits at the tail for auto or manual paging.",
  "demo.docsC.rRowBehCardProps":
    "Cards taking CardProps ({ result, globals, autoOpenMap?, eager? }) read eager for immediate thumbnail loading, but DefaultCard ignores autoOpenMap (only map-aware ResultCard/CardList consult it).",
  "demo.docsC.rRowBehInlineProps":
    "ResultRow wrapper merges rounded-card (plus bg-surface ring-1 ring-accent-strong when selected) and sets data-hotkey-index. It adds no padding or resting border and skips fade-up animation so keyboard selection responds immediately.",
  "demo.docsC.rRowBehResultItemWire":
    "ResultItem requires nine fields: template, url, title_html, title_text, content_html, content_text, category, priority (strings) and engines (string[]). Cards read optional score, pretty_url, favicon, thumbnail, published_date, doi and pdf/html URLs when present. title_html and content_html render via dangerouslySetInnerHTML, so only pass pre-sanitized upstream HTML. Link targets read globals.results_on_new_tab.",
  "demo.docsC.rRowBehTextCardShell":
    'DefaultCard renders TextResultCard as a natural-height article on CARD_FLAT (p-3, scroll-mt-32), switching to bg-surface-2 when result.priority === "low". Rows render PrettyUrl (omitted when pretty_url is empty), Title from title_html, MetaLine and a 2-line Snippet with reserveSpace={false} and chipToggle (content_html falling back to t("no_description")). A thumbnail caps the text column at max-w-2xl.',
  "demo.docsC.rRowBehThumbAndEmbed":
    'When result.iframe_src or result.audio_src is present, DefaultCard shows an aria-expanded footer chip that expands an inline EmbedFrame or AudioPlayer. Audio errors switch to a role="alert" message, and collapsing stops playback. Thumbnails render a ThumbZoomButton for opening the zoom view.',
  "demo.docsC.rRowInherit":
    "ResultRow props are an inline { index, selected, children } type with no exported ResultRowProps alias. It renders a plain div with no role, aria-selected or ref, so announce active selection separately for assistive tech.",
  "demo.docsC.rRowMatChip":
    "Media expansion chips use CHIP_META_OUTLINE (compact rounded-full outline meta chip at 20px tier) so inline play/embed controls stay subordinate to result titles.",
  "demo.docsC.rRowMatFragNote":
    "CARD_FLAT (from /styles) is a flat rounded-card border-line bg-surface surface without shadow, extended by TextResultCard's local RESULT_CARD. CHIP_META_OUTLINE styles the compact 20px embed toggle chip.",
  "demo.docsC.rRowMatSelected":
    "Selected state paints ring-1 ring-accent-strong over bg-surface — crisp amber hairline without shifting layout or animating box-shadow.",
  "demo.docsC.rRowMatShell":
    "Result cards build on flat CARD_FLAT (bordered bg-surface without shadow), extended by cardParts' local RESULT_CARD with padding, hover border and scroll margin. Selection ring lives on ResultRow outside.",
  "demo.docsC.rRowMatSummary":
    "Cards rest on flat bg-surface paper (or bg-surface-2 for low priority) framed by CARD_FLAT hairlines, never glass. Selection highlight is an external ring drawn by ResultRow on the wrapper.",
  "demo.docsC.rRowPropChildren":
    "Card content rendered directly inside the unframed wrapper, conventionally one self-framed DefaultCard or specialized card.",
  "demo.docsC.rRowPropIndex":
    "Written to data-hotkey-index on the wrapper for keyboard navigation. Pass the page-global entry.index when inside CardList rather than local array position.",
  "demo.docsC.rRowPropSelected":
    "Adds the accent ring and bg-surface highlight on the rounded wrapper. Purely visual, with no ARIA selected state set automatically.",
  "demo.docsC.rRowVarCard":
    "Shared CardProps { result, globals, autoOpenMap?, eager? } (DefaultCard ignores autoOpenMap).",
  "demo.docsC.rRowVarEmbed": "Card footer chip toggles inline iframe embed or AudioPlayer with aria-expanded.",
  "demo.docsC.rRowVarSelected": "Applies bg-surface ring-1 ring-accent-strong immediately (no fade-up delay).",
  "demo.docsC.rRowVarWrapper": "Unframed div carrying rounded-card, selection ring and data-hotkey-index.",
  "demo.docsC.rRowWhen":
    "Selection and hotkey wrapper around a framed card such as DefaultCard. ResultRow draws no card chrome itself and only marks the selected ring, so render DefaultCard alone when selection state is not needed.",
  "demo.docsC.relAccordion": "Grouped accordion sections built on disclosure semantics and family motion tokens.",
  "demo.docsC.relActionDock": "Compact icon-and-label action strip with toggle or disclosure items.",
  "demo.docsC.relAlert": "Inline page-level status banner with fixed tone-driven ARIA live role.",
  "demo.docsC.relAppShell":
    "Full family chassis owning skip link, header slots, mobile nav sheet, footer and BackToTop.",
  "demo.docsC.relBackToTop": "Viewport-corner floating scroll button that appears after the fold threshold.",
  "demo.docsC.relButton": "Base stamp and field button atom with variant, size and press motion contracts.",
  "demo.docsC.relCapList": "Higher-level capped list composition pairing visible rows with overflow toggles.",
  "demo.docsC.relCardGallery": "Specialized result cards beyond general web rows (papers, products, code and more).",
  "demo.docsC.relChatBits": "ChatHeader and LoadingDots compact chat header primitives.",
  "demo.docsC.relChatSpine": "Full ChatMessage/ChatList/Composer spine composition.",
  "demo.docsC.relClampReveal": "Pixel-height clamp with a gradient scrim and expand/collapse pill.",
  "demo.docsC.relCollapse": "0fr to 1fr grid-height disclosure primitive that keeps children mounted by default.",
  "demo.docsC.relConfirm":
    "Single-question decision dialog prebuilt as cancel plus destructive/primary confirm on Modal.",
  "demo.docsC.relConfirmDialog":
    "One-question modal wrapper with fixed cancel/confirm button pairing and no form wrapper.",
  "demo.docsC.relCopyButton": "Clipboard button supporting string or async values with swap or toast feedback.",
  "demo.docsC.relDrawer": "End-anchored paper side panel for secondary tasks and inspection rails.",
  "demo.docsC.relDropdown": "Menu-style option list with keyboard typeahead and menu item roles.",
  "demo.docsC.relEmptyMeta": "Search empty states, corrections and suggestion pills.",
  "demo.docsC.relFooter": "Standard hairline footer band on the shared MEASURE track.",
  "demo.docsC.relFormDialog": "Modal form composition with native implicit submit and a submit-only busy lock.",
  "demo.docsC.relImageAtom":
    "Image primitive with caption, eager loading, fade and fallback slots used inside the viewer stage.",
  "demo.docsC.relImageAtomShort": "Base image atom with loading states, fallback slot and optional caption.",
  "demo.docsC.relImageResultsGrid": "Search image grid that opens the results-domain ImageLightbox desk viewer.",
  "demo.docsC.relInfoboxComp": "Knowledge infobox card with clamped attributes, images and suggestion chips.",
  "demo.docsC.relInput": "Optical field-optics text input primitive for form dialogs and inline edits.",
  "demo.docsC.relLightboxDirect":
    "Direct comparison of controlled Lightbox shell, mount-driven LightboxViewer and results desk viewer.",
  "demo.docsC.relLightboxRoot":
    "Delegated gallery root that opens LightboxViewer from clicks on inner images and figures.",
  "demo.docsC.relMarkdown": "Package Markdown renderer used inside report and answer surfaces.",
  "demo.docsC.relMeter": "Accessible progress/meter atom with clamped value and scaleX animation.",
  "demo.docsC.relMobileChrome":
    "Mobile safe-area and bottom tab bar primitives that share fixed chrome height budgets.",
  "demo.docsC.relMobileChromeShort": "Mobile safe-area insets and bottom tab bar companions for small-screen shells.",
  "demo.docsC.relMobileMenu": "In-place fixed glass navigation sheet for narrow viewports without a modal scrim.",
  "demo.docsC.relModal": "Centered paper dialog on a warm blurred scrim with overlay-stack focus and Escape handling.",
  "demo.docsC.relMonitorFrame":
    "Matte paper-optics monitor housing with continuous seam strips and a pure-black well for ActionDock.",
  "demo.docsC.relNoteRow": "Paper index row composing ISO date, title, optional badges and trailing ArrowUpRight.",
  "demo.docsC.relPageFrame": "Bounded body track plus an optional 4px-grid end or start rail sharing MEASURE edges.",
  "demo.docsC.relPanelHeader": "Opaque card and sheet header bar with optional close action and title slots.",
  "demo.docsC.relPaperSheet": "Torn-edge cotton sheet composing seeded Tape, torque tilt and optional ruling.",
  "demo.docsC.relPopover": "Anchor-positioned floating panel for menus and compact settings without modal focus trap.",
  "demo.docsC.relPostmark": "Physical postal stamp component for paper dossiers and filing marks.",
  "demo.docsC.relReader":
    "Long-form reader composition pairing a bounded article measure with table-of-contents navigation.",
  "demo.docsC.relReportPaper":
    "Report-grade paper document header with postmark stamp, meta line and action footer on ./ai.",
  "demo.docsC.relResultCardsScene": "PaperCard, VideoCard and ProductCard wire-driven cards.",
  "demo.docsC.relResultRowsScene": "ResultRow wrapper with DefaultCard selection and embed toggles.",
  "demo.docsC.relResultsAnswers":
    "Plugin answer tier covering weather, stock, unit, translation and calculator leaves.",
  "demo.docsC.relResultsFlow": "Mixed category flow, CardList and infinite scroll sentinel states.",
  "demo.docsC.relResultsImageGrid": "Results-domain image grid with internal desk lightbox integration.",
  "demo.docsC.relResultsSidebar": "Results sidebar with infoboxes and POST URL copy plus DebugPanels.",
  "demo.docsC.relSearchBox": "TipTap-powered SearchBox input engine with field and bare variants.",
  "demo.docsC.relSelect": "Select control with listbox semantics and portaled option menu.",
  "demo.docsC.relSourcesRail": "Canonical AiSearchSources rail with cited/crawled filters and CapList.",
  "demo.docsC.relStatusRow": "StatusChip dot readouts arranged in labelled rows with trailing action slots.",
  "demo.docsC.relStreamingEngine": "StreamingMarkdown incremental freeze and stream reveal engine.",
  "demo.docsC.relTape": "Deterministic translucent masking tape atom positioned by seed hash and optional corner.",
  "demo.docsC.relTileAnatomy": "Tile and card internal building blocks (thumbs, badges, overlays).",
  "demo.docsC.relToast": "Transient floating glass notifications driven by the dependency-free toast() bus.",
  "demo.docsC.relToolViews":
    "ToolCallRow and AI tool-call view adapters, including DirectAnswerCard's canonical gallery home.",
  "demo.docsC.relToolViewsDirect":
    "Tool-call result row framework and view adapters, which is the canonical home of DirectAnswerCard in the component gallery.",
  "demo.docsC.relUsageFooter": "Token and run usage summary footer for AI conversation surfaces.",
  "demo.docsC.relViewLayouts": "ResultsView and overall search results page layout switchers.",
  "demo.docsC.reportExStampTitle": "ReportPaper settled filing postmark & prose root",
  "demo.docsC.reportExStampWhy":
    "Uses settled with a YYYY-MM-DD stampDate string (returned verbatim) plus stampLabel, footer action and plain prose children directly on ReportPaper's built-in .zjs-prose root.",
  "demo.docsC.rpBehProseRoot":
    "Article merges PAPER_CARD with prose body classes (zjs-prose, p-5 sm:p-8) and className, producing straight 0° cotton paper without torn edges or tape. The cover header renders unconditionally above the body with a bottom rule.",
  "demo.docsC.rpBehStampDateFormats":
    "filingDateOf normalizes stampDate as follows: undefined, null or blank string yields no stamp (null); a string is trimmed and returned verbatim (recommended YYYY-MM-DD, never parsed or reformatted); a number becomes new Date(stampDate) formatted as local YYYY-MM-DD (not UTC toISOString, null when invalid). Prefer YYYY-MM-DD strings for timezone-stable SSR output.",
  "demo.docsC.rpBehStampGate":
    'The postmark renders only when settled && date !== null, so streaming drafts never show a stamp even with stampDate set. It renders a 112px accent Postmark with label stampLabel ?? t("ai_report_stamp_label"), decorative={false} so screen readers read it, and stamp animation gated by useMotionAllowed().',
  "demo.docsC.rpInherit":
    "ReportPaperProps on /ai declares 10 props without HTMLAttributes spread, ref or id. DocumentView places section anchor ids on inner section elements.",
  "demo.docsC.rpPropChildren":
    "Body content rendered inside the article after the cover header. The article already carries zjs-prose and zjs-answer-body, so pass headings, paragraphs and lists directly without wrapping them in another prose card.",
  "demo.docsC.rpPropClassName":
    "Merged on the article after PAPER_CARD and prose body padding classes, so Tailwind padding utilities override the default p-5 sm:p-8.",
  "demo.docsC.rpPropEyebrow":
    "Optional small EYEBROW overline above the document H1 (monospace, uppercase, wide tracking).",
  "demo.docsC.rpPropFooter":
    "Optional left-side action area in the bottom footer row opposite the postmark. The footer element renders when footer is truthy or the stamp is shown.",
  "demo.docsC.rpPropMetaLine":
    "Optional meta node below subtitle inside wrapper mt-3 font-mono text-xs text-ink-3 (audit numbers, date, run metadata).",
  "demo.docsC.rpPropSettled":
    "Default false. Controls whether the filing Postmark renders (requires BOTH settled === true and a non-null formatted stampDate).",
  "demo.docsC.rpPropStampDate":
    "Accepts a YYYY-MM-DD string returned verbatim (shown only when settled and non-null), a millisecond epoch formatted in local time, or null/blank for no stamp. Format details under filingDateOf apply.",
  "demo.docsC.rpPropStampLabel":
    'Label text passed to Postmark; defaults to package i18n t("ai_report_stamp_label") when omitted and stamp is shown.',
  "demo.docsC.rpPropSubtitle":
    "Optional subtitle below H1 in cover header (serif/muted rhythm) separated by bottom header border.",
  "demo.docsC.rpPropTitle":
    "Cover H1 title (text-[length:var(--prose-h1-size)]) inside the article's top <header>; passed to print/outline by wrappers.",
  "demo.docsC.sbBehBusyBeatsDisabled":
    "busy is checked before disabled and split, and the busy Stop button is not passed disabled. While busy={true}, Stop remains clickable even with disabled={true} so streams stay interruptible; guard inside onStop if a state must block stopping.",
  "demo.docsC.sbBehChevronEnabledWhenDisabled":
    "When non-busy with disabled={true}, the main send segment is disabled and dimmed, but the split chevron segment receives no disabled prop and still opens the send-key menu for selection. Account for that in interaction tests or wrap the menu callback.",
  "demo.docsC.sbBehNoKeyHandling":
    "SendButton has NO keyboard onKeyDown handler for sending: sendKey behavior (Enter vs Shift+Enter vs Cmd/Ctrl+Enter) is implemented by the HOST editor's onKeyDown (or package Composer), as in our example with event.nativeEvent.isComposing guard. SendButton only handles pointer clicks on its segments and menu selection.",
  "demo.docsC.sbBehSendKeyControlled":
    'SendKeyBehavior is "enter-send", "shift-enter-send" or "mod-enter-send". Effective selection is controlled sendKey ?? internal state. Choosing a ChatMenu option always closes the menu, updates internal state, writes localStorage and calls onSendKeyChange?.(next). sendKey controls only the checked menu item; it does not change SendButton\'s click action.',
  "demo.docsC.sbBehSendKeyStorage":
    'Uncontrolled initial state reads localStorage[sendKeyStorageKey] once on mount, falling back to legacy key "zjs.send-key" when using the default key, then "enter-send" (storage errors caught). Selecting a menu option always writes localStorage, including in controlled mode. Default sendKeyStorageKey is "zj.chat.send-key" (constant SEND_KEY_STORAGE is not exported from /chat). Give sibling instances distinct keys so they do not overwrite one another.',
  "demo.docsC.sbBehStampsAndStopTone":
    'Enabled split capsule uses amber ink-stamp styling (bg-accent-strong, text-accent-contrast, hover elevation); disabled uses bg-surface-2 with an inset ring and no shadow. busy Stop uses SEND_BTN_STOP (dark ink stamp) when stopTone="ink" (default) and bg-danger text-on-danger when stopTone="danger". Non-split mode uses IconButton variant="primary".',
  "demo.docsC.sbBehThreeBranches":
    "SendButton resolves in priority order: busy renders one round ink (or danger) Stop button with a filled square glyph calling onStop; split={false} renders a round primary send IconButton calling onSend; default split renders a 36px pill with a main send segment and a chevron opening a top-aligned ChatMenu of three SendKeyBehavior radio options.",
  "demo.docsC.sentBehAutoObserve":
    'InfiniteScrollSentinel observes with useInView({ rootMargin: "320px", once: false }) and calls onNext in an effect when inView, hasMore and neither loading nor error hold. Staying inside the 320px margin therefore chains another fetch whenever loading flips false, until scrolled out or hasMore is false. A manual Load more button also renders in idle state.',
  "demo.docsC.sentBehPrecedence":
    'Exact state precedence (first match wins): 1) !hasMore -> role="status" with <Divider label={t("infinite.end")} /> — wins EVEN IF loading or error is also true; 2) error -> role="alert" error text + Retry Button; 3) loading -> role="status" Spinner + loading label; 4) idle -> manual Load more Button on OUTLINE_PILL calling onNext.',
  "demo.docsC.sentBehWrapperStable":
    "Outer wrapper div (aria-busy={loading && hasMore}, mt-4) stays mounted across all states so the IntersectionObserver target never goes stale. When IntersectionObserver is missing (such as SSR), useInView falls back to inView = true.",
  "demo.docsC.sentInherit":
    "InfiniteScrollSentinel uses inline { onNext, error, loading, hasMore? } props with no exported Props alias, className or ref. Its outer mt-4 div stays mounted across states.",
  "demo.docsC.sentPropError":
    'When true, renders a role="alert" error row with a Retry outline button calling onNext. Automatic intersection loading pauses until error clears.',
  "demo.docsC.sentPropHasMore":
    'Optional boolean default true. When false, renders end divider role="status" and disables both auto and manual next (and aria-busy is false).',
  "demo.docsC.sentPropLoading":
    "Required boolean: shows loading status (Spinner + label) and suppresses auto onNext while true. Also drives aria-busy={loading && hasMore} on outer wrapper.",
  "demo.docsC.sentPropOnNext":
    "Called on intersection auto-trigger (when eligible), manual Load more click, or Retry click. Held in onNextRef so passing a new inline arrow each render does NOT retrigger loading by itself.",
  "demo.docsC.sentinelExStatesTitle": "Error and end states (never auto-fetching)",
  "demo.docsC.sentinelExStatesWhy":
    "Shows two states safe to render inline without background page loads: error (manual Retry only) and hasMore=false (end divider precedence).",
  "demo.docsC.sideBehEnginesPanel":
    'The engines panel expands via Collapse animateOnMount into a one-to-two-column grid: failed unresponsive_engines tuples appear first in original order with warning icon and reason, followed by timings sorted descending with round1(time) and a Meter (max = data.max_response_time || 1). Clicking an engine calls open("/stats?engine=" + encodeURIComponent(name), t("engine_stats")); default open is a no-op until the host supplies one.',
  "demo.docsC.sideBehExportClick":
    "The results panel offers a Copy search URL button (disabled without searchUrl) plus export links when searchUrl and globals.search_formats are non-empty, ordered rss, json, csv, xml then remaining formats, alongside a permanent MD chip and a Print button (window.print()). Plain clicks prevent default and run client-side downloadResults plus a toast; modified clicks (meta/ctrl/shift/alt) navigate to the server URL.",
  "demo.docsC.sideBehInitialOpenPanel":
    'DebugPanels initial openPanel state ("engines" | "results" | null): starts as "engines" IFF hasEnginesPanel && results.length === 0 (where hasEnginesPanel = unresponsive_engines.length > 0 || timings.length > 0), else null — computed once at mount. At most one panel is open at a time; clicking the currently open toggle collapses it to null.',
  "demo.docsC.sideBehMetaLabels":
    'The top meta row scrolls horizontally without a visible scrollbar. The results toggle is always present with aria-expanded and count results.length (pass merged results). The engines toggle renders only when hasEnginesPanel is true, labeled t("engines_messages") when results are empty or max_response_time is falsy (including 0), otherwise t("took") with the one-decimal timing. Optional actions render after the toggles.',
  "demo.docsC.sideBehPostUrlBox":
    'Sidebar renders a POST URL box only when data.globals.method === "POST": a collapsed-by-default Box titled t("search_url") with a CopyValueRow and a dir="ltr" pre showing shareUrl ?? "" (pass shareUrl or the field stays empty). GET requests show no share box here; GET URL copy and export live in DebugPanels.',
  "demo.docsC.sideBehPropContrast":
    "Sidebar and DebugPanels take different URL props: Sidebar expects shareUrl plus required onSearch (no searchUrl), while DebugPanels expects searchUrl plus required results (no shareUrl or onSearch). DebugPanels open is an overlay callback (url, title) => void defaulting to a no-op, not a boolean; supply it to handle engine-stat links.",
  "demo.docsC.sideBehSearchPageRequired":
    "SearchPageData requires every field except pending: globals is a full GlobalData, unresponsive_engines is [engine, reason] string tuples, timings holds { name, time }, and corrections/suggestions hold { q, title }. HTML strings in results and infoboxes are trusted wire HTML.",
  "demo.docsC.sideBehSidebarBody":
    'Sidebar renders <aside className="flex flex-col gap-3">: when data.infoboxes.length > 0, a <section aria-label={t("info")}> renders each <Infobox infobox={...} globals={data.globals} onSearch={onSearch} sourceKey = infobox:<index> />. Each Infobox already draws its own PAPER_CARD frame.',
  "demo.docsC.sideMatCardFlat":
    'CARD_FLAT = "rounded-card border border-line bg-surface" used on local Box sections in Sidebar and panel expansion containers (px-4 py-3) in DebugPanels.',
  "demo.docsC.sideMatFragNote":
    "Debug and sidebar chrome compose /styles fragments: CARD_FLAT boxes, META_TOGGLE disclosure rows, ICON_TILE_SOFT round accent-soft icon discs, META monospace labels, PILL neutral pills and SCROLLBAR_NONE horizontal strips.",
  "demo.docsC.sideMatScroll":
    "Top meta bar and tabular lists use SCROLLBAR_NONE / PILL / META helpers to keep compact density on narrow viewports.",
  "demo.docsC.sideMatSummary":
    "Sidebar boxes and debug expansion panels sit on flat CARD_FLAT surface sections separated by spacing — dense diagnostic chrome without glass or heavy stamps.",
  "demo.docsC.sideMatToggle":
    "Toggles use META_TOGGLE (inline-flex min-h-6 items-center gap-1 text-control) with aria-expanded and tiny carets; URL badge uses ICON_TILE_SOFT.",
  "demo.docsC.sideVarDebug":
    "Inline props: { data: SearchPageData; results: ResultItem[]; searchUrl?: string; open?: (url: string, title: string) => void; actions?: ReactNode } — prop is searchUrl (NOT shareUrl) and open is a callback.",
  "demo.docsC.sideVarSidebar":
    "Inline props: { data: SearchPageData; shareUrl?: string; onSearch: (q: string) => void } — prop is shareUrl (NOT searchUrl), no className.",
  "demo.docsC.sideVarWire":
    "SearchPageData requires all fields except pending? (including globals, q, suggestions, corrections, answers, infoboxes, results, unresponsive_engines, timings, search_formats via globals, etc.).",
  "demo.docsC.sideWhen":
    "Sidebar fills a results rail with Infobox knowledge panels and the POST search-URL disclosure box. DebugPanels sits above results for engine timing diagnostics, URL copy, format export and print. Both consume SearchPageData.",
  "demo.docsC.signBehGateFocus":
    "Without onClose, initial focus lands on the dialog panel itself (no X). With onClose, initial focus lands on the X button because it carries data-dialog-close. Both modes trap Tab, lock body scroll via Modal, and restore prior focus on close.",
  "demo.docsC.signBehPasswordBusy":
    "Submit ignores re-entry while busy, sets busy true, and runs Promise.resolve(onSubmit(username, password)).finally(() => setBusy(false)). Only the submit button is disabled while inputs remain editable. onSubmit must not throw synchronously (a throw before Promise.resolve leaves busy stuck true) and should handle its own rejections to avoid unhandled rejections.",
  "demo.docsC.signBehPasswordFields":
    "Fields use Field labels wired by useId, native required validation before onSubmit, and invalid={Boolean(failedLabel)} on password (setting aria-invalid and danger border/ring). Enter triggers native implicit form submit; the host sets failedLabel from its auth response and flips open on success.",
  "demo.docsC.signBehPasswordProps":
    "PasswordSignInDialog omits ctaHref and ctaLabel and instead requires usernameLabel, passwordLabel, submitLabel and onSubmit (7 required props total with open, brand and title). description, failedLabel, requiredLabel, onClose, closeLabel and className are shared.",
  "demo.docsC.signBehPasswordState":
    "Username, password and busy live in useState above Modal. Because closing Modal unmounts only its inner DOM, typed credentials persist across close and reopen unless the host conditionally unmounts or keys the dialog. Neither failure nor success clears fields automatically.",
  "demo.docsC.signExPassTitle": "PasswordSignInDialog with host-owned failure & async submit",
  "demo.docsC.signExPassWhy":
    "Shows async onSubmit returning a promise (avoiding synchronous throws so busy resets in finally), failedLabel driving password aria-invalid and setOpen(false) closing the gate on success.",
  "demo.docsC.signInherit":
    'Both sign-in prop interfaces are closed without HTMLAttributes spread or ref. PasswordSignInDialog fixes its inputs to type="text" autoComplete="username" and type="password" autoComplete="current-password".',
  "demo.docsC.signMatBrand":
    'BRAND_DOT = "ms-[0.14em] inline-block size-[0.25em] rounded-full bg-brand-period" — a token-driven warm gold period sized relative to the brand font size (em).',
  "demo.docsC.signMatCta":
    "SignInDialog primary action uses BTN_PRIMARY styling (ink-stamp satin crest, bg-accent-strong, text-accent-contrast and PRESS) via a local SIGN_IN_BUTTON class string on an anchor element. Press feedback is CSS-only without JS pointer sheen.",
  "demo.docsC.signMatField":
    "Credential fields use INPUT field-optics styling with shared INPUT_FOCUS_WITHIN and invalid states, aligning focus and error rings with every other form in the family.",
  "demo.docsC.signMatFragNote":
    "BRAND_DOT (em-scaled accent period) and BTN_PRIMARY (amber ink-stamp capsule with lift and press detent) ship from /styles and compose inside SignInNote. SIGN_IN_BUTTON is a local alias in the component file, not a separate export.",
  "demo.docsC.signMatSummary":
    "Both dialogs sit on Modal's opaque bg-paper MODAL_PANEL with paper-optics, accented by a brand period and an amber ink-stamp primary action. Dialog bodies stay on paper rather than glass.",
  "demo.docsC.signPropBrand":
    "Product wordmark text in semibold serif text-xl with an automatic BRAND_DOT gold period appended right after it, so omit your own trailing period.",
  "demo.docsC.signPropClassName":
    'Merged on the Modal panel after SignInNote defaults "max-w-sm p-6 text-center" via cn() — max-w-* overrides narrow by default (max-w-sm = 24rem).',
  "demo.docsC.signPropCloseLabel":
    "Forwarded through SignInNote to Modal's closeLabel for the X IconButton; defaults to catalog misc.close when omitted and onClose is set.",
  "demo.docsC.signPropCtaHref":
    "Target URL of the SSO CTA BareLink (<a>). Use a real https or auth-route URL in production; the component renders a plain anchor and performs no client-side router push by itself.",
  "demo.docsC.signPropCtaLabel": "Visible label inside the full-width primary-styled CTA link.",
  "demo.docsC.signPropDescription":
    "Optional muted paragraph below the h2 title (mt-1.5 text-sm leading-relaxed text-ink-3) explaining why sign-in is needed.",
  "demo.docsC.signPropFailedLabel":
    "Optional danger-colored line (mt-3 text-xs font-medium text-danger) rendered ABOVE the action area when truthy. On PasswordSignInDialog it also marks the password Input invalid={true}.",
  "demo.docsC.signPropOnClose":
    "Presence, not just identity, switches the gate mode: omit for a non-dismissible auth gate; provide a state-updating callback for a dismissible sign-in modal. Pass closeLabel to localize its X button.",
  "demo.docsC.signPropOpen":
    "Host-controlled gate visibility. Keep open=true while unauthenticated and flip to false after successful auth; open={false} plays Modal's normal 150ms exit.",
  "demo.docsC.signPropRequiredLabel":
    "Optional muted footnote (mt-3 text-xs text-ink-3) rendered BELOW the action/form (e.g. policy or invite-only note).",
  "demo.docsC.signPropTitle":
    "Dialog h2 heading (text-base font-semibold text-ink) inside SignInNote; Modal's accessible label comes from SignInNote's wiring (title-based).",
  "demo.docsC.signVarClosable":
    "Passing onClose sets dismissible=true and showClose=true: X renders, Escape and scrim close, and X receives initial focus (via data-dialog-close).",
  "demo.docsC.signVarGate":
    "Omitting onClose makes SignInNote compute dismissible = false and pass open={open}, onClose={undefined}, showClose={false} to Modal: no X, scrim disabled, Escape swallowed — a true auth gate (still hidden whenever host sets open=false).",
  "demo.docsC.signVarPassword":
    "PasswordSignInDialog replaces the CTA link with a native <form> containing username/password Inputs and a primary submit Button. Its Props interface differs (see Behavior).",
  "demo.docsC.signVarSso":
    "SignInDialog renders a full-width amber ink-stamp anchor (BareLink to ctaHref with label ctaLabel). Clicking navigates via host SSO routing rather than running a form handler.",
  "demo.docsC.signWhen":
    "Sign-in gates sharing one centered paper SignInNote shell: SignInDialog for an SSO link and PasswordSignInDialog for credentials. Both take open from host auth state and perform no network requests themselves.",
  "demo.docsC.statusBehChipProps":
    'StatusChip props are { tone: StatusTone; text: string; size?: "default" | "compact" } — size defaults to "default" (PANEL_STATE_CHIP). StatusRow always renders StatusChip at default size (it does not forward a size prop).',
  "demo.docsC.statusBehDotAria":
    'StatusChip root is <span role="img" aria-label={text}> containing an aria-hidden size-1.5 rounded-full dot plus visible text. Screen readers hear the state once via aria-label without redundant dot semantics.',
  "demo.docsC.statusBehNotAlertTone":
    "StatusTone is not assignable to Alert tone: StatusChip has pending/demo/idle where Alert has info/warning, and StatusChip has no warning/info. Convert at host boundaries rather than casting.",
  "demo.docsC.statusBehPendingIdle":
    "Color mapping: ok -> border-ok/60 text-ok + bg-ok dot; demo -> border-accent/60 text-accent + bg-accent-strong dot; danger -> border-danger/60 text-danger + bg-danger dot; pending -> text-ink-3 + bg-warning amber dot; idle -> text-ink-3 + bg-line quiet dot. Use pending for transitional work, idle for inactive/not-shared state.",
  "demo.docsC.statusExActionTitle": "Action row plus compact chip readouts",
  "demo.docsC.statusExActionWhy":
    'Pairs StatusRow children (an xs outline action button) with standalone size="compact" StatusChip pills, showing both surfaces without modifying StatusRow\'s fixed internal chip size.',
  "demo.docsC.statusInherit":
    "StatusRowProps is a closed interface (label, tone, text, children) without className, ref, id or HTMLAttributes. Wrap it in your own container for borders, divide-y or spacing.",
  "demo.docsC.statusMatCompact":
    "STATUS_CHIP = inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 font-mono text-chip text-ink-2 — the 11px compact mono readout.",
  "demo.docsC.statusMatFragNote":
    "PANEL_ROW (min-h-11 label/control row) is for settings rows, STATUS_CHIP is the 24px mono chip inside StatusChip, and PANEL_STATE_CHIP is its 32px labeled sibling. All export from /styles.",
  "demo.docsC.statusMatPanelChip":
    "Default StatusChip and StatusRow chip skin from PANEL_STATE_CHIP + CHIP_TONE[tone] (border/ink tone color on paper pill).",
  "demo.docsC.statusMatRow":
    'PANEL_ROW = "flex min-h-11 items-center justify-between gap-4 px-4 py-2.5" — 44px minimum row height, justify-between label and status/action group.',
  "demo.docsC.statusMatSummary":
    "Status chips sit on opaque bg-surface paper pills with a small solid status dot — flat readouts, no optical glass or paper gradients needed.",
  "demo.docsC.statusPropChildren":
    "Optional trailing action elements rendered after StatusChip inside the right-side flex items-center gap-1.5 span (e.g. small outline Button).",
  "demo.docsC.statusPropLabel":
    "Left-hand caption rendered in a plain span with ROW_LABEL typography inside PANEL_ROW.",
  "demo.docsC.statusPropText":
    'Status text rendered inside StatusChip and also used as its role="img" aria-label (so keep it a concise human-readable state phrase).',
  "demo.docsC.statusPropTone":
    "StatusTone value forwarded straight to the inner <StatusChip tone={tone} text={text} /> — same dot and color semantics.",
  "demo.docsC.statusVarChip":
    'StatusChip({ tone, text, size = "default" }): standalone inline-flex pill. Pass size="compact" to switch from PANEL_STATE_CHIP to STATUS_CHIP (11px mono text-chip tier, h-6) for dense strips or card footers.',
  "demo.docsC.statusVarRow":
    "StatusRow({ label, tone, text, children? }): renders a PANEL_ROW flex justify-between div with a left label span and a right span grouping <StatusChip tone={tone} text={text} /> plus children (action buttons).",
  "demo.docsC.statusVarTone":
    "Five StatusTone values: ok, pending, demo, idle, danger — each maps to a dot background and chip border/text color independently of Alert tones.",
  "demo.docsC.statusWhen":
    "Use StatusRow in settings, device or monitoring panels for a left label paired with a StatusChip and optional trailing actions. Use StatusChip alone for compact inline status badges inside cards, toolbars or table cells.",
  "demo.docsC.tapeBehAriaSkin":
    'Tape always renders aria-hidden="true" and TAPE includes pointer-events-none, so it neither intercepts clicks on underlying content nor enters the accessibility tree.',
  "demo.docsC.tapeBehHashBits":
    "seedHash is a djb2 string hash accumulated with unsigned 32-bit math (>>> 0), and tapePhysics uses logical right shifts (>>>) so negative int32 hashes never sign-extend. Pure and deterministic for SSR.",
  "demo.docsC.tapeBehPaperSheetSibling":
    "Inside PaperSheet, Tape elements mount as siblings outside the torn-clip .paper-note face, so clip-path never cuts off the overhanging tape ends.",
  "demo.docsC.tapeBehParentClearance":
    "Because top is negative (-6..-9px) and position is absolute z-10, mount inside a relative parent and leave ~1rem of top clearance above headings or borders. Avoid overflow-hidden on a tight wrapper or the overhanging tape edge gets sliced off.",
  "demo.docsC.tapeBehPhysicsNumbers":
    "tapePhysics derives pose from hash h: top offset -(6 + (h % 4)) gives -6 to -9px, rotation (h % 2 === 0 ? 1 : -1) * (4 + ((h >>> 4) % 4)) gives ±4° to ±7° (never 0°), and side inset 24 + ((h >>> 2) % 5) * 4 gives 24 to 40px in 4px steps.",
  "demo.docsC.tapeExCornersTitle": "Explicit start, center and end corners",
  "demo.docsC.tapeExCornersWhy":
    "Pins the three placement modes with fixed seeds and top padding on each cell so the -6..-9px overhang never collides with surrounding cards.",
  "demo.docsC.tapeExSeedTitle": "Seed-chosen side when corner is omitted",
  "demo.docsC.tapeExSeedWhy":
    "Shows deterministic variation across two different content seeds without pinning corner — changing a seed changes side parity and angle together.",
  "demo.docsC.tapeInherit":
    'Tape renders a fixed span aria-hidden="true" with cn(TAPE, className) and style, accepting no children, HTMLAttributes spread or ref.',
  "demo.docsC.tapeMatFragNote":
    "Tape already applies TAPE (from /styles): paper-tape fiber texture, pointer-events-none, absolute z-10 placement, h-6 height and 80% accent-soft tint. Adjust width or offsets through className rather than re-applying TAPE.",
  "demo.docsC.tapeMatFragment":
    'TAPE = "paper-tape pointer-events-none absolute z-10 h-6 bg-accent-soft/80": 24px height, 10 z-layer, transparent to pointer events, amber-soft translucent base.',
  "demo.docsC.tapeMatLayer":
    "Tape uses pointer-events-none and z-10 so clicks pass through to content below and the strip rests above paper fibers but under dialog chrome. Position resolves against the nearest positioned ancestor.",
  "demo.docsC.tapeMatSkin":
    "paper.css .paper-tape paints a 100-degree fiber gradient from accent and surface tokens, cuts serrated ends with clip-path var(--tape-end-clip), and adds a soft contact shadow plus a 1px backdrop blur.",
  "demo.docsC.tapeMatSummary":
    "Physical fiber tape sits above cotton paper with translucent amber color mixing and soft contact shadow — optical tape skin, not a flat solid rectangle.",
  "demo.docsC.tapePropClassName":
    "Merges via cn() onto TAPE. Always include a width class such as w-20 or w-24 because TAPE sets h-6 height without a width (PaperSheet supplies w-28 by default).",
  "demo.docsC.tapePropCorner":
    'Optional placement selector "start" | "end" | "center". Omitting it chooses start or end deterministically from the seed hash parity.',
  "demo.docsC.tapePropSeed":
    "String hashed with djb2 seedHash into unsigned 32-bit values. Optional in TapeProps, but required in practice for tapePhysics positioning; on PaperTapeProps (PaperSheet) seed is REQUIRED.",
  "demo.docsC.tapeVarCenter":
    'Centers near top: left = calc(50% + drift) with drift in {-12, -6, 0, 6, 12}px and transform translateX(-50%) rotate(deg). A center tape on PaperSheet keeps tilt="auto" straight.',
  "demo.docsC.tapeVarNoSeed":
    "Without seed there is NO fallback physics: inline style is undefined, so neither top/inset/rotate nor corner is applied. Position via className yourself, or pass a seed (recommended).",
  "demo.docsC.tapeVarSeedSide":
    "When corner is omitted, side and rotation sign follow hash parity h % 2 (even hash to start with positive angle, odd hash to end with negative angle). Use a stable content seed rather than list index for SSR consistency.",
  "demo.docsC.tapeVarSide":
    "Explicit corner only fixes the edge: start sets insetInlineStart and end sets insetInlineEnd (at the 24/28/32/36/40px inset). Rotation sign still comes solely from seed hash parity h % 2 — explicit start can rotate negative and explicit end positive. The side/sign pairing (even hash -> start + positive, odd hash -> end + negative) applies only when corner is omitted.",
  "demo.docsC.tapeWhen":
    "Decorative, seed-deterministic strips of translucent amber masking tape pinning paper slips, photo frames or dossier corners. Purely a physical accent, never an interactive control or functional fastener.",
  "demo.docsC.timeBehCommitClose":
    'Both columns are List loop wheels. Clicking an hour row commits formatTime(h, parsed ? minute : 0) synchronously and keeps the Popover open; wheel-scrolling or arrow-stepping hours also updates time without closing. On minutes, detail.source === "click" commits formatTime(parsed ? hour : 0, m) AND closes the Popover, whereas "scroll" (snap settle) and "keyboard" sources commit and keep the panel open (iOS wheel behavior).',
  "demo.docsC.timeBehFieldTrigger":
    'Trigger is a Button variant="field" (type="button", font-mono, aria-expanded, aria-haspopup="dialog") with INPUT field optics (h-10). It opens an align="start" strong glass Popover sized w-56 p-3 with focusOnOpen. Inside the inner div[role="dialog"][aria-label=label], a grid-cols-2 header (mb-1 text-xs text-ink-3) shows localized Hour/Minute labels above a grid-cols-2 items-start gap-2 pair of List loop card={false} wheels.',
  "demo.docsC.timeBehInitialScroll":
    "Each List loop column mounts fresh on Popover open and centers its selected item in useLayoutEffect before paint by writing scroller.scrollTop = (N + selectedIdx - padRows) * 40 directly (middle copy slot, padRows = 2 for default 5 visible rows). No attachPanel ref callback and no scrollIntoView are used, so hour and minute never fight or scroll the outer page — for 09:30 both columns open with 09 and 30 on the exact same horizontal center band.",
  "demo.docsC.timeBehKeyboard":
    'Each loop listbox uses roving tabindex (0 on selected item, -1 on others); only middle-copy buttons have role="option" (outer clones are aria-hidden divs). ArrowDown/ArrowUp wrap modulo item count skipping disabled items, and Home/End jump to the first/last enabled item. All four keys preventDefault, emit the new value with detail.source === "keyboard", spring scrollTop to the nearest matching slot and move focus to that canonical button with preventScroll. Minute keyboard steps stay open. Enter/Space clicks natively; Escape bubbles untouched and closes the Popover.',
  "demo.docsC.timeBehOffStepMinute":
    "Base minute options are multiples of step below 60. If the current value parses and its minute is off-step, that exact minute is added and the list sorted numerically rather than rounded (ListItem id is String(m), title is padded mm). For example minuteStep 5 with 09:07 includes and selects Minute 07.",
  "demo.docsC.timeBehParseDisplay":
    'Trigger visible text is raw current || label — it does NOT reformat unpadded input ("9:05" displays as "9:05" in text-ink). Columns receive value=String(hour) and value=String(minute) from parseTime (falling back to 0 when unparsed), matched against ListItem id by LoopList. The selection indicator is one shared center band (rounded-field bg-accent-soft/80 border-y border-accent/20) with selected row text text-accent font-semibold — never per-item solid amber pills.',
  "demo.docsC.timeExOffStepTitle": "Off-step minute preservation & uncontrolled default",
  "demo.docsC.timeExOffStepWhy":
    'Shows value="09:07" with minuteStep={5} — open it to see 07 appended and selected — alongside an uncontrolled defaultValue with quarter-hour steps.',
  "demo.docsC.timeInherit":
    "TimePickerProps forwards no HTMLAttributes or ref (no name, form, required, id or onBlur; trigger id uses internal useId). Mirror the value into a hidden input for native form submission.",
  "demo.docsC.timeMatField":
    'Trigger uses Button variant="field", which applies INPUT (field-optics recessed border and bg-surface) plus focus-within ring and h-10 height, with font-mono added so digits align cleanly.',
  "demo.docsC.timeMatFragNote":
    'SCROLLBAR_NONE (from /styles) is applied inside List loop (LoopList) on both hour and minute native scrollers rather than imported by TimePicker.tsx. INPUT and MENU also from /styles arrive via composition through Button variant="field" and Popover variant="strong".',
  "demo.docsC.timeMatMenu":
    'Headerless Popover variant="strong" composes MENU (GLASS_STRONG rounded-menu p-1) — glass-optics strong glass; TimePicker adds w-56 p-3 for the two-column loop wheel body.',
  "demo.docsC.timeMatScrollbars":
    'SCROLLBAR_NONE = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden" hides scrollbars on both 200px (5 rows x 40px) loop listboxes while keeping native wheel/touch scrolling, overscroll-behavior contain and touch-action pan-y functional.',
  "demo.docsC.timeMatSummary":
    "Pairs a recessed field-optics trigger (field value ground) with a floating strong-glass Popover holding two clean paper/ink/amber loop wheels and one flat accent-soft center band per column — no skeuomorphic metallic cylinder or 3D shadow effects.",
  "demo.docsC.timePropClassName":
    'Merged on the outer wrapper <span className={cn("relative inline-flex w-full", className)}> — width classes such as w-40 or max-w-xs override w-full cleanly.',
  "demo.docsC.timePropDefaultValue":
    "Initial uncontrolled value read once at mount (defaulting to empty string). Later changes are ignored; switch to controlled value for reactive updates.",
  "demo.docsC.timePropDisabled":
    "Forwarded only to the trigger Button's disabled attribute (undefined/falsy by default). Disabling it prevents opening; it does not render a native form-disabled input value.",
  "demo.docsC.timePropLabel":
    'Required accessible label used on the trigger Button aria-label, visible fallback text when current is empty, and inner role=dialog aria-label. Column listbox labels and option aria-label prefixes ("Hour 05", "Minute 30") come from package i18n t("timepicker.hour") / t("timepicker.minute") via each List loop label prop.',
  "demo.docsC.timePropMinuteStep":
    "minuteStep is normalized by floor(raw ?? 1), with non-finite or values < 1 set to 1 and results capped at 60. Entries generate at i * step < 60 (for example step 7 yields 0, 7 up to 56, and 60 yields only minute 0).",
  "demo.docsC.timePropOnValueChange":
    "Emitted with padded HH:MM formatTime output whenever hour or minute is committed — on row click, on scroll snap settle (90ms debounce plus anime.js spring completion, deduped per wheel), or on ArrowUp/ArrowDown/Home/End step. Fired for both controlled and uncontrolled modes (internal state updates only when value === undefined).",
  "demo.docsC.timePropValue":
    'Controlled 24-hour string. Parser accepts /^\\d{1,2}:\\d{2}$/ with hour 0–23 and minute 0–59 after trimming (so "9:05" parses, "09:5" and "24:00" do not).',
  "demo.docsC.timeVarControlled":
    'Controlled when value !== undefined: internal inner state is bypassed and onValueChange(next) delivers the new HH:MM string. Pass value="" for an empty controlled picker.',
  "demo.docsC.timeVarLabelDisabled":
    "label is required for trigger aria-label (shown as muted placeholder text when empty) and inner role=dialog aria-label; localized Hour/Minute strings label the two loop columns. disabled disables the trigger button.",
  "demo.docsC.timeVarStep":
    "Minute list granularity: default 1 (every minute); 5/10/15/30 give clean quarter intervals. Off-step current minutes are appended, never rounded.",
  "demo.docsC.timeVarUncontrolled":
    'Omit value and pass defaultValue: inner state initializes from defaultValue ?? "" once on mount and updates itself on picks while also emitting onValueChange.',
  "demo.docsC.timeWhen":
    '24-hour HH:MM picking in forms or scheduling filters where two iOS-style infinite loop wheels (hour and minute List loop columns with a shared center accent-soft band and anime.js spring snap) beat manual typing. Uses a field Button plus Popover rather than native input type="time", so it submits no name value by itself.',
  "demo.docsC.toastBehLifetimes":
    'Timers start on push: 3000ms for "ok" and "accent", and 6000ms for both "danger" and "warning". Expiry marks leaving (starting glass-out and inert) and removes the item after another 150ms, totaling about 3.15s or 6.15s. Hovering does not pause timers.',
  "demo.docsC.toastBehQueueCap":
    "Queue is hard-capped at 4 items: each push runs toasts.slice(-3) before appending. Overflow evicts the oldest item(s) immediately from the array with no exit animation. Identical text is not deduplicated — every call gets a fresh monotonic id.",
  "demo.docsC.toastBehRolesAndText":
    'Every toast card uses role="status" (polite live region), including danger, deliberately softer than Alert\'s assertive danger. Cards are non-interactive with no click-to-dismiss and no pointer-events restoration. Mount a single Toaster globally, as a second mount renders every toast twice.',
  "demo.docsC.toastBehSignature":
    'Exact signature: toast(text: string, tone: "accent" | "ok" | "warning" | "danger" = "ok"): void. Two positional arguments only — no options object, no custom duration, no JSX/HTML text (rendered as plain text in <span>). It returns void (no toast id or dismiss handle) and there is no exported manual-dismiss API.',
  "demo.docsC.toastBehSsr":
    "Browser-only bus: toast() and dismiss scheduling call window.setTimeout. Calling toast() during SSR (Node render) throws on window — fire toasts only from client event handlers or effects.",
  "demo.docsC.toastBehToasterShell":
    "Toaster subscribes to the module store via useSyncExternalStore and returns null when the queue is empty. It renders in place without a portal inside a fixed pointer-events-none bottom stack at z-110 (above Modal at z-100 and Drawer at z-60).",
  "demo.docsC.toastExTonesTitle": "All four toast tones with lifetime hints",
  "demo.docsC.toastExTonesWhy":
    'Fires the default "ok" tone (second argument omitted) plus explicit "accent", "warning" (6s) and "danger" (6s) against the single global <Toaster /> already mounted by the playground.',
  "demo.docsC.toastMatDisc":
    "Leading status icons sit in 28px (size-7) opaque tonal discs pairing soft background and saturated ink text (ok, accent, warning or danger), giving instant tone recognition on glass.",
  "demo.docsC.toastMatFixed":
    "Stack sits 4.25rem plus bottom safe-area inset above the viewport floor to clear mobile bottom bars. Horizontal px-4 and max-w-md cards with break-words keep narrow 320px viewports free of overflow.",
  "demo.docsC.toastMatFragNote":
    'GLASS_STRONG (from /styles) gives toast cards their 92% strong glass surface and blur. Trigger cards through the toast() bus rather than hand-rolling with GLASS_STRONG so queue limits, timers and role="status" stay centralized.',
  "demo.docsC.toastMatGlass":
    "Toast cards sit on GLASS_STRONG (92% glass surface with optical refraction, blur and glass shadow), adding rounded-menu corners and compact padding, entering with animate-glass-in from a slight vertical offset.",
  "demo.docsC.toastMatSummary":
    "Toasts are transient floating chrome above pages and overlays, so they use strong glass optics paired with tonal status discs, distinct from opaque paper dialogs and solid-ground inline Alerts.",
  "demo.docsC.toastVarAccent":
    '"accent": Info icon on amber accent-soft disc; shares the 3000ms (OK_MS) lifetime with "ok" — good for neutral informational pings.',
  "demo.docsC.toastVarDanger":
    '"danger": CircleAlert (not ShieldAlert) on bg-danger-soft text-danger disc; 6000ms + 150ms exit. Still role="status", not role="alert".',
  "demo.docsC.toastVarOk":
    'Default tone when omitted: toast("Saved") -> "ok", CircleCheck on bg-ok-soft text-ok disc; 3000ms display window + 150ms exit.',
  "demo.docsC.toastVarWarning":
    '"warning": TriangleAlert on bg-warning-soft text-warning disc; uses DANGER_MS = 6000ms (+150ms exit) even though it is not danger.',
  "demo.docsC.toastWhen":
    "Brief, non-blocking confirmations or background notices that dismiss automatically. Mount one prop-free Toaster near the app root (returns null when idle). Errors that need user action belong in an inline Alert.",
} as const;
