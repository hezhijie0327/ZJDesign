// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { CircleDollarSign, DatabaseSearch } from "lucide-react";
import { useState } from "react";
import { CapMoreButton } from "../../../elements/CapList/index.ts";
import { Collapse } from "../../../elements/Collapse/Collapse.tsx";
import { useZjT } from "../../../i18n/index.ts";
import type { AiEngineInventory } from "../../types.ts";
import { DirectoryGrid } from "../bodyParts.tsx";
import type { ToolView } from "../types.ts";

const BANG_CELLS_CAP = 8;

/** The list_engines view: the structured deployment listing as directory
    boards on ivory cells — category cells with mono count pills, then the
    held-back engine cards (name + paid badge, accent `!bang` token + verticals)
    behind the family Show more / Show less disclosure. */
export const listEnginesView: ToolView = {
  Icon: DatabaseSearch,
  label: ({ t }) => t("ai_engine_info_row"),
  metric: ({ call, t }) =>
    call.status === "pending"
      ? t("ai_engine_info_running")
      : call.status === "ok"
        ? t("ai_engine_info_done", { n: String(call.n ?? 0) })
        : null,
  Content: ({ call }) => {
    const inv = call.inventory;
    if (!inv) {
      return null;
    }
    return <InventoryBody inv={inv} />;
  },
};

function BangCell({ engine, paidLabel }: { engine: AiEngineInventory["disabled"][number]; paidLabel: string }) {
  return (
    <div
      className="min-w-0 rounded-field border border-line/80 bg-surface px-2.5 py-2"
      title={engine.cats.join(", ") + (engine.paid ? ` · ${paidLabel}` : "")}
    >
      <div className="flex min-w-0 items-center gap-2">
        <span className="min-w-0 flex-1 truncate text-xs font-medium text-ink" dir="auto">
          {engine.name}
        </span>
        {engine.paid ? (
          <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-accent-soft px-1.5 py-0.5 text-xs leading-4 text-accent">
            <CircleDollarSign aria-hidden="true" className="size-3 shrink-0" />
            <span className="sr-only">{paidLabel}</span>
          </span>
        ) : null}
      </div>
      <div className="mt-1 flex min-w-0 items-center gap-1.5">
        <span
          className="shrink-0 rounded bg-accent-soft px-1.5 py-0.5 font-mono text-xs font-medium leading-4 text-accent"
          dir="ltr"
        >
          !{engine.bang}
        </span>
        {engine.cats.length > 0 ? (
          <span className="min-w-0 truncate text-xs text-ink-3" dir="auto">
            {engine.cats.join(", ")}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function InventoryBody({ inv }: { inv: AiEngineInventory }) {
  const t = useZjT();
  const [bangsOpen, setBangsOpen] = useState(false);
  const categories = [...inv.categories].sort((a, b) => b.count - a.count);
  const hidden = Math.max(0, inv.disabled.length - BANG_CELLS_CAP);
  const shown = inv.disabled.slice(0, BANG_CELLS_CAP);
  const tail = inv.disabled.slice(BANG_CELLS_CAP);
  return (
    <div className="mt-1 min-w-0">
      <p className="text-xs text-ink-3">
        {t("ai_engine_info_summary", { n: String(inv.total), m: String(categories.length) })}
      </p>
      <DirectoryGrid
        entries={categories.map((category) => ({ key: category.name, label: category.name, trailing: category.count }))}
      />
      {inv.disabled.length > 0 ? (
        <>
          <p className="mt-3 text-xs font-medium text-ink-2">
            {t("ai_engine_info_bang", { n: String(inv.disabled.length) })}
          </p>
          <div className="mt-1.5 grid grid-cols-[repeat(auto-fill,minmax(13rem,1fr))] gap-1.5">
            {shown.map((engine) => (
              <BangCell engine={engine} key={engine.name} paidLabel={t("ai_engine_info_paid")} />
            ))}
          </div>
          <Collapse className={bangsOpen && tail.length > 0 ? "mt-1.5" : ""} open={bangsOpen} unmountAfterHide>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(13rem,1fr))] gap-1.5">
              {tail.map((engine) => (
                <BangCell engine={engine} key={engine.name} paidLabel={t("ai_engine_info_paid")} />
              ))}
            </div>
          </Collapse>
          {hidden > 0 ? (
            <div className="mt-2 flex justify-start">
              <CapMoreButton
                expanded={bangsOpen}
                hidden={hidden}
                onToggle={() => {
                  setBangsOpen(!bangsOpen);
                }}
              />
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
