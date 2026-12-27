// Pure serializable documentation data for the component-role routes in
// paper.tsx. Design-token and skill routes in that file intentionally keep
// their independent layouts and never import this module.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const paperTapeDocData = {
  componentName: "Tape",
  routeKey: "paper/tape",
  sourcePath: "src/atoms/Tape/Tape.tsx",
  importFrom: "@hezhijie0327/zjdesign/paper",
  overview: {
    whenToUseKey: "demo.docsC.tapeWhen",
    variantGuide: [
      { label: 'corner="start" | "end"', noteKey: "demo.docsC.tapeVarSide" },
      { label: 'corner="center"', noteKey: "demo.docsC.tapeVarCenter" },
      { label: "corner omitted", noteKey: "demo.docsC.tapeVarSeedSide" },
      { label: "seed omitted", noteKey: "demo.docsC.tapeVarNoSeed" },
    ],
  },
  api: {
    props: [
      {
        name: "seed",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.tapePropSeed",
      },
      {
        name: "corner",
        type: "TapeCorner",
        typeDetail: '"start" | "end" | "center"',
        defaultValue: "—",
        noteKey: "demo.docsC.tapePropCorner",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.tapePropClassName",
      },
    ],
    types: [{ name: "TapeCorner", definition: '"start" | "end" | "center"' }],
    inheritanceKeys: ["demo.docsC.tapeInherit"],
  },
  behavior: [
    "demo.docsC.tapeBehPhysicsNumbers",
    "demo.docsC.tapeBehHashBits",
    "demo.docsC.tapeBehAriaSkin",
    "demo.docsC.tapeBehParentClearance",
    "demo.docsC.tapeBehPaperSheetSibling",
  ],
  materials: {
    summaryKey: "demo.docsC.tapeMatSummary",
    items: [
      { label: "TAPE", noteKey: "demo.docsC.tapeMatFragment" },
      { label: ".paper-tape fiber skin", noteKey: "demo.docsC.tapeMatSkin" },
      { label: "z-10 + pointer-events-none", noteKey: "demo.docsC.tapeMatLayer" },
    ],
    fragments: ["TAPE"],
    fragmentsNoteKey: "demo.docsC.tapeMatFragNote",
  },
  related: [
    { route: "paper/paper-note", label: "paper-note", noteKey: "demo.docsC.relPaperSheet" },
    { route: "paper/note-sheet", label: "Note sheet", noteKey: "demo.docsC.relNoteRow" },
    { route: "paper/postmark-component", label: "Postmark", noteKey: "demo.docsC.relPostmark" },
  ],
} satisfies DemoDocData;

export const paperSheetDocData = {
  componentName: "PaperSheet",
  routeKey: "paper/paper-note",
  sourcePath: "src/elements/PaperSheet/PaperSheet.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.paperWhen",
    variantGuide: [
      { label: "tape vs tapes", noteKey: "demo.docsC.paperVarTape" },
      { label: "tilt", noteKey: "demo.docsC.paperVarTilt" },
      { label: "ruled + list", noteKey: "demo.docsC.paperVarRuledList" },
      { label: "blank", noteKey: "demo.docsC.paperVarBlank" },
    ],
  },
  api: {
    props: [
      {
        name: "tape",
        type: "PaperTapeProps",
        typeDetail: "{ seed: string; corner?: TapeCorner; className?: string }",
        defaultValue: "—",
        noteKey: "demo.docsC.paperPropTape",
      },
      {
        name: "tapes",
        type: "PaperTapeProps[]",
        defaultValue: "—",
        noteKey: "demo.docsC.paperPropTapes",
      },
      {
        name: "tilt",
        type: '"none" | "ccw" | "cw" | "auto"',
        defaultValue: '"none"',
        noteKey: "demo.docsC.paperPropTilt",
      },
      {
        name: "ruled",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsC.paperPropRuled",
      },
      {
        name: "blank",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsC.paperPropBlank",
      },
      {
        name: "list",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsC.paperPropList",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.paperPropClassName",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.paperPropChildren",
      },
    ],
    inheritanceKeys: ["demo.docsC.paperInherit"],
  },
  behavior: [
    "demo.docsC.paperBehAutoRules",
    "demo.docsC.paperBehAsymmetricAngles",
    "demo.docsC.paperBehTapesPrecedence",
    "demo.docsC.paperBehThreeLayers",
    "demo.docsC.paperBehNoSheetSeed",
  ],
  materials: {
    summaryKey: "demo.docsC.paperMatSummary",
    items: [
      { label: ".paper-note + --paper-optical-layers", noteKey: "demo.docsC.paperMatFace" },
      { label: ".paper-contour drop-shadow chain", noteKey: "demo.docsC.paperMatContour" },
      { label: "DIVIDE_LIST", noteKey: "demo.docsC.paperMatList" },
    ],
    fragments: ["DIVIDE_LIST"],
    fragmentsNoteKey: "demo.docsC.paperMatFragNote",
  },
  related: [
    { route: "paper/tape", label: "Tape", noteKey: "demo.docsC.relTape" },
    { route: "paper/note-sheet", label: "Note sheet", noteKey: "demo.docsC.relNoteRow" },
    { route: "ai/documents", label: "ReportPaper, DocumentView & DeckView", noteKey: "demo.docsC.relReportPaper" },
  ],
} satisfies DemoDocData;

