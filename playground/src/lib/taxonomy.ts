// Task-based playground taxonomy: ONE primary category, physical tier, navigation role
// and search aliases per route. Pure data + pure helpers — never imports demos.ts or
// demo modules, so directory/sidebar/palette search never loads lazy demo chunks.
// Route IDs (<groupId>/<demoId>), DEMO_COMPONENTS and lazy demo() mappings stay untouched.

import type { StringKey } from "./i18n/en.ts";

export type TaskCategoryId =
  | "general"
  | "forms-input"
  | "navigation-layout"
  | "data-display"
  | "charts-visualization"
  | "feedback-overlays"
  | "paper-editorial"
  | "media-devices"
  | "ai-conversation"
  | "scenes-integration";

export type PhysicalTier = "Atom" | "Element" | "Matter" | "Domain";

export type NavRole = "component" | "design-token" | "skill";

export const NAV_ROLES: readonly NavRole[] = ["component", "design-token", "skill"];

export interface TaskCategoryMeta {
  id: TaskCategoryId;
  name: string;
  labelKey: StringKey;
}

/** Recommended category browse order: universal primitives → structure/data → feedback → signature domains. */
export const TASK_CATEGORIES: readonly TaskCategoryMeta[] = [
  { id: "general", name: "General", labelKey: "category.general" },
  { id: "forms-input", name: "Forms & Input", labelKey: "category.formsInput" },
  { id: "navigation-layout", name: "Navigation & Layout", labelKey: "category.navigationLayout" },
  { id: "data-display", name: "Data Display", labelKey: "category.dataDisplay" },
  { id: "charts-visualization", name: "Charts & Visualization", labelKey: "category.chartsVisualization" },
  { id: "feedback-overlays", name: "Feedback & Overlays", labelKey: "category.feedbackOverlays" },
  { id: "paper-editorial", name: "Paper & Editorial", labelKey: "category.paperEditorial" },
  { id: "media-devices", name: "Media & Devices", labelKey: "category.mediaDevices" },
  { id: "ai-conversation", name: "AI & Conversation", labelKey: "category.aiConversation" },
  { id: "scenes-integration", name: "Scenes & Integration", labelKey: "category.scenesIntegration" },
];

export const CATEGORY_ORDER: readonly TaskCategoryId[] = TASK_CATEGORIES.map((c) => c.id);

const CATEGORY_RANK = new Map<TaskCategoryId, number>(CATEGORY_ORDER.map((id, i) => [id, i]));

/**
 * Curated within-category route order (foundational/frequent first, variant/absorption
 * pages next to their canonical parent, non-component reference routes in category tail).
 * Single source of truth for BOTH primary category membership and browse order.
 */
