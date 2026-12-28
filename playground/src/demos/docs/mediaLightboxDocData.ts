// Pure serializable documentation data for media/lightbox-direct.
// Type-only imports only — safe to import directly from Node.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const lightboxDirectDocData = {
  componentName: "LightboxViewer",
  routeKey: "media/lightbox-direct",
  sourcePath: "src/media/LightboxViewer.tsx",
  importFrom: "@hezhijie0327/zjdesign/media",
  overview: {
    whenToUseKey: "demo.docsC.lbDirectWhen",
    variantGuide: [
      { label: "Lightbox (controlled shell)", noteKey: "demo.docsC.lbDirectVarShell" },
      { label: "LightboxViewer (gallery)", noteKey: "demo.docsC.lbDirectVarViewer" },
      { label: 'kind: "img" | "svg" | "model"', noteKey: "demo.docsC.lbDirectVarKinds" },
      { label: "results ImageLightbox (desk)", noteKey: "demo.docsC.lbDirectVarDesk" },
    ],
  },
  api: {
    props: [
      {
        name: "items",
        type: "LightboxItem[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.lbViewerPropItems",
      },
      {
        name: "initialIndex",
        type: "number",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.lbViewerPropInitialIndex",
      },
      {
        name: "onClose",
        type: "() => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.lbViewerPropOnClose",
      },
      {
        name: "open",
        type: "boolean",
        defaultValue: "—",
        noteKey: "demo.docsC.lbViewerPropOpen",
      },
      {
        name: "labels",
        type: "LightboxLabels",
        typeDetail:
          "close? · zoomIn? · zoomOut? · prev? · next? · zoomReset? · download? · fullscreen? · exitFullscreen? (string)",
        defaultValue: "—",
        noteKey: "demo.docsC.lbViewerPropLabels",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.lbViewerPropClassName",
      },
    ],
    types: [
      {
        name: "LightboxItem",
        definition:
          '| { alt: string; kind: "img"; src: string }\n  | { alt: string; html: string; kind: "svg" }\n  | { alt: string; format?: ModelFormat; kind: "model"; poster?: string; src: string }',
      },
    ],
    inheritanceKeys: ["demo.docsC.lbViewerInherit"],
  },
  behavior: [
    "demo.docsC.lbViewerBehNativeShell",
    "demo.docsC.lbViewerBehControlledVsMount",
    "demo.docsC.lbViewerBehZoomKeys",
    "demo.docsC.lbViewerBehZoomPanScope",
    "demo.docsC.lbViewerBehModelItem",
    "demo.docsC.lbShellBehNoCloseChrome",
    "demo.docsC.lbShellBehStageVariant",
    "demo.docsC.lbDirectBehDeskHash",
    "demo.docsC.lbDirectBehDeskContextAndLinks",
  ],
  materials: {
    summaryKey: "demo.docsC.lbDirectMatSummary",
    items: [
      { label: "opaque bg-surface dialog + bg-bg mat", noteKey: "demo.docsC.lbDirectMatPaper" },
      { label: "GLASS_ICON_BTN over-stage discs", noteKey: "demo.docsC.lbDirectMatGlassDisc" },
      { label: "--scrim vs --scrim-modal", noteKey: "demo.docsC.lbDirectMatScrim" },
    ],
    fragments: ["GLASS_ICON_BTN"],
    fragmentsNoteKey: "demo.docsC.lbDirectMatFragNote",
  },
  related: [
    { route: "feedback/lightbox", label: "Lightbox", noteKey: "demo.docsC.relLightboxRoot" },
    { route: "results/image-grid", label: "Image grid", noteKey: "demo.docsC.relImageResultsGrid" },
    { route: "atoms/image-atom", label: "Image & ImageGrid", noteKey: "demo.docsC.relImageAtomShort" },
  ],
} satisfies DemoDocData;
