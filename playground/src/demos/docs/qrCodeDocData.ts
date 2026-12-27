// Pure serializable QRCode documentation data — safe to import in Node
// (agent-docs generator) with zero JSX/React runtime imports. Prose fields are
// StringKey values resolved against EN/ZH catalogs; type/default literals are data.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const qrCodeDocData: DemoDocData = {
  componentName: "QRCode",
  routeKey: "data/qr-code",
  sourcePath: "src/elements/QRCode/QRCode.tsx",
  importFrom: "@hezhijie0327/zjdesign",

  overview: {
    whenToUseKey: "demo.data.qrCodeDocWhen",
    variantGuide: [
      { label: "square · fused", noteKey: "demo.data.qrCodeDocStyleSquare" },
      { label: "rounded · amber", noteKey: "demo.data.qrCodeDocStyleRounded" },
      { label: "circle · separate", noteKey: "demo.data.qrCodeDocStyleCircle" },
      { label: "icon · center badge", noteKey: "demo.data.qrCodeDocStyleCenter" },
      { label: "cornerIcon · finder cores", noteKey: "demo.data.qrCodeDocStyleCorners" },
      { label: "wifiQrValue · Wi-Fi", noteKey: "demo.data.qrCodeDocStyleWifi" },
    ],
  },

  api: {
    props: [
      {
        name: "value",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.data.qrCodeDocPropValue",
      },
      {
        name: "size",
        type: "number",
        defaultValue: "128",
        noteKey: "demo.data.qrCodeDocPropSize",
      },
      {
        name: "margin",
        type: "number",
        defaultValue: "3",
        noteKey: "demo.data.qrCodeDocPropMargin",
      },
      {
        name: "color",
        type: "string",
        defaultValue: '"var(--ink)"',
        noteKey: "demo.data.qrCodeDocPropColor",
      },
      {
        name: "bg",
        type: "string",
        defaultValue: '"var(--paper)"',
        noteKey: "demo.data.qrCodeDocPropBg",
      },
      {
        name: "ecc",
        type: '"L" | "M" | "Q" | "H"',
        defaultValue: "undefined",
        noteKey: "demo.data.qrCodeDocPropEcc",
      },
      {
        name: "version",
        type: "number",
        defaultValue: "undefined",
        noteKey: "demo.data.qrCodeDocPropVersion",
      },
      {
        name: "dotStyle",
        type: "QRCodeDotStyle",
        typeDetail: '"square" | "rounded" | "circle"',
        defaultValue: '"square"',
        noteKey: "demo.data.qrCodeDocPropDotStyle",
      },
      {
        name: "dotFusion",
        type: "boolean",
        defaultValue: "true",
        noteKey: "demo.data.qrCodeDocPropDotFusion",
      },
      {
        name: "eyeStyle",
        type: "QRCodeEyeStyle",
        typeDetail: '"square" | "rounded" | "circle"',
        defaultValue: '"square"',
        noteKey: "demo.data.qrCodeDocPropEyeStyle",
      },
      {
        name: "eyeColor",
        type: "string",
        defaultValue: '"var(--accent)"',
        noteKey: "demo.data.qrCodeDocPropEyeColor",
      },
      {
        name: "alignmentColor",
        type: "string",
        defaultValue: '"var(--ok)"',
        noteKey: "demo.data.qrCodeDocPropAlignmentColor",
      },
      {
        name: "icon",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.data.qrCodeDocPropIcon",
      },
      {
        name: "cornerIcon",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.data.qrCodeDocPropCornerIcon",
      },
      {
        name: "cornerPositions",
        type: "readonly QRCodeCornerPosition[]",
        typeDetail: '"topLeft" | "topRight" | "bottomLeft"',
        defaultValue: "undefined",
        noteKey: "demo.data.qrCodeDocPropCornerPositions",
      },
      {
        name: "iconShape",
        type: '"circle" | "roundedSquare"',
        defaultValue: '"circle"',
        noteKey: "demo.data.qrCodeDocPropIconShape",
      },
      {
        name: "iconBadgeBg",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.data.qrCodeDocPropIconBadgeBg",
      },
      {
        name: "lightbox",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.data.qrCodeDocPropLightbox",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.data.qrCodeDocPropClassName",
      },
    ],
    types: [
      { name: "QRCodeDotStyle", definition: '"square" | "rounded" | "circle"' },
      { name: "QRCodeEyeStyle", definition: '"square" | "rounded" | "circle"' },
      { name: "QRCodeCornerPosition", definition: '"topLeft" | "topRight" | "bottomLeft"' },
    ],
    inheritanceKeys: [
      "demo.data.qrCodeDocInheritInterface",
      "demo.data.qrCodeDocInheritTextColor",
      "demo.data.qrCodeDocInheritBadgeBg",
      "demo.data.qrCodeDocInheritSvg",
    ],
  },

  behavior: [
    "demo.data.qrCodeDocBehAutoEcc",
    "demo.data.qrCodeDocBehVersionFallback",
    "demo.data.qrCodeDocBehQuietZone",
    "demo.data.qrCodeDocBehMonochrome",
    "demo.data.qrCodeDocBehLightbox",
    "demo.data.qrCodeDocBehWifi",
    "demo.data.qrCodeDocBehCapacity",
  ],

  materials: {
    summaryKey: "demo.data.qrCodeDocMatSummary",
    items: [
      { label: "bg · --paper / --surface", noteKey: "demo.data.qrCodeDocMatGround" },
      { label: "color · eyeColor · alignmentColor", noteKey: "demo.data.qrCodeDocMatInks" },
      { label: "host card · PAPER_CARD / CARD", noteKey: "demo.data.qrCodeDocMatHostCard" },
      { label: "canvas print source", noteKey: "demo.data.qrCodeDocMatPrintSource" },
    ],
    fragments: ["PAPER_CARD", "CARD", "CARD_FLAT"],
    fragmentsNoteKey: "demo.data.qrCodeDocMatFragmentNote",
  },

  related: [
    { route: "data/barcode", label: "Barcode", noteKey: "demo.data.qrCodeDocRelBarcode" },
    { route: "feedback/share-sheet", label: "ShareSheet", noteKey: "demo.data.qrCodeDocRelShareSheet" },
    { route: "scenes/poster-share", label: "PosterShareSheet", noteKey: "demo.data.qrCodeDocRelPosterShare" },
    { route: "controls/color-picker", label: "ColorPicker", noteKey: "demo.data.qrCodeDocRelColorPicker" },
  ],
};
