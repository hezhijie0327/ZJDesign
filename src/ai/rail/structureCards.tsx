// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { AlignLeft, Blocks, Check, CircleAlert } from "lucide-react";
import { useZjT } from "../../i18n/context.tsx";
import { PingDot } from "../../matter/run/PingDot.tsx";
import { RunHeader } from "../../matter/run/RunHeader.tsx";
import { cn } from "../../styles/cn.ts";
import { SURFACE_CELL } from "../../styles/fragments.ts";
import { DeliverableFormatCard } from "../cards/DeliverableFormatCard.tsx";
import { TEMPLATE_SHAPE_ICONS } from "../reportTemplates.ts";
import type { AiSearchOutline } from "../types.ts";

export interface StructureFaceProps {
  deck: boolean;
  direct?: boolean;
  templateName?: string;
}

/** The structure's identity face on the shared `DeliverableFormatCard`. */
export function StructureFace({ deck, direct, templateName }: StructureFaceProps) {
  const t = useZjT();
  const Icon = direct ? AlignLeft : deck ? TEMPLATE_SHAPE_ICONS.deck : TEMPLATE_SHAPE_ICONS.report;
  const label = direct
    ? t("ai_output_structure_direct")
    : (templateName ?? (deck ? t("template_free_deck") : t("report_template_free")));
  const sub = direct
    ? t("ai_output_structure_direct_sub")
    : templateName
      ? t("template_fixed_sub")
      : deck
        ? t("template_deck_hint")
        : t("ai_output_structure_free");
  return <DeliverableFormatCard icon={Icon} label={label} sub={sub} />;
}

export interface ActiveStructureCardProps {
  deck: boolean;
  outline: AiSearchOutline;
  /** True ONLY while the run streams — gates all ping motion and live accent
   *  so a settled/aborted run with stale `"writing"` section statuses never
   *  spins or pings on a settled page. */
  live?: boolean;
}

/** Outline landed: identity face over numbered section cards whose live
 *  status marks are gated on `live` (default false -> settled by default). */
export function ActiveStructureCard({ deck, outline, live = false }: ActiveStructureCardProps) {
  const t = useZjT();
  if (outline.sections.length === 0) {
    return null;
  }
  return (
    <section aria-label={t("ai_output_structure")} className="mb-5">
      <RunHeader count={outline.sections.length} icon={Blocks} title={t("ai_output_structure")} />
      <div className="mt-2.5 px-1">
        <StructureFace deck={deck} templateName={outline.template} />
      </div>
      <ol className="mt-2 space-y-1.5 px-1">
        {outline.sections.map((section, index) => {
          const done = section.status === "done";
          const isLiveWriting = section.status === "writing" && live;
          const failed = section.status === "failed";
          const showNumber = !done && !isLiveWriting && !failed;
          return (
            <li className={cn(SURFACE_CELL, "flex items-center gap-2.5 px-2.5 py-1.5")} key={section.id || index}>
              <span
                className={cn(
                  "relative grid size-5 shrink-0 place-items-center rounded-full font-mono text-xs leading-none tabular-nums transition-[background-color,border-color,color] dur-base ease-standard",
                  done
                    ? "bg-ok-soft text-ok"
                    : isLiveWriting
                      ? "bg-accent-soft text-accent"
                      : failed
                        ? "bg-warning-soft text-warning"
                        : "bg-surface-2 text-ink-3",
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
                    "absolute inset-0 m-auto size-3 transition-[opacity,scale] dur-base ease-standard",
                    done ? "scale-100 opacity-100" : "scale-50 opacity-0",
                  )}
                />
                <CircleAlert
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 m-auto size-3 transition-[opacity,scale] dur-base ease-standard",
                    failed ? "scale-100 opacity-100" : "scale-50 opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute inset-0 grid place-items-center transition-opacity dur-base ease-standard",
                    isLiveWriting ? "opacity-100" : "opacity-0",
                  )}
                >
                  <PingDot live={isLiveWriting && live} />
                </span>
              </span>
              <span
                className={cn(
                  "min-w-0 flex-1 break-words text-xs leading-5",
                  isLiveWriting ? "font-medium text-ink" : "text-ink-2",
                )}
                dir="auto"
              >
                {section.title}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export interface StructureIdentityCardProps {
  deck: boolean;
  direct?: boolean;
}

/** Rail output-structure card for a run without an outline: identity face. */
export function StructureIdentityCard({ deck, direct }: StructureIdentityCardProps) {
  const t = useZjT();
  return (
    <section aria-label={t("ai_output_structure")} className="mb-5">
      <RunHeader icon={Blocks} title={t("ai_output_structure")} />
      <div className="mt-2.5 px-1">
        <StructureFace deck={deck} direct={direct} />
      </div>
    </section>
  );
}
