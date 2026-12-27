// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

export { NO_CATEGORY } from "../lib/categories.ts";
export type { CitationMap } from "../lib/citations.ts";
export { CITATION_RE, RULE_ID_RE } from "../lib/citations.ts";
export type { ExportLabels } from "../lib/resultExport.ts";
export { buildAnswerMarkdown, buildDeckMarkdown, buildReportMarkdown, downloadResults } from "../lib/resultExport.ts";
export { hostnameOf, isModifiedClick, newTabLinkProps, resultHost } from "../lib/url.ts";
export { weekdayKey } from "../lib/weekdays.ts";
export type { StreamingMarkdownProps } from "../markdown/StreamingMarkdown.tsx";
export { StreamingMarkdown } from "../markdown/StreamingMarkdown.tsx";
export type { PhaseStripProps, PhaseStripState } from "../matter/run/PhaseStrip.tsx";
export { PhaseStrip } from "../matter/run/PhaseStrip.tsx";
export type { ThinkPaneProps } from "../matter/run/ThinkPane.tsx";
export { ThinkPane } from "../matter/run/ThinkPane.tsx";
export type { AiCapability, InfoboxData, LocaleInfo, ResultItem } from "../results/types.ts";
export {
  BODY_CELL,
  CHIP_HOVER,
  CHIP_TOUCH,
  CITE_CHIP,
  CITE_CHIP_HOVER,
  CITE_CHIP_PHANTOM,
  CODE_CHIP,
  DISABLED,
  META_ROW_SWIPE,
  MONO_CHIP_TOUCH,
  OUTLINE_PILL,
  PILL,
  SCROLLBAR_NONE_SM,
} from "../styles/fragments.ts";
/** The family AI surfaces — curated explicit exports over physical modules. */
export type { BrowserInputFrame, BrowserInputPayload } from "./browserInput.ts";
export { configureBrowserViewport, postBrowserInput, sessionViewport } from "./browserInput.ts";
export type { BodyRowProps, CopyValueProps, DirectoryGridProps } from "./calls/bodyParts.tsx";
export { BodyRow, CopyValue, DirectoryGrid } from "./calls/bodyParts.tsx";
export type { DebugArgsProps, DebugFeedProps } from "./calls/debugPanes.tsx";
export { DebugArgs, DebugFeed } from "./calls/debugPanes.tsx";
export { TOOL_VIEWS } from "./calls/registry.ts";
export type { CallResultsProps, ResultCellViewProps, SourceFaviconProps } from "./calls/rowBase.tsx";
export {
  CallContent,
  CallResultCell,
  CallResultGrid,
  CallResultStrip,
  CallResults,
  ReadMarkdown,
  ResultCellView,
  rawArgsOf,
  SourceFavicon,
} from "./calls/rowBase.tsx";
export type { ToolCallRowProps } from "./calls/ToolCallRow.tsx";
export { ToolCallRow } from "./calls/ToolCallRow.tsx";
export type { ToolRowProps, ToolView } from "./calls/types.ts";
export { askUserView } from "./calls/views/askUser.tsx";
export { browseView } from "./calls/views/browse.tsx";
export {
  ACTION_ICONS,
  actionOf,
  BrowserOutline,
  LocationLine,
  pageLabel,
  TabStripView,
} from "./calls/views/browseParts.tsx";
export { buildTableView } from "./calls/views/buildTable.tsx";
export { calculateView } from "./calls/views/calculate.tsx";
export { calendarView } from "./calls/views/calendar.tsx";
export { delegateResearchView } from "./calls/views/delegateResearch.tsx";
export { evaluateView } from "./calls/views/evaluate.tsx";
export { inspectImageView } from "./calls/views/inspectImage.tsx";
export { listEnginesView } from "./calls/views/listEngines.tsx";
export { MultiSteps } from "./calls/views/MultiSteps.tsx";
export { mcpView } from "./calls/views/mcp.tsx";
export { memoryView } from "./calls/views/memory.tsx";
export { messageSubtaskView } from "./calls/views/messageSubtask.tsx";
export { recallHistoryView } from "./calls/views/recallHistory.tsx";
export { recordFindingsView } from "./calls/views/recordFindings.tsx";
export { searchWebView } from "./calls/views/searchWeb.tsx";
export { setDeliverableView } from "./calls/views/setDeliverable.tsx";
export { updatePlanView } from "./calls/views/updatePlan.tsx";
export { AnswerValue } from "./cards/AnswerValue.tsx";
export { categoryLabel, engineGroupLabel, PACKAGES_BLOCK_CATEGORY } from "./categories.ts";
export {
  applyLocalCiteNumbers,
  buildCitationMap,
  citedOrder,
  citedSourceNumbers,
  citedSourceRows,
  citeToLinks,
  renumberCitations,
  sourceByNumber,
} from "./citations.ts";
export { ClarifyArchiveCard } from "./clarify/ClarifyArchiveCard.tsx";
export type { ClarifyGateProps } from "./clarify/ClarifyGate.tsx";
export { ClarifyGate } from "./clarify/ClarifyGate.tsx";
export { parseClarifyPairs } from "./clarify/parse.ts";
export { useCopyToast } from "./copy.ts";
export type { NormalizeDecisionOptions } from "./decisionView.ts";
export { normalizeDecisionView } from "./decisionView.ts";
export { useHostFavicon } from "./favicons.ts";
export type { AiHost } from "./host.ts";
export { fetchStream } from "./http.ts";
export type { BrowserLightboxProps } from "./mirror/BrowserLightbox.tsx";
export { BrowserLightbox } from "./mirror/BrowserLightbox.tsx";
export type { BrowserMirrorSectionProps } from "./mirror/BrowserMirrorSection.tsx";
export { BrowserMirrorSection } from "./mirror/BrowserMirrorSection.tsx";
export type {
  ActionMarkProps,
  BrowserToolbarProps,
  MirrorSend,
  MirrorView,
  PageTabsProps,
} from "./mirror/mirrorParts.tsx";
export {
  ActionMark,
  addressOf,
  BrowserToolbar,
  FrameImage,
  FramePlaceholder,
  frameSrc,
  PageTabs,
  resolveSessionId,
  sessionEntries,
  useMirrorFrame,
  VIEWPORT_H,
  VIEWPORT_W,
} from "./mirror/mirrorParts.tsx";
export type { SessionMenuProps } from "./mirror/SessionMenu.tsx";
export { SessionMenu } from "./mirror/SessionMenu.tsx";
export { phaseSegmentsOf } from "./phaseSegments.ts";
export { AiSearchSources, AiSearchSourcesSkeleton } from "./rail/AiSearchSources.tsx";
export type { DecisionsCardProps } from "./rail/DecisionsCard.tsx";
export { DecisionsCard } from "./rail/DecisionsCard.tsx";
export type { FindingsCardProps, GapsCardProps } from "./rail/ledgerCards.tsx";
export { FindingsCard, GapsCard } from "./rail/ledgerCards.tsx";
export type {
  ActiveStructureCardProps,
  StructureFaceProps,
  StructureIdentityCardProps,
} from "./rail/structureCards.tsx";
export { ActiveStructureCard, StructureFace, StructureIdentityCard } from "./rail/structureCards.tsx";
export type { TaskCardProps } from "./rail/TaskCard.tsx";
export { TaskCard } from "./rail/TaskCard.tsx";
export type { AiRunFooterProps } from "./render/AiRunFooter.tsx";
export { AiRunFooter } from "./render/AiRunFooter.tsx";
export { AnswerGallery, renderWithGalleries } from "./render/AnswerGallery.tsx";
export type { AiRunMeta, AiSourceMeta } from "./render/aiOverview.ts";
export {
  aiSourceMeta,
  answerFacts,
  buildAiContext,
  collectAiImages,
  extractRunMeta,
  splitAnswerStream,
  splitGallerySegments,
} from "./render/aiOverview.ts";
export type { DeckViewProps } from "./render/deck/DeckView.tsx";
export { DeckView, deckCompileSource } from "./render/deck/DeckView.tsx";
export { DECK_PART_DELTA_CSS, DECK_PART_DELTA_STYLE_ID, ensureDeckPartDeltaCss } from "./render/deck/deckStyles.ts";
export { haltLabelText, haltReasonText, haltText } from "./render/halts.ts";
export type { MarkdownAnswerProps } from "./render/MarkdownAnswer.tsx";
export { MarkdownAnswer } from "./render/MarkdownAnswer.tsx";
export { markdownComponents } from "./render/markdownComponents.tsx";
export type { OverviewCardProps } from "./render/OverviewCard.tsx";
export { OverviewCard } from "./render/OverviewCard.tsx";
export type { OverviewTriggerProps } from "./render/OverviewTrigger.tsx";
export { OverviewTrigger } from "./render/OverviewTrigger.tsx";
export type { OverviewPhase, OverviewSourceSeed, OverviewState, OverviewStep } from "./render/overviewTypes.ts";
export type { AnswerTocProps } from "./render/report/AnswerToc.tsx";
export { AnswerToc } from "./render/report/AnswerToc.tsx";
export type { DocumentViewProps } from "./render/report/DocumentView.tsx";
export { DocumentView } from "./render/report/DocumentView.tsx";
export type { ReportPaperProps } from "./render/report/ReportPaper.tsx";
export { ReportPaper } from "./render/report/ReportPaper.tsx";
export { TEMPLATE_SHAPE_ICONS } from "./reportTemplates.ts";
export type { AiTransport } from "./transport.ts";
export { aiTransport, configureAiTransport } from "./transport.ts";
export type {
  AiAskQuestion,
  AiCalendarAlmanac,
  AiCalendarFinding,
  AiCalendarLunar,
  AiCalendarPayload,
  AiDecision,
  AiDecisionItemKind,
  AiDecisionView,
  AiDecisionViewItem,
  AiEngineInventory,
  AiSearchArtifact,
  AiSearchAttachment,
  AiSearchCall,
  AiSearchGallery,
  AiSearchMode,
  AiSearchOutline,
  AiSearchPhase,
  AiSearchResultMore,
  AiSearchRun,
  AiSearchSource,
  AiSearchStage,
  AiSearchStep,
  AiToolMatch,
  AiTranslate,
  AiUsage,
  AiUsagePhase,
  DecisionPolarity,
  DecisionStatus,
  LedgerFact,
  LedgerGap,
  LedgerPlanRow,
  ReportTemplate,
  ReportTemplateSection,
  TemplateShape,
} from "./types.ts";
