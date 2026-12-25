import { ListTodo } from "lucide-react";
import { useZjT } from "../../i18n/context.tsx";
import { RunHeader } from "../../matter/run/RunHeader.tsx";
import { cn } from "../../styles/cn.ts";
import { PlanList } from "../PlanList.tsx";
import type { AiSearchRun } from "../types.ts";

export interface TaskCardProps {
  plan: AiSearchRun["plan"];
  live: boolean;
  /** the citation-locate chain for a subtask's own source list */
  onCiteN?: (n: number) => void;
  /** Extra classes on the transparent rail module section */
  className?: string;
  /** Inline progress meter under the header (default true) */
  showMeter?: boolean;
}

/** The living plan rail card on the shared `PlanList` (`density="rail"`):
 *  `RunHeader` + `PlanList` items (`Meter` progress, `Badge` missed chip,
 *  `PingDot` gated on `live`, subtask `Citation` chips). */
export function TaskCard({ plan, live, onCiteN, className, showMeter = true }: TaskCardProps) {
  const t = useZjT();
  if (plan.length === 0) {
    return null;
  }
  const done = plan.filter((task) => task.status === "done").length;
  return (
    <section aria-label={t("ai_task_card")} className={cn("mb-5", className)}>
      <RunHeader count={`${done}/${plan.length}`} icon={ListTodo} title={t("ai_task_card")} />
      <PlanList items={plan} live={live} onCiteN={onCiteN} showMeter={showMeter} />
    </section>
  );
}
