// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ExternalLink, MapPin } from "lucide-react";
import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { CHIP_META_OUTLINE, META_ROW_SWIPE } from "../../styles/fragments.ts";
import type { CardProps } from "../cardParts.tsx";
import { EnginesLine, hasResultMeta, MetaLine, PrettyUrl, ResultArticle, Title } from "../cardParts.tsx";
import { MapResult } from "./MapResult.tsx";

export function MapCard({ result, globals, autoOpenMap }: CardProps) {
  const t = useZjT();
  const address = result.address;
  const addressLine = address
    ? [address.name, address.road, address.house_number, address.postcode, address.locality, address.country]
        .filter(Boolean)
        .join(", ")
    : "";
  return (
    <ResultArticle priority={result.priority}>
      <PrettyUrl globals={globals} result={result} />
      <div className="mt-1">
        <Title globals={globals} result={result} />
      </div>
      <MetaLine result={result} />
      {result.content_html ? <Snippet className="mt-1.5 max-w-prose" contentHtml={result.content_html} /> : null}
      {addressLine ? (
        <p className="mt-2 flex items-start gap-1 text-sm text-ink-2">
          <MapPin className="mt-0.5 size-3.5 shrink-0 text-ink-3" />
          <span dir="auto">{addressLine}</span>
        </p>
      ) : null}
      {result.data && result.data.length > 0 ? (
        <dl className={cn(META_ROW_SWIPE, "mt-1 min-h-5 gap-x-4 text-xs text-ink-3")}>
          {result.data.map((item) => (
            <div className="flex gap-1" key={item.label}>
              <dt>{item.label}:</dt>
              <dd className="text-ink-2">{item.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      <MapResult
        actions={
          result.map_links && result.map_links.length > 0 ? (
            <>
              {result.map_links.map((link) => (
                <a className={cn(CHIP_META_OUTLINE)} href={link.url} key={link.url} rel="noreferrer" target="_blank">
                  <ExternalLink className="size-3" />
                  {link.label}
                </a>
              ))}
            </>
          ) : undefined
        }
        autoOpen={autoOpenMap}
        boundingbox={result.boundingbox}
        geojson={result.geojson}
        label={t("show_map")}
        latitude={result.latitude}
        longitude={result.longitude}
      />
      <EnginesLine result={result} />
      {hasResultMeta(result) ? null : <div aria-hidden="true" className="mt-1 h-5" />}
    </ResultArticle>
  );
}
