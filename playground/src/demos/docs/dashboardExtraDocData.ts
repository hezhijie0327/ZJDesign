// Pure serializable DemoDoc payloads — type-only imports only; Node-importable
// with zero JSX or React runtime imports. Generated copy keys live in demo.docsA.*.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const dashboardPartsDocData: DemoDocData = {
  componentName: "StatTile",
  routeKey: "data/dashboard-parts",
  sourcePath: "src/atoms/StatTile/StatTile.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.dashWhen",
    variantGuide: [
      {
        label: "StatTile (dt/dd pair)",
        noteKey: "demo.docsA.dashVarStatTile",
      },
      {
        label: "StatTile mono / title",
        noteKey: "demo.docsA.dashVarMono",
      },
      {
        label: "TitleWithTips tips",
        noteKey: "demo.docsA.dashVarTips",
      },
      {
        label: "Skeleton swap hygiene",
        noteKey: "demo.docsA.dashVarSkel",
      },
    ],
  },
  behavior: [
    "demo.docsA.dashBehUnitFont",
    "demo.docsA.dashBehLabelWithKey",
    "demo.docsA.dashBehCardFlat",
    "demo.docsA.dashBehNoCodeInsideCards",
  ],
  related: [
    {
      route: "data/statistic",
      label: "Statistic",
      noteKey: "demo.docsA.dashRelStat",
    },
    {
      route: "feedback/skeleton",
      label: "Skeleton",
      noteKey: "demo.docsA.dashRelSkeleton",
    },
    {
      route: "controls/tooltip",
      label: "Tooltip",
      noteKey: "demo.docsA.dashRelTooltip",
    },
    {
      route: "layout/console",
      label: "ConsoleShell & SectionHeading",
      noteKey: "demo.docsA.dashRelConsole",
    },
  ],
};
