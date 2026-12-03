// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * Mixed search: one collapsible block per original search category (pure
 * relevance order inside), in tab order by default; every block renders the
 * same full presentation as its single-category page and can be folded away
 * via its header.
 */

import { useMemo } from "react";
import { categoryLabel } from "../ai/categories.ts";
import type { AiTranslate } from "../ai/types.ts";
import { Collapse } from "../components/index.ts";
import { useZjT } from "../i18n/index.ts";
import { AppsGrid } from "./AppsGrid.tsx";
import { collectBlocks } from "./blocks.ts";
import { CardList } from "./CardList.tsx";
import { DictionaryCard } from "./cards/DictionaryCard.tsx";
import { FilesGrid } from "./FilesGrid.tsx";
import { GroupHeader } from "./GroupHeader.tsx";
import { ImageGrid } from "./image/ImageGrid.tsx";
import { MusicGrid } from "./MusicGrid.tsx";
import { PackageGrid } from "./PackageGrid.tsx";
import { PosterGrid } from "./PosterGrid.tsx";
import { ProductGrid } from "./ProductGrid.tsx";
import type { GlobalData, ResultItem } from "./types.ts";
import { VideoGrid } from "./VideoGrid.tsx";

/** The grid views for the categories that have one; everything else falls
    back to the standard card list (papers/packages cards dispatch inside).
    Grid cells take `indexOffset` so hotkey indices stay page-global. */
function CategoryCollectionView({
  category,
  results,
  globals,
  selected,
  indexOffset,
  autoOpenMap,
}: {
  category: string;
  results: ResultItem[];
  globals: GlobalData;
  selected: number;
  indexOffset: number;
  autoOpenMap: boolean;
}) {
  switch (category) {
    case "images":
    case "stock images":
      return <ImageGrid results={results} />;
    case "videos":
      return <VideoGrid globals={globals} indexOffset={indexOffset} results={results} selected={selected} />;
    case "music":
      return <MusicGrid globals={globals} indexOffset={indexOffset} results={results} selected={selected} />;
    case "files":
      return <FilesGrid globals={globals} indexOffset={indexOffset} results={results} selected={selected} />;
    case "movies":
      return <PosterGrid globals={globals} indexOffset={indexOffset} results={results} selected={selected} />;
    case "packages":
      return <PackageGrid globals={globals} indexOffset={indexOffset} results={results} selected={selected} />;
    case "apps":
      return <AppsGrid globals={globals} indexOffset={indexOffset} results={results} selected={selected} />;
    case "products":
      return <ProductGrid globals={globals} indexOffset={indexOffset} results={results} selected={selected} />;
    case "dictionaries":
    case "define":
      // same presentation as the !dictionaries single-category page
      return (
        <CardList
          entries={results.map((result, index) => ({ result, index: indexOffset + index }))}
          globals={globals}
          renderItem={(result) => <DictionaryCard globals={globals} result={result} />}
          selected={selected}
        />
      );
    default:
      return (
        <CardList
          autoOpenMap={autoOpenMap}
          entries={results.map((result, index) => ({ result, index: indexOffset + index }))}
          globals={globals}
          selected={selected}
          spaced={false}
        />
      );
  }
}

export function CategoryBlocks({
  results,
  globals,
  selected,
  autoOpenMap,
  collapsedBlocks,
  onToggleBlock,
}: {
  results: ResultItem[];
  globals: GlobalData;
  selected: number;
  autoOpenMap: boolean;
  collapsedBlocks: Record<string, boolean>;
  onToggleBlock: (key: string) => void;
}) {
  const t = useZjT() as unknown as AiTranslate;
  // one block per original search category, in first-appearance (tab) order
  const blocks = useMemo(() => collectBlocks(results), [results]);
  const orderedKeys = [...blocks.keys()];
  return (
    <>
      {orderedKeys.map((key) => {
        const items = blocks.get(key) ?? [];
        const collapsed = Boolean(collapsedBlocks[key]);
        const blockResults = items.map(({ result }) => result);
        const indexOffset = items[0]?.index ?? 0;
        return (
          <section className="paper-chapter mt-6 first:mt-0" data-block-key={key} key={key}>
            <GroupHeader
              category={key}
              collapsed={collapsed}
              count={items.length}
              label={categoryLabel(key, t)}
              onToggle={() => {
                onToggleBlock(key);
              }}
            />
            <Collapse className={collapsed ? "" : "mt-1"} open={!collapsed} unmountAfterHide>
              <div className="space-y-1">
                <CategoryCollectionView
                  autoOpenMap={autoOpenMap}
                  category={key}
                  globals={globals}
                  indexOffset={indexOffset}
                  results={blockResults}
                  selected={selected}
                />
              </div>
            </Collapse>
          </section>
        );
      })}
    </>
  );
}
