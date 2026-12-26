// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Globe, Tag as TagIcon, Truck } from "lucide-react";
import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { imageAlt } from "../../lib/format.ts";
import { cn } from "../../styles/cn.ts";
import { META_ROW_SWIPE } from "../../styles/fragments.ts";
import type { CardProps } from "../cardParts.tsx";
import {
  EnginesLine,
  hasResultMeta,
  MetaLine,
  PrettyUrl,
  ResultArticle,
  ThumbZoomButton,
  Title,
} from "../cardParts.tsx";

export function ProductCard({ result, globals }: CardProps) {
  return (
    <ResultArticle priority={result.priority}>
      <div className="flex gap-4">
        {/* same doctrine as DefaultCard: no thumbnail, no 2xl cap */}
        <div className={cn("min-w-0 w-full", result.thumbnail ? "max-w-2xl" : "")}>
          <PrettyUrl globals={globals} result={result} />
          <div className="mt-1">
            <Title globals={globals} result={result} />
          </div>
          <MetaLine result={result} />
          {result.price || result.shipping || result.source_country ? (
            <div className={cn(META_ROW_SWIPE, "mt-1 min-h-5 gap-x-3")}>
              {result.price ? (
                <span className="inline-flex items-center gap-1 text-lg font-semibold text-ink">
                  <TagIcon className="size-4 shrink-0 text-ink-3" />
                  {result.price}
                </span>
              ) : null}
              {result.shipping ? (
                <span className="inline-flex items-center gap-1 text-xs text-ink-3">
                  <Truck className="size-3 shrink-0" />
                  {result.shipping}
                </span>
              ) : null}
              {result.source_country ? (
                <span className="inline-flex items-center gap-1 text-xs text-ink-3">
                  <Globe className="size-3 shrink-0" />
                  {result.source_country}
                </span>
              ) : null}
            </div>
          ) : null}
          {result.content_html ? <Snippet className="mt-1.5" contentHtml={result.content_html} /> : null}
        </div>
        {result.thumbnail ? (
          <ThumbZoomButton alt={imageAlt(result)} className="h-28 w-28" src={result.thumbnail} />
        ) : null}
      </div>
      <EnginesLine result={result} />
      {hasResultMeta(result) ? null : <div aria-hidden="true" className="mt-1 h-5" />}
    </ResultArticle>
  );
}
