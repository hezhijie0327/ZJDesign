// The demo registry: every family component / syntax feature is ONE page.
// The route is "#/<groupId>/<demoId>"; the App renders the page header from
// this registry and the demo body from the component reference — demos
// never re-state their own titles.

import type { ComponentType } from "react";
import * as actions from "../demos/actions.tsx";
import * as brand from "../demos/brand.tsx";
import * as charts from "../demos/charts.tsx";
import * as display from "../demos/display.tsx";
import * as markdown from "../demos/markdown.tsx";
import * as media from "../demos/media.tsx";
import * as overlay from "../demos/overlay.tsx";
import * as paper from "../demos/paper.tsx";
import * as tokens from "../demos/tokens.tsx";
import type { StringKey } from "./i18n/en.ts";

export interface DemoEntry {
  id: string;
  /** The component / feature name, kept verbatim (EN) */
  title: string;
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
      { id: "button", title: "Button", descKey: "demo.actions.button", component: actions.ButtonDemo },
      { id: "icon-button", title: "IconButton", descKey: "demo.actions.iconButton", component: actions.IconButtonDemo },
      { id: "segmented", title: "Segmented", descKey: "demo.actions.segmented", component: actions.SegmentedDemo },
      { id: "switch", title: "Switch", descKey: "demo.actions.switch", component: actions.SwitchDemo },
      { id: "slider", title: "Slider", descKey: "demo.actions.slider", component: actions.SliderDemo },
      { id: "dropdown", title: "Dropdown", descKey: "demo.actions.dropdown", component: actions.DropdownDemo },
      { id: "search-box", title: "SearchBox", descKey: "demo.actions.searchBox", component: actions.SearchBoxDemo },
      { id: "kbd", title: "Kbd", descKey: "demo.actions.kbd", component: actions.KbdDemo },
      { id: "copy-button", title: "CopyButton", descKey: "demo.actions.copyButton", component: actions.CopyButtonDemo },
    ],
  },
  {
    id: "display",
    nameKey: "section.display",
    demos: [
      { id: "typography", title: "Typography", descKey: "demo.display.typography", component: display.TypographyDemo },
      { id: "icon", title: "Icon", descKey: "demo.display.icon", component: display.IconDemo },
      { id: "chips", title: "Chips & meta", descKey: "demo.display.chips", component: display.ChipsDemo },
      { id: "card-list", title: "Card & list", descKey: "demo.display.cardList", component: display.CardListDemo },
      {
        id: "post-nav",
        title: "PostNav",
        descKey: "demo.display.postNav",
        component: display.PostNavDemo,
      },
      {
        id: "progress-bar",
        title: "ProgressBar",
        descKey: "demo.display.progressBar",
        component: display.ProgressBarDemo,
      },
      { id: "table", title: "Table", descKey: "demo.display.table", component: display.TableDemo },
      {
        id: "sort-header",
        title: "SortHeader",
        descKey: "demo.display.sortHeader",
        component: display.SortHeaderDemo,
      },
      { id: "meter", title: "Meter", descKey: "demo.display.meter", component: display.MeterDemo },
      {
        id: "section-heading",
        title: "SectionHeading / EmptyState",
        descKey: "demo.display.sectionHeading",
        component: display.SectionHeadingDemo,
      },
      {
        id: "project-card",
        title: "ProjectCard",
        descKey: "demo.display.projectCard",
        component: display.ProjectCardDemo,
      },
      { id: "tabs", title: "Tabs", descKey: "demo.display.tabs", component: display.TabsDemo },
      {
        id: "settings",
        title: "SettingParts",
        descKey: "demo.display.settings",
        component: display.SettingsDemo,
      },
      {
        id: "auto-grow",
        title: "AutoGrowTextarea",
        descKey: "demo.display.autoGrow",
        component: display.AutoGrowDemo,
      },
    ],
  },
  {
    id: "charts",
    nameKey: "section.charts",
    demos: [
      { id: "stat-card", title: "StatCard", descKey: "demo.charts.statCard", component: charts.StatCardDemo },
      { id: "sparkline", title: "Sparkline", descKey: "demo.charts.sparkline", component: charts.SparklineDemo },
      { id: "area-chart", title: "AreaChart", descKey: "demo.charts.areaChart", component: charts.AreaChartDemo },
      { id: "bar-list", title: "BarList", descKey: "demo.charts.barList", component: charts.BarListDemo },
      { id: "donut-chart", title: "DonutChart", descKey: "demo.charts.donutChart", component: charts.DonutChartDemo },
      { id: "pie-chart", title: "PieChart", descKey: "demo.charts.pieChart", component: charts.PieChartDemo },
      {
        id: "segment-line",
        title: "SegmentLine",
        descKey: "demo.charts.segmentLine",
        component: charts.SegmentLineDemo,
      },
      { id: "range-line", title: "RangeLine", descKey: "demo.charts.rangeLine", component: charts.RangeLineDemo },
    ],
  },
  {
    id: "paper",
    nameKey: "section.paper",
    demos: [
      { id: "tape", title: "Tape", descKey: "demo.paper.tape", component: paper.TapeDemo },
      { id: "paper-strip", title: "paper-strip", descKey: "demo.paper.strip", component: paper.PaperStripDemo },
      { id: "paper-note", title: "paper-note", descKey: "demo.paper.note", component: paper.PaperNoteDemo },
      {
        id: "photo-frame",
        title: "photo-frame",
        descKey: "demo.paper.photoFrame",
        component: paper.PhotoFrameDemo,
      },
      { id: "ghost-text", title: "hollow-text", descKey: "demo.paper.ghost", component: paper.GhostTextDemo },
      {
        id: "marker-strip",
        title: "marker-strip",
        descKey: "demo.paper.marker",
        component: paper.MarkerStripDemo,
      },
      {
        id: "film-number",
        title: "film-number",
        descKey: "demo.paper.film",
        component: paper.FilmNumberDemo,
      },
      { id: "postmark", title: "paper-postmark", descKey: "demo.paper.postmark", component: paper.PostmarkDemo },
    ],
  },
  {
    id: "overlay",
    nameKey: "section.overlay",
    demos: [
      { id: "modal", title: "Modal", descKey: "demo.overlay.modal", component: overlay.ModalDemo },
      { id: "popover", title: "Popover", descKey: "demo.overlay.popover", component: overlay.PopoverDemo },
      { id: "collapse", title: "Collapse", descKey: "demo.overlay.collapse", component: overlay.CollapseDemo },
      {
        id: "mobile-menu",
        title: "Mobile menu",
        descKey: "demo.overlay.mobileMenu",
        component: overlay.MobileMenuDemo,
      },
      { id: "alert", title: "Alert", descKey: "demo.overlay.alert", component: overlay.AlertDemo },
      { id: "toast", title: "Toaster", descKey: "demo.overlay.toast", component: overlay.ToastDemo },
      { id: "lightbox", title: "Lightbox", descKey: "demo.overlay.lightbox", component: overlay.LightboxDemo },
      {
        id: "clamp-reveal",
        title: "ClampReveal",
        descKey: "demo.overlay.clampReveal",
        component: overlay.ClampRevealDemo,
      },
      { id: "drawer", title: "Drawer", descKey: "demo.overlay.drawer", component: overlay.DrawerDemo },
    ],
  },
  {
    id: "markdown",
    nameKey: "section.markdown",
    demos: [
      { id: "markdown", title: "Markdown", descKey: "demo.markdown.markdown", component: markdown.MarkdownDemo },
      { id: "inline", title: "Inline & emphasis", descKey: "demo.markdown.inline", component: markdown.InlineDemo },
      {
        id: "headings",
        title: "Headings & anchors",
        descKey: "demo.markdown.headings",
        component: markdown.HeadingsDemo,
      },
      { id: "lists", title: "Quotes, lists, links", descKey: "demo.markdown.lists", component: markdown.ListsDemo },
      { id: "tables", title: "Tables & extensions", descKey: "demo.markdown.tables", component: markdown.TablesDemo },
      { id: "code", title: "Code blocks", descKey: "demo.markdown.code", component: markdown.CodeDemo },
      { id: "callout", title: "Callouts", descKey: "demo.markdown.callout", component: markdown.CalloutDemo },
      {
        id: "details",
        title: "Details & footnotes",
        descKey: "demo.markdown.details",
        component: markdown.DetailsDemo,
      },
      { id: "math", title: "Math (KaTeX)", descKey: "demo.markdown.math", component: markdown.MathDemo },
      { id: "mermaid", title: "Mermaid gallery", descKey: "demo.markdown.mermaid", component: markdown.MermaidDemo },
      {
        id: "app-fences",
        title: "App-side fences",
        descKey: "demo.markdown.appFences",
        component: markdown.AppFencesDemo,
      },
      { id: "images", title: "Images & lightbox", descKey: "demo.markdown.images", component: markdown.ImagesDemo },
      {
        id: "streamdown",
        title: "Streamdown",
        descKey: "demo.markdown.streamdown",
        component: markdown.StreamdownDemo,
      },
      {
        id: "editor",
        title: "MarkdownEditor",
        descKey: "demo.markdown.editor",
        component: markdown.EditorDemo,
      },
      { id: "reader", title: "Reader & TOC", descKey: "demo.markdown.reader", component: markdown.ReaderDemo },
      { id: "toc", title: "TableOfContents", descKey: "demo.markdown.toc", component: markdown.TocDemo },
    ],
  },
  {
    id: "media",
    nameKey: "section.media",
    demos: [
      { id: "audio", title: "AudioPlayer", descKey: "demo.media.audio", component: media.AudioPlayerDemo },
      { id: "video", title: "VideoPlayer", descKey: "demo.media.video", component: media.VideoPlayerDemo },
      { id: "embed", title: "MediaEmbed", descKey: "demo.media.embed", component: media.MediaEmbedDemo },
    ],
  },
  {
    id: "tokens",
    nameKey: "section.tokens",
    demos: [
      { id: "palette", title: "Palette", descKey: "demo.tokens.palette", component: tokens.PaletteDemo },
      { id: "spacing", title: "Spacing", descKey: "demo.tokens.spacing", component: tokens.SpacingDemo },
      { id: "motion", title: "Motion", descKey: "demo.tokens.motion", component: tokens.MotionDemo },
    ],
  },
  {
    id: "brand",
    nameKey: "section.brand",
    demos: [
      { id: "wordmark", title: "Wordmark", descKey: "demo.brand.wordmark", component: brand.WordmarkDemo },
      {
        id: "family-mark",
        title: "FamilyMark",
        descKey: "demo.brand.familyMark",
        component: brand.FamilyMarkDemo,
      },
      {
        id: "theme-glyphs",
        title: "Theme glyphs",
        descKey: "demo.brand.themeGlyphs",
        component: brand.ThemeGlyphsDemo,
      },
      { id: "scroll-to", title: "ScrollTo", descKey: "demo.brand.scrollTo", component: brand.ScrollToDemo },
      { id: "favicons", title: "Favicons", descKey: "demo.brand.favicons", component: brand.FaviconsDemo },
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
