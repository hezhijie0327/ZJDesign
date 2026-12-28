// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ExternalLink, MapPin } from "lucide-react";
import { Snippet } from "../../elements/Snippet/Snippet.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { CHIP_META_OUTLINE } from "../../styles/fragments.ts";
import type { CardProps } from "../cardParts.tsx";
import { MetaLine, PrettyUrl, TextResultCard, Title } from "../cardParts.tsx";
import { MapResult } from "./MapResult.tsx";

export function MapCard({ result, globals, autoOpenMap }: CardProps) {
  const t = useZjT();
  const address = result.address;
  const addressLine = address
    ? [address.name, address.road, address.house_number, address.postcode, address.locality, address.country]
        .filter(Boolean)
        .join(", ")
    : "";
  const metaBits = [
    addressLine ? (
      <span className="inline-flex items-center gap-1" key="address">
        <MapPin className="size-3 shrink-0" />
        <span dir="auto">{addressLine}</span>
      </span>
    ) : null,
    ...(result.data ?? []).map((item) => (
      <span key={`${item.label}-${item.value}`}>
        {item.label}: <span className="text-ink-2">{item.value}</span>
      </span>
    )),
  ].filter(Boolean);
  const mapActions =
    result.map_links && result.map_links.length > 0
      ? result.map_links.map((link) => (
          <a className={CHIP_META_OUTLINE} href={link.url} key={link.url} rel="noreferrer" target="_blank">
            <ExternalLink className="size-3" />
            {link.label}
          </a>
        ))
      : undefined;
  return (
    <TextResultCard result={result} priority={result.priority}>
      <PrettyUrl globals={globals} result={result} />
      <div className="mt-1">
        <Title globals={globals} result={result} />
      </div>
      <MetaLine extra={metaBits} result={result} />
      {result.content_html ? (
        <Snippet
          chipToggle
          className="mt-1 max-w-prose"
          clampLines={2}
          contentHtml={result.content_html}
          previewPx={46}
          reserveSpace={false}
        />
      ) : null}
      <MapResult
        actions={mapActions}
        autoOpen={autoOpenMap}
        boundingbox={result.boundingbox}
        geojson={result.geojson}
        label={t("show_map")}
        latitude={result.latitude}
        longitude={result.longitude}
      />
    </TextResultCard>
  );
}
