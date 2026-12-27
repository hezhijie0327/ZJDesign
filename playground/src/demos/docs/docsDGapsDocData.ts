// Pure serializable DemoDoc data for the 5 component-role routes in gaps.tsx.
// Type-only imports only; Node-importable and JSON-serializable.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const tooltipDocData: DemoDocData = {
  componentName: "Tooltip",
  routeKey: "controls/tooltip",
  sourcePath: "src/elements/Tooltip/Tooltip.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.tooltip.when",
    variantGuide: [
      { label: "side top/bottom/left/right", noteKey: "demo.docsD.tooltip.varSides" },
      { label: "always", noteKey: "demo.docsD.tooltip.varAlways" },
      { label: "container (top layer)", noteKey: "demo.docsD.tooltip.varContainer" },
    ],
  },
  api: {
    props: [
      {
        name: "content",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.tooltip.propContent",
      },
      {
        name: "side",
        type: "TooltipSide",
        typeDetail: '"top" | "bottom" | "left" | "right"',
        defaultValue: '"top"',
        noteKey: "demo.docsD.tooltip.propSide",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.tooltip.propChildren",
      },
      { name: "always", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsD.tooltip.propAlways" },
      {
        name: "container",
        type: "HTMLElement | null",
        defaultValue: "undefined",
        noteKey: "demo.docsD.tooltip.propContainer",
      },
    ],
    types: [{ name: "TooltipSide", definition: '"top" | "bottom" | "left" | "right"' }],
    inheritanceKeys: ["demo.docsD.tooltip.inhStandalone"],
  },
  behavior: ["demo.docsD.tooltip.behIntent", "demo.docsD.tooltip.behA11y", "demo.docsD.tooltip.behClamp"],
  materials: {
    summaryKey: "demo.docsD.tooltip.matSummary",
    items: [{ label: "directional glass entry", noteKey: "demo.docsD.tooltip.matMotion" }],
    fragments: ["GLASS_STRONG"],
    fragmentsNoteKey: "demo.docsD.tooltip.matFrag",
  },
  related: [
    { route: "feedback/popover", label: "Popover", noteKey: "demo.docsD.tooltip.relPopover" },
    { route: "controls/icon-button", label: "IconButton", noteKey: "demo.docsD.tooltip.relIconButton" },
    { route: "controls/button", label: "Button", noteKey: "demo.docsD.tooltip.relButton" },
  ],
};

export const scrollShadowDocData: DemoDocData = {
  componentName: "ScrollShadow",
  routeKey: "feedback/scroll-surfaces",
  sourcePath: "src/elements/ScrollShadow/ScrollShadow.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.scroll.when",
    variantGuide: [
      { label: "orientation", noteKey: "demo.docsD.scroll.varOrientation" },
      { label: "fade", noteKey: "demo.docsD.scroll.varFade" },
      { label: "4px edge-only mask", noteKey: "demo.docsD.scroll.varEdgeOnly" },
      { label: "scrollbarNone", noteKey: "demo.docsD.scroll.varScrollbar" },
    ],
  },
  api: {
    props: [
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.scroll.propChildren",
      },
      {
        name: "orientation",
        type: '"vertical" | "horizontal"',
        defaultValue: '"vertical"',
        noteKey: "demo.docsD.scroll.propOrientation",
      },
      { name: "maxHeight", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.scroll.propMaxHeight" },
      {
        name: "scrollbarNone",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsD.scroll.propScrollbarNone",
      },
      {
        name: "onReachBottom",
        type: "() => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.scroll.propOnReach",
      },
      { name: "fade", type: "number", defaultValue: "14", noteKey: "demo.docsD.scroll.varFade" },
    ],
    inheritanceKeys: ["demo.docsD.scroll.inhStandalone"],
  },
  behavior: ["demo.docsD.scroll.behObserver", "demo.docsD.scroll.behRtl", "demo.docsD.scroll.behTouch"],
  materials: {
    summaryKey: "demo.docsD.scroll.matSummary",
    items: [{ label: "alpha mask-image (not overlay divs)", noteKey: "demo.docsD.scroll.matMask" }],
    fragments: ["SCROLLBAR_NONE"],
    fragmentsNoteKey: "demo.docsD.scroll.matFrag",
  },
  related: [
    { route: "results/flow", label: "Mixed flow & infinite scroll", noteKey: "demo.docsD.scroll.relFlow" },
    { route: "data/list", label: "List", noteKey: "demo.docsD.scroll.relList" },
    { route: "data/table", label: "Table", noteKey: "demo.docsD.scroll.relTable" },
  ],
};

