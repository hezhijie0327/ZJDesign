// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The results presentation domain: the wire contract slice, the card
 *  primitives, the category grids, the image group, the answers tier and
 *  the debug panels — ZJSearch is the first consumer; hosts pass their own
 *  translator (AiTranslate) and wire the two React seams
 *  (ResultsSettingsProvider / CacheUrlProvider) around the results area. */

export * from "./AppsGrid.tsx";
export * from "./answers/AnswerSurface.tsx";
export * from "./answers/Answers.tsx";
export { ANSWER_CELL, ANSWER_HIGHLIGHT } from "./answers/answerStyles.ts";
export * from "./answers/Calculator.tsx";
export * from "./answers/DirectAnswer.tsx";
export * from "./answers/DirectAnswerCard.tsx";
export * from "./answers/Stock.tsx";
export * from "./answers/Translations.tsx";
export * from "./answers/UnitConverter.tsx";
export * from "./answers/Weather.tsx";
export * from "./CacheUrlProvider.tsx";
export * from "./CardList.tsx";
export { tryEvaluateExpression } from "./calculator.ts";
export * from "./cardParts.tsx";
export { RESULT_CARD } from "./cardParts.tsx";
export * from "./cards/CodeCard.tsx";
export * from "./cards/DefaultCard.tsx";
export * from "./cards/DictionaryCard.tsx";
export * from "./cards/FileCard.tsx";
export * from "./cards/KeyValueCard.tsx";
export * from "./cards/PackageCard.tsx";
export * from "./cards/PaperCard.tsx";
export * from "./cards/ProductCard.tsx";
export * from "./cards/ResultCard.tsx";
export * from "./cards/TorrentCard.tsx";
export * from "./cards/VideoCard.tsx";
export * from "./DebugPanels.tsx";
export * from "./EmptyStates.tsx";
export * from "./FilesGrid.tsx";
export * from "./GroupHeader.tsx";
export * from "./InfiniteScroll.tsx";
export * from "./Infobox.tsx";
export { CATEGORY_ICONS, CategoryIcon } from "./icons.tsx";
export * from "./image/ImageGrid.tsx";
export * from "./image/Lightbox.tsx";
export * from "./layout.ts";
export * from "./MixedFlow.tsx";
export * from "./MusicGrid.tsx";
export * from "./PackageGrid.tsx";
export * from "./PosterGrid.tsx";
export * from "./ProductGrid.tsx";
export * from "./ResultRow.tsx";
export * from "./ResultsView.tsx";
export * from "./Sidebar.tsx";
export * from "./SuggestionsBox.tsx";
export { ResultsSettingsProvider, useResultsSettings } from "./settingsContext.tsx";
export * from "./tileParts.tsx";
export * from "./types.ts";
export * from "./VideoGrid.tsx";
