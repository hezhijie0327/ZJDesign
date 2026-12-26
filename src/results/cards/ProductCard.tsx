// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Globe, Tag as TagIcon, Truck } from "lucide-react";
import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { imageAlt } from "../../lib/format.ts";
import { cn } from "../../styles/cn.ts";
import type { CardProps } from "../cardParts.tsx";
import {
  hasResultMeta,
  MetaLine,
  PrettyUrl,
  resultSnippetClamp,
  TextResultCard,
  ThumbZoomButton,
  Title,
} from "../cardParts.tsx";

export function ProductCard({ result, globals }: CardProps) {
  const priceBit = result.price ? (
    <span className="inline-flex items-center gap-1 font-semibold tabular-nums text-ink">
      <TagIcon className="size-3 shrink-0 text-ink-3" />
      {result.price}
    </span>
  ) : null;
  const shippingBit = result.shipping ? (
    <span className="inline-flex items-center gap-1 text-ink-3">
      <Truck className="size-3 shrink-0" />
      {result.shipping}
    </span>
  ) : null;
  const countryBit = result.source_country ? (
    <span className="inline-flex items-center gap-1 text-ink-3">
      <Globe className="size-3 shrink-0" />
      {result.source_country}
    </span>
  ) : null;
  const priceBits = [priceBit, shippingBit, countryBit].filter(Boolean);
  const snippetClamp = resultSnippetClamp(hasResultMeta(result) || priceBits.length > 0, Boolean(result.metadata));
  return (
    <TextResultCard result={result} priority={result.priority}>
      <div className="flex h-full items-center gap-4">
        {/* same doctrine as DefaultCard: no thumbnail, no 2xl cap */}
        <div className={cn("min-w-0 w-full", result.thumbnail ? "max-w-2xl" : "")}>
          <PrettyUrl globals={globals} result={result} />
          <div className="mt-1">
            <Title globals={globals} result={result} />
          </div>
          <MetaLine extra={priceBits} result={result} />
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
