// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { FileText } from "lucide-react";
import { useZjT } from "../../../i18n/index.ts";
import { cn, ICON_TILE_SOFT } from "../../../styles/index.ts";
import { TEMPLATE_SHAPE_ICONS } from "../../reportTemplates.ts";
import type { ToolView } from "../types.ts";

function ShapeBody({ deck }: { deck: boolean }) {
  const t = useZjT();
  const Icon = TEMPLATE_SHAPE_ICONS[deck ? "deck" : "report"];
  return (
    <div className="mt-1 flex items-start gap-3 rounded-card border border-line bg-surface p-3">
      <span className={cn(ICON_TILE_SOFT, "size-10")}>
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-ink">{deck ? t("ai_deliverable_deck") : t("ai_deliverable_report")}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-ink-2">
          {deck ? t("ai.deliverable.deckDesc") : t("ai.deliverable.reportDesc")}
        </p>
      </div>
    </div>
  );
}

/** The set_deliverable view: the committed shape wears its own icon on the
    row; the fold shows the format contract card (what switching the output
    shape commits the write phase to). */
export const setDeliverableView: ToolView = {
  Icon: FileText,
  iconFor: ({ call }) => {
    const Icon = TEMPLATE_SHAPE_ICONS[String(call.args?.shape) === "deck" ? "deck" : "report"];
    return <Icon aria-hidden="true" className="size-3 shrink-0" />;
  },
  label: ({ t }) => t("ai_deliverable_row"),
  metric: ({ call, t }) => {
    if (call.status === "pending") {
      return t("ai_deliverable_pending");
    }
    if (call.status !== "ok") {
      return null;
    }
    return String(call.args?.shape) === "deck" ? t("ai_deliverable_deck") : t("ai_deliverable_report");
  },
  Content: ({ call }) => (call.args?.shape ? <ShapeBody deck={String(call.args.shape) === "deck"} /> : null),
  expandable: ({ call }) => Boolean(call.args?.shape),
};
