// JSX scenario examples for feedback/dossier (DossierSheetView) in dossier.tsx.
// Imported ONLY by playground/src/demos/dossier.tsx.
// renderProse uses Markdown htmlMode='allow' so no dangerouslySetInnerHTML appears here.

import { Button, DossierSheetView } from "@hezhijie0327/zjdesign";
import { Markdown } from "@hezhijie0327/zjdesign/markdown";
import type { ReactNode } from "react";
import type { StringKey } from "../../lib/i18n/en.ts";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

function buildModule(importLines: string[], exportName: string, bodyLines: string[], jsxLines: string[]): string {
  return [
    ...importLines,
    "",
    `export function ${exportName}() {`,
    ...bodyLines.map((line) => `  ${line}`),
    "  return (",
    ...jsxLines.map((line) => `    ${line}`),
    "  );",
    "}",
    "",
  ].join("\n");
}

function docExample(
  id: string,
  filename: string,
  titleKey: StringKey,
  rationaleKey: StringKey,
  code: string,
  specimen: ReactNode,
): DemoDocExample {
  return { id, filename, titleKey, rationaleKey, code, specimen };
}

const DOSSIER_SHEET_LITERAL = `{
  letterhead: {
    name: "Ada Lovelace",
    headline: "Analytical engine notes",
    facts: [{ icon: "map-pin", text: "London" }],
    statement: "Machines weave patterns from rules.",
    contacts: [],
    stats: [{ value: "2", label: "papers" }],
  },
  bands: [
    {
      kind: "narrative",
      index: "01",
      grid: false,
      section: {
        title: "Selected work",
        en: "Notes",
        blocks: [],
        entries: [
          {
            title: "On the engine",
            period: "1843",
            blocks: [{ kind: "prose", html: "<p>Operating on symbols as well as numbers.</p>" }],
          },
        ],
      },
    },
    {
      kind: "compact",
      sections: [
        {
          title: "Toolkit",
          blocks: [{ kind: "chips", groups: [{ label: "Focus", items: ["Algorithms", "Notation"] }] }],
          entries: [],
        },
      ],
    },
  ],
}`;

const DOSSIER_FULL_CODE = buildModule(
  [
    'import { Button, DossierSheetView } from "@hezhijie0327/zjdesign";',
    'import { Markdown } from "@hezhijie0327/zjdesign/markdown";',
  ],
  "DossierSheetViewCompactExample",
  [],
  [
    '<div className="w-full">',
    `  <DossierSheetView`,
    `    sheet={${DOSSIER_SHEET_LITERAL}}`,
    '    fallbackName="Fallback Author"',
    '    postmark="2026.12"',
    '    renderProse={(html) => <Markdown htmlMode="allow">{html}</Markdown>}',
    "    actions={<Button size='sm' variant='outline'>Download PDF</Button>}",
    "  />",
    "</div>",
  ],
);

const DOSSIER_FALLBACK_CODE = buildModule(
  ['import { DossierSheetView } from "@hezhijie0327/zjdesign";'],
  "DossierSheetFallbackExample",
  [],
  [
    '<div className="w-full">',
    "  <DossierSheetView",
    "    sheet={{",
    '      letterhead: { name: "", facts: [], contacts: [], stats: [] },',
    "      bands: [],",
    "    }}",
    '    fallbackName="Fallback Author Name"',
    "  />",
    "</div>",
  ],
);

export const dossierSheetDocExamples: readonly DemoDocExample[] = [
  docExample(
    "compact-full-dossier-sheet",
    "DossierSheetBriefPaper.tsx",
    "demo.docsD.dossier.exSheetTitle",
    "demo.docsD.dossier.exSheetWhy",
    DOSSIER_FULL_CODE,
    <div className="w-full">
      <DossierSheetView
        sheet={{
          letterhead: {
            name: "Ada Lovelace",
            headline: "Analytical engine notes",
            facts: [{ icon: "map-pin", text: "London" }],
            statement: "Machines weave patterns from rules.",
            contacts: [],
            stats: [{ value: "2", label: "papers" }],
          },
          bands: [
            {
              kind: "narrative",
              index: "01",
              grid: false,
              section: {
                title: "Selected work",
                en: "Notes",
                blocks: [],
                entries: [
                  {
                    title: "On the engine",
                    period: "1843",
                    blocks: [{ kind: "prose", html: "<p>Operating on symbols as well as numbers.</p>" }],
                  },
                ],
              },
            },
            {
              kind: "compact",
              sections: [
                {
                  title: "Toolkit",
                  blocks: [{ kind: "chips", groups: [{ label: "Focus", items: ["Algorithms", "Notation"] }] }],
                  entries: [],
                },
              ],
            },
          ],
        }}
        fallbackName="Fallback Author"
        postmark="2026.12"
        renderProse={(html) => <Markdown htmlMode="allow">{html}</Markdown>}
        actions={
          <Button size="sm" variant="outline">
            Download PDF
          </Button>
        }
      />
    </div>,
  ),
  docExample(
    "fallback-name-no-postmark",
    "DossierFallbackName.tsx",
    "demo.docsD.dossier.exFallbackTitle",
    "demo.docsD.dossier.exFallbackWhy",
    DOSSIER_FALLBACK_CODE,
    <div className="w-full">
      <DossierSheetView
        sheet={{
          letterhead: { name: "", facts: [], contacts: [], stats: [] },
          bands: [],
        }}
        fallbackName="Fallback Author Name"
      />
    </div>,
  ),
];
