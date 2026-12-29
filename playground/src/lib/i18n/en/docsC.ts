// Domain wordbook module: docsC — owned exclusively by detail-page agent C
// (Feedback + Paper + Media (feedback-overlays, paper-editorial, media-devices)). Append-only entries: add new keys in this file and the matching
// zh/docsC.ts pair only; never edit, reorder or duplicate keys owned by another
// module. Composed in en.ts -> StringKey automatically. Keep EN/ZH keys in exact parity.
export const enDocsC = {
  "demo.docsC.aiDocMatFragNote":
    "PAPER_CARD, EYEBROW, META_TOGGLE and SHIMMER_TEXT are all exported from @hezhijie0327/zjdesign/styles (PAPER_CARD/EYEBROW used in ReportPaper.tsx; META_TOGGLE/SHIMMER_TEXT in DocumentView.tsx). CITE_CHIP_PHANTOM is used in markdownComponents.tsx (physical render helper), not listed here to keep this list to primary doc shells.",
  "demo.docsC.aiDocMatPaperCard":
    'PAPER_CARD = "rounded-card bg-paper paper-optics shadow-card" from styles — straight cotton paper with static diffuse light layers that remain painted under reduced motion.',
  "demo.docsC.aiDocMatProse":
    ".zjs-prose typography class on ReportPaper article scopes heading sizes via var(--prose-*) tokens and body leading — rely on it rather than nesting another prose root.",
  "demo.docsC.aiDocMatSummary":
    "Report and document surfaces are opaque matte cotton paper (PAPER_CARD bg-paper paper-optics shadow-card) for long-form reading, while DeckView slides and gallery tiles compose their own stage/card grounds — never glass under streaming prose.",
  "demo.docsC.aiDocMatThink":
    "DocumentView's thinking fold uses META_TOGGLE text button plus SHIMMER_TEXT text shimmer while actively thinking (motion-permitting) and Postmark ink accents on ReportPaper stamp.",
  "demo.docsC.aiDocVarDeckGallery":
    "DeckView compiles raw section markdown to slides asynchronously; AnswerGallery renders cited image tiles with built-in viewer.",
  "demo.docsC.aiDocVarDocument":
    "Multi-section report with outline anchors, per-section streaming/settling and thinking folds on ReportPaper.",
  "demo.docsC.aiDocVarMarkdown":
    "Unframed streaming Markdown body with citation markers — pass citeToLinks(markdown) and settled boolean.",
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
    'Three different tone unions exist in the family — do not mix them: AlertTone = "info" | "ok" | "warning" | "danger"; StatusTone (StatusChip/StatusRow) = "ok" | "pending" | "demo" | "idle" | "danger"; toast() tone = "accent" | "ok" | "warning" | "danger".',
  "demo.docsC.alertExTitleOnlyTitle": "Title-only alerts with trailing actions",
  "demo.docsC.alertExTitleOnlyWhy":
    "Omits children to show the compact title-only rhythm (no mb-1 gap under title) and verifies actions sit inline from sm upward.",
  "demo.docsC.alertInherit":
    "AlertProps has no HTMLAttributes base and no ref prop: role is fixed by tone and cannot be overridden (no role prop or {...rest} spread). Only className reaches the root element.",
  "demo.docsC.alertPropActions":
    'Trailing action slot (e.g. Button size="sm") in a shrink-0 flex-wrap gap-2 row. Stacks below the text block below sm and docks at the end of the row at sm and up.',
  "demo.docsC.alertPropChildren":
    'Optional body content rendered in <div className="leading-relaxed"> (inherits text-sm from the root). Pass plain or phrasing/block flow content; it is a div, not a paragraph.',
  "demo.docsC.alertPropClassName":
    "Merged via cn() after the base flex items-start gap-3 rounded-field border p-4 text-sm and tone box classes on the root div.",
  "demo.docsC.alertPropTitle":
    'Optional headline rendered as <p className={cn("font-medium", children && "mb-1")}> — the mb-1 gap is added only when children is also truthy.',
  "demo.docsC.alertPropTone":
    'Visual and ARIA live tone selector: "info" (amber accent) | "ok" | "warning" | "danger". Defaults to "info".',
  "demo.docsC.alertVarDanger":
    'tone="danger": ShieldAlert icon on border-danger/30 bg-danger-soft text-danger — the ONLY tone promoted to role="alert" (assertive live region).',
  "demo.docsC.alertVarInfo":
    'tone="info": Info icon on amber-accent soft ground (border-accent/30 bg-accent-soft text-accent) — family info tone is amber-accent, not blue. role="status" (polite).',
  "demo.docsC.alertVarOk": 'tone="ok": CircleCheck icon on border-ok/30 bg-ok-soft text-ok, role="status".',
  "demo.docsC.alertVarWarning":
    'tone="warning": TriangleAlert icon on border-warning/30 bg-warning-soft text-warning, role="status".',
  "demo.docsC.alertWhen":
    "Use Alert for persistent inline feedback about a page region or action state that should remain visible in document flow until the underlying condition changes. Choose Toast for transient events and StatusChip/StatusRow for compact state readouts.",
  "demo.docsC.ansBehDirectCardCanonical":
    'DirectAnswerCard props (inline): { answer: AnswerSurfaceData; compact?: boolean (default true!); trailing?: ReactNode; className?: string } — always draws outer shell with data-direct-answer and a header row (Zap icon + localized direct answer label in text-accent, engine MONO_CHIP stripped of leading "plugin:" prefix when non-empty, then trailing at ms-auto). IMPORTANT: compact defaults to true so omitting it forces tier sm (h-44) even for unit_conversion/weather; pass compact={false} to get kind-derived tier (sm/md/lg/auto as listed above). Its body nests <AnswerSurface answer={answer} compact={compact} />. Although rendered at the bottom of AnswersDemo, its canonical DEMO_COMPONENTS token is results:DirectAnswerCard on ai/tool-views (linked below) — do not reassign it.',
  "demo.docsC.ansBehFramingTruth":
    "Verified framing ownership (corrects common assumptions): (a) Answers has NO framed prop and ALWAYS owns outer shells; (b) DirectAnswerCard has NO framed prop and ALWAYS draws its own outer shell; (c) AnswerSurface NEVER frames — its leaves draw only inner widget content / ANSWER_CELL wells; (d) CalculatorAnswer is the ONLY component with a framed prop (default true). Never wrap Answers, DirectAnswerCard or framed CalculatorAnswer in an extra padded card — double borders/padding and inner fixed-height slots break the intended geometry.",
  "demo.docsC.ansBehStockLocaleAndPercent":
    'StockAnswer leaf props: { answer: Extract<AnswerData, { template: "answer/stock.html" }>; compact?: boolean (default false) } — always unframed. Change readout is {sign}{change.toFixed(2)} ({sign}{change_percent.toFixed(2)}%) where change_percent is ALREADY percentage points (NOT multiplied by 100 — opposite of StockTicker!). Trend icons are ArrowUpRight / ArrowDownRight (unlike StockTicker\'s TrendingUp/Down). Market color is locale-dependent: redUp = locale.startsWith("zh") -> Chinese locale uses text-danger (red) for UP and text-ok (green) for DOWN; non-zh uses text-ok up / text-danger down (chart bull/bear colors swap correspondingly). Non-compact shows range pills fixed ["1D","5D","1M","YTD","1Y","5Y","MAX"] filtered to ranges with > 1 candles (aria-pressed), crosshair role="slider" chart (ArrowLeft/Right, Home/End, Escape clears hover) and bottom stats dl; 1D scale includes previous_close reference and SegmentLine bull/bear segments, other ranges use RangeLine area. Compact sm omits range pills/stats/as_of.',
  "demo.docsC.ansBehSurfaceDispatch":
    "Answers dispatch by template: translations.html -> TranslationsAnswer (md); weather.html -> WeatherAnswer with sources (lg); stock.html with data -> StockAnswer (lg), without data -> LegacyAnswer general text fallback at runtime (despite TS non-optional data); legacy.html with data -> AnswerSurface with { kind: data.kind, text: answer, data: {...data}, engine, url }, without data -> GeneralAnswer. AnswerSurface itself takes { answer: AnswerSurfaceData; compact?: boolean (default false) } where AnswerSurfaceData is { text: string (required); kind?: string; data?: Record<string, unknown>; engine?: string; url?: string }. If answer.data is falsy -> GeneralAnswer regardless of kind; otherwise normalizeAnswer coerces kinds: tor_check/self -> ConnectivityAnswer, hash -> HashAnswer, stats -> StatsAnswer, time -> TimeAnswer (falls back to text), value -> ValueAnswer, unit_conversion -> UnitConverterAnswer (coerces fields/units), weather -> WeatherAnswer with sources={[]} (only if data.current has numeric temp_c or truthy location_name or condition, else GeneralAnswer), stock -> StockAnswer (coerced defaults), translations -> TranslationsAnswer (coerced array; empty array returns null), unknown -> GeneralAnswer. Coercion uses finite-or-default helpers so malformed AI payloads degrade instead of throwing.",
  "demo.docsC.ansBehTierSizes":
    'AnswerShell tiers (ANSWER_SIZE_SPECS in answerStyles.ts): sm = h-44 (176px) p-3 hero text-2xl (compact always maps to sm, plus non-compact time/value/hash/stats/tor_check/self); md = h-56 (224px) p-4 hero text-3xl (translations, unit_conversion only); lg = h-108 (432px) p-4 hero text-4xl (weather, stock, calculator); auto = natural content height p-3 (general text and any unknown kind rendering GeneralAnswer — no fixed height, hugs content like compact result cards). Shell string is local ANSWER_CARD = "rounded-card border border-accent-strong/35 bg-surface text-ink" + overflow-hidden — fixed sm/md/lg heights clip overflow so size widget content to tier.',
  "demo.docsC.ansBehTranslations":
    'TranslationsAnswer leaf props: { answer: Extract<AnswerData, { template: "answer/translations.html" }>; query?: string; compact?: boolean (default false) } — returns null when answer.translations[0] is absent (uses first entry and folds rest = slice(1)). query is cleaned of leading !bang operators and leading language prefix (xx or xx-YY); falls back to first.text. Language pair chip parsed from answer.url path /<from>/<to> or query params (source/target, sl/tl, from/to) in MONO_CHIP dir="ltr". Non-compact with definitions shows headword/transliteration, first 4 numbered definitions (<ol>), up to 2 examples and up to 6 synonym CHIPs, with remaining definitions/rest translations/synonyms folded in a Collapse toggled by META_TOGGLE (aria-expanded + aria-controls) and bottom engine CHIP. Non-compact without definitions shows CopyValueRow translation + up to 3 examples + remaining translations. compact renders a fixed two-band summary directly.',
  "demo.docsC.ansBehUnitConverter":
    'UnitConverterAnswer props — NOTE prop name is data, NOT answer: { data: Extract<DirectAnswerData, { kind: "unit_conversion" }>; compact?: boolean (default false) }. Initial from/to units and fromInput read from data.from_unit/to_unit/from_value ONCE on mount; data.to_value is NEVER used — target is recomputed live via SI conversion. Units sorted alphabetically by symbol (localeCompare). Linear entries use to_si multiplier; special: true units support built-in °C, °F, Bft only (unknown special symbol -> NaN -> renders "–"). parseValue strips commas and requires finite number. Display formatValue uses max 6 fraction digits (4 in compact) while CopyValueRow copy uses max 10; linear rate notes (1 X = Y Z) hidden in compact. Swap button swaps units and carries converted value into input. Draws twin recessed ANSWER_CELL panels in grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] with native <input type="text" inputMode="decimal"> (one of the package\'s 7 sanctioned native-input exceptions).',
  "demo.docsC.ansBehWeatherLeaf":
    'WeatherAnswer leaf props: { answer: Extract<AnswerData, { template: "answer/weather.html" }>; sources: Array<{ service: string; url: string }> (REQUIRED — pass [] for standalone/no source strip; AnswerSurface passes []); compact?: boolean (default false) }. Always unframed; tier = sm when compact else lg. Hero shows rounded temp °C / °F, condition via weather_cond_<underscored> i18n key fallback to capitalized condition, and meta items (feels_like, wind + optional wind_speed km/h, humidity %, pressure hPa). Non-compact also renders WeatherTrend (first 24 forecasts, only when >= 3 slots, RangeLine area with marks every i%3===0 and HH:mm sliced from datetime_iso.slice(11,16)), WeatherDaily (grouped by date_iso, requires >= 2 distinct dates, icon nearest 13:00, rounded hi/lo, first day accent highlight, horizontal scroller with SCROLLBAR_NONE), and source chips (InlineCapChips cap={3} — sources with url are external <a target="_blank" rel="noreferrer"> with CHIP_TOUCH, without url render Tag size="xs"). compact sm renders two-band hero + 2-column meta only.',
  "demo.docsC.ansBehWeatherMerge":
    'Answers takes { answers: AnswerData[], query?: string } (memo component). answers.length === 0 returns null; else <section aria-label={t("answers")} className="space-y-2">. Weather merge: collects all template "answer/weather.html" entries, sorts by forecasts.length DESCENDING, renders ONLY the longest-coverage weather answer at the position of the FIRST weather entry, and passes every weather { service, url } into sources so all engines are credited. Other answers keep payload order. Outer shells carry data-ai-source = answer:<slot> where slot = answers.indexOf(longest) for merged weather.',
  "demo.docsC.ansInherit":
    "CalculatorAnswerProps is an exported interface from /results with ONLY calc and framed — no className prop (and AnswerData/DirectAnswerData types ARE exported from /results for building sibling payloads).",
  "demo.docsC.ansMatCalcFr":
    "CalculatorAnswer imports META and PRESS fragments from styles for its key/mono details and uses primary Button for the = key; key shells and ANSWER_CELL references stay local.",
  "demo.docsC.ansMatCard":
    'answerShellClass(tier) combines local ANSWER_CARD ("rounded-card border border-accent-strong/35 bg-surface text-ink") with tier height (fixed for sm/md/lg, natural for auto)/padding/overflow-hidden — local constants, not fragments.ts exports (ANSWER_HIGHLIGHT is a legacy compat string not used by current Answers).',
  "demo.docsC.ansMatCell":
    'ANSWER_CELL = "rounded-field border border-line/80 bg-bg px-3 py-2" — exported as a string value from @hezhijie0327/zjdesign/results (NOT from ./styles), reserved for recessed twin wells (unit converter panels). Single-readout answers sit directly on card paper.',
  "demo.docsC.ansMatFragNote":
    "Only META and PRESS here are in src/styles/fragments.ts. ANSWER_CELL is exported from /results (not ./styles) and ANSWER_CARD is not exported from /results barrel — use items above for labels, not the fragment chips list.",
  "demo.docsC.ansMatSummary":
    "Plugin answers use a distinct ivory surface with amber hairline border (ANSWER_CARD local string, accent-strong/35 border) and recessed --bg wells only where paired input/output panels need separation (ANSWER_CELL) — distinct from blue-accent-free neutral result rows.",
  "demo.docsC.ansPropCalc":
    'calc: { expr: string; value: number } (CalculationAnswer interface in src/results/calculator.ts — NOT re-exported from /results barrel, so type via CalculatorAnswerProps["calc"]). Calculator seeds expression from calc.expr ONCE at mount (useState(calc.expr)); changing calc.expr later without a key/remount does NOT reset input.',
  "demo.docsC.ansPropFramed":
    'Default true wraps body in answerShellClass("lg", "animate-fade-in") (h-108 = 432px fixed height, p-4, overflow-hidden) + answerBodyClass("lg"). Pass framed={false} only when placing inside a host frame that supplies its own card border/background (see example).',
  "demo.docsC.ansVarAnswers":
    "Answers always draws outer shells (no framed/className props); merges multiple weather answers into one longest-forecast card.",
  "demo.docsC.ansVarCalcFramed":
    "Only component with framed prop: true draws lg shell (h-108), false returns bare interactive body for host frames.",
  "demo.docsC.ansVarDirectCard":
    "DirectAnswerCard always draws its ivory/gold outer frame (compact defaults to TRUE). Canonical token lives on ai/tool-views.",
  "demo.docsC.ansVarSurface": "AnswerSurface is an unframed leaf dispatcher — never draws an outer card.",
  "demo.docsC.ansWhen":
    "Use this family for plugin/direct-answer surfaces at the top of search results (weather, stock, translation, unit conversion, calculator, hash/time/value). This page is canonical for Answers, AnswerSurface, CalculatorAnswer, StockAnswer, TranslationsAnswer, UnitConverterAnswer and WeatherAnswer (7 tokens). API below documents CalculatorAnswer (the one with a real exported Props interface and framed switch); Behavior covers all 7 plus DirectAnswerCard's framing rules.",
  "demo.docsC.avExShapesTitle": "AnswerValue's three bespoke decision shapes",
  "demo.docsC.avExShapesWhy":
    "Shows noul, choice and score rendering their meters/probability rows instead of JSON — numbers, booleans and other shapes intentionally fall back to DebugPane (explained above).",
  "demo.docsC.bpBehActionMarkGeometry":
    'Coordinates scale by view.w || VIEWPORT_W() and view.h || VIEWPORT_H() (box/label percentages clamped 0..100%); cursor pixel position multiplies fractions by measured overlay clientWidth/clientHeight via ResizeObserver (window resize fallback) and applies translate3d. Cursor transform transition runs only when useMotionAllowed() is true. Visuals: box uses accent-strong border (border when dense, border-2 normal); drag line (when x2/y2 and point present) draws dashed SVG line and endpoint circles in accent-strong; point cursor uses MousePointer2 (fill-accent-strong text-ink) inside accent ring (size-4 border dense, size-6 border-2 normal) plus keyed .zjs-ripple ring when pk === "click"; label pill bg-accent-strong text-accent-contrast flips leftward (-translate-x-full) when labelX / w > 0.55 so it never overflows the right edge, and sits above box (max(box[1]-22, 2)) or below point.',
  "demo.docsC.bpBehActionMarkPk":
    'ActionMark({ view, dense = false }) — no className prop. Root is pointer-events-none absolute inset-0 z-20 (parent MUST be relative, as FrameImage\'s wrapper is). Returns null only when there is NO point (px/py pair), NO valid 4-number box, AND empty computed label. Recognized view.pk verb strings are EXACTLY "click", "type", "hover", "select", "shot", "drag" — screenshot verb is "shot", NOT "screenshot". For those pk values a verb-only label exists even without px/py, so the label pill still renders. Label formatting: type -> type "name" style with name, other verbs with name -> verb name, without name -> verb px,py (or verb), drag with x2/y2 -> "<verb> px,py → x2,y2".',
  "demo.docsC.bpBehFrameImageSrc":
    'FrameImage({ view, className = "", imgClassName = "", overlay?, compact = false }) — frameSrc(img) rules: empty returns ""; strings starting with "data:" pass through unchanged; EVERY OTHER string is prefixed with "data:image/jpeg;base64,". Therefore view.img must be a data URL or RAW base64 screenshot string — passing an https:// image URL directly produces a broken data: URL and flips failed state to placeholder. Fallback session dims come from sessionViewport() (configureBrowserViewport(vw, vh)) via view.w || VIEWPORT_W() / view.h || VIEWPORT_H() inline aspectRatio — pass non-zero view.w/h explicitly. Renders <img alt={view.title || view.url} decoding="async" draggable={false} className={imgClassName}> inside relative wrapper with overlay as sibling after img.',
  "demo.docsC.bpBehFrameOverlayFallback":
    'Placeholder fallback rule: FrameImage tracks failed state (initial !view.img, reset on view.img change, set on <img onError>) and when failed || !view.img returns <FramePlaceholder className={className} compact={compact} view={view} /> WITHOUT rendering overlay at all. Consequence: action marks or custom controls placed only in FrameImage\'s overlay disappear over placeholder frames — never put essential actions solely in overlay if they must work on placeholders. FramePlaceholder itself renders <div role="img" aria-label={t("ai_browser_frame_live")}> with dotted radial-gradient background, VideoOff icon in surface disc, view.title || hostname (omitted if both empty) and caption; compact (default false) shrinks disc from size-11 to size-8 and reduces gap/padding.',
  "demo.docsC.bpBehLightboxEscapeAndInput":
    'BrowserLightbox behavior: uses useExitPresence(open) (null DOM initially when open=false), portals to document.body, locks body scroll and dialog focus. requestClose resets open panels/picture-full/fullscreen first and calls onClose — host must flip open. Escape cascade (resolveLightboxEscapeAction): open panel closes first -> native fullscreen exits natively (no close) -> picture-full exits picture-full -> onClose(); scrim mousedown closes an open panel first and never closes two layers in one click. Waiting state: waitLeft reads sessions?.lead?.waitLeft (lead session owns wait even while viewing another session), shows pending StatusChip and MirrorDoneButton sending { session: "lead", type: "done" } then closing on non-false result. Layout: desktop non-immersive wraps in MonitorFrame density="compact" with BrowserToolbar bare editable; mobile uses ActionDock + sheets; immersive shows floating TOOLBAR glass pill (idle auto-hide after 2.5s on desktop pointer only when no active panel). Input mapping: pointer maps client coords to view.w/h (fallback 1280×800), drag travel >= 8 CSS px sends drag and suppresses trailing click; wheel throttled to one action per 250ms sends ±600 dominant delta; keydown skips closing, IME (isComposing or keyCode 229), meta/ctrl/alt modifiers, nested dialogs, and interactive/form targets (input, textarea, select, button, a, contenteditable, combobox/listbox/menu roles) so toolbar typing never double-types into remote page.',
  "demo.docsC.bpBehLightboxTabIsSession":
    'BrowserLightboxProps (exported interface): { onClose: () => void; tab: string; onTab: (id: string) => void; view: MirrorView; sessions?: Record<string, MirrorView>; open?: boolean (default true); className? } — prop tab is ACTIVE SESSION ID (e.g. "lead", "S1"), NOT browser page-tab index! onTab is the session-change callback (invoked by SessionMenu onPick). Inside the top strip, PageTabs onPick/onClose send { type: "switch_tab", index } and { type: "close_tab", index } through the browser-input send transport — they do NOT call onTab. Session resolution: entries from Object.entries(sessions) with item.img || item.url (fallback [["lead", view]]); activeId = tab if present else "lead" if present else first entry; activeView = matching view else view. SessionMenu renders only when entries.length > 1; PageTabs renders only when activeView.tabs.length > 1. className merges on inner role="dialog" panel, NOT outer scrim.',
  "demo.docsC.bpBehLocationOutbound":
    'LocationLine({ page: { url: string; title: string } }) — both url and title required strings, no t/className props. Outbound check /^https?:\\/\\//i: http(s) URLs render <a href={page.url} target="_blank" rel="noopener noreferrer"> with trailing ExternalLink icon; ANY non-http(s) URL (relative paths, empty string, or unsafe schemes like javascript:/data:) renders a plain <div> — never an anchor (good URL-scheme hygiene). Label is page.title || pageLabel(page.url); pageLabel = hostname + decoded pathname+search (root "/" omitted, raw url on parse failure) also shown in hidden-below-sm META mono right slot. Surface is SURFACE_CELL.',
  "demo.docsC.bpBehMultiStepsData":
    'AiSearchCall required TS fields: id, tool ("browse" etc.), q ("" for browse), category, status ("pending"|"ok"|"error"|"interrupted"|"duplicate"|"approval"). Distinguish THREE step sources: call.args.steps (requested plan steps { action, url, text, ... }), call.feed (newline text lines) and call.steps (structured per-step results { action, status, label, url?, title?, chars?, text?, sections?: Array<{ url, title, chars?, text }>, errors?: Array<{ index: string; url: string; error: string }> } — note errors[].index is typed string). Status icons: d?.status === "error" || feedTail.includes("error:") -> danger CircleAlert + danger Badge; else non-empty d.errors -> warning CircleAlert; else structured non-error -> ok Check. Each item shows 1-based Badge, ACTION_ICONS icon and localized stepVerb via t (history uses step.op reload/forward/back, tab uses switch/new/close). Structured document reads render StepReadRow panes with autoOpen ONLY when total document count across the whole batch is exactly 1 (autoOpenPane = documentCount === 1); partial per-tab errors from d.errors render error rows.',
  "demo.docsC.bpBehMultiStepsNull":
    'MultiSteps({ call: AiSearchCall; t: AiTranslate }) has two non-obvious null-return guards: (1) rawSteps = call.args?.steps must be an Array with length > 0 or it returns null immediately; (2) it ALSO returns null when (!lines.length && !structuredRenderable && call.status === "ok") where lines are call.feed lines matching /^\\d+\\. / and structuredRenderable requires some non-error call.steps[i] with url or text or non-empty sections. So a settled status="ok" fixture that supplies only args.steps with no feed and no call.steps details intentionally renders NOTHING — always include a numbered feed string or structured call.steps on ok fixtures (pending calls can render from args.steps alone).',
  "demo.docsC.bpBehOutlineRefsGuard":
    'BrowserOutline({ snapshot: string; t: AiTranslate }) — snapshot lines are split by "\\n" and interactive ref rows MUST match /^(?:f\\d+)?e\\d+\\t/ (e.g. "e1\\tbutton\\t..." or "f1e2\\ttextbox\\t..."). Critical guard: if ZERO lines match that regex, BrowserOutline renders ONLY a single <p> with t("ai_browser_outline_empty") — even when snapshot is non-empty and contains "Page: ..." context lines. Always feed a snapshot containing real ref rows to render the list pane.',
  "demo.docsC.bpBehOutlineRendering":
    'Rendering details (all untrusted page strings rendered as plain React text, never HTML): "-- frame <id> (<url>)" headers (regex on trimmed line) render a Layers-icon frame band with mono id and truncated URL; tab-separated rows split by "\\t" take name = parts.slice(2).join(" ") (embedded tabs become spaces) with accent mono Badge ref, role icon from ROLE_ICONS (button, checkbox, combobox, link, radio, searchbox, slider, switch, textbox, fallback ListTree) + mono role text and truncated medium name; refs starting with f<digits>e get indented ms-3 border-s border-line/50 ps-2.5. Other non-empty lines render as Globe-icon context rows with leading "Page: " stripped. Pane is READ_PANE + max-h-64 overflow-y-auto overscroll-contain pe-10 (256px max height, right clearance for always-visible corner CopyButton with feedback="toast" copying raw snapshot).',
  "demo.docsC.bpBehPageTabsIndex":
    'PageTabs({ tabs, onPick, onClose, compact = false, className? }) — callbacks receive WIRE tab.index, NOT array position! Rendered as outer role="tablist" (aria-label t("ai_browser_pages"), overflow-x-auto px-2 pt-1.5 with SCROLLBAR_NONE) with inner Button role="tab" aria-selected={tab.active} and roving tabIndex={tab.active ? 0 : -1}; label = tab.title || hostname || "#" + (index+1) (Globe icon accent when active). Keyboard ArrowRight/ArrowLeft (wrap) and Home/End move FOCUS only and do NOT call onPick (focus does not auto-activate). Close button is a SIBLING IconButton (never nested inside tab Button) size="xs" variant="bare" calling onClose(tab.index) — visible on active tab, opacity-0 pointer-events-none until group-hover/focus-within or coarse/hover:none pointers on inactive tabs. Standalone PageTabs renders all tabs passed (even 1); BrowserLightbox parent only renders it when tabs.length > 1.',
  "demo.docsC.bpBehSessionMenu":
    'SessionMenu({ entries: Array<[string, MirrorView]>; activeId: string; onPick: (id: string) => void; open: boolean; onOpenChange: (open: boolean) => void; container?: HTMLElement | null; className? }) — open and onOpenChange are fully controlled (no internal open state). Trigger is Button variant="bare" with aria-expanded, aria-haspopup="dialog", data-session-menu-trigger and aria-label "<sessions>: <currentName>"; click calls onOpenChange(!open). Popover has role="dialog" variant="strong" side="bottom" align="start" w-72 — Escape closes only Popover via overlay stack without closing enclosing BrowserLightbox; pass container={dialogNode} inside takeovers so Popover portals inside dialog. Picking any row calls onPick(id) THEN onOpenChange(false) — closes even when picking the already-active session. Identity label comes from sessionDisplayName ("lead" -> localized lead label; otherwise localized agent label with sessionShortCode(id): trailing -S<digits> -> S<digits>, sub-?digits -> S<digits>, id <= 12 chars verbatim else first 12 chars); page title appears ONLY in subtitle line below identity (never as session identity), plus tab count when > 1 and Check when active.',
  "demo.docsC.bpBehTabStripPassive":
    'TabStripView({ tabs, t }) — tabs shape Array<{ index: number; url: string; title: string; active: boolean }>, t: AiTranslate. Pure passive readout: flex flex-wrap gap-1 of Badge size="xs" (max-w-56) with active tabs tone="accent" variant="soft" + Check icon and inactive tabs tone="neutral" variant="outline"; mono [index], truncated tab.title || tab.url with title={tab.url} tooltip. No onClick handlers (use interactive PageTabs instead); t is called only for an sr-only t("ai_browser_act_tab") screen-reader suffix.',
  "demo.docsC.bpBehToolbarUrlSafety":
    'BrowserToolbar({ view, send, editable = false, compact = false, bare = false, actions?, className? }) — bare removes outer border/padding/background; back/forward/reload square IconButtons call void send({ type: "back"|"forward"|"reload" }) without awaiting. editable=false renders static rounded-full address pill using addressOf(view.url) = host + pathname (QUERY STRING OMITTED visually, full view.url in title tooltip). editable=true uses SearchBox format="text" variant="field" singleLine inputMode="url" with value draft ?? view.url and invalid={error}; URL guard httpNavigationUrl trims, rejects internal whitespace and non-http schemes (javascript:, data:, about:, file:, ftp:, ws:, etc.), and prepends https:// to bare hosts (localhost:8080/admin supported). Invalid input sets error=true and keeps draft; valid sends { type: "navigate", url: normalized.href }. Sequence counter navSeq discards stale async completions; external view.url change resets draft/error; blur clears draft and error. ok === true clears draft/error, false/throw keeps draft with error=true.',
  "demo.docsC.bpBehTranslateAndTransport":
    "Translator & transport contracts: components taking t (BrowserOutline, MultiSteps, TabStripView) expect AiTranslate = (key: string, params?: Record<string, string | number>) => string (hosts pass asAiTranslate(useZjT())). Mirror chrome (PageTabs, BrowserToolbar, ActionMark) and FramePlaceholder use package useZjT() internally and do NOT accept t. Action sending via BrowserToolbar/BrowserLightbox uses postBrowserInput -> configured transport from configureAiTransport({ fetchFavicon, sendBrowserInput }) — the package owns NO routes; without configured transport (or on throw), postBrowserInput resolves null so MirrorSend resolves false. BrowserToolbar in Playground accepts a local mock send returning Promise<true>; BrowserLightbox internally wires its own transport-backed send via useMirrorFrame.",
  "demo.docsC.bpBehTypeExports":
    'Type export boundaries on /ai: MirrorView (= NonNullable<AiSearchRun["browser"]>) and MirrorSend (= (action: BrowserInputAction & { session?: string }) => Promise<boolean>) and AiTranslate and AiSourceMeta and BrowserInputPayload ARE exported from /ai. BrowserInputAction itself is NOT re-exported on /ai — use BrowserInputPayload or MirrorSend parameter inference. MirrorView required fields: url, title, img, w, h (img may be ""), optional px, py, pk, box, x2, y2, name, tabs, waitLeft. Also type SessionMenuProps, PageTabsProps, BrowserToolbarProps, ActionMarkProps, BrowserLightboxProps ARE exported interfaces, whereas BrowserOutline/MultiSteps/LocationLine/TabStripView/FrameImage/FramePlaceholder have inline props with no exported Props type.',
  "demo.docsC.bpMatFragNote":
    "READ_PANE and SURFACE_CELL are used directly in browseParts.tsx / bodyParts.tsx; TOOLBAR (with ICON_BTN and TOOLBAR_DIVIDER in BrowserLightbox) is exported from @hezhijie0327/zjdesign/styles. All are verified fragments.ts constants.",
  "demo.docsC.bpMatReadPane":
    'READ_PANE = "rounded-lg bg-surface-2/50 py-2 ps-3 pe-10 text-xs leading-relaxed whitespace-pre-wrap break-words text-ink-2" — machine-outline reading ground with clearance for its overlay CopyButton.',
  "demo.docsC.bpMatSummary":
    "Browser tool readouts live on paper/surface panes (READ_PANE, SURFACE_CELL), live browser frames sit on pure-black MONITOR_WELL wells inside matte MonitorFrame paper housings, and immersive takeover controls float in glass chrome — each material matches its layer.",
  "demo.docsC.bpMatSurfaceCell":
    "SURFACE_CELL = rounded-field border border-line bg-surface — opaque paper cells for LocationLine URLs and compact metadata.",
  "demo.docsC.bpMatToolbar":
    "BrowserLightbox immersive pill imports TOOLBAR, TOOLBAR_DIVIDER and ICON_BTN from fragments.ts: floating glass toolbar chrome above the media well (never behind reading text). MonitorFrame's MONITOR_WELL (bg-black without optical overlays) is documented on media/monitor-frame.",
  "demo.docsC.bpVarChrome":
    "Interactive mirror bar chrome: PageTabs (role=tablist), BrowserToolbar (nav + URL field), SessionMenu (session switcher).",
  "demo.docsC.bpVarMulti":
    "Structured per-step rendering of a multi-action browse call (call.args.steps + feed + call.steps).",
  "demo.docsC.bpVarReadout":
    "Passive or outline readouts on browse result data: LocationLine, BrowserOutline (READ_PANE), TabStripView.",
  "demo.docsC.bpVarStage":
    "Frame visuals and full takeover: FrameImage, ActionMark overlay, FramePlaceholder, BrowserLightbox dialog.",
  "demo.docsC.bpWhen":
    "This route is a dense browser-tool and browser-mirror scene covering 11 canonical tokens (LocationLine, BrowserOutline, TabStripView, MultiSteps, PageTabs, BrowserToolbar, FrameImage, ActionMark, FramePlaceholder, BrowserLightbox, SessionMenu). Their prop interfaces belong to different layers (inline browse readouts, mirror chrome with useZjT, controlled takeover dialog), so no single merged API table is shown — Behavior below documents each group's exact contracts and one focused BrowserOutline example is provided.",
  "demo.docsC.bttBehAbsoluteNoBottom":
    'Absolute mode class string is "absolute end-6 z-20" (no bottom-6) — mounting position="absolute" without bottom in style/className leaves vertical position at its static auto position rather than bottom of container.',
  "demo.docsC.bttBehExitPresence":
    "Uses useExitPresence(effectiveVisible) (150ms DUR.fast): while closing, root gets animate-glass-out pointer-events-none and inner button gets inert + aria-hidden + tabIndex={-1}; returns null when !render.",
  "demo.docsC.bttBehJumpMotion":
    'Default click runs animateScroll(window, { top: direction === "top" ? 0 : document.documentElement.scrollHeight }) — rAF tween of instant scroll steps lasting min(600, max(240, distance*0.45)) ms, collapsing to instant under reduced motion and cancelling on user wheel/touch/key. onJump bypasses all of this.',
  "demo.docsC.bttBehShellAlreadyMounts":
    "AppShell mounts the unified PageNavDock capsule (TOC + top/bottom) by default on non-fullBleed pages rather than a lone BackToTop disc — use PageNavDock for page chrome and reserve standalone BackToTop for embedded scrollers such as ChatList.",
  "demo.docsC.bttBehThreshold":
    "Passive window scroll listener updates internal state on mount and on scroll: top visible iff scrollY > threshold; bottom computes max = scrollHeight - innerHeight and shows iff max > threshold && y < max - threshold. Controlled visible skips registering that listener.",
  "demo.docsC.bttInherit":
    'BackToTop renders one IconButton (label prop, variant="ghost") and accepts style/className but does NOT spread remaining ButtonHTMLAttributes — no onClick or aria-* pass-through beyond what is declared.',
  "demo.docsC.bttMatFragNote":
    "GLASS is exported from @hezhijie0327/zjdesign/styles; cn() merges optical-paint classes cleanly when overriding.",
  "demo.docsC.bttMatGlass":
    'IconButton variant="ghost" over GLASS (glass-optics border-glass-line bg-glass shadow-glass backdrop-blur-glass backdrop-saturate-125) with size-10 rounded-full — 40px compact disc, no ink-stamp.',
  "demo.docsC.bttMatStack":
    'FAB_STACK (src/lib/fabStack.ts) defines baseBottom "bottom-6" and aboveBottom "bottom-20" so hosts can place a second FAB above BackToTop without collision.',
  "demo.docsC.bttMatSummary":
    "BackToTop floats above page content as small glass chrome — a classic floating affordance where translucent strong-enough glass blur is permitted (unlike reading surfaces).",
  "demo.docsC.bttPropClassName":
    "Merged via cn() onto IconButton after its fixed/absolute positioning and size-10 rounded-full classes.",
  "demo.docsC.bttPropDirection":
    'ScrollDirection ("top" | "bottom"), default "top". Controls icon, visibility direction logic, default jump destination and default accessible label.',
  "demo.docsC.bttPropLabel":
    'Accessible label passed to IconButton (aria-label/title). Falls back at render to t("misc.backToTop") for direction="top" or t("misc.jumpToBottom") for "bottom".',
  "demo.docsC.bttPropOnJump":
    "Optional click action override. When provided, click calls onJump() and returns WITHOUT calling animateScroll(window) — wire your own scroll container's scrollTo here.",
  "demo.docsC.bttPropPosition":
    '"fixed" (default) adds fixed end-6 z-40 bottom-6; "absolute" adds absolute end-6 z-20 and omits bottom-* — supply bottom via className/style for absolute placement.',
  "demo.docsC.bttPropStyle":
    'CSSProperties merged onto the underlying IconButton — pass bottom/right offsets here for position="absolute" (since bottom-* class is omitted).',
  "demo.docsC.bttPropThreshold":
    "Scroll distance in px (default 400). Top mode shows strictly when scrollY > threshold; bottom mode also requires being more than threshold px from the bottom.",
  "demo.docsC.bttPropVisible":
    "Controlled visibility override. When !== undefined, skips window scroll listener; when omitted/undefined, internal scroll state is used. Transitions through 150ms useExitPresence.",
  "demo.docsC.bttVarBottom":
    'direction="bottom": ChevronDown icon; visible only while max > threshold AND y < max - threshold (stays hidden near bottom); label falls back to misc.jumpToBottom.',
  "demo.docsC.bttVarControlled":
    "Passing visible (boolean, including false) skips the window scroll listener entirely and uses effectiveVisible = visible ?? internalVisible — useful for inner scroll containers.",
  "demo.docsC.bttVarPosition":
    "fixed docks to viewport end-6 bottom-6 (FAB_STACK.baseBottom) z-40; absolute docks inside a relative container at end-6 with z-20 and NO bottom class.",
  "demo.docsC.bttVarTop":
    'direction="top" (default): ChevronUp icon, uncontrolled visibility when window.scrollY > threshold, default jump targets top: 0.',
  "demo.docsC.bttWhen":
    "Use standalone BackToTop inside inner scroll containers (like chat lists with position='absolute' and visible/onJump). For whole-page navigation (TOC + jump to top + jump to bottom) mount one PageNavDock — AppShell already includes it.",
  "demo.docsC.bubBehCornerRule":
    'Exact placement/corner logic (subtle): cornerClass for neutral tone is ml-auto when placement === "end" and "" when "start" — BUBBLE_END/BUBBLE_START are NOT added, so neutral bubbles keep SYMMETRIC rounded-2xl corners and placement only changes horizontal auto-margin. For non-neutral tones (accent or paper): placement === "end" adds BUBBLE_END (ml-auto rounded-br-md) and otherwise adds BUBBLE_START (rounded-bl-md). Passing tone="accent" alone does NOT right-align — user bubbles need placement="end" explicitly.',
  "demo.docsC.bubBehPureContent":
    "Bubble renders a single content-only <div> with cn(BUBBLE, tone skin, corner/margin class, className) — no role, no aria-label, no children actions/avatar/meta slots. Render timestamps, actions (ChatActions) or ChatAttachments OUTSIDE Bubble (wrap in flex-col items-end/start container per placement, as Playground does).",
  "demo.docsC.bubBehToneStyles":
    'BubbleTone = "accent" | "paper" | "neutral" (default "neutral"), BubblePlacement = "start" | "end" (default "start") — both type aliases exported from /chat. Tone skins: accent = BUBBLE_ACCENT (bg-accent-soft) + leading-relaxed (amber-soft user bubble); paper = BUBBLE_PAPER (border border-line bg-bg leading-6) (hairline paper bubble); neutral = BUBBLE_NEUTRAL (bg-surface-2 text-ink). Base BUBBLE = "max-w-[88%] rounded-2xl px-3 py-2 text-sm" plus break-words and dir="auto" on root div.',
  "demo.docsC.bubbleExCornersTitle": "Neutral margin vs accent/paper corner notches",
  "demo.docsC.bubbleExCornersWhy":
    'Side-by-side proof that tone="neutral" keeps symmetric rounded-2xl corners at both placements (only ml-auto changes) while paper/accent get start/end corner notches.',
  "demo.docsC.cAccBehMaxOneAndMinFill":
    "Fixed domain max={1} (not data-dependent). Like Funnel, BarRow passes minFill={3} to Meter -> even a score of 0 paints a 3% sliver due to Meter's minFill floor formula.",
  "demo.docsC.cAccBehReadoutFormat":
    'Readout text is (item.score * 100).toFixed(1) — e.g. score 0.912 renders "91.2" (no percent sign). It formats raw score without pre-clamping to [0,1], so score 1.2 prints "120.0" even though bar is capped.',
  "demo.docsC.cAccBehRolesAndSlots":
    'Outer is <div role="img" aria-label={label} className="space-y-2.5"> (not svg) so inner role="meter" semantics are flattened by AT; BarRow uses w-28 truncate text-xs text-ink-2 label, h-5 rounded-md track with bg-accent-strong fill, and w-12 font-mono value slot. AccuracyBar interface ({ name, score, target? }) is NOT barrel-exported from root — inline the shape or use ComponentProps.',
  "demo.docsC.cAccBehTargetLine":
    "Marker visibility checks target !== undefined ONLY (not truthiness): target={0} DOES render a 0% target marker, while omitting target (undefined) renders none. BarRow computes targetPct = clamp(0, 100, (target / safeMax) * 100) where safeMax is max > 0 ? max : 1 (max=1 in AccuracyBarChart), and draws an aria-hidden w-0.5 rounded-full bg-ink-2 hairline at insetInlineStart: calc(targetPct% - 1px). Out-of-range targets clamp to 0% or 100%.",
  "demo.docsC.cAccVarReadout": 'Numeric label is (score*100).toFixed(1) WITHOUT "%" suffix.',
  "demo.docsC.cAccVarScore": "score expected 0–1; fill width uses Meter clamped to max=1 but floored at 3%.",
  "demo.docsC.cAccVarTarget": "Optional target hairline at clamped target * 100% position.",
  "demo.docsC.cAccWhen":
    "Use AccuracyBarChart for benchmark or SLA metrics expressed as 0–1 scores against optional 0–1 target thresholds (accuracy, coverage, latency SLO). Compact labelled rows pair an accent bar with a target hairline.",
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
    "Closed BarChartProps interface — no HTMLAttributes spread or ref. Values/labels align by series index within each label group.",
  "demo.docsC.cBarPropClassName": "Merged on outer wrapper div; svg keeps fixed h-56 (224px).",
  "demo.docsC.cBarPropLabel": 'Required accessible label for <svg role="img" aria-label={label}>.',
  "demo.docsC.cBarPropLabels":
    "Required category labels (one bar group per label). Unlike LineChart, labels are always required.",
  "demo.docsC.cBarPropSeries":
    "Required series array { name: string; values: number[] } (BarSeries). Values map to bar heights inside each label's group.",
  "demo.docsC.cBarVarDomain": "Bars scale 0..max with floor max >= 1; negative values draw 0 height.",
  "demo.docsC.cBarVarLabels": "One bar group per label; group count denominator is max(labels.length, 1).",
  "demo.docsC.cBarVarSeries":
    "Series share inner group width; colors from CHART_SERIES; Legend auto-shown when series.length > 1.",
  "demo.docsC.cBarWhen":
    "Use BarChart for discrete comparisons across categories with one or more grouped series (suite scores, request counts). Groups sit side by side per label on a zero-based scale.",
  "demo.docsC.cBenchColBehLabelA11y":
    "BarChart label prop is required for svg aria-label — provide a metric-specific name (e.g. benchmark suite scores) so screen readers hear more than a generic graphic.",
  "demo.docsC.cBenchColBehRecipeOnly":
    "No BenchmarkColumnChartProps exists anywhere in src/ — do not import a BenchmarkColumnChart symbol or invent wrapper props. This route stays as a dataset preset demonstration and intentionally omits a component API table.",
  "demo.docsC.cBenchColBehUsesBarChart":
    'Rendered component is BarChart from root ".": grouped non-negative bars on 0..max (floor 1) with negative height clamped to 0, h-56 svg role="img" with native <title> per bar, auto Legend for series.length > 1, and HTML labels below.',
  "demo.docsC.cBenchColVarLabels": "Suite names passed as BarChart labels (HTML x labels below groups).",
  "demo.docsC.cBenchColVarSeries":
    "Model scores passed as BarChart series [{ name, values }] — auto Legend appears for 2 models.",
  "demo.docsC.cBenchColWhen":
    "Benchmark recipe page rendering BarChart directly — BenchmarkColumnChart is NOT an exported component in @hezhijie0327/zjdesign and has no Props interface (DEMO_COMPONENTS intentionally maps no tokens here). Use BarChart for new benchmark column charts and see Related for its canonical route.",
  "demo.docsC.cBenchRankBehBarListScale":
    "BarList scale max = Math.max(0, ...items.map(i => Math.max(0, i.weight))) passed as max > 0 ? max : 1 — bars normalize to the largest non-negative weight while caller array order is preserved (BarList never sorts or re-ranks items). Default readout is item.valueLabel ?? item.weight.toLocaleString().",
  "demo.docsC.cBenchRankBehListA11y":
    'BarList has NO label prop — it renders <ul className="space-y-2"> with <li> per item (semantic list, not role="img"). Inner BarRow Meter gets role="meter" and aria-label only when item.label is a string; ReactNode labels leave ariaLabel unset beside visible label text. Slot widths: label w-32 text-sm, value w-12.',
  "demo.docsC.cBenchRankBehRecipeOnly":
    'BenchmarkRankingChart symbol does not exist in src/ — recipe uses <BarList items={...} /> from root "." with rank-prefixed label strings ("1 · GLM-5.3-Flash") and unit-suffixed valueLabel.',
  "demo.docsC.cBenchRankBehZeroAndNegative":
    "Unlike Funnel (minFill 8) and AccuracyBar (minFill 3), BarList omits minFill (defaults to 0) — zero-weight rows paint exact scaleX(0) and remain visible with their readout (pinned by family tests). Negative weights clamp bar fill to 0 while an un-overridden valueLabel still prints raw weight.",
  "demo.docsC.cBenchRankVarCanonical":
    "Canonical BarList token & props live on charts/bar-list; API for BarList is not duplicated here.",
  "demo.docsC.cBenchRankVarValueLabel":
    'Optional preformatted ReactNode readout (e.g. "88.4 pts") overriding weight.toLocaleString().',
  "demo.docsC.cBenchRankVarWeight": "weight normalized against the maximum non-negative weight in items (not max 100).",
  "demo.docsC.cBenchRankWhen":
    "Benchmark leaderboard recipe rendering BarList directly — BenchmarkRankingChart is NOT a package export. BarList IS a public root export with canonical docs at charts/bar-list (linked below), and this recipe shows its valueLabel preformatted score display.",
  "demo.docsC.cBenchScatBehRecipeOnly":
    'No BenchmarkScatterChart component or Props type exists in src/ — the page mounts <ScatterChart series xLabel yLabel label> from root ".". No API table is shown for a non-existent symbol.',
  "demo.docsC.cBenchScatBehTooltipIdentity":
    'Dot identity is exposed via native <title> "<series> · <point.name>: (<x>, <y>)" — browser tooltips only appear on hover over a dot, with no always-on model labels and no keyboard-focusable dots. Pair with an adjacent table/list when exact model labels must be readable without hovering.',
  "demo.docsC.cBenchScatBehUsesScatter":
    "Because ScatterChart scales x and y independently to observed min/max (not 0–1), small cost differences (0.35 vs 0.42) expand across the full plot width. Plot is aspect meet with round dots r=1.6 and axis hairlines.",
  "demo.docsC.cBenchScatVarAxes":
    "x values hold cost ($ / 1M tokens), y values hold benchmark score; xLabel and yLabel captions label axes in HTML.",
  "demo.docsC.cBenchScatVarName": "Each point's name (model identifier) surfaces in native <title> hover tooltip.",
  "demo.docsC.cBenchScatWhen":
    "Cost-versus-quality benchmark scatter recipe rendering ScatterChart directly — BenchmarkScatterChart is NOT a package export. Canonical ScatterChart docs are linked below.",
  "demo.docsC.cCandleBehBodyBounds":
    "Per candle slot is 100 / candles.length; body width = max(slot * 0.55, 0.8) and body height = max(|closeY - openY|, 0.6) so tiny ranges and dojis remain visible. Custom grid ticks sit at [6, 31, 56, 81] with no baseline rule.",
  "demo.docsC.cCandleBehDojiAndGold":
    "up = c.close >= c.open (a flat doji where open === close counts as UP gold body with minimum 0.6 height). Up body is solid accent-strong; down body is hollow var(--surface) paper with 0.5px ink-3 outline. Do not expect var(--ok)/var(--danger) tokens here.",
  "demo.docsC.cCandleBehDomain":
    "Domain spans exact min(lows) to max(highs) with span = max - min || 1 and maps onto SVG y 92 down to 4 (y(v) = 4 + (1 - (v-min)/span)*88) — zero extra vertical padding above highest high or below lowest low.",
  "demo.docsC.cCandleBehSvgClassAndTitles":
    'Renders <svg role="img" aria-label={label} className={cn("h-56 w-full", className)} viewBox="0 0 100 100" preserveAspectRatio="none"> — className merges ON THE SVG (override h-56 here). Each candle has native <title> "<time> · O <open> H <high> L <low> C <close>".',
  "demo.docsC.cCandleVarDown":
    "close < open: wick stroke var(--ink-3), hollow body fill var(--surface) with var(--ink-3) 0.5px border.",
  "demo.docsC.cCandleVarEmpty": "candles.length === 0 returns null — render your own empty state outside.",
  "demo.docsC.cCandleVarUp":
    "close >= open (including doji): wick stroke var(--accent), solid body fill var(--accent-strong).",
  "demo.docsC.cCandleWhen":
    "Use CandlestickChart for compact OHLC price bars over ordered trading intervals. Styled in the family's amber-gold up vs hollow-paper down language rather than red/green.",
  "demo.docsC.cCompBehBarOrderAndColors":
    'Bars draw first (drawn under lines) at opacity="0.7" with CHART_SERIES[si], group width = groupSlot * 0.72, positive minimum bar height 0.6, and native <title> on bar rects. Negative values clamp to 0 height.',
  "demo.docsC.cCompBehLabelsSlots":
    "labels is required and sets category slot count (points). Keep labels.length aligned with series values — bars slices values to points || s.values.length, and lines map their values; labels render in HTML below like BarChart.",
  "demo.docsC.cCompBehLegendSlots":
    "Legend renders when bars.length + lines.length > 1, listing bars then lines with contiguous CHART_SERIES color indices matching the drawn strokes.",
  "demo.docsC.cCompBehLineNoTitles":
    "Lines draw at category centers xCenter(i) = i*groupSlot + groupSlot/2 with stroke CHART_SERIES[(si + bars.length) % 12] (colors continue AFTER bar color slots), strokeWidth 2 non-scaling. Line vertices have no <title> and there is no hover tooltip on ComposedChart.",
  "demo.docsC.cCompBehSharedScale":
    "Shared scale formula: max = Math.max(1, ...allBarAndLineValues), yOf(v) = 98 - (Math.max(0, v) / max) * 88. In the Playground fixture above, token bars (~320–520) dwarf 0.72–0.86 quality ratios so lines sit near baseline — in real usage scale both to comparable units (or pre-scale ratio to percentage points of a comparable magnitude).",
  "demo.docsC.cCompVarBars": "bars drawn first as background ground (opacity 0.7) with native <title> per bar.",
  "demo.docsC.cCompVarLines":
    "lines drawn over bars at category centers with 2px non-scaling stroke; no per-point <title> or hover tooltip.",
  "demo.docsC.cCompVarSharedScale":
    "Both bars and lines normalize against max of ALL bar and line values — never normalize separately or dual-axis.",
  "demo.docsC.cCompWhen":
    "Use ComposedChart to overlay line series on bar groups at the same category positions — only when bars and lines share a comparable magnitude/unit, because both use ONE shared y-scale (there is no right/secondary axis).",
  "demo.docsC.cDbBehBarsDomain":
    "bars uses a DIFFERENT scale: max = Math.max(...data, 0.0001), min = Math.min(0, ...data), span = max - min || 1. Each bar ratio is clamped 0..1 and height = ratio * 100 over the FULL 0..100 height with NO 5-unit top/bottom padding (y = 100 - h). Bars sit in equal slots 100 / max(n, 1) with width max(slot * 0.62, 0.6), fill var(--accent-strong). Negative values only push min below zero (still drawn upward from y = 100 baseline — no downward negative bars).",
  "demo.docsC.cDbBehLineAreaDomain":
    "line and area normalization ALWAYS includes 0 and 1 in the domain: max = Math.max(...data, 1), min = Math.min(...data, 0), span = max - min || 1, and y maps to 5..95 (100 - ((v-min)/span)*90 - 5). So a [0.2, 0.4, 0.3] series occupies the lower-middle band — it is NOT stretched to touch top and bottom like min-max sparklines. x step is 100 / max(data.length - 1, 1) (single point sits at x = 0).",
  "demo.docsC.cDbBehRetiredExports":
    "Verified export reality: DataBars and AreaChart are NOT exported components (and Benchmark*Chart names below likewise) — Sparkline.tsx implements line, area and bars directly without delegating to separate components. DEMO_COMPONENTS has an empty list on this legacy route and maps Sparkline canonically to charts/sparkline.",
  "demo.docsC.cDbBehStrokeAndFill":
    "Variant skins: line = polyline fill none, stroke var(--chart-gold), strokeWidth 3 (round cap/join, vectorEffect non-scaling-stroke); area = same stroke geometry with strokeWidth 2.5 backed by a closed polygon fill var(--accent-soft); bars = solid rects fill var(--accent-strong) with no <title> tooltips on individual bars.",
  "demo.docsC.cDbBehSvgAndEmpty":
    'All three variants render <svg role="img" aria-label={label} className={cn("h-12 w-full", className)} viewBox="0 0 100 100" preserveAspectRatio="none"> — preserveAspectRatio="none" stretches the 100×100 coordinate box to your className aspect (so non-square widths scale horizontal spacing only, with non-scaling-stroke keeping stroke width constant). Empty data=[] still renders the empty labelled svg (no null return).',
  "demo.docsC.cDbInherit":
    "Closed SparklineProps — no HTMLAttributes spread or ref (no strokeWidth/color props: colors are fixed per variant to family tokens).",
  "demo.docsC.cDbPropClassName":
    'Merged ON THE SVG after "h-12 w-full" — default box is 48px tall full width; pass e.g. className="h-8 w-24" for compact inline sparklines (as in Playground).',
  "demo.docsC.cDbPropData":
    "Mutable number[] (typed number[] rather than readonly). Series maps onto 0..100 viewBox; empty array renders an empty labelled svg.",
  "demo.docsC.cDbPropLabel":
    'Required accessible name for <svg role="img" aria-label={label}> — describe what trend the sparkline summarizes since there are no axis labels or values in text.',
  "demo.docsC.cDbPropVariant":
    'Variant preset line (default), area or bars. The SparklineVariant type alias ("line" | "area" | "bars") is NOT re-exported from root ".", so type annotations via ComponentProps or literal unions if needed.',
  "demo.docsC.cDbVarArea": "Polyline plus soft accent polygon fill underneath on the same 0..1-inclusive domain.",
  "demo.docsC.cDbVarBars":
    "Micro vertical bars normalized from zero baseline to list max — the replacement for old DataBars demos.",
  "demo.docsC.cDbVarLine": 'Default polyline variant (default variant prop is "line") on a 0..1-inclusive domain.',
  "demo.docsC.cDbWhen":
    'This legacy route renders Sparkline variant="bars" (DataBars does not exist as an export in @hezhijie0327/zjdesign). For new code, use Sparkline from the root package directly with variant line, area or bars — the canonical Sparkline documentation route is linked in Related. API below documents the real SparklineProps interface.',
  "demo.docsC.cFunBehBarRowRoles":
    'Structure: outer <div role="img" aria-label={label} className="space-y-1.5"> containing BarRow rows (w-24 label, h-6 rounded-field track with bg-accent-strong fill, w-24 readout). Because descendants of role="img" are flattened/presentational to assistive tech, inner role="meter" semantics are effectively hidden — rely on outer label + surrounding text/table if exact values must be read by AT. (BarRow also sets Meter aria-label only when label is a string.)',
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
    "Use FunnelChart for ordered conversion stages from a single starting cohort (ask -> plan -> search -> write). Bars compare each stage's value against stage 0, not against the immediately preceding stage.",
  "demo.docsC.cGaugeBehDialStroke":
    'Half-dial svg viewBox="0 0 100 58", radius 40, strokeWidth 6: background arc track var(--line) and value sweep var(--accent-strong). Pure stroke geometry — no fill gradient or ink-stamp.',
  "demo.docsC.cGaugeBehFigureAria":
    'Accessibility is on <figure role="img" aria-label={label} className="mx-auto w-56 max-w-full text-center ..."> (224px fixed width capped to parent); inner svg has NO role or aria-label of its own. Caption below shows {label} plus optional " · {unit}", but explicit aria-label on figure is only label (unit not included in accessible name unless you put it in label).',
  "demo.docsC.cGaugeBehTicksPlusOne":
    "Default ticks = 10 renders ticks + 1 = 11 tick lines at angles π - π*i/ticks for i = 0..ticks (inclusive endpoints). Passing ticks={0} would divide by zero — always pass positive integers.",
  "demo.docsC.cGaugeBehValuePercent":
    "v = clamp(0, 1, value). Visible center readout is Math.round(v*100)% in serif text-2xl font-bold tabular-nums — fractional precision is rounded to whole percent.",
  "demo.docsC.cGaugeVarTicks": "Arc tick density (default 10, renders ticks + 1 tick lines). Keep >= 1.",
  "demo.docsC.cGaugeVarUnit": 'Optional unit/context text appended to caption as "label · unit".',
  "demo.docsC.cGaugeVarValue": "Current reading clamped to 0..1 and displayed as Math.round(v*100)%.",
  "demo.docsC.cGaugeWhen":
    "Use GaugeChart for a single bounded 0–1 ratio readout (quota usage, disk pressure, completion rate) where a radial dial reads faster than a number. Good in pairs or small grids; not for comparing 20 series.",
  "demo.docsC.cHeatBehContinuousMix":
    "Color ramp via heatColor(v): clamps finite v to [0, 1] (non-finite -> 0) and returns color-mix(in oklab, var(--accent-strong) <Math.round(clamped*100)>%, var(--surface-2)) — continuous 101 rounded mix stops from surface-2 to accent-strong, not discrete 4-step buckets. Missing cells values[ri]?.[ci] default to 0.",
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
    "values[rowIndex][colIndex] expected in 0..1 — component clamps color only, does NOT normalize min/max from data.",
  "demo.docsC.cHeatWhen":
    "Use HeatmapChart for a compact row × column matrix of intensity values already normalized to 0–1 (day × hour activity, category × model scores). Unlike most chart components here, it renders a semantic HTML table.",
  "demo.docsC.cLineBehAutoLegend":
    'When series.length > 1 LineChart renders its own <Legend className="mb-2"> with series names — do not add a second external Legend with the same labels above it (as the curated example intentionally relies on the built-in one).',
  "demo.docsC.cLineBehGeometry":
    'Fixed inner <svg className="h-56 w-full" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label={label}>: baseline grid y=98, custom ticks [8, 33, 58, 83], polylines stroke CHART_SERIES[si % 12], strokeWidth=2 with vectorEffect="non-scaling-stroke" (2px stroke regardless of stretch).',
  "demo.docsC.cLineBehHoverTooltip":
    "Pointer movement sets crosshair index clamped to 0..points-1. Crosshair vertical line and series dots render for valid indices; tooltip card only appears when labels?.[hover] is non-empty. Also note svg has viewBox height 100 while line points compute yPct inside 0..100.",
  "demo.docsC.cLineBehLegendItems":
    'Legend props: { items: readonly (string | LegendItem)[]; reversed?: boolean; className?: string }. items strings become { label: string }. LegendItem ({ label: ReactNode; value?: ReactNode; hint?: ReactNode; color?: string }) is exported from Legend.tsx physical file only — NOT from root barrel, so don\'t import type { LegendItem } from "@hezhijie0327/zjdesign".',
  "demo.docsC.cLineBehLegendReversed":
    'Legend color resolution: explicit item.color wins, else CHART_SERIES[i % 12], or CHART_SERIES[items.length - 1 - i] when reversed is true (reversed index has NO modulo — keep reversed lists to <= 12 items or color becomes undefined). Renders native <ul>/<li> list with aria-hidden size-2.5 rounded-full dot; optional value (mono text-ink) and hint (mono text-ink-3) render when !== undefined; label truncates. Pass className="flex-col items-start" for vertical lists (as RadarChart does).',
  "demo.docsC.cLineBehScalePool":
    "Domain math from makeChartScale(values, extra): filters Number.isFinite values plus extra, min/max with span = max - min || 1, and yPct maps with 8% bleed each side (max -> ~6.9, min -> ~93.1) so peaks and troughs never touch the svg edges.",
  "demo.docsC.cLineBehXLabels":
    "HTML X-label row below svg: all labels shown when length <= 8; above 8 labels shows indices at stride Math.ceil(labels.length / 8) plus the last index, with empty <span> placeholders keeping flex alignment.",
  "demo.docsC.cLineInherit":
    'LineChartProps (and other chart Props here) are closed interfaces with no HTMLAttributes spread or ref pass-through. CHART_SERIES and makeChartScale helpers ARE exported from root "." if you need matching colors in a custom legend/header.',
  "demo.docsC.cLinePropClassName":
    "Merged onto the outer wrapper <div> (not the svg) — svg height is fixed h-56 (224px) inside LineChart.",
  "demo.docsC.cLinePropDomain":
    'Optional extra values appended to the domain pool in makeChartScale(allSeriesValues, domain). Verified source: they widen min/max only — LineChart does NOT render a reference line (prop comment\'s "reference line" phrasing is aspirational). To draw a budget series, pass a constant series.',
  "demo.docsC.cLinePropLabel":
    'Required accessible label set as aria-label on the <svg role="img"> element. Not rendered visually (no built-in title/caption).',
  "demo.docsC.cLinePropLabels":
    "Optional X tick labels. Also drives hover tooltip: crosshair line and per-series circles always show on valid hover, but floating text box renders only if labels?.[hover] is truthy.",
  "demo.docsC.cLinePropSeries":
    "Required named series list. Points along x span based on series[0]?.values.length (points); each series maps its own values array against that x denominator — align all series lengths to avoid compressed/overhanging lines.",
  "demo.docsC.cLineVarDomain":
    "Extra numbers joining the min/max domain pool (headroom reference values) — does NOT draw a reference line.",
  "demo.docsC.cLineVarLabels":
    "X labels shown below plot; hover tooltip text appears ONLY when labels[hoverIndex] is truthy.",
  "demo.docsC.cLineVarLegend":
    'Built-in <Legend className="mb-2"> above svg for series.length > 1; standalone Legend exported on root ".".',
  "demo.docsC.cLineVarSeries":
    "One or more { name, values } series stroked in CHART_SERIES order (12 color slots modulo index).",
  "demo.docsC.cLineWhen":
    'Use LineChart for continuous trends over ordered categories (time series, latency percentiles, rates). It renders a single labelled SVG polyline chart plus an automatic Legend when multiple series are present. This page is also the canonical home of Legend (DEMO_COMPONENTS ["Legend", "LineChart"]).',
  "demo.docsC.cRadarBehAxisFooter":
    'Below the Legend/footer area, a mono micro line prints axes.join(" · ") under a top border — long axis lists wrap/flow as one text line rather than spaced labels. Root className merges on the outer flex container.',
  "demo.docsC.cRadarBehClampAndRings":
    "Value clamping: each point uses r = 42 around center (50, 50) with Math.max(0, Math.min(1, v)) — out-of-range values never shoot outside the outer pentagon/polygon ring. Reference rings sit at 0.25, 0.5, 0.75, 1.",
  "demo.docsC.cRadarBehClockwiseOrder":
    "Spoke angle for axis index i starts at -Math.PI/2 and advances by (2π / axes.length) clockwise — keep every series values array in the exact same axes order.",
  "demo.docsC.cRadarBehFillAndTitle":
    'Polygons stroke CHART_SERIES[si] (width 1.5) with fillOpacity="0.18" translucent fill and native <title>{s.name}</title> (hover over filled area to see series name; there is no per-vertex value tooltip).',
  "demo.docsC.cRadarBehSquareSvg":
    'SVG is fixed square h-56 w-56 max-w-full shrink-0 (224×224px) with DEFAULT aspect meet (no preserveAspectRatio="none") — circles/rings stay circular and never stretch into ovals. Outer layout is horizontal flex row with Legend beside.',
  "demo.docsC.cRadarVarAxes": "One spoke name per axis (start at 12 o'clock -π/2, proceed clockwise).",
  "demo.docsC.cRadarVarLegend":
    'Vertical <Legend className="flex-col items-start"> always rendered beside chart (even for 1 series).',
  "demo.docsC.cRadarVarSeries":
    "Each series values aligned to axes order and normalized 0–1 by caller (renderer also clamps).",
  "demo.docsC.cRadarWhen":
    "Use RadarChart for comparing a small set of profiles across 3+ named dimensions normalized to 0–1. It pairs a square SVG radar with an always-visible vertical Legend and axis summary.",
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
  "demo.docsC.cRelSparkline": "Canonical Sparkline route covering line, area and bars micro-trends.",
  "demo.docsC.cRelStockTicker": "Compact symbol/price/change ticker strip with TrendingUp/Down icons.",
  "demo.docsC.cRelTracker": "Week-column activity cell tracker sharing the continuous heat ramp.",
  "demo.docsC.cRelTreemap": "One-dimensional weighted strip of category shares.",
  "demo.docsC.cSankeyBehFixedNodeGaps":
    "Vertical flow budget is H - 10 = 90 units (H = 100). Each node stack advances cursor by height + 3 after every node in array order — the 3-unit gaps are FIXED, not scaled by total. With many nodes (e.g. 20 sources with 20 × 3 = 60 gap units plus 90 flow units), the stack extends past the 100 viewBox bottom and gets clipped by default overflow.",
  "demo.docsC.cSankeyBehNodeLabels":
    'Labels are SVG <text> fontSize 4.5 fill var(--ink): source labels right-aligned (textAnchor="end") to the left of left bars, target labels to the right of right bars. Long CJK/English names are NOT truncated in SVG — keep node names short. No legend or hover tooltip component is rendered beyond native <title>.',
  "demo.docsC.cSankeyBehRibbonsAndOrder":
    'Node height = incident flow sum (outgoing for sources, incoming for targets) / total * 90. Ribbon thickness h = (flow.value / total) * 90 stacked per source/target in flows order as cubic-bezier bands with CHART_SERIES[colorIdx++ % 12] and fillOpacity="0.35", each with <title> "from → to: value". Node bars are width 2.5 fill var(--accent-strong).',
  "demo.docsC.cSankeyBehSvgClassAspect":
    'svg className is cn("h-72 w-full", className) (h-72 = 288px default, className ON THE SVG overrides it) with role="img" aria-label={label} and DEFAULT aspect ratio meet (no preserveAspectRatio="none") — wide containers letterbox horizontally.',
  "demo.docsC.cSankeyBehTotalIncludesUnknown":
    "total = (sum of ALL flows' value) || 1 — computed before endpoint lookup. Code skips unknown endpoints (if (!l || !r) return null) but their values already inflated total, making every valid node and ribbon thinner than expected. Ensure every flow.from is in sources and flow.to is in targets.",
  "demo.docsC.cSankeyVarFlows":
    "flows: Array<{ from: string; to: string; value: number }> — ribbons drawn in flows iteration order.",
  "demo.docsC.cSankeyVarNodes":
    "sources (ordered left nodes) and targets (ordered right nodes) are separate string arrays; flow from/to must match these strings exactly.",
  "demo.docsC.cSankeyVarUnknown":
    "Flows with unknown from/to names are skipped visually but STILL COUNTED in total denominator — validate endpoints first.",
  "demo.docsC.cSankeyWhen":
    "Use SankeyChart for a simple two-column flow allocation (left sources to right sinks) where one stage branches into next-stage buckets. It is a fixed two-column diagram, not a multi-column layered DAG layout.",
  "demo.docsC.cScatBehAspectMeet":
    'Uses DEFAULT preserveAspectRatio (meet) — unlike Line/Bar which set "none" — so circles stay round regardless of container aspect ratio, with letterboxing inside the viewBox when wide.',
  "demo.docsC.cScatBehCaptionsLegend":
    "Legend appears only when series.length > 1 (place external Legend yourself for single-series named groups). When either xLabel or yLabel is truthy, a caption row renders yLabel on the left and xLabel on the right.",
  "demo.docsC.cScatBehClassOnSvg":
    'Exact merge: svg className = cn("h-56 w-full", svgClassName) while outer wrapper is hardcoded <div className="min-w-0"> (ScatterChart passes its className prop into svgClassName). Override height with className="h-80" directly.',
  "demo.docsC.cScatBehDotsAndTitles":
    'Marks are circles r=1.6 with fillOpacity=0.85 and <title> "<series>[ · <point.name>]: (<x>, <y>)" (brackets when name omitted). Two axis hairlines at x=2 and y=94 in var(--line) — no numeric tick labels and no hover crosshair box.',
  "demo.docsC.cScatBehEqualValuesEdge":
    "Degenerate-domain edge case: when all x values are equal, xSpan falls back to 1 and (x - xMin) = 0, placing every dot at x = 4 (left edge); when all y values are equal, dots sit at y = 94 (bottom edge) rather than vertical midpoint. Spread or pad inputs if you need centering.",
  "demo.docsC.cScatBehIndependentAxes":
    "Independent domain scaling across ALL series points: xMin..xMax -> 4..96 (span = max-min || 1), yMin..yMax -> 94..6 (inverted so larger y is higher). It is never fixed 0..1 and never shares a single span between x and y.",
  "demo.docsC.cScatVarAxisLabels":
    "Optional HTML captions under plot (yLabel left, xLabel right) — no numeric tick labels drawn on axes.",
  "demo.docsC.cScatVarClassName":
    "Unlike other charts, className is passed as svgClassName ON THE SVG — use it to override h-56 height.",
  "demo.docsC.cScatVarPoints":
    "series: { name, points: Array<{ x, y, name? }> }[]; dot native title shows series, point.name (if any) and raw (x, y).",
  "demo.docsC.cScatWhen":
    "Use ScatterChart for 2D relationships where x and y have different units/scales (price vs score, PCA-1 vs PCA-2, size vs latency). Points are plotted on independent min/max extents of the observed data.",
  "demo.docsC.cStockBehColorsFixed":
    'Change span color is fixed text-ok for up and text-danger for down in ALL locales — StockTicker does NOT apply StockAnswer\'s Chinese red-up convention (redUp = locale.startsWith("zh")). Symbol is font-medium text-ink; row font is font-mono text-xs.',
  "demo.docsC.cStockBehFractionalChange":
    'Change text formula: up = row.change >= 0; text = (up ? "+" : "") + (change*100).toFixed(2) + "%". So 0.0124 -> "+1.24%", 0 -> "+0.00%", -0.0082 -> "-0.82%" (minus comes from toFixed itself). Contrast StockAnswer which uses change_percent already in percentage points without multiplying by 100.',
  "demo.docsC.cStockBehIconsTrending":
    "Source-verified icons: StockTicker imports TrendingUp / TrendingDown from lucide-react (size-3, aria-hidden) — NOT ArrowUpRight/ArrowDownRight (AGENTS.md's Stock icon note refers to StockAnswer, which does use ArrowUpRight/ArrowDownRight at StockAnswer.tsx). Keep ticker sparklines paired with the matching Trending pair if replacing icons.",
  "demo.docsC.cStockBehPriceUnformatted":
    'Price renders raw {row.price} in tabular-nums text-ink-2 — 88.0 displays as "88" (not "88.00") and no currency/unit prefix is added. Pre-format upstream only if you can change TickerRow (type requires price: number, so round upstream before passing).',
  "demo.docsC.cStockBehTableRoleOnly":
    'Outer wrapper has role="table" aria-label={label} in BOTH layouts, but rows/cells are plain spans/divs without role="row" or role="cell" — partial table ARIA. Prefer giving label as a concise accessible summary of the ticker group rather than assuming full grid navigation.',
  "demo.docsC.cStockBehUniqueSymbols":
    'Row React key is row.symbol — duplicate ticker symbols in rows produce duplicate-key warnings. stacked falsy layout is flex flex-wrap items-center gap-x-5 gap-y-1.5; stacked truthy layout is divide-y divide-line/60 with rows flex items-center justify-between py-1.5. className merges on outer role="table" div.',
  "demo.docsC.cStockVarChange": "change is a FRACTIONAL ratio (0.0124 = +1.24%) — NOT already-percentage points.",
  "demo.docsC.cStockVarPrice":
    "price rendered raw as {row.price} — no currency symbol, locale grouping or decimal padding.",
  "demo.docsC.cStockVarStacked": "false (default): horizontal wrapping row strip; true: vertical divide-y rows.",
  "demo.docsC.cStockWhen":
    "Use StockTicker for a compact strip or vertical stack of ticker symbols, last prices and percentage changes (watchlist header, market summary bar). For full stock cards with charts and range switching use StockAnswer (results/answers).",
  "demo.docsC.cTrackBehContinuousHeat":
    'Cell color: v > 0 uses heatColor(v) (continuous oklab mix from surface-2 to accent-strong with integer percent rounding — up to 101 steps, not 4 discrete levels); v <= 0 uses CHART_HEAT[0] = var(--surface-2). Native cell title is Math.round(v*100)% for v > 0 (using raw v) and "—" for v <= 0.',
  "demo.docsC.cTrackBehGridFlowCol":
    "Layout: grid grid-flow-col grid-rows-7 gap-[3px] — 7 rows per column (each column is one 7-day week) and columns advance chronologically with grid-flow-col. Each cell is size-3 rounded-xs (12×12px) separated by 3px gaps.",
  "demo.docsC.cTrackBehHardcodedWeekdayLetters":
    'Head padding detail: unshift(0) on a copied array adds zero cells at the FRONT until length % 7 === 0 so last cell lands at bottom of a week column — Tracker never checks the actual weekday of the first date. When showWeekdays is true, header labels are hardcoded ["M","T","W","T","F","S","S"] strings (NOT i18n catalog keys, always Latin initials).',
  "demo.docsC.cTrackBehSingleImgRole":
    'Outer container is <div aria-label={label} role="img"> — individual cells carry only native title (for mouse hover) and no aria-label/role, so AT perceives one image named by label. Provide a textual summary for non-visual users.',
  "demo.docsC.cTrackVarHeadPad":
    "Pads 0 at the START until cell count is a multiple of 7 — input order is oldest first and no date math happens.",
  "demo.docsC.cTrackVarValues": "Day cells 0–1 ordered oldest first; 0 means no activity (shown as surface-2).",
  "demo.docsC.cTrackVarWeekdays": "Optional header row of 7 Latin letters above the 7 grid rows (off by default).",
  "demo.docsC.cTrackWhen":
    "Use Tracker for compact contribution/activity grids over days (build activity, streaks, daily usage) on a 0–1 intensity scale. Uses the same continuous accent heat ramp as HeatmapChart.",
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
    "Use TreemapChart for a quick one-dimensional proportional overview of category weights (share of budget, share of traffic). Important: despite its name it is a 1D weighted horizontal strip, NOT a 2D squarified treemap layout.",
  "demo.docsC.calcExFramedTitle": "CalculatorAnswer framed={false} inside a host card",
  "demo.docsC.calcExFramedWhy":
    "Places unframed calculator body inside a caller border/padding shell to show how framed={false} avoids double card rings. Result evaluates live from expr via safe parser (calc.value is not read as the result).",
  "demo.docsC.chassisBehClassOnMain":
    'Exact outer vs main classes: outer fixed "flex min-h-dvh flex-col bg-bg text-ink" (never receives className), while <main> gets cn("min-w-0 flex-1", className). The skip link is sr-only until focus, then fixed left-3 top-3 z-100 amber pill.',
  "demo.docsC.chassisBehFooterRules":
    "Footer body precedence: custom footer prop replaces the copyright <p> inside Footer via children; footerCopyright={null} with footer={null} removes the Footer element completely. PageNavDock is hidden under fullBleed.",
  "demo.docsC.chassisBehHeaderFalseMenu":
    "Edge case from source: with header={false} AND menu set, NEITHER branch renders a burger trigger (built-in NavBar branch is skipped, custom-header branch is skipped by false), while shell's menuOpen state still exists — host custom chrome must provide its own trigger in that combination (or omit menu).",
  "demo.docsC.chassisBehNoNestedExamples":
    "No extra live AppShell examples are rendered in the Examples section on purpose: the surrounding playground page is already mounted inside AppShell (with fixed/sticky SiteNav, landmarks and PageNavDock), and mounting nested AppShell examples would duplicate main-content landmarks, fixed chrome and mobile sheets. The API and behavior sections above specify every prop instead.",
  "demo.docsC.chassisBehSheetDismiss":
    "Mobile sheet behavior: useScrollLock(menuOpen) locks body; useOverlayLayer registers Escape (escapeEnabled=true, trapFocus=false — topmost layer only); window hashchange listener closes menu on navigation; scrim uses SCRIM fragment (warm --scrim-modal veil) and closes on self-mousedown; inner <nav> uses GLASS_STRONG with animate-glass-in/out (150ms useExitPresence, inert while closing) and max-h calc(100dvh - 3.5rem - safe-area) with internal overflow-y-auto body.",
  "demo.docsC.chassisBehThreeIntents":
    'The three layout intents on this page use existing primitives with no parallel API: (1) Editorial — PageFrame width="reading" + end TOC rail + mainClassName max-w-[72ch] (4px-grid rails, never forced 61.8/38.2); (2) Showcase — HERO statement band (min-h-[var(--band-phi)]) + GRID_PHI (lg two columns at var(--phi-fr)) with aspect-true aspect-phi artwork; (3) Instrument — full-track viewport/media stage on MONITOR_WELL with aspect-video, never HERO or GRID_PHI.',
  "demo.docsC.chassisInherit":
    "AppShellProps extends no HTMLAttributes interface and accepts no ref — pass ids/classes on children or via mainId/className.",
  "demo.docsC.chassisMatFragNote":
    "GLASS_STRONG and SCRIM are exported from @hezhijie0327/zjdesign/styles and imported directly by AppShell.tsx.",
  "demo.docsC.chassisMatIntents":
    "Intent fragments from ./styles: HERO, GRID_PHI and MONITOR_WELL appear in the ChassisDemo scene below, not imported by AppShell.tsx — AppShell itself imports GLASS_STRONG and SCRIM (listed in the fragment chips above).",
  "demo.docsC.chassisMatNav":
    "Mobile <nav> sheet composes GLASS_STRONG (92% glass-optics strong glass) with border-x-0 border-t-0 so it hangs seamlessly below the app bar.",
  "demo.docsC.chassisMatScrim":
    "Mobile sheet scrim uses SCRIM (bg-scrim-modal backdrop-blur-scrim — warm translucent veil that adapts across light/dark/black tiers, distinct from fixed black lightbox --scrim).",
  "demo.docsC.chassisMatSummary":
    "AppShell is the neutral page-ground frame (bg-bg text-ink) — material choices belong to its header (NavBar glass), mobile nav sheet (strong glass + warm scrim) and content slots, never a global glass wash behind the whole app.",
  "demo.docsC.chassisPropActions":
    "Right action slot of built-in NavBar (theme/language toggles, user menu). Shell appends its own burger IconButton inside actions area when menu is set. Ignored for custom/false header.",
  "demo.docsC.chassisPropBackToTopLabel":
    'Sets the back-to-top label of the built-in PageNavDock: string overrides t("misc.backToTop"), true uses the default, false disables the dock when pageNav is omitted.',
  "demo.docsC.chassisPropBrand":
    "Left zone of the built-in NavBar (e.g. <Wordmark />). Ignored when header is false or a custom ReactNode is supplied.",
  "demo.docsC.chassisPropCenter":
    "Center slot passed to built-in NavBar's center prop (hidden below md by default via centerClass). Ignored for custom/false header.",
  "demo.docsC.chassisPropCenterClass":
    'Visibility classes forwarded to NavBar\'s centerClass (NavBar default "hidden md:block" applies when omitted — AppShell itself leaves centerClass undefined).',
  "demo.docsC.chassisPropChildren":
    "Main page content rendered inside <main id={mainId} tabIndex={-1}>. Required — the only required AppShell prop.",
  "demo.docsC.chassisPropClassName":
    'Merged via cn() onto <main> ("min-w-0 flex-1" + className) — NOT onto the outer flex min-h-dvh wrapper (outer classes are fixed and not customizable).',
  "demo.docsC.chassisPropFooter":
    "Custom body inside family <Footer> (<Footer copyright={footerCopyright ?? undefined}>{footer}</Footer>). When non-null, Footer renders even if footerCopyright is null.",
  "demo.docsC.chassisPropFooterCopyright":
    'Resolved rule: Footer renders iff !fullBleed && (footer != null || footerCopyright !== null). Default undefined -> family Footer default "Zhijie Online"; footerCopyright={null} with no footer -> NO <Footer> at all.',
  "demo.docsC.chassisPropFullBleed":
    "Viewport-owning canvas mode: sets fullBleed={true} to hide footer and the PageNavDock floating capsule; header/loading/skip still render.",
  "demo.docsC.chassisPropPageNav":
    "Unified floating navigation capsule (TOC + top/bottom in one glass dock with 8px divider clearance): on by default on non-fullBleed shells; false hides it, or pass a PageNavDockProps object to customize (autoHide default true, idleMs 2500 — fades out after idle so screenshots stay clean and wakes on any scroll). On desktop while a registered rail TOC is visible the dock hides its TOC button and the rail header carries the hide control; once rail hidden the dock TOC button restores the rail directly; below lg or without a rail it opens the outline popover.",
  "demo.docsC.chassisPropHeader":
    "Three-way prop: undefined/null renders built-in NavBar; false renders no header (and NO mobile burger strip even if menu is set); ReactNode renders custom header.",
  "demo.docsC.chassisPropLoading": "Renders an indeterminate top <ProgressBar /> when true (default false).",
  "demo.docsC.chassisPropMainId":
    'Id on <main> and target of skip link href={"#" + mainId}; defaults to "main-content". Override when embedding a second shell or coexisting with another main id.',
  "demo.docsC.chassisPropMenu":
    "Mobile nav tree content. When truthy, shell renders burger trigger and sheet and owns open/close state; pass link elements whose clicks navigate (hashchange closes sheet).",
  "demo.docsC.chassisPropMenuLabel":
    'Label for burger aria-label, sheet <nav> aria-label and sheet header row text; defaults to menuLabel ?? t("nav.mobileNav").',
  "demo.docsC.chassisPropSkipLabel":
    'Skip-to-content link control: true -> t("misc.skipToContent"); non-empty string -> that label; omitted/false/"" -> NO skip link rendered (skip link is opt-in, off by default).',
  "demo.docsC.chassisVarChromeLabels":
    "skipLabel accepts true (package i18n string) or a custom string (omitted/false renders nothing); backToTopLabel sets or disables the dock's top label; pageNav enables or configures the unified dock. footerCopyright controls the default copyright band unless footer body is passed.",
  "demo.docsC.chassisVarFullBleed":
    "fullBleed=true (default false) hides Footer and PageNavDock for viewport-owning tool/canvas stages; header, loading bar and skip link still render.",
  "demo.docsC.chassisVarHeader":
    "header omitted/null -> built-in NavBar from brand/center/centerClass/actions; header={false} -> no header at all; custom ReactNode -> renders it (plus a mobile burger strip below it on lg:hidden when menu is set).",
  "demo.docsC.chassisVarMenu":
    "When menu is non-null, shell owns menuOpen state and renders a lg:hidden burger button plus a glass mobile nav sheet (z-40 below NavBar z-50) with scroll lock and hashchange close.",
  "demo.docsC.chassisWhen":
    "Use AppShell once at the root of a family application page. It owns the flex min-h-dvh column, skip link (opt-in), header (built-in NavBar or custom or none), mobile navigation sheet from menu, loading bar, <main> landmark, Footer and the unified PageNavDock capsule. On component routes you usually compose PageFrame inside it; this page shows three approved layout intents (Editorial, Showcase, Instrument).",
  "demo.docsC.chatAttachBehSummary":
    'ChatAttachments (used in composer header and message rows in Playground) takes { items: readonly ChatAttachment[]; onRemove?: (item, index) => void; density?: "message" | "composer" (default "message"); className?: string } (types exported on /chat); returns null when items empty. density="composer" is a compact wrap chip strip (max-w-56 chips, size-5 thumbs, uploading inline Meter, error text); density="message" groups images FIRST in a grid (1 image -> grid-cols-1 aspect-phi, multiple -> grid-cols-2 aspect-square) followed by full-width non-image rows. Remove IconButton calls event.stopPropagation() then onRemove(item, ORIGINAL index in items) — index stays original even when message layout reorders images first. ChatAttachment fields: type ("image"|"video"|"audio"|"file") and name required; optional src, url, thumbnail, meta, size, id, onClick, status ("uploading"|"error"), progress (0–100), error.',
  "demo.docsC.chatHeaderBehCanonicalHome":
    'ChatHeader rendered in this demo\'s Playground comes from /chat (ChatHeaderProps interface exported on /chat): props { title?, subtitle?, status?, avatar?, icon?, actions?, trailing?, className? } — ALL optional ReactNode except className. Renders <header className={cn(PANEL_HEADER, "bg-bg py-3", className)}> (PANEL_HEADER + CARD_TITLE_SM + title fragments used directly): leading shows avatar ?? icon (avatar wins); middle always mounts min-w-0 flex-1 with h2 truncate title (only when truthy) and optional subtitle/status row (subtitle span truncate, status span shrink-0 truncate); right renders flex shrink-0 gap-1 {actions}{trailing} only when actions || trailing truthy. Its canonical DEMO_COMPONENTS token is chat:ChatHeader on ai/chat-bits (with LoadingDots) — keep token mappings untouched.',
  "demo.docsC.chatPMatBubble":
    "BUBBLE base + BUBBLE_NEUTRAL (bg-surface-2) / BUBBLE_ACCENT (bg-accent-soft) / BUBBLE_PAPER (border bg-bg) plus BUBBLE_START/END notch classes on non-neutral tones — flat paper/surface bubbles without glass behind reading text.",
  "demo.docsC.chatPMatFragNote":
    "All listed fragments (SEND_BTN_STOP and the six BUBBLE* constants) are verified in src/styles/fragments.ts — SEND_BTN_STOP is imported by SendButton.tsx and the BUBBLE* family by Bubble.tsx on this route.",
  "demo.docsC.chatPMatInk":
    "Enabled split capsule uses CSS ink-stamp class with bg-accent-strong text-accent-contrast (optics.css utility class, NOT a JS fragment constant — do not list ink-stamp as a fragment). Disabled uses bg-surface-2 text-ink-2 ring-line.",
  "demo.docsC.chatPMatStop":
    "SEND_BTN_STOP = grid size-9 shrink-0 place-items-center rounded-full bg-ink text-bg shadow-card transition-transform dur-base ease-spring hover:shadow-pop active:scale-[0.975] active:dur-press disabled:pointer-events-none disabled:opacity-40 — 36px ink disc/square stop control used by SendButton busy branch.",
  "demo.docsC.chatPMatSummary":
    "Chat primitives use paper/surface message skins and ink/amber action stamps: SendButton's enabled split capsule is an ink-stamp amber stamp while Stop defaults to solid ink SEND_BTN_STOP (or optional danger red); ComposerShell frame is plain bg-surface paper.",
  "demo.docsC.chatPVarBubble":
    "placement start/end sets notch side on accent/paper tones, but only ml-auto on neutral.",
  "demo.docsC.chatPVarHeader":
    "ChatHeader shown on this demo has its canonical DEMO_COMPONENTS token on ai/chat-bits (with LoadingDots).",
  "demo.docsC.chatPVarSend":
    "busy switches to square Stop stamp; split=true draws send + chevron capsule; split=false round Send IconButton.",
  "demo.docsC.chatPVarShell": "Outer card frame with focus-within ring; onSubmit presence chooses <form> vs <div>.",
  "demo.docsC.chatPWhen":
    "Use these ./chat building blocks to compose a product-agnostic chat surface: ComposerShell frames editor + toolbar/actions (optionally as a form), SendButton renders send/stop/split-capsule states, and Bubble renders message bubbles. This page is canonical for Bubble, ComposerShell and SendButton (3 tokens). API below documents ComposerShell; Behavior covers SendButton, Bubble and the adjacent ChatHeader/ChatAttachments slots used in Playground.",
  "demo.docsC.chipBehCapChip":
    'CapChip({ expanded, hidden, onToggle, title?, className? }): returns null whenever hidden <= 0 (0 AND negatives). Uses <Button variant="bare"> with className={className ?? CAP_CHIP_CLASS} — supplying className REPLACES CAP_CHIP_CLASS completely (import CAP_CHIP_CLASS from main "." and compose it yourself if overriding). Collapsed content is literal "+{hidden}" (no icon); expanded content is RTL-aware ChevronLeft + t("misc.collapse"). No labels prop, no aria-controls; pairs with useCapExpand(total, cap) -> { expanded, toggle, hidden: Math.max(0, total - cap) }.',
  "demo.docsC.chipBehCapMore":
    'CapMoreButton({ expanded, hidden, onToggle, labels?, title?, className? }): also returns null at hidden <= 0, but MERGES className via cn(CHIP_OUTLINE_SM, CHIP_OUTLINE_SM_IDLE, className) — opposite className behavior from CapChip! Labels are text-only (no icon, no count interpolation): expanded -> labels?.showLess ?? t("ai.decision.showLess") ("Show less"/"收起"), collapsed -> labels?.showMore ?? t("ai.decision.showMore") ("Show more"/"展开更多") — each label key falls back individually even when labels={{}} is passed.',
  "demo.docsC.chipBehClickToCopyGone":
    'ClickToCopy is removed from the package (not a component, type or export anywhere in src/; legacy div[role=button] wrapper was retired). Use CopyButton alongside selectable text for copyable values, or CopyButton variant="pill" for a pill action. CopyButtonProps is a discriminated union on variant: icon branch (variant?: "icon", icon/text forbidden) vs pill branch (variant: "pill" required, icon?/text? allowed).',
  "demo.docsC.chipBehCopyContract":
    'CopyButton shared props: value: CopyValue = string | (() => string | Promise<string>) (required — resolved via typeof value === "function" ? await value() : value), label? (default t("copy.idle")), copiedLabel?, toastText? (default t("copy.copied")). Writes via navigator.clipboard.writeText — no document.execCommand fallback, so requires a secure context. Errors from getter or clipboard write are caught and return failure (never throw to caller).',
  "demo.docsC.chipBehCopyFeedback":
    'feedback?: "swap" | "toast" defaults to "swap" with feedbackMs = 1600ms: on success icon swaps Copy -> Check for feedbackMs, and visible/accessible text ALSO swaps only if copiedLabel is set (pill text otherwise stays text ?? label). feedback="toast" passes 0ms to useCopy (only a brief tick of check icon) and pushes toast(resolvedToast, "ok") — requires a mounted <Toaster /> for visual feedback. Failure ALWAYS pushes toast(t("copy.failed"), "danger") in BOTH modes and never sets copied=true. Icon branch renders IconButton default ghost skin (its variant prop is occupied by CopyButton\'s own "icon"|"pill").',
  "demo.docsC.chipBehNoSharedApi":
    "Why there is no API table on this route: CopyButton's discriminated union, CapChip/CapMoreButton's 5-6 props and Snippet's 9 props share almost no keys with the same meaning (even className merge vs replace differs between the two cap controls). Each component's exact contract is documented in the bullets above and linked individually below.",
  "demo.docsC.chipBehSnippetClampAndSpace":
    'Snippet defaults: previewPx = 46 (private SNIPPET_PREVIEW_PX, not exported), textClass = "text-sm leading-relaxed text-ink-2", clampLines = 2, reserveSpace = true, chipToggle = false. Idle CSS: clampLines === 2 uses "line-clamp-2 min-h-[3.25em]" (previewPx is NOT used as CSS minHeight for 2); clampLines !== 2 uses map {1:"line-clamp-1",3:"line-clamp-3",4:"line-clamp-4"} (unsupported values fall back to "line-clamp-2") PLUS inline style.minHeight = previewPx. Overflow measured via scrollHeight > clientHeight + 1 with ResizeObserver (unguarded — environment must provide ResizeObserver). Toggle row renders iff reserveSpace || overflow: reserveSpace=true reserves min-h-6 (24px) even when no overflow (inner button only when overflow); reserveSpace={false} renders row only when overflowing (for compact 1-line lists). Label flip is immediate on click; expansion lifts line-clamp after double-rAF to scrollHeight and clears maxHeight on transitionend.',
  "demo.docsC.chipBehSnippetSecurity":
    'Security boundary: Snippet renders <p dir="auto" dangerouslySetInnerHTML={{ __html: contentHtml }}> with ZERO internal sanitization or escaping. It expects the build pipeline\'s already-sanitized inline HTML (as marked by Biome suppression in source). Passing raw user-authored HTML unsanitized creates XSS — sanitize upstream or escape plain text before passing.',
  "demo.docsC.chipExCopyTitle": "CopyButton pill swap vs toast feedback",
  "demo.docsC.chipExCopyWhy":
    'Contrasts feedback="swap" with explicit copiedLabel (visible text changes for 1600ms) against feedback="toast" with an async value getter and custom toastText.',
  "demo.docsC.chipMatChipOutline":
    'Both CapChip (via CAP_CHIP_CLASS = cn(CHIP_OUTLINE_SM, CHIP_OUTLINE_SM_IDLE, "mt-2 ms-1 px-2 hover:text-ink")) and CapMoreButton build on CHIP_OUTLINE_SM + CHIP_OUTLINE_SM_IDLE.',
  "demo.docsC.chipMatFragNote":
    'All five listed fragments are exported from @hezhijie0327/zjdesign/styles. CAP_CHIP_CLASS is exported from main "." (CapChip.tsx), not fragments.ts.',
  "demo.docsC.chipMatPill":
    'CopyButton pill = Button variant="bare" over OUTLINE_PILL (rounded-full border-line bg-surface) with h-9 px-3 py-0 overrides and copied && "border-ok text-ok" success ring. Never uses ink-stamp.',
  "demo.docsC.chipMatSnippetToggle":
    'Snippet\'s default toggle uses META_TOGGLE ("inline-flex min-h-6 items-center gap-1 text-control transition-colors hover:text-ink"); chipToggle={true} switches to compact 20px CHIP_META_OUTLINE.',
  "demo.docsC.chipMatSummary":
    "All three visible control types are flat surface/paper outline controls with PRESS-free color transitions or press scale — deliberately quiet text-level affordances rather than amber ink-stamp actions.",
  "demo.docsC.chipVarCapChip":
    'Compact +N inline count chip that expands into a "Show less" chevron chip, paired with your own Collapse or conditional list of hidden items.',
  "demo.docsC.chipVarCapMore":
    'Full-width-ish outline pill below capped vertical lists reading "Show more" / "Show less" (no numeric count interpolated).',
  "demo.docsC.chipVarCopy":
    'CopyButton (canonical; routes/data chip-actions title still mentions retired ClickToCopy wording, but ClickToCopy is removed from src/). Renders icon variant by default or variant="pill" outline pill.',
  "demo.docsC.chipVarSnippet":
    "Clamps sanitized inline HTML to CSS line-clamp with animated max-height expansion and optional reserved toggle row.",
  "demo.docsC.chipWhen":
    "This scene demonstrates four separate export surfaces with independent prop contracts: CopyButton (the canonical replacement for the removed ClickToCopy), CapChip and CapMoreButton (overflow toggles), and Snippet (inline-HTML line clamp). No unified API table is shown because merging their props would invent a shared interface that does not exist.",
  "demo.docsC.clampBehCollapseRaf":
    "Collapsing first drops capless (re-applying pixel maxHeight = contentPx while expanded is still true), then flips expanded=false after a double-rAF so the browser has a starting frame to ease down to previewPx. As a result, the button label/aria-expanded flips at that rAF step on collapse (unlike Snippet, which flips label immediately).",
  "demo.docsC.clampBehExpandCapless":
    "Expanding sets expanded=true synchronously and animates maxHeight from previewPx to measured contentPx. On max-height transitionend while expanded, capless becomes true -> maxHeight: undefined, lifting the pixel ceiling so late fonts, images or diagrams never get clipped. Reduced motion skips straight to uncapped.",
  "demo.docsC.clampBehHysteresis":
    "Exact predicate: needsClamp = active && (contentPx === null || contentPx > previewPx + 24). Unmeasured content (null) renders scrim + toggle from the first frame so the button never pops in late; after measurement, content within 24px of previewPx is left unclamped.",
  "demo.docsC.clampBehMeasure":
    "Uses ResizeObserver on the inner content div (skipped gracefully when ResizeObserver is undefined) and sets contentPx = Math.ceil(rect.height) + 1 (+1px guard against sub-pixel last-line clipping). Observer effect runs once on mount.",
  "demo.docsC.clampExGroundTitle": "Page-ground scrim color and explicit labels",
  "demo.docsC.clampExGroundWhy":
    'Matches scrimClassName="from-bg" to a bg-bg ground and overrides labels and buttonClassName (passing complete pill geometry because buttonClassName replaces defaults).',
  "demo.docsC.clampInherit":
    "ClampRevealProps has no HTMLAttributes heritage and no ref prop: only the 7 declared props are accepted (no id, aria-* or event pass-through on the outer box).",
  "demo.docsC.clampPropActive":
    "Master switch for clamping; defaults to true. When false, needsClamp is false and wrapper maxHeight relaxes to contentPx ?? undefined.",
  "demo.docsC.clampPropButton":
    'Overrides the full default class of the toggle (rendered as <Button variant="bare"> with aria-expanded and aria-controls). Because default styles are replaced, include all desired button geometry and colors.',
  "demo.docsC.clampPropChildren":
    "Content measured inside an inner relative flow-root div (flow-root contains child margins so measured height includes them).",
  "demo.docsC.clampPropClassName":
    'Extra classes on the outer relative overflow-hidden wrapper (default ""). Note overflow-hidden stays applied even after expanding so margins do not collapse out.',
  "demo.docsC.clampPropLabels":
    'Partial labels object; each key falls back via ?? to package i18n: expand -> misc.expand ("Show more"), collapse -> misc.collapse ("Show less").',
  "demo.docsC.clampPropPreviewPx":
    "Collapsed height target in px assigned to outer style.maxHeight while collapsed. Choose roughly 2-4 lines of body text for a useful preview.",
  "demo.docsC.clampPropScrim":
    "Merged into the absolute bottom h-10 bg-gradient-to-t to-transparent scrim (pointer-events-none). Scrim stays mounted while expanded with opacity-0.",
  "demo.docsC.clampVarActive":
    "Set active={false} while content is still streaming/growing: scrim and toggle disappear and no preview cap is forced.",
  "demo.docsC.clampVarButton":
    "REPLACES the default outlined pill class string (?? fallback, not cn merge). Custom buttonClassName must restate layout/positioning classes (inline-flex, mt-*, h-8, rounded-full etc.).",
  "demo.docsC.clampVarPreview":
    "Required collapsed max-height in px. Content only stays clamped once measured height exceeds previewPx + 24px.",
  "demo.docsC.clampVarScrim":
    "Gradient starting color class (from-*), default from-surface. Pass from-bg on page-ground content so the fade blends into the actual background token.",
  "demo.docsC.clampWhen":
    "Use ClampReveal for multi-paragraph rich blocks or custom content (lists, figures, formatted notes) that need a pixel-height preview with a fade scrim and an expand/collapse button. For single-paragraph inline HTML search snippets with CSS line-clamp, prefer Snippet (see Related).",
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
    "Shows unmountAfterHide={true} releasing DOM after the fold. Toggle twice after expansion to see a fresh mount each time; animateOnMount stays false so reopening is immediate.",
  "demo.docsC.collapseInherit":
    "CollapseProps extends HTMLAttributes<HTMLDivElement> and spreads {...rest} FIRST onto the outer div — so onClick, id, style custom properties and extra aria-*/data-* attributes pass through. There is NO ref prop (HTMLAttributes excludes ref and Collapse does not forward refs).",
  "demo.docsC.collapseInheritProtected":
    'Props explicitly set AFTER {...rest} override caller values: aria-hidden, inert, data-collapse ("open" | "closed") and style.gridTemplateRows cannot be overridden from outside.',
  "demo.docsC.collapsePropAnimate":
    "Requests mount/open reveal choreography: initial expanded state is open && !animateOnMount, then double requestAnimationFrame (or a 120ms fallback timeout) flips expanded=true.",
  "demo.docsC.collapsePropChildren":
    "Content inside the inner min-h-0 overflow-hidden transition-opacity wrapper. Required for a non-empty disclosure panel (typed optional only via HTMLAttributes).",
  "demo.docsC.collapsePropClassName":
    "Merged onto the outer grid fold wrapper (base classes grid transition-[grid-template-rows] dur-base ease-standard). Add spacing/margin here without fighting inline gridTemplateRows.",
  "demo.docsC.collapsePropOpen":
    "Target open state. Closed content is not visible and receives inert + aria-hidden even when kept mounted.",
  "demo.docsC.collapsePropUnmount":
    "Delays unmounting present=false until after a 243ms (DUR.base) timer on close; timer is cancelled if reopened, unmounted or motion allowance changes mid-close.",
  "demo.docsC.collapseVarAnimate":
    "When true (and motion allowed), initially-open content still starts at 0fr and expands via double-rAF; the same reveal also runs on later false -> true openings.",
  "demo.docsC.collapseVarOpen":
    "Required controlled boolean. Drives data-collapse immediately and drives expanded (grid rows, opacity, aria-hidden, inert) via the state machine.",
  "demo.docsC.collapseVarUnmount":
    "When true, removes children from the React tree after the fold completes (243ms DUR.base timer), resetting child local state on next open.",
  "demo.docsC.collapseWhen":
    "Use Collapse for controlled disclosure of supplementary content where smooth grid-height easing and preserved child state matter. It provides no trigger button or ARIA wiring of its own — pair it with a Button carrying aria-expanded and aria-controls.",
  "demo.docsC.composerExModTitle": "Cmd/Ctrl+Enter send-key mode with host key handler",
  "demo.docsC.composerExModWhy":
    'Exposes "mod-enter-send" (rarely shown in presets) and shows why host must wire Textarea onKeyDown + isComposing guard: SendButton only toggles menu state, it never listens for Enter itself. Uses a dedicated sendKeyStorageKey so menu experiments never overwrite real user preference.',
  "demo.docsC.confirmBehButtons":
    'Both buttons inherit Button\'s default type="button" — neither submits a surrounding form implicitly. Cancel is variant="ghost" first, confirm is second with variant danger ? "danger" : "primary".',
  "demo.docsC.confirmBehModalDefaults":
    'Built on <Modal className="max-w-md" label={title} onClose={onCancel} open={open}>: showClose is false (no X), dismissible is true, and scrim/Escape both invoke onCancel. The Modal scrim and paper-optics panel rules apply unchanged.',
  "demo.docsC.confirmBehNoForm":
    "There is no <form> wrapper and no Enter-key shortcut on the dialog: initial focus lands on the dialog panel itself (no data-dialog-close and no button autofocus), so Enter only activates a button after the user tabs/focuses it. There is no busy prop — guard repeated onConfirm clicks in the host.",
  "demo.docsC.confirmExDangerTitle": "Default destructive confirm (soft cinnabar)",
  "demo.docsC.confirmExDangerWhy":
    "Omits danger to show its true default (true) and soft cinnabar button skin; Escape and scrim route to onCancel without touching onConfirm.",
  "demo.docsC.confirmExNeutralTitle": "Neutral confirmation via danger={false}",
  "demo.docsC.confirmExNeutralWhy":
    "Shows the amber primary confirm skin that non-destructive flows need — without setting danger={false}, an archive action would wear the cinnabar danger styling.",
  "demo.docsC.confirmInherit":
    'ConfirmDialogProps is a closed 8-prop interface: no className, children, busy, dismissible, showClose, ref or HTML attribute pass-through. It renders <Modal className="max-w-md"> with fixed inner layout (p-5 body, mt-4 footer).',
  "demo.docsC.confirmPropCancelLabel": "Visible text of the leading ghost Cancel button.",
  "demo.docsC.confirmPropConfirmLabel":
    'Visible text of the confirm Button (rendered after Cancel in DOM order). Choose a verb naming the outcome, e.g. "Delete draft" rather than "OK".',
  "demo.docsC.confirmPropDanger":
    'Selects confirm Button variant: true -> "danger" (soft cinnabar), false -> "primary" (amber ink-stamp). Defaults to true, so omit only for destructive intent.',
  "demo.docsC.confirmPropMessage":
    'Rendered inside a single <p className="mt-2 break-words text-sm leading-relaxed text-ink-2">. Pass plain text or inline phrasing elements only — block elements like div or nested p inside p produce invalid HTML.',
  "demo.docsC.confirmPropOnCancel":
    "Called by Cancel button, Escape and scrim mousedown (Modal dismissible=true, onClose=onCancel). Keep destructive logic out of onCancel.",
  "demo.docsC.confirmPropOnConfirm":
    "Called when the confirm button is clicked. Component does not close itself or disable the button afterward — host must update open and guard double submissions if async.",
  "demo.docsC.confirmPropOpen":
    "Controlled open state forwarded directly to Modal (Modal owns the 150ms exit fade; keep ConfirmDialog mounted with open=false or conditionally unmount after).",
  "demo.docsC.confirmPropTitle":
    "Required string: sets both the Modal aria-label and the visible h3 heading (text-base font-semibold text-ink).",
  "demo.docsC.confirmVarDanger":
    'Default confirm skin is Button variant="danger" -> BTN_DANGER: soft cinnabar border-danger/50 bg-danger-soft text-danger with PRESS motion — not a solid red fill and no ink-stamp.',
  "demo.docsC.confirmVarNeutral":
    'For non-destructive confirmations (archive, publish, overwrite draft), pass danger={false}: confirm renders Button variant="primary" with amber ink-stamp crest.',
  "demo.docsC.confirmWhen":
    "Use ConfirmDialog for a single binary question before an action — especially irreversible or consequential ones — when you do not need custom form fields or a custom footer layout. It is a thin composition over Modal (max-w-md), not a separate dialog engine.",
  "demo.docsC.cpBehAnswerValueBranches":
    'AnswerValue takes inline { answer: unknown } (NO AnswerValueProps interface). Only THREE shapes get bespoke rendering: (1) "noul" when record.type === "noul" OR "noul" in record (checked first; yes = clamp01(Number(noul)) -> Meter max=1 h-1.5 fill bg-accent-strong when yes >= 0.5 else bg-line, bottom Yes/No rounded % labels with winner highlighted); (2) "choice" (type === "choice") probability ProbRows; (3) "score" (type === "score") score ProbRows. There is NO dedicated number or boolean branch — primitive numbers (0.42), booleans (true), strings, arrays, null and unrecognized objects ALL fall through to <DebugPane content={JSON.stringify(answer, null, 2)} label={t("ai.debug.raw")} maxH="max-h-40" />. That is why Playground\'s "number"/"boolean" cases visibly show JSON debug panes.',
  "demo.docsC.cpBehAnswerValueProbRow":
    'choice branch: iterates Object.entries(record.probabilities ?? {}) into ProbRow (label + Meter h-1 w-14 max=1 fill bg-accent-strong if highlighted else bg-line + fixed w-9 mono pctOf(pct) — pct text expects 0..1 probabilities); chosen = String(record.choice ?? "") gets Check icon and accent highlight; optionLabel localizes "covered"/"uncovered" else raw option key; optional confidence !== undefined footer line. score branch: header large accent trimScore(score) plus "/ <maxNumericLevel>" when numeric keys exist in probabilities; one ProbRow per key labeled by legend[level] ?? level with highlight when Number(level) === Math.round(score); optional confidence footer. Uses useZjT() internally (no t prop).',
  "demo.docsC.cpBehDirectoryTrailingZero":
    'DirectoryGrid({ entries }: { entries: Array<{ key: string; label: string; title?: string; trailing?: ReactNode }> }) (required mutable Array): grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-1.5 of SURFACE_CELL cells keyed by entry.key with native title={entry.title}, truncated text-xs text-ink-2 label, and trailing inside <Badge className="shrink-0 tabular-nums" mono size="xs" tone="neutral"> — trailing renders whenever NOT undefined, NOT null and NOT "" so numeric 0 DOES render a badge.',
  "demo.docsC.cpBehGateFormDialog":
    'Renders <FormDialog open={open && ask !== null} title={t("ai_clarify_title")} description={ask?.intro || undefined} cancelLabel={t("ai_clarify_skip")} submitLabel={t("ai_clarify_confirm")} onCancel={skip} onSubmit={submit}>. Because FormDialog leaves Modal dismissible=true, Escape and scrim mousedown BOTH trigger skip() -> onSubmit?.(null). Cancel is type="button" so clicking Skip never also fires form submit. On initial mount with open=false or ask=null the dialog DOM is null (after closing from open, Modal keeps an inert fading dialog up to 150ms).',
  "demo.docsC.cpBehNullOnEmptyConfirm":
    'Exact submit logic: builds localized answer lines (ai_clarify_answer_line with selected options joined by t("ai_clarify_options_join") or t("ai_clarify_none") when none, plus ai_clarify_more_line when note.trim() non-empty), then computes hasInput = anyPickedOption || note.trim().length > 0 and calls onSubmit?.(hasInput ? lines.join("\\n") : null). So confirming with ZERO selected options and an empty note emits null (identical to Skip) — hosts cannot distinguish empty confirm from explicit Skip via the argument alone. When submitting via note-only input, questions without picked options show the localized "none" label inside the transcript.',
  "demo.docsC.cpBehResetKey":
    'Re-entry lock submitted.current blocks duplicate submit/skip within one open session. Lock plus picked/note state reset in an effect when open transitions false -> true OR askKey changes, where askKey = intro + each question\'s q and options.join(",") — question.type is NOT part of askKey. Changing only single vs multi type with identical q/options does NOT reset state; include a key or fresh intro if you need reset on type change.',
  "demo.docsC.cpBehSelectionModes":
    'Question group markup: <div role="group" aria-label={question.q}> with option Button variant="bare" chips carrying aria-pressed={on} and CHIP_OUTLINE active/idle fragments. single click on selected option deselects to []; click on another replaces with [option]. multi toggles membership (order of selected array follows click sequence, not options order). Free-text note is SearchBox format="text" variant="field" singleLine with IME-safe onSubmit -> submit() and a div shell (so it never nests a <form> inside FormDialog\'s <form>).',
  "demo.docsC.cpBehSmallParts":
    'BodyRow, CopyValue, DirectoryGrid all live in bodyParts.tsx and export on /ai: BodyRow({ children, className = "" }) -> <div className={cn(SURFACE_CELL, "min-w-0 px-3 py-2.5", className)}>. CopyValue({ value, t }) (BOTH required: value: string, t: AiTranslate host translator) -> SURFACE_CELL flex-wrap box with full-precision value in font-mono text-sm break-all dir="auto" and <CopyButton feedback="toast" label={t("copy")} size="sm" value={value} /> — pass a translator whose "copy" key returns a localized Copy label (hosts use asAiTranslate(useZjT())).',
  "demo.docsC.cpBehSourceFaviconCollision":
    'Name-collision warning: public SourceFavicon exported from @hezhijie0327/zjdesign/ai is defined in src/ai/calls/rowBase.tsx with props { src: string; host: string } — BOTH required strings, no className or size prop. It renders <Favicon address={host} src={src || undefined} className="size-3.5 rounded object-contain" fallbackClassName="size-3.5 text-ink-3" iconSize={14} />, so empty src="" falls back to Favicon\'s host/Tor glyph and broken src degrades through Favicon\'s fallback logic. A DIFFERENT non-exported local function named SourceFavicon({ source }: { source: AiSearchSource }) exists inside AiSearchSources.tsx — never pass source= to the public export.',
  "demo.docsC.cpBehSourcesVsSkeleton":
    'AiSearchSourcesSkeleton() takes zero args and renders aria-busy="true" section with RunHeader skeleton pill, 3 filter skeleton chips and 4 natural-height p-3 DefaultCard-track card ghosts (no min-h floor) (this skeleton\'s canonical token is on ai/clarify-parts). AiSearchSources (canonical token on ai/sources) inline props: { sources: AiSearchSource[]; cited: Set<number>; expanded: boolean; onToggleExpanded: (next: boolean) => void; locateN?: number | null (default null); answers?: ReadonlyMap<number, AnswerSurfaceData>; onFilter?: () => void } — note cited is typed mutable Set<number> (not ReadonlySet<number>) and there is no className prop. sources.length === 0 returns null. Filter chips (cited / crawled / all with counts and aria-pressed) start at "cited" and auto-widen to "all" when cited-filter result is empty OR locateN !== null is hidden by the active filter (never hides an active citation target); chip clicks call onFilter?.() then set filter. List capped via CapList cap={4} controlled by expanded/onToggleExpanded. Cards carry data-ai-cited and data-ai-n={source.n} — package sets data-ai-cited attribute but ships NO CSS rule for it (host CSS hook). Source.kind === "answer" cards render compact DirectAnswerCard.',
  "demo.docsC.cpInherit":
    "ClarifyGateProps exported from /ai has ONLY ask, open, onSubmit — NO className, description override or labels props (title/skip/confirm strings come from package i18n: ai_clarify_title, ai_clarify_skip, ai_clarify_confirm).",
  "demo.docsC.cpMatChip":
    "CHIP_OUTLINE with CHIP_OUTLINE_IDLE / CHIP_OUTLINE_ACTIVE gives rounded pill option buttons with clear selected border/fill states and aria-pressed.",
  "demo.docsC.cpMatFragNote":
    "CHIP_OUTLINE family and SURFACE_CELL are exported from @hezhijie0327/zjdesign/styles and used directly in ClarifyGate.tsx and bodyParts.tsx respectively.",
  "demo.docsC.cpMatModal":
    "ClarifyGate inherits FormDialog -> Modal's bg-paper MODAL_PANEL with paper-optics and INPUT field-optics on its SearchBox note field.",
  "demo.docsC.cpMatSummary":
    "Clarify options and small evidence cells are opaque surface paper cells (SURFACE_CELL) with hairline outlines, while the gate dialog itself sits on FormDialog's opaque cotton MODAL_PANEL — paper/surface for content, never glass on dialog body.",
  "demo.docsC.cpMatSurfaceCell":
    'SURFACE_CELL = "rounded-field border border-line bg-surface" — shared by BodyRow, CopyValue and DirectoryGrid cells for consistent surface-tier grouping.',
  "demo.docsC.cpPropAsk":
    'Clarify payload or null when not waiting. Shape { intro: string; questions: AiAskQuestion[] } where AiAskQuestion is ONE interface { q: string; type: "single" | "multi"; options: string[] } (not a union of two interfaces). Pass null (not just open=false) when clearing a resolved gate.',
  "demo.docsC.cpPropOnSubmit":
    "OPTIONAL callback (onSubmit?: — not required in ClarifyGateProps) receiving string transcript on non-empty confirm or null on Skip / Escape / scrim / empty confirm. Defaults to undefined (component simply closes its internal state via host open).",
  "demo.docsC.cpPropOpen":
    "Required controlled open flag passed to inner FormDialog as open={open && ask !== null}. Rising edge false -> true resets submitted lock, selected options and note text.",
  "demo.docsC.cpVarAnswerValue":
    "Renders noul / choice / score decision objects — other payloads fall back to a raw JSON DebugPane.",
  "demo.docsC.cpVarGate":
    "ClarifyGate asks structured single/multi questions plus a free-text note and returns a transcript string or null.",
  "demo.docsC.cpVarSmall": "BodyRow, CopyValue, DirectoryGrid (bodyParts.tsx) and public SourceFavicon (rowBase.tsx).",
  "demo.docsC.cpVarSources":
    "Skeleton shows 4 ghost cards while loading; AiSearchSources (canonical route ai/sources) renders filtered source cards.",
  "demo.docsC.cpWhen":
    "This rich scene groups AI clarification gates, decision-answer readouts, compact evidence/favicon/cell primitives and source-rail skeleton/settled states. API below documents ClarifyGate (built on FormDialog); Behavior covers the other primitives with their exact exported signatures and barrel sources.",
  "demo.docsC.csBehAboveOutsideForm":
    'above vs header distinction: above renders outside <form> (best for interactive queues/pickers with buttons that should never submit the composer); header renders inside <form> above the editor row (best for removable attachment chips and context pills, keeping buttons type="button").',
  "demo.docsC.csBehBottomRowWrap":
    "Default bottom row container mt-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-2 splits into left toolbar (min-w-0 flex-1 basis-56) and right ms-auto shrink-0 cluster (status then actions) — at narrow widths the right cluster wraps together onto a clean second right-aligned row rather than staircase wrapping individual icons.",
  "demo.docsC.csBehDisabledScope":
    "disabled boundary: shell only blocks its OWN form onSubmit callback and dims opacity. It does not clone children with disabled=true — an enabled <SendButton onSend={...}> placed inside actions would still fire its onSend unless you pass disabled={disabled} to SendButton (or branch inside onSend). Example in Playground passes disabled={true} to the child SendButton alongside ComposerShell disabled.",
  "demo.docsC.csBehFooterOverrideAll":
    'Slot order inside inner form/div: (1) header (if truthy), (2) children editor row, (3) error alert box (if non-nullish), (4) footer override OR default bottom row. Never pass footer when you also want toolbar/actions/status to appear — they are mutually exclusive by design. Error box role="alert" announces validation messages assertively to screen readers when it mounts.',
  "demo.docsC.csBehFormVsDiv":
    'Exact inner wrapper logic: onSubmit prop truthy -> <form className={cn("p-3", disabled && "opacity-60")} onSubmit={e => { e.preventDefault(); if (!disabled) onSubmit(); }}> else same-class <div>. Children inside form use native implicit submit (Enter on single-line input / submit-type button); multiline Textarea by default inserts newline on Enter unless your onKeyDown handler prevents default and calls submit (as our example shows with IME guard).',
  "demo.docsC.csInherit":
    'ComposerShellProps is an exported interface on /chat with those 12 props — no HTMLAttributes spread or ref on the outer card (no id, no aria-label prop). ComposerShell itself is exported from @hezhijie0327/zjdesign/chat only (not main "."), and its static module graph stays markdown/TipTap-free.',
  "demo.docsC.csPropAbove":
    "Docked paper tray content rendered INSIDE outer card top but OUTSIDE inner <form>/<div> in <div className=\"rounded-t-card\">{above}</div> (when above != null). Because it's outside the form, tray buttons never trigger composer form submit and can't create nested forms (good for ChatQueueTray-like trays). Wrapper has no border divider itself.",
  "demo.docsC.csPropActions":
    "Right send/stop slot (typically <SendButton ... />) inside right cluster with gap-1.5 wrapper. Skipped when footer !== undefined.",
  "demo.docsC.csPropChildren":
    'Editor slot rendered in <div className="flex min-w-0 items-end gap-2"> — compose a real field engine such as Textarea (as in our example), SearchBox or a TipTapEditor surface with aria-label. In the default bottom bar below it, ComposerShell arranges two toolbar groups: the left toolbar group (flex-1 basis-56 wrapping row of toolbar controls) and the right cluster grouping status then actions (send/stop stamps); passing footer (!== undefined) replaces that whole toolbar/status/actions row with your custom footer bar.',
  "demo.docsC.csPropClassName":
    "Merged on outer card <div> after rounded-card border bg-surface shadow-card transition-colors dur-base ease-standard focus-within:border-accent-strong/50 focus-within:shadow-pop — note outer overflow is intentionally visible so slash/mention menus aren't clipped.",
  "demo.docsC.csPropDisabled":
    "Default false. Adds opacity-60 on BOTH outer card and inner form/div (visually compounds to a stronger dim) and blocks shell's onSubmit callback, but does NOT disable slotted editor or action buttons' onClick — pass disabled down to Textarea/SendButton yourself as needed.",
  "demo.docsC.csPropError":
    'Rendered below the editor row in a role="alert" text-danger box ONLY when error !== undefined && error !== null (empty string "" still renders the alert box).',
  "demo.docsC.csPropFooter":
    "Full bottom-bar OVERRIDE tested by footer !== undefined — passing null or false ALSO overrides and skips the ENTIRE default bottom row: toolbar, status AND actions are ALL skipped, not just toolbar! Omit footer (leave undefined) to render default bottom row (rendered only if toolbar || actions || status is truthy).",
  "demo.docsC.csPropHeader":
    'Slot above editor row rendered when truthy inside <div className="mb-2 flex min-w-0 flex-col gap-2"> — ideal for ChatAttachments density="composer" strips or context chips.',
  "demo.docsC.csPropInvalid":
    "Default false. Switches outer border classes from border-line to border-danger focus-within:border-danger (focus ring turns red). Purely visual border state — does NOT set aria-invalid on children (wire aria-invalid on your editor yourself).",
  "demo.docsC.csPropOnSubmit":
    "Optional zero-argument callback. When truthy (onSubmit !== undefined? source checks truthiness on prop), shell renders a native <form> with onSubmit handler that calls e.preventDefault() then if (!disabled) onSubmit(). Omit to render a plain <div> — essential when nesting inside an outer <form> to avoid illegal nested forms. Receives no event argument.",
  "demo.docsC.csPropStatus":
    'Compact status/context slot in RIGHT cluster before actions (e.g. ContextMeter or model hint) — inside <div className="ms-auto flex shrink-0 items-center gap-2"> so it sits adjacent to actions rather than interleaving under toolbar. Skipped when footer !== undefined.',
  "demo.docsC.csPropToolbar":
    "Left slot in default bottom row: wrapper has flex min-w-0 flex-1 basis-56 flex-row flex-wrap items-center gap-1.5 (grows, wraps on narrow widths, horizontal compact action buttons). Skipped when footer !== undefined.",
  "demo.docsC.dataBarsExVariantsTitle": "One dataset across line, area and bars",
  "demo.docsC.dataBarsExVariantsWhy":
    "Uses a 0–1 series across all three Sparkline variants so you can compare the shared 0..1 domain of line/area against the stretched 0–1 bars scale.",
  "demo.docsC.deckViewBehCitationsAndPrint":
    'Screen citations on DeckView: click delegation on .deck-canvas intercepts a[href^="#ref-"], parses ^#ref-(\\d+)$ positive integer n, preventDefault() and calls onCite(n) DIRECTLY — it does NOT check meta for phantom numbers (unlike MarkdownAnswer\'s phantom span fallback). Print button is enabled/wired ONLY when settled (onPrint={settled ? onPrint : undefined}): on click it synchronously flushSync-switches mode to "stacked", builds a DOCUMENT-LOCAL citation map via buildCitationMap(texts, knownNs from meta n), clones DOM and renumbers chips to local [1..N] with real local #ref-<local> anchors, and calls printDocument({ title: outline.title, brand, fileTag, wordmark: false, paper: "deck", sources: citedSourceRows, ... }) — so screen keeps global [n] while print PDF/page uses contiguous local numbers and matching source list.',
  "demo.docsC.deckViewBehFallback":
    "If Marp compilation fails (failed state true), DeckView falls back to rendering <MarkdownAnswer galleries={[]} markdown={citeToLinks(gluedSource)} meta={meta} onCite={onCite} settled={settled} /> where gluedSource joins outline.title and non-empty section strings — users still get readable markdown and working global citations instead of a blank deck.",
  "demo.docsC.deckViewBehPropsAndCompile":
    'DeckViewProps (interface on /ai): { outline: { title: string; subtitle?: string; sections: Array<{ id, title, status }> } (outline interface itself non-exported — use DeckViewProps["outline"]); sections: Record<string, string> (REQUIRED Record, unlike DocumentView\'s optional run.sections); meta: AiSourceMeta[]; onCite: (n: number) => void (required); settled: boolean; fileTag?: string (print filename suffix); brand?: string (host brand for print, never hardcoded) }. Pass RAW per-section markdown with [n] — DeckView runs deckCompileSource(source, settled) (open-tail view keeping unclosed code/math/link tails visible) then citeToLinks WITHOUT map. Lazily imports Marp compileDeck({ html: false, math: true, stripPageRule: false }) and KaTeX CSS asynchronously — first paint briefly has no slides until compile resolves. Non-empty sections[section.id] compile in outline order (section.status does NOT skip compilation; pending text compiles too). Cover slide auto-prepended (<!-- _class: lead -->, # title, optional subtitle, UTC date new Date().toISOString().slice(0,10)). Unsettled recompiles debounced via window.setTimeout 350ms (STREAM_RECOMPILE_MS); settled compiles immediately; cache keyed by section key + exact source string; effect cleanup cancels stale runs. Mermaid islands mount into fresh child mountEl roots unmounted with unmountRootAsync. Uses useDeckPlayer + DeckPlayerChrome (mode switch, notes, fullscreen, prev/next, print, t("deck_writing") status chip while !settled).',
  "demo.docsC.docViewBehPropsAndRawMd":
    'DocumentViewProps (interface on /ai): { run: { runNo: number; outline: { title: string; subtitle?: string; sections: Array<{ id: string; title: string; status: "pending" | "writing" | "done" | "failed" }> }; sections?: Record<string, string>; sectionThink?: Record<string, string>; galleries: AiSearchGallery[][] }; meta: AiSourceMeta[]; onCite: (n: number) => void (REQUIRED — unlike optional on MarkdownAnswer); settled: boolean; stamp?: number | null }. run.outline MUST be non-null (full AiSearchRun has optional outline — narrow before passing) and run.galleries is REQUIRED in this type (pass [] when no galleries). Wraps in <ReportPaper settled title subtitle stampDate={stamp}> (stamp number is ms epoch -> local YYYY-MM-DD). Pass RAW [n] markdown in run.sections — DocumentView applies citeToLinks(text) itself.',
  "demo.docsC.docViewBehSectionStates":
    'Per outline section in array order: anchor id is zjs-report-<runNo>-<section.id> with scroll-mt-20 on <section>. Text raw = run.sections?.[id] ?? ""; failed-status placeholder string "*Section generation failed upstream*" (exact match after trim) is treated as empty gap. Skips section entirely (returns null) when status === "pending" && !text. Header shows two-digit mono index (01, 02...) + <h2> title + Spinner while liveWriting (status === "writing" && !settled) or CircleAlert text-danger when status === "failed". Each section\'s <MarkdownAnswer> receives settled={settled || section.status === "done" || section.status === "failed"} — already finished or failed sections render verbatim WITHOUT caret/reveal lag even while the overall document is still unsettled. Body passes galleries={run.galleries} and figureLightbox to MarkdownAnswer. 3-line Skeleton placeholder renders only when liveWriting && !text.trim() && !think.trim().',
  "demo.docsC.docViewBehThinkFold":
    'SectionThink renders when run.sectionThink?.[section.id] has non-whitespace text: fold toggle uses META_TOGGLE with label t("ai_thinking") plus SHIMMER_TEXT shimmer ONLY when active (liveWriting && !text.trim()) and motion allowed; once text exists or settled, label switches to t("chat.thought") even if wire status still says "writing". Fold starts open while active (unless user manually toggled it) and body uses ThinkPane with markdown transformMarkdown={citeToLinks} so thinking citations also become links.',
  "demo.docsC.dockBehAriaSwitch":
    "Exact ARIA ternary in source: aria-expanded={item.expanded} and aria-pressed={item.expanded === undefined ? active : undefined}. Setting expanded={false} still selects disclosure mode (aria-expanded=false, NO aria-pressed) — only omitting expanded yields aria-pressed.",
  "demo.docsC.dockBehGroupNotToolbar":
    'Root is <div role="group" aria-label={label}> — deliberately NOT role="toolbar" or role="tablist": there is no arrow-key roving tabindex, no aria-orientation and no aria-current. Standard Tab moves between item buttons.',
  "demo.docsC.dockBehHostToggle":
    "Because onSelect fires unconditionally with key, toggle-off behavior must be implemented in host onSelect (e.g. setKey(cur => cur === key ? null : key)) — as shown in Playground and the example below.",
  "demo.docsC.dockBehItemChrome":
    'Each item is <Button variant="bare"> with cn(ACTION_DOCK_ITEM, active colors): icon wrapped in <span aria-hidden="true" className="[&>svg]:size-5"> (sizes direct svg children to 20px) and label in <span className="max-w-full truncate"> (13px text-control, truncates).',
  "demo.docsC.dockBehVisualToneSplit":
    "Visual tone is driven solely by active = item.key === activeKey, NOT by item.expanded. A disclosure item with expanded={true} but mismatched activeKey gets aria-expanded=true yet idle text-ink-2 colors — keep activeKey in sync with expanded in host state.",
  "demo.docsC.dockExMixTitle": "Mixed toggle and disclosure items in one dock",
  "demo.docsC.dockExMixWhy":
    "Shows both ARIA contracts side by side and keeps activeKey synced for the disclosure item so its active tone appears when its panel opens.",
  "demo.docsC.dockInherit":
    "ActionDockProps has no HTMLAttributes base and no ref prop — only items, activeKey, onSelect, label and className are accepted. Individual item buttons do not accept per-item onClick or aria-label overrides (accessible name comes from visible label text).",
  "demo.docsC.dockMatFragNote":
    "ACTION_DOCK and ACTION_DOCK_ITEM are exported from @hezhijie0327/zjdesign/styles and imported directly by ActionDock.tsx (ACTION_DOCK_ITEM already includes PRESS).",
  "demo.docsC.dockMatItem":
    'ACTION_DOCK_ITEM = cn("flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-field px-2 text-control font-medium", PRESS) — 48px min height, stacked icon-over-label layout, and press-motion active scale.',
  "demo.docsC.dockMatShell":
    'ACTION_DOCK = "flex items-center gap-1 px-2 py-1.5" — single horizontal row with 4px gaps and small vertical inset; items flex-1 to share available width.',
  "demo.docsC.dockMatSummary":
    "ActionDock is an unpainted layout strip holding tactile press-motion item buttons: no card shell, border or glass of its own, so it sits cleanly inside MonitorFrame status/dock strips, floating pills or toolbars.",
  "demo.docsC.dockMatTone":
    "Active items use bg-accent-soft text-accent hover:text-accent; idle items use text-ink-2 hover:bg-surface-2 hover:text-ink. Pure token pairs with AA-safe contrast in light, dark and black.",
  "demo.docsC.dockPropActiveKey":
    "Controlled active item key; undefined (no default in destructuring) or null means no item is highlighted. Only matches item.key strictly (===).",
  "demo.docsC.dockPropClassName":
    "Merged onto the root div after ACTION_DOCK (flex items-center gap-1 px-2 py-1.5). Equal-width item stretching comes from ACTION_DOCK_ITEM flex-1.",
  "demo.docsC.dockPropItems":
    "Array of ActionDockItem { key: string; label: ReactNode; icon: ReactNode; expanded?: boolean } — note icon, label and key are ALL required on each item. Empty array renders an empty group container.",
  "demo.docsC.dockPropLabel":
    'Required accessible group label set as aria-label on the root role="group" div (e.g. "Canvas tools"). Not rendered visually.',
  "demo.docsC.dockPropOnSelect":
    "Invoked with item.key on every button click. ActionDock never toggles its own activeKey — host decides whether selecting the same key toggles off (null) or keeps it active.",
  "demo.docsC.dockVarActiveKey":
    "Active highlight key. Only item.key === activeKey paints the accent-soft active tone — even for disclosure items. Sync activeKey with the open panel key to keep visual and ARIA state aligned.",
  "demo.docsC.dockVarDisclosure":
    "When item.expanded is boolean (true or false), button gets aria-expanded={item.expanded} and aria-pressed is OMITTED — a panel-disclosure trigger semantic.",
  "demo.docsC.dockVarToggle":
    "When item.expanded is undefined, button gets aria-pressed={item.key === activeKey} — a toggle action semantic. Clicking a selected item can set activeKey back to null if the host chooses.",
  "demo.docsC.dockWhen":
    "Use ActionDock for compact tool strips (viewer tools, editor modes, inspector toggles or compact panel switchers) where each action pairs an icon with a short label. It is a button group, NOT a TabBar/navigation strip: it emits onSelect(key) and leaves selection state to the host.",
  "demo.docsC.drawerBehDualMode":
    "Exact dual contract: presence = useExitPresence(open ?? true); render = open !== undefined ? presence.render : true; isClosing = Boolean(closing) || (open !== undefined && presence.closing). Supplying both open and closing ORs the closing flags together.",
  "demo.docsC.drawerBehFocusLock":
    "useDialogFocus(active) focuses the header X via data-dialog-close on activation, traps Tab while active, and conditionally restores prior focus. useScrollLock(active) releases body scroll during exit.",
  "demo.docsC.drawerBehHeaderX":
    "Escape uses the shared stack with escapeEnabled: true and onEscape only when dismissible (so non-dismissible drawers swallow Escape). Scrim ignores clicks while closing; header X always calls onClose.",
  "demo.docsC.drawerBehInPlace":
    "Drawer does NOT call createPortal — its wrapper renders fixed inset-0 z-60 where the component sits in the React tree. Keep it outside transformed/filtered ancestors (which create fixed-position containing blocks) or mount near root.",
  "demo.docsC.drawerBehNestedModal":
    "The panel wrapper carries data-zjs-overlay-panel and provides OverlayPanelContext: a nested Modal portals into this drawer with MODAL_SCRIM_PANEL (absolute) and centers on the drawer. Popovers inside Drawer without a Modal still portal to body unless given container.",
  "demo.docsC.drawerExDisTitle": "Non-dismissible Escape/scrim, live header X",
  "demo.docsC.drawerExDisWhy":
    "Makes the dismissible caveat visible and interactive: Escape and outside scrim clicks do nothing, whereas the header X and the explicit body button both close cleanly.",
  "demo.docsC.drawerExOpenTitle": "Controlled open with built-in exit",
  "demo.docsC.drawerExOpenWhy":
    "Shows the modern one-state integration: pass open and onClose without a host useExitPresence hook. The drawer plays animate-slide-out-inline itself before leaving the DOM.",
  "demo.docsC.drawerInherit":
    "DrawerProps declares no HTMLAttributes base interface. Only className, label, closeLabel, title and ref (panel div) are accepted; pass ids, data-* and inline styles on a child wrapper inside children.",
  "demo.docsC.drawerPropChildren":
    "Rendered inside the built-in scrollable body (min-h-0 flex-1 overflow-y-auto px-5 pt-4 pb-5) below the fixed header — do not add another full-height scroll container unless intentional.",
  "demo.docsC.drawerPropClassName":
    "Merged onto the inner panel after w-full max-w-3xl flex-col border-s border-line bg-bg shadow-pop. Use it for width overrides (max-w-md); positioning stays inset-y-0 end-0.",
  "demo.docsC.drawerPropCloseLabel":
    'Label for the header X IconButton; falls back to t("misc.close") (Close / 关闭) from the package catalog.',
  "demo.docsC.drawerPropClosing":
    "Legacy host-driven exit flag. Combined with internal presence as isClosing = Boolean(closing) || (open !== undefined && presence.closing), which switches to animate-slide-out-inline and inert.",
  "demo.docsC.drawerPropDismissible":
    "Gates Escape (escapeClose handler) and scrim dismissal. It does NOT hide or disable the header close X — check source behavior before relying on it for mandatory gates.",
  "demo.docsC.drawerPropLabel":
    "aria-label on the inner role=dialog panel; resolves to label ?? title, so passing a concise title can omit label unless a more specific screen-reader name is needed.",
  "demo.docsC.drawerPropOnClose":
    "Invoked by the always-visible header X, by Escape, and by scrim mousedown when dismissible is true. Called regardless of open/closing bookkeeping; the host flips state.",
  "demo.docsC.drawerPropOpen":
    "Switches Drawer into self-managed exit presence when defined: render = useExitPresence(open ?? true).render. Omit (leave undefined) only when the host keeps it mounted and supplies closing itself.",
  "demo.docsC.drawerPropRef":
    "React 19 ref-as-prop attached to the inner role=dialog panel via a callback that also updates Drawer internal focus and overlay-panel state. Accepts function or ref object and cleans up with null.",
  "demo.docsC.drawerPropTitle":
    "Rendered in the header row as an h2 (font-serif text-lg font-semibold tracking-editorial) and used as the default aria-label when label is omitted.",
  "demo.docsC.drawerVarControlled":
    "Pass open (boolean) to let Drawer run useExitPresence(open) internally: host state simply flips open false and Drawer unmounts itself after slide-out. Recommended for new code.",
  "demo.docsC.drawerVarLegacy":
    "Omit open and conditionally render <Drawer closing={closing}> from the host's useExitPresence(open, 260) hook (the mode shown in Playground above). Drawer then assumes it should stay mounted while the host drives closing.",
  "demo.docsC.drawerVarNonDismiss":
    "Only Escape and scrim click are disabled — the header X IconButton is ALWAYS rendered and still calls onClose even when dismissible={false}. Do not use Drawer as an unclosable gate without guarding onClose.",
  "demo.docsC.drawerVarWidth":
    "Default panel width is w-full max-w-3xl (48rem). Override via className (e.g. max-w-md or max-w-xl) — merged after defaults with cn() so Tailwind width caps resolve predictably.",
  "demo.docsC.drawerWhen":
    "Use Drawer for end-docked side panels — filters, inspectors, carts or detail rails — that slide in over the page while keeping main content contextually present. Unlike Modal, Drawer also supports a legacy host-mounted closing-prop mode.",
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
    "FooterProps declares only copyright, children and className — no HTMLAttributes spread, id or ref pass-through.",
  "demo.docsC.footerMatFragNote":
    "MEASURE is exported from @hezhijie0327/zjdesign/styles and imported directly by Footer.tsx.",
  "demo.docsC.footerMatGround":
    "Flat bg-bg keeps footer visually subordinate to cards and paper sheets above; pb-[env(safe-area-inset-bottom)] prevents iOS home-indicator overlap.",
  "demo.docsC.footerMatMeasure":
    'MEASURE = "mx-auto w-full max-w-7xl px-4" (80rem cap, 16px gutters) shared byte-identically with PageFrame and NavBar inner tracks.',
  "demo.docsC.footerMatSummary":
    "Footer belongs to the quiet page ground rather than elevated cards: hairline separation, flat background and MEASURE edge alignment.",
  "demo.docsC.footerPropChildren":
    "Custom footer body replacing the copyright line. Rendered as direct child of the inner MEASURE div (which has text-center text-xs text-ink-3 defaults).",
  "demo.docsC.footerPropClassName":
    "Merged via cn() onto the outer <footer> after border-line/80 border-t bg-bg pb-[env(safe-area-inset-bottom)] — not onto the inner track.",
  "demo.docsC.footerPropCopyright":
    'Holder name inside © {year} {copyright}; default destructured value is "Zhijie Online". null suppresses only the <p> line (unless children overrides anyway).',
  "demo.docsC.footerVarChildren":
    "Pass children to replace the entire copyright <p> with your own footer body (links, locale switcher, badges) — copyright value is ignored when children is non-nullish.",
  "demo.docsC.footerVarDefault":
    'No props: renders <p>© {year} Zhijie Online</p> inside the centered band (copyright defaults to "Zhijie Online").',
  "demo.docsC.footerVarHolder": 'Pass copyright="Acme" to keep the © {year} prefix and replace only the holder name.',
  "demo.docsC.footerVarNull":
    "Pass copyright={null} (with no children) for an empty hairline band — <footer> and inner py-8 wrapper STILL render. To omit the band entirely on AppShell, pass footerCopyright={null} to AppShell instead.",
  "demo.docsC.footerWhen":
    "Use Footer as the standard bottom hairline band of an AppShell or standalone page. It aligns its inner content on the exact same MEASURE track (max-w-7xl px-4) as NavBar and PageFrame.",
  "demo.docsC.formBehCallbackNoEvent":
    "Because onSubmit receives no event, call async submit logic directly from state. Also note native HTML required/pattern constraints on Input only block submission when submitted through native browser validation paths (Submit button or implicit Enter).",
  "demo.docsC.formBehDismissDuringBusy":
    "Important behavior: inner Modal gets dismissible default true and onClose={onCancel} unconditionally. So while busy is true, Escape and scrim mousedown STILL call onCancel and the Cancel button stays enabled. If closing mid-request must be prevented, guard inside your onCancel (e.g. if (busy) return) or own cancellation in the host.",
  "demo.docsC.formBehFieldsEditable":
    'Busy design intentionally keeps fields editable ("the submit locks (fields stay editable)") so users can keep typing while a request is in flight — capture a value snapshot into your pending request before starting async work if later edits must not leak in.',
  "demo.docsC.formBehInitialFocus":
    "Modal mounts with showClose=false so there is no [data-dialog-close]: useDialogFocus focuses the dialog panel itself initially. A child Input with autoFocus will override that because useDialogFocus checks dialog.contains(document.activeElement).",
  "demo.docsC.formBehNativeForm":
    'Submits via a real <form className="p-5" onSubmit={submit}> using browser native implicit submission — no custom Enter keydown listener. Enter inside native Input/Textarea submits according to browser rules, while contenteditable TipTap fields follow their own key handling and do not implicitly submit.',
  "demo.docsC.formExBusyTitle": "Busy submit lock with live Cancel & Escape",
  "demo.docsC.formExBusyWhy":
    "Puts a busy Switch inside the dialog so you can toggle busy while open and observe submit locking while fields and onCancel remain interactive.",
  "demo.docsC.formInherit":
    "FormDialogProps has no HTMLAttributes spread and no ref: onSubmit is a custom () => void prop, not React's form onSubmit handler, and name/method/action cannot be passed (component's form uses onSubmit={submit} with preventDefault).",
  "demo.docsC.formPropBusy":
    "Locks submission only (button disabled + handler guard). Defaults to false. It does NOT disable inputs, Cancel, Escape or scrim.",
  "demo.docsC.formPropCancelLabel":
    'Text inside the leading Cancel <Button variant="ghost"> (Button default type="button", so it never submits).',
  "demo.docsC.formPropChildren":
    "Form fields placed in the mt-4 space-y-3 stack above the mt-5 footer. Use Field for label/hint/error association and Input/Select/Textarea for controls.",
  "demo.docsC.formPropClassName":
    'Passed to Modal via cn("max-w-md", className) — default dialog cap is max-w-md (28rem), overridable with e.g. className="max-w-xl".',
  "demo.docsC.formPropDescription":
    "Optional helper text explaining the form's purpose or constraints above the fields.",
  "demo.docsC.formPropOnCancel":
    "Zero-arg close request callback wired to Cancel button and Modal's onClose (Escape + scrim). Not gated by busy.",
  "demo.docsC.formPropOnSubmit":
    "Zero-arg callback invoked by form onSubmit after event.preventDefault() and !busy guard. It receives NO FormEvent — read values from controlled state (or refs) in your host closure.",
  "demo.docsC.formPropOpen":
    "Controlled visibility passed to inner <Modal open={open}> (Modal handles 150ms paper exit). Host closes by setting open=false after async work settles (or immediately for optimistic saves).",
  "demo.docsC.formPropSubmitLabel":
    'Text inside the trailing <Button variant="primary" type="submit" disabled={busy}> (ink-stamp amber stamp).',
  "demo.docsC.formPropTitle":
    "Rendered as body h3 (text-base font-semibold text-ink) and also passed as Modal's aria-label (label={title}).",
  "demo.docsC.formVarBusy":
    "While busy=true: submit Button gets disabled={busy} and form submit handler returns early if (!busy) — double submits and programmatic requestSubmit() cannot fire onSubmit.",
  "demo.docsC.formVarCallbacks":
    "onSubmit fires from form submission (button click or native implicit Enter); onCancel fires from Cancel button, Escape or scrim mousedown. Both are zero-argument callbacks.",
  "demo.docsC.formVarDescription":
    "Optional plain string rendered as a muted paragraph between title and fields (mt-1.5 text-sm leading-relaxed text-ink-2).",
  "demo.docsC.formVarFields":
    'Children are stacked in <div className="mt-4 space-y-3"> with no <fieldset disabled> wrapper — fields are completely controlled by the caller and stay editable during busy.',
  "demo.docsC.formWhen":
    "Use FormDialog for short modal forms (create/edit metadata, rename, small settings) that need native implicit Enter submission and one submit/cancel footer. It composes Modal + native <form>; compose Field + Input/Select/Textarea in children. For long multi-step workflows, prefer a full page or Drawer.",
  "demo.docsC.frameBehAlignment":
    'Exact align logic: !aside -> (width === "full" ? "" : "mx-auto"); with aside -> asideSide === "end" ? "ml-auto" : "". Base wrapper is flex flex-col gap-10 pb-20 pt-8 lg:flex-row.',
  "demo.docsC.frameBehMeasureNotFrame":
    "PageFrame uses MEASURE = max-w-7xl px-4 (80rem cap), NOT FRAME. FRAME fragment (max-w-[var(--frame-measure)] px-4) is an opt-in wider dashboard/tool frame where --frame-measure is min(240rem, calc(100vw / var(--phi) + 80rem / var(--phi) / var(--phi))) — do not mix MEASURE chrome with FRAME body expecting 0px edge delta.",
  "demo.docsC.frameBehNavBarCenter":
    'PageFrame demos pair with NavBar from ./layout: NavBar inner row uses MEASURE h-14 (56px) and centerClass defaults to "hidden md:block" (center hidden below 768px); note centerClass REPLACES the wrapper class list rather than merging with defaults.',
  "demo.docsC.frameBehNestedRule":
    'NESTED_MEASURE on PageFrame is "[.zj-page-frame-body_>&]:px-0 [.zj-page-frame-body_>&]:pt-4 [.zj-page-frame-body_>&]:pb-8": a PageFrame rendered as a DIRECT DOM child of another PageFrame\'s .zj-page-frame-body drops its own px-4 gutters and gets tighter vertical padding automatically.',
  "demo.docsC.frameBehRailBreakpoints":
    'Rail outer classes: RAIL_ASIDE = "hidden w-72 shrink-0 lg:block" plus "lg:w-60 xl:w-72" — hidden below 1024px, 15rem (240px) at lg–xl, 18rem (288px) at xl+. Sticky top is calc(4.5rem + env(safe-area-inset-top)); inner scroll cap is calc(100dvh - 6rem - env(safe-area-inset-top)).',
  "demo.docsC.frameExCapTitle": "Outer full track with inner reading cap",
  "demo.docsC.frameExCapWhy":
    "Demonstrates mainClassName narrowing the inner text column independently of the outer flex track (and avoids a 240px rail inside a half-width doc card).",
  "demo.docsC.frameInherit":
    "PageFrameProps has no HTMLAttributes spread and no ref prop — only the 7 declared props are accepted.",
  "demo.docsC.frameMatFragNote":
    "MEASURE, RAIL_ASIDE and RAIL_STICKY are exported from @hezhijie0327/zjdesign/styles and imported directly by PageFrame.tsx.",
  "demo.docsC.frameMatFrame":
    "FRAME fragment exists in styles for wide instrument/showcase tracks (--frame-measure), but is intentionally NOT imported by PageFrame. PageFrame's own fragments are MEASURE, RAIL_ASIDE and RAIL_STICKY (shown above).",
  "demo.docsC.frameMatMeasure":
    "MEASURE aligns PageFrame's outer gutters (px-4, max-w-7xl mx-auto) with NavBar and Footer so left/right content edges match within 0px.",
  "demo.docsC.frameMatRail":
    'RAIL_ASIDE = "hidden w-72 shrink-0 lg:block" — phone and tablet portrait readers see main column only (navigation belongs in AppShell\'s mobile sheet).',
  "demo.docsC.frameMatSticky":
    'RAIL_STICKY = "sticky top-[calc(4.5rem+env(safe-area-inset-top))]" — clears the 56px bar plus extra breathing room below it.',
  "demo.docsC.frameMatSummary":
    "PageFrame itself paints no card background — it is pure measure/rail geometry on bg-bg so cards, prose and media inside choose their own material layer.",
  "demo.docsC.framePropAside":
    "Optional rail ReactNode. Falsy omits rail column entirely; truthy renders rail hidden below lg.",
  "demo.docsC.framePropAsideSide":
    'Rail docking side, default "start" (docs navigation rail). Use "end" for TableOfContents / metadata rails.',
  "demo.docsC.framePropChildren":
    'Main column content inside <div className="min-w-0 flex-1"><div className="zj-page-frame-body ...">. For long-form reading, prose children or Reader patterns compose here.',
  "demo.docsC.framePropClassName":
    "Merged onto OUTER MEASURE flex wrapper after base classes (and NESTED_MEASURE rule) — use for py-* / gap-* spacing overrides (gap-10 default).",
  "demo.docsC.framePropMainClassName":
    "Merged onto .zj-page-frame-body w-full min-w-0 via cn() after width cap and alignment class. Ideal for max-w-[72ch] reading rhythm or px overrides.",
  "demo.docsC.framePropSticky":
    "Default true: outer rail gets RAIL_STICKY and inner track gets max-h + overflow-y-auto overscroll-contain pb-4 — so rail children do NOT need their own sticky class.",
  "demo.docsC.framePropWidth":
    'Union "reading" | "wide" | "full", default "reading". Controls WIDTHS class on .zj-page-frame-body only (outer MEASURE cap is always max-w-7xl).',
  "demo.docsC.frameVarAsideSide":
    '"start" puts rail before main in DOM and left-aligns bounded body; "end" puts main before rail in DOM and adds ml-auto so a bounded body sits adjacent to the end rail.',
  "demo.docsC.frameVarMainClass":
    'Extra classes on inner .zj-page-frame-body AFTER width cap — e.g. mainClassName="max-w-[72ch]" narrows text measure while the outer flex track still fills to the rail.',
  "demo.docsC.frameVarSticky":
    "sticky=true (default) pins the rail below the bar and gives its inner track one bounded vertical scroll; set sticky={false} for a plain static rail.",
  "demo.docsC.frameVarWidth":
    "Main body cap: reading -> max-w-3xl (48rem = 768px), wide -> max-w-6xl (64rem = 1024px), full -> no max-width class (fills flex-1 track).",
  "demo.docsC.frameWhen":
    "Use PageFrame to place a bounded reading/wide body beside an optional start or end rail on the shared family MEASURE track. NavBar and Footer share MEASURE's outer edges so the whole page aligns to one vertical grid.",
  "demo.docsC.galleryBehBuiltInViewer":
    'Built-in lightbox: AnswerGallery manages its own preview state and renders mount-driven <LightboxViewer initialIndex={preview.index} items={allGalleryItemsMappedToImg} onClose={() => setPreview(null)} /> INLINE inside the component (native <dialog> top-layer, no portal needed, never touches #image-viewer hash). Lightbox items array includes ALL gallery entries mapped to { kind: "img", src: item.url, alt: item.title } and opens at the CLICKED TILE\'S ARRAY INDEX (not item.n!). Image click opens viewer ONLY when a live <img> exists inside the tile (event.currentTarget.querySelector("img")) — failed image placeholder tiles do not open an empty viewer.',
  "demo.docsC.galleryBehItemAndCallback":
    'AnswerGallery inline props (NO exported AnswerGalleryProps interface): { gallery: AiSearchGallery[]; onCite?: (index: number) => void } where AiSearchGallery (type exported from /ai) is { url: string; n: number; title: string } (all 3 required). Returns null when gallery.length === 0. CRITICAL callback parameter truth: onCite receives item.n (the global source citation number), NOT the array index, despite the parameter name "index" in the inline type! Rendered tiles: flex flex-wrap gap-2 with h-24 w-40 (96×160px) rounded-lg border bg-surface-2 overflow-hidden tiles, each a Button variant="bare" cursor-zoom-in wrapping Image (alt = item.title, referrerPolicy="no-referrer") and corner <Citation n={item.n} className="absolute bottom-1.5 end-1.5" onClick={onCite ? () => onCite(item.n) : undefined} />. Without onCite, that Citation has no href/preview so it renders a passive non-button chip.',
  "demo.docsC.gaugeExUnitTitle": "Custom unit captions and tick counts",
  "demo.docsC.gaugeExUnitWhy":
    "Adds unit context to the caption and varies ticks (8 -> 9 marks, 5 -> 6 marks) beyond the Playground's default 10 ticks.",
  "demo.docsC.imgGridBehCaptions":
    "Title caption overlay sits on a bottom scrim gradient over the image (over-media text-white) — revealed on fine-pointer hover and focus-within, and ALWAYS visible on coarse/touch pointers via [@media(pointer:coarse)]:opacity-100 so touch users are never left guessing what an image is. Uses 2-line line-clamp on title_text.",
  "demo.docsC.imgGridBehContainerGrid":
    'Outer wrapper div className is literally layout === "strip" ? STRIP_SCROLLER : "@container" — in grid mode the outer div has the exact single class "@container" (no cn() merge and no className prop on ImageResultsGridProps), and @container sits on this outer wrapper rather than the grid itself. Inner grid classes: grid grid-cols-2 gap-2 with @[27rem]:grid-cols-3, @[40rem]:grid-cols-4, @[48rem]:grid-cols-5 and @5xl:grid-cols-6. Tiles are borderless Button variant="bare" aspect-[7/5] rounded-xl bg-surface-2 w-full; first 4 images get loading="eager" fetchPriority="high", the rest loading="lazy"; broken images fall back to ImageOff icon.',
  "demo.docsC.imgGridBehFailedCount":
    'Aggregates unique failed tile keys via reportFailed: once failedCount reaches >= 3, a single muted line t("images_thumbs_failed", { n: failedCount }) renders above the grid so a broken host/source is surfaced once instead of N broken-image boxes with no explanation.',
  "demo.docsC.imgGridBehFilterFirst":
    'Filtering before indices: results prop is filtered to entries where result.template === "images" || result.thumbnail_src || result.img_src. Tile click sets openIndex to position in that FILTERED array, and ImageLightbox receives that same filtered list as results — indices never drift even if some results lacked images. Thumbnail src = result.thumbnail_src || result.img_src || ""; each tile button has data-ai-url={result.url}.',
  "demo.docsC.imgGridBehInternalDesk":
    'Clicking a tile calls setOpenIndex(index); useExitPresence(openIndex !== null) tracks lastIndex during the 150ms fade-out so the closing dialog never blanks to a missing image mid-fade. Renders <ImageLightbox> into document.body via createPortal with { results: filteredResults, index: viewIndex, closing: viewerClosing, onClose: () => setOpenIndex(null), onNavigate: setOpenIndex }. ImageLightbox itself (ImageLightboxProps interface exported separately from /results) takes results, index, onClose, onNavigate, closing? (default false) — NO open or labels props — and uses useHashDismiss("image-viewer", onClose, !closing) which writes #image-viewer into location.hash / history and closes on hash unwind (in a hash-routed SPA, note the hash interaction described on media/lightbox-direct). Lightbox links respect resultsOnNewTab from optional ResultsSettingsProvider (context default false, provider not required).',
  "demo.docsC.imgGridBehStrip":
    "Strip layout uses STRIP_SCROLLER (overflow-x-auto pb-2 plus SCROLLBAR_NONE) around STRIP_TRACK (flex w-max max-w-none flex-nowrap items-stretch gap-3 overflow-visible pb-1), with each tile wrapped in w-44 shrink-0 (176px fixed width, same 7/5 tile aspect). Horizontal scrolling is contained inside the strip so page scrollWidth is unaffected.",
  "demo.docsC.imgGridExStripTitle": 'layout="strip" horizontal rail',
  "demo.docsC.imgGridExStripWhy":
    "Demonstrates the strip layout mode (Playground shows grid) with inline minimal image ResultItems. Tiles stay closed on render so #image-viewer hash is untouched; clicking one in a browser opens the built-in desk viewer.",
  "demo.docsC.imgGridInherit":
    "Exported ImageResultsGridProps has ONLY results and layout — NO className, onOpen, onClose or labels props. Internal lightbox labels come from package useZjT() and link target setting from optional ResultsSettingsProvider context.",
  "demo.docsC.imgGridMatFragNote":
    "SCROLLBAR_NONE is exported from @hezhijie0327/zjdesign/styles and composed into stripLayout's scroller string used by ImageResultsGrid.",
  "demo.docsC.imgGridMatScrim":
    "Caption gradient uses dark over-media scrim with text-white text (sanctioned over-media exemption — stays legible on bright photos in light theme too).",
  "demo.docsC.imgGridMatStrip":
    "SCROLLBAR_NONE hides strip horizontal scrollbar appearance while keeping native touch/trackpad scrolling active.",
  "demo.docsC.imgGridMatSummary":
    "Tiles sit on bg-surface-2 wells with rounded-xl bounded radii and over-media scrim captions; desktop lightbox itself follows theme paper tokens (bg-bg desk, bg-surface bars) rather than forced black chrome.",
  "demo.docsC.imgGridMatTile":
    "Tiles use borderless bg-surface-2 rounded-xl aspect-[7/5] with object-cover thumbnails and ImageOff error placeholder.",
  "demo.docsC.imgGridPropLayout":
    'Optional "grid" | "strip", default "grid". Layout switching is static per prop (no internal layout toggle UI — host provides switch if desired).',
  "demo.docsC.imgGridPropResults":
    "Array of image ResultItems — NOTE mutable type ResultItem[] (readonly arrays need spreading first). Items are FILTERED before index assignment (see behavior). Supply local/valid thumbnail_src (or img_src) URLs.",
  "demo.docsC.imgGridVarGrid": "Default responsive grid with @container queries (2 -> 3 -> 4 -> 5 -> 6 columns).",
  "demo.docsC.imgGridVarLightbox":
    "Built-in portal-mounted ImageLightbox desk viewer with #image-viewer hash dismissal.",
  "demo.docsC.imgGridVarStrip": "Horizontal scrolling strip of fixed 176px (w-44) tiles with hidden scrollbars.",
  "demo.docsC.imgGridWhen":
    "Use ImageResultsGrid to lay out image vertical results with a responsive container-query grid or horizontal strip and an integrated results-domain ImageLightbox desk viewer. Self-contained lightbox state — no external open/index props needed.",
  "demo.docsC.infoBehClamp288":
    "Body content (attributes dl, content_html, urls, related_topics) is wrapped in ClampReveal with previewPx = INFOBOX_PREVIEW_PX (288px) using default scrimClassName from-surface and default expand/collapse catalog labels. Note default scrim is from-surface while card background is PAPER_CARD bg-paper — slight token nuance at fade bottom; long content clamps at 288px with expand toggle.",
  "demo.docsC.infoBehFiguresLightbox":
    'Lightbox opens via LightboxViewer on image click (img kind, single item) — neither InfoboxImage nor InfoboxFigure uses #image-viewer hash or LightboxRoot. Attribute figure images use fit="contain" hideOnError: a broken image source disappears cleanly while label and value text stay visible (InfoboxFigure renders optional value too). Header image uses aspect-phi and falls back to an ImageOff icon block on error.',
  "demo.docsC.infoBehLinksAndSearch":
    'urls anchors spread newTabLinkProps(globals.results_on_new_tab) -> results_on_new_tab=true gives { target: "_blank", rel: "noopener noreferrer" }, false gives { rel: "noreferrer" } (same-tab). Trailing ExternalLink icons mark them as external third-party URLs. related_topics render group name + SuggestionChip buttons that call onSearch(suggestion) (no page reload).',
  "demo.docsC.infoBehNoExampleReason":
    "Why no separate Examples cards here: honest TypeScript Infobox usage requires both a full non-optional GlobalData object and InfoboxData, so an inline example would duplicate ~50 fixture lines without demonstrating a prop not already live in Playground (whose onSearch also displays the fired query string). Behavior and API cover every prop, and Playground above is interactive.",
  "demo.docsC.infoBehSelfFramed":
    'Root wrapper is <div className={cn(PAPER_CARD, "border border-line p-3")} data-ai-source={sourceKey}> — already a framed bg-paper paper-optics card. Title renders serif text-xl. Never wrap Infobox in another padded DemoCard/CARD (doubles borders and insets).',
  "demo.docsC.infoBehWireRequired":
    "InfoboxData required strings: title, content_html, img_src. Attribute objects require { label, value, image_src, image_alt } all strings (empty string allowed — falsy image_src takes text-row branch). content_html is injected via dangerouslySetInnerHTML from trusted wire data.",
  "demo.docsC.infoInherit":
    "Infobox inline props ({ infobox, globals, onSearch, sourceKey? }) — no exported InfoboxProps type on /results and no className/ref prop. InfoboxImage and InfoboxFigure helper components exist in physical file only (not exported from /results barrel).",
  "demo.docsC.infoMatFragNote":
    "PAPER_CARD is imported directly from src/styles/fragments.ts by Infobox.tsx and re-exported via @hezhijie0327/zjdesign/styles.",
  "demo.docsC.infoMatPaper":
    'PAPER_CARD = "rounded-card bg-paper paper-optics shadow-card" from styles; Infobox adds border border-line p-3 on top for hairline definition.',
  "demo.docsC.infoMatPhi":
    "Header image frame uses aspect-phi so thumbnails keep the family golden ratio without crop stretch, with ImageOff fallback on load failure.",
  "demo.docsC.infoMatSummary":
    "Infobox is a knowledge content card, so it rides matte cotton PAPER_CARD with paper-optics diffuse light — not glass — and uses aspect-phi imagery inside.",
  "demo.docsC.infoPropGlobals":
    "Full GlobalData object required by TS. Infobox runtime reads globals.results_on_new_tab for URL link target behavior.",
  "demo.docsC.infoPropInfobox":
    'InfoboxData object — required fields are title: string, content_html: string, img_src: string (img_src must be present even when ""). Optional attributes items require ALL four string fields { label, value, image_src, image_alt }; urls items { title, url }; related_topics items { name, suggestions: string[] }.',
  "demo.docsC.infoPropOnSearch":
    "Required callback invoked when a related-topic SuggestionChip button is clicked, receiving the suggestion query string. Wire it to host search submit — Infobox does not navigate by itself.",
  "demo.docsC.infoPropSourceKey":
    "Optional string written to data-ai-source attribute on root wrapper for AI citation/source locate highlighting.",
  "demo.docsC.infoVarAttrImages":
    "Attribute rows with attribute.image_src render figure thumbnails (hideOnError); plain attributes render label/value rows.",
  "demo.docsC.infoVarImage":
    "When infobox.img_src is non-empty, renders aspect-phi header image with ImageOff fallback; click opens single-item LightboxViewer.",
  "demo.docsC.infoVarLinksPills":
    "urls list uses ExternalLink icons and newTabLinkProps; related_topics groups render SuggestionChip buttons calling onSearch.",
  "demo.docsC.infoVarSourceKey":
    "Optional data-ai-source={sourceKey} marker on root for AI citation locate jumps (Sidebar passes infobox:<index>).",
  "demo.docsC.infoWhen":
    "Use Infobox for entity knowledge panels (person, place, topic) in a search sidebar or knowledge rail. It is already self-framed in paper-optics paper with a built-in 288px ClampReveal and lightbox-enabled images.",
  "demo.docsC.lbDirectBehDeskContextAndLinks":
    'ImageLightbox props are { results, index, onClose, onNavigate, closing = false } — NO open and NO labels prop (mount/unmount and labels via useZjT belong to host/ImageResultsGrid; labels are read from package i18n). It returns null if results[index] is missing, navigates via onNavigate((index ± 1) % length) without storing index itself, resets zoom on every index change, supports >48px horizontal touch swipe, and closes on Escape or browser Back. "Open in new tab" behavior comes from useResultsSettings() context: wrap in <ResultsSettingsProvider settings={{ resultsOnNewTab }}> (context default is false, NOT true); download link deliberately stays same-tab with download + rel="noreferrer".',
  "demo.docsC.lbDirectBehDeskHash":
    'Results ImageLightbox calls useHashDismiss("image-viewer", onClose, !closing): on mount it assigns window.location.hash = "#image-viewer" if not already there (pushing history + hashchange), closes on hashchange away, and on dismiss calls history.back() when hash matches. Inside a hash router (#/results/image-grid), assigning hash directly would navigate away — pre-push with history.pushState(null, "", "#image-viewer") first (no hashchange event) exactly as openResultsViewer in Playground does. Backdrop policy is "none" (clicking desk backdrop never closes; use Escape, close button or swipe/back).',
  "demo.docsC.lbDirectMatFragNote":
    "GLASS_ICON_BTN is exported from @hezhijie0327/zjdesign/styles. MONITOR_WELL and TILE_BADGE belong to media housings and result tile badges — they are NOT LightboxViewer stage materials.",
  "demo.docsC.lbDirectMatGlassDisc":
    'Floating prev/next stage buttons use IconButton variant="glass", which composes GLASS_ICON_BTN (glass-optics, bg-glass-strong, shadow-glass, backdrop blur/saturate, hover accent rim, PRESS) plus glass-disc-sheen — restrained glass only on floating controls over imagery, never behind reading text.',
  "demo.docsC.lbDirectMatPaper":
    "LightboxViewer frame = bg-surface border-line rounded-card shadow-pop (opaque theme-following paper); stage mat = rounded-field border border-line/80 bg-bg p-2 sm:p-3 (warm paper mat, not MONITOR_WELL). Result desk variant uses full-screen bg-bg desk with bg-surface bars.",
  "demo.docsC.lbDirectMatScrim":
    "Dialog backdrop uses physical --scrim (rgb(0 0 0 / 0.6) in every light/dark/black tier) via backdrop:bg-scrim and .lightbox::backdrop, distinct from modal/drawer --scrim-modal warm translucent veil (SCRIM fragment).",
  "demo.docsC.lbDirectMatSummary":
    "Lightbox chrome follows the live theme on opaque paper surfaces — never glass on the dialog frame and never a forced black shell (black is reserved for picture letterbox grounds like MonitorFrame's MONITOR_WELL, not LightboxViewer's stage).",
  "demo.docsC.lbDirectVarDesk":
    "Results-domain full-screen search desk (bg-bg ground, bg-surface top/bottom bars, ProgressiveImage thumbnail-to-full, touch swipe, #image-viewer hash dismiss). Controlled index/onNavigate and context settings — not LightboxProps.",
  "demo.docsC.lbDirectVarKinds":
    'LightboxItem is a 3-kind union: img (src), svg (trusted inline html), model (glTF/GLB/STL/OBJ src). There is NO kind: "video" — render custom <video> or VideoPlayer inside Lightbox children instead.',
  "demo.docsC.lbDirectVarShell":
    "Controlled open + caller-supplied children + label required. Transparent native <dialog> stage with --scrim backdrop, one fullscreen glass button, and NO built-in close X or image toolbar — caller renders panel and close UI.",
  "demo.docsC.lbDirectVarViewer":
    "Gallery dialog with built-in counter, zoom controls, download (img/svg), drag-to-pan when zoomed, fullscreen, prev/next and close. Omit open for mount-driven close-after-fade, or pass open for controlled dismissal.",
  "demo.docsC.lbDirectWhen":
    "This route compares three distinct lightbox surfaces that must not be confused. API below documents LightboxViewer; Behavior documents Lightbox (controlled shell) and Results ImageLightbox (search desk).",
  "demo.docsC.lbRootBehExclusions":
    "Both click targets and gallery-collection nodes inside button or [data-model-viewer] are skipped via node.closest(...). Wrapping thumbnails in a <button> EXCLUDES them from the gallery — keep them as direct figure/img children if relying on LightboxRoot. Clicking a hit calls event.preventDefault() so images wrapped in links open the viewer instead of navigating.",
  "demo.docsC.lbRootBehKeyboard":
    "Delegation listens for click only and does not add keyboard handlers or tabIndex to images/figures upfront. Plain <img> thumbnails opened by click are not natively keyboard-focusable until close sets tabIndex=-1 for focus restoration. For keyboard-accessible galleries, render thumbnail tiles as real <Button> triggers controlling <LightboxViewer initialIndex={i}> (pattern on media/lightbox-direct).",
  "demo.docsC.lbRootBehNested":
    "Never nest a second LightboxRoot inside another LightboxRoot: the handler calls preventDefault but NOT stopPropagation, so a click bubbles to both roots and opens TWO modal viewers at once, and the outer root's querySelectorAll also collects the inner root's images. Also note the open LightboxViewer renders inline inside the root div (native top-layer keeps it above the page).",
  "demo.docsC.lbRootBehRevealChip":
    'Mounts a dark/black-tier hover reveal chip via mountImageReveal(container, t("lightbox.reveal")) in an effect (cleaned up with unmountRootAsync). The small eye/Maximize2 disc appears on image hover only under <html class="dark"> or "black", hidden inside .deck-embed, [data-model-viewer], button or failed-image markers; clicking it routes through the same gallery delegation to the raw undimmed image.',
  "demo.docsC.lbRootBehSelector":
    'Click resolution checks target.closest("img") FIRST, then (only when not inside an img) target.closest("[data-zjs-figure]"). A plain <figure> tag without data-zjs-figure is NOT matched as a figure — only its inner <img> participates.',
  "demo.docsC.lbRootBehSvgItems":
    'Gallery is built at click time in document order: HTMLImageElement -> { kind: "img", alt: node.alt, src: node.currentSrc || node.src } (prefers loaded responsive candidate). A [data-zjs-figure] non-img node is included only if it contains an <svg> — cloned via stageSvgMarkup at click time (captures current theme colors & foreignObject markup, longest viewBox edge set to 960px, inline width/height/max-width cleared) as { kind: "svg", html, alt: aria-label }. If a figure has no svg it is skipped; clicking such an unmatched node opens nothing (index === -1).',
  "demo.docsC.lbRootBehViewerClose":
    "Mounts LightboxViewer with open prop OMITTED (mount-driven): on user dismissal the viewer plays its exit fade and calls onClose once after unmount. LightboxRoot's closePreview then sets tabIndex = -1 on the original trigger node, calls trigger.focus({ preventScroll: true }), and clears preview state to unmount the viewer. LightboxRoot never touches location.hash.",
  "demo.docsC.lbRootExTwoTitle": "Standalone two-image LightboxRoot gallery",
  "demo.docsC.lbRootExTwoWhy":
    "Keeps its own isolated root with exactly two non-button images so its gallery contains only 1/2 and 2/2 (never mixed with the Playground root's images or with other doc sections).",
  "demo.docsC.lbRootInherit":
    "LightboxRootProps declares only children, labels, figures and className. It does NOT forward a caller ref, id or HTMLAttributes — put attributes on an inner wrapper or on children themselves.",
  "demo.docsC.lbRootPropChildren":
    "Arbitrary subtree whose images/figures become gallery items. The wrapper renders a plain <div ref={ref} className={cn(className)}> — viewer is rendered inline inside that div when open (native <dialog> top-layer handles stacking).",
  "demo.docsC.lbRootPropClassName":
    "Merged onto the wrapper div via cn(className) (nothing else on that div), so layout utilities like grid or flex gap live here.",
  "demo.docsC.lbRootPropFigures":
    "Default true. When true, both img nodes and [data-zjs-figure] nodes are candidates; false listens only for img.",
  "demo.docsC.lbRootPropLabels":
    "Passed directly as LightboxViewer's labels prop (keys: close, zoomIn, zoomOut, prev, next, zoomReset, download, fullscreen, exitFullscreen). LightboxRoot itself has no label prop — gallery item alt text becomes each slide's dialog aria-label.",
  "demo.docsC.lbRootVarFigures":
    'Default selector is "img, [data-zjs-figure]": bitmap images and SVG-bearing figure blocks both join one gallery in DOM order.',
  "demo.docsC.lbRootVarImgsOnly":
    'Restricts selector to "img" — [data-zjs-figure] SVG figure cards are ignored and keep their own click behavior.',
  "demo.docsC.lbRootVarLabels":
    "Optional LightboxLabels object forwarded verbatim to the internal LightboxViewer (all 9 keys optional, falling back to package i18n catalog).",
  "demo.docsC.lbRootWhen":
    "Use LightboxRoot to turn an existing static article, Markdown body or gallery block into a LightboxViewer gallery without wiring per-image buttons or state. It attaches one delegated click listener on a plain wrapper div and opens a mount-driven LightboxViewer from matching images/figures inside it. Prefer explicit LightboxViewer triggers from real buttons (see Related) when keyboard-first gallery tiles are required.",
  "demo.docsC.lbShellBehNoCloseChrome":
    'Lightbox is only a controlled shell: it renders children plus ONE floating fullscreen IconButton variant="glass" at absolute end-2 top-2 z-10 size-8 (Maximize2/Minimize2) and NO close X. Escape or backdrop click calls requestClose -> onClose (deduplicated via refs), and the host MUST set open=false — Lightbox never mutates open itself. Always render your own close Button inside children for pointer discoverability.',
  "demo.docsC.lbShellBehStageVariant":
    'Uses LightboxDialogShell variant="stage": class "lightbox z-100 m-auto max-h-[92dvh] max-w-[92vw] bg-transparent p-0 backdrop:bg-scrim" with backdrop policy "self" (only clicks directly on dialog background close, not inside child panels). Dialog itself is transparent — your child wrapper owns bg-surface/bg-paper, border, radius and shadow (see example). Fullscreen labels default to deck.fullscreen / deck.exitFullscreen.',
  "demo.docsC.lbShellExTitle": "Lightbox shell with caller-owned panel & close",
  "demo.docsC.lbShellExWhy":
    "Demonstrates Lightbox's transparent stage with a bg-surface paper child panel, explicit close button (since shell has no X) and the only two supported labels keys.",
  "demo.docsC.lbViewerBehControlledVsMount":
    "Do not mix patterns: in mount-driven mode call setIndex(null) inside onClose (which arrives after exit), and in controlled open mode set open=false inside onClose (which arrives immediately). Because close is deduplicated per session, Escape + X clicks together never fire onClose twice.",
  "demo.docsC.lbViewerBehModelItem":
    'kind: "model" renders <ModelViewer autoLoad lightbox={false}> inside a bg-surface-2/40 ground and hides zoom and download buttons / ignores zoom keys. ArrowLeft/ArrowRight navigate only when items.length > 1. Optional format ("glb"|"gltf"|"stl"|"obj") is forwarded; optional poster field on LightboxItem is NOT forwarded to ModelViewer in the current implementation.',
  "demo.docsC.lbViewerBehNativeShell":
    'Both share LightboxDialogShell + useNativeDialog: a native <dialog> rendered INLINE (no React portal) opened with showModal() so browser top-layer stacking wins over z-index wars. Includes aria-modal=true, tabIndex=-1, initial focus, focus restore on unmount, reference-counted body scroll lock, native Fullscreen API with pseudo-fullscreen fallback (Escape exits pseudo-fullscreen first), and DUR.fast (150ms) useExitPresence fade skipped under reduced motion. Backdrop click uses "outside-rect" for viewer vs "self" for Lightbox stage.',
  "demo.docsC.lbViewerBehZoomKeys":
    'Non-model keys on dialog: ArrowLeft steps -1 (when items.length > 1, else preventDefault no-op), ArrowRight steps +1 (when items.length > 1 — QUIRK: with 1 item ArrowRight falls through to zoom in!), "+"/"=" zoom in, "-" zoom out, "0" reset zoom; all ignored while closing. Prev/next wrap modulo items.length and reset zoom; edge prev/next discs render only when items.length > 1. Zoom clamp is ZOOM_MIN = 0.5 to ZOOM_MAX = 5, per-step ZOOM_FACTOR = 1.15; toolbar shows {index+1} / {items.length} counter and {pct}% reset button.',
  "demo.docsC.lbViewerBehZoomPanScope":
    "Non-passive wheel on stage zooms by 1.15 per notch with preventDefault, anchored at the cursor (cursorAnchor: true); double-click resets to 1x. While zoomed past 1x (zoom > 1), pointer drag pans both img and svg items 1:1 via useZoomPan({ clamp: true, cursorAnchor: true }) with contentRef attached, including pointer capture, rubber-band overshoot, inertia coast and stage-edge clamping; zooming back to <= 1x, double-click, the 0 key, the percentage reset button or paging items resets offset to 0,0. Motion uses analytical springs (SPRING_PRESETS.settle) on one self-stopping rAF loop animating transform only, snapping instantly when motion disallowed. The toolbar download button (img and svg items only, hidden for model) downloads img URLs with a URL/alt-derived filename, saves decrypted blob:/data: image items (e.g. unlocked sealed-post images) as their plaintext bytes under alt + the blob MIME extension without revoking the page's shared blob URL, and serializes svg item.html (Mermaid diagrams, QR codes, inline figures; adding the SVG xmlns namespace when absent) into an image/svg+xml Blob saved as a .svg file. Its label defaults to catalog key download and overrides via labels.download.",
  "demo.docsC.lbViewerExTitle": "Mount-driven LightboxViewer with img & svg items",
  "demo.docsC.lbViewerExWhy":
    "Opens LightboxViewer at different initialIndex values by mounting on demand and clearing state in onClose after exit; items mix img URLs and inline svg html without any hash mutation.",
  "demo.docsC.lbViewerInherit":
    'Neither LightboxViewer nor Lightbox spreads HTMLAttributes or accepts a ref prop. Lightbox takes { open, onClose, label, children, className?, labels? } where labels is Pick<LightboxLabels, "exitFullscreen" | "fullscreen"> ONLY — passing close/prev/next in Lightbox labels is a type error and has no effect.',
  "demo.docsC.lbViewerPropClassName":
    "Merged on the dialog shell after variant classes. In viewer variant the base frame is fixed inset-0 z-100 m-auto flex h-[min(92dvh,46rem)] w-[min(94vw,60rem)] flex-col overflow-hidden rounded-card border border-line bg-surface p-3 sm:p-4 shadow-pop (fullscreen replaces these with h-dvh w-screen rounded-none border-0).",
  "demo.docsC.lbViewerPropInitialIndex":
    "Consumed ONCE via useState(initialIndex) at mount — changing initialIndex on an already-mounted viewer does NOT navigate to a new slide. Remount with a key or drive controlled host state per mount when opening at a different index.",
  "demo.docsC.lbViewerPropItems":
    "Ordered gallery array of LightboxItem. Required; when empty the viewer's stage has no current item. Keep stable item identities/keys across renders so internal state isn't needlessly reset.",
  "demo.docsC.lbViewerPropLabels":
    'Partial LightboxLabels; every omitted key falls back via useZjT to package catalog strings (lightbox.close, lightbox.zoomIn, lightbox.zoomOut, lightbox.prev, lightbox.next, lightbox.zoomReset, download, deck.fullscreen, deck.exitFullscreen). Dialog aria-label is item.alt || t("image_viewer").',
  "demo.docsC.lbViewerPropOnClose":
    "Called at most once per open session (guarded by a ref reset on reopen), but TIMING depends on open prop: mount-driven mode calls it once after exit fade completes; controlled open mode calls it immediately on dismissal.",
  "demo.docsC.lbViewerPropOpen":
    "Omit for mount-driven behavior: internalOpen starts true, mounting opens the native dialog immediately, and dismissal plays useExitPresence fade before returning null and notifying onClose. Pass open for controlled behavior: dismissal calls onClose immediately and host flips open=false to play the fade before unmounting.",
  "demo.docsC.lineExDomainTitle": "Domain headroom pool & built-in Legend",
  "demo.docsC.lineExDomainWhy":
    "Shows domain={[120]} widening vertical scale above peak latency (leaving visual headroom without drawing a reference line) and relies on LineChart's automatic Legend for 2 series.",
  "demo.docsC.mdAnsBehCiteToLinks":
    "Critical citation rule: MarkdownAnswer does NOT call citeToLinks on its input — raw [1] or [1,2] stays literal text (Markdown's normalize only normalizes emphasis). You MUST pass markdown={citeToLinks(markdown)} (or pre-linked [1](#ref-1)). citeToLinks(text) without map rewrites [n] / [n,m] (and fullwidth comma) into adjacent links to #ref-n outside code fences, inline code, escapes and existing links/images; [*] stays literal and rule IDs like [META-04] become inline code badges. DocumentView and DeckView call citeToLinks internally on their section strings — do NOT pre-link strings you pass to DocumentView/DeckView, only to standalone MarkdownAnswer.",
  "demo.docsC.mdAnsBehGalleriesAndLightbox":
    "galleries prop (AiSearchGallery[][] — AiSearchGallery { url, n, title } all required, type exported from /ai) drives {{zjs-gallery:i}} placeholder splitting via splitGallerySegments: each placeholder renders <AnswerGallery gallery={galleries?.[index] ?? []} onCite={stableOnCite} /> between markdown chunks (out-of-range index renders empty -> null). When galleries is undefined or empty, markers remain literal text. figureLightbox (default false) wraps content in <LightboxRoot> so body figures/mermaid figures open in the media gallery viewer. onCite is stored in a ref so inline arrow callbacks from host don't break memo.",
  "demo.docsC.mdAnsBehMetaResolution":
    "Anchor resolution (without map): href matching ^#ref-(\\d+)$ looks up source via sourceByAnchor(meta, anchor) — exact row.n match when meta rows carry integer n (strongly recommended), or legacy positional meta[anchor - 1] ONLY when no row has integer n/local. Found source renders AiCitationMarker hover preview (title/domain/url/favicon) + <Citation n={source.n ?? globalN}>; with onCite, click calls onCite(source.n ?? globalN) and stops propagation; WITHOUT onCite it renders an external link to safe http(s) source.u via preview when available. Missing/phantom citation number renders non-interactive <span className={CITE_CHIP_PHANTOM}>[globalN]</span> and NEVER calls onCite (contrast DeckView which calls onCite for any numeric anchor).",
  "demo.docsC.mdAnsBehNoLocalMap":
    "Do NOT pass citeToLinks(markdown, localCitationMap) to MarkdownAnswer: citeToLinks WITH a map produces #ref-<local slot> anchors meant for local numbering, but MarkdownAnswer's default markdownComponents is invoked WITHOUT a citationMap — so it looks up #ref-1 as global n=1, mismapping local slots. Use citeToLinks(markdown) WITHOUT map (global anchors) for screen rendering of MarkdownAnswer (local renumbering is only for print pipelines like DeckView print which build their own DOM mapping).",
  "demo.docsC.mdAnsBehPropsAndDefaults":
    'MarkdownAnswer (memo) takes MarkdownAnswerProps exported on /ai: { markdown: string (required); meta: AiSourceMeta[] (required); settled: boolean (REQUIRED — no default); onCite?: (index: number) => void; smoothing?: SmoothPreset (default "balanced"); galleries?: AiSearchGallery[][]; figureLightbox?: boolean (default false) }. NO className and NO outer card — wrap in your own bg-surface bordered box (as in our example) or inside ReportPaper. meta items type AiSourceMeta require favicon, domain, t (title), u (url) strings plus optional n (recommended explicit global number), content, kind, slot.',
  "demo.docsC.mdAnsBehSmoothing":
    'Streaming runs INSIDE the component: passes raw markdown to useStreamReveal(markdown, settled, smoothing). smoothing values (type SmoothPreset = "realtime" | "balanced" | "silky" exported from @hezhijie0327/zjdesign/markdown — NOT from /ai): "balanced" default, "silky" adaptive jitter spread (<=120ms hard max lag), "realtime" renders wire chunks directly; settled or reduced-motion output is verbatim. Settled-clean passes normalize to StreamingBlocks with showCaret on last markdown block while !settled. Pass raw wire chunks (do not pre-reveal upstream) and pass settled={true} for finished/static content so rendering is immediate and deterministic.',
  "demo.docsC.mdAnswerExCiteTitle": "Standalone MarkdownAnswer with global citations",
  "demo.docsC.mdAnswerExCiteWhy":
    "Passes citeToLinks(markdown) without map so [1] and [7] resolve via meta row.n to Citation markers (non-contiguous 1 and 7 proving n lookup, not array position), inside a simple surface card since MarkdownAnswer is unframed and set to settled.",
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
    "MobileMenuProps has no HTMLAttributes base and no ref or style prop — only the 8 declared props are accepted. Place data attributes or event handlers on an inner child element.",
  "demo.docsC.mobileMatFragNote":
    "GLASS_STRONG is imported from @hezhijie0327/zjdesign/styles (also the base of MENU and GLASS_SHEEN).",
  "demo.docsC.mobileMatGlass":
    "GLASS_STRONG = glass-optics border border-glass-line bg-glass-strong shadow-glass backdrop-blur-glass backdrop-saturate-125. Static refraction stays on under reduced motion while animate-glass-in/out transition normally.",
  "demo.docsC.mobileMatSummary":
    "MobileMenu is floating navigation chrome above page content, so it uses strong optical glass rather than opaque paper — a deliberate contrast with Drawer and Modal content sheets.",
  "demo.docsC.mobileMatZ":
    "Fixed wrapper owns z-40 and rounded-b-menu bottom corners with border-x-0 border-t-0 so its top edge fuses visually with the bar above.",
  "demo.docsC.mobilePropChildren":
    "Menu items rendered inside a flex flex-col py-1 stack inside an overflow-y-auto p-3 list box. Host supplies its own links/buttons.",
  "demo.docsC.mobilePropClassName":
    "Extra classes merged onto the outer fixed GLASS_STRONG wrapper after topClass (e.g. border or shadow overrides).",
  "demo.docsC.mobilePropId": "Id on the <nav> element (matches trigger aria-controls); wrapper div has no id.",
  "demo.docsC.mobilePropLabel":
    'aria-label on the <nav> element; defaults via useZjT to nav.mobileNav ("Mobile navigation" / "移动端导航") when omitted.',
  "demo.docsC.mobilePropMaxHeightClass":
    'Full Tailwind max-h-* class merged onto the overflow-y-auto overscroll-contain inner list container (default "max-h-[calc(100dvh-3.5rem)]").',
  "demo.docsC.mobilePropOnClose":
    "Called on Escape while open. Also controls whether Escape is registered at all — if omitted, Escape is NOT captured by MobileMenu and can reach overlays underneath.",
  "demo.docsC.mobilePropOpen":
    "Controlled visibility. Triggers internal useExitPresence(open) (150ms) and returns null once render turns false.",
  "demo.docsC.mobilePropTopClass":
    'Full Tailwind top-* class string merged via cn() over the fixed wrapper (default "top-14"). Keep literal class names so consumer Tailwind scans them.',
  "demo.docsC.mobileVarId":
    "Places id on the inner <nav> landmark (not the outer fixed wrapper). Put the same value in your trigger's aria-controls.",
  "demo.docsC.mobileVarMaxHeight":
    "Caps the inner scrollable list height so long link lists scroll internally with overscroll-contain instead of being clipped off the bottom of the screen.",
  "demo.docsC.mobileVarTop":
    "Positions the fixed sheet top edge below the host bar. Default top-14 matches the family 56px (h-14) bar; pass top-20 etc. if your header is taller.",
  "demo.docsC.mobileWhen":
    "Use MobileMenu for a simple fixed glass dropdown navigation sheet hanging below a mobile bar on narrow viewports. It is intentionally lighter than Drawer: no scrim, no body scroll lock, no focus trap and no portal — the host bar and links keep ownership of focus and item clicks.",
  "demo.docsC.modalBehDismissMatrix":
    "Close X visibility is showClose && dismissible && onClose. Scrim close listens on mousedown only when event.target === event.currentTarget, dismissible, onClose and !closing — pressing inside the panel and releasing outside never closes it.",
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
    "Sets dismissible={false} together with showClose to demonstrate that the X is still suppressed: an explicit child Acknowledge button is the deliberate exit path, while Escape is also swallowed from lower overlays.",
  "demo.docsC.modalExCloseTitle": "Close X outside the scrolling body",
  "demo.docsC.modalExCloseWhy":
    'Uses showClose with a custom closeLabel and className="max-w-xl". The close control stays anchored above the inner scroll wrapper and receives initial focus on open.',
  "demo.docsC.modalInherit":
    "ModalProps declares no HTMLAttributes heritage and forwards neither ref nor arbitrary DOM props (no id, style, aria-describedby or onKeyDown pass-through). Attach ids and event handlers on a wrapper element inside children.",
  "demo.docsC.modalMatFragNote":
    "All three are exported from @hezhijie0327/zjdesign/styles (never from the root barrel). Compose custom paper surfaces with MODAL_PANEL only inside dialog layers, not reading cards.",
  "demo.docsC.modalMatPanel":
    "paper-optics relative w-full rounded-card bg-paper text-left text-ink shadow-pop — static diffuse lighting that stays painted even under reduced motion.",
  "demo.docsC.modalMatScrim":
    "Uses SCRIM (bg-scrim-modal backdrop-blur-scrim, --scrim-modal warm veil, not fixed black --scrim): MODAL_SCRIM is fixed inset-0 z-100 for the viewport; MODAL_SCRIM_PANEL is absolute inset-0 when inside a Drawer.",
  "demo.docsC.modalMatScroll":
    "Outer panel keeps overflow-visible and shadow-pop so the close button and shadow never clip; only the inner wrapper scrolls with rounded-[inherit].",
  "demo.docsC.modalMatSummary":
    "Modal is reading content on lifted cotton paper, never translucent glass. Opaque bg-paper plus paper-optics diffuse light layers sit above a warm blurred modal scrim.",
  "demo.docsC.modalPropChildren":
    "Dialog body rendered inside the inner min-h-0 overflow-y-auto rounded-[inherit] scroll container. Add your own padding (e.g. p-6) and reserve end-top space when showClose is true.",
  "demo.docsC.modalPropClassName":
    "Merged via cn() onto the MODAL_PANEL element after its default max-w-lg and max-h-[calc(100dvh-3rem)], so a max-w-* override wins cleanly.",
  "demo.docsC.modalPropCloseLabel":
    "Accessible label for the X IconButton; falls back to the built-in misc.close catalog string (Close / 关闭) via useZjT.",
  "demo.docsC.modalPropDismissible":
    "Master switch for Escape, scrim and X dismissal. Even when false, Modal registers escapeEnabled: true on the overlay stack so Escape is swallowed rather than closing overlays underneath.",
  "demo.docsC.modalPropLabel":
    "Accessible dialog name written to aria-label on the role=dialog panel (which also carries aria-modal=true and tabIndex={-1}).",
  "demo.docsC.modalPropOnClose":
    "Dismissal callback invoked by Escape, scrim mousedown, and the optional X button. Optional in the type, but required for any built-in dismissal path to fire.",
  "demo.docsC.modalPropOpen":
    "Controlled visibility flag. Internal useExitPresence(open) keeps the dialog mounted through a 150ms (DUR.fast) fade-out before unmounting; motion-off removes immediately.",
  "demo.docsC.modalPropShowClose":
    "Opt-in X affordance (default false, unlike Drawer). Rendered only when showClose && dismissible && onClose, positioned outside the scrolling content wrapper.",
  "demo.docsC.modalVarBlock":
    "Blocks Escape, scrim click and the X button. Always render an explicit action inside children (Cancel/Acknowledge) that calls onClose so users are never trapped.",
  "demo.docsC.modalVarClose":
    "Mounts an X IconButton at the top-end corner only when dismissible and onClose are also present; receives initial focus via data-dialog-close.",
  "demo.docsC.modalVarDismiss":
    "Escape and scrim mousedown both request close through onClose. Requires onClose to be provided; omitting onClose leaves dismissal inert even with dismissible=true.",
  "demo.docsC.modalVarNested":
    "Inside a Drawer, Modal reads useOverlayPanel() and portals into the drawer panel using an absolute scrim so the dialog centers on the drawer rather than the viewport.",
  "demo.docsC.modalWhen":
    "Use Modal for a centered decision, short form or focused reading task that must sit above the page on an opaque cotton-paper sheet. It is a controlled open dialog built on a role=dialog div, not a native <dialog>, and expects the host to flip open to false in response to dismissal.",
  "demo.docsC.noteRowBehArrowGlyph":
    "Trailing icon is always ArrowUpRight (size-4 shrink-0 text-ink-3 group-hover:text-accent) — matching the family icon map where ArrowUpRight = jump to an internal family destination (ExternalLink is reserved for third-party URLs). Row hover uses LIST_ROW's group class.",
  "demo.docsC.noteRowBehDateFormat":
    'formatDateISO formats YYYY-MM-DD... to YYYY/MM/DD by string-splitting "-" (parts.length check, returns raw input otherwise) — pure string slicing, no Date parsing and therefore NO timezone day-shift. <time> text uses META mono classes plus text-xs sm:text-sm.',
  "demo.docsC.noteRowBehLinkProps":
    "LinkComponent receives ONLY { href, className, children } (plus whatever LinkProps type includes — NoteRow passes just those three). If your SPA link needs onClick or aria-current, build a closure or small wrapper component that closes over them rather than expecting NoteRow to pass them.",
  "demo.docsC.noteRowBehSmallScreen":
    "Below sm (640px): category chip and dateEnd are hidden, title drops from sm:text-lg to text-base, date stays visible in text-xs, and LIST_ROW tightens gap/px (gap-4 px-5 -> sm:gap-6 sm:px-6). Lock/deck icons and trailing ArrowUpRight remain visible.",
  "demo.docsC.noteRowBehSrLabels":
    "locked/deck flags announce themselves via parenthesized sr-only spans adjacent to the title (since icons are aria-hidden and no title attribute tooltip is added). Always customize labels when the surrounding UI locale differs from package catalog language.",
  "demo.docsC.noteRowExMetaTitle": "Date range, deck and locked rows inside PaperSheet",
  "demo.docsC.noteRowExMetaWhy":
    "Demonstrates dateEnd and category (both sm-gated) plus deck/locked SR labels on a PaperSheet list composition — the exact 0.12 replacement for the removed NoteSheet.",
  "demo.docsC.noteRowInherit":
    'NoteRow is exported ONLY from @hezhijie0327/zjdesign/paper (not main ".") and accepts no id, style, onClick, target, rel or ref pass-through — even the internal Link receives only href, className and children.',
  "demo.docsC.noteRowMatCompose":
    "Pair with <PaperSheet list ...> so DIVIDE_LIST separates rows; locked/deck accent color is text-accent (amber), keeping semantic color restrained.",
  "demo.docsC.noteRowMatFragNote":
    "LIST_ROW and META are exported from @hezhijie0327/zjdesign/styles. NoteRow.tsx imports both directly.",
  "demo.docsC.noteRowMatListRow":
    'LIST_ROW = "group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-surface-2 sm:gap-6 sm:px-6". Its built-in px-5/sm:px-6 is substantial — avoid heavy extra padding on a PaperSheet wrapper around bare NoteRows (p-2 or p-3 on the face suffices, or none).',
  "demo.docsC.noteRowMatMeta":
    'META = "font-mono text-xs text-ink-3" applied to the <time> element with shrink-0 sm:text-sm so date columns never squeeze or wrap.',
  "demo.docsC.noteRowMatSummary":
    "NoteRow is a text-first paper row on the hairline-divided list rhythm: LIST_ROW provides hover wash and group hover color, META anchors dates in mono numerals.",
  "demo.docsC.noteRowPropCategory":
    'Category string rendered inside a Tag size="xs" with className "hidden shrink-0 sm:inline-flex" (hidden below 640px).',
  "demo.docsC.noteRowPropClassName":
    "Merged via cn(LIST_ROW, className) onto the anchor element (or custom Link root that forwards className).",
  "demo.docsC.noteRowPropDate":
    'ISO date string (e.g. "2026-11-02"); sets <time dateTime={date}> attribute verbatim and displays formatDateISO(date). Always visible on all screen sizes.',
  "demo.docsC.noteRowPropDateEnd":
    'Optional range end rendered inside the {date && ...} block after formatDateISO(date) with " – ". Omitted when date is missing; inner span has hidden sm:inline.',
  "demo.docsC.noteRowPropDeck":
    "Falsy by default; when truthy renders sr-only deck label + lucide Presentation icon (size-3.5 shrink-0 text-accent, aria-hidden).",
  "demo.docsC.noteRowPropHref":
    "Destination passed to <Link href={href}>. Use a real route hash (#/...) or URL so middle-click and open-in-new-tab work with BareLink.",
  "demo.docsC.noteRowPropLabels":
    'Screen-reader labels for locked/deck flags: labels?.locked ?? t("post.locked") ("Locked" / "加密文章") and labels?.deck ?? t("post.deck") ("Slides" / "幻灯片").',
  "demo.docsC.noteRowPropLinkComponent":
    "Component type: LinkComponent = (props: LinkProps) => ReactNode (from BareLink module). Falls back via linkComponent ?? BareLink to BareLink.",
  "demo.docsC.noteRowPropLocked":
    'Falsy by default; when truthy renders <span className="sr-only">({lockedLabel})</span> plus Lock icon (size-3.5 shrink-0 text-accent, aria-hidden). Not a tooltip.',
  "demo.docsC.noteRowPropTitle":
    'Primary title in <span className="min-w-0 flex-1 truncate font-serif text-base font-medium text-ink ... sm:text-lg"> — truncates with ellipsis rather than wrapping to multiple lines.',
  "demo.docsC.noteRowVarCategory":
    'Optional Tag size="xs" chip placed before the trailing icon; carries hidden sm:inline-flex so it disappears on narrow phones.',
  "demo.docsC.noteRowVarDate":
    "date renders a <time> always visible; dateEnd appends an en-dash range only when date is also present and is hidden below sm.",
  "demo.docsC.noteRowVarFlags":
    "locked shows amber Lock icon, deck shows amber Presentation icon — each paired with parenthesized screen-reader-only label text.",
  "demo.docsC.noteRowVarLink":
    "linkComponent swaps the default BareLink for a host SPA link component conforming to LinkComponent (receives href, className, children).",
  "demo.docsC.noteRowWhen":
    "Use NoteRow for journal/archive index rows on paper sheets. The legacy NoteSheet component wrapper was removed in 0.12 and is a hard-deleted name — compose PaperSheet list + NoteRow children from @hezhijie0327/zjdesign/paper instead (this route's canonical component token is NoteRow).",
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
    "PanelHeaderProps accepts only its 8 declared props (no HTMLAttributes spread, no ref, no id or role pass-through). Its title h2 is a heading landmark — avoid putting another h1/h2 heading hierarchy conflict around multiple PanelHeaders on one page without checking heading order.",
  "demo.docsC.panelMatFragNote":
    "All three are exported from @hezhijie0327/zjdesign/styles and imported directly by PanelHeader.tsx.",
  "demo.docsC.panelMatOpaque":
    'No optical paint on PANEL_HEADER itself; trailing close button is IconButton default variant="ghost" (ICON_BTN + PRESS, 36px round circle, no glass).',
  "demo.docsC.panelMatShell":
    'PANEL_HEADER = "flex shrink-0 items-center justify-between gap-3 border-b border-line bg-surface px-4 py-2.5" — 16px horizontal padding, 10px vertical padding, hairline bottom rule, opaque bg-surface.',
  "demo.docsC.panelMatSummary":
    "PanelHeader composes flat typographic hierarchy on a solid surface bar — contrast and alignment come from spacing and tokens rather than material effects.",
  "demo.docsC.panelMatType":
    "Title uses CARD_TITLE_SM (font-serif text-base font-semibold tracking-editorial text-ink text-pretty); eyebrow uses EYEBROW (font-mono text-xs uppercase tracking-[0.2em] text-ink-3).",
  "demo.docsC.panelPropActions":
    'Trailing slot placed BEFORE the close button inside <div className="flex shrink-0 items-center gap-1"> (e.g. Badge or pin IconButton).',
  "demo.docsC.panelPropClassName":
    'Merged via cn(PANEL_HEADER, className) on the root div — use for sticky top-0 z-10, className="border-b-0" to drop the bottom rule, or background tweaks.',
  "demo.docsC.panelPropCloseLabel":
    'Accessible label on close IconButton -> sets both aria-label and title. Defaults to closeLabel ?? t("misc.close") ("Close" / "关闭") so it follows package locale automatically.',
  "demo.docsC.panelPropEyebrow":
    'Optional mono overline rendered as <p className={cn(EYEBROW, "mb-0.5")}> — EYEBROW applies uppercase and 0.2em letter tracking (best for short Latin tags or concise labels).',
  "demo.docsC.panelPropLeading":
    'Optional leading visual (avatar, back chevron IconButton, icon tile) wrapped in <div className="shrink-0"> before the text block.',
  "demo.docsC.panelPropOnClose":
    "Handler for the header close IconButton. Rendered iff onClose is truthy; PanelHeader never calls it automatically (Escape/scrim belong to enclosing Modal/Popover).",
  "demo.docsC.panelPropSubtitle":
    'Optional muted second line rendered as <p className="mt-0.5 truncate text-xs text-ink-3"> — single-line ellipsis truncation, not wrapping.',
  "demo.docsC.panelPropTitle":
    "Required title node rendered inside <h2 className={CARD_TITLE_SM}> (font-serif text-base font-semibold tracking-editorial text-ink). Keep it phrasing content (strings or inline spans).",
  "demo.docsC.panelVarClose":
    'Supplying onClose mounts a ghost IconButton with X and data-dialog-close; closeLabel sets its aria-label and title (default t("misc.close")).',
  "demo.docsC.panelVarSlots":
    "leading sits in a shrink-0 wrapper before the min-w-0 text block; eyebrow renders above title and subtitle below it (subtitle truncates).",
  "demo.docsC.panelVarSticky":
    'PanelHeader is NOT sticky by default — it sets shrink-0 only. Add className="sticky top-0 z-10" (or similar) to pin it inside a scrolling card or popover.',
  "demo.docsC.panelVarTitleOnly":
    "Only title renders in the left cluster and the right cluster is omitted entirely (since both actions and onClose are absent) — no empty trailing spacer.",
  "demo.docsC.panelWhen":
    "Use PanelHeader for the top bar of cards, popovers, sheets and inspector panels that need a serif title plus optional eyebrow, subtitle, leading icon and trailing actions/close. It is a presentational header bar (no focus trap or state of its own).",
  "demo.docsC.paperBehAsymmetricAngles":
    'Three angle formulas: explicit ccw -> "-rotate-[0.35deg]" (-0.35°), explicit cw -> "rotate-[0.35deg]" (+0.35°); auto -> cardTilt(seed) = seedHash(seed) % 2 === 0 ? "-rotate-[0.35deg]" (-0.35°) : "rotate-[0.45deg]" (+0.45°). The +0.45° auto angle is intentionally NOT equal to cw\'s +0.35°.',
  "demo.docsC.paperBehAutoRules":
    'Exact tilt="auto" rule: applies cardTilt(firstTapeSeed ?? "paper") ONLY when items.length === 1 && items[0]?.corner !== "center". Therefore 0 tapes -> straight; 1 tape with corner start/end/omitted -> tilted; 1 tape with corner="center" -> straight; 2+ tapes -> always straight (even if both seeds would agree).',
  "demo.docsC.paperBehNoSheetSeed":
    'PaperSheet has NO seed prop in 0.12 — passing seed to PaperSheet is a TypeScript error. The seed belongs to each tape entry (tape={{ seed, corner }} or tapes=[{ seed }]), and tilt="auto" reads the single tape\'s seed.',
  "demo.docsC.paperBehTapesPrecedence":
    'Precedence uses nullish coalescing, NOT truthiness: tapes={[]} overrides tape and yields zero tapes (also making tilt="auto" straight). Use distinct non-empty seeds so each Tape physics pose is stable and React keys are unique.',
  "demo.docsC.paperBehThreeLayers":
    "Exact DOM stack: (1) outer relative + tiltClass div (unclipped, holds rotation) -> sibling Tape elements (w-28 default width) -> (2) .paper-contour unclipped wrapper whose chained drop-shadow(...) filters (var(--paper-shadow-near), var(--paper-rim), var(--paper-shadow-far)) trace the silhouette below -> (3) inner div.paper-note (+ modifiers + list + className) carrying clip-path: var(--torn-note-clip) and background-image: var(--paper-optical-layers).",
  "demo.docsC.paperExBlankTitle": "ruled + list vs blank suppressing ruled",
  "demo.docsC.paperExBlankWhy":
    "Shows real 28px rules with list dividers on one sheet, and a second sheet passing both ruled and blank where blank wins and base cotton optics remain.",
  "demo.docsC.paperExTorqueTitle": "auto torque: single corner tape vs pair",
  "demo.docsC.paperExTorqueWhy":
    'Contrasts one non-center tape (qualifies for cardTilt seed angle) against two tapes (forced level) under identical tilt="auto", with distinct tape seeds.',
  "demo.docsC.paperInherit":
    "PaperSheetProps has no HTMLAttributes spread and no ref prop — only the 8 declared props are accepted. For data-testid or aria attributes, wrap PaperSheet in your own positioned div (which also gives negative-offset tape its containing block).",
  "demo.docsC.paperMatContour":
    ".paper-contour stays UNCLIPPED between the tape and face so multi-layer drop-shadow filters follow the torn alpha silhouette without cutting off tape corners or spreading rectangular box-shadow edges.",
  "demo.docsC.paperMatFace":
    ".paper-note CSS directly sets background-color: var(--paper), background-image: var(--paper-optical-layers) and clip-path: var(--torn-note-clip). It paints optical layers from the custom property (the same --paper-optical-layers behind @utility paper-optics) — it does not carry the Tailwind paper-optics class name.",
  "demo.docsC.paperMatFragNote":
    "DIVIDE_LIST is the only fragment imported by PaperSheet.tsx (from @hezhijie0327/zjdesign/styles). Tape's TAPE fragment is applied internally by the Tape child components.",
  "demo.docsC.paperMatList":
    'DIVIDE_LIST = "divide-y divide-line/70" adds hairline separators between direct children (adjust for compound React children — Tailwind divide-y targets direct DOM siblings).',
  "demo.docsC.paperMatSummary":
    "PaperSheet is content paper, not a bordered card: cotton paper is opaque and diffuse-lit, with silhouette-following contour shadow and an unclipped tape layer.",
  "demo.docsC.paperPropBlank":
    "Suppresses ruled and selects .paper-note--blank. Verified CSS reality: in current paper.css, --blank redeclares the SAME background-color var(--paper) and background-image var(--paper-optical-layers) as base .paper-note — visually it is flat unruled cotton (no extra wash layer).",
  "demo.docsC.paperPropChildren":
    "Rendered inside the torn-clip .paper-note face. Keep interactive elements above optical layers naturally in flow; PaperSheet adds no text color overrides on children.",
  "demo.docsC.paperPropClassName":
    "Merged onto the INNER .paper-note face (with .paper-note base classes/modifiers), so p-5 or max-w-sm sizes the paper face itself. There is no separate class for the outer tape/tilt wrapper.",
  "demo.docsC.paperPropList":
    'Appends DIVIDE_LIST ("divide-y divide-line/70") onto the .paper-note inner face. It adds row borders only, not row padding — give children their own px/py.',
  "demo.docsC.paperPropRuled":
    "Adds .paper-note--ruled modifier ONLY when ruled && !blank. Rule pitch is repeating-linear-gradient at calc(var(--prose-size) * var(--prose-leading)) — 28px with default 1rem * 1.75 prose tokens.",
  "demo.docsC.paperPropTape":
    'Single tape object { seed: string; corner?: TapeCorner; className?: string }. className is merged after PaperSheet\'s default "w-28 bg-accent-soft/80" via cn().',
  "demo.docsC.paperPropTapes":
    "Multi-tape array rendered with React key={t.seed} — every item MUST have a distinct seed or React logs duplicate-key errors. Compute effective tapes as items = tapes ?? (tape ? [tape] : []).",
  "demo.docsC.paperPropTilt":
    "Rotation preset on the outer wrapper. ccw/cw are symmetric ±0.35°, whereas auto uses asymmetric cardTilt(seed) (-0.35° or +0.45°) and only for a single non-center tape.",
  "demo.docsC.paperVarBlank":
    "Selects .paper-note--blank and suppresses ruled (ruled && !blank). Keeps base cotton paper and optical layers.",
  "demo.docsC.paperVarRuledList":
    "ruled adds 28px prose-pitch horizontal rules; list adds DIVIDE_LIST hairline dividers between direct child rows.",
  "demo.docsC.paperVarTape":
    "Single-tape sugar vs multi-corner array. tapes wins whenever non-nullish — even tapes={[]}, which suppresses tape.",
  "demo.docsC.paperVarTilt":
    "none (0°), ccw (-0.35°), cw (+0.35°), or auto (seed torque only for exactly one non-center tape). Multi-tape and center-taped sheets stay straight under auto.",
  "demo.docsC.paperWhen":
    'Use PaperSheet for torn-edge cotton-paper notes, field memos and index cards that should carry physical diffuse light, contour shadow and optional seeded tape. Content lies straight by default (tilt="none"); PaperSheet composes Tape siblings outside the torn-clip face.',
  "demo.docsC.popBehDismiss":
    "Outside listeners: pointerdown (capture) exempts panel, anchor, and only listboxes linked via aria-controls; wheel exempts ctrlKey pinch-zoom and zero-delta; touchmove and resize also close. Escape closes only the topmost overlay layer; trapFocus is false and there is no body scroll lock.",
  "demo.docsC.popBehFocusRestore":
    "Focus restore runs in an effect when open or render becomes false — i.e. as soon as open flips to false — and returns focus to the element active on first open. Unmounting <Popover> directly from a parent while open is still true bypasses that effect and does not restore focus.",
  "demo.docsC.popBehHost":
    "Portal precedence is container ?? useOverlayMenuHost() ?? document.body. Modal provides OverlayMenuHost so Popovers inside Modal mount in the modal panel, whereas a Popover directly inside Drawer (outside Modal) portals to document.body unless container is passed. Position math uses fixedStyleInContainer for contained hosts.",
  "demo.docsC.popBehScroll":
    "Capture scroll repositions smoothly on outer scroll and closes only when the anchor is disconnected, 0x0, outside the 8px viewport margin, or no longer intersects its overflow-clipping ancestor rect. Sticky scroll cue fade appears when bodyRef has hidden content below.",
  "demo.docsC.popBehSizing":
    "Defaults: w-76 (304px) width, inline maxWidth = vw - 16, inline maxHeight = min(384, max(120, round(room - 8))) and CSS max-h-[min(calc(100dvh-9rem),24rem)]. Anchors inside [data-zj-bar] attach to the bar's bottom/top. Panel starts visibility:hidden until layout-effect placement commits, then repositions on rAF-coalesced scroll frames.",
  "demo.docsC.popExMenuTitle": "Anchored headerless menu with toggle trigger",
  "demo.docsC.popExMenuWhy":
    "Wires ref={anchorRef}, aria-expanded, aria-controls and a toggling onClick together. Clicking the anchor is ignored by outside-pointerdown so the trigger's own state toggle never fights dismissal.",
  "demo.docsC.popExTitleTitle": "Titled paper settings popover with role",
  "demo.docsC.popExTitleWhy":
    'Adds title to switch to opaque paper + PanelHeader close button and passes role="dialog" explicitly since Popover omits ARIA role by default.',
  "demo.docsC.popInherit":
    "PopoverProps has no HTMLAttributes base and no ref prop. It explicitly accepts id, role, style, className, onKeyDown and children only — additional aria-* attributes (such as aria-labelledby) must go on a child element.",
  "demo.docsC.popMatFragNote":
    "Import MENU and GLASS from @hezhijie0327/zjdesign/styles. GLASS_STRONG backs MENU; do not stack another rounded/glass shell inside Popover children.",
  "demo.docsC.popMatGlass":
    "GLASS = glass-optics border border-glass-line bg-glass shadow-glass backdrop blur/saturate. Its bg-glass fill is --glass-bg (70% light / 68% dark / 76% black), NOT 78%; 78% on light/dark belongs to the --glass-line hairline (95% on black). By contrast GLASS_STRONG / MENU fill bg-glass-strong is 92% in every tier. Used here with rounded-menu only (no p-1), so children supply their own inset spacing.",
  "demo.docsC.popMatMenu":
    'MENU = cn(GLASS_STRONG, "rounded-menu p-1"): 92% strong glass, glass-optics static refraction, rounded-menu corners and 4px inner padding for rows.',
  "demo.docsC.popMatSummary":
    "Popover follows the family glass rule for floating chrome menus, switching to opaque paper when it carries a titled form or settings surface. Reading dialogs never use these glass recipes.",
  "demo.docsC.popMatTitled":
    "Titled panels use rounded-menu border border-line bg-surface paper-optics p-0 shadow-pop. Their sticky bottom scroll cue fades from-surface instead of from-glass-strong.",
  "demo.docsC.popPropAlign":
    "Cross-axis alignment relative to the anchor when !matchAnchorWidth and not wide-pinned. Final horizontal left is always clamped into [8, vw - 8 - width].",
  "demo.docsC.popPropAnchorRef":
    "Ref to the trigger element. Outside-pointer dismissal ignores presses inside this anchor (so trigger toggles work), and geometry/scroll tracking measures its bounding rect.",
  "demo.docsC.popPropChildren":
    'Panel body content, wrapped in a min-h-0 flex-1 overflow-y-auto overscroll-contain scroller. Phrasing vs block content is unconstrained by Popover, but role="menu" callers must supply proper menuitem children.',
  "demo.docsC.popPropClassName":
    "Merged on the fixed panel (base classes include flex flex-col overflow-hidden overscroll-contain and w-76 unless matchAnchorWidth or wide-pinned).",
  "demo.docsC.popPropContainer":
    "Portal host override. Defaults to explicit container ?? Modal's overlayMenuHost ?? document.body. Pass a native <dialog> or custom top-layer panel so Popover shares its top-layer/stacking context.",
  "demo.docsC.popPropFocusOnOpen":
    "When true, moves focus into the panel (first focusable child, else panel with tabIndex={-1}) if focus is not already inside on open. Default false leaves focus on the trigger.",
  "demo.docsC.popPropId":
    "Optional id placed on the floating panel div — reference it from the trigger's aria-controls and pair with aria-expanded={open}.",
  "demo.docsC.popPropMatchWidth":
    "Matches panel inline width to anchorRect.width (rounded). Useful for select-like triggers; leaves min/max height and placement logic intact.",
  "demo.docsC.popPropOnClose":
    "Called on top-layer Escape, outside pointerdown/wheel/touchmove, window resize, or when scrolling leaves the anchor outside its visible bounds. Must update the host open state.",
  "demo.docsC.popPropOnKeyDown":
    "React keydown handler attached to the panel div — the intended hook for menu ArrowUp/ArrowDown roving focus drivers, since Popover itself implements no menu key model.",
  "demo.docsC.popPropOpen":
    "Controlled open state. Popover runs useExitPresence(open) (150ms) so open=false starts animate-glass-out and sets inert immediately while keeping the panel mounted until the fade ends.",
  "demo.docsC.popPropRole":
    'Explicit ARIA role on the floating wrapper (for example "dialog" for settings/forms). Omitted by default — even titled Popovers have no role unless you pass one, so pair aria-haspopup/aria-expanded on the trigger.',
  "demo.docsC.popPropSide":
    "Preferred edge: auto places below and flips above when roomBelow < panelHeight + 8 and roomAbove is larger (minimum comfortable-space heuristics apply to wide-pinned panels).",
  "demo.docsC.popPropStyle":
    "Inline style merged AFTER computed fixed position and glass custom properties — caller properties such as maxHeight override Popover's measured default caps.",
  "demo.docsC.popPropTitle":
    "Sticky header content rendered via <PanelHeader title={title} onClose={onClose} /> (closeLabel is not forwarded, so X uses catalog misc.close). Switches material to paper.",
  "demo.docsC.popPropVariant":
    "Headerless glass recipe only. Ignored when title is provided because titled panels always use the opaque paper surface.",
  "demo.docsC.popVarGlass":
    'Headerless lighter glass: cn("rounded-menu", GLASS) using bg-glass (--glass-bg = --surface 70% on light, 68% on dark, --surface-2 76% on black) with glass-optics — no p-1 padding. For stronger 92% bg-glass-strong glass use the default strong/MENU variant.',
  "demo.docsC.popVarMatch":
    "Sets inline width to the anchor's rounded pixel width and skips the default w-76 (304px) width class; align offsets are ignored in this mode.",
  "demo.docsC.popVarStrong":
    "Default headerless surface: MENU fragment (GLASS_STRONG + rounded-menu p-1) on 92% strong optical glass with glass-optics refraction and built-in padding.",
  "demo.docsC.popVarTitled":
    "Switches away from glass to opaque rounded-menu border-line bg-surface paper-optics p-0 shadow-pop and renders a PanelHeader with close X at the top.",
  "demo.docsC.popWhen":
    "Use Popover for anchor-attached menus, filter bars and compact settings that should close on outside interaction without trapping Tab or locking page scroll. For modal decisions use Modal; for navigation lists use Dropdown/Select.",
  "demo.docsC.rCardsBehPaperChips":
    'PaperCard fixed-order footer chips: PDF (CHIP_META_ACCENT, when pdf_url), HTML (CHIP_META_OUTLINE, when html_url), DOI (CHIP_META_OUTLINE + mono, when doi), Altmetric (CHIP_META_OUTLINE to https://www.altmetric.com/details/doi/<doi>), plus Tag size="xs" #tag chips. DOI link base strips trailing slashes from globals.doi_resolver and prepends "https://" unless base already starts with "http" — keep globals.doi_resolver a string ("" is fine when no DOI). All external links use target="_blank" rel="noreferrer" (PaperCard\'s own links do NOT toggle with results_on_new_tab — they hardcode target _blank).',
  "demo.docsC.rCardsBehPaperMeta":
    "PaperCard meta row uses META_ROW_SWIPE (single-line horizontally swipeable strip) showing formatted published_date (formatDate), authors (first 3 from authors array + localized et_al when > 3, else author fallback), venue (journal, vol., no., pages) and comments. Abstract Snippet renders ONLY when result.content_html is non-empty. Thumbnail is h-28 w-28 (112px) via ThumbZoomButton.",
  "demo.docsC.rCardsBehProductMeta":
    "ProductCard extends MetaLine with optional chips: price (font-semibold text-ink + tag icon), shipping (truck icon) and source_country (globe icon). Thumbnail uses h-28 w-28 ThumbZoomButton. Clean anatomy — no shopping-cart or price-history widget built in.",
  "demo.docsC.rCardsBehSnippetFallbacks":
    'Abstract/description fallback differs by card: DefaultCard and VideoCard render Snippet with result.content_html || t("no_description") (so an explicit empty-description line appears), whereas PaperCard renders Snippet ONLY when content_html is non-empty (empty -> no snippet block) and ProductCard also renders Snippet ONLY when content_html is non-empty. Never wrap these cards in another card — TextResultCard already draws RESULT_CARD (CARD_FLAT p-3) at natural content height.',
  "demo.docsC.rCardsBehVideoIframe":
    "Inline playback requires result.iframe_src — setting only url to a video watch page never enables preview. iframe_src mounts MediaEmbed (playground uses /media/embed-demo.html or remote iframe URL). Non-iframe-only videos behave as regular cards with links.",
  "demo.docsC.rCardsBehVideoModes":
    "Two thumbnail modes: without thumbnail -> CHIP_META_OUTLINE Play button with aria-pressed={previewOpen} toggles inline MediaEmbed lazy={false}; with thumbnail -> right slot w-40 with aspect-video thumbnail link (eager honored) and, when iframe_src exists, TILE_ACTION_DARK click-to-play disc overlay. Playing replaces thumbnail with TilePreviewOverlay + MediaEmbed with its own close button hiding preview.",
  "demo.docsC.rCardsInherit":
    'CardProps is an interface declared in src/results/cardParts.tsx (re-exported from /results as a type). The cards are exported from @hezhijie0327/zjdesign/results only (not main "."), and accept no className or ref through CardProps.',
  "demo.docsC.rCardsMatChips":
    "CHIP_META_ACCENT highlights the primary scholarly action (PDF) while secondary links use CHIP_META_OUTLINE — soft meta chips, not heavy stamps.",
  "demo.docsC.rCardsMatFragNote":
    "META_ROW_SWIPE, CHIP_META_ACCENT, CHIP_META_OUTLINE and TILE_ACTION_DARK are all verified in src/styles/fragments.ts. Shared RESULT_CARD derives from CARD_FLAT but is itself local to cardParts.tsx.",
  "demo.docsC.rCardsMatPlayDisc":
    "TILE_ACTION_DARK is a registered over-media dark disc (bg-scrim text-white, hover accent fill) used for the play button over video thumbnails — one of the sanctioned fixed-dark over-media exemptions.",
  "demo.docsC.rCardsMatSummary":
    "Category cards reuse the flat CARD_FLAT result shell (p-3 override, natural content height — no min-h floor) so switching verticals keeps a consistent compact rhythm, while accent/outline meta chips distinguish scholarly actions from media playback discs.",
  "demo.docsC.rCardsMatSwipe":
    "META_ROW_SWIPE enables single-line horizontal touch scrolling of long author/venue lists without wrapping into tall meta blocks.",
  "demo.docsC.rCardsPropAutoOpenMap":
    "Part of shared CardProps for map-template ResultCard; all three of PaperCard, VideoCard and ProductCard ignore it.",
  "demo.docsC.rCardsPropEager":
    "Honored by VideoCard (thumbnail loading) and DefaultCard, but IGNORED by PaperCard and ProductCard in current source (their ThumbZoomButton calls do not receive eager).",
  "demo.docsC.rCardsPropGlobals":
    "GlobalData wire config — used for results_on_new_tab link behavior and doi_resolver for DOI links (PaperCard). TypeScript requires the full GlobalData object even though each card reads only a few fields.",
  "demo.docsC.rCardsPropResult":
    "ResultItem wire payload — PaperCard reads authors/author, journal, volume, number, pages, comments, tags, doi, pdf_url, html_url, content_html; VideoCard reads length_display, author, views, iframe_src, thumbnail, content_html; ProductCard reads price, shipping, source_country, content_html, thumbnail.",
  "demo.docsC.rCardsVarCardProps":
    "CardProps shared verbatim across DefaultCard, PaperCard, VideoCard and ProductCard.",
  "demo.docsC.rCardsVarPaper":
    "PaperCard: authors/venue meta row, optional abstract, PDF/HTML/DOI/Altmetric chips and #tags.",
  "demo.docsC.rCardsVarProduct":
    "ProductCard: price/shipping/country icons in meta line and optional abstract/thumbnail.",
  "demo.docsC.rCardsVarVideo":
    "VideoCard: inline MediaEmbed preview ONLY when result.iframe_src is truthy; thumb + play disc or outline Play button.",
  "demo.docsC.rCardsWhen":
    "Use category cards for typed search verticals: PaperCard for scholarly papers, VideoCard for video results with optional inline playback, and ProductCard for shopping items. All three share the exact same exported CardProps interface and TextResultCard shell — API below documents that shared CardProps interface (verified in cardParts.tsx).",
  "demo.docsC.rFlowBehCardListKeys":
    'CardList inline props: { entries: CardListEntry[]; globals: GlobalData; selected: number; autoOpenMap?: boolean (default false); spaced?: boolean (default true); renderItem?: (result, index) => ReactNode }. selected compares against entry.index (global index), NOT array position. Default ResultCard gets autoOpenMap={result.template === "map" && index === firstMapIndex} (only FIRST map entry auto-opens!) and eager={index < 4}. spaced={false} removes space-y-3 list spacing.',
  "demo.docsC.rFlowBehEntriesOf":
    "entriesOf(results) is a pure helper (not a component) returning results.map((result, index) => ({ result, index })) — type CardListEntry interface is NOT exported from /results (extract via ReturnType<typeof entriesOf> if needed). CardList keys use content identity: url || title_text || String(index) plus a NUL+occurrence suffix for duplicate URLs — never bare array index alone. renderItem receives (result, entry.index) with the page-global entry.index.",
  "demo.docsC.rFlowBehMixedCategories":
    'MixedFlow folds categories in STRIP_CATEGORIES (verified 9 strings: "images", "stock images", "videos", "music", "files", "movies", "packages", "apps", "products") into horizontal strips inserted at the position of each category\'s FIRST result; non-strip results stay in original flow order. Non-strip entries wrap in ResultRow with selected === entry.index and ResultCard eager={entry.index < 4}.',
  "demo.docsC.rFlowBehMixedSwitch":
    'Each category strip is <section aria-label={label}> with translated heading (cat_<category> key fallback to capitalized category), result count and a Button with aria-pressed={expanded} (initial false). Clicking toggles Collection variant between "strip" and "grid" — a LAYOUT-MODE switch (aria-pressed), not disclosure (aria-expanded), and items remain mounted.',
  "demo.docsC.rFlowMatFragNote":
    "OUTLINE_PILL is used directly by InfiniteScrollSentinel.tsx; CHIP_OUTLINE_SM family is used by MixedFlow.tsx. Both are exported from @hezhijie0327/zjdesign/styles.",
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
    "Use MixedFlow to fold grid-shaped vertical result categories (images, videos, products, etc.) into horizontal strips while keeping general results in sequence, CardList for a uniform card list with global indices, and InfiniteScrollSentinel at the list tail for auto/manual pagination.",
  "demo.docsC.rRowBehCardProps":
    "DefaultCard (and PaperCard/VideoCard/ProductCard) accept exported interface CardProps: { result: ResultItem; globals: GlobalData; autoOpenMap?: boolean; eager?: boolean } — autoOpenMap and eager are optional. DefaultCard uses eager for thumbnail eager-loading and ignores autoOpenMap (only ResultCard/CardList consult it for map cards).",
  "demo.docsC.rRowBehInlineProps":
    'Exact wrapper classes: cn("rounded-card", selected && "bg-surface ring-1 ring-accent-strong") (plus caller data attribute data-hotkey-index). It adds NO padding, NO border when unselected, and deliberately no opacity fade-up animation so keyboard selection feels instant.',
  "demo.docsC.rRowBehResultItemWire":
    "ResultItem wire type requires 9 non-optional fields: template, url, title_html, title_text, content_html, content_text, engines (string[]), category, priority (all strings except engines). Cards also read score, pretty_url, favicon, thumbnail, published_date, metadata, doi/pdf_url/html_url etc. when present. title_html and content_html render via dangerouslySetInnerHTML — SearXNG wire HTML is trusted/pre-sanitized upstream, never feed unsanitized user HTML. Link target behavior reads globals.results_on_new_tab.",
  "demo.docsC.rRowBehTextCardShell":
    'DefaultCard renders TextResultCard: <article> on local RESULT_CARD = cn(CARD_FLAT, "group relative scroll-mt-32 p-4 transition-colors dur-base hover:border-ink-3/40") (overridden to p-3) at natural content height (no min-h floor, matching knowledge rows) and bg-surface-2 when result.priority === "low". Inner rows: PrettyUrl (returns null if pretty_url empty), Title (title_html), MetaLine, and 2-line Snippet (default clampLines=2, reserveSpace={false} so the show-more chip renders only on overflow, chipToggle; content_html || t("no_description") fallback). Thumbnail slot h-24 w-28 sm:w-40 when thumbnail present caps text column at max-w-2xl.',
  "demo.docsC.rRowBehThumbAndEmbed":
    'When result.iframe_src or result.audio_src is present, DefaultCard renders a footer toggle chip (CHIP_META_OUTLINE with aria-expanded) that expands an inline EmbedFrame for iframe_src or an AudioPlayer for audio_src; audio error swaps to role="alert" message and collapsing stops playback/embed. Thumbnail uses ThumbZoomButton (opens zoom/lightbox view). No Examples cards are added on this doc because honest DefaultCard specimens require a full 40+ field GlobalData TypeScript object — the Playground above already mounts live selectable rows with complete wire fixtures.',
  "demo.docsC.rRowInherit":
    "ResultRow's props are an INLINE anonymous type ({ index: number; selected: boolean; children: ReactNode }) — there is NO exported ResultRowProps type on /results. ResultRow renders a plain div with no ARIA role, aria-selected or ref forwarding; selection is communicated visually only unless host announces active row separately.",
  "demo.docsC.rRowMatChip":
    "Media expansion chips use CHIP_META_OUTLINE (compact rounded-full outline meta chip at 20px tier) so inline play/embed controls stay subordinate to result titles.",
  "demo.docsC.rRowMatFragNote":
    "CARD_FLAT and CHIP_META_OUTLINE are exported from @hezhijie0327/zjdesign/styles. Do not list RESULT_CARD in styles fragments — although /results re-exports RESULT_CARD as a value, it is a cardParts.tsx constant and not part of fragments.ts.",
  "demo.docsC.rRowMatSelected":
    "Selected state paints ring-1 ring-accent-strong over bg-surface — crisp amber hairline without shifting layout or animating box-shadow.",
  "demo.docsC.rRowMatShell":
    'CARD_FLAT = "rounded-card border border-line bg-surface" from styles — local RESULT_CARD merges padding/hover/scroll-mt on top of it (RESULT_CARD itself lives in cardParts.tsx, NOT fragments.ts).',
  "demo.docsC.rRowMatSummary":
    "Result cards sit on flat ivory surface paper (CARD_FLAT) rather than glass or tinted fills (except low-priority surface-2 and selected ring). Outer selection ring belongs to ResultRow.",
  "demo.docsC.rRowPropChildren":
    "Result card node(s) rendered directly inside the unframed wrapper — conventionally one DefaultCard (or specialized card) with its own frame.",
  "demo.docsC.rRowPropIndex":
    "Hotkey/navigation index written to data-hotkey-index={index} on the wrapper div. When used with CardList, pass the page-global entry.index (not the local map position).",
  "demo.docsC.rRowPropSelected":
    'Required boolean (no default). When true adds "bg-surface ring-1 ring-accent-strong" on the rounded-card wrapper.',
  "demo.docsC.rRowVarCard":
    "Shared CardProps { result, globals, autoOpenMap?, eager? } (DefaultCard ignores autoOpenMap).",
  "demo.docsC.rRowVarEmbed": "Card footer chip toggles inline iframe embed or AudioPlayer with aria-expanded.",
  "demo.docsC.rRowVarSelected": "Applies bg-surface ring-1 ring-accent-strong immediately (no fade-up delay).",
  "demo.docsC.rRowVarWrapper": "Unframed div carrying rounded-card, selection ring and data-hotkey-index.",
  "demo.docsC.rRowWhen":
    "Use ResultRow as the selection/hotkey wrapper around a result card such as DefaultCard. ResultRow itself draws no card chrome; DefaultCard supplies the framed paper card. This route is the canonical home of both DefaultCard and ResultRow.",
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
  "demo.docsC.relToolViews": "ToolCallRow and AI call view adapters (canonical DirectAnswerCard home among 12 tokens).",
  "demo.docsC.relToolViewsDirect":
    "Tool result surfaces page that is the canonical DEMO_COMPONENTS home of DirectAnswerCard.",
  "demo.docsC.relUsageFooter": "Token and run usage summary footer for AI conversation surfaces.",
  "demo.docsC.relViewLayouts": "ResultsView and overall search results page layout switchers.",
  "demo.docsC.reportExStampTitle": "ReportPaper settled filing postmark & prose root",
  "demo.docsC.reportExStampWhy":
    "Uses settled with a YYYY-MM-DD stampDate string (returned verbatim) plus stampLabel, footer action and plain prose children directly on ReportPaper's built-in .zjs-prose root.",
  "demo.docsC.rpBehProseRoot":
    'Exact article classes: cn(PAPER_CARD, "zjs-answer-body zjs-prose p-5 text-ink sm:p-8", className) — PAPER_CARD gives rounded-card bg-paper paper-optics shadow-card (straight 0° cotton, not torn-edge PaperSheet and no tape). Cover <header> always renders unconditionally with bottom rule.',
  "demo.docsC.rpBehStampDateFormats":
    'Exact filingDateOf(stampDate) normalization: (1) undefined, null, or string whose trim() is "" -> null (no stamp); (2) string -> trimmed and returned VERBATIM (expected YYYY-MM-DD; ReportPaper never parses or reformats strings and Postmark renders text verbatim with CSS uppercase mono); (3) number -> new Date(stampDate) formatted via LOCAL getFullYear()/getMonth()+1/getDate() padded to YYYY-MM-DD (NOT UTC toISOString(), so local timezone is respected), invalid Date -> null. Prefer YYYY-MM-DD strings for SSR-deterministic markup without timezone drift.',
  "demo.docsC.rpBehStampGate":
    'Stamp condition is settled && date !== null. When shown, renders <Postmark date={date} label={stampLabel ?? t("ai_report_stamp_label")} tone="accent" decorative={false} className="size-28" animate={motionAllowed} /> — 112px accent stamp that is NOT aria-hidden (readable by screen readers) and animates only when motion is allowed. While settled=false (streaming draft), no stamp appears even if stampDate is set.',
  "demo.docsC.rpInherit":
    "ReportPaperProps is an exported interface on /ai with the 10 declared props — no HTMLAttributes spread or ref (no id prop; DocumentView puts section anchor ids on inner <section>s).",
  "demo.docsC.rpPropChildren":
    "Prose flow content rendered inside the article AFTER its cover header — article ALREADY carries .zjs-prose and .zjs-answer-body classes. Pass headings (<h2>, <h3>) and <p>/lists directly; do NOT wrap children in another .zjs-prose card or Markdown paper frame. (When using Markdown renderer inside ReportPaper as in Playground, its prose text still inherits this root.)",
  "demo.docsC.rpPropClassName":
    'Merged via cn() onto <article> after PAPER_CARD and "zjs-answer-body zjs-prose p-5 text-ink sm:p-8" — override padding/layout via Tailwind classes.',
  "demo.docsC.rpPropEyebrow": "Optional small mono overline label above H1 rendered with EYEBROW fragment.",
  "demo.docsC.rpPropFooter":
    "Optional action area rendered in normal flow on the left side of bottom footer row beside the postmark (mt-10 justify-between). Bottom <footer> renders when footer is truthy OR stamp is shown.",
  "demo.docsC.rpPropMetaLine":
    "Optional meta node below subtitle inside wrapper mt-3 font-mono text-xs text-ink-3 (audit numbers, date, run metadata).",
  "demo.docsC.rpPropSettled":
    "Default false. Controls whether the filing Postmark renders (requires BOTH settled === true and a non-null formatted stampDate).",
  "demo.docsC.rpPropStampDate":
    'Filing date string ("YYYY-MM-DD" — returned verbatim, not reformatted) OR numeric client-clock epoch ms (formatted to LOCAL timezone YYYY-MM-DD) or null/undefined/""/whitespace (no stamp).',
  "demo.docsC.rpPropStampLabel":
    'Label text passed to Postmark; defaults to package i18n t("ai_report_stamp_label") when omitted and stamp is shown.',
  "demo.docsC.rpPropSubtitle":
    "Optional subtitle below H1 in cover header (serif/muted rhythm) separated by bottom header border.",
  "demo.docsC.rpPropTitle":
    "Cover H1 title (text-[length:var(--prose-h1-size)]) inside the article's top <header>; passed to print/outline by wrappers.",
  "demo.docsC.sbBehBusyBeatsDisabled":
    "Caveat from source: busy is checked FIRST (before disabled and split), and the busy Stop Button is NOT passed disabled={disabled} — so while busy=true a Stop stamp remains clickable even when disabled={true}. That is intentional for stoppable streams (don't pass disabled when you want Stop usable), or guard inside onStop if a Stop must be blocked.",
  "demo.docsC.sbBehChevronEnabledWhenDisabled":
    "Split-mode caveat: when non-busy and disabled={true}, main send segment gets disabled={true} (dimmed to flat bg-surface-2 text-ink-2 and unclickable), but source does NOT pass disabled to the chevron segment — the send-key menu can still be opened and options selected while Send is disabled. If that surprises UX tests, account for menu being accessible.",
  "demo.docsC.sbBehNoKeyHandling":
    "SendButton has NO keyboard onKeyDown handler for sending: sendKey behavior (Enter vs Shift+Enter vs Cmd/Ctrl+Enter) is implemented by the HOST editor's onKeyDown (or package Composer), as in our example with event.nativeEvent.isComposing guard. SendButton only handles pointer clicks on its segments and menu selection.",
  "demo.docsC.sbBehSendKeyControlled":
    'SendKeyBehavior type alias (exported on /chat) = "enter-send" | "shift-enter-send" | "mod-enter-send" — THREE modes (Playground\'s main cycle only toggles between the first two; example below exposes mod-enter-send too). Effective selected option = sendKey (controlled prop) ?? internalKey. Selecting an option in ChatMenu always closes menu, updates internalKey, persists to localStorage and calls onSendKeyChange?.(next). sendKey state ONLY controls which menu item is checked — SendButton does not alter its own click behavior based on sendKey.',
  "demo.docsC.sbBehSendKeyStorage":
    'Uncontrolled initialization via readStoredSendKey(sendKeyStorageKey) once on mount: checks localStorage[sendKeyStorageKey] for a valid behavior; if missing/invalid AND key === default, also checks legacy key "zjs.send-key"; fallback "enter-send" (localStorage errors caught). Choosing a menu item ALWAYS calls persistSendKey(next, sendKeyStorageKey) — writes to localStorage EVEN in controlled mode. Default storage key value is "zj.chat.send-key" (constant SEND_KEY_STORAGE exists in SendButton.tsx physical file but is NOT re-exported from /chat — omit sendKeyStorageKey for the default or pass a string literal). On a page with multiple SendButtons (like Playground matrices), give each demo instance its own sendKeyStorageKey so changing one doesn\'t overwrite user preference shared by others.',
  "demo.docsC.sbBehStampsAndStopTone":
    'Visual skins: split enabled capsule uses amber ink-stamp bg-accent-strong text-accent-contrast shadow-card hover:shadow-pop (CSS ink-stamp class in optics.css, not a JS fragment); disabled capsule uses bg-surface-2 text-ink-2 shadow-none ring-1 ring-inset ring-line. busy Stop uses SEND_BTN_STOP fragment (bg-ink text-bg solid dark stamp) when stopTone === "ink" (default) or local bg-danger text-on-danger when stopTone="danger". Non-split mode renders IconButton variant="primary".',
  "demo.docsC.sbBehThreeBranches":
    'SendButton branches in strict priority order: (1) busy truthy -> ONE square Stop stamp Button calling onStop (never onSend) with Square fill-current icon; (2) !split -> single round IconButton variant="primary" with Send icon, onClick={onSend}, disabled={disabled}, label from labels?.send ?? t("chat.send"); (3) default split=true -> 36px (h-9) rounded-full capsule with main Send segment (h-9 w-10, Button variant="bare", onClick={onSend}, disabled={disabled}) and chevron segment (h-9 w-7) opening ChatMenu side="top" align="end" w-auto (content-width keycap rows) with the 3 SendKeyBehavior options (menuitemradio selected semantics).',
  "demo.docsC.sentBehAutoObserve":
    'Intersection logic via useInView({ rootMargin: "320px", once: false }): auto onNext fires in an effect when inView && hasMore && !loading && !error with deps [inView, loading, error, hasMore] (callback read via ref). Consequence: if the sentinel stays inside the 320px pre-load margin, a loading true -> false flip re-runs the effect and automatically fetches the next page until out of margin or hasMore=false. Manual Load more button is ALSO rendered in idle state (auto + manual coexist).',
  "demo.docsC.sentBehPrecedence":
    'Exact state precedence (first match wins): 1) !hasMore -> role="status" with <Divider label={t("infinite.end")} /> — wins EVEN IF loading or error is also true; 2) error -> role="alert" error text + Retry Button; 3) loading -> role="status" Spinner + loading label; 4) idle -> manual Load more Button on OUTLINE_PILL calling onNext.',
  "demo.docsC.sentBehWrapperStable":
    'Outer <div aria-busy={loading && hasMore} className="mt-4" ref={ref}> never unmounts between states (ref attached to persistent wrapper so observer target never becomes stale). If IntersectionObserver is unavailable (SSR or unstubbed jsdom), useInView falls back to setting inView = true.',
  "demo.docsC.sentInherit":
    "Inline parameter props ({ onNext, error, loading, hasMore? }) — NO exported InfiniteScrollSentinelProps type on /results. No className/ref pass-through: outer div has fixed mt-4 class and stays mounted across all states.",
  "demo.docsC.sentPropError":
    'Required boolean: shows role="alert" error row with manual Retry outline Button calling onNext. Auto intersection NEVER fires while error is true.',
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
    'Engines expansion panel uses Collapse animateOnMount with grid grid-cols-1 sm:grid-cols-2: failed unresponsive_engines ([engine, reason] tuples) listed first in original order with AlertTriangle and error message, then timings sorted by time DESCENDING with round1(time) readout and Meter max={data.max_response_time || 1} (track h-1.5). Clicking an engine name Button calls the open prop as open("/stats?engine=" + encodeURIComponent(row.name), t("engine_stats")) — with default no-op open, nothing opens unless host supplies an overlay router.',
  "demo.docsC.sideBehExportClick":
    'Results expansion panel (CARD_FLAT px-4 py-3): Copy search URL row with ICON_TILE_SOFT Link2 badge and CopyButton disabled={!searchUrl}; export links render only when searchUrl && data.globals.search_formats.length > 0, sorted by priority rss, json, csv, xml then remaining formats in original order, PLUS an always-present MD export chip and a Print button calling window.print(). Each export anchor href is searchUrl + &format= + format: an unmodified plain click is preventDefaulted and runs CLIENT downloadResults(format, data, results, window.location.origin) + toast (format "md" for MD), whereas modified clicks (meta/ctrl/shift/alt) are NOT prevented and navigate to the server URL.',
  "demo.docsC.sideBehInitialOpenPanel":
    'DebugPanels initial openPanel state ("engines" | "results" | null): starts as "engines" IFF hasEnginesPanel && results.length === 0 (where hasEnginesPanel = unresponsive_engines.length > 0 || timings.length > 0), else null — computed once at mount. At most one panel is open at a time; clicking the currently open toggle collapses it to null.',
  "demo.docsC.sideBehMetaLabels":
    'Top meta row is overflow-x-auto whitespace-nowrap with SCROLLBAR_NONE: results toggle always present (META_TOGGLE, aria-expanded, found count = results.length — pass current merged results prop). Engines toggle only when hasEnginesPanel: label is t("engines_messages") when results.length === 0 OR !data.max_response_time (note 0 is falsy!), otherwise t("took") style "took <round1(max_response_time)> <seconds>" label. Optional {actions} ReactNode renders after toggles.',
  "demo.docsC.sideBehPostUrlBox":
    'POST URL box: rendered ONLY when data.globals.method === "POST". Uses local Box (CARD_FLAT section, initial open = false, Button aria-expanded + Collapse) titled t("search_url") containing a CopyValueRow and <pre dir="ltr"> showing shareUrl ?? "". If POST and shareUrl omitted, that <pre> shows an empty string — pass shareUrl. For GET requests Sidebar renders no share-URL box; copy/export GET URL lives in DebugPanels.',
  "demo.docsC.sideBehPropContrast":
    "Critical naming trap: Sidebar takes shareUrl (and onSearch required) but has NO searchUrl prop; DebugPanels takes searchUrl (and results required) but has NO shareUrl and NO onSearch prop. DebugPanels's open prop is an overlay opener callback (url, title) => void defaulting to a no-op () => {} — passing a boolean open={true} is a TypeScript error and passing nothing means engine-stat overlay buttons silently do nothing.",
  "demo.docsC.sideBehSearchPageRequired":
    "SearchPageData TS contract: every field is required except pending?. Notable nested types: globals: GlobalData (full object), unresponsive_engines: Array<[string, string]> (tuples), timings: Array<{ name: string; time: number }>, engine_data: Record<string, Record<string, string>>, corrections/suggestions: Array<{ q: string; title: string }>. HTML strings inside results/infoboxes are trusted wire HTML. No extra Examples cards are added here because building a second complete SearchPageData fixture adds ~50 lines without covering a prop absent from Playground (Playground already exercises onSearch and both panels live).",
  "demo.docsC.sideBehSidebarBody":
    'Sidebar renders <aside className="flex flex-col gap-3">: when data.infoboxes.length > 0, a <section aria-label={t("info")}> renders each <Infobox infobox={...} globals={data.globals} onSearch={onSearch} sourceKey = infobox:<index> />. Each Infobox already draws its own PAPER_CARD frame.',
  "demo.docsC.sideMatCardFlat":
    'CARD_FLAT = "rounded-card border border-line bg-surface" used on local Box sections in Sidebar and panel expansion containers (px-4 py-3) in DebugPanels.',
  "demo.docsC.sideMatFragNote":
    "All six listed constants (CARD_FLAT, META_TOGGLE, ICON_TILE_SOFT, META, PILL, SCROLLBAR_NONE) are verified exports in src/styles/fragments.ts and imported directly by DebugPanels.tsx (Sidebar imports CARD_FLAT).",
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
    "Use Sidebar in the search results right/left rail to render Infobox panels plus the POST search-URL disclosure box; use DebugPanels in the meta bar above results for engine timing/timeout diagnostics, share URL copy, export formats and print. Both consume SearchPageData wire objects.",
  "demo.docsC.signBehGateFocus":
    "Without onClose, initial focus lands on the dialog panel itself (no X). With onClose, initial focus lands on the X button because it carries data-dialog-close. Both modes trap Tab, lock body scroll via Modal, and restore prior focus on close.",
  "demo.docsC.signBehPasswordBusy":
    "Exact submit wrapper: if (busy) return; setBusy(true); Promise.resolve(onSubmit(username, password)).finally(() => setBusy(false)). Only the submit Button is disabled (inputs stay editable, despite the prop comment). Always use an async function (or return a promise that never throws synchronously and is caught inside onSubmit) — a synchronous throw happens before Promise.resolve and leaves busy stuck true; also handle rejection inside onSubmit to avoid an unhandled rejection on the discarded promise.",
  "demo.docsC.signBehPasswordFields":
    "Fields use Field labels with useId htmlFor, native required validation before onSubmit fires, and password invalid={Boolean(failedLabel)} (sets aria-invalid and danger border/ring on the field-optics Input shell). Enter in native inputs triggers implicit form submission. Host sets failedLabel from its auth round trip and flips open on success.",
  "demo.docsC.signBehPasswordProps":
    "PasswordSignInDialog drops ctaHref/ctaLabel and instead requires usernameLabel: string, passwordLabel: string, submitLabel: string and onSubmit: (username: string, password: string) => Promise<void> | void (7 required props total alongside open, brand, title). It shares description, failedLabel, requiredLabel, onClose, closeLabel and className.",
  "demo.docsC.signBehPasswordState":
    "PasswordSignInDialog holds username, password and busy in useState ABOVE Modal — because Modal unmounts its DOM on close rather than unmounting PasswordSignInDialog, typed credentials persist across close/reopen unless the host conditionally unmounts or keys the dialog. Credentials are never auto-cleared on failure or success.",
  "demo.docsC.signExPassTitle": "PasswordSignInDialog with host-owned failure & async submit",
  "demo.docsC.signExPassWhy":
    "Demonstrates async onSubmit (never throws synchronously, so busy always resets in finally), host-controlled failedLabel (drives password aria-invalid), and closing via setOpen(false) on success.",
  "demo.docsC.signInherit":
    'Closed props interfaces with no HTMLAttributes spread or ref prop. PasswordSignInDialog also exposes no input autocomplete/type overrides — its fields are fixed to type="text" autoComplete="username" and type="password" autoComplete="current-password".',
  "demo.docsC.signMatBrand":
    'BRAND_DOT = "ms-[0.14em] inline-block size-[0.25em] rounded-full bg-brand-period" — a token-driven warm gold period sized relative to the brand font size (em).',
  "demo.docsC.signMatCta":
    "BTN_PRIMARY carries ink-stamp satin crest, bg-accent-strong text-accent-contrast and PRESS. SignInDialog applies it via local SIGN_IN_BUTTON (not an exported fragments.ts constant) on an anchor; CSS-only press sheen applies (no JS usePointerSheen on BareLink).",
  "demo.docsC.signMatField":
    "PasswordSignInDialog Inputs ride INPUT (field-optics rounded-field bg-surface) plus INPUT_FOCUS_WITHIN / INPUT_INVALID token states, so focus and error rings match the family field optical contract.",
  "demo.docsC.signMatFragNote":
    "BRAND_DOT and BTN_PRIMARY live in src/styles/fragments.ts (used inside the shared SignInNote shell); SIGN_IN_BUTTON itself is internal and not exported from the package.",
  "demo.docsC.signMatSummary":
    "Both dialogs sit on Modal's opaque bg-paper MODAL_PANEL with paper-optics, topped by a brand wordmark dot and amber ink-stamp primary action. No glass is used on the dialog body.",
  "demo.docsC.signPropBrand":
    "Product wordmark text rendered in font-serif text-xl font-semibold with a decorative gold full-stop <span className={BRAND_DOT} aria-hidden> right after it (never type your own trailing period).",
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
    'SignInDialog renders a full-width BareLink (<a href={ctaHref}>) styled SIGN_IN_BUTTON = cn(BTN_PRIMARY, "mt-5 w-full justify-center") — gold ink-stamp anchor pill, host owns SSO navigation.',
  "demo.docsC.signWhen":
    "Use SignInDialog (SSO link) or PasswordSignInDialog (credential form) for pinned or optional sign-in gates that share one centered paper SignInNote shell. Both are controlled by open from host auth state and never perform network requests themselves. API below documents SignInDialog; PasswordSignInDialog differences are specified in Behavior.",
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
    "StatusRowProps is a closed 4-prop interface (label, tone, text, children): no className, ref, id or HTMLAttributes pass-through. Wrap StatusRow in your own container for borders, divide-y or spacing (as in Playground).",
  "demo.docsC.statusMatCompact":
    "STATUS_CHIP = inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 font-mono text-chip text-ink-2 — the 11px compact mono readout.",
  "demo.docsC.statusMatFragNote":
    "PANEL_STATE_CHIP, STATUS_CHIP and PANEL_ROW are all exported from @hezhijie0327/zjdesign/styles (StatusChip.tsx imports the two chip fragments; SettingParts.tsx imports PANEL_ROW).",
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
    "Use StatusRow inside settings, device or monitor panels for a labelled left key plus a StatusChip and optional trailing actions; use StatusChip alone for compact inline dot + text state badges. This route is the canonical home of both StatusRow and StatusChip.",
  "demo.docsC.tapeBehAriaSkin":
    'Always aria-hidden="true" and TAPE includes pointer-events-none — tape never intercepts clicks on text, links or paper controls underneath, and screen readers ignore it completely.',
  "demo.docsC.tapeBehHashBits":
    "seedHash uses djb2 (h = 5381; h = ((h << 5) + h + charCode) >>> 0) and tapePhysics shifts MUST use unsigned logical >>> (never arithmetic >> which sign-extends negative int32 hashes). Result is pure and SSR-safe.",
  "demo.docsC.tapeBehPaperSheetSibling":
    "Inside PaperSheet, Tape elements are rendered as siblings BEFORE .paper-contour/.paper-note (not inside the torn-clip face), so clip-path: var(--torn-note-clip) never cuts the tape ends.",
  "demo.docsC.tapeBehParentClearance":
    "Because top is negative (-6..-9px) and position is absolute z-10, mount inside a relative parent and leave ~1rem of top clearance above headings or borders. Avoid overflow-hidden on a tight wrapper or the overhanging tape edge gets sliced off.",
  "demo.docsC.tapeBehPhysicsNumbers":
    "Exact tapePhysics numbers (DESIGN.md §7 spec — never edit constants): top = -(6 + (h % 4)) -> -6px..-9px; rotate = (h % 2 === 0 ? 1 : -1) * (4 + ((h >>> 4) % 4)) -> ±4°..±7° (never 0°); side inset = 24 + ((h >>> 2) % 5) * 4 -> 24..40px in 4px steps.",
  "demo.docsC.tapeExCornersTitle": "Explicit start, center and end corners",
  "demo.docsC.tapeExCornersWhy":
    "Pins the three placement modes with fixed seeds and top padding on each cell so the -6..-9px overhang never collides with surrounding cards.",
  "demo.docsC.tapeExSeedTitle": "Seed-chosen side when corner is omitted",
  "demo.docsC.tapeExSeedWhy":
    "Shows deterministic variation across two different content seeds without pinning corner — changing a seed changes side parity and angle together.",
  "demo.docsC.tapeInherit":
    'Tape renders a fixed <span aria-hidden="true"> with cn(TAPE, className) and style — no HTMLAttributes spread, no children prop (children would be ignored by signature) and no ref prop.',
  "demo.docsC.tapeMatFragNote":
    "TAPE is exported from @hezhijie0327/zjdesign/styles; Tape.tsx already applies it — pass width and optional overrides via className rather than re-applying TAPE.",
  "demo.docsC.tapeMatFragment":
    'TAPE = "paper-tape pointer-events-none absolute z-10 h-6 bg-accent-soft/80": 24px height, 10 z-layer, transparent to pointer events, amber-soft translucent base.',
  "demo.docsC.tapeMatLayer":
    "z-10 keeps tape above the sheet surface (and below modal chrome), while absolute placement resolves against the nearest positioned ancestor — ensure that ancestor is the sheet wrapper.",
  "demo.docsC.tapeMatSkin":
    "paper.css .paper-tape paints a 100deg fiber gradient over --accent-strong/--accent-soft/--surface, serrated ends via clip-path: var(--tape-end-clip), var(--shadow-tape) contact shadow and 1px backdrop-filter blur.",
  "demo.docsC.tapeMatSummary":
    "Physical fiber tape sits above cotton paper with translucent amber color mixing and soft contact shadow — optical tape skin, not a flat solid rectangle.",
  "demo.docsC.tapePropClassName":
    "Merged over TAPE via cn() — always include a width utility (e.g. w-20 or w-24) because TAPE declares height h-6 but NO width (PaperSheet supplies w-28 by default).",
  "demo.docsC.tapePropCorner":
    'Optional placement selector "start" | "end" | "center". Omitting it chooses start or end deterministically from the seed hash parity.',
  "demo.docsC.tapePropSeed":
    "String hashed with djb2 seedHash into unsigned 32-bit values. Optional in TapeProps, but required in practice for tapePhysics positioning; on PaperTapeProps (PaperSheet) seed is REQUIRED.",
  "demo.docsC.tapeVarCenter":
    'Centers near top: left = calc(50% + drift) with drift in {-12, -6, 0, 6, 12}px and transform translateX(-50%) rotate(deg). A center tape on PaperSheet keeps tilt="auto" straight.',
  "demo.docsC.tapeVarNoSeed":
    "Without seed there is NO fallback physics: inline style is undefined, so neither top/inset/rotate nor corner is applied. Position via className yourself, or pass a seed (recommended).",
  "demo.docsC.tapeVarSeedSide":
    "When corner is omitted, side follows hash parity: even hash -> start with positive rotation, odd hash -> end with negative rotation. Use a stable content identity seed (never list index) so SSR and client match.",
  "demo.docsC.tapeVarSide":
    "Explicit corner only fixes the edge: start sets insetInlineStart and end sets insetInlineEnd (at the 24/28/32/36/40px inset). Rotation sign still comes solely from seed hash parity h % 2 — explicit start can rotate negative and explicit end positive. The side/sign pairing (even hash -> start + positive, odd hash -> end + negative) applies only when corner is omitted.",
  "demo.docsC.tapeWhen":
    "Use Tape to pin a paper slip, photo frame or dossier corner with a deterministic, seed-driven strip of translucent amber masking tape. It is a purely decorative physical detail — never a functional fastener or interactive control.",
  "demo.docsC.timeBehCommitClose":
    "Picking an HOUR calls pickHour(h): commits formatTime(h, parsed ? minute : 0) (preserving :07 in the example above) and KEEPS THE POPOVER OPEN so the user can then pick a minute. Picking a MINUTE commits formatTime(hour, m) and closes the Popover (setOpen(false)).",
  "demo.docsC.timeBehFieldTrigger":
    'Trigger is <Button variant="field" type="button" aria-expanded={open} aria-haspopup="dialog"> with font-mono and INPUT field-optics shell (h-10). Popover uses align="start" variant="strong" className="w-56 p-3" (w-56 = 224px overrides default w-76, headerless MENU glass). Popover\'s outer panel has no role; TimePicker renders its own inner <div role="dialog" aria-label={label}> wrapper containing two role="listbox" columns.',
  "demo.docsC.timeBehInitialScroll":
    'On panel mount (attachPanel ref callback), it queries the FIRST \'[aria-selected="true"]\' in DOM order and calls scrollIntoView({ block: "nearest", behavior: "instant" }). Because the hour listbox precedes the minute listbox, a selected hour is scrolled to first — an off-screen selected minute is not separately scrolled on open.',
  "demo.docsC.timeBehKeyboard":
    "Roving tabindex per listbox: selected option (or index 0 when unparsed) has tabIndex 0, others -1. Option onKeyDown handles ONLY ArrowDown and ArrowUp: wraps modulo option count and moves .focus() WITHOUT committing a value. There is no ArrowLeft/ArrowRight column switch and no Home/End. Enter/Space on a focused option clicks it natively; Escape closes the Popover via the shared overlay stack.",
  "demo.docsC.timeBehOffStepMinute":
    'Exact minute behavior: base minutes = [0, step, 2*step, ...] (< 60). If current value parses and its minute is NOT in that list, the exact minute is PUSHED and the list numerically sorted — never rounded or dropped. Example: minuteStep={5} with value="09:07" shows [0, 5, 7, 10, ..., 55] with 07 selected.',
  "demo.docsC.timeBehParseDisplay":
    'Trigger visible text is raw current || label — it does NOT reformat unpadded input ("9:05" displays as "9:05" in text-ink), while selected state requires successful parseTime (unparseable strings mark neither hour nor minute aria-selected). Selected options use solid bg-accent-strong text-accent-contrast.',
  "demo.docsC.timeExOffStepTitle": "Off-step minute preservation & uncontrolled default",
  "demo.docsC.timeExOffStepWhy":
    'Shows value="09:07" with minuteStep={5} — open it to see 07 appended and selected — alongside an uncontrolled defaultValue with quarter-hour steps.',
  "demo.docsC.timeInherit":
    "TimePickerProps has no HTMLAttributes pass-through and no ref prop: there is NO name, form, required, id or onBlur prop. The trigger button id is internal useId(); for native form serialization, mirror the value into a hidden field in host code.",
  "demo.docsC.timeMatField":
    'Button variant="field" renders INPUT (field-optics rounded-field border bg-surface text-sm transition-colors) plus INPUT_FOCUS_WITHIN ring and h-10 geometry; font-mono is added by TimePicker so digits align.',
  "demo.docsC.timeMatFragNote":
    'SCROLLBAR_NONE is imported directly by TimePicker.tsx; INPUT and MENU are reached through composition (Button variant="field" and Popover variant="strong"). All are exported from @hezhijie0327/zjdesign/styles.',
  "demo.docsC.timeMatMenu":
    'Headerless Popover variant="strong" composes MENU (GLASS_STRONG rounded-menu p-1) — glass-optics strong glass; TimePicker adds w-56 p-3 for the two-column body.',
  "demo.docsC.timeMatScrollbars":
    'SCROLLBAR_NONE = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden" hides scrollbars on both max-h-56 (224px) listboxes while keeping wheel/touch scrolling functional.',
  "demo.docsC.timeMatSummary":
    "TimePicker combines a recessed optical paper field trigger with a floating strong-glass selection panel — field-optics for the closed value, glass for the transient floating picker chrome.",
  "demo.docsC.timePropClassName":
    'Merged on the outer wrapper <span className={cn("relative inline-flex w-full", className)}> — width classes such as w-40 or max-w-xs override w-full cleanly.',
  "demo.docsC.timePropDefaultValue":
    'Initial uncontrolled value read ONLY on mount via useState(defaultValue ?? ""). Later changes to defaultValue are ignored — use value for reactive resets.',
  "demo.docsC.timePropDisabled":
    "Forwarded only to the trigger Button's disabled attribute (undefined/falsy by default). Disabling it prevents opening; it does not render a native form-disabled input value.",
  "demo.docsC.timePropLabel":
    'Required accessible label used in four places: trigger Button aria-label, visible fallback when current is empty, inner dialog aria-label, and option aria-label prefixes ("Hour 05").',
  "demo.docsC.timePropMinuteStep":
    "Normalized by normalizeStep: Math.floor(raw ?? 1); non-finite or < 1 -> 1 (so 0, negative and even Infinity -> 1, while NaN -> 1); otherwise capped at Math.min(60, value) (so > 60 -> 60, generating only minute 0). List entries are i * step < 60 (e.g. step 7 -> 0,7,...,56).",
  "demo.docsC.timePropOnValueChange":
    "Emitted on every hour or minute pick with padded HH:MM formatTime output. Fired for both controlled and uncontrolled modes (internal state updates only when value === undefined).",
  "demo.docsC.timePropValue":
    'Controlled 24-hour string. Parser accepts /^\\d{1,2}:\\d{2}$/ with hour 0–23 and minute 0–59 after trimming (so "9:05" parses, "09:5" and "24:00" do not).',
  "demo.docsC.timeVarControlled":
    'Controlled when value !== undefined: internal inner state is bypassed and onValueChange(next) delivers the new HH:MM string. Pass value="" for an empty controlled picker.',
  "demo.docsC.timeVarLabelDisabled":
    "label is required for trigger aria-label (shown as muted placeholder text when empty), inner role=dialog aria-label, and Hour/Minute column label prefixes. disabled disables the trigger button.",
  "demo.docsC.timeVarStep":
    "Minute list granularity: default 1 (every minute); 5/10/15/30 give clean quarter intervals. Off-step current minutes are appended, never rounded.",
  "demo.docsC.timeVarUncontrolled":
    'Omit value and pass defaultValue: inner state initializes from defaultValue ?? "" once on mount and updates itself on picks while also emitting onValueChange.',
  "demo.docsC.timeWhen":
    'Use TimePicker for 24-hour HH:MM selection in forms or scheduling filters where a two-column hour/minute wheel-listbox is clearer than typing. It renders a field-styled Button trigger plus a Popover — not a native <input type="time"> — so it never auto-submits a form value by name.',
  "demo.docsC.toastBehLifetimes":
    'Timers start on push: OK_MS = 3000ms for "ok" and "accent"; DANGER_MS = 6000ms for "danger" AND "warning" (verified in toast.ts code, broader than its comment). After lifetime, dismiss(id) marks leaving: true (starts animate-glass-out and inert) and removes the item after EXIT_MS = 150ms — total ~3.15s or ~6.15s. Hovering does NOT pause timers.',
  "demo.docsC.toastBehQueueCap":
    "Queue is hard-capped at 4 items: each push runs toasts.slice(-3) before appending. Overflow evicts the oldest item(s) immediately from the array with no exit animation. Identical text is not deduplicated — every call gets a fresh monotonic id.",
  "demo.docsC.toastBehRolesAndText":
    'Every toast card has role="status" (polite live region) including "danger" — deliberate contrast with Alert\'s assertive danger. Cards are non-interactive (wrapper pointer-events-none, cards never restore pointer-events-auto and have no click-to-dismiss). Mount once globally; rendering a second <Toaster /> duplicates every visible toast on screen.',
  "demo.docsC.toastBehSignature":
    'Exact signature: toast(text: string, tone: "accent" | "ok" | "warning" | "danger" = "ok"): void. Two positional arguments only — no options object, no custom duration, no JSX/HTML text (rendered as plain text in <span>). It returns void (no toast id or dismiss handle) and there is no exported manual-dismiss API.',
  "demo.docsC.toastBehSsr":
    "Browser-only bus: toast() and dismiss scheduling call window.setTimeout. Calling toast() during SSR (Node render) throws on window — fire toasts only from client event handlers or effects.",
  "demo.docsC.toastBehToasterShell":
    "Toaster subscribes to the module store via useSyncExternalStore(subscribeToasts, getToasts) and returns null when empty. It does NOT portal: it renders a pointer-events-none fixed inset-x-0 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-110 flex-col items-center gap-2 px-4 wrapper in place. z-110 sits above Modal (z-100) and Drawer (z-60).",
  "demo.docsC.toastExTonesTitle": "All four toast tones with lifetime hints",
  "demo.docsC.toastExTonesWhy":
    'Fires the default "ok" tone (second argument omitted) plus explicit "accent", "warning" (6s) and "danger" (6s) against the single global <Toaster /> already mounted by the playground.',
  "demo.docsC.toastMatDisc":
    "Status discs are opaque tonal circles (size-7 grid place-items-center rounded-full): bg-ok-soft text-ok (ok), bg-accent-soft text-accent (accent), bg-warning-soft text-warning (warning), bg-danger-soft text-danger (danger).",
  "demo.docsC.toastMatFixed":
    "Bottom-center placement at 4.25rem + safe-area-inset-bottom clears the family mobile bottom bar; horizontal padding px-4 and max-w-md text wrapping (min-w-0 break-words on text) keep 320px viewports clean.",
  "demo.docsC.toastMatFragNote":
    "GLASS_STRONG is exported from @hezhijie0327/zjdesign/styles. Do not hand-roll toast cards with it — use the toast() bus so queue cap, timers and live roles stay centralized.",
  "demo.docsC.toastMatGlass":
    "GLASS_STRONG provides glass-optics refraction, bg-glass-strong, backdrop-blur-glass backdrop-saturate-125, shadow-glass and glass border; toast cards add rounded-menu px-3.5 py-2.5 text-sm text-ink and animate-glass-in from y=0.5rem (max-w-md).",
  "demo.docsC.toastMatSummary":
    "Toasts are fleeting floating chrome above content and overlays, so they ride strong glass optics with solid tonal status discs — unlike dialogs (paper) or inline alerts (soft solid grounds).",
  "demo.docsC.toastVarAccent":
    '"accent": Info icon on amber accent-soft disc; shares the 3000ms (OK_MS) lifetime with "ok" — good for neutral informational pings.',
  "demo.docsC.toastVarDanger":
    '"danger": CircleAlert (not ShieldAlert) on bg-danger-soft text-danger disc; 6000ms + 150ms exit. Still role="status", not role="alert".',
  "demo.docsC.toastVarOk":
    'Default tone when omitted: toast("Saved") -> "ok", CircleCheck on bg-ok-soft text-ok disc; 3000ms display window + 150ms exit.',
  "demo.docsC.toastVarWarning":
    '"warning": TriangleAlert on bg-warning-soft text-warning disc; uses DANGER_MS = 6000ms (+150ms exit) even though it is not danger.',
  "demo.docsC.toastWhen":
    "Use toast() for brief, non-blocking confirmations or background status notices that disappear automatically. Mount <Toaster /> exactly once near the app root (it takes zero props and renders nothing when the queue is empty). Never use toast for errors that require user action to proceed — keep those in an inline Alert.",
} as const;
