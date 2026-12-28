/** matter tier of the component tree — explicit physical exports. */

export { useMapZoom } from "../hooks/useMapZoom.ts";
export type { MapApi, MapControllerOptions } from "../lib/mapController.ts";
export { attachMapController } from "../lib/mapController.ts";
export type { AgendaCardProps, AgendaSlot } from "./AgendaCard/AgendaCard.tsx";
export { AgendaCard } from "./AgendaCard/AgendaCard.tsx";
export { AgentSkillCard, type AgentSkillCardProps } from "./AgentSkillCard/AgentSkillCard.tsx";
export type { AuthorCardProps } from "./AuthorCard/AuthorCard.tsx";
export { AuthorCard } from "./AuthorCard/AuthorCard.tsx";
export type { AccuracyBarChartProps } from "./Charts/AccuracyBarChart.tsx";
export { AccuracyBarChart } from "./Charts/AccuracyBarChart.tsx";
export type { BarChartProps, BarSeries } from "./Charts/BarChart.tsx";
export { BarChart } from "./Charts/BarChart.tsx";
export type { BarListProps } from "./Charts/BarList.tsx";
export { BarList } from "./Charts/BarList.tsx";
export type { Candle, CandlestickChartProps } from "./Charts/CandlestickChart.tsx";
export { CandlestickChart } from "./Charts/CandlestickChart.tsx";
export type { ComposedChartProps } from "./Charts/ComposedChart.tsx";
export { ComposedChart } from "./Charts/ComposedChart.tsx";
export type { DonutChartProps } from "./Charts/DonutChart.tsx";
export { DonutChart } from "./Charts/DonutChart.tsx";
export type { FunnelChartProps, FunnelStage } from "./Charts/FunnelChart.tsx";
export { FunnelChart } from "./Charts/FunnelChart.tsx";
export type { GaugeChartProps } from "./Charts/GaugeChart.tsx";
export { GaugeChart } from "./Charts/GaugeChart.tsx";
export type { HeatmapChartProps } from "./Charts/HeatmapChart.tsx";
export { HeatmapChart } from "./Charts/HeatmapChart.tsx";
export type { LegendProps } from "./Charts/Legend.tsx";
export { Legend } from "./Charts/Legend.tsx";
export type { LineChartProps, LineSeries } from "./Charts/LineChart.tsx";
export { LineChart } from "./Charts/LineChart.tsx";
export type { PieChartProps } from "./Charts/PieChart.tsx";
export { PieChart } from "./Charts/PieChart.tsx";
export type { RadarChartProps, RadarSeries } from "./Charts/RadarChart.tsx";
export { RadarChart } from "./Charts/RadarChart.tsx";
export type { RangeLineProps } from "./Charts/RangeLine.tsx";
export { RangeLine } from "./Charts/RangeLine.tsx";
export type { SankeyChartProps, SankeyFlow } from "./Charts/SankeyChart.tsx";
export { SankeyChart } from "./Charts/SankeyChart.tsx";
export type { ScatterChartProps, ScatterPoint, ScatterSeries } from "./Charts/ScatterChart.tsx";
export { ScatterChart } from "./Charts/ScatterChart.tsx";
export type { SegmentLineProps } from "./Charts/SegmentLine.tsx";
export { SegmentLine } from "./Charts/SegmentLine.tsx";
export type { SparklineProps } from "./Charts/Sparkline.tsx";
export { Sparkline } from "./Charts/Sparkline.tsx";
export type { StatCardProps } from "./Charts/StatCard.tsx";
export { StatCard } from "./Charts/StatCard.tsx";
export type { StockTickerProps, TickerRow } from "./Charts/StockTicker.tsx";
export { StockTicker } from "./Charts/StockTicker.tsx";
export { CHART_SERIES, makeChartScale } from "./Charts/series.ts";
export type { TrackerProps } from "./Charts/Tracker.tsx";
export { Tracker } from "./Charts/Tracker.tsx";
export type { TreemapChartProps, TreemapNode } from "./Charts/TreemapChart.tsx";
export { TreemapChart } from "./Charts/TreemapChart.tsx";
export type { CommandPaletteLabels, CommandPaletteProps } from "./CommandPalette/CommandPalette.tsx";
export { CommandPalette } from "./CommandPalette/CommandPalette.tsx";
export type { CommandPaletteItem } from "./CommandPalette/paletteMatch.ts";
export { buildContext, excerptAround, highlightParts, matchRank } from "./CommandPalette/paletteMatch.ts";
export { ConsoleShell, type ConsoleShellProps } from "./ConsoleShell/ConsoleShell.tsx";
export type { DetailHeaderProps } from "./DetailHeader/DetailHeader.tsx";
export { DetailHeader } from "./DetailHeader/DetailHeader.tsx";
export type { DossierSheetViewProps } from "./DossierSheet/DossierSheetView.tsx";
export { DossierSheetView, fullYearsSince } from "./DossierSheet/DossierSheetView.tsx";
export type {
  DossierBand,
  DossierBlock,
  DossierChipGroup,
  DossierContact,
  DossierDef,
  DossierEntry,
  DossierFact,
  DossierIconName,
  DossierLayoutKind,
  DossierLetterhead,
  DossierPhoto,
  DossierSection,
  DossierSheet,
  DossierStat,
} from "./DossierSheet/dossier.ts";
export { DOSSIER_ICON_NAMES, parseDossierSheet } from "./DossierSheet/dossier.ts";
export type { EventCardProps } from "./EventCard/EventCard.tsx";
export { EventCard } from "./EventCard/EventCard.tsx";
export { Features, type FeaturesProps } from "./Features/Features.tsx";
export { GridBackground, type GridBackgroundProps } from "./GridBackground/GridBackground.tsx";
export type { GuideCardProps } from "./GuideCard/GuideCard.tsx";
export { GuideCard } from "./GuideCard/GuideCard.tsx";
export { Hero, type HeroProps } from "./Hero/Hero.tsx";
export { InstallBanner, type InstallBannerProps } from "./InstallBanner/InstallBanner.tsx";
export { LabelWithKey, type LabelWithKeyProps } from "./LabelWithKey/LabelWithKey.tsx";
export type { LockScreenLabels, LockScreenProps } from "./LockScreen/LockScreen.tsx";
export { LockScreen } from "./LockScreen/LockScreen.tsx";
export { LogoMarquee, type LogoMarqueeProps } from "./LogoMarquee/LogoMarquee.tsx";
export type { NotFoundProps } from "./NotFound/NotFound.tsx";
export { NotFound } from "./NotFound/NotFound.tsx";
export { PageSkeleton, type PageSkeletonProps } from "./PageSkeleton/PageSkeleton.tsx";
export type { PolaroidCardProps } from "./PolaroidCard/PolaroidCard.tsx";
export { PolaroidCard } from "./PolaroidCard/PolaroidCard.tsx";
export type { PostListItem, PostListProps } from "./PostList/PostList.tsx";
export { PostList } from "./PostList/PostList.tsx";
export type { PostNavLinkItem, PostNavProps } from "./PostNav/PostNav.tsx";
export { PostNav } from "./PostNav/PostNav.tsx";
export type { ProfileCardProps } from "./ProfileCard/ProfileCard.tsx";
export { ProfileCard } from "./ProfileCard/ProfileCard.tsx";
export type { ProjectCardProps } from "./ProjectCard/ProjectCard.tsx";
export { ProjectCard, projectDomain } from "./ProjectCard/ProjectCard.tsx";
export type { ReceiptCardProps, ReceiptLine } from "./ReceiptCard/ReceiptCard.tsx";
export { ReceiptCard } from "./ReceiptCard/ReceiptCard.tsx";
export type { RecipeCardProps } from "./RecipeCard/RecipeCard.tsx";
export { RecipeCard } from "./RecipeCard/RecipeCard.tsx";
export type { CallRowLabels, CallRowProps, CallRowStatus } from "./run/CallRow.tsx";
export { CallRow } from "./run/CallRow.tsx";
export { CallStatusIcon } from "./run/CallStatusIcon.tsx";
export { DebugPane, type DebugPaneProps } from "./run/DebugPane.tsx";
export type { PhaseStripProps, PhaseStripState } from "./run/PhaseStrip.tsx";
export { PhaseStrip } from "./run/PhaseStrip.tsx";
export { PingDot } from "./run/PingDot.tsx";
export { RunHeader, type RunHeaderProps } from "./run/RunHeader.tsx";
export type { RunIntentRowProps } from "./run/RunIntentRow.tsx";
export { RunIntentRow } from "./run/RunIntentRow.tsx";
export type { RunProcessProps } from "./run/RunProcess.tsx";
export { RunProcess } from "./run/RunProcess.tsx";
export type { ThinkBlockLabels, ThinkBlockProps, ThinkStreamingDisplay } from "./run/ThinkBlock.tsx";
export { getLatestReasoningLine, ThinkBlock } from "./run/ThinkBlock.tsx";
export type { ThinkPaneProps } from "./run/ThinkPane.tsx";
export { ThinkPane } from "./run/ThinkPane.tsx";
export type { DossierVariant, SealedDossierLabels, SealedDossierProps } from "./SealedDossier/SealedDossier.tsx";
export { SealedDossier } from "./SealedDossier/SealedDossier.tsx";
export type { SiteNavItem, SiteNavLabels, SiteNavProps } from "./SiteNav/SiteNav.tsx";
export { SiteNav } from "./SiteNav/SiteNav.tsx";
export { SpotlightCard, type SpotlightCardProps } from "./SpotlightCard/SpotlightCard.tsx";
export type { TagGraph, TagGraphEdge, TagGraphNode } from "./TagGraphCard/coTagGraph.ts";
export { coTagGraph } from "./TagGraphCard/coTagGraph.ts";
export { TagGraphCard, type TagGraphCardProps } from "./TagGraphCard/TagGraphCard.tsx";
export { TitleWithTips, type TitleWithTipsProps } from "./TitleWithTips/TitleWithTips.tsx";
export type {
  RunUsageExtraMetric,
  TokenUsageInput,
  TokenUsageLabels,
  UsageFooterProps,
  UsageOutcome,
  UsageSegment,
} from "./UsageFooter/UsageFooter.tsx";
export { buildTokenUsageView, formatTokens, UsageFooter } from "./UsageFooter/UsageFooter.tsx";
export type { WeatherCardProps } from "./WeatherCard/WeatherCard.tsx";
export { WeatherCard } from "./WeatherCard/WeatherCard.tsx";
