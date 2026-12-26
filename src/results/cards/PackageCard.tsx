// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Calendar, ExternalLink, Scale, Star, User } from "lucide-react";
import type { ReactNode } from "react";
import { Tag } from "../../atoms/Tag/Tag.tsx";
import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { formatDate } from "../../lib/format.ts";
import { cn } from "../../styles/cn.ts";
import { CHIP_META_OUTLINE, META_ROW_SWIPE } from "../../styles/fragments.ts";
import type { CardProps } from "../cardParts.tsx";
import { PrettyUrl, resultSnippetClamp, TextResultCard, Title } from "../cardParts.tsx";

export function PackageCard({ result, globals }: CardProps) {
  const t = useZjT();
  // slot rhythm follows DefaultCard: url / title / meta / content / tags / links / engines
  const links: Array<{ icon: ReactNode; label: string; url: string }> = [];
  if (result.homepage) {
    links.push({ icon: <ExternalLink className="size-3" />, label: t("homepage"), url: result.homepage });
  }
  if (result.source_code_url && result.source_code_url !== result.url) {
    links.push({ icon: <ExternalLink className="size-3" />, label: t("repository"), url: result.source_code_url });
  }
  for (const [name, url] of Object.entries(result.project_links ?? {})) {
    if (url !== result.url) {
      links.push({ icon: <ExternalLink className="size-3" />, label: name, url });
    }
  }
  const metaBits = [
    result.published_date ? (
      <span className="inline-flex items-center gap-1" key="date">
        <Calendar className="size-3" />
        {formatDate(result.published_date)}
      </span>
    ) : null,
    result.maintainer ? (
      <span className="inline-flex items-center gap-1" key="author">
        <User className="size-3 shrink-0" />
        {t("author")}:
        <span className="text-ink-2" dir="auto">
          {result.maintainer}
        </span>
      </span>
    ) : null,
    result.popularity ? (
      <span className="inline-flex items-center gap-1" key="popularity">
        <Star className="size-3" />
        <span className="text-ink-2">{result.popularity}</span>
      </span>
    ) : null,
    result.license_name ? (
      <span className="inline-flex items-center gap-1" key="license">
        <Scale className="size-3 shrink-0" />
        {t("license")}:
        <span className="text-ink-2">
          {result.license_url ? (
            <a className="hover:text-accent hover:underline" href={result.license_url} rel="noreferrer" target="_blank">
              {result.license_name}
            </a>
          ) : (
            result.license_name
          )}
        </span>
      </span>
    ) : null,
    result.version ? <span key="version">v{result.version}</span> : null,
  ].filter(Boolean);
  const footerChips = [
    ...links.map((link) => (
      <a className={CHIP_META_OUTLINE} href={link.url} key={link.url} rel="noreferrer" target="_blank">
        {link.icon}
        {link.label}
      </a>
    )),
    ...(result.tags ?? []).map((tag) => (
      <Tag key={`tag-${tag}`} size="xs">
        #{tag}
      </Tag>
    )),
  ];
  const footer = footerChips.length > 0 ? footerChips : null;
  const snippetClamp = resultSnippetClamp(metaBits.length > 0, Boolean(footer || result.metadata));
  return (
    <TextResultCard footer={footer} result={result} priority={result.priority}>
      <PrettyUrl globals={globals} result={result} />
      <div className="mt-1">
        <Title globals={globals} result={result} />
      </div>
      {metaBits.length > 0 ? (
        <div className={cn(META_ROW_SWIPE, "mt-1 min-h-5 gap-1 text-xs text-ink-3")}>
          {metaBits.map((bit, index) => (
            <span className="inline-flex items-center gap-1" key={index}>
              {index > 0 ? <span className="text-ink-3"> · </span> : null}
              {bit}
            </span>
          ))}
        </div>
      ) : null}
      {result.content_html ? (
        <Snippet {...snippetClamp} chipToggle className="mt-1.5 max-w-prose" contentHtml={result.content_html} />
      ) : null}
    </TextResultCard>
  );
}
