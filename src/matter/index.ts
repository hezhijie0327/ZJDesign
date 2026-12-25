/** matter tier of the component tree — re-exported through
 *  components/index.ts (the compatibility barrel behind the package's
 *  main entry). */
export {
  AgendaCard,
  type AgendaCardProps,
  type AgendaSlot,
  EntityCard,
  type EntityCardProps,
  GuideCard,
  type GuideCardProps,
} from "./AgendaCard/index.ts";
export { AuthorCard, type AuthorCardProps } from "./AuthorCard/index.ts";
export {
  AgentSkillCard,
  BentoGrid,
  CodeShowcase,
  FeatureGrid,
  Features,
  GridBackground,
  Hero,
  InstallBanner,
  LogoMarquee,
  SpotlightCard,
} from "./Awesome/index.ts";
export {
  AccuracyBarChart,
  type AccuracyBarChartProps,
  AreaChart,
  type AreaChartProps,
  BarChart,
  type BarChartProps,
  BarList,
  type BarListProps,
  type BarSeries,
  BenchmarkColumnChart,
  type BenchmarkColumnChartProps,
  type BenchmarkEntry,
  BenchmarkRankingChart,
  type BenchmarkRankingChartProps,
  BenchmarkScatterChart,
  type BenchmarkScatterChartProps,
  type Candle,
  CandlestickChart,
  type CandlestickChartProps,
  CHART_SERIES,
  ChartFrame,
  type ChartFrameProps,
  ComposedChart,
  type ComposedChartProps,
  DataBars,
  type DataBarsProps,
  DonutChart,
  type DonutChartProps,
  FunnelChart,
  type FunnelChartProps,
  type FunnelStage,
  GaugeChart,
  type GaugeChartProps,
  HeatmapChart,
  type HeatmapChartProps,
  Legend,
  type LegendProps,
  LineChart,
  type LineChartProps,
  type LineSeries,
  makeChartScale,
  PieChart,
  type PieChartProps,
  RadarChart,
  type RadarChartProps,
  type RadarSeries,
  RangeLine,
  type RangeLineProps,
  SankeyChart,
  type SankeyChartProps,
  type SankeyFlow,
  ScatterChart,
  type ScatterChartProps,
  type ScatterPoint,
  type ScatterSeries,
  SegmentLine,
  type SegmentLineProps,
  Sparkline,
  type SparklineProps,
  StatCard,
  type StatCardProps,
  StockTicker,
  type StockTickerProps,
  type TickerRow,
  Tracker,
  type TrackerProps,
  TreemapChart,
  type TreemapChartProps,
  type TreemapNode,
} from "./Charts/index.ts";
export {
  buildContext,
  CommandPalette,
  type CommandPaletteItem,
  type CommandPaletteLabels,
  type CommandPaletteProps,
  excerptAround,
  highlightParts,
  matchRank,
} from "./CommandPalette/index.ts";
export {
  ConsoleShell,
  LabelWithKey,
  PageSkeleton,
  Surface,
  TitleWithTips,
} from "./Dashboard/index.ts";
export { DetailHeader, type DetailHeaderProps } from "./DetailHeader/index.ts";
export {
  DOSSIER_ICON_NAMES,
  type DossierBand,
  type DossierBlock,
  type DossierChipGroup,
  type DossierContact,
  type DossierDef,
  type DossierEntry,
  type DossierFact,
  type DossierIconName,
  type DossierLetterhead,
  type DossierPhoto,
  type DossierSection,
  type DossierSheet,
  DossierSheetView,
  type DossierSheetViewProps,
  type DossierStat,
  type DossierVariant,
  fullYearsSince,
  parseDossierSheet,
  SealedDossier,
  type SealedDossierLabels,
  type SealedDossierProps,
} from "./DossierSheet/index.ts";
export { EventCard, type EventCardProps } from "./EventCard/index.ts";
export { LockScreen, type LockScreenLabels, type LockScreenProps } from "./LockScreen/index.ts";
export { attachMapController, type MapApi, type MapControllerOptions, useMapZoom } from "./MapShowcase/index.ts";
export { NotFound, type NotFoundProps } from "./NotFound/index.ts";
export { PolaroidCard, type PolaroidCardProps } from "./PolaroidCard/index.ts";
export { PostList, type PostListItem, type PostListProps } from "./PostList/index.ts";
export { PostNav, type PostNavLinkItem, type PostNavProps } from "./PostNav/index.ts";
export { ProfileCard, type ProfileCardProps } from "./ProfileCard/index.ts";
export { ProjectCard, type ProjectCardProps, projectDomain } from "./ProjectCard/index.ts";
export { ReceiptCard, type ReceiptCardProps, type ReceiptLine } from "./ReceiptCard/index.ts";
export { RecipeCard, type RecipeCardProps } from "./RecipeCard/index.ts";
export {
  CallRow,
  type CallRowLabels,
  type CallRowProps,
  type CallRowStatus,
  CallStatusIcon,
  DebugPane,
  PhaseStrip,
  type PhaseStripProps,
  type PhaseStripState,
  PingDot,
  RunHeader,
} from "./run/index.ts";
export { SiteNav, type SiteNavItem, type SiteNavLabels, type SiteNavProps } from "./SiteNav/index.ts";
export {
  coTagGraph,
  type TagGraph,
  TagGraphCard,
  type TagGraphEdge,
  type TagGraphNode,
} from "./TagGraphCard/index.ts";
export {
  formatTokens,
  UsageFooter,
  type UsageFooterProps,
  type UsageOutcome,
  type UsageSegment,
} from "./UsageFooter.tsx";
export { WeatherCard, type WeatherCardProps } from "./WeatherCard/index.ts";