export const CATEGORY_ROUTE_IDS: Record<TaskCategoryId, readonly string[]> = {
  general: [
    "controls/button",
    "controls/icon-button",
    "controls/groups",
    "controls/action-dock",
    "controls/copy-button",
    "data/download-button",
    "feedback/typography",
    "feedback/icon",
    "feedback/bare-link",
    "controls/kbd",
    "navigation/hotkey",
    "feedback/grip-dots",
    "feedback/block-family",
    "tokens/palette",
    "tokens/spacing",
    "tokens/phi",
    "tokens/motion",
    "tokens/fragments",
    "data/token-scales",
    "brand/theme-glyphs",
    "i18n/lab",
    "i18n/format",
  ],
  "forms-input": [
    "controls/input",
    "controls/textarea",
    "controls/search-box",
    "feedback/auto-grow",
    "controls/code-editor",
    "feedback/inline-edit",
    "controls/select",
    "controls/combobox",
    "controls/auto-complete",
    "controls/dropdown",
    "controls/checkbox",
    "controls/radio",
    "controls/switch",
    "controls/segmented",
    "controls/toggle-group",
    "controls/rate",
    "controls/slider",
    "controls/date-picker",
    "controls/time-picker",
    "controls/color-picker",
    "controls/color-swatches",
    "data/emoji-picker",
    "navigation/hotkey-input",
    "controls/upload",
    "controls/image-select",
    "controls/field",
    "data/settings",
  ],
  "navigation-layout": [
    "layout/chassis",
    "layout/page-frame",
    "layout/console",
    "layout/footer",
    "layout/panel-header",
    "feedback/detail-header",
    "navigation/site-nav",
    "navigation/mobile-menu",
    "layout/mobile-chrome",
    "navigation/breadcrumb",
    "navigation/side-nav",
    "navigation/tabs",
    "navigation/pagination",
    "navigation/post-nav",
    "navigation/anchor",
    "layout/story-bar",
    "navigation/steps",
    "navigation/tree",
    "navigation/context-menu",
    "navigation/command-palette",
    "layout/back-to-top",
    "brand/scroll-to",
    "feedback/scroll-surfaces",
  ],
  "data-display": [
    "atoms/badge",
    "data/tag",
    "data/chip-actions",
    "feedback/cap-list",
    "atoms/avatar",
    "data/group-avatar",
    "data/favicon",
    "data/service-icon",
    "feedback/status-row",
    "data/meta",
    "data/statistic",
    "data/animated-number",
    "data/elapsed-time",
    "data/meter",
    "data/dashboard-parts",
    "atoms/readouts",
    "data/list",
    "data/table",
    "data/sort-header",
    "data/pro-table",
    "data/comparison-table",
    "data/descriptions",
    "data/sortable-list",
    "data/accordion",
    "feedback/collapse",
    "feedback/clamp-reveal",
    "data/qr-code",
    "data/barcode",
    "data/code-diff",
    "data/highlighter",
    "data/html-preview",
    "controls/carousel",
    "feedback/section-heading",
    "data/result",
    "feedback/chips",
    "feedback/card-list",
  ],
  "charts-visualization": [
    "charts/sparkline",
    "charts/stat-card",
    "charts/area-chart",
    "charts/data-bars",
    "charts/line-chart",
    "charts/bar-chart",
    "charts/bar-list",
    "charts/donut-chart",
    "charts/pie-chart",
    "charts/composed-chart",
    "charts/range-line",
    "charts/segment-line",
    "charts/scatter-chart",
    "charts/radar-chart",
    "charts/heatmap",
    "charts/treemap",
    "data/tag-graph",
    "charts/funnel",
    "charts/sankey",
    "charts/gauge",
    "charts/candlestick",
    "charts/tracker",
    "charts/accuracy",
    "charts/benchmark-column",
    "charts/benchmark-ranking",
    "charts/benchmark-scatter",
    "charts/stock-ticker",
    "feedback/map",
  ],
  "feedback-overlays": [
    "feedback/modal",
    "feedback/drawer",
    "feedback/confirm",
    "feedback/form-dialog",
    "feedback/popover",
    "controls/tooltip",
    "feedback/float-panel",
    "feedback/alert",
    "feedback/toast",
    "feedback/skeleton",
    "atoms/spinner-skeleton",
    "feedback/progress-bar",
    "feedback/not-found",
  ],
  "paper-editorial": [
    "paper/paper-note",
    "paper/tape",
    "paper/note-sheet",
    "paper/postmark-component",
    "markdown/markdown",
    "markdown/prose",
    "data/citation",
    "markdown/streamdown",
    "markdown/streaming-engine",
    "markdown/reader",
    "markdown/toc",
    "markdown/tables",
    "markdown/block-islands",
    "data/math-formula",
    "markdown/tiptap-editor",
    "markdown/editor-chrome",
    "feedback/post-list",
    "feedback/dossier",
    "brand/wordmark",
    "brand/family-mark",
    "brand/og-card",
    "markdown/deck-demo",
    "print/print-button",
    "print/export-actions",
    "paper/materials",
    "paper/photo-frame",
    "paper/ghost-text",
    "paper/marker-strip",
    "paper/film-number",
    "paper/postmark",
    "brand/deck-template",
    "paper/tape-physics",
    "markdown/inline",
    "markdown/headings",
    "markdown/lists",
    "markdown/code",
    "markdown/callout",
    "markdown/details",
    "markdown/math",
    "markdown/mermaid",
    "markdown/images",
    "markdown/app-fences",
    "markdown/editor",
    "print/print",
    "brand/favicons",
  ],
  "media-devices": [
    "atoms/image-atom",
    "media/progressive-image",
    "media/fallback-image",
    "media/failed-image",
    "media/media-tile",
    "media/lightbox-direct",
    "feedback/lightbox",
    "media/video",
    "media/audio",
    "media/embed",
    "media/model-viewer",
    "media/camera",
    "media/monitor-frame",
    "virtual-input/virtual-keyboard",
    "virtual-input/keycap",
    "virtual-input/touchpad",
    "virtual-input/floating-touchpad",
    "virtual-input/layouts",
    "virtual-input/modifier-latch",
    "media/image-reveal",
  ],
  "ai-conversation": [
    "ai/chat-spine",
    "ai/chat-parts",
    "ai/chat-kit",
    "ai/chat-bits",
    "ai/overview",
    "ai/sources",
    "data/follow-up",
    "ai/decisions",
    "ai/documents",
    "ai/clarify-parts",
    "ai/run-header",
    "ai/ping-dot",
    "ai/think-scroll",
    "ai/call-row",
    "ai/tool-views",
    "ai/debug-pane",
    "ai/run-footer",
    "feedback/usage-footer",
    "ai/browse-parts",
  ],
  "scenes-integration": [
    "results/row",
    "results/cards",
    "results/card-gallery",
    "results/infobox",
    "results/answers",
    "results/flow",
    "results/view-layouts",
    "results/image-grid",
    "results/sidebar",
    "results/empty-meta",
    "results/tile-anatomy",
    "results/map-cards",
    "scenes/profile-card",
    "scenes/entity-card",
    "scenes/author-card",
    "scenes/event-card",
    "scenes/agenda-card",
    "scenes/weather-card",
    "scenes/recipe-card",
    "scenes/receipt-card",
    "scenes/guide-card",
    "scenes/polaroid",
    "feedback/project-card",
    "brand/awesome",
    "feedback/share-sheet",
    "scenes/poster-share",
    "feedback/giscus-comments",
    "feedback/signIn",
    "crypto/lock-screen",
    "scenes/sealed-dossier",
    "crypto/sealed-demo",
    "crypto/unlock-submit",
    "brand/cli-banner",
  ],
};

