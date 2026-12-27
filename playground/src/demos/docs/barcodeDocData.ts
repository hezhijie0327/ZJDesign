// Pure serializable Barcode documentation data — Node-importable for the
// agent-docs generator (type-only imports; zero JSX or React runtime imports).

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const barcodeDocData: DemoDocData = {
  componentName: "Barcode",
  routeKey: "data/barcode",
  sourcePath: "src/elements/Barcode/Barcode.tsx",
  importFrom: "@hezhijie0327/zjdesign",

  overview: {
    whenToUseKey: "demo.docsB.bcCodeWhen",
    variantGuide: [
      { label: "EAN/UPC retail guards", noteKey: "demo.docsB.bcCodeVarRetail" },
      { label: "Code 128 / Code 39", noteKey: "demo.docsB.bcCodeVarGeneral" },
      { label: "margin (ISO quiet zone)", noteKey: "demo.docsB.bcCodeVarMargin" },
      { label: "Workbench model vs BarcodeProps", noteKey: "demo.docsB.bcCodeVarBench" },
    ],
  },

  api: {
    props: [
      {
        name: "value",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.bcCodePropValue",
      },
      {
        name: "format",
        type: "BarcodeFormat",
        typeDetail: '"code128" | "code39" | "ean13" | "ean8" | "upca"',
        defaultValue: '"code128"',
        noteKey: "demo.docsB.bcCodePropFormat",
      },
      {
        name: "moduleWidth",
        type: "number",
        defaultValue: "2",
        noteKey: "demo.docsB.bcCodePropModuleWidth",
      },
      {
        name: "height",
        type: "number",
        defaultValue: "64",
        noteKey: "demo.docsB.bcCodePropHeight",
      },
      {
        name: "margin",
        type: "number",
        defaultValue: "undefined",
        noteKey: "demo.docsB.bcCodePropMargin",
      },
      {
        name: "color",
        type: "string",
        defaultValue: '"var(--ink)"',
        noteKey: "demo.docsB.bcCodePropColor",
      },
      {
        name: "guardColor",
        type: "string",
        defaultValue: '"var(--accent)"',
        noteKey: "demo.docsB.bcCodePropGuardColor",
      },
      {
        name: "bg",
        type: "string",
        defaultValue: '"var(--paper)"',
        noteKey: "demo.docsB.bcCodePropBg",
      },
      {
        name: "barStyle",
        type: "BarcodeBarStyle",
        typeDetail: '"square" | "rounded"',
        defaultValue: '"square"',
        noteKey: "demo.docsB.bcCodePropBarStyle",
      },
      {
        name: "showText",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsB.bcCodePropShowText",
      },
      {
        name: "textColor",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsB.bcCodePropTextColor",
      },
      {
        name: "lightbox",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsB.bcCodePropLightbox",
      },
    ],
    types: [
      { name: "BarcodeFormat", definition: '"code128" | "code39" | "ean13" | "ean8" | "upca"' },
      { name: "BarcodeBarStyle", definition: '"square" | "rounded"' },
      {
        name: "BarcodeSymbol",
        definition: "{ pattern: string; guards: readonly boolean[]; text: string; quietZone: number }",
      },
    ],
    inheritanceKeys: ["demo.docsB.bcCodeInheritClass", "demo.docsB.bcCodeInheritEncode"],
  },

  behavior: [
    "demo.docsB.bcCodeBehThrow",
    "demo.docsB.bcCodeBehRetail",
    "demo.docsB.bcCodeBehWorkbench",
    "demo.docsB.bcCodeBehA11y",
    "demo.docsB.bcCodeBehSvg",
    "demo.docsB.bcCodeMatGround",
    "demo.docsB.bcCodeMatQuiet",
  ],

  related: [
    { route: "data/qr-code", label: "QRCode", noteKey: "demo.docsB.bcCodeRelQr" },
    { route: "feedback/share-sheet", label: "ShareSheet", noteKey: "demo.docsB.bcCodeRelShareSheet" },
    { route: "scenes/poster-share", label: "PosterShareSheet", noteKey: "demo.docsB.bcCodeRelPosterShare" },
    { route: "controls/color-picker", label: "ColorPicker", noteKey: "demo.docsB.bcCodeRelColorPicker" },
  ],
};
