// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The family AI surfaces: the wire contract types, the tool-row
 *  framework and its per-tool views, the run rail's cards, the browser
 *  mirror and the answer rendering.  ZJSearch is the first consumer;
 *  the components speak a wide `AiTranslate` so a host hands its own
 *  translator down without coupling the package to its catalog. */

export { StreamingMarkdown, type StreamingMarkdownProps } from "../markdown/StreamingMarkdown.tsx";
export {
  BODY_CELL,
  CHIP_HOVER,
  CHIP_TOUCH,
  CITE_CHIP,
  CITE_CHIP_HOVER,
  CITE_CHIP_PHANTOM,
  CODE_CHIP,
  DISABLED,
  META_ROW_SWIPE as META_ROW,
  MONO_CHIP_TOUCH,
  OUTLINE_PILL,
  PILL,
  SCROLLBAR_NONE_SM,
} from "../styles/index.ts";
export type { BrowserInputFrame, BrowserInputPayload } from "./browserInput.ts";
export { configureBrowserViewport, postBrowserInput, sessionViewport } from "./browserInput.ts";
export * from "./calls/bodyParts.tsx";
export { TOOL_VIEWS } from "./calls/registry.ts";
export * from "./calls/rowBase.tsx";
export * from "./calls/types.ts";
export * from "./calls/views/browseParts.tsx";
export { MultiSteps } from "./calls/views/browseSteps.tsx";
export {
  askUserView,
  browseView,
  buildTableView,
  calculateView,
  calendarView,
  delegateResearchView,
  evaluateView,
  inspectImageView,
  listEnginesView,
  mcpView,
  memoryView,
  messageSubtaskView,
  recallHistoryView,
  recordFindingsView,
  searchWebView,
  setDeliverableView,
  updatePlanView,
} from "./calls/views/index.ts";
export { categoryLabel, engineGroupLabel, NO_CATEGORY, PACKAGES_BLOCK_CATEGORY } from "./categories.ts";
export * from "./citations.ts";
export { sourceByNumber } from "./citations.ts";
export { ClarifyArchiveCard } from "./clarify/ClarifyArchiveCard.tsx";
export { ClarifyGate, type ClarifyGateProps } from "./clarify/ClarifyGate.tsx";
export { parseClarifyPairs } from "./clarify/parse.ts";
export { useCopyToast } from "./copy.ts";
export { type NormalizeDecisionOptions, normalizeDecisionView } from "./decisionView.ts";
export * from "./export.ts";
export { useHostFavicon } from "./favicons.ts";
export type { AiHost } from "./host.ts";
export { fetchStream } from "./http.ts";
export { BrowserLightbox, type BrowserLightboxProps } from "./mirror/BrowserLightbox.tsx";
export { BrowserMirrorSection, type BrowserMirrorSectionProps } from "./mirror/BrowserMirror.tsx";
export * from "./mirror/mirrorParts.tsx";
export { VIEWPORT_H, VIEWPORT_W } from "./mirror/mirrorParts.tsx";
export * from "./rail/AiSearchSources.tsx";
export * from "./rail/DecisionsCard.tsx";
export * from "./rail/ledgerCards.tsx";
export * from "./rail/PhaseStrip.tsx";
export * from "./rail/structureCards.tsx";
export * from "./rail/taskCards.tsx";
export * from "./render/AiOverview.tsx";
export * from "./render/AiRunFooter.tsx";
export * from "./render/AnswerGallery.tsx";
export * from "./render/aiOverview.ts";
export * from "./render/citationChips.tsx";
export * from "./render/deck/DeckView.tsx";
export * from "./render/deck/deckStyles.ts";
export * from "./render/halts.ts";
export { MarkdownAnswer } from "./render/MarkdownAnswer.tsx";
export * from "./render/markdownComponents.tsx";
export * from "./render/overviewTypes.ts";
export * from "./render/report/AnswerToc.tsx";
export * from "./render/report/DocumentView.tsx";
export { ReportPaper, type ReportPaperProps } from "./render/report/ReportPaper.tsx";
export * from "./render/ThinkScroll.tsx";
export { TEMPLATE_SHAPE_ICONS } from "./reportTemplates.ts";
export type { AiTransport } from "./transport.ts";
export { aiTransport, configureAiTransport } from "./transport.ts";
export type {
  AiDecisionItemKind,
  AiDecisionView,
  AiDecisionViewItem,
  AiSearchGallery,
  DecisionPolarity,
  DecisionStatus,
} from "./types.ts";
export * from "./types.ts";
export { hostnameOf, isModifiedClick, newTabLinkProps, resultHost } from "./url.ts";
export { weekdayKey } from "./weekdays.ts";
