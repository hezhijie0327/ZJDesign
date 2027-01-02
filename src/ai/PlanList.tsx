// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Check, ChevronDown, CircleAlert } from "lucide-react";
import { useState } from "react";
import { Badge } from "../atoms/Badge/Badge.tsx";
import { Button } from "../atoms/Button/Button.tsx";
import { Meter } from "../atoms/Meter/Meter.tsx";
import { Citation } from "../elements/Citation/Citation.tsx";
import { Collapse } from "../elements/Collapse/Collapse.tsx";
import { useZjT } from "../i18n/context.tsx";
import { PingDot } from "../matter/run/PingDot.tsx";
import { cn } from "../styles/cn.ts";
import { META_TOGGLE, SURFACE_CELL } from "../styles/fragments.ts";

export interface PlanListItemData {
  title: string;
  status: string;
  sources?: number[];
}

export interface PlanListProps {
  items: PlanListItemData[];
  /** "rail" = standalone rail list (flat hairline cells); "fold" = tool-fold timeline */
  density?: "rail" | "fold";
  /** Run still streaming — gates active PingDot motion */
  live?: boolean;
  showMeter?: boolean;
  onCiteN?: (n: number) => void;
  className?: string;
}

/** Shared status glyph for one plan item (`rail` dot lane vs `fold` numbered disc). */
function PlanStatusIcon({
  status,
  index,
  live,
  density,
}: {
  status: string;
  index: number;
  live: boolean;
  density: "rail" | "fold";
}) {
  if (density === "fold") {
    const discClass =
      status === "done"
        ? "bg-ok-soft text-ok"
        : status === "active"
          ? "bg-accent-strong text-accent-contrast"
          : status === "missed"
            ? "bg-warning-soft text-warning"
            : "bg-surface-2 text-ink-3";
    const showNumber = status !== "done" && status !== "missed";
    return (
      <span
        className={cn(
          "relative grid size-6 shrink-0 place-items-center rounded-full font-mono text-xs font-medium transition-[background-color,border-color,color] dur-base ease-standard",
          discClass,
        )}
      >
        <span
          className={cn(
            "col-start-1 row-start-1 transition-[opacity,scale] dur-base ease-standard",
            showNumber ? "scale-100 opacity-100" : "scale-75 opacity-0",
          )}
        >
          {index + 1}
        </span>
        <Check
          aria-hidden="true"
          className={cn(
            "absolute inset-0 m-auto size-3.5 transition-[opacity,scale] dur-base ease-standard",
            status === "done" ? "scale-100 opacity-100" : "scale-50 opacity-0",
          )}
        />
        <CircleAlert
          aria-hidden="true"
          className={cn(
            "absolute inset-0 m-auto size-3.5 transition-[opacity,scale] dur-base ease-standard",
            status === "missed" ? "scale-100 opacity-100" : "scale-50 opacity-0",
          )}
        />
      </span>
    );
  }
  const isPending = status !== "done" && status !== "active" && status !== "missed";
  return (
    <span className="relative mt-0.5 grid size-3.5 shrink-0 place-items-center">
      <Check
        aria-hidden="true"
        className={cn(
          "absolute inset-0 m-auto size-3.5 text-ok transition-[opacity,scale] dur-base ease-standard",
          status === "done" ? "scale-100 opacity-100" : "scale-50 opacity-0",
        )}
      />
      <CircleAlert
        aria-hidden="true"
        className={cn(
          "absolute inset-0 m-auto size-3.5 text-warning transition-[opacity,scale] dur-base ease-standard",
          status === "missed" ? "scale-100 opacity-100" : "scale-50 opacity-0",
        )}
      />
      <span
        className={cn(
          "absolute inset-0 grid place-items-center transition-opacity dur-fast ease-standard",
          status === "active" ? "opacity-100" : "opacity-0",
        )}
      >
        <PingDot live={live && status === "active"} />
      </span>
      <span
        className={cn(
          "absolute inset-0 grid place-items-center transition-opacity dur-fast ease-standard",
          isPending ? "opacity-100" : "opacity-0",
        )}
      >
        <PingDot state="pending" />
      </span>
    </span>
  );
}

/** ONE plan list renderer shared by `TaskCard` (`density="rail"`) and the
 *  `update_plan` body (`density="fold"`): shared `Meter` progress header,
 *  status glyph map, `Badge` status chips and optional subtask source
 *  `Citation` chips — zero forked plan rows. */
