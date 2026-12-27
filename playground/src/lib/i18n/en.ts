// Playground UI copy — English baseline, composed from domain modules in ./en/.
// Add a key to the matching domain file; StringKey derives from the composed EN.

import { enAi } from "./en/ai.ts";
import { enBrand } from "./en/brand.ts";
import { enCharts } from "./en/charts.ts";
import { enChat } from "./en/chat.ts";
import { enChrome } from "./en/chrome.ts";
import { enControls } from "./en/controls.ts";
import { enDisplay } from "./en/display.ts";
import { enDocsA } from "./en/docsA.ts";
import { enDocsB } from "./en/docsB.ts";
import { enDocsC } from "./en/docsC.ts";
import { enDocsD } from "./en/docsD.ts";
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

export const EN = {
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
  ...enDocsA,
  ...enDocsB,
  ...enDocsC,
  ...enDocsD,
};
export type StringKey = keyof typeof EN;
