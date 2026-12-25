// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { AppsGrid } from "./AppsGrid.tsx";
import { CardList, entriesOf } from "./CardList.tsx";
import { DictionaryCard } from "./cards/DictionaryCard.tsx";
import { PaperCard } from "./cards/PaperCard.tsx";
import { FilesGrid } from "./FilesGrid.tsx";
import { ImageResultsGrid } from "./image/ImageResultsGrid.tsx";
import { MixedFlow } from "./MixedFlow.tsx";
import { MusicGrid } from "./MusicGrid.tsx";
import { PackageGrid } from "./PackageGrid.tsx";
import { PosterGrid } from "./PosterGrid.tsx";
import { ProductGrid } from "./ProductGrid.tsx";
import type { GlobalData, ResultItem } from "./types.ts";
import { VideoGrid } from "./VideoGrid.tsx";

export interface CollectionProps {
  /** Detected `ResultsLayout.kind` or a category id (for mixed strips). */
  kind: string;
  results: ResultItem[];
  globals: GlobalData;
  selected: number;
  autoOpenMap?: boolean;
  /** "grid" = category's full presentation; "strip" = one-row horizontal strip. */
  variant?: "grid" | "strip";
  indexOffset?: number;
}

/** THE single category → presentation mapping shared by `ResultsView`
 *  (category pages, `variant="grid"`) and `MixedFlow` strips (`variant` toggles
 *  strip vs grid). Explicit `variant` prop flows down into every grid — no
 *  descendant-selector CSS overrides and no duplicate card-list wrappers. */
export function Collection({
  kind,
  results,
  globals,
  selected,
  autoOpenMap = false,
  variant = "grid",
  indexOffset = 0,
}: CollectionProps) {
  switch (kind) {
    case "images":
    case "stock images":
      return <ImageResultsGrid layout={variant} results={results} />;
    case "videos":
      return (
        <VideoGrid globals={globals} indexOffset={indexOffset} layout={variant} results={results} selected={selected} />
      );
    case "music":
      return (
        <MusicGrid globals={globals} indexOffset={indexOffset} layout={variant} results={results} selected={selected} />
      );
    case "movies":
      return (
        <PosterGrid
          globals={globals}
          indexOffset={indexOffset}
          layout={variant}
          results={results}
          selected={selected}
        />
      );
    case "files":
      return (
        <FilesGrid globals={globals} indexOffset={indexOffset} layout={variant} results={results} selected={selected} />
      );
    case "packages":
      return (
        <PackageGrid
          globals={globals}
          indexOffset={indexOffset}
          layout={variant}
          results={results}
          selected={selected}
        />
      );
    case "apps":
      return (
        <AppsGrid globals={globals} indexOffset={indexOffset} layout={variant} results={results} selected={selected} />
      );
    case "products":
      return (
        <ProductGrid
          globals={globals}
          indexOffset={indexOffset}
          layout={variant}
          results={results}
          selected={selected}
        />
      );
    case "dictionary":
      if (variant === "strip") return null;
      return (
        <CardList
          entries={entriesOf(results)}
          globals={globals}
          renderItem={(result) => <DictionaryCard globals={globals} result={result} />}
          selected={selected}
        />
      );
    case "science":
      if (variant === "strip") return null;
      return (
        <CardList
          entries={entriesOf(results)}
          globals={globals}
          renderItem={(result) => <PaperCard globals={globals} result={result} />}
          selected={selected}
        />
      );
    case "mixed":
      return <MixedFlow autoOpenMap={autoOpenMap} globals={globals} results={results} selected={selected} />;
    default:
      if (variant === "strip") return null;
      return <CardList autoOpenMap={autoOpenMap} entries={entriesOf(results)} globals={globals} selected={selected} />;
  }
}