export function PlanList({
  items,
  density = "rail",
  live = false,
  showMeter = true,
  onCiteN,
  className,
}: PlanListProps) {
  const t = useZjT();
  const done = items.filter((item) => item.status === "done").length;
  return (
    <div className={className}>
      {showMeter && items.length > 0 ? (
        density === "rail" ? (
          <Meter
            ariaLabel={t("ai_task_card")}
            max={items.length}
            trackClassName="mt-2.5 block h-1.5 w-full"
            value={done}
          />
        ) : (
          <div className="flex items-center gap-3">
            <Meter
              ariaLabel={t("ai_task_card")}
              max={items.length}
              trackClassName="h-1.5 min-w-0 flex-1"
              value={done}
            />
            <span className="shrink-0 font-mono text-xs tabular-nums text-ink-2">
              {done}/{items.length}
            </span>
          </div>
        )
      ) : null}
      <ol
        className={cn(
          density === "rail" ? "mt-2 space-y-1.5 px-1" : "mt-3",
          density === "rail" && !showMeter && "mt-2.5",
        )}
      >
        {items.map((item, index) => (
          <PlanRow
            density={density}
            index={index}
            item={item}
            key={`${index}-${item.title}`}
            last={index === items.length - 1}
            live={live}
            onCiteN={onCiteN}
          />
        ))}
      </ol>
    </div>
  );
}

function PlanRow({
  item,
  index,
  last,
  density,
  live,
  onCiteN,
}: {
  item: PlanListItemData;
  index: number;
  last: boolean;
  density: "rail" | "fold";
  live: boolean;
  onCiteN?: (n: number) => void;
}) {
  const t = useZjT();
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const status = item.status;
  const sourceCount = item.sources?.length ?? 0;
  const statusLabel =
    status === "done"
      ? t("ai_task_status_done")
      : status === "active"
        ? t("ai_task_status_active")
        : status === "missed"
          ? t("ai_task_status_missed")
          : t("ai_task_status_pending");

  if (density === "fold") {
    return (
      <li className="flex items-start gap-2.5">
        <div className="flex flex-col items-center self-stretch">
          <PlanStatusIcon density="fold" index={index} live={live} status={status} />
          {!last ? <span aria-hidden="true" className="min-h-3 w-px flex-1 bg-line" /> : null}
        </div>
        <div className={cn("min-w-0 flex-1", last ? "pb-0.5" : "pb-3")}>
          <div className="flex items-start justify-between gap-2 pt-0.5">
            <p
              className={cn(
                "min-w-0 flex-1 break-words text-control leading-5 transition-colors dur-fast ease-standard",
                status === "done" || status === "missed"
                  ? "text-ink-3"
                  : status === "active"
                    ? "font-medium text-ink"
                    : "text-ink-2",
              )}
              dir="auto"
            >
              {item.title}
            </p>
            {status === "active" ? (
              <Badge className="shrink-0" size="xs" tone="accent">
                {t("ai_task_status_active")}
              </Badge>
            ) : null}
          </div>
        </div>
      </li>
    );
  }

  return (
    <li className={cn(SURFACE_CELL, "px-2.5 py-1.5 transition-colors dur-fast ease-standard")}>
      <div className="flex items-start gap-2 text-xs">
        <span className="sr-only">{statusLabel}</span>
        <PlanStatusIcon density="rail" index={index} live={live} status={status} />
        <p
          className={cn(
            "min-w-0 flex-1 break-words text-xs leading-5 transition-colors dur-fast ease-standard",
            status === "done" || status === "missed"
              ? "text-ink-3"
              : status === "active"
                ? "font-medium text-ink"
                : "text-ink-2",
          )}
          dir="auto"
        >
          {item.title}
        </p>
        {status === "missed" ? (
          <Badge className="self-center whitespace-nowrap" size="xs" tone="warning">
            {t("ai_task_missed")}
          </Badge>
        ) : null}
        {sourceCount > 0 ? (
          <Button
            aria-expanded={sourcesOpen}
            className={cn(
              META_TOGGLE,
              "shrink-0 self-center rounded-full bg-surface-2 px-2 font-mono text-xs tabular-nums text-ink-3 hover:bg-accent-soft hover:text-accent",
            )}
            onClick={() => setSourcesOpen(!sourcesOpen)}
            variant="bare"
          >
            {t(sourceCount === 1 ? "ai_task_source_one" : "ai_task_sources", { n: String(sourceCount) })}
            <ChevronDown
              aria-hidden="true"
              className={cn("size-3 transition-transform dur-fast ease-standard", sourcesOpen && "rotate-180")}
            />
          </Button>
        ) : null}
      </div>
      <Collapse className={sourcesOpen && sourceCount > 0 ? "mt-1.5" : ""} open={sourcesOpen && sourceCount > 0}>
        <div className="flex flex-wrap items-center gap-1 ps-6">
          {(item.sources ?? []).map((n) => (
            <Citation key={n} n={n} onClick={onCiteN ? () => onCiteN(n) : undefined} />
          ))}
        </div>
      </Collapse>
    </li>
  );
}
