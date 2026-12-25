// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ListTodo } from "lucide-react";
import { cn } from "../../../styles/cn.ts";
import { CARD_FLAT } from "../../../styles/fragments.ts";
import { PlanList } from "../../PlanList.tsx";
import type { ToolRowProps, ToolView } from "../types.ts";

function taskItems(call: ToolRowProps["call"]): Array<{ title?: unknown; status?: unknown }> {
  return (Array.isArray(call.args?.items) ? call.args.items : []) as Array<{ title?: unknown; status?: unknown }>;
}

/** The update_plan body on the shared `PlanList` (`density="fold"` — no
 *  card-in-card duplicate layout fork with `TaskCard`). */
function PlanBody({ call }: { call: ToolRowProps["call"] }) {
  const items = taskItems(call).map((item) => ({
    title: String(item.title ?? ""),
    status: String(item.status ?? "pending"),
  }));
  if (!items.length) {
    return null;
  }
  return (
    <div className={cn(CARD_FLAT, "mt-1 px-3 py-2.5")}>
      <PlanList density="fold" items={items} />
    </div>
  );
}

export const updatePlanView: ToolView = {
  Icon: ListTodo,
  label: ({ t }) => t("ai_task_row"),
  metric: ({ call, t }) => {
    if (call.status === "pending") {
      return t("ai_task_writing");
    }
    if (call.status !== "ok") {
      return null;
    }
    const items = taskItems(call);
    const done = items.filter((item) => String(item.status ?? "") === "done").length;
    return `${done}/${items.length}`;
  },
  Content: ({ call }) => <PlanBody call={call} />,
  expandable: ({ call }) => taskItems(call).length > 0,
};
