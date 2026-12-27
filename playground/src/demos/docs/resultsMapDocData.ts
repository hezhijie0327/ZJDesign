// Pure serializable DemoDoc payloads — type-only imports only; Node-importable
// with zero JSX or React runtime imports. Generated copy keys live in demo.docsA.*.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const mapCardDocData: DemoDocData = {
  componentName: "MapCard",
  routeKey: "results/map-cards",
  sourcePath: "src/results/map/MapCard.tsx",
  importFrom: "@hezhijie0327/zjdesign/results/map",
  overview: {
    whenToUseKey: "demo.docsA.mapcWhen",
    variantGuide: [
      {
        label: "autoOpenMap (MapCard)",
        noteKey: "demo.docsA.mapcVarAutoMap",
      },
      {
        label: "autoOpen (MapResult)",
        noteKey: "demo.docsA.mapcVarAuto",
      },
      {
        label: "hasMap guard",
        noteKey: "demo.docsA.mapcVarHasMap",
      },
      {
        label: "Optional peer ol",
        noteKey: "demo.docsA.mapcVarPeer",
      },
    ],
  },
  api: {
    props: [
      {
        name: "result",
        type: "ResultItem",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.mapcPropResult",
      },
      {
        name: "globals",
        type: "GlobalData",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.mapcPropGlobals",
      },
      {
        name: "autoOpenMap",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsA.mapcPropAutoOpenMap",
      },
    ],
    types: [
      {
        name: "CardProps",
        definition:
          "{ result: ResultItem; globals: GlobalData; autoOpenMap?: boolean; eager?: boolean } — MapCard destructures only result, globals, autoOpenMap",
      },
      {
        name: "MapResultProps",
        definition:
          "{ longitude?: string; latitude?: string; boundingbox?: number[]; geojson?: unknown; label: string; autoOpen?: boolean; actions?: ReactNode } — latitude/longitude are STRING coordinates",
      },
    ],
    inheritanceKeys: ["demo.docsA.mapcInhLabelOnMapResult", "demo.docsA.mapcInhMapCardText"],
  },
  behavior: [
    "demo.docsA.mapcBehLazyOl",
    "demo.docsA.mapcBehBboxOrder",
    "demo.docsA.mapcBehOverMapControls",
    "demo.docsA.mapcBehMapLinks",
  ],
  materials: {
    summaryKey: "demo.docsA.mapcMatSummary",
    items: [
      {
        label: "CHIP_META_OUTLINE (toggle & links)",
        noteKey: "demo.docsA.mapcMatChip",
      },
      {
        label: "GLASS (MapResult copy pill)",
        noteKey: "demo.docsA.mapcMatGlass",
      },
    ],
    fragments: ["CHIP_META_OUTLINE", "GLASS"],
    fragmentsNoteKey: "demo.docsA.mapcMatNote",
  },
  related: [
    {
      route: "results/view-layouts",
      label: "ResultsView & layouts",
      noteKey: "demo.docsA.mapcRelLayouts",
    },
    {
      route: "results/card-gallery",
      label: "Specialized result cards",
      noteKey: "demo.docsA.mapcRelCards",
    },
    {
      route: "feedback/collapse",
      label: "Collapse",
      noteKey: "demo.docsA.mapcRelCollapse",
    },
    {
      route: "controls/copy-button",
      label: "CopyButton",
      noteKey: "demo.docsA.mapcRelCopy",
    },
  ],
};
