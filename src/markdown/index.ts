export { computeRevealCount, STREAM_REVEAL, useStreamReveal } from "../hooks/useStreamReveal.ts";
export { createStreamBlockCache, type StreamBlockCache, useIncrementalBlocks } from "./blockCache.ts";
export { type StreamBlock, splitBlocks } from "./blockSplit.ts";
export { CODE_LANGS, CodeCard, type CodeCardProps } from "./CodeCard.tsx";
export { deckCallouts } from "./deckCallouts.ts";
export { decodeEntities, escapeAttr, escapeHtml } from "./escapeHtml.ts";
export { GeoBlock } from "./GeoBlock.tsx";
export { ensureKatexStyles } from "./katex.ts";
export { buildFamilyMap, Markdown, type MarkdownProps, useMathPlugins } from "./Markdown.tsx";
export {
  hastTableToMarkdown,
  MarkdownTable,
  type MarkdownTableLabels,
  type MarkdownTableProps,
} from "./MarkdownTable/index.ts";
export { codeTextOf, MermaidBlock, type MermaidBlockProps } from "./MermaidBlock.tsx";
export { MARP_THEME_CSS } from "./marp-theme.ts";
export {
  compileDeck,
  createMarp,
  type DeckCompileOptions,
  type DeckResult,
  renderDeckEmbed,
} from "./marpCompile.ts";
export { type DoubleDollarScanResult, scanDoubleDollarMath } from "./mathScan.ts";
export { inlineMdHtml, MD } from "./md.ts";
export { type OpenTailView, openTailView } from "./openTail.ts";
export { PlantUmlBlock } from "./PlantUmlBlock.tsx";
export { mountDeckIslands, Prose, type ProseLabels, type ProseProps } from "./Prose.tsx";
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
export { StlBlock } from "./StlBlock.tsx";
export { Streamdown, type StreamdownProps } from "./Streamdown.tsx";
export {
  StreamingBlocks,
  type StreamingBlocksProps,
  StreamingMarkdown,
  type StreamingMarkdownProps,
} from "./StreamingMarkdown.tsx";
export { type CodeHighlighterOptions, createCodeHighlighter, SHIKI_DARK, SHIKI_LIGHT } from "./shiki.ts";
export { extractToc, slugifyHeading, type TocItem as SlugTocItem } from "./slug.ts";
export { type SmoothPreset, settleRevealBound, useSmoothText } from "./smoothText.ts";
export { rehypeStreamChars } from "./streamChars.ts";
