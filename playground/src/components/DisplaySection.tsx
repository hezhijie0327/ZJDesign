import { IconButton, ProgressBar, Table } from "@hezhijie0327/zjdesign";
import { CARD, CARD_HOVER, CHIP, DIVIDE_LIST, LIST_ROW, META, MONO_CHIP } from "@hezhijie0327/zjdesign/styles";
import { Camera, Check, Printer, Settings } from "lucide-react";

import { useT } from "../lib/i18n.tsx";

const ROWS = [
  { id: "a", name: "MacBook Pro", kind: "device" },
  { id: "b", name: "Studio Display", kind: "display" },
  { id: "c", name: "Magic Keyboard", kind: "input" },
] as const;

/** Icon buttons, chips/meta, cards + list rows, progress, table. */
export function DisplaySection() {
  const { t } = useT();
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">IconButton</h3>
        <div className="flex flex-wrap items-center gap-3">
          <IconButton label="Camera">
            <Camera aria-hidden="true" />
          </IconButton>
          <IconButton label="Settings" active>
            <Settings aria-hidden="true" />
          </IconButton>
        </div>
      </section>

      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">{t("label.chips")}</h3>
        <div className="flex flex-wrap items-center gap-3">
          <span className={CHIP}>chip</span>
          <span className={MONO_CHIP}>mono</span>
          <span className={META}>2026-12-01</span>
        </div>
      </section>

      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">Card / list</h3>
        <div className={`${CARD_HOVER} ${DIVIDE_LIST} w-full`}>
          <div className={LIST_ROW}>
            <span className="text-sm">{t("overlay.popoverRow")}</span>
            <Check aria-hidden="true" className="size-4 text-ink-3" />
          </div>
          <div className={LIST_ROW}>
            <span className="text-sm">{t("control.device")}</span>
            <Check aria-hidden="true" className="size-4 text-accent" />
          </div>
        </div>
      </section>

      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">Progress</h3>
        <div className="w-full">
          <ProgressBar />
        </div>
        <Printer aria-hidden="true" className="size-4 text-ink-3" />
      </section>

      <section className="xl:col-span-2">
        <h3 className="mb-4 text-sm font-semibold text-ink">Table</h3>
        <Table
          caption="Demo devices"
          columns={[
            { key: "name", label: "Name" },
            { key: "kind", label: "Kind" },
          ]}
          rows={[...ROWS]}
          rowKey={(row) => row.id}
        />
      </section>
    </div>
  );
}