const FLAT_CURATED_ROUTES: readonly string[] = CATEGORY_ORDER.flatMap((id) => CATEGORY_ROUTE_IDS[id]);

const ROUTE_CATEGORY = new Map<string, TaskCategoryId>();
const ROUTE_INDEX_IN_CATEGORY = new Map<string, number>();
for (const cat of CATEGORY_ORDER) {
  const list = CATEGORY_ROUTE_IDS[cat];
  list.forEach((routeId, index) => {
    ROUTE_CATEGORY.set(routeId, cat);
    ROUTE_INDEX_IN_CATEGORY.set(routeId, index);
  });
}

const NAV_ROLE_RANK: Record<NavRole, number> = {
  component: 0,
  "design-token": 1,
  skill: 2,
};

/** design-token navRole exception set (default navRole is "component"). */
export const DESIGN_TOKEN_ROUTES: readonly string[] = [
  "tokens/palette",
  "tokens/spacing",
  "tokens/phi",
  "tokens/motion",
  "tokens/fragments",
  "data/token-scales",
  "brand/theme-glyphs",
  "feedback/chips",
  "feedback/card-list",
  "paper/materials",
  "paper/photo-frame",
  "paper/ghost-text",
  "paper/marker-strip",
  "paper/film-number",
  "paper/postmark",
];

/** skill (Home/Skills) navRole exception set (default navRole is "component"). */
export const SKILL_ROUTES: readonly string[] = [
  "i18n/lab",
  "i18n/format",
  "feedback/map",
  "brand/deck-template",
  "paper/tape-physics",
  "markdown/inline",
  "markdown/headings",
  "markdown/lists",
  "markdown/code",
  "markdown/callout",
  "markdown/details",
  "markdown/math",
  "markdown/mermaid",
  "markdown/images",
  "markdown/app-fences",
  "markdown/editor",
  "print/print",
  "brand/favicons",
  "virtual-input/layouts",
  "virtual-input/modifier-latch",
  "media/image-reveal",
  "crypto/sealed-demo",
  "crypto/unlock-submit",
  "brand/cli-banner",
];

const DESIGN_TOKEN_SET = new Set<string>(DESIGN_TOKEN_ROUTES);
const SKILL_SET = new Set<string>(SKILL_ROUTES);

export function getRouteNavRole(routeId: string): NavRole {
  if (DESIGN_TOKEN_SET.has(routeId)) return "design-token";
  if (SKILL_SET.has(routeId)) return "skill";
  return "component";
}

export function getRouteCategory(routeId: string): TaskCategoryId | undefined {
  return ROUTE_CATEGORY.get(routeId);
}

export function getCategoryLabelKey(category: TaskCategoryId): StringKey {
  return TASK_CATEGORIES[CATEGORY_RANK.get(category) ?? 0]?.labelKey ?? "category.general";
}

/** Canonical index inside the category's curated list (unknown routes sort last). */
export function curatedIndexInCategory(routeId: string): number {
  return ROUTE_INDEX_IN_CATEGORY.get(routeId) ?? Number.MAX_SAFE_INTEGER;
}

/** Category + curated order compare (category-grouped browse order). */
export function compareRouteOrder(a: string, b: string): number {
  const ca = ROUTE_CATEGORY.get(a);
  const cb = ROUTE_CATEGORY.get(b);
  const ra = ca ? (CATEGORY_RANK.get(ca) ?? Number.MAX_SAFE_INTEGER) : Number.MAX_SAFE_INTEGER;
  const rb = cb ? (CATEGORY_RANK.get(cb) ?? Number.MAX_SAFE_INTEGER) : Number.MAX_SAFE_INTEGER;
  return ra - rb || curatedIndexInCategory(a) - curatedIndexInCategory(b) || a.localeCompare(b);
}

