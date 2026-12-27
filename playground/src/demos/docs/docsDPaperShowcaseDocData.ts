// Pure serializable DemoDoc data for the 4 component-role routes in paper-showcase.tsx.
// Type-only imports only; Node-importable and JSON-serializable.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const polaroidDocData: DemoDocData = {
  componentName: "PolaroidCard",
  routeKey: "scenes/polaroid",
  sourcePath: "src/matter/PolaroidCard/PolaroidCard.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.polaroid.when",
    variantGuide: [
      { label: 'fit="cover" / "contain"', noteKey: "demo.docsD.polaroid.varFit" },
      { label: "tape vs tapes", noteKey: "demo.docsD.polaroid.varTape" },
      { label: 'tilt="auto"', noteKey: "demo.docsD.polaroid.varTilt" },
      { label: "overlay slots", noteKey: "demo.docsD.polaroid.varOverlays" },
    ],
  },
  api: {
    props: [
      { name: "src", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.polaroid.propSrc" },
      { name: "alt", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.polaroid.propAlt" },
      { name: "fit", type: '"cover" | "contain"', defaultValue: '"cover"', noteKey: "demo.docsD.polaroid.propFit" },
      { name: "loading", type: '"lazy" | "eager"', defaultValue: '"lazy"', noteKey: "demo.docsD.polaroid.propLoading" },
      { name: "tape", type: "PaperTapeProps", defaultValue: "undefined", noteKey: "demo.docsD.polaroid.propTape" },
      { name: "tapes", type: "PaperTapeProps[]", defaultValue: "undefined", noteKey: "demo.docsD.polaroid.propTapes" },
      { name: "seed", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.polaroid.propSeed" },
      {
        name: "tilt",
        type: '"none" | "ccw" | "cw" | "auto"',
        defaultValue: '"none"',
        noteKey: "demo.docsD.polaroid.propTilt",
      },
      { name: "badge", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.polaroid.propBadge" },
      { name: "badgeEnd", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.polaroid.propBadgeEnd" },
      {
        name: "photoOverlay",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsD.polaroid.propPhotoOverlay",
      },
      { name: "children", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.polaroid.propChildren" },
    ],
    types: [
      { name: "PaperTapeProps", definition: "{ corner?: TapeCorner; seed: string; className?: string }" },
      { name: "TapeCorner", definition: '"start" | "end" | "center"' },
    ],
    inheritanceKeys: ["demo.docsD.polaroid.inhSlots"],
  },
  behavior: [
    "demo.docsD.polaroid.behTiltExact",
    "demo.docsD.polaroid.behConcentric",
    "demo.docsD.polaroid.behReceiptPair",
  ],
  materials: {
    summaryKey: "demo.docsD.polaroid.matSummary",
    items: [{ label: "Tape strips (w-20)", noteKey: "demo.docsD.polaroid.matTape" }],
    fragments: ["PAPER_CARD"],
    fragmentsNoteKey: "demo.docsD.polaroid.matFrag",
  },
  related: [
    { route: "paper/tape", label: "Tape", noteKey: "demo.docsD.polaroid.relTape" },
    { route: "scenes/receipt-card", label: "ReceiptCard", noteKey: "demo.docsD.polaroid.relReceipt" },
    { route: "paper/paper-note", label: "paper-note", noteKey: "demo.docsD.polaroid.relPaperSheet" },
    { route: "atoms/image-atom", label: "Image & ImageGrid", noteKey: "demo.docsD.polaroid.relImageAtom" },
  ],
};

export const posterShareDocData: DemoDocData = {
  componentName: "PosterShareSheet",
  routeKey: "scenes/poster-share",
  sourcePath: "src/elements/PosterShareSheet/PosterShareSheet.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.poster.when",
    variantGuide: [
      { label: "open / onClose", noteKey: "demo.docsD.poster.varOpen" },
      { label: "memoized compose", noteKey: "demo.docsD.poster.varCompose" },
      { label: "aspectRatio lock", noteKey: "demo.docsD.poster.varAspect" },
      { label: "qrProps styling", noteKey: "demo.docsD.poster.varQrOverride" },
    ],
  },
  api: {
    props: [
      { name: "open", type: "boolean", defaultValue: "—", required: true, noteKey: "demo.docsD.poster.propOpen" },
      {
        name: "onClose",
        type: "() => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.poster.propOnClose",
      },
      { name: "href", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.poster.propHref" },
      {
        name: "compose",
        type: "(qrSvg: string) => Promise<Blob>",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.poster.propCompose",
      },
      {
        name: "aspectRatio",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.poster.propAspectRatio",
      },
      {
        name: "fileName",
        type: "string",
        defaultValue: '"share-card.png"',
        noteKey: "demo.docsD.poster.propFileName",
      },
      {
        name: "qrProps",
        type: "Partial<QRCodeProps>",
        defaultValue: "undefined",
        noteKey: "demo.docsD.poster.propQrProps",
      },
      { name: "summary", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.poster.propSummary" },
      {
        name: "labels",
        type: "PosterShareSheetLabels",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.poster.propLabels",
      },
      {
        name: "shareTitle",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsD.poster.propShare",
      },
      {
        name: "shareText",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsD.poster.propShare",
      },
    ],
    types: [
      {
        name: "PosterShareSheetLabels",
        definition:
          "{ title: string; eyebrow?: string; hint: string; saveCard: string; copyLink: string; copied: string; systemShare: string; cardMaking: string; cardAlt: string; qrHint?: string; sendImage?: string }",
      },
    ],
    inheritanceKeys: ["demo.docsD.poster.inhTypesLabels", "demo.docsD.poster.inhStandalone"],
  },
  behavior: [
    "demo.docsD.poster.behComposeLifecycle",
    "demo.docsD.poster.behMobileOrder",
    "demo.docsD.poster.behCapabilities",
    "demo.docsD.poster.behSaveStates",
  ],
  related: [
    { route: "feedback/share-sheet", label: "ShareSheet", noteKey: "demo.docsD.poster.relShareSheet" },
    { route: "data/qr-code", label: "QRCode", noteKey: "demo.docsD.poster.relQr" },
    { route: "scenes/polaroid", label: "PolaroidCard & ReceiptCard", noteKey: "demo.docsD.poster.relPolaroid" },
    { route: "print/print-button", label: "PrintButton", noteKey: "demo.docsD.poster.relPrint" },
  ],
};

export const tagGraphDocData: DemoDocData = {
  componentName: "TagGraphCard",
  routeKey: "data/tag-graph",
  sourcePath: "src/matter/TagGraphCard/TagGraphCard.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.tag.when",
    variantGuide: [
      { label: "graph null / empty / ready", noteKey: "demo.docsD.tag.varGraphData" },
      { label: "error", noteKey: "demo.docsD.tag.varError" },
      { label: "activeTag + onSelectTag", noteKey: "demo.docsD.tag.varFilter" },
      { label: "focusTag handover", noteKey: "demo.docsD.tag.varHandover" },
    ],
  },
  api: {
    props: [
      {
        name: "graph",
        type: "TagGraph | null",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.tag.propGraph",
      },
      {
        name: "activeTag",
        type: "string | null",
        defaultValue: "null",
        noteKey: "demo.docsD.tag.propActiveTag",
      },
      {
        name: "onSelectTag",
        type: "(tag: string | null) => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.tag.propOnSelectTag",
      },
      { name: "query", type: "string", defaultValue: '""', noteKey: "demo.docsD.tag.propQuery" },
      { name: "title", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.tag.propTitle" },
      { name: "error", type: "boolean", defaultValue: "false", noteKey: "demo.docsD.tag.propError" },
      { name: "focusTag", type: "string | null", defaultValue: "null", noteKey: "demo.docsD.tag.propFocusTag" },
      {
        name: "onFocusConsumed",
        type: "() => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.tag.propFocusTag",
      },
    ],
    types: [
      { name: "TagGraph", definition: "{ nodes: TagGraphNode[]; edges: TagGraphEdge[] }" },
      { name: "TagGraphNode", definition: "{ tag: string; uses: number }" },
      { name: "TagGraphEdge", definition: "{ a: string; b: string; w: number }" },
    ],
    inheritanceKeys: ["demo.docsD.tag.inhStandalone"],
  },
  behavior: [
    "demo.docsD.tag.behFocusMissing",
    "demo.docsD.tag.behCollapse",
    "demo.docsD.tag.behReduced",
    "demo.docsD.tag.behNeighbors",
    "demo.docsD.tag.behSeed",
  ],
  materials: {
    summaryKey: "demo.docsD.tag.matSummary",
    items: [{ label: "neighbor chips", noteKey: "demo.docsD.tag.matChips" }],
    fragments: ["CARD", "EYEBROW", "CHIP_OUTLINE", "CHIP_OUTLINE_IDLE"],
    fragmentsNoteKey: "demo.docsD.tag.matFrag",
  },
  related: [
    { route: "data/tag", label: "Tag", noteKey: "demo.docsD.tag.relTag" },
    { route: "controls/input", label: "Input", noteKey: "demo.docsD.tag.relInput" },
    { route: "results/flow", label: "Mixed flow & infinite scroll", noteKey: "demo.docsD.tag.relResultsFlow" },
  ],
};

export const sealedDossierDocData: DemoDocData = {
  componentName: "SealedDossier",
  routeKey: "scenes/sealed-dossier",
  sourcePath: "src/matter/SealedDossier/SealedDossier.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.sealed.when",
    variantGuide: [
      { label: "locked base", noteKey: "demo.docsD.sealed.varLocked" },
      { label: "alt sibling unlock", noteKey: "demo.docsD.sealed.varSibling" },
      { label: "contentHtml open branch", noteKey: "demo.docsD.sealed.varOpen" },
      { label: "active variant", noteKey: "demo.docsD.sealed.varActive" },
    ],
  },
  api: {
    props: [
      {
        name: "base",
        type: "DossierVariant",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.sealed.propBase",
      },
      { name: "alt", type: "DossierVariant", defaultValue: "undefined", noteKey: "demo.docsD.sealed.propAlt" },
      {
        name: "active",
        type: '"base" | "alt"',
        defaultValue: '"base"',
        noteKey: "demo.docsD.sealed.propActive",
      },
      {
        name: "namespace",
        type: "string",
        defaultValue: '"dossier"',
        noteKey: "demo.docsD.sealed.propNamespace",
      },
      { name: "brand", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.sealed.propBrand" },
      {
        name: "postmarkLabel",
        type: "string",
        defaultValue: '"RESUME"',
        noteKey: "demo.docsD.sealed.propPostmarkLabel",
      },
      {
        name: "renderProse",
        type: "(html: string, needsKatex?: boolean) => ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.sealed.propRenderProse",
      },
      {
        name: "labels",
        type: "SealedDossierLabels",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.sealed.propLabels",
      },
    ],
    types: [
      {
        name: "DossierVariant",
        definition:
          "{ slug: string; title: string; date?: string; locked?: LockedEnvelope; contentHtml?: string; needsKatex?: boolean }",
      },
    ],
    inheritanceKeys: ["demo.docsD.sealed.inhVariantTypes", "demo.docsD.sealed.inhStandalone"],
  },
  behavior: [
    "demo.docsD.sealed.behUnlockParse",
    "demo.docsD.sealed.behRevealScroll",
    "demo.docsD.sealed.behActions",
    "demo.docsD.sealed.behCryptoSafety",
  ],
  related: [
    { route: "feedback/dossier", label: "DossierSheet", noteKey: "demo.docsD.sealed.relDossierSheet" },
    { route: "crypto/lock-screen", label: "LockScreen", noteKey: "demo.docsD.sealed.relLockScreen" },
    { route: "print/print-button", label: "PrintButton", noteKey: "demo.docsD.sealed.relPrint" },
    { route: "markdown/markdown", label: "Markdown", noteKey: "demo.docsD.sealed.relMarkdown" },
  ],
};
