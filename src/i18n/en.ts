// Built-in English catalog (baseline): composed from domain modules in ./en/.
// {name} placeholders are substituted by t(key, params).

import { enAi } from "./en/ai.ts";
import { enAiBrowser } from "./en/aiBrowser.ts";
import { enAiCalendar } from "./en/aiCalendar.ts";
import { enAiDecision } from "./en/aiDecision.ts";
import { enAiRun } from "./en/aiRun.ts";
import { enChat } from "./en/chat.ts";
import { enControls } from "./en/controls.ts";
import { enCore } from "./en/core.ts";
import { enEditor } from "./en/editor.ts";
import { enSearch } from "./en/search.ts";
import { enSurfaces } from "./en/surfaces.ts";

/** Built-in English catalog for ZJDesign UI components (baseline). */
export const ZJ_EN = {
  ...enCore,
  ...enControls,
  ...enEditor,
  ...enChat,
  ...enSurfaces,
  ...enSearch,
  ...enAi,
  ...enAiBrowser,
  ...enAiCalendar,
  ...enAiDecision,
  ...enAiRun,
};
export type ZjStringKey = keyof typeof ZJ_EN;
