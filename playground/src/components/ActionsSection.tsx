import {
  Button,
  CopyButton,
  Dropdown,
  Icon,
  Kbd,
  MarkdownEditor,
  SearchBox,
  Segmented,
  Slider,
  Switch,
  Toaster,
  Typography,
  toast,
} from "@hezhijie0327/zjdesign";
import { CARD, MONO_CHIP } from "@hezhijie0327/zjdesign/styles";
import { Camera, Save } from "lucide-react";
import { useState } from "react";

import { useT } from "../lib/i18n.tsx";

/** Buttons, segmented, switch, slider, dropdown, kbd, copy — the action tier. */
export function ActionsSection() {
  const { t } = useT();
  const [segment, setSegment] = useState<"quick" | "pro">("quick");
  const [switchOn, setSwitchOn] = useState(true);
  const [slider, setSlider] = useState(72);
  const [dropdown, setDropdown] = useState("a");
  const [draft, setDraft] = useState("## Draft\n\n**Hello** family.");
  const [query, setQuery] = useState("");

  return (
    <div className="grid gap-[var(--card-gap)] xl:grid-cols-2">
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
        {/* the states every interactive element must answer for */}
        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line/60 pt-4">
          <Button disabled variant="primary">
            {t("button.disabled")}
          </Button>
          <Button disabled variant="outline">
            {t("button.disabled")}
          </Button>
          <Switch checked={false} label="Demo switch off" onChange={() => {}} />
          <Switch checked label="Demo switch on" onChange={() => {}} />
          <div className="w-full opacity-50">
            <Slider
              disabled
              value={40}
              min={0}
              max={100}
              onChange={() => {}}
              label={t("control.volume")}
              display="40%"
            />
          </div>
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
        <h3 className="mb-4 text-sm font-semibold text-ink">SearchBox</h3>
        <div className="w-full">
          <SearchBox
            label="Search"
            onChange={setQuery}
            onSubmit={(query) => toast(`searched: ${query}`)}
            placeholder={t("control.device")}
            suggestions={[
              { value: "macbook", label: t("device.macbook") },
              { value: "display", label: t("device.display") },
            ]}
            value={query}
          />
        </div>
      </section>

      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">MarkdownEditor</h3>
        <div className="w-full">
          <MarkdownEditor label="Demo editor" onChange={setDraft} placeholder="Write markdown…" preview value={draft} />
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
          <Typography size="xs" tone="ink-3" font="mono">
            12px meta floor
          </Typography>
          <Typography size="base" tone="ink">
            16px body
          </Typography>
          <Typography size="lg" tone="accent" font="serif">
            18px serif accent
          </Typography>
          <Icon size={4}>
            <Save aria-hidden="true" />
          </Icon>
          <Icon size={5}>
            <Camera aria-hidden="true" />
          </Icon>
        </div>
      </section>

      <Toaster />
    </div>
  );
}
