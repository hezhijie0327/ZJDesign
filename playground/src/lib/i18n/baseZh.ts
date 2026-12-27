// Lean shell runtime Chinese catalog: exact base counterpart of ./baseEn.ts.
// Full ZH (./zh.ts) stays total over StringKey for Node tools and tests.

import type { StringKey } from "./en.ts";
import { zhAi } from "./zh/ai.ts";
import { zhBrand } from "./zh/brand.ts";
import { zhCharts } from "./zh/charts.ts";
import { zhChat } from "./zh/chat.ts";
import { zhChrome } from "./zh/chrome.ts";
import { zhControls } from "./zh/controls.ts";
import { zhDisplay } from "./zh/display.ts";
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

export const BASE_ZH: Readonly<Partial<Record<StringKey, string>>> = {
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
};