/** navRole (component → design-token → skill) then category + curated order (prev/next & role-section nav). */
export function compareNavRouteOrder(a: string, b: string): number {
  return NAV_ROLE_RANK[getRouteNavRole(a)] - NAV_ROLE_RANK[getRouteNavRole(b)] || compareRouteOrder(a, b);
}

export function compareCategoryOrder(a: TaskCategoryId, b: TaskCategoryId): number {
  return (CATEGORY_RANK.get(a) ?? Number.MAX_SAFE_INTEGER) - (CATEGORY_RANK.get(b) ?? Number.MAX_SAFE_INTEGER);
}

export function compareNavRoleOrder(a: NavRole, b: NavRole): number {
  return NAV_ROLE_RANK[a] - NAV_ROLE_RANK[b];
}

export const TIER_LABEL_KEYS: Record<PhysicalTier, StringKey> = {
  Atom: "tier.Atom",
  Element: "tier.Element",
  Matter: "tier.Matter",
  Domain: "tier.Domain",
};

export const PHYSICAL_TIERS: readonly PhysicalTier[] = ["Atom", "Element", "Matter", "Domain"];

/** Canonical tokens whose physical definition lives in src/atoms/ (verified against getPublicComponents). */
export const PHYSICAL_ATOM_TOKENS: readonly string[] = [
  "AnimatedNumber",
  "Avatar",
  "Badge",
  "BareLink",
  "Button",
  "Divider",
  "ElapsedTime",
  "FailedImage",
  "Favicon",
  "FaviconMark",
  "FileTypeIcon",
  "GripDots",
  "Icon",
  "IconButton",
  "Image",
  "Kbd",
  "LoadingDots",
  "Meta",
  "Meter",
  "ProgressBar",
  "RingProgress",
  "ServiceIcon",
  "Skeleton",
  "Spinner",
  "StatTile",
  "Statistic",
  "StatusChip",
  "Tag",
  "Tape",
  "Text",
  "Typewriter",
];

/** Canonical tokens whose physical definition lives in src/elements/. */
export const PHYSICAL_ELEMENT_TOKENS: readonly string[] = [
  "Accordion",
  "ActionDock",
  "AgentAvatar",
  "Alert",
  "Anchor",
  "BackLink",
  "BackToTop",
  "Barcode",
  "Block",
  "Breadcrumb",
  "ButtonGroup",
  "CapChip",
  "CapList",
  "CapMoreButton",
  "Carousel",
  "Checkbox",
  "Citation",
  "ClampReveal",
  "CodeDiff",
  "CodeEditor",
  "Collapse",
  "ColorPicker",
  "ColorSwatches",
  "Combobox",
  "ComparisonTable",
  "ConfirmDialog",
  "ContextMenu",
  "CopyButton",
  "DatePicker",
  "Descriptions",
  "DiffStat",
  "DownloadButton",
  "Drawer",
  "Dropdown",
  "EmojiPicker",
  "EmptyState",
  "Field",
  "FloatPanel",
  "FollowUp",
  "FormDialog",
  "GroupAvatar",
  "Hotkey",
  "HotkeyInput",
  "HtmlPreview",
  "ImageGrid",
  "ImageSelect",
  "InlineEdit",
  "Input",
  "InstallAppButton",
  "LanguageToggle",
  "List",
  "MathFormula",
  "MobileMenu",
  "MobileSheet",
  "Modal",
  "MotionProvider",
  "NavBar",
  "Pagination",
  "PanelHeader",
  "PaperSheet",
  "PasswordSignInDialog",
  "Popover",
  "PosterShareSheet",
  "ProTable",
  "QRCode",
  "Radio",
  "RadioGroup",
  "Rate",
  "SafeArea",
  "ScrollShadow",
  "SearchBox",
  "SectionHeading",
  "SectionLabel",
  "Segmented",
  "Select",
  "SettingRow",
  "SettingsCard",
  "ShareSheet",
  "ShortcutLayer",
  "SideNav",
  "SignInDialog",
  "Slider",
  "Snippet",
  "SortHeader",
  "SortableList",
  "StatusRow",
  "Steps",
  "Switch",
  "TabBar",
  "TabButton",
  "Table",
  "Tabs",
  "TagList",
  "Textarea",
  "ThemeToggle",
  "TimePicker",
  "Toaster",
  "ToggleGroup",
  "Tooltip",
  "Tree",
  "Upload",
  "ViewAllLink",
];

