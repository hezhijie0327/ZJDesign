// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { isValidElement, type ReactNode } from "react";
import { Image } from "../../atoms/Image/Image.tsx";
import { sourceByAnchor } from "../../lib/citations.ts";
import { MarkdownTable } from "../../markdown/MarkdownTable/MarkdownTable.tsx";
import { MD } from "../../markdown/md.ts";
import { slugifyHeading } from "../../markdown/slug.ts";
import { cn } from "../../styles/cn.ts";
import { CITE_CHIP_PHANTOM } from "../../styles/fragments.ts";
import { AiCitationMarker } from "../AiCitationMarker.tsx";
import type { CitationMap } from "../citations.ts";
import { citedOrder } from "../citations.ts";
import { classifyMarkdownHref } from "../urlSafety.ts";
import type { AiSourceMeta } from "./aiOverview.ts";

/** The props react-markdown hands to component overrides (hast props, whose
 *  shape varies per tag -- hence the index signature). */
type MdProps = {
  alt?: string;
  children?: ReactNode;
  className?: string;
  href?: string;
  id?: string;
  src?: string;
  [key: string]: unknown;
};

function textOf(node: unknown): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement(node)) {
    return textOf((node.props as { children?: unknown }).children);
  }
  return "";
}

// The family editorial levels (DESIGN.md §5.1) with anchor ids stamped via
// the shared `slugifyHeading` rule (matches `extractToc` so `AnswerToc` links
// land). MODULE LEVEL so component identity never rebuilds per render.
// `node` (HAST) is destructured out and never spread onto the DOM tag.
function MdHeading({
  children,
  className,
  level,
  id,
  node: _node,
}: MdProps & { level: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" }) {
  const Tag = level;
  const slug = slugifyHeading(textOf(children));
  const resolvedId = id?.trim() ? id : slug || undefined;
  return (
    <Tag className={cn(MD[level], className)} dir="auto" id={resolvedId}>
      {children}
    </Tag>
  );
}

/** Markdown figure images: `Image` atom (load fade + slot-preserving
 *  `data-media-failed` tile, no hardcoded English fallback copy) rendering a
 *  live `<img>` so `LightboxRoot` delegation still finds it. */
function MdImage({ alt, src }: { alt?: string; src?: string }) {
  return (
    <Image
      alt={alt ?? ""}
      className={MD.img}
      fallbackClassName={cn(MD.img, "flex items-center gap-2 bg-surface-2 px-3 py-2 text-xs text-ink-3")}
      src={src ?? ""}
    />
  );
}

/** Answer markdown component overrides over `Markdown`'s family map.
 *  `code` and `pre` are INTENTIONALLY omitted: `StreamingBlocks` then renders
 *  open code fences in canonical `<CodeCard highlight={false}>` `.code-card`
 *  shells (plain code visible immediately, Shiki once on close) and closed
 *  fences through `Markdown`'s own `code` mapping (`CodeCard` + native
 *  `MermaidBlock`/diagram routing + inline `MD.code`). */
export function markdownComponents(
  meta: AiSourceMeta[],
  onCite: ((index: number) => void) | undefined,
  _settled: boolean,
  _figureLightbox: boolean,
  citationMap?: CitationMap,
): Record<string, (props: MdProps) => ReactNode> {
  const orderedGlobals = citationMap ? citedOrder(citationMap) : null;
  const external = ({ children, href }: MdProps) => {
    const link = classifyMarkdownHref(href);
    if (!link) {
      return <span>{children}</span>;
    }
    if (!link.external) {
      return (
        <a className={MD.a} href={link.href}>
          {children}
        </a>
      );
    }
    return (
      <a className={MD.a} href={link.href} rel="noopener noreferrer" target="_blank">
        {children}
      </a>
    );
  };
  return {
    a: ({ children, href }) => {
      const m = /^#ref-(\d+)$/.exec(href ?? "");
      if (!m) {
        return external({ children, href });
      }
      const anchor = Number.parseInt(m[1] ?? "", 10);
      if (Number.isNaN(anchor) || anchor <= 0) {
        return external({ children, href });
      }
      // Anchors are local slots when a citation map was applied, global `n`
      // when `citeToLinks` ran without a map.
      const globalN = orderedGlobals ? (orderedGlobals[anchor - 1] ?? anchor) : anchor;
      const source = orderedGlobals
        ? (meta.find((row) => row.n === globalN) ?? sourceByAnchor(meta, anchor))
        : sourceByAnchor(meta, anchor);
      if (!source) {
        return <span className={CITE_CHIP_PHANTOM}>[{globalN}]</span>;
      }
      return <AiCitationMarker n={source.n ?? globalN} onCite={onCite} source={source} />;
    },
    h1: (props: MdProps) => <MdHeading {...props} level="h1" />,
    h2: (props: MdProps) => <MdHeading {...props} level="h2" />,
    h3: (props: MdProps) => <MdHeading {...props} level="h3" />,
    h4: (props: MdProps) => <MdHeading {...props} level="h4" />,
    h5: (props: MdProps) => <MdHeading {...props} level="h5" />,
    h6: (props: MdProps) => <MdHeading {...props} level="h6" />,
    img: ({ alt, src, node: _node }) => <MdImage alt={alt} src={src} />,
    li: ({ children }) => (
      <li className={MD.li} dir="auto">
        {children}
      </li>
    ),
    p: ({ children, className }) => (
      <p className={cn(MD.p, className)} dir="auto">
        {children}
      </p>
    ),
    section: ({ children, className }) =>
      className?.includes("footnotes") ? (
        <section className="mt-4 border-t border-line pt-2 text-xs text-ink-2">{children}</section>
      ) : (
        <section className={className}>{children}</section>
      ),
    table: (props: MdProps) => (
      <div dir="auto">
        <MarkdownTable node={props.node}>{props.children}</MarkdownTable>
      </div>
    ),
  };
}
