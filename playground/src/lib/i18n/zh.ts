// Playground UI copy — Simplified Chinese, composed from domain modules in ./zh/.
// Every module is satisfies-checked against StringKey; the composed object is total.

import type { StringKey } from "./en.ts";
import { zhAi } from "./zh/ai.ts";
import { zhBrand } from "./zh/brand.ts";
import { zhCharts } from "./zh/charts.ts";
import { zhChat } from "./zh/chat.ts";
import { zhChrome } from "./zh/chrome.ts";
import { zhControls } from "./zh/controls.ts";
import { zhDisplay } from "./zh/display.ts";
import { zhDocsA } from "./zh/docsA.ts";
import { zhDocsB } from "./zh/docsB.ts";
import { zhDocsC } from "./zh/docsC.ts";
import { zhDocsD } from "./zh/docsD.ts";
import { zhFeedback } from "./zh/feedback.ts";
import { zhHome } from "./zh/home.ts";
import { zhI18nLab } from "./zh/i18nLab.ts";
import { zhMarkdown } from "./zh/markdown.ts";
import { zhMedia } from "./zh/media.ts";
import { zhPaper } from "./zh/paper.ts";
import { zhResults } from "./zh/results.ts";
import { zhScenes } from "./zh/scenes.ts";
import { zhTitles } from "./zh/titles.ts";
import { zhTools } from "./zh/tools.ts";
import { zhWorkbench } from "./zh/workbench.ts";

export const ZH: Record<StringKey, string> = {
  ...zhChrome,
  ...zhHome,
  ...zhTitles,
  ...zhControls,
  ...zhDisplay,
  ...zhFeedback,
  ...zhAi,
  ...zhChat,
  ...zhResults,
  ...zhMarkdown,
  ...zhMedia,
  ...zhPaper,
  ...zhScenes,
  ...zhCharts,
  ...zhBrand,
  ...zhTools,
  ...zhI18nLab,
  ...zhWorkbench,
  ...zhDocsA,
  ...zhDocsB,
  ...zhDocsC,
  ...zhDocsD,
};
