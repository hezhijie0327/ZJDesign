// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Sparkles } from "lucide-react";
import type { ToolView } from "../types.ts";

/** The direct_answer view: the researcher submitted the run's answer
    itself instead of handing over to a write turn.  One line, no fold --
    the answer is the run's answer right below the timeline, so the row
    only names what happened and how long it is (the submitted text stays
    in the row's debug pane like every other tool's arguments; a refused
    call settles as an error row whose reason shows there too).  The
    glyph is the direct-answer lane's (the source cards' kind "answer"):
    the same concept, the same icon. */
export const directAnswerView: ToolView = {
  Icon: Sparkles,
  label: ({ t }) => t("ai_direct_answer_row"),
  metric: ({ call, t }) => {
    if (call.status === "pending") {
      return t("ai_direct_answer_pending");
    }
    return call.chars ? t("ai_page_chars", { n: String(call.chars) }) : null;
  },
  expandable: () => false,
};
