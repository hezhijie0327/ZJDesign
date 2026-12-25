// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { FileText } from "lucide-react";
import { DeliverableFormatCard } from "../../cards/DeliverableFormatCard.tsx";
import { TEMPLATE_SHAPE_ICONS } from "../../reportTemplates.ts";
import type { AiTranslate } from "../../types.ts";
import type { ToolView } from "../types.ts";

function ShapeBody({ deck, t }: { deck: boolean; t: AiTranslate }) {
  return (
    <DeliverableFormatCard
      density="card"
      icon={TEMPLATE_SHAPE_ICONS[deck ? "deck" : "report"]}
      label={deck ? t("ai_deliverable_deck") : t("ai_deliverable_report")}
      sub={deck ? t("ai.deliverable.deckDesc") : t("ai.deliverable.reportDesc")}
      className="mt-1"
    />
  );
}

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
  Content: ({ call, t }) => (call.args?.shape ? <ShapeBody deck={String(call.args.shape) === "deck"} t={t} /> : null),
  expandable: ({ call }) => Boolean(call.args?.shape),
};