export const shareSheetDocData: DemoDocData = {
  componentName: "ShareSheet",
  routeKey: "feedback/share-sheet",
  sourcePath: "src/elements/ShareSheet/ShareSheet.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.share.when",
    variantGuide: [
      { label: "covers 1–9 same-origin", noteKey: "demo.docsD.share.varCovers" },
      { label: "open / onClose", noteKey: "demo.docsD.share.varOpen" },
      { label: "primary action shift", noteKey: "demo.docsD.share.varActions" },
    ],
  },
  api: {
    props: [
      { name: "open", type: "boolean", defaultValue: "—", required: true, noteKey: "demo.docsD.share.propOpen" },
      {
        name: "onClose",
        type: "() => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.share.propOnClose",
      },
      { name: "href", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.share.propHref" },
      {
        name: "cardTitle",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.share.propCardTitle",
      },
      {
        name: "cardSubtitle",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.share.propCardSubtitle",
      },
      {
        name: "covers",
        type: "readonly string[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.share.propCovers",
      },
      {
        name: "fileName",
        type: "string",
        defaultValue: '"share-card.png"',
        noteKey: "demo.docsD.share.propFileName",
      },
      {
        name: "labels",
        type: "ShareSheetLabels",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.share.propLabels",
      },
    ],
    types: [
      {
        name: "ShareSheetLabels",
        definition:
          "{ title: string; eyebrow?: string; hint: string; saveCard: string; copyLink: string; copied: string; systemShare: string; cardMaking: string; cardAlt: string }",
      },
    ],
    inheritanceKeys: [
      "demo.docsD.share.propBrandLines",
      "demo.docsD.share.propShareMeta",
      "demo.docsD.share.inhStandalone",
    ],
  },
  behavior: ["demo.docsD.share.behComposeCard", "demo.docsD.share.behSaveFallback", "demo.docsD.share.behPlaceholders"],
  related: [
    { route: "scenes/poster-share", label: "PosterShareSheet", noteKey: "demo.docsD.share.relPoster" },
    { route: "data/qr-code", label: "QRCode", noteKey: "demo.docsD.share.relQr" },
    { route: "paper/postmark-component", label: "Postmark", noteKey: "demo.docsD.share.relPostmark" },
    { route: "controls/copy-button", label: "CopyButton", noteKey: "demo.docsD.share.relCopy" },
  ],
};

export const blockDocData: DemoDocData = {
  componentName: "Block",
  routeKey: "feedback/block-family",
  sourcePath: "src/elements/Block/Block.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.block.when",
    variantGuide: [
      { label: "default titled CARD panel", noteKey: "demo.docsD.block.varTitled" },
      { label: "bare", noteKey: "demo.docsD.block.varBare" },
      { label: "title omitted (extra too)", noteKey: "demo.docsD.block.varNoTitle" },
      { label: "MotionProvider gate", noteKey: "demo.docsD.block.varMotion" },
    ],
  },
  api: {
    props: [
      { name: "title", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.block.propTitle" },
      { name: "extra", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.block.propExtra" },
      { name: "bare", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsD.block.propBare" },
      { name: "padding", type: "string", defaultValue: '"p-5"', noteKey: "demo.docsD.block.propPadding" },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.block.propChildren",
      },
    ],
    types: [{ name: "MotionProviderProps", definition: "{ enabled?: boolean; children: ReactNode }" }],
    inheritanceKeys: ["demo.docsD.block.propMotionEnabled", "demo.docsD.block.inhStandalone"],
  },
  behavior: ["demo.docsD.block.behRefCount", "demo.docsD.block.behMaterials", "demo.docsD.block.behLayout"],
  materials: {
    summaryKey: "demo.docsD.block.matSummary",
    items: [{ label: "header / EYEBROW title", noteKey: "demo.docsD.block.matTitle" }],
    fragments: ["CARD", "EYEBROW"],
    fragmentsNoteKey: "demo.docsD.block.matFrag",
  },
  related: [
    { route: "controls/switch", label: "Switch", noteKey: "demo.docsD.block.relSwitch" },
    { route: "feedback/collapse", label: "Collapse", noteKey: "demo.docsD.block.relCollapse" },
    { route: "layout/page-frame", label: "Page frame", noteKey: "demo.docsD.block.relFrame" },
    { route: "feedback/alert", label: "Alert", noteKey: "demo.docsD.block.relAlert" },
  ],
};

export const postmarkDocData: DemoDocData = {
  componentName: "Postmark",
  routeKey: "paper/postmark-component",
  sourcePath: "src/matter/Postmark/Postmark.tsx",
  importFrom: "@hezhijie0327/zjdesign/paper",
  overview: {
    whenToUseKey: "demo.docsD.postmark.when",
    variantGuide: [
      { label: "tone accent / warning", noteKey: "demo.docsD.postmark.varTone" },
      { label: "decorative vs informative", noteKey: "demo.docsD.postmark.varDecorative" },
      { label: "size & -12deg angle", noteKey: "demo.docsD.postmark.varSizeTilt" },
      { label: "animate", noteKey: "demo.docsD.postmark.varAnimate" },
    ],
  },
  api: {
    props: [
      { name: "label", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.postmark.propLabel" },
      { name: "date", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.postmark.propDate" },
      {
        name: "tone",
        type: "PostmarkTone",
        typeDetail: '"accent" | "warning"',
        defaultValue: '"accent"',
        noteKey: "demo.docsD.postmark.propTone",
      },
      {
        name: "decorative",
        type: "boolean",
        defaultValue: "true",
        noteKey: "demo.docsD.postmark.propDecorative",
      },
      { name: "animate", type: "boolean", defaultValue: "false", noteKey: "demo.docsD.postmark.propAnimate" },
    ],
    types: [{ name: "PostmarkTone", definition: '"accent" | "warning"' }],
    inheritanceKeys: ["demo.docsD.postmark.inhSpan"],
  },
  behavior: ["demo.docsD.postmark.behRoles", "demo.docsD.postmark.behScale", "demo.docsD.postmark.matNote"],
  related: [
    { route: "paper/tape", label: "Tape", noteKey: "demo.docsD.postmark.relTape" },
    { route: "scenes/receipt-card", label: "ReceiptCard", noteKey: "demo.docsD.postmark.relReceipt" },
    { route: "feedback/dossier", label: "DossierSheet", noteKey: "demo.docsD.postmark.relDossier" },
    { route: "paper/paper-note", label: "paper-note", noteKey: "demo.docsD.postmark.relPaperNote" },
  ],
};