/** Canonical tokens whose physical definition lives in src/matter/. */
export const PHYSICAL_MATTER_TOKENS: readonly string[] = [
  "AccuracyBarChart",
  "AgendaCard",
  "AgentSkillCard",
  "AuthorCard",
  "BarChart",
  "BarList",
  "CallRow",
  "CallStatusIcon",
  "CandlestickChart",
  "CommandPalette",
  "ComposedChart",
  "ConsoleShell",
  "DebugPane",
  "DetailHeader",
  "DonutChart",
  "DossierSheetView",
  "EventCard",
  "Features",
  "FunnelChart",
  "GaugeChart",
  "GridBackground",
  "GuideCard",
  "HeatmapChart",
  "Hero",
  "InstallBanner",
  "LabelWithKey",
  "Legend",
  "LineChart",
  "LockScreen",
  "LogoMarquee",
  "NotFound",
  "PageSkeleton",
  "PhaseStrip",
  "PieChart",
  "PingDot",
  "PolaroidCard",
  "PostList",
  "PostNav",
  "ProfileCard",
  "ProjectCard",
  "RadarChart",
  "RangeLine",
  "ReceiptCard",
  "RecipeCard",
  "RunHeader",
  "RunIntentRow",
  "RunProcess",
  "SankeyChart",
  "ScatterChart",
  "SealedDossier",
  "SegmentLine",
  "SiteNav",
  "Sparkline",
  "SpotlightCard",
  "StatCard",
  "StockTicker",
  "TagGraphCard",
  "ThinkBlock",
  "ThinkPane",
  "TitleWithTips",
  "Tracker",
  "TreemapChart",
  "UsageFooter",
  "WeatherCard",
  "paper:Postmark",
];

const ATOM_TOKEN_SET = new Set<string>(PHYSICAL_ATOM_TOKENS);
const ELEMENT_TOKEN_SET = new Set<string>(PHYSICAL_ELEMENT_TOKENS);
const MATTER_TOKEN_SET = new Set<string>(PHYSICAL_MATTER_TOKENS);

export function physicalTokenTier(token: string): PhysicalTier {
  if (ATOM_TOKEN_SET.has(token)) return "Atom";
  if (ELEMENT_TOKEN_SET.has(token)) return "Element";
  if (MATTER_TOKEN_SET.has(token)) return "Matter";
  return "Domain";
}

/**
 * Route tier overrides: component-role pages with 0 canonical tokens (tier of the
 * primary component they render) + named-subject overrides on mixed-tier bundles.
 */
export const TIER_OVERRIDES: Readonly<Record<string, PhysicalTier>> = {
  "atoms/readouts": "Atom",
  "controls/auto-complete": "Element",
  "data/highlighter": "Domain",
  "data/result": "Element",
  "charts/area-chart": "Matter",
  "charts/data-bars": "Matter",
  "charts/benchmark-column": "Matter",
  "charts/benchmark-ranking": "Matter",
  "charts/benchmark-scatter": "Matter",
  "feedback/auto-grow": "Element",
  "scenes/entity-card": "Matter",
  "media/fallback-image": "Atom",
  "brand/scroll-to": "Element",
  "media/monitor-frame": "Domain",
  "layout/page-frame": "Domain",
  "feedback/status-row": "Element",
};

/**
 * Physical tier of a component route. Majority physical tier of its canonical tokens
 * (ties broken by canonical array order), with TIER_OVERRIDES taking precedence.
 * Non-component (design-token / skill) routes return undefined so tier filters/badges
 * only describe real components.
 */
export function getRouteTier(routeId: string, components?: readonly string[]): PhysicalTier | undefined {
  if (getRouteNavRole(routeId) !== "component") return undefined;
  const override = TIER_OVERRIDES[routeId];
  if (override) return override;
  const tokens = components ?? [];
  if (tokens.length === 0) return undefined;
  const counts: Partial<Record<PhysicalTier, number>> = {};
  const ordered = tokens.map((t) => physicalTokenTier(t));
  for (const t of ordered) counts[t] = (counts[t] ?? 0) + 1;
  const best = Math.max(...Object.values(counts).map((n) => n ?? 0));
  return ordered.find((t) => counts[t] === best);
}

