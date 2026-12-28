// Pure serializable DemoDoc data for feedback/dossier (DossierSheetView) in dossier.tsx.
// Type-only imports only; Node-importable and JSON-serializable.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const dossierSheetViewDocData: DemoDocData = {
  componentName: "DossierSheetView",
  routeKey: "feedback/dossier",
  sourcePath: "src/matter/DossierSheet/DossierSheetView.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.dossier.when",
    variantGuide: [
      { label: "custom / narrative / compact bands", noteKey: "demo.docsD.dossier.varBands" },
      { label: "prose / defs / chips blocks", noteKey: "demo.docsD.dossier.varBlocks" },
      { label: "renderProse hook", noteKey: "demo.docsD.dossier.varProse" },
    ],
  },
  api: {
    props: [
      {
        name: "sheet",
        type: "DossierSheet",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.dossier.propSheet",
      },
      {
        name: "fallbackName",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.dossier.propFallbackName",
      },
      { name: "actions", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.dossier.propActions" },
      { name: "postmark", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.dossier.propPostmark" },
      {
        name: "postmarkLabel",
        type: "string",
        defaultValue: '"RESUME"',
        noteKey: "demo.docsD.dossier.propPostmarkLabel",
      },
      {
        name: "unitLabels",
        type: "{ age?: string; experience?: string; year?: string }",
        defaultValue: "undefined",
        noteKey: "demo.docsD.dossier.propUnits",
      },
      {
        name: "icons",
        type: "Partial<Record<DossierIconName, ComponentType<{ className?: string; 'aria-hidden'?: 'true' }>>>",
        defaultValue: "undefined",
        noteKey: "demo.docsD.dossier.propIcons",
      },
      {
        name: "renderProse",
        type: "(html: string, needsKatex?: boolean) => ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsD.dossier.propRenderProse",
      },
    ],
    types: [
      { name: "DossierSheet", definition: "{ letterhead: DossierLetterhead; bands: DossierBand[] }" },
      {
        name: "DossierBand",
        definition:
          "{ kind: 'compact'; sections: DossierSection[] } | { kind: 'narrative'; index: string; section: DossierSection; grid: boolean } | { kind: 'custom'; index: string; section: DossierSection }",
      },
      {
        name: "DossierBlock",
        definition:
          "{ kind: 'prose'; html: string } | { kind: 'defs'; items: DossierDef[] } | { kind: 'chips'; groups: DossierChipGroup[] }",
      },
    ],
    inheritanceKeys: [
      "demo.docsD.dossier.varProse",
      "demo.docsD.dossier.inhSheetTypes",
      "demo.docsD.dossier.inhStandalone",
    ],
  },
  behavior: [
    "demo.docsD.dossier.behContainer",
    "demo.docsD.dossier.behTrust",
    "demo.docsD.dossier.behPhotoFacts",
    "demo.docsD.dossier.behPrint",
  ],
  materials: {
    summaryKey: "demo.docsD.dossier.matSummary",
    items: [{ label: "EYEBROW & META fragments", noteKey: "demo.docsD.dossier.matBands" }],
    fragments: ["PAPER_CARD", "EYEBROW", "META"],
    fragmentsNoteKey: "demo.docsD.dossier.matFrag",
  },
  related: [
    { route: "scenes/sealed-dossier", label: "SealedDossier", noteKey: "demo.docsD.dossier.relSealed" },
    { route: "print/print-button", label: "PrintButton", noteKey: "demo.docsD.dossier.relPrint" },
    { route: "markdown/markdown", label: "Markdown", noteKey: "demo.docsD.dossier.relMarkdown" },
    { route: "paper/postmark-component", label: "Postmark", noteKey: "demo.docsD.dossier.relPostmark" },
  ],
};
