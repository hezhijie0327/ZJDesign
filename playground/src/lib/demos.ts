// The demo registry: every family component / syntax feature is ONE page.
// The route is "#/<groupId>/<demoId>"; the App renders the page header from
// this registry and the demo body from the component reference — demos
// never re-state their own titles.

import { type ComponentType, lazy } from "react";

const demoModules = import.meta.glob<{ [exportName: string]: ComponentType }>("../demos/*.tsx");

/** A demo component loaded on demand: the landing stays a few KB and
 *  every demo file (plus the library surface it drags in -- shiki,
 *  marp, three, ol) rides its own chunk, fetched only when its route
 *  opens.  (Lighthouse mobile demanded this: the eager registry bundled
 *  all 20+ demo modules into one 5.2 MB index.) */
function demo(file: string, exportName: string): ComponentType {
  const loader = demoModules[`../demos/${file}.tsx`];
  if (!loader) {
    throw new Error(`unknown demo module: ${file}`);
  }
  return lazy(async () => ({ default: (await loader())[exportName] as ComponentType }));
}

import type { StringKey } from "./i18n/en.ts";

export interface DemoEntry {
  id: string;
  /** The component / feature name, kept verbatim (EN) */
  title: string;
  /** The localized name (the sidebar, the page header, the prev/next nav) */
  titleKey: StringKey;
  descKey: StringKey;
  component: ComponentType;
}

export interface DemoGroup {
  id: string;
  nameKey: StringKey;
  demos: DemoEntry[];
}

