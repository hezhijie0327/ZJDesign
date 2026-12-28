// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The results presentation domain — curated explicit exports to physical modules. */
export type { AiTranslate } from "../ai/types.ts";
export { AppsGrid } from "./AppsGrid.tsx";
export type { AnswerSurfaceData } from "./answers/AnswerSurface.tsx";
export { AnswerSurface } from "./answers/AnswerSurface.tsx";
export { Answers } from "./answers/Answers.tsx";
export { ANSWER_CELL, ANSWER_HIGHLIGHT } from "./answers/answerStyles.ts";
export type { CalculatorAnswerProps } from "./answers/CalculatorAnswer.tsx";
export { CalculatorAnswer } from "./answers/CalculatorAnswer.tsx";
export { DirectAnswerCard } from "./answers/DirectAnswerCard.tsx";
export { StockAnswer } from "./answers/StockAnswer.tsx";
export { TranslationsAnswer } from "./answers/TranslationsAnswer.tsx";
export { UnitConverterAnswer } from "./answers/UnitConverterAnswer.tsx";
export { WeatherAnswer } from "./answers/WeatherAnswer.tsx";
export { CacheUrlProvider, useCacheUrl } from "./CacheUrlProvider.tsx";
export { CardList, entriesOf } from "./CardList.tsx";
export { CATEGORY_ICONS, CategoryIcon } from "./CategoryIcon.tsx";
export { Corrections } from "./Corrections.tsx";
export { tryEvaluateExpression } from "./calculator.ts";
export type { CardProps, EnginesLineProps } from "./cardParts.tsx";
export {
  EmbedFrame,
  EnginesLine,
  MediaCollapse,
  MediaFailedChip,
  MediaPane,
  MediaPreview,
  MetaLine,
  PrettyUrl,
  RESULT_CARD,
  ResultArticle,
  ResultLink,
  ResultSkeleton,
  Thumb,
  ThumbZoomButton,
  Title,
} from "./cardParts.tsx";
export { CodeResultCard } from "./cards/CodeResultCard.tsx";
export { DefaultCard, type DefaultCardProps } from "./cards/DefaultCard.tsx";
export { DictionaryCard } from "./cards/DictionaryCard.tsx";
export { FileCard } from "./cards/FileCard.tsx";
export { KeyValueCard } from "./cards/KeyValueCard.tsx";
export { PackageCard } from "./cards/PackageCard.tsx";
export { PaperCard } from "./cards/PaperCard.tsx";
export { ProductCard } from "./cards/ProductCard.tsx";
export { ResultCard } from "./cards/ResultCard.tsx";
export { TorrentCard } from "./cards/TorrentCard.tsx";
export { VideoCard } from "./cards/VideoCard.tsx";
export { DebugPanels } from "./DebugPanels.tsx";
export { FilesGrid } from "./FilesGrid.tsx";
export { GroupHeader } from "./GroupHeader.tsx";
export { InfiniteScrollSentinel } from "./InfiniteScrollSentinel.tsx";
export { Infobox } from "./Infobox.tsx";
export type { ImageLightboxProps } from "./image/ImageLightbox.tsx";
export { ImageLightbox } from "./image/ImageLightbox.tsx";
export type { ImageResultsGridProps } from "./image/ImageResultsGrid.tsx";
export { ImageResultsGrid } from "./image/ImageResultsGrid.tsx";
export type { ResultsLayout } from "./layout.ts";
export { detectResultsLayout } from "./layout.ts";
export { MixedFlow } from "./MixedFlow.tsx";
export { MusicGrid } from "./MusicGrid.tsx";
export { NoResults } from "./NoResults.tsx";
export { PackageGrid } from "./PackageGrid.tsx";
export { PosterGrid } from "./PosterGrid.tsx";
export { ProductGrid } from "./ProductGrid.tsx";
export { ResultRow } from "./ResultRow.tsx";
export { ResultsView } from "./ResultsView.tsx";
export { Sidebar } from "./Sidebar.tsx";
export { SuggestionsBox } from "./SuggestionsBox.tsx";
export { ResultsSettingsProvider, useResultsSettings } from "./settingsContext.tsx";
export {
  TileBadge,
  TileCell,
  TileCenterAction,
  TileCloseAction,
  TileEngines,
  TileFavicon,
  TileMeta,
  TileMetaAuthor,
  TileMetaDate,
  TileMetaViews,
  TilePlaceholder,
  TileThumb,
  TileTitle,
} from "./tileParts.tsx";
export type {
  AiCapability,
  AnswerData,
  DirectAnswerData,
  GlobalData,
  InfoboxData,
  LocaleInfo,
  ResultItem,
  SearchPageData,
  StockAnswerPayload,
  StockSeries,
  UnitEntry,
  WeatherItem,
} from "./types.ts";
export { VideoGrid } from "./VideoGrid.tsx";
