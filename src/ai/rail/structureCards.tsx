// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { AlignLeft, Blocks, Check, CircleAlert, LoaderCircle } from "lucide-react";
import { useZjT } from "../../i18n/index.ts";
import { RunHeader } from "../../matter/run/RunHeader.tsx";
import { cn, ICON_TILE_SOFT } from "../../styles/index.ts";
import { TEMPLATE_SHAPE_ICONS } from "../reportTemplates.ts";
import type { AiSearchOutline } from "../types.ts";

/** The structure's FIXED identity face: an ivory card with an accent-soft
 *  icon disc over the shape/template name and its one-line contract. */
export function StructureFace({
  deck,
  direct,
  templateName,
}: {
  deck: boolean;
  direct?: boolean;
  templateName?: string;
}) {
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
  return (
    <div className="flex items-center gap-2 rounded-field border border-line/80 bg-surface px-2.5 py-2">
      <span className={cn(ICON_TILE_SOFT, "size-7")}>
        <Icon aria-hidden="true" className="size-3.5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="break-words text-xs font-medium leading-5 text-ink" dir="auto">
          {label}
        </p>
        <p className="mt-0.5 break-words text-xs leading-relaxed text-ink-3" dir="auto">
          {sub}
        </p>
      </div>
    </div>
  );
}

/** The rail's output-structure card AFTER the outline landed: the fixed
 *  identity face over numbered section cards carrying live per-section
 *  status marks through the write phase and the settled record. */
export function ActiveStructureCard({ deck, outline }: { deck: boolean; outline: AiSearchOutline }) {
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
          const writing = section.status === "writing";
          const failed = section.status === "failed";
          return (
            <li
              className="flex items-center gap-2.5 rounded-field border border-line/70 bg-surface px-2.5 py-1.5"
              key={section.id || index}
            >
              <span
                className={cn(
                  "grid size-5 shrink-0 place-items-center rounded-full font-mono text-xs leading-none tabular-nums",
                  done
                    ? "bg-ok-soft text-ok"
                    : writing
                      ? "bg-accent-soft text-accent"
                      : failed
                        ? "bg-warning-soft text-warning"
                        : "bg-surface-2 text-ink-3",
                )}
              >
                {done ? (
                  <Check aria-hidden="true" className="size-3" />
                ) : writing ? (
                  <LoaderCircle aria-hidden="true" className="size-3 animate-spin" />
                ) : failed ? (
                  <CircleAlert aria-hidden="true" className="size-3" />
                ) : (
                  index + 1
                )}
              </span>
              <span
                className={cn(
                  "min-w-0 flex-1 break-words text-xs leading-5",
                  writing ? "font-medium text-ink" : "text-ink-2",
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

/** The rail's output-structure card for a run WITHOUT a minted skeleton
 *  (or a plain run that kept its direct answer): the identity face alone. */
export function StructureIdentityCard({ deck, direct }: { deck: boolean; direct?: boolean }) {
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
