// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Check, CircleAlert, ListTodo } from "lucide-react";
import { Meter } from "../../../atoms/Meter/index.ts";
import { useZjT } from "../../../i18n/index.ts";
import { cn } from "../../../styles/index.ts";
import type { ToolRowProps, ToolView } from "../types.ts";

/** The update_plan view: the living research itinerary as ONE card with a
    slim progress meter over a numbered step timeline (done = ok check disc,
    active = solid gold numbered disc, missed = warning glyph, pending =
    neutral numbered disc) connected by a vertical hairline. */
function PlanBody({ call }: { call: ToolRowProps["call"] }) {
  const t = useZjT();
  const items = taskItems(call);
  if (!items.length) {
    return null;
  }
  const done = items.filter((item) => String(item.status ?? "") === "done").length;
  return (
    <div className="mt-1 rounded-card border border-line bg-surface px-3 py-2.5">
      <div className="flex items-center gap-3">
        <Meter ariaLabel={t("ai_task_card")} max={items.length} trackClassName="h-1.5 min-w-0 flex-1" value={done} />
        <span className="shrink-0 font-mono text-xs tabular-nums text-ink-2">
          {done}/{items.length}
        </span>
      </div>
      <ol className="mt-3">
        {items.map((item, index) => {
          const status = String(item.status ?? "pending");
          const isDone = status === "done";
          const discClass =
            status === "done"
              ? "bg-ok-soft text-ok"
              : status === "active"
                ? "bg-accent-strong text-accent-contrast"
                : status === "missed"
                  ? "bg-warning-soft text-warning"
                  : "bg-surface-2 text-ink-3";
          const last = index === items.length - 1;
          return (
            <li className="flex items-start gap-2.5" key={index}>
              <div className="flex flex-col items-center self-stretch">
                <span
                  className={cn(
                    "grid size-6 shrink-0 place-items-center rounded-full font-mono text-xs font-medium",
                    discClass,
                  )}
                >
                  {isDone ? (
                    <Check aria-hidden="true" className="size-3.5" />
                  ) : status === "missed" ? (
                    <CircleAlert aria-hidden="true" className="size-3.5" />
                  ) : (
                    index + 1
                  )}
                </span>
                {!last ? <span aria-hidden="true" className="min-h-3 w-px flex-1 bg-line" /> : null}
              </div>
              <div className={cn("min-w-0 flex-1", last ? "pb-0.5" : "pb-3")}>
                <div className="flex items-start justify-between gap-2 pt-0.5">
                  <p
                    className={cn(
                      "min-w-0 flex-1 break-words text-control leading-5",
                      isDone || status === "missed"
                        ? "text-ink-3"
                        : status === "active"
                          ? "font-medium text-ink"
                          : "text-ink-2",
                    )}
                    dir="auto"
                  >
                    {String(item.title ?? "")}
                  </p>
                  {status === "active" ? (
                    <span className="shrink-0 rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium leading-4 text-accent">
                      {t("ai_task_status_active")}
                    </span>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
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

function taskItems(call: ToolRowProps["call"]): Array<{ title?: unknown; status?: unknown }> {
  return (Array.isArray(call.args?.items) ? call.args.items : []) as Array<{ title?: unknown; status?: unknown }>;
}
