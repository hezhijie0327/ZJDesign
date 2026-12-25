// Built-in Simplified Chinese catalog: composed from domain modules in ./zh/.
// Key parity with ZJ_EN is enforced by Record<ZjStringKey, string>.

import type { ZjStringKey } from "./en.ts";
import { zhAi } from "./zh/ai.ts";
import { zhAiBrowser } from "./zh/aiBrowser.ts";
import { zhAiCalendar } from "./zh/aiCalendar.ts";
import { zhAiDecision } from "./zh/aiDecision.ts";
import { zhAiRun } from "./zh/aiRun.ts";
import { zhChat } from "./zh/chat.ts";
import { zhControls } from "./zh/controls.ts";
import { zhCore } from "./zh/core.ts";
import { zhEditor } from "./zh/editor.ts";
import { zhSearch } from "./zh/search.ts";
import { zhSurfaces } from "./zh/surfaces.ts";

/** Built-in Simplified Chinese catalog for ZJDesign UI components. */
export const ZJ_ZH_CN: Record<ZjStringKey, string> = {
  ...zhCore,
  ...zhControls,
  ...zhEditor,
  ...zhChat,
  ...zhSurfaces,
  ...zhSearch,
  ...zhAi,
  ...zhAiBrowser,
  ...zhAiCalendar,
  ...zhAiDecision,
  ...zhAiRun,
};
