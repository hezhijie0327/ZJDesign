import { type DossierSheet, DossierSheetView } from "@hezhijie0327/zjdesign";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { dossierSheetViewDocData } from "./docs/docsDDossierDocData.ts";
import { dossierSheetDocExamples } from "./docs/docsDDossierExamples.tsx";
import { DemoCard } from "./shared.tsx";

/* lucide no longer ships brand marks — the github contact icon is exactly
   the host-supplied case the `icons` slot documents. */
function GithubIcon({ className }: { className?: string; "aria-hidden"?: "true" }) {
  // decorative by contract: the text beside it says the same thing
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 16 16">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
    </svg>
  );
}

/* A sample sheet shaped exactly like parseDossierSheet's output (the host
   parses its own resume HTML into this structure; the demo hand-builds one
   so the viewer can be exercised without a document). */
const SAMPLE_SHEET: DossierSheet = {
  letterhead: {
    name: "Zhijie He",
    headline: "Design systems & interface engineering — the ZJ product family.",
    facts: [
      { icon: "cake", text: "2000-03-27" },
      { icon: "briefcase", text: "2021-07" },
      { icon: "map-pin", text: "Shanghai, China" },
    ],
    statement:
      "I build warm, paper-flavoured software: one token contract, one component family, four products speaking the same visual language.",
    contacts: [
      { icon: "mail", html: '<a href="mailto:hezhijie0327@hotmail.com">hezhijie0327@hotmail.com</a>' },
      { icon: "github", html: '<a href="https://github.com/hezhijie0327">github.com/hezhijie0327</a>' },
    ],
    stats: [
      { value: "6", label: "years building" },
      { value: "4", label: "products shipped" },
      { value: "1", label: "design system" },
    ],
  },
  bands: [
    {
      kind: "narrative",
      index: "01",
      grid: false,
      section: {
        title: "Experience",
        en: "Where the years went",
        blocks: [],
        entries: [
          {
            title: "ZJDesign — the family design system",
            period: "2026.03 – now",
            context: "Author & maintainer",
            blocks: [
              {
                kind: "prose",
                html: "<p>Tokens, Tailwind fragments, theme hooks and React components in one versioned package consumed by four apps.</p>",
              },
            ],
          },
          {
            title: "ZJBlog",
            period: "2025.01 – now",
            context: "Personal publishing",
            blocks: [
              {
                kind: "prose",
                html: "<p>A markdown-native blog on the family tokens: prose styling, build-time maps, print pipeline.</p>",
              },
            ],
          },
        ],
      },
    },
    {
      kind: "compact",
      sections: [
        {
          title: "Principles",
          en: "How the work is shaped",
          blocks: [
            {
              kind: "chips",
              groups: [{ label: "Craft", items: ["Simplicity first", "Tokens over copies", "Paper physics"] }],
            },
          ],
          entries: [],
        },
        {
          title: "Toolbox",
          blocks: [
            {
              kind: "chips",
              groups: [
                {
                  items: ["TypeScript", "React 19", "Tailwind v4", "tsdown", "Biome", "Vitest"],
                },
              ],
            },
          ],
          entries: [],
        },
      ],
    },
  ],
};

export function DossierSheetDemo() {
  const playground = (
    <DemoCard>
      <DossierSheetView
        fallbackName="Zhijie He"
        icons={{ github: GithubIcon }}
        postmark="2026.06"
        renderProse={(html) => <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />}
        sheet={SAMPLE_SHEET}
      />
    </DemoCard>
  );

  return <DemoDoc data={dossierSheetViewDocData} examples={dossierSheetDocExamples} playground={playground} />;
}
