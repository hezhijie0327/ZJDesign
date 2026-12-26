// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Activity, BookOpen, Calendar, ExternalLink, FileText, Quote, User } from "lucide-react";
import type { ReactNode } from "react";
import { Tag } from "../../atoms/Tag/Tag.tsx";
import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { formatDate, imageAlt } from "../../lib/format.ts";
import { cn } from "../../styles/cn.ts";
import { CHIP_META_ACCENT, CHIP_META_OUTLINE, META_ROW_SWIPE } from "../../styles/fragments.ts";
import type { CardProps } from "../cardParts.tsx";
import { PrettyUrl, resultSnippetClamp, TextResultCard, ThumbZoomButton, Title } from "../cardParts.tsx";

/** Scholarly layout (science intent, arxiv/pubmed/...): authors · venue ·
    date meta line, clamped abstract, PDF/HTML actions and a compact DOI
    link.  Non-paper results on a science page (e.g. pdb figures) degrade
    gracefully - the card simply renders without the paper-specific bits. */

export function PaperCard({ result, globals }: CardProps) {
  const t = useZjT();
  const venueBits: string[] = [];
  // the resolver preference is a full URL ("https://oadoi.org/") - normalize
  // it instead of prepending a scheme (which produced https://https//...)
  const doiBase = globals.doi_resolver.replace(/\/+$/, "");
  const doiHref = doiBase.startsWith("http") ? `${doiBase}/${result.doi}` : `https://${doiBase}/${result.doi}`;
  if (result.journal) {
    venueBits.push(result.journal);
  }
  if (result.volume) {
    venueBits.push(`vol. ${result.volume}`);
  }
  if (result.number) {
    venueBits.push(`no. ${result.number}`);
  }
  if (result.pages) {
    venueBits.push(`pp. ${result.pages}`);
  }
  let authors = result.author ?? "";
  if (result.authors && result.authors.length > 0) {
    authors = result.authors.slice(0, 3).join(", ");
    if (result.authors.length > 3) {
      authors += ` ${t("et_al")}`;
    }
  }
  const metaBits: Array<string | null | ReactNode> = [
    result.published_date ? (
      <span className="inline-flex items-center gap-1" key="date">
        <Calendar className="size-3" />
        {formatDate(result.published_date)}
      </span>
    ) : null,
    authors ? (
      <span className="inline-flex items-center gap-1" key="authors">
        <User className="size-3 shrink-0" />
        {authors}
      </span>
    ) : null,
    venueBits.length > 0 ? (
      <span className="inline-flex items-center gap-1" key="venue">
        <BookOpen className="size-3 shrink-0" />
        {venueBits.join(", ")}
      </span>
    ) : null,
    result.comments ? (
      <span className="inline-flex items-center gap-1" key="citations">
        <Quote className="size-3 shrink-0" />
        {result.comments}
      </span>
    ) : null,
  ];
  // every optional extra (PDF/HTML, DOI, citation note, subject tags) lives
  // in ONE footer row in a fixed order, so cards share the same skeleton no
  // matter which fields the source engine provides
  const hasMeta = metaBits.some(Boolean);
  const tags = result.tags ?? [];
  const footerChips = [
    result.pdf_url ? (
      <a className={CHIP_META_ACCENT} href={result.pdf_url} key="pdf" rel="noreferrer" target="_blank">
        <FileText className="size-3 shrink-0" />
        PDF
      </a>
    ) : null,
    result.html_url ? (
      <a className={CHIP_META_OUTLINE} href={result.html_url} key="html" rel="noreferrer" target="_blank">
        <ExternalLink className="size-3 shrink-0" />
        HTML
      </a>
    ) : null,
    result.doi ? (
      <a
        className={cn(CHIP_META_OUTLINE, "max-w-full font-mono")}
        dir="ltr"
        href={doiHref}
        key="doi"
        rel="noreferrer"
        target="_blank"
        title={`DOI ${result.doi}`}
      >
        <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
        <span className="truncate">{result.doi}</span>
      </a>
    ) : null,
    result.doi ? (
      <a
        className={CHIP_META_OUTLINE}
        href={`https://www.altmetric.com/details/doi/${result.doi}`}
        key="altmetric"
        rel="noreferrer"
        target="_blank"
        title="Altmetric"
      >
        <Activity className="size-3 shrink-0" />
        Altmetric
      </a>
    ) : null,
    ...tags.map((tag) => (
      <Tag key={`tag-${tag}`} size="xs">
        #{tag}
      </Tag>
    )),
  ].filter(Boolean);
  const footer = footerChips.length > 0 ? footerChips : null;
  const snippetClamp = resultSnippetClamp(hasMeta, Boolean(footer || result.metadata));
  return (
    <TextResultCard footer={footer} result={result} priority={result.priority}>
      <div className="flex h-full items-center gap-4">
        {/* same doctrine as DefaultCard: no thumbnail, no 2xl cap */}
        <div className={cn("min-w-0 w-full", result.thumbnail ? "max-w-2xl" : "")}>
          <PrettyUrl globals={globals} result={result} />
          <div className="mt-1">
            <Title globals={globals} result={result} />
          </div>
          {hasMeta ? (
            // single line that swipes horizontally when it overflows (same
            // interaction as the filter rows) - touch users can reach the
            // truncated tail, no hover needed
            <p className={cn(META_ROW_SWIPE, "mt-1 min-h-5 gap-1 text-xs text-ink-3")} dir="auto">
              {metaBits.filter(Boolean).map((bit, index) => (
                <span key={index}>
                  {index > 0 ? <span className="text-ink-3"> · </span> : null}
                  {bit}
                </span>
              ))}
            </p>
          ) : null}
          {result.content_html ? (
            <Snippet {...snippetClamp} chipToggle className="mt-1.5" contentHtml={result.content_html} />
          ) : null}
        </div>
        {result.thumbnail ? (
          <ThumbZoomButton alt={imageAlt(result)} className="h-28 w-28" src={result.thumbnail} />
        ) : null}
      </div>
    </TextResultCard>
  );
}
