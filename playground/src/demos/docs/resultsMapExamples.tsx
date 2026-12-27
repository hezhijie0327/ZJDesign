// JSX scenario examples for results/map-cards — imported ONLY by the lazy
// results-map demo chunk. autoOpen={false} keeps maps closed (no OpenLayers
// download or tile requests on initial mount) and specimens deterministic.

import { MapResult } from "@hezhijie0327/zjdesign/results/map";
import { ExternalLink } from "lucide-react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

function MapResultCoordsSpecimen() {
  return (
    <div className="space-y-2">
      <MapResult autoOpen={false} label="West Lake map" latitude="30.2741" longitude="120.1551" />
      <p className="font-mono text-xs text-ink-3">autoOpen = false · 30.2741, 120.1551</p>
    </div>
  );
}

const MAP_COORDS_CODE = `import { MapResult } from "@hezhijie0327/zjdesign/results/map";

export function MapResultCollapsedCoordinates() {
  return (
    <div className="space-y-2">
      <MapResult autoOpen={false} label="West Lake map" latitude="30.2741" longitude="120.1551" />
      <p className="font-mono text-xs text-ink-3">autoOpen = false · 30.2741, 120.1551</p>
    </div>
  );
}
`;

function MapResultBboxSpecimen() {
  return (
    <div className="space-y-2">
      <MapResult
        actions={
          <a
            className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 font-mono text-xs text-accent"
            href="https://www.openstreetmap.org/"
            rel="noreferrer"
            target="_blank"
          >
            OpenStreetMap <ExternalLink aria-hidden="true" className="size-3" />
          </a>
        }
        autoOpen={false}
        boundingbox={[121.468, 31.227, 121.479, 31.234]}
        label="People's Square area map"
      />
    </div>
  );
}

const MAP_BBOX_CODE = `import { MapResult } from "@hezhijie0327/zjdesign/results/map";
import { ExternalLink } from "lucide-react";

export function MapResultBoundingBoxActions() {
  return (
    <div className="space-y-2">
      <MapResult
        actions={
          <a
            className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 font-mono text-xs text-accent"
            href="https://www.openstreetmap.org/"
            rel="noreferrer"
            target="_blank"
          >
            OpenStreetMap <ExternalLink aria-hidden="true" className="size-3" />
          </a>
        }
        autoOpen={false}
        boundingbox={[121.468, 31.227, 121.479, 31.234]}
        label="People's Square area map"
      />
    </div>
  );
}
`;

export const mapResultDocExamples: readonly DemoDocExample[] = [
  {
    id: "coords-closed",
    filename: "MapResultCollapsedCoordinates.tsx",
    titleKey: "demo.docsA.mapcExCoordsClosedTitle",
    rationaleKey: "demo.docsA.mapcExCoordsClosedWhy",
    code: MAP_COORDS_CODE,
    specimen: <MapResultCoordsSpecimen />,
  },
  {
    id: "bbox-actions",
    filename: "MapResultBoundingBoxActions.tsx",
    titleKey: "demo.docsA.mapcExBboxActionsTitle",
    rationaleKey: "demo.docsA.mapcExBboxActionsWhy",
    code: MAP_BBOX_CODE,
    specimen: <MapResultBboxSpecimen />,
  },
];
