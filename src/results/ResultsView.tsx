// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * Renders the result collection for the page's detected layout — one switch
 * as the single category → presentation mapping (the mixed-search blocks
 * reuse the same views per category in CategoryBlocks).
 */

import { memo, type ReactNode } from "react";
import { AppsGrid } from "./AppsGrid.tsx";
import { CardList, entriesOf } from "./CardList.tsx";
import { CategoryBlocks } from "./CategoryBlocks.tsx";
import { DictionaryCard } from "./cards/DictionaryCard.tsx";
import { PaperCard } from "./cards/PaperCard.tsx";
import { FilesGrid } from "./FilesGrid.tsx";
import { ImageGrid } from "./image/ImageGrid.tsx";
import type { ResultsLayout } from "./layout.ts";
import { MusicGrid } from "./MusicGrid.tsx";
import { PackageGrid } from "./PackageGrid.tsx";
import { PosterGrid } from "./PosterGrid.tsx";
import { ProductGrid } from "./ProductGrid.tsx";
import type { GlobalData, ResultItem } from "./types.ts";
import { VideoGrid } from "./VideoGrid.tsx";

/** memo: the AI answer streams through the page-level state -- every chunk
    re-renders ResultsPage, and this tree (hundreds of result rows) must not
    reconcile along; its props are stable references during a stream. */
export const ResultsView = memo(function ResultsView({
  layout,
  results,
  globals,
  selected,
  collapsedBlocks,
  onToggleBlock,
}: {
  layout: ResultsLayout;
  results: ResultItem[];
  globals: GlobalData;
  selected: number;
  collapsedBlocks: Record<string, boolean>;
  onToggleBlock: (key: string) => void;
}) {
  let view: ReactNode;
  switch (layout.kind) {
    case "images":
      view = <ImageGrid results={results} />;
      break;
    case "videos":
      view = <VideoGrid globals={globals} results={results} selected={selected} />;
      break;
    case "music":
      view = <MusicGrid globals={globals} results={results} selected={selected} />;
      break;
    case "movies":
      view = <PosterGrid globals={globals} results={results} selected={selected} />;
      break;
    case "apps":
      view = <AppsGrid globals={globals} results={results} selected={selected} />;
      break;
    case "packages":
      view = <PackageGrid globals={globals} results={results} selected={selected} />;
      break;
    case "files":
      view = <FilesGrid globals={globals} results={results} selected={selected} />;
      break;
    case "products":
      view = <ProductGrid globals={globals} results={results} selected={selected} />;
      break;
    case "dictionary":
      view = <DictionaryCardList globals={globals} results={results} selected={selected} />;
      break;
    case "science":
      view = <PaperCardList globals={globals} results={results} selected={selected} />;
      break;
    case "list":
      // category intent page: a pure relevance-ordered list in which every
      // type keeps its own card - extracting a type into a strip would break
      // the relevance order. space-y keeps highlighted (selected / hovered)
      // cards from touching, matching the mixed-block lists.
      view = (
        <CardList autoOpenMap={layout.autoOpenMap} entries={entriesOf(results)} globals={globals} selected={selected} />
      );
      break;
    case "mixed":
      view = (
        <CategoryBlocks
          autoOpenMap={layout.autoOpenMap}
          collapsedBlocks={collapsedBlocks}
          globals={globals}
          onToggleBlock={onToggleBlock}
          results={results}
          selected={selected}
        />
      );
      break;
  }
  // one breathing offset below the filter row: grids get more, card lists
  // and blocks sit tighter; mixed needs the relative wrapper for stacking
  const wrapper =
    layout.kind === "mixed"
      ? "relative mt-2"
      : layout.kind === "list" || layout.kind === "dictionary" || layout.kind === "science"
        ? "mt-2"
        : "mt-4";
  return <div className={wrapper}>{view}</div>;
});

function DictionaryCardList({
  globals,
  results,
  selected,
}: {
  globals: GlobalData;
  results: ResultItem[];
  selected: number;
}) {
  return (
    <CardList
      entries={entriesOf(results)}
      globals={globals}
      renderItem={(result) => <DictionaryCard globals={globals} result={result} />}
      selected={selected}
    />
  );
}

function PaperCardList({
  globals,
  results,
  selected,
}: {
  globals: GlobalData;
  results: ResultItem[];
  selected: number;
}) {
  return (
    <CardList
      entries={entriesOf(results)}
      globals={globals}
      renderItem={(result) => <PaperCard globals={globals} result={result} />}
      selected={selected}
    />
  );
}