export const GROUPS: DemoGroup[] = [
  {
    id: "actions",
    nameKey: "section.actions",
    demos: [
      {
        id: "button",
        title: "Button",
        titleKey: `demoTitle.actions.button` as StringKey,
        descKey: "demo.actions.button",
        component: demo("actions", "ButtonDemo"),
      },
      {
        id: "icon-button",
        title: "IconButton",
        titleKey: `demoTitle.actions.iconButton` as StringKey,
        descKey: "demo.actions.iconButton",
        component: demo("actions", "IconButtonDemo"),
      },
      {
        id: "segmented",
        title: "Segmented",
        titleKey: `demoTitle.actions.segmented` as StringKey,
        descKey: "demo.actions.segmented",
        component: demo("actions", "SegmentedDemo"),
      },
      {
        id: "switch",
        title: "Switch",
        titleKey: `demoTitle.actions.switch` as StringKey,
        descKey: "demo.actions.switch",
        component: demo("actions", "SwitchDemo"),
      },
      {
        id: "slider",
        title: "Slider",
        titleKey: `demoTitle.actions.slider` as StringKey,
        descKey: "demo.actions.slider",
        component: demo("actions", "SliderDemo"),
      },
      {
        id: "dropdown",
        title: "Dropdown",
        titleKey: `demoTitle.actions.dropdown` as StringKey,
        descKey: "demo.actions.dropdown",
        component: demo("actions", "DropdownDemo"),
      },
      {
        id: "search-box",
        title: "SearchBox",
        titleKey: `demoTitle.actions.searchBox` as StringKey,
        descKey: "demo.actions.searchBox",
        component: demo("actions", "SearchBoxDemo"),
      },
      {
        id: "kbd",
        title: "Kbd",
        titleKey: `demoTitle.actions.kbd` as StringKey,
        descKey: "demo.actions.kbd",
        component: demo("actions", "KbdDemo"),
      },
      {
        id: "copy-button",
        title: "CopyButton",
        titleKey: `demoTitle.actions.copyButton` as StringKey,
        descKey: "demo.actions.copyButton",
        component: demo("actions", "CopyButtonDemo"),
      },
    ],
  },
  {
    id: "display",
    nameKey: "section.display",
    demos: [
      {
        id: "typography",
        title: "Typography",
        titleKey: `demoTitle.display.typography` as StringKey,
        descKey: "demo.display.typography",
        component: demo("display", "TypographyDemo"),
      },
      {
        id: "icon",
        title: "Icon",
        titleKey: `demoTitle.display.icon` as StringKey,
        descKey: "demo.display.icon",
        component: demo("display", "IconDemo"),
      },
      {
        id: "chips",
        title: "Chips & meta",
        titleKey: `demoTitle.display.chips` as StringKey,
        descKey: "demo.display.chips",
        component: demo("display", "ChipsDemo"),
      },
      {
        id: "card-list",
        title: "Card & list",
        titleKey: `demoTitle.display.cardList` as StringKey,
        descKey: "demo.display.cardList",
        component: demo("display", "CardListDemo"),
      },
      {
        id: "cap-list",
        title: "CapList",
        titleKey: `demoTitle.display.capList` as StringKey,
        descKey: "demo.display.capList",
        component: demo("display", "CapListDemo"),
      },
      {
        id: "detail-header",
        title: "DetailHeader",
        titleKey: `demoTitle.display.detailHeader` as StringKey,
        descKey: "demo.display.detailHeader",
        component: demo("display", "DetailHeaderDemo"),
      },
      {
        id: "inline-edit",
        title: "InlineEdit",
        titleKey: `demoTitle.display.inlineEdit` as StringKey,
        descKey: "demo.display.inlineEdit",
        component: demo("display", "InlineEditDemo"),
      },
      {
        id: "grip-dots",
        title: "GripDots",
        titleKey: `demoTitle.display.gripDots` as StringKey,
        descKey: "demo.display.gripDots",
        component: demo("display", "GripDotsDemo"),
      },
      {
        id: "skeleton",
        title: "Skeleton",
        titleKey: `demoTitle.display.skeleton` as StringKey,
        descKey: "demo.display.skeleton",
        component: demo("display", "SkeletonDemo"),
      },
      {
        id: "float-panel",
        title: "FloatPanel",
        titleKey: `demoTitle.display.floatPanel` as StringKey,
        descKey: "demo.display.floatPanel",
        component: demo("display", "FloatPanelDemo"),
      },
      {
        id: "bare-link",
        title: "BareLink",
        titleKey: `demoTitle.display.bareLink` as StringKey,
        descKey: "demo.display.bareLink",
        component: demo("display", "BareLinkDemo"),
      },
      {
        id: "post-nav",
        title: "PostNav",
        descKey: "demo.display.postNav",
        titleKey: `demoTitle.display.postNav` as StringKey,
        component: demo("display", "PostNavDemo"),
      },
      {
        id: "progress-bar",
        title: "ProgressBar",
        descKey: "demo.display.progressBar",
        titleKey: `demoTitle.display.progressBar` as StringKey,
        component: demo("display", "ProgressBarDemo"),
      },
      {
        id: "table",
        title: "Table",
        titleKey: `demoTitle.display.table` as StringKey,
        descKey: "demo.display.table",
        component: demo("display", "TableDemo"),
      },
      {
        id: "sort-header",
        title: "SortHeader",
        descKey: "demo.display.sortHeader",
        titleKey: `demoTitle.display.sortHeader` as StringKey,
        component: demo("display", "SortHeaderDemo"),
      },
      {
        id: "meter",
        title: "Meter",
        titleKey: `demoTitle.display.meter` as StringKey,
        descKey: "demo.display.meter",
        component: demo("display", "MeterDemo"),
      },
      {
        id: "section-heading",
        title: "SectionHeading / EmptyState",
        descKey: "demo.display.sectionHeading",
        titleKey: `demoTitle.display.sectionHeading` as StringKey,
        component: demo("display", "SectionHeadingDemo"),
      },
      {
        id: "project-card",
        title: "ProjectCard",
        descKey: "demo.display.projectCard",
        titleKey: `demoTitle.display.projectCard` as StringKey,
        component: demo("display", "ProjectCardDemo"),
      },
      {
        id: "tabs",
        title: "Tabs",
        titleKey: `demoTitle.display.tabs` as StringKey,
        descKey: "demo.display.tabs",
        component: demo("display", "TabsDemo"),
      },
      {
        id: "settings",
        title: "SettingParts",
        descKey: "demo.display.settings",
        titleKey: `demoTitle.display.settings` as StringKey,
        component: demo("display", "SettingsDemo"),
      },
      {
        id: "auto-grow",
        title: "AutoGrowTextarea",
        descKey: "demo.display.autoGrow",
        titleKey: `demoTitle.display.autoGrow` as StringKey,
        component: demo("display", "AutoGrowDemo"),
      },
      {
        id: "usage-footer",
        title: "UsageFooter",
        descKey: "demo.display.usageFooter",
        titleKey: `demoTitle.display.usageFooter` as StringKey,
        component: demo("display", "UsageFooterDemo"),
      },
      {
        id: "dossier",
        title: "DossierSheet",
        descKey: "demo.display.dossier",
        titleKey: `demoTitle.display.dossier` as StringKey,
        component: demo("dossier", "DossierSheetDemo"),
      },
      {
        id: "map",
        title: "MapShowcase",
        descKey: "demo.display.map",
        titleKey: `demoTitle.display.map` as StringKey,
        component: demo("map", "MapShowcaseDemo"),
      },
      {
        id: "post-list",
        title: "PostList / TagList / Links",
        descKey: "demo.display.postList",
        titleKey: `demoTitle.display.postList` as StringKey,
        component: demo("editorial", "PostListDemo"),
      },
      {
        id: "author-card",
        title: "AuthorCard",
        descKey: "demo.display.authorCard",
        titleKey: `demoTitle.display.authorCard` as StringKey,
        component: demo("editorial", "AuthorCardDemo"),
      },
      {
        id: "not-found",
        title: "NotFound",
        descKey: "demo.display.notFound",
        titleKey: `demoTitle.display.notFound` as StringKey,
        component: demo("editorial", "NotFoundDemo"),
      },
      {
        id: "giscus-comments",
        title: "GiscusComments",
        descKey: "demo.display.giscusComments",
        titleKey: `demoTitle.display.giscusComments` as StringKey,
        component: demo("editorial", "GiscusCommentsDemo"),
      },
    ],
  },
  {
    id: "charts",
    nameKey: "section.charts",
    demos: [
      {
        id: "stat-card",
        title: "StatCard",
        titleKey: `demoTitle.charts.statCard` as StringKey,
        descKey: "demo.charts.statCard",
        component: demo("charts", "StatCardDemo"),
      },
      {
        id: "sparkline",
        title: "Sparkline",
        titleKey: `demoTitle.charts.sparkline` as StringKey,
        descKey: "demo.charts.sparkline",
        component: demo("charts", "SparklineDemo"),
      },
      {
        id: "area-chart",
        title: "AreaChart",
        titleKey: `demoTitle.charts.areaChart` as StringKey,
        descKey: "demo.charts.areaChart",
        component: demo("charts", "AreaChartDemo"),
      },
      {
        id: "bar-list",
        title: "BarList",
        titleKey: `demoTitle.charts.barList` as StringKey,
        descKey: "demo.charts.barList",
        component: demo("charts", "BarListDemo"),
      },
      {
        id: "donut-chart",
        title: "DonutChart",
        titleKey: `demoTitle.charts.donutChart` as StringKey,
        descKey: "demo.charts.donutChart",
        component: demo("charts", "DonutChartDemo"),
      },
      {
        id: "pie-chart",
        title: "PieChart",
        titleKey: `demoTitle.charts.pieChart` as StringKey,
        descKey: "demo.charts.pieChart",
        component: demo("charts", "PieChartDemo"),
      },
      {
        id: "segment-line",
        title: "SegmentLine",
        descKey: "demo.charts.segmentLine",
        titleKey: `demoTitle.charts.segmentLine` as StringKey,
        component: demo("charts", "SegmentLineDemo"),
      },
      {
        id: "range-line",
        title: "RangeLine",
        titleKey: `demoTitle.charts.rangeLine` as StringKey,
        descKey: "demo.charts.rangeLine",
        component: demo("charts", "RangeLineDemo"),
      },
    ],
  },
  {
    id: "paper",
    nameKey: "section.paper",
    demos: [
      {
        id: "tape",
        title: "Tape",
        titleKey: `demoTitle.paper.tape` as StringKey,
        descKey: "demo.paper.tape",
        component: demo("paper", "TapeDemo"),
      },
      {
        id: "paper-strip",
        title: "paper-strip",
        titleKey: `demoTitle.paper.strip` as StringKey,
        descKey: "demo.paper.strip",
        component: demo("paper", "PaperStripDemo"),
      },
      {
        id: "paper-note",
        title: "paper-note",
        titleKey: `demoTitle.paper.note` as StringKey,
        descKey: "demo.paper.note",
        component: demo("paper", "PaperNoteDemo"),
      },
      {
        id: "photo-frame",
        title: "photo-frame",
        descKey: "demo.paper.photoFrame",
        titleKey: `demoTitle.paper.photoFrame` as StringKey,
        component: demo("paper", "PhotoFrameDemo"),
      },
      {
        id: "ghost-text",
        title: "hollow-text",
        titleKey: `demoTitle.paper.ghost` as StringKey,
        descKey: "demo.paper.ghost",
        component: demo("paper", "GhostTextDemo"),
      },
      {
        id: "marker-strip",
        title: "marker-strip",
        descKey: "demo.paper.marker",
        titleKey: `demoTitle.paper.marker` as StringKey,
        component: demo("paper", "MarkerStripDemo"),
      },
      {
        id: "film-number",
        title: "film-number",
        descKey: "demo.paper.film",
        titleKey: `demoTitle.paper.film` as StringKey,
        component: demo("paper", "FilmNumberDemo"),
      },
      {
        id: "postmark",
        title: "paper-postmark",
        titleKey: `demoTitle.paper.postmark` as StringKey,
        descKey: "demo.paper.postmark",
        component: demo("paper", "PostmarkDemo"),
      },
      {
        id: "note-sheet",
        title: "Note sheet",
        titleKey: `demoTitle.paper.noteSheet` as StringKey,
        descKey: "demo.paper.noteSheet",
        component: demo("paper", "NoteSheetDemo"),
      },
      {
        id: "tape-physics",
        title: "Tape physics",
        titleKey: `demoTitle.paper.tapePhysics` as StringKey,
        descKey: "demo.paper.tapePhysics",
        component: demo("paper", "TapePhysicsDemo"),
      },
    ],
  },
  {
    id: "overlay",
    nameKey: "section.overlay",
    demos: [
      {
        id: "modal",
        title: "Modal",
        titleKey: `demoTitle.overlay.modal` as StringKey,
        descKey: "demo.overlay.modal",
        component: demo("overlay", "ModalDemo"),
      },
      {
        id: "popover",
        title: "Popover",
        titleKey: `demoTitle.overlay.popover` as StringKey,
        descKey: "demo.overlay.popover",
        component: demo("overlay", "PopoverDemo"),
      },
      {
        id: "collapse",
        title: "Collapse",
        titleKey: `demoTitle.overlay.collapse` as StringKey,
        descKey: "demo.overlay.collapse",
        component: demo("overlay", "CollapseDemo"),
      },
      {
        id: "mobile-menu",
        title: "Mobile menu",
        descKey: "demo.overlay.mobileMenu",
        titleKey: `demoTitle.overlay.mobileMenu` as StringKey,
        component: demo("overlay", "MobileMenuDemo"),
      },
      {
        id: "alert",
        title: "Alert",
        titleKey: `demoTitle.overlay.alert` as StringKey,
        descKey: "demo.overlay.alert",
        component: demo("overlay", "AlertDemo"),
      },
      {
        id: "toast",
        title: "Toaster",
        titleKey: `demoTitle.overlay.toast` as StringKey,
        descKey: "demo.overlay.toast",
        component: demo("overlay", "ToastDemo"),
      },
      {
        id: "lightbox",
        title: "Lightbox",
        titleKey: `demoTitle.overlay.lightbox` as StringKey,
        descKey: "demo.overlay.lightbox",
        component: demo("overlay", "LightboxDemo"),
      },
      {
        id: "status-row",
        title: "Status rows",
        titleKey: `demoTitle.overlay.statusRow` as StringKey,
        descKey: "demo.overlay.statusRow",
        component: demo("overlay", "StatusRowDemo"),
      },
      {
        id: "clamp-reveal",
        title: "ClampReveal",
        descKey: "demo.overlay.clampReveal",
        titleKey: `demoTitle.overlay.clampReveal` as StringKey,
        component: demo("overlay", "ClampRevealDemo"),
      },
      {
        id: "drawer",
        title: "Drawer",
        titleKey: `demoTitle.overlay.drawer` as StringKey,
        descKey: "demo.overlay.drawer",
        component: demo("overlay", "DrawerDemo"),
      },
      {
        id: "command-palette",
        title: "CommandPalette",
        titleKey: `demoTitle.overlay.commandPalette` as StringKey,
        descKey: "demo.overlay.commandPalette",
        component: demo("editorial", "CommandPaletteDemo"),
      },
    ],
  },
  {
    id: "markdown",
    nameKey: "section.markdown",
    demos: [
      {
        id: "markdown",
        title: "Markdown",
        titleKey: `demoTitle.markdown.markdown` as StringKey,
        descKey: "demo.markdown.markdown",
        component: demo("markdown", "MarkdownDemo"),
      },
      {
        id: "inline",
        title: "Inline & emphasis",
        titleKey: `demoTitle.markdown.inline` as StringKey,
        descKey: "demo.markdown.inline",
        component: demo("markdown", "InlineDemo"),
      },
      {
        id: "headings",
        title: "Headings & anchors",
        descKey: "demo.markdown.headings",
        titleKey: `demoTitle.markdown.headings` as StringKey,
        component: demo("markdown", "HeadingsDemo"),
      },
      {
        id: "lists",
        title: "Quotes, lists, links",
        titleKey: `demoTitle.markdown.lists` as StringKey,
        descKey: "demo.markdown.lists",
        component: demo("markdown", "ListsDemo"),
      },
      {
        id: "tables",
        title: "Tables & extensions",
        titleKey: `demoTitle.markdown.tables` as StringKey,
        descKey: "demo.markdown.tables",
        component: demo("markdown", "TablesDemo"),
      },
      {
        id: "code",
        title: "Code blocks",
        titleKey: `demoTitle.markdown.code` as StringKey,
        descKey: "demo.markdown.code",
        component: demo("markdown", "CodeDemo"),
      },
      {
        id: "callout",
        title: "Callouts",
        titleKey: `demoTitle.markdown.callout` as StringKey,
        descKey: "demo.markdown.callout",
        component: demo("markdown", "CalloutDemo"),
      },
      {
        id: "details",
        title: "Details & footnotes",
        descKey: "demo.markdown.details",
        titleKey: `demoTitle.markdown.details` as StringKey,
        component: demo("markdown", "DetailsDemo"),
      },
      {
        id: "math",
        title: "Math (KaTeX)",
        titleKey: `demoTitle.markdown.math` as StringKey,
        descKey: "demo.markdown.math",
        component: demo("markdown", "MathDemo"),
      },
      {
        id: "mermaid",
        title: "Mermaid gallery",
        titleKey: `demoTitle.markdown.mermaid` as StringKey,
        descKey: "demo.markdown.mermaid",
        component: demo("markdown", "MermaidDemo"),
      },
      {
        id: "app-fences",
        title: "App-side fences",
        descKey: "demo.markdown.appFences",
        titleKey: `demoTitle.markdown.appFences` as StringKey,
        component: demo("markdown", "AppFencesDemo"),
      },
      {
        id: "images",
        title: "Images & lightbox",
        titleKey: `demoTitle.markdown.images` as StringKey,
        descKey: "demo.markdown.images",
        component: demo("markdown", "ImagesDemo"),
      },
      {
        id: "streamdown",
        title: "Streamdown",
        descKey: "demo.markdown.streamdown",
        titleKey: `demoTitle.markdown.streamdown` as StringKey,
        component: demo("markdown", "StreamdownDemo"),
      },
      {
        id: "editor",
        title: "MarkdownEditor",
        descKey: "demo.markdown.editor",
        titleKey: `demoTitle.markdown.editor` as StringKey,
        component: demo("markdown", "EditorDemo"),
      },
      {
        id: "deck-demo",
        title: "Deck demo",
        titleKey: `demoTitle.markdown.deck-demo` as StringKey,
        descKey: "demo.markdown.deckDemo",
        component: demo("deck-page", "DeckDemo"),
      },
      {
        id: "reader",
        title: "Reader & TOC",
        titleKey: `demoTitle.markdown.reader` as StringKey,
        descKey: "demo.markdown.reader",
        component: demo("markdown", "ReaderDemo"),
      },
      {
        id: "toc",
        title: "TableOfContents",
        titleKey: `demoTitle.markdown.toc` as StringKey,
        descKey: "demo.markdown.toc",
        component: demo("markdown", "TocDemo"),
      },
      {
        id: "prose",
        title: "Prose",
        titleKey: `demoTitle.markdown.prose` as StringKey,
        descKey: "demo.markdown.prose",
        component: demo("editorial", "ProseDemo"),
      },
    ],
  },
  {
    id: "chat",
    nameKey: "section.chat",
    demos: [
      {
        id: "chat-spine",
        title: "Chat spine",
        descKey: "demo.chat.spine",
        titleKey: `demoTitle.chat.spine` as StringKey,
        component: demo("chat", "ChatDemo"),
      },
    ],
  },
  {
    id: "ai",
    nameKey: "section.ai",
    demos: [
      {
        id: "overview",
        title: "Overview card",
        titleKey: `demoTitle.ai.overview` as StringKey,
        descKey: "demo.ai.overview",
        component: demo("ai", "AiOverviewDemo"),
      },
      {
        id: "decisions",
        title: "DecisionsCard",
        titleKey: `demoTitle.ai.decisions` as StringKey,
        descKey: "demo.ai.decisions",
        component: demo("ai", "DecisionsCardDemo"),
      },
      {
        id: "run-footer",
        title: "Run footer",
        titleKey: `demoTitle.ai.runFooter` as StringKey,
        descKey: "demo.ai.runFooter",
        component: demo("ai", "AiRunFooterDemo"),
      },
      {
        id: "think-scroll",
        title: "Think scroll",
        titleKey: `demoTitle.ai.thinkScroll` as StringKey,
        descKey: "demo.ai.thinkScroll",
        component: demo("ai", "ThinkScrollDemo"),
      },
      {
        id: "call-row",
        title: "Call row",
        titleKey: `demoTitle.ai.callRow` as StringKey,
        descKey: "demo.ai.callRow",
        component: demo("ai", "AiCallRowDemo"),
      },
      {
        id: "run-header",
        title: "Run header",
        titleKey: `demoTitle.ai.runHeader` as StringKey,
        descKey: "demo.ai.runHeader",
        component: demo("run", "RunHeaderDemo"),
      },
      {
        id: "ping-dot",
        title: "Ping dot",
        titleKey: `demoTitle.ai.pingDot` as StringKey,
        descKey: "demo.ai.pingDot",
        component: demo("run", "PingDotDemo"),
      },
      {
        id: "debug-pane",
        title: "Debug pane",
        titleKey: `demoTitle.ai.debugPane` as StringKey,
        descKey: "demo.ai.debugPane",
        component: demo("run", "DebugPaneDemo"),
      },
      {
        id: "sources",
        title: "Sources rail",
        titleKey: `demoTitle.ai.sources` as StringKey,
        descKey: "demo.ai.sources",
        component: demo("ai", "AiSourcesDemo"),
      },
    ],
  },
  {
    id: "results",
    nameKey: "section.results",
    demos: [
      {
        id: "row",
        title: "Result rows",
        titleKey: `demoTitle.results.row` as StringKey,
        descKey: "demo.results.row",
        component: demo("results", "ResultsRowDemo"),
      },
      {
        id: "cards",
        title: "Result cards",
        titleKey: `demoTitle.results.cards` as StringKey,
        descKey: "demo.results.cards",
        component: demo("results", "ResultCardsDemo"),
      },
      {
        id: "infobox",
        title: "Infobox",
        titleKey: `demoTitle.results.infobox` as StringKey,
        descKey: "demo.results.infobox",
        component: demo("results", "InfoboxDemo"),
      },
      {
        id: "answers",
        title: "Answers",
        titleKey: `demoTitle.results.answers` as StringKey,
        descKey: "demo.results.answers",
        component: demo("results", "AnswersDemo"),
      },
      {
        id: "sidebar",
        title: "Sidebar & debug",
        titleKey: `demoTitle.results.sidebar` as StringKey,
        descKey: "demo.results.sidebar",
        component: demo("results", "ResultsSidebarDemo"),
      },
      {
        id: "image-grid",
        title: "Image grid",
        titleKey: `demoTitle.results.imageGrid` as StringKey,
        descKey: "demo.results.imageGrid",
        component: demo("results", "ResultsImageGridDemo"),
      },
    ],
  },
  {
    id: "media",
    nameKey: "section.media",
    demos: [
      {
        id: "audio",
        title: "AudioPlayer",
        titleKey: `demoTitle.media.audio` as StringKey,
        descKey: "demo.media.audio",
        component: demo("media", "AudioPlayerDemo"),
      },
      {
        id: "video",
        title: "VideoPlayer",
        titleKey: `demoTitle.media.video` as StringKey,
        descKey: "demo.media.video",
        component: demo("media", "VideoPlayerDemo"),
      },
      {
        id: "embed",
        title: "MediaEmbed",
        descKey: "demo.media.embed",
        titleKey: `demoTitle.media.embed` as StringKey,
        component: demo("media", "MediaEmbedDemo"),
      },
      {
        id: "media-tile",
        title: "MediaTile",
        titleKey: `demoTitle.media.mediaTile` as StringKey,
        descKey: "demo.media.mediaTile",
        component: demo("media", "MediaTileDemo"),
      },
      {
        id: "camera",
        title: "CameraPreview",
        descKey: "demo.media.camera",
        titleKey: `demoTitle.media.camera` as StringKey,
        component: demo("media", "CameraPreviewDemo"),
      },
      {
        id: "fallback-image",
        title: "FallbackImage",
        titleKey: `demoTitle.media.fallbackImage` as StringKey,
        descKey: "demo.media.fallbackImage",
        component: demo("media", "FallbackImageDemo"),
      },
      {
        id: "progressive-image",
        title: "ProgressiveImage",
        titleKey: `demoTitle.media.progressiveImage` as StringKey,
        descKey: "demo.media.progressiveImage",
        component: demo("media", "ProgressiveImageDemo"),
      },
      {
        id: "image-reveal",
        title: "Image reveal",
        titleKey: `demoTitle.media.imageReveal` as StringKey,
        descKey: "demo.media.imageReveal",
        component: demo("media", "ImageRevealDemo"),
      },
      {
        id: "failed-image",
        title: "FailedImage",
        descKey: "demo.media.failedImage",
        titleKey: `demoTitle.media.failedImage` as StringKey,
        component: demo("editorial", "FailedImageDemo"),
      },
    ],
  },
  {
    id: "layout",
    nameKey: "section.layout",
    demos: [
      {
        id: "site-nav",
        title: "SiteNav",
        descKey: "demo.layout.siteNav",
        titleKey: `demoTitle.layout.siteNav` as StringKey,
        component: demo("editorial", "SiteNavDemo"),
      },
      {
        id: "story-bar",
        title: "StoryBar",
        descKey: "demo.layout.storyBar",
        titleKey: `demoTitle.layout.storyBar` as StringKey,
        component: demo("editorial", "StoryBarDemo"),
      },
      {
        id: "back-to-top",
        title: "BackToTop",
        descKey: "demo.layout.backToTop",
        titleKey: `demoTitle.layout.backToTop` as StringKey,
        component: demo("layout", "BackToTopDemo"),
      },
      {
        id: "footer",
        title: "Footer",
        descKey: "demo.layout.footer",
        titleKey: `demoTitle.layout.footer` as StringKey,
        component: demo("layout", "FooterDemo"),
      },
    ],
  },
  {
    id: "print",
    nameKey: "section.print",
    demos: [
      {
        id: "print",
        title: "printDocument",
        titleKey: `demoTitle.print.print` as StringKey,
        descKey: "demo.print.print",
        component: demo("print", "PrintDemo"),
      },
      {
        id: "print-button",
        title: "PrintButton",
        titleKey: `demoTitle.print.printButton` as StringKey,
        descKey: "demo.print.printButton",
        component: demo("print", "PrintButtonDemo"),
      },
      {
        id: "export-actions",
        title: "ExportActions",
        titleKey: `demoTitle.print.exportActions` as StringKey,
        descKey: "demo.print.exportActions",
        component: demo("print", "ExportActionsDemo"),
      },
    ],
  },
  {
    id: "virtual-input",
    nameKey: "section.virtualInput",
    demos: [
      {
        id: "virtual-keyboard",
        title: "VirtualKeyboard",
        descKey: "demo.virtualInput.keyboard",
        titleKey: `demoTitle.virtualInput.keyboard` as StringKey,
        component: demo("virtual-input", "VirtualKeyboardDemo"),
      },
      {
        id: "keycap",
        title: "Keycap",
        titleKey: `demoTitle.virtualInput.keycap` as StringKey,
        descKey: "demo.virtualInput.keycap",
        component: demo("virtual-input", "KeycapDemo"),
      },
      {
        id: "layouts",
        title: "Keyboard layouts",
        titleKey: `demoTitle.virtualInput.layouts` as StringKey,
        descKey: "demo.virtualInput.layouts",
        component: demo("virtual-input", "KeyboardLayoutsDemo"),
      },
      {
        id: "modifier-latch",
        title: "Modifier latch",
        titleKey: `demoTitle.virtualInput.modifierLatch` as StringKey,
        descKey: "demo.virtualInput.modifierLatch",
        component: demo("virtual-input", "ModifierLatchDemo"),
      },
      {
        id: "touchpad",
        title: "Touchpad",
        descKey: "demo.virtualInput.touchpad",
        titleKey: `demoTitle.virtualInput.touchpad` as StringKey,
        component: demo("virtual-input", "TouchpadDemo"),
      },
    ],
  },
  {
    id: "tokens",
    nameKey: "section.tokens",
    demos: [
      {
        id: "palette",
        title: "Palette",
        titleKey: `demoTitle.tokens.palette` as StringKey,
        descKey: "demo.tokens.palette",
        component: demo("tokens", "PaletteDemo"),
      },
      {
        id: "spacing",
        title: "Spacing",
        titleKey: `demoTitle.tokens.spacing` as StringKey,
        descKey: "demo.tokens.spacing",
        component: demo("tokens", "SpacingDemo"),
      },
      {
        id: "motion",
        title: "Motion",
        titleKey: `demoTitle.tokens.motion` as StringKey,
        descKey: "demo.tokens.motion",
        component: demo("tokens", "MotionDemo"),
      },
    ],
  },
  {
    id: "crypto",
    nameKey: "section.crypto",
    demos: [
      {
        id: "sealed-demo",
        title: "Sealed content",
        titleKey: `demoTitle.crypto.sealed-demo` as StringKey,
        descKey: "demo.crypto.sealed",
        component: demo("crypto-page", "CryptoDemo"),
      },
      {
        id: "lock-screen",
        title: "LockScreen",
        titleKey: `demoTitle.crypto.lockScreen` as StringKey,
        descKey: "demo.crypto.lockScreen",
        component: demo("editorial", "LockScreenDemo"),
      },
      {
        id: "unlock-submit",
        title: "Unlock submit",
        titleKey: `demoTitle.crypto.unlockSubmit` as StringKey,
        descKey: "demo.crypto.unlockSubmit",
        component: demo("crypto-page", "UnlockSubmitDemo"),
      },
    ],
  },
  {
    id: "brand",
    nameKey: "section.brand",
    demos: [
      {
        id: "wordmark",
        title: "Wordmark",
        titleKey: `demoTitle.brand.wordmark` as StringKey,
        descKey: "demo.brand.wordmark",
        component: demo("brand", "WordmarkDemo"),
      },
      {
        id: "og-card",
        title: "OgCard",
        titleKey: `demoTitle.brand.ogCard` as StringKey,
        descKey: "demo.brand.ogCard",
        component: demo("brand", "OgCardDemo"),
      },
      {
        id: "family-mark",
        title: "FamilyMark",
        descKey: "demo.brand.familyMark",
        titleKey: `demoTitle.brand.familyMark` as StringKey,
        component: demo("brand", "FamilyMarkDemo"),
      },
      {
        id: "theme-glyphs",
        title: "Theme glyphs",
        descKey: "demo.brand.themeGlyphs",
        titleKey: `demoTitle.brand.themeGlyphs` as StringKey,
        component: demo("brand", "ThemeGlyphsDemo"),
      },
      {
        id: "scroll-to",
        title: "ScrollTo",
        titleKey: `demoTitle.brand.scrollTo` as StringKey,
        descKey: "demo.brand.scrollTo",
        component: demo("brand", "ScrollToDemo"),
      },
      {
        id: "favicons",
        title: "Favicons",
        titleKey: `demoTitle.brand.favicons` as StringKey,
        descKey: "demo.brand.favicons",
        component: demo("brand", "FaviconsDemo"),
      },
    ],
  },
];

export interface DemoRoute {
  group: DemoGroup;
  entry: DemoEntry;
}

/** Parse "#/<groupId>/<demoId>" — null means the index page. */
export function resolveRoute(route: string): DemoRoute | null {
  const [groupId, demoId] = route.split("/");
  const group = GROUPS.find((g) => g.id === groupId);
  const entry = group?.demos.find((d) => d.id === demoId);
  return group && entry ? { group, entry } : null;
}
