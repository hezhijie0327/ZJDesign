// Pure serializable DemoDoc data for the 2 component-role routes in print.tsx.
// print/print is a navRole=skill guide and intentionally excluded.
// Type-only imports only; Node-importable and JSON-serializable.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const printButtonDocData: DemoDocData = {
  componentName: "PrintButton",
  routeKey: "print/print-button",
  sourcePath: "src/print/PrintButton.tsx",
  importFrom: "@hezhijie0327/zjdesign/print",
  overview: {
    whenToUseKey: "demo.docsD.printButton.when",
    variantGuide: [
      { label: "IconButton (no text label)", noteKey: "demo.docsD.printButton.varIconButton" },
      { label: 'paper="a4" vs "deck"', noteKey: "demo.docsD.printButton.varPaper" },
      { label: "getSource / sourceSelector", noteKey: "demo.docsD.printButton.varSource" },
      { label: "missing source no-op", noteKey: "demo.docsD.printButton.varMissing" },
    ],
  },
  api: {
    props: [
      { name: "title", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.printButton.propTitle" },
      { name: "brand", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.printButton.propBrand" },
      { name: "paper", type: '"a4" | "deck"', defaultValue: '"a4"', noteKey: "demo.docsD.printButton.varPaper" },
      {
        name: "dropSelectors",
        type: "string[]",
        defaultValue: '[".print-hide", ".zjs-print-hide", "aside"]',
        noteKey: "demo.docsD.printButton.propDrop",
      },
      { name: "wordmark", type: "boolean", defaultValue: "true", noteKey: "demo.docsD.printButton.propWordmark" },
    ],
    types: [{ name: "PrintSource", definition: "{ n: number; title: string; netloc: string }" }],
    inheritanceKeys: [
      "demo.docsD.printButton.propLabelCloseHint",
      "demo.docsD.printButton.propSize",
      "demo.docsD.printButton.propSelector",
      "demo.docsD.printButton.propSources",
      "demo.docsD.printButton.propHeadingTag",
      "demo.docsD.printButton.inhClass",
    ],
  },
  behavior: [
    "demo.docsD.printButton.behPaperIsView",
    "demo.docsD.printButton.behClonePrep",
    "demo.docsD.printButton.behTitleCleanup",
    "demo.docsD.printButton.matNote",
  ],
  related: [
    { route: "print/export-actions", label: "ExportActions", noteKey: "demo.docsD.printButton.relExport" },
    { route: "feedback/dossier", label: "DossierSheet", noteKey: "demo.docsD.printButton.relDossier" },
    { route: "markdown/markdown", label: "Markdown", noteKey: "demo.docsD.printButton.relMarkdown" },
  ],
};

export const exportActionsDocData: DemoDocData = {
  componentName: "ExportActions",
  routeKey: "print/export-actions",
  sourcePath: "src/print/ExportActions.tsx",
  importFrom: "@hezhijie0327/zjdesign/print",
  overview: {
    whenToUseKey: "demo.docsD.export.when",
    variantGuide: [
      { label: "markdown inline / getter", noteKey: "demo.docsD.export.varMarkdownProp" },
      { label: "markdownUrl fetch on copy", noteKey: "demo.docsD.export.varUrlProp" },
      { label: "print-hide chrome", noteKey: "demo.docsD.export.varChrome" },
    ],
  },
  api: {
    props: [
      {
        name: "markdownUrl",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsD.export.propMarkdownUrl",
      },
      {
        name: "markdown",
        type: "CopyValue",
        typeDetail: "string | (() => string | Promise<string>)",
        defaultValue: "undefined",
        noteKey: "demo.docsD.export.propMarkdown",
      },
    ],
    inheritanceKeys: [
      "demo.docsD.export.propTitleBrand",
      "demo.docsD.export.propPaperWordmark",
      "demo.docsD.export.propLabels",
      "demo.docsD.export.inhStandalone",
    ],
  },
  behavior: [
    "demo.docsD.export.behCopyHook",
    "demo.docsD.export.behPrint",
    "demo.docsD.export.behNoMountFetch",
    "demo.docsD.export.matNote",
  ],
  related: [
    { route: "print/print-button", label: "PrintButton", noteKey: "demo.docsD.export.relPrint" },
    { route: "controls/copy-button", label: "CopyButton", noteKey: "demo.docsD.export.relCopy" },
    { route: "feedback/dossier", label: "DossierSheet", noteKey: "demo.docsD.export.relDossier" },
  ],
};
