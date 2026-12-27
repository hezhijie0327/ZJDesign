// Lean shell runtime English catalog: every non-doc domain module, without docsA–D.
// Full EN (./en.ts) stays the Node agent-docs baseline and StringKey source; this
// module is what the eager shell loads so component prose never ships on landing.

import { enAi } from "./en/ai.ts";
import { enBrand } from "./en/brand.ts";
import { enCharts } from "./en/charts.ts";
import { enChat } from "./en/chat.ts";
import { enChrome } from "./en/chrome.ts";
import { enControls } from "./en/controls.ts";
import { enDisplay } from "./en/display.ts";
import { enFeedback } from "./en/feedback.ts";
import { enHome } from "./en/home.ts";
import { enI18nLab } from "./en/i18nLab.ts";
import { enMarkdown } from "./en/markdown.ts";
import { enMedia } from "./en/media.ts";
import { enPaper } from "./en/paper.ts";
import { enResults } from "./en/results.ts";
import { enScenes } from "./en/scenes.ts";
import { enTitles } from "./en/titles.ts";
import { enTools } from "./en/tools.ts";
import { enWorkbench } from "./en/workbench.ts";
import type { StringKey } from "./en.ts";

export const BASE_EN: Readonly<Partial<Record<StringKey, string>>> = {
  ...enChrome,
  ...enHome,
  ...enTitles,
  ...enControls,
  ...enDisplay,
  ...enFeedback,
  ...enAi,
  ...enChat,
  ...enResults,
  ...enMarkdown,
  ...enMedia,
  ...enPaper,
  ...enScenes,
  ...enCharts,
  ...enBrand,
  ...enTools,
  ...enI18nLab,
  ...enWorkbench,
};