export const noteRowDocData = {
  componentName: "NoteRow",
  routeKey: "paper/note-sheet",
  sourcePath: "src/paper/NoteRow.tsx",
  importFrom: "@hezhijie0327/zjdesign/paper",
  overview: {
    whenToUseKey: "demo.docsC.noteRowWhen",
    variantGuide: [
      { label: "date + dateEnd", noteKey: "demo.docsC.noteRowVarDate" },
      { label: "category", noteKey: "demo.docsC.noteRowVarCategory" },
      { label: "locked / deck", noteKey: "demo.docsC.noteRowVarFlags" },
      { label: "linkComponent", noteKey: "demo.docsC.noteRowVarLink" },
    ],
  },
  api: {
    props: [
      {
        name: "href",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.noteRowPropHref",
      },
      {
        name: "title",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.noteRowPropTitle",
      },
      {
        name: "date",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.noteRowPropDate",
      },
      {
        name: "dateEnd",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.noteRowPropDateEnd",
      },
      {
        name: "category",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.noteRowPropCategory",
      },
      {
        name: "locked",
        type: "boolean",
        defaultValue: "—",
        noteKey: "demo.docsC.noteRowPropLocked",
      },
      {
        name: "deck",
        type: "boolean",
        defaultValue: "—",
        noteKey: "demo.docsC.noteRowPropDeck",
      },
      {
        name: "linkComponent",
        type: "LinkComponent",
        defaultValue: "BareLink",
        noteKey: "demo.docsC.noteRowPropLinkComponent",
      },
      {
        name: "labels",
        type: "{ locked?: string; deck?: string }",
        defaultValue: "—",
        noteKey: "demo.docsC.noteRowPropLabels",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.noteRowPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsC.noteRowInherit"],
  },
  behavior: [
    "demo.docsC.noteRowBehDateFormat",
    "demo.docsC.noteRowBehSmallScreen",
    "demo.docsC.noteRowBehSrLabels",
    "demo.docsC.noteRowBehArrowGlyph",
    "demo.docsC.noteRowBehLinkProps",
  ],
  materials: {
    summaryKey: "demo.docsC.noteRowMatSummary",
    items: [
      { label: "LIST_ROW", noteKey: "demo.docsC.noteRowMatListRow" },
      { label: "META", noteKey: "demo.docsC.noteRowMatMeta" },
      { label: "PaperSheet list wrapper", noteKey: "demo.docsC.noteRowMatCompose" },
    ],
    fragments: ["LIST_ROW", "META"],
    fragmentsNoteKey: "demo.docsC.noteRowMatFragNote",
  },
  related: [
    { route: "paper/paper-note", label: "paper-note", noteKey: "demo.docsC.relPaperSheet" },
    { route: "paper/tape", label: "Tape", noteKey: "demo.docsC.relTape" },
    { route: "paper/postmark-component", label: "Postmark", noteKey: "demo.docsC.relPostmark" },
  ],
} satisfies DemoDocData;
