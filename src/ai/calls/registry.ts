// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { AiSearchCall } from "../types.ts";
import type { ToolView } from "./types.ts";
import { askUserView } from "./views/askUser.tsx";
import { browseView } from "./views/browse.tsx";
import { buildTableView } from "./views/buildTable.tsx";
import { calculateView } from "./views/calculate.tsx";
import { calendarView } from "./views/calendar.tsx";
import { delegateResearchView } from "./views/delegateResearch.tsx";
import { directAnswerView } from "./views/directAnswer.tsx";
import { evaluateView } from "./views/evaluate.tsx";
import { inspectImageView } from "./views/inspectImage.tsx";
import { listEnginesView } from "./views/listEngines.tsx";
import { mcpView } from "./views/mcp.tsx";
import { memoryView } from "./views/memory.tsx";
import { messageSubtaskView } from "./views/messageSubtask.tsx";
import { recallHistoryView } from "./views/recallHistory.tsx";
import { recordFindingsView } from "./views/recordFindings.tsx";
import { searchMoreView } from "./views/searchMore.tsx";
import { searchWebView } from "./views/searchWeb.tsx";
import { setDeliverableView } from "./views/setDeliverable.tsx";
import { updatePlanView } from "./views/updatePlan.tsx";

/**
 * The settlement-view registry: ONE entry per tool kind, mirroring the
 * server's tool registry (tools/__init__.py) -- adding a tool is one
 * view + one entry here.  Unknown tools fall back to the search view's
 * shape (the honest default: query + count + result cards).
 */
export const TOOL_VIEWS: Record<AiSearchCall["tool"], ToolView> = {
  search_web: searchWebView,
  search_more: searchMoreView,
  browse: browseView,
  calculate: calculateView,
  calendar: calendarView,
  clock: calendarView,
  update_plan: updatePlanView,
  record_findings: recordFindingsView,
  ask_user: askUserView,
  evaluate: evaluateView,
  memory: memoryView,
  recall_history: recallHistoryView,
  list_engines: listEnginesView,
  mcp: mcpView,
  build_table: buildTableView,
  inspect_image: inspectImageView,
  delegate_research: delegateResearchView,
  message_subtask: messageSubtaskView,
  set_deliverable: setDeliverableView,
  direct_answer: directAnswerView,
};
