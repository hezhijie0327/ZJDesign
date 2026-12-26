// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ArrowDown, ArrowUp, Calendar, Download, FileText, Magnet, Package } from "lucide-react";
import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { formatDate, formatFilesize } from "../../lib/format.ts";
import { cn } from "../../styles/cn.ts";
import { CHIP_META_OUTLINE, META_ROW_SWIPE, TILE_ACCENT_SOFT } from "../../styles/fragments.ts";
import type { CardProps } from "../cardParts.tsx";
import { PrettyUrl, resultSnippetClamp, TextResultCard, Title } from "../cardParts.tsx";

/** File-share layout: the magnet link doubles as the card's primary action
    tile, health stats read as a colored seeder/leecher strip - the
    "transfer" reading of the files category. */

export function TorrentCard({ result, globals }: CardProps) {
  const t = useZjT();
  const size = formatFilesize(result.filesize);
  const metaBits = [
    result.seed !== undefined ? (
      <span className="inline-flex items-center gap-1" key="seed">
        <ArrowUp className="size-3 text-ok" />
        <span className="font-semibold text-ok">{result.seed}</span>
        {t("seeder")}
      </span>
    ) : null,
    result.leech !== undefined ? (
      <span className="inline-flex items-center gap-1" key="leech">
        <ArrowDown className="size-3 text-danger" />
        <span className="font-semibold text-danger">{result.leech}</span>
        {t("leecher")}
      </span>
    ) : null,
    size ? (
      <span className="inline-flex items-center gap-1" key="size">
        <FileText className="size-3" />
        {size}
      </span>
    ) : null,
    result.files ? (
      <span className="inline-flex items-center gap-1" key="files">
        <Package className="size-3" />
        {result.files} {t("files")}
      </span>
    ) : null,
    result.published_date ? (
      <span className="inline-flex items-center gap-1" key="date">
        <Calendar className="size-3" />
        {formatDate(result.published_date)}
      </span>
    ) : null,
  ].filter(Boolean);
  const snippetClamp = resultSnippetClamp(metaBits.length > 0, Boolean(result.torrentfile || result.metadata));
  const footer = result.torrentfile ? (
    <a className={CHIP_META_OUTLINE} href={result.torrentfile}>
      <Download className="size-3" />
      {t("torrent_file")}
    </a>
  ) : null;
  return (
    <TextResultCard footer={footer} result={result} priority={result.priority}>
      <div className="flex gap-4">
        {result.magnetlink ? (
          <a
            aria-label={t("magnet_link")}
            className={cn(TILE_ACCENT_SOFT, "grid size-14 shrink-0 self-start place-items-center rounded-xl")}
            href={result.magnetlink}
            title={t("magnet_link")}
          >
            <Magnet className="size-6" />
          </a>
        ) : (
          <span className="grid size-14 shrink-0 self-start place-items-center rounded-xl bg-surface-2 text-ink-3">
            <FileText className="size-6" />
          </span>
        )}
        <div className="min-w-0 flex-1">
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
        </div>
      </div>
    </TextResultCard>
  );
}
