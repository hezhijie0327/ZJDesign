import { Button, CopyButton, Dropdown, Kbd, Segmented, Slider, Switch, Toaster, toast } from "@hezhijie0327/zjdesign";
import { CARD, MONO_CHIP } from "@hezhijie0327/zjdesign/styles";
import { Save } from "lucide-react";
import { useState } from "react";

import { useT } from "../lib/i18n.tsx";

/** Buttons, segmented, switch, slider, dropdown, kbd, copy — the action tier. */
export function ActionsSection() {
  const { t } = useT();
  const [segment, setSegment] = useState<"quick" | "pro">("quick");
  const [switchOn, setSwitchOn] = useState(true);
  const [slider, setSlider] = useState(72);
  const [dropdown, setDropdown] = useState("a");

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">Button</h3>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" onClick={() => toast(t("toast.saved"))}>
            <Save aria-hidden="true" className="size-4" /> {t("button.primary")}
          </Button>
          <Button variant="outline">{t("button.outline")}</Button>
          <Button variant="ghost">{t("button.ghost")}</Button>
          <Button variant="danger" onClick={() => toast(t("toast.failed"), "danger")}>
            {t("button.danger")}
          </Button>
        </div>
      </section>

      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">Segmented / Switch / Slider</h3>
        <div className="flex flex-wrap items-center gap-3">
          <Segmented
            label={t("control.mode")}
            value={segment}
            options={[
              { value: "quick", label: t("control.quick") },
              { value: "pro", label: t("control.pro") },
            ]}
            onChange={setSegment}
          />
          <Switch checked={switchOn} onChange={setSwitchOn} label="Demo switch" />
          <div className="w-full">
            <Slider
              value={slider}
              min={0}
              max={100}
              onChange={setSlider}
              label={t("control.volume")}
              display={`${slider}%`}
            />
          </div>
        </div>
      </section>

      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">Dropdown</h3>
        <div className="w-full">
          <Dropdown
            label={t("control.device")}
            value={dropdown}
            options={[
              { value: "a", label: t("device.macbook") },
              { value: "b", label: t("device.display") },
            ]}
            onChange={setDropdown}
          />
        </div>
      </section>

      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">Kbd / CopyButton</h3>
        <div className="flex flex-wrap items-center gap-3">
          <span className={MONO_CHIP}>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </span>
          <CopyButton value="hello zjdesign" label={t("label.copy")} />
        </div>
      </section>

      <Toaster />
    </div>
  );
}
