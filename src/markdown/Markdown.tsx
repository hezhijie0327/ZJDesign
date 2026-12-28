// The family markdown renderer: react-markdown over the shared remark chain
// (plugins.ts — the ONE vocabulary every AI-content surface speaks), the
// EDITORIAL component mapping (md.ts) and the lazy math pipeline. The math
// plugins start loading as soon as the content carries a `$$` token (even an
// unclosed opener, preloading ahead of close) or a math fence (a sizable
// dependency; until loaded the body renders as plain markdown — the mermaid
// placeholder's own pattern). DELIBERATE FAMILY DIVERGENCE: singleDollarTextMath
// is OFF — model output is unaudited, and a currency pair would ride straight
// into KaTeX as garbled formulas. Inline math is `$$..$$` only.
//
// HTML modes: the default ESCAPES raw html (the AI doctrine — model output is
// unaudited, so an html block becomes visible fenced text, never executed);
// htmlMode="allow" lets the editorial subset through (rehype-raw under a
// sanitize schema: tables with colspan, native details/summary, kbd/mark/u/
// sub/sup, images — the ZJBlog article vocabulary) for TRUSTED content.

import { type ImgHTMLAttributes, type JSX, memo, type ReactNode, useEffect, useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import type { PluggableList } from "unified";

import { FailedImage } from "../atoms/FailedImage/FailedImage.tsx";
import { Kbd } from "../atoms/Kbd/Kbd.tsx";
import { useImgFallback } from "../hooks/useImgFallback.ts";
import { LightboxRoot } from "../media/LightboxRoot.tsx";
import { cn } from "../styles/cn.ts";
import { CodeCard } from "./CodeCard.tsx";
import { GeoBlock } from "./GeoBlock.tsx";
import type { MarkdownTableLabels, MarkdownTableProps } from "./MarkdownTable/MarkdownTable.tsx";
import { MarkdownTable } from "./MarkdownTable/MarkdownTable.tsx";
import { MarpBlock } from "./MarpBlock.tsx";
import { codeTextOf, MermaidBlock } from "./MermaidBlock.tsx";
import { MD } from "./md.ts";
import { PlantUmlBlock } from "./PlantUmlBlock.tsx";
import {
  normalizeEmphasisOutsideCode,
  SHARED_REMARK,
  translateFlowToMermaid,
  translateSequenceToMermaid,
} from "./plugins.ts";
import { rehypeRawAllow } from "./rawHtml.ts";
import { StlBlock } from "./StlBlock.tsx";
import { rehypeHeadingIds, slugifyHeading, textOfNode } from "./slug.ts";
import { rehypeStreamChars } from "./streamChars.ts";

export { slugifyHeading } from "./slug.ts";

/** Module-level singleton: a stable identity for the mapping — a fresh
 *  object per render makes react-markdown rebuild the whole tree on every
 *  stream tick (jitter, remounted diagrams, GC churn). The lightbox-bound
 *  twin stamps diagram figures with the gallery marker; both stay cached
 *  for the same reason. */
const FAMILY_MAP: Record<string, (props: Record<string, unknown>) => ReactNode> = buildFamilyMap();
const FAMILY_MAP_LIGHTBOX: Record<string, (props: Record<string, unknown>) => ReactNode> = buildFamilyMap(true);

// Preload KaTeX as soon as a `$$` token appears (even an unclosed one), so
// the math pipeline is warm by the moment the closing `$$` lands and there
// is no flash of raw TeX on fence close.
const MATH_FENCE = /\$\$|^```math/m;
const DIAGRAM_LANGS = /^(language-)?(mermaid|sequence|flow|geojson|topojson|stl|plantuml|marp|deck)(-nobasemap)?$/;

/** A heading with its anchor id stamped (rehypeHeadingIds stamps deduplicated
 *  ids on the HAST tree — the exact ids extractToc derives, so TOC links land
 *  even on repeated heading labels; standalone buildFamilyMap fallback keeps
 *  the pure slugifyHeading rule). */
function heading(tag: "h1" | "h2" | "h3" | "h4" | "h5" | "h6", cls: string) {
  return ((props: Record<string, unknown>) => {
    const Tag = tag;
    const id = typeof props.id === "string" && props.id ? props.id : slugifyHeading(textOfNode(props.children));
    const extra = typeof props.className === "string" ? props.className : undefined;
    return (
      <Tag className={cn(cls, extra)} id={id}>
        {props.children as ReactNode}
      </Tag>
    );
  }) as (props: Record<string, unknown>) => ReactNode;
}

/** Inline markdown figure image: bare `<img>` while loading/loaded so inline
 *  `<p>` flow and `LightboxRoot` `closest("img")` delegation keep working, and
 *  the phrasing-safe `FailedImage` `<span>` tile on failure. Rides the shared
 *  `useImgFallback` state machine (src-change reset, grace/rearm) and forwards
 *  every pass-through attribute (`width`/`height`/`data-*`/`title`) except the
 *  HAST `node` and the editorial class. */
function MarkdownImage(props: Record<string, unknown>) {
  const { node: _node, className, src, alt, ...rest } = props;
  const srcStr = typeof src === "string" && src ? src : undefined;
  const altStr = typeof alt === "string" ? alt : "";
  const [failed, markFailed, imgRef] = useImgFallback(srcStr);
  if (failed) {
    return (
      <FailedImage alt={altStr} caption className="my-3 min-h-24 w-full max-w-full rounded-card border border-line" />
    );
  }
  return (
    <img
      decoding="async"
      loading="lazy"
      {...(rest as ImgHTMLAttributes<HTMLImageElement>)}
      alt={altStr}
      className={cn(MD.img, typeof className === "string" ? className : undefined)}
      onError={markFailed}
      ref={imgRef}
      src={srcStr}
    />
  );
}

export interface MarkdownProps {
  /** Raw markdown text (static content or a settled stream) */
  children: string;
  /** Normalize emphasis spacing in text nodes (model-output hygiene;
   *  code blocks and inline code stay verbatim). Defaults to true. */
  normalize?: boolean;
  /** Markdown table chrome labels (copy-as-markdown capsule) */
  labels?: MarkdownTableLabels;
  /** Class on the root wrapper (the prose voice comes from the mapping) */
  className?: string;
  /** Raw-HTML policy: "escape" (default — untrusted model output) turns an
   *  html block into visible fenced text; "allow" (trusted editorial
   *  content) renders the ZJBlog article subset through rehype-raw under a
   *  sanitize schema */
  htmlMode?: "escape" | "allow";
  /** Extra/override component mapping (citations, galleries — app-side hooks) */
  components?: Record<string, (props: Record<string, unknown>) => ReactNode>;
  /** Bind the figure lightbox: body images (and [data-zjs-figure] blocks)
   *  open the family viewer as one document-order gallery */
  lightbox?: boolean;
  /** Accessible labels forwarded to the lightbox viewer */
  lightboxLabels?: Parameters<typeof LightboxRoot>[0]["labels"];
  /** Soft-wrap code fence lines instead of horizontal scrolling (default false) */
  codeWrap?: boolean;
  /** Streaming tail block: wrap every prose character in its own span so
   *  newly revealed characters fade in on mount (the streamdown reveal;
   *  code and math stay whole).  Settled blocks never pass it. */
  streamChars?: boolean;
}

/** The family static markdown renderer. */
export const Markdown = memo(function Markdown({
  children,
  normalize = true,
  labels,
  className,
  htmlMode = "escape",
  components,
  lightbox,
  lightboxLabels,
  codeWrap = false,
  streamChars = false,
}: MarkdownProps) {
  const text = useMemo(() => (normalize ? normalizeEmphasisOutsideCode(children) : children), [children, normalize]);
  const needsMath = MATH_FENCE.test(text);
  const math = useMathPlugins(needsMath);
  const allowHtml = htmlMode === "allow";
  // The escape mode's remark tail includes remarkHtmlFallback (raw html →
  // visible text/fence — the AI doctrine); the allow mode DROPS it, or it
  // would convert the html to code before rehype-raw ever sees it. The
  // fallback is the LAST member of SHARED_TAIL, so slicing the chain off
  // the shared list keeps one source of truth. `remarkNormalizeEmphasis`
  // slots right before that fallback (AST text-only, code untouched).
  const sharedRemark = useMemo<PluggableList>(
    () => (allowHtml ? SHARED_REMARK.slice(0, -1) : SHARED_REMARK.slice()),
    [allowHtml],
  );
  // math = [remarkPlugins, rehypePlugins] — spread each list separately;
  // passing the tuple itself lands as an empty preset and crashes unified
  const remarkPlugins = useMemo(() => (math ? [...math[0], ...sharedRemark] : sharedRemark), [math, sharedRemark]);
  const rehypePlugins = useMemo<PluggableList>(() => {
    // Sanitize author raw HTML BEFORE math renders: rehypeSanitize walks the
    // whole HAST tree, so running it after rehypeKatex stripped KaTeX's <math> /
    // <annotation> / inline-style spans (and changed heading slug text). KaTeX
    // output is trusted katex.renderToString HTML generated after sanitize.
    const base = allowHtml ? [...rehypeRawAllow, ...(math?.[1] ?? [])] : [...(math?.[1] ?? [])];
    const withIds: PluggableList = [...base, rehypeHeadingIds];
    return streamChars ? [...withIds, rehypeStreamChars] : withIds;
  }, [math, allowHtml, streamChars]);

  const familyMap = useMemo(() => {
    if (codeWrap) return buildFamilyMap(Boolean(lightbox), undefined, true);
    return lightbox ? FAMILY_MAP_LIGHTBOX : FAMILY_MAP;
  }, [codeWrap, lightbox]);
  // Depend on primitive label strings (not the `labels` object identity) so an
  // inline `labels={{ ... }}` literal never rebuilds the table component type
  // and remounts tables on every stream tick.
  const copyTableLabel = labels?.copyTable;
  const copiedLabel = labels?.copied;
  const tableMap = useMemo(() => {
    if (copyTableLabel === undefined && copiedLabel === undefined) return familyMap;
    return buildFamilyMap(Boolean(lightbox), { copyTable: copyTableLabel, copied: copiedLabel }, codeWrap);
  }, [familyMap, lightbox, copyTableLabel, copiedLabel, codeWrap]);
  const mergedComponents = useMemo(
    () => (components ? { ...tableMap, ...components } : tableMap),
    [tableMap, components],
  );
  const body = (
    <div className={className}>
      <ReactMarkdown components={mergedComponents} rehypePlugins={rehypePlugins} remarkPlugins={remarkPlugins}>
        {text}
      </ReactMarkdown>
    </div>
  );
  if (lightbox) {
    return <LightboxRoot labels={lightboxLabels}>{body}</LightboxRoot>;
  }
  return body;
});

/** Lazy math pipeline ([remarkPlugins, rehypePlugins]); null until loaded.
 *  The remark slot is a LIST wrapping the tuple ([[math, options]]) —
 *  spreading a bare tuple into the chain would land the options OBJECT in
 *  the top-level list, which unified reads as an (empty) preset and
 *  crashes ("Expected usable value but received an empty preset"). */
export function useMathPlugins(enabled: boolean): [PluggableList, PluggableList] | null {
  const [plugins, setPlugins] = useState<[PluggableList, PluggableList] | null>(null);
  useEffect(() => {
    if (!enabled || plugins) {
      return;
    }
    let cancelled = false;
    void Promise.all([import("remark-math"), import("rehype-katex"), import("katex/dist/katex.min.css")]).then(
      ([rm, rh]) => {
        if (!cancelled) {
          setPlugins([
            [[rm.default, { singleDollarTextMath: false }]] as unknown as PluggableList,
            [rh.default] as PluggableList,
          ]);
        }
      },
    );
    return () => {
      cancelled = true;
    };
  }, [enabled, plugins]);
  return plugins;
}

/** The diagram/heavy fences (the language tag decides the block): mermaid
 *  renders natively; the Typora-era sequence/flow fences translate to
 *  mermaid first (the ZJBlog build translator, now runtime); geojson/
 *  topojson/stl/plantuml mount their own viewers. `lightbox` rides through
 *  to the mermaid trio so rendered figures join the reading pane's gallery. */
function diagramBlock(lang: string, code: string, lightbox: boolean): ReactNode | null {
  const norm = lang.replace(/^language-/, "");
  switch (norm) {
    case "mermaid":
      return <MermaidBlock chart={code} lightbox={lightbox} />;
    case "sequence":
      return <MermaidBlock chart={translateSequenceToMermaid(code)} lightbox={lightbox} />;
    case "flow":
      return <MermaidBlock chart={translateFlowToMermaid(code)} lightbox={lightbox} />;
    case "geojson":
    case "topojson":
    case "geojson-nobasemap":
    case "topojson-nobasemap":
      return <GeoBlock code={code} lang={norm} />;
    case "stl":
      return <StlBlock code={code} />;
    case "plantuml":
      return <PlantUmlBlock code={code} />;
    case "marp":
    case "deck":
      return <MarpBlock code={code} />;
    default:
      return null;
  }
}

/** The EDITORIAL component mapping (md.ts class strings on native elements).
 *  A factory so callers can spread overrides per-surface without mutating
 *  the shared object. Video rides the same hairline frame as images and
 *  passes through native controls. */
export function buildFamilyMap(
  lightbox = false,
  tableLabels?: MarkdownTableLabels,
  codeWrap = false,
): Record<string, (props: Record<string, unknown>) => ReactNode> {
  // Merge (never drop) incoming className: remark-gfm stamps `task-list-item` /
  // `contains-task-list` and remarkCallouts stamps `callout-title` onto these
  // tags — dropping props.className silently strips task-list and callout skins.
  const styled = (tag: keyof JSX.IntrinsicElements, cls: string) =>
    ((props: Record<string, unknown>) => {
      const Tag = tag as "p";
      const extra = typeof props.className === "string" ? props.className : undefined;
      return <Tag className={cn(cls, extra)}>{props.children as ReactNode}</Tag>;
    }) as (props: Record<string, unknown>) => ReactNode;

  return {
    h1: heading("h1", MD.h1),
    h2: heading("h2", MD.h2),
    h3: heading("h3", MD.h3),
    h4: heading("h4", MD.h4),
    h5: heading("h5", MD.h5),
    h6: heading("h6", MD.h6),
    p: styled("p", MD.p),
    a: ((props: Record<string, unknown>) => {
      const href = typeof props.href === "string" ? props.href : undefined;
      const isHttp = href?.startsWith("http://") || href?.startsWith("https://");
      return (
        <a
          className={MD.a}
          href={href}
          rel={isHttp ? "noreferrer noopener" : undefined}
          target={isHttp ? "_blank" : undefined}
        >
          {props.children as ReactNode}
        </a>
      );
    }) as (props: Record<string, unknown>) => ReactNode,
    blockquote: styled("blockquote", MD.blockquote),
    ul: styled("ul", MD.ul),
    ol: styled("ol", MD.ol),
    li: styled("li", MD.li),
    hr: styled("hr", MD.hr),
    details: ((props: Record<string, unknown>) => {
      const extra = typeof props.className === "string" ? props.className : undefined;
      const isCallout = extra?.split(/\s+/).includes("callout") ?? false;
      const open = typeof props.open === "boolean" ? props.open : undefined;
      // Foldable callouts own their surface in prose.css .callout — do not
      // layer the generic disclosure box border/background onto them.
      return (
        <details className={isCallout ? cn("my-3", extra) : cn(MD.details, extra)} open={open}>
          {props.children as ReactNode}
        </details>
      );
    }) as (props: Record<string, unknown>) => ReactNode,
    summary: styled("summary", MD.summary ?? ""),
    code: ((props: Record<string, unknown>) => {
      const className = typeof props.className === "string" ? props.className : "";
      const lang = /language-([\w-]+)/.exec(className)?.[1] ?? "";
      const rawCode = codeTextOf(props.children as ReactNode);
      // Fenced block: carries language-* or a trailing/multi-line body (`pre`
      // below renders only its children so no wrapper <pre> wraps CodeCard's
      // div). Bare fences also arrive with a trailing newline from remark.
      const fenced = Boolean(lang) || /\n/.test(rawCode);
      if (!fenced) {
        return <code className={MD.code}>{props.children as ReactNode}</code>;
      }
      const code = rawCode.replace(/\n$/, "");
      if (DIAGRAM_LANGS.test(lang)) {
        return diagramBlock(lang, code, lightbox) ?? <CodeCard code={code} lang={lang} wrap={codeWrap} />;
      }
      return <CodeCard code={code} lang={lang} wrap={codeWrap} />;
    }) as (props: Record<string, unknown>) => ReactNode,
    pre: ((props: Record<string, unknown>) => <>{props.children as ReactNode}</>) as (
      props: Record<string, unknown>,
    ) => ReactNode,
    // GFM alignment rides the cell's style="text-align:*" (the `:---:` colons
    // compile to it) and colspan/rowspan ride the raw-HTML subset — the cell
    // mapping keeps every attribute, the class stays the family recipe
    th: ((props: Record<string, unknown>) => {
      const { node: _node, children, className: _drop, ...rest } = props;
      return (
        <th className={MD.th} {...(rest as object)}>
          {children as ReactNode}
        </th>
      );
    }) as (props: Record<string, unknown>) => ReactNode,
    td: ((props: Record<string, unknown>) => {
      const { node: _node, children, className: _drop, ...rest } = props;
      return (
        <td className={MD.td} {...(rest as object)}>
          {children as ReactNode}
        </td>
      );
    }) as (props: Record<string, unknown>) => ReactNode,
    dt: styled("dt", MD.dt),
    dd: styled("dd", MD.dd),
    mark: styled("mark", MD.mark),
    kbd: ((props: Record<string, unknown>) => <Kbd as="kbd">{props.children as ReactNode}</Kbd>) as (
      props: Record<string, unknown>,
    ) => ReactNode,
    table: (tableLabels
      ? (props: Record<string, unknown>) => <MarkdownTable {...(props as MarkdownTableProps)} labels={tableLabels} />
      : MarkdownTable) as (props: Record<string, unknown>) => ReactNode,
    img: MarkdownImage as (props: Record<string, unknown>) => ReactNode,
    video: (props) => {
      const Tag = "video" as "video";
      return (
        <Tag
          className={MD.video}
          controls
          poster={typeof props.poster === "string" ? props.poster : undefined}
          src={String(props.src ?? "")}
        >
          {props.children as ReactNode}
        </Tag>
      );
    },
  };
}
