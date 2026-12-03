// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { lazy, memo, Suspense } from "react";
import type { CardProps } from "../cardParts.tsx";
import { CodeCard } from "./CodeCard.tsx";
import { DefaultCard } from "./DefaultCard.tsx";
import { FileCard } from "./FileCard.tsx";
import { KeyValueCard } from "./KeyValueCard.tsx";

/** The map card lazy-loads: OpenLayers is an OPTIONAL peer and the map
    chunk must not ride the results entry. */
const MapCard = lazy(() => import("../map/MapCard.tsx").then((m) => ({ default: m.MapCard })));

import { PackageCard } from "./PackageCard.tsx";
import { PaperCard } from "./PaperCard.tsx";
import { ProductCard } from "./ProductCard.tsx";
import { TorrentCard } from "./TorrentCard.tsx";
import { VideoCard } from "./VideoCard.tsx";

/** Per-template card dispatch for list views: one memoized component so
    re-renders from hotkey navigation skip unchanged rows. */
export const ResultCard = memo(function ResultCard(props: CardProps) {
  const { result } = props;
  switch (result.template) {
    case "images":
      return <DefaultCard {...props} />;
    case "videos":
      return <VideoCard {...props} />;
    case "torrent":
      return <TorrentCard {...props} />;
    case "map":
      return (
        <Suspense fallback={<div className="h-64 rounded-xl bg-surface-2/60" />}>
          <MapCard {...props} />
        </Suspense>
      );
    case "paper":
      return <PaperCard {...props} />;
    case "packages":
      return <PackageCard {...props} />;
    case "code":
      return <CodeCard {...props} />;
    case "file":
      return <FileCard {...props} />;
    case "keyvalue":
      return <KeyValueCard {...props} />;
    case "products":
      return <ProductCard {...props} />;
    default:
      return <DefaultCard {...props} />;
  }
});
// memo: list items only change selection styling on their wrapper (the page
// renders the ring there), so unchanged props let hotkey navigation skip the
// whole card subtree
