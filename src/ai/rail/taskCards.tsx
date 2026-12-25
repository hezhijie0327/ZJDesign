import { Check, ChevronDown, CircleAlert, ListTodo } from "lucide-react";
import { useState } from "react";
import { Meter } from "../../atoms/Meter/Meter.tsx";
import { Collapse } from "../../elements/Collapse/Collapse.tsx";
import { useZjT } from "../../i18n/index.ts";
import { PingDot } from "../../matter/run/PingDot.tsx";
import { RunHeader } from "../../matter/run/RunHeader.tsx";
import { BADGE, BADGE_SOFT_WARNING, cn } from "../../styles/index.ts";
import type { AiSearchRun } from "../types.ts";

/** Collapsed run-title preview: three lines of text-3xl/leading-tight
    (30px × 1.25 ≈ 37.5px).  Matches the boot ghost's `line-clamp-3` and the
    static skeleton's `.zjs-boot-ai-title` clamp so the handover never
    shifts; deep-research briefs pasted as prompts read as a preview +
    expand chip instead of wall-to-wall 30px text. */

export interface TaskCardProps {
  plan: AiSearchRun["plan"];
  live: boolean;
  /** the citation-locate chain (chips -> expand -> scroll + flash) for a
      subtask's own source list */
  onCiteN?: (n: number) => void;
  /** Extra classes on the transparent rail module section */
  className?: string;
  /** Inline progress meter under the header (default true) */
  showMeter?: boolean;
}

export function TaskCard({ plan, live, onCiteN, className, showMeter = true }: TaskCardProps) {
  const t = useZjT();
  if (plan.length === 0) {
    return null;
  }
  const done = plan.filter((task) => task.status === "done").length;
  return (
    <section aria-label={t("ai_task_card")} className={cn("mb-5", className)}>
      <RunHeader count={`${done}/${plan.length}`} icon={ListTodo} title={t("ai_task_card")} />
      {showMeter ? (
        <Meter
          ariaLabel={t("ai_task_card")}
          max={plan.length}
          trackClassName="mt-2.5 block h-1.5 w-full"
          value={done}
        />
      ) : null}
      <ul className="mt-2 space-y-1.5 px-1">
        {plan.map((task, index) => (
          <TaskItem key={`${index}-${task.title}`} live={live} onCiteN={onCiteN} task={task} />
        ))}
      </ul>
    </section>
  );
}

/** The BELIEF LEDGER card (Findings): active facts carry the accent dot,
    superseded facts stay visible (retired, struck) and retracted ones
    drop their claim (struck, warning) -- the revision history IS the
    honesty.  Each fact renders through the SAME measured clamp+expand as
    a source card's snippet, with inline [n] marks as accent chip buttons
    that locate the source in the rail.  The list reads NEWEST-FIRST and
    caps at four entries (one chip unfolds both the facts and the gaps
    partition); open gaps render under the facts: an OPEN gap is a
    colored dot (an owed question, not an achievement), a closed one
    settles as a check + its answer. */

function TaskItem({
  task,
  live,
  onCiteN,
}: {
  task: AiSearchRun["plan"][number];
  live: boolean;
  onCiteN?: (n: number) => void;
}) {
  const t = useZjT();
  // the subtask's own source list: the count chip toggles an inline
  // [n] chip row -- each chip rides the citation-locate chain (expand +
  // scroll + flash on the source card)
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const sourceCount = task.sources?.length ?? 0;
  return (
    <li
      className={cn(
        "rounded-field border border-line/70 px-2.5 py-1.5 transition-colors dur-fast",
        task.status === "active" ? "border-s-2 border-s-accent-strong bg-surface" : "bg-surface",
      )}
    >
      <div className="flex items-start gap-2 text-xs">
        <span className="sr-only">
          {t(
            task.status === "done"
              ? "ai_task_status_done"
              : task.status === "active"
                ? "ai_task_status_active"
                : task.status === "missed"
                  ? "ai_task_status_missed"
                  : "ai_task_status_pending",
          )}
        </span>
        <span className="mt-0.5 flex shrink-0 items-center justify-center">
          {task.status === "done" ? (
            <Check aria-hidden="true" className="size-3.5 text-ok" />
          ) : task.status === "active" ? (
            /* the ping animates ONLY while the run streams: a settled run's
                never-finished subtask must not leave a permanent animation
                on the page (the occluded-webview jam feeder) */
            <PingDot live={live} />
          ) : task.status === "missed" ? (
            <CircleAlert aria-hidden="true" className="size-3.5 text-warning" />
          ) : (
            <PingDot state="pending" />
          )}
        </span>
        <p
          className={cn(
            "min-w-0 flex-1 break-words text-xs leading-5",
            task.status === "done" || task.status === "missed"
              ? "text-ink-3"
              : task.status === "active"
                ? "font-medium text-ink"
                : "text-ink-2",
          )}
        >
          {task.title}
        </p>
        {task.status === "missed" ? (
          <span className={cn(BADGE, BADGE_SOFT_WARNING, "self-center shrink-0 whitespace-nowrap")}>
            {t("ai_task_missed")}
          </span>
        ) : null}
        {sourceCount > 0 ? (
          <button
            aria-expanded={sourcesOpen}
            className="inline-flex min-h-6 shrink-0 items-center gap-1 self-center rounded-full bg-surface-2 px-2 font-mono text-xs tabular-nums text-ink-3 transition-colors dur-fast hover:bg-accent-soft hover:text-accent"
            onClick={() => {
              setSourcesOpen(!sourcesOpen);
            }}
            type="button"
          >
            {t(sourceCount === 1 ? "ai_task_source_one" : "ai_task_sources", {
              n: String(sourceCount),
            })}
            <ChevronDown
              aria-hidden="true"
              className={cn("size-3 transition-transform dur-fast", sourcesOpen && "rotate-180")}
            />
          </button>
        ) : null}
      </div>
      <Collapse className={sourcesOpen && sourceCount > 0 ? "mt-1.5" : ""} open={sourcesOpen && sourceCount > 0}>
        <div className="flex flex-wrap items-center gap-1 ps-6">
          {(task.sources ?? []).map((n) => (
            <button
              className="inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-accent-soft px-1.5 font-mono text-xs leading-none tabular-nums text-accent transition-colors dur-fast hover:bg-accent-strong/25"
              key={n}
              onClick={() => {
                onCiteN?.(n);
              }}
              type="button"
            >
              #{n}
            </button>
          ))}
        </div>
      </Collapse>
    </li>
  );
}

/** One collapsible reasoning segment: the header carries the Brain icon,
    the label and the segment's streaming duration; the raw think stream
    stays inside.  Open while THIS segment is the one streaming (unless
    the user toggled), folded once later steps take over. */