/** High-signal search aliases/tags (search-only plain strings — never localized UI copy). */
export const ROUTE_TAGS: Readonly<Record<string, readonly string[]>> = {
  "controls/button": ["action", "submit", "cta", "primary"],
  "controls/icon-button": ["ActionIcon", "icon action", "toolbar button"],
  "controls/groups": ["ActionIconGroup", "ButtonGroup", "toolbar", "button group"],
  "controls/action-dock": ["dock", "toolbar", "tool dock", "panel switcher", "monitor controls"],
  "controls/copy-button": ["clipboard", "copy", "button"],
  "data/download-button": ["download", "export", "file button"],
  "feedback/typography": ["Typography", "text", "font", "type"],
  "feedback/icon": ["icons", "lucide", "glyph"],
  "feedback/bare-link": ["link", "anchor", "a", "href"],
  "controls/kbd": ["keyboard", "key hint", "shortcut"],
  "navigation/hotkey": ["ShortcutLayer", "Hotkey", "keyboard shortcut", "Kbd", "hotkeys"],
  "feedback/grip-dots": ["drag handle", "grip", "reorder handle"],
  "feedback/block-family": ["Block", "MotionProvider", "card shell", "section", "motion", "provider"],
  "controls/segmented": ["tabs", "view switcher", "filter", "radio", "segment"],
  "controls/dropdown": ["select", "combobox", "dropdown menu"],
  "controls/toggle-group": ["chips", "multi-select", "toggle", "choice"],
  "feedback/auto-grow": ["AutoGrowTextarea", "Textarea", "SearchBox", "auto-resize", "autosize"],
  "controls/code-editor": ["source code", "code input", "editor"],
  "feedback/inline-edit": ["edit in place", "inline input", "TipTapEditor"],
  "controls/combobox": ["typeahead", "autocomplete", "search select"],
  "controls/auto-complete": ["AutoComplete", "Combobox", "suggestions", "typeahead"],
  "controls/rate": ["rating", "stars", "score"],
  "data/emoji-picker": ["emoji", "smiley", "picker"],
  "navigation/hotkey-input": ["HotkeyInput", "shortcut recorder", "key binding"],
  "controls/image-select": ["image upload", "photo picker", "file input"],
  "data/settings": ["SettingsCard", "SettingRow", "SectionLabel", "preferences", "settings form"],
  "feedback/detail-header": ["DetailHeader", "page header", "detail title"],
  "layout/mobile-chrome": ["TabBar", "SafeArea", "bottom tab bar", "mobile navigation"],
  "navigation/post-nav": ["prev next", "article navigation", "blog pager"],
  "layout/story-bar": ["StoryBar", "chapters", "section navigation", "toc"],
  "navigation/tree": ["file tree", "hierarchy", "folder tree"],
  "navigation/context-menu": ["right-click menu", "context menu", "menu", "commands"],
  "navigation/command-palette": ["cmdk", "command menu", "launcher", "search dialog"],
  "brand/scroll-to": ["ScrollTo", "BackToTop", "scroll to bottom", "jump"],
  "feedback/scroll-surfaces": ["ScrollShadow", "overflow fade", "scroll mask"],
  "data/chip-actions": ["ClickToCopy", "CapChip", "CapMoreButton", "Snippet", "CopyButton", "overflow chips"],
  "feedback/cap-list": ["CapList", "capability chips", "tags"],
  "atoms/avatar": ["profile picture", "user avatar", "portrait"],
  "data/favicon": ["FileTypeIcon", "FaviconMark", "site icon", "file type icon"],
  "feedback/status-row": ["StatusChip", "StatusRow", "status badge", "status label"],
  "data/meter": ["RingProgress", "level", "ratio", "progress ring"],
  "data/dashboard-parts": ["StatTile", "TitleWithTips", "dashboard metric", "kpi"],
  "atoms/readouts": ["Statistic", "AnimatedNumber", "Meter", "ElapsedTime", "Typewriter", "Text"],
  "data/sortable-list": ["drag and drop", "reorder", "dnd"],
  "feedback/collapse": ["Collapse", "disclosure", "expand collapse"],
  "data/accordion": ["disclosure", "faq", "collapse"],
  "feedback/clamp-reveal": ["read more", "line clamp", "truncate"],
  "data/highlighter": ["CodeCard", "Highlighter", "syntax highlight", "code block"],
  "data/html-preview": ["sandbox iframe", "html preview", "iframe"],
  "controls/carousel": ["slides", "slider", "swipe", "gallery"],
  "feedback/section-heading": ["SectionHeading", "EmptyState", "Typewriter", "heading", "empty"],
  "data/result": ["Result", "EmptyState", "empty state", "placeholder", "no data"],
  "feedback/chips": ["CHIP", "BADGE", "STATUS_CHIP", "fragments", "styles"],
  "feedback/card-list": ["CARD", "DIVIDE_LIST", "LIST_ROW", "fragments", "styles"],
  "data/tag-graph": ["TagGraphCard", "GraphRAG", "network graph", "co-occurrence", "nodes"],
  "charts/area-chart": ["AreaChart", "Sparkline variant=area"],
  "charts/data-bars": ["DataBars", "Sparkline variant=bars"],
  "charts/benchmark-column": ["BenchmarkColumnChart", "BarChart"],
  "charts/benchmark-ranking": ["BenchmarkRankingChart", "BarList"],
  "charts/benchmark-scatter": ["BenchmarkScatterChart", "ScatterChart"],
  "feedback/toast": ["toast", "notification", "snackbar"],
  "feedback/not-found": ["404", "NotFound", "error page", "not found"],
  "atoms/spinner-skeleton": ["Spinner", "Skeleton", "loading"],
  "paper/note-sheet": ["NoteRow", "NoteSheet", "PaperSheet", "notes list"],
  "paper/postmark-component": ["Postmark", "stamp", "postmark react"],
  "paper/postmark": ["paper-postmark", "postmark css"],
  "paper/materials": ["paper-optics", "glass-optics", "ink-stamp", "field-optics", "materials"],
  "paper/ghost-text": ["hollow-text", "GHOST_TEXT", "watermark"],
  "paper/marker-strip": ["mark", "mark-highlight", "highlight"],
  "paper/film-number": ["film-number", "index numeral"],
  "paper/photo-frame": ["photo-frame", "css photo frame"],
  "data/math-formula": ["MathFormula", "KaTeX", "LaTeX", "TeX"],
  "data/citation": ["Citation", "reference", "footnote", "source"],
  "markdown/block-islands": ["CodeCard", "GeoBlock", "MermaidBlock", "PlantUmlBlock", "StlBlock"],
  "markdown/streamdown": ["Streamdown", "AI markdown", "streaming"],
  "markdown/streaming-engine": ["StreamingMarkdown", "useStreamReveal", "AI", "LLM", "streaming"],
  "markdown/editor": ["MarkdownEditor", "TipTapEditor", "composer", "wysiwyg"],
  "markdown/tiptap-editor": ["TipTapEditor", "rich text", "wysiwyg", "markdown input"],
  "markdown/editor-chrome": [
    "TipTapToolbar",
    "TipTapBubbleMenu",
    "TipTapSlashMenu",
    "TipTapMentionMenu",
    "editor toolbar",
  ],
  "markdown/reader": ["Reader", "article", "longform", "toc"],
  "markdown/toc": ["TableOfContents", "outline", "toc", "anchor"],
  "markdown/deck-demo": ["DeckViewer", "slides", "presentation", "marp"],
  "brand/deck-template": ["FitStage", "SLIDES", "pptx", "downloadDeckPptx", "slides template", "zj-brand-deck"],
  "print/print": ["printDocument", "print pipeline", "pdf"],
  "print/print-button": ["PrintButton", "print", "pdf"],
  "print/export-actions": ["ExportActions", "export", "print", "download markdown"],
  "brand/wordmark": ["Wordmark", "logo", "logotype", "masthead"],
  "brand/family-mark": ["FamilyMark", "product logo", "brand mark"],
  "brand/favicons": ["favicon svg", "icon files", "brand assets"],
  "brand/og-card": ["OgCard", "OpenGraph", "og:image", "social card", "twitter card"],
  "brand/theme-glyphs": ["theme-icon", "theme glyph", "sun moon icon", "LanguageToggle"],
  "brand/cli-banner": ["renderCliBanner", "ANSI Shadow", "ascii banner", "CLI", "zj-brand-favicon"],
  "brand/awesome": [
    "Hero",
    "Features",
    "SpotlightCard",
    "LogoMarquee",
    "AgentSkillCard",
    "InstallBanner",
    "landing bricks",
  ],
  "media/monitor-frame": ["MonitorFrame", "MobileSheet", "monitor screen", "browser mirror frame"],
  "media/image-reveal": ["mountImageReveal", "image reveal", "zoom figure", "vanilla"],
  "media/fallback-image": ["FallbackImage", "Image fallback", "broken image", "fallback slot"],
  "media/failed-image": ["FailedImage", "error image", "broken image"],
  "feedback/lightbox": ["LightboxRoot", "Lightbox", "image lightbox", "figure viewer"],
  "media/lightbox-direct": ["Lightbox", "LightboxViewer", "ImageLightbox", "image viewer", "gallery"],
  "virtual-input/virtual-keyboard": ["VirtualKeyboard", "HID", "KVM", "on-screen keyboard"],
  "virtual-input/keycap": ["Keycap", "HID key", "physical key"],
  "virtual-input/touchpad": ["Touchpad", "gesture", "KVM", "trackpad"],
  "virtual-input/modifier-latch": ["useModifierLatch", "modifier", "Shift", "CapsLock", "HID report"],
  "virtual-input/layouts": ["ROWS", "NUMPAD", "keymap", "key layout"],
  "i18n/lab": ["LocaleProvider", "useZjT", "createTranslator", "ZJ_EN", "ZJ_ZH_CN", "i18n", "locale", "ThemeToggle"],
  "i18n/format": ["formatDate", "formatDateISO", "formatClock", "formatDuration", "nameCollator", "sortByName"],
  "ai/think-scroll": ["ThinkPane", "ThinkBlock", "reasoning", "thinking"],
  "ai/chat-spine": ["Composer", "ChatComposer", "ChatMessage", "ChatList", "chat composer"],
  "ai/chat-parts": ["ComposerShell", "SendButton", "Bubble", "ChatComposer"],
  "ai/browse-parts": ["BrowserToolbar", "PageTabs", "SessionMenu", "browser mirror", "agent browser"],
  "feedback/usage-footer": ["UsageFooter", "buildTokenUsageView", "formatTokens", "token usage", "LLM tokens"],
  "data/follow-up": ["FollowUp", "follow-up questions", "suggested prompts"],
  "feedback/signIn": ["SignInDialog", "PasswordSignInDialog", "login", "auth"],
  "crypto/lock-screen": ["LockScreen", "password lock", "unlock screen"],
  "crypto/sealed-demo": ["unlockEnvelope", "unlockCachedEnvelope", "UnlockError", "decrypt", "AES-GCM"],
  "crypto/unlock-submit": ["createUnlockSubmit", "unlock form", "password submit"],
  "scenes/sealed-dossier": ["SealedDossier", "encrypted dossier", "locked"],
  "scenes/entity-card": ["EntityCard", "ProfileCard", "align=start"],
  "feedback/dossier": ["DossierSheetView", "DossierSheet", "resume", "CV"],
  "scenes/polaroid": ["PolaroidCard", "ReceiptCard", "photo card"],
  "scenes/poster-share": ["PosterShareSheet", "poster", "share image"],
  "feedback/share-sheet": ["ShareSheet", "share card", "Web Share API", "QRCode"],
  "feedback/giscus-comments": ["GiscusComments", "giscus", "GitHub Discussions", "comments"],
  "feedback/project-card": ["ProjectCard", "portfolio", "repo card"],
};

