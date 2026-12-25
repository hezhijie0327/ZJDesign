// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ListPlus } from "lucide-react";
import { CallResults } from "../rowBase.tsx";
import type { ToolView } from "../types.ts";

/**
 * The search_more view: the archived search's rest -- same row anatomy as
 * the search view (query label + count metric + the result grid), its own
 * verb (pull deeper into a SERP you already ran) and icon.
 */

export const searchMoreView: ToolView = {
  Icon: ListPlus,
  label: ({ call }) => call.q,
  metric: ({ call, t }) =>
    call.status === "pending"
      ? t("ai_search_running")
      : call.status === "ok"
        ? (call.n ?? 0) > 0
          ? t("ai_search_more_results", { n: String(call.n ?? 0) })
          : t("ai_search_no_results")
        : null,
  Content: () => null,
};
