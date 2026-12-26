// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ArrowDown, ArrowUp, Calendar, Download, FileText, Magnet, Package } from "lucide-react";
import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { formatDate, formatFilesize } from "../../lib/format.ts";
import { cn } from "../../styles/cn.ts";
import { CHIP_TOUCH, META_ROW_SWIPE, TILE_ACCENT_SOFT } from "../../styles/fragments.ts";
import type { CardProps } from "../cardParts.tsx";
import { EnginesLine, PrettyUrl, ResultArticle, Title } from "../cardParts.tsx";

/** File-share layout: the magnet link doubles as the card's primary action
    tile, health stats read as a colored seeder/leecher strip - the
    "transfer" reading of the files category. */

export function TorrentCard({ result, globals }: CardProps) {
  const t = useZjT();
  const size = formatFilesize(result.filesize);
  const hasMeta = Boolean(
    result.seed !== undefined || result.leech !== undefined || size || result.files || result.published_date,
  );
  return (
    <ResultArticle priority={result.priority}>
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
          <div className={cn(META_ROW_SWIPE, "mt-1 min-h-5 gap-x-4 text-xs text-ink-3")}>
            {result.seed !== undefined ? (
              <span className="inline-flex items-center gap-1">
                <ArrowUp className="size-3 text-ok" />
                <span className="font-semibold text-ok">{result.seed}</span>
                {t("seeder")}
              </span>
            ) : null}
            {result.leech !== undefined ? (
              <span className="inline-flex items-center gap-1">
                <ArrowDown className="size-3 text-danger" />
                <span className="font-semibold text-danger">{result.leech}</span>
                {t("leecher")}
              </span>
            ) : null}
            {size ? (
              <span className="inline-flex items-center gap-1">
                <FileText className="size-3" />
                {size}
              </span>
            ) : null}
            {result.files ? (
              <span className="inline-flex items-center gap-1">
                <Package className="size-3" />
                {result.files} {t("files")}
              </span>
            ) : null}
            {result.published_date ? (
              <span className="inline-flex items-center gap-1">
                <Calendar className="size-3" />
                {formatDate(result.published_date)}
              </span>
            ) : null}
          </div>
          {result.content_html ? <Snippet className="mt-1.5 max-w-prose" contentHtml={result.content_html} /> : null}
          {result.torrentfile ? (
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
              <a className={cn(CHIP_TOUCH, "text-ink-2 transition-colors hover:text-ink")} href={result.torrentfile}>
                <Download className="size-3" />
                {t("torrent_file")}
              </a>
            </div>
          ) : null}
          <EnginesLine result={result} />
          {hasMeta ? null : <div aria-hidden="true" className="mt-1 h-5" />}
        </div>
      </div>
    </ResultArticle>
  );
}