export function getRouteTags(routeId: string): readonly string[] {
  return ROUTE_TAGS[routeId] ?? [];
}

export interface DesignTokenHubGroup {
  id: "color" | "phi" | "motion" | "materials" | "fragments" | "paper-css";
  labelKey: StringKey;
  descKey: StringKey;
  routes: readonly string[];
}

/** The 6 Design Token hub sections partitioning all 15 design-token routes. */
export const DESIGN_TOKEN_HUB_GROUPS: readonly DesignTokenHubGroup[] = [
  {
    id: "color",
    labelKey: "hub.colorTitle",
    descKey: "hub.colorDesc",
    routes: ["tokens/palette", "data/token-scales"],
  },
  {
    id: "phi",
    labelKey: "hub.phiTitle",
    descKey: "hub.phiDesc",
    routes: ["tokens/phi", "tokens/spacing"],
  },
  {
    id: "motion",
    labelKey: "hub.motionTitle",
    descKey: "hub.motionDesc",
    routes: ["tokens/motion"],
  },
  {
    id: "materials",
    labelKey: "hub.materialsTitle",
    descKey: "hub.materialsDesc",
    routes: ["paper/materials"],
  },
  {
    id: "fragments",
    labelKey: "hub.fragmentsTitle",
    descKey: "hub.fragmentsDesc",
    routes: ["tokens/fragments", "feedback/chips", "feedback/card-list"],
  },
  {
    id: "paper-css",
    labelKey: "hub.paperCssTitle",
    descKey: "hub.paperCssDesc",
    routes: [
      "paper/photo-frame",
      "paper/ghost-text",
      "paper/marker-strip",
      "paper/film-number",
      "paper/postmark",
      "brand/theme-glyphs",
    ],
  },
];

export interface DirectoryHrefFilters {
  category?: TaskCategoryId | null;
  tier?: PhysicalTier | null;
  role?: NavRole | "all" | null;
  view?: "pages" | "components" | null;
  q?: string | null;
}

/** Build a #/components link for filtered-directory deep links (default params omitted). */
export function buildDirectoryHref(filters: DirectoryHrefFilters = {}): string {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.category) params.set("category", filters.category);
  if (filters.tier) params.set("tier", filters.tier);
  if (filters.role && filters.role !== "component") params.set("role", filters.role);
  if (filters.view && filters.view !== "pages") params.set("view", filters.view);
  const qs = params.toString();
  return qs ? `#/components?${qs}` : "#/components";
}

export const TOTAL_CURATED_ROUTE_COUNT = FLAT_CURATED_ROUTES.length;
