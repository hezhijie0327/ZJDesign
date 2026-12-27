export { computeRevealCount, STREAM_REVEAL, useStreamReveal } from "../hooks/useStreamReveal.ts";
export { decodeEntities, escapeAttr, escapeHtml } from "../lib/escapeHtml.ts";
export type { StreamBlockCache } from "./blockCache.ts";
export { createStreamBlockCache, useIncrementalBlocks } from "./blockCache.ts";
export type { StreamBlock } from "./blockSplit.ts";
export { splitBlocks } from "./blockSplit.ts";
export type { CodeCardProps } from "./CodeCard.tsx";
export { CodeCard } from "./CodeCard.tsx";
export { deckCallouts } from "./deckCallouts.ts";
export type { GeoBlockProps } from "./GeoBlock.tsx";
export { GeoBlock } from "./GeoBlock.tsx";
export { ensureKatexStyles } from "./katex.ts";
export type { MarkdownProps } from "./Markdown.tsx";
export { buildFamilyMap, Markdown, useMathPlugins } from "./Markdown.tsx";
export type { MarkdownTableLabels, MarkdownTableProps } from "./MarkdownTable/MarkdownTable.tsx";
export { hastTableToMarkdown, MarkdownTable } from "./MarkdownTable/MarkdownTable.tsx";
export type { MermaidBlockProps } from "./MermaidBlock.tsx";
export { codeTextOf, MermaidBlock } from "./MermaidBlock.tsx";
export { MARP_THEME_CSS } from "./marp-theme.ts";
export type { DeckCompileOptions, DeckResult } from "./marpCompile.ts";
export { compileDeck, createMarp, renderDeckEmbed } from "./marpCompile.ts";
export type { DoubleDollarScanResult } from "./mathScan.ts";
export { scanDoubleDollarMath } from "./mathScan.ts";
export { inlineMdHtml, MD } from "./md.ts";
export type { OpenTailView } from "./openTail.ts";
export { openTailView } from "./openTail.ts";
export type { PlantUmlBlockProps } from "./PlantUmlBlock.tsx";
export { PlantUmlBlock } from "./PlantUmlBlock.tsx";
export type { ProseLabels, ProseProps } from "./Prose.tsx";
export { mountDeckIslands, Prose } from "./Prose.tsx";
export {
  CJK_REMARK,
  EDITORIAL_REMARK_TAIL,
  holdBackTail,
  normalizeEmphasis,
  normalizeEmphasisOutsideCode,
  plantumlUrl,
  remarkBrSafe,
  remarkCallouts,
  remarkCjkAutolinkSafe,
  remarkGfm,
  remarkHtmlFallback,
  remarkMark,
  SHARED_REMARK,
  sharedRemarkWithMath,
  translateFlowToMermaid,
  translateSequenceToMermaid,
} from "./plugins.ts";
export { rehypeRawAllow } from "./rawHtml.ts";
export type { StlBlockProps } from "./StlBlock.tsx";
export { StlBlock } from "./StlBlock.tsx";
export type { StreamdownProps } from "./Streamdown.tsx";
export { Streamdown } from "./Streamdown.tsx";
export type { StreamingBlocksProps, StreamingMarkdownProps } from "./StreamingMarkdown.tsx";
export { StreamingBlocks, StreamingMarkdown } from "./StreamingMarkdown.tsx";
export type { CodeHighlighterOptions } from "./shiki.ts";
export { createCodeHighlighter, SHIKI_DARK, SHIKI_LIGHT } from "./shiki.ts";
export { CODE_LANGS } from "./shikiThemes.ts";
export type { TocItem as SlugTocItem } from "./slug.ts";
export { createHeadingSlugger, extractToc, rehypeHeadingIds, slugifyHeading, textOfNode } from "./slug.ts";
export type { SmoothPreset } from "./smoothText.ts";
export { settleRevealBound, useSmoothText } from "./smoothText.ts";
export { rehypeStreamChars } from "./streamChars.ts";
