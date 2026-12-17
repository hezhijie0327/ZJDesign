import {
  Button,
  CopyButton,
  Dropdown,
  IconButton,
  Kbd,
  SearchBox,
  Segmented,
  Slider,
  Switch,
  toast,
} from "@hezhijie0327/zjdesign";
import { cn, MONO_CHIP } from "@hezhijie0327/zjdesign/styles";
import { Camera, Save, Settings } from "lucide-react";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

export function ButtonDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow>
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={() => toast(t("toast.saved"))} variant="primary">
              <Save aria-hidden="true" className="size-4" /> {t("button.primary")}
            </Button>
            <Button variant="outline">{t("button.outline")}</Button>
            <Button variant="ghost">{t("button.ghost")}</Button>
            <Button onClick={() => toast(t("toast.failed"), "danger")} variant="danger">
              {t("button.danger")}
            </Button>
          </div>
        </DemoRow>
        <DemoRow label={t("demo.actions.stateDisabled")}>
          <div className="flex flex-wrap items-center gap-3">
            <Button disabled variant="primary">
              {t("button.disabled")}
            </Button>
            <Button disabled variant="outline">
              {t("button.disabled")}
            </Button>
            <Button disabled variant="ghost">
              {t("button.disabled")}
            </Button>
          </div>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function IconButtonDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex items-center gap-3">
        <IconButton label={t("demo.actions.camera")}>
          <Camera aria-hidden="true" />
        </IconButton>
        <IconButton active label={t("demo.actions.settings")}>
          <Settings aria-hidden="true" />
        </IconButton>
        <IconButton disabled label={t("demo.actions.camera")}>
          <Camera aria-hidden="true" />
        </IconButton>
      </div>
    </DemoCard>
  );
}

export function SegmentedDemo() {
  const { t } = useT();
  const [segment, setSegment] = useState<"quick" | "pro">("quick");
  return (
    <DemoCard>
      <Segmented
        label={t("control.mode")}
        onChange={setSegment}
        options={[
          { value: "quick", label: t("control.quick") },
          { value: "pro", label: t("control.pro") },
        ]}
        value={segment}
      />
    </DemoCard>
  );
}

export function SwitchDemo() {
  const { t } = useT();
  const [on, setOn] = useState(true);
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow>
          <Switch checked={on} label={t("demo.actions.switchLabel")} onChange={setOn} />
        </DemoRow>
        <DemoRow label={t("demo.actions.stateDisabled")}>
          <div className="flex flex-wrap items-center gap-6">
            <Switch checked={false} disabled label={t("demo.actions.switchOff")} onChange={() => {}} />
            <Switch checked disabled label={t("demo.actions.switchOn")} onChange={() => {}} />
          </div>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function SliderDemo() {
  const { t } = useT();
  const [value, setValue] = useState(72);
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow>
          <Slider
            display={`${value}%`}
            label={t("control.volume")}
            max={100}
            min={0}
            onChange={setValue}
            value={value}
          />
        </DemoRow>
        <DemoRow label={t("demo.actions.stateDisabled")}>
          <div className="w-full opacity-50">
            <Slider display="40%" label={t("control.volume")} max={100} min={0} onChange={() => {}} value={40} />
          </div>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function DropdownDemo() {
  const { t } = useT();
  const [device, setDevice] = useState("a");
  return (
    <DemoCard>
      <Dropdown
        label={t("control.device")}
        onChange={setDevice}
        options={[
          { value: "a", label: t("device.macbook") },
          { value: "b", label: t("device.display") },
        ]}
        value={device}
      />
    </DemoCard>
  );
}

export function SearchBoxDemo() {
  const { t } = useT();
  const [query, setQuery] = useState("");
  return (
    <DemoCard>
      <div className="space-y-4">
        <SearchBox
          label={t("demo.actions.searchLabel")}
          onChange={setQuery}
          onSubmit={(q) => {
            toast(t("demo.actions.searchedToast").replace("{q}", q));
          }}
          placeholder={t("control.device")}
          suggestions={[
            { value: "macbook", label: t("device.macbook") },
            { value: "display", label: t("device.display") },
          ]}
          value={query}
        />
        <DemoRow label={t("demo.actions.searchPanel")}>
          <SearchBox
            label={t("demo.actions.searchLabel")}
            onChange={setQuery}
            onClear={() => setQuery("")}
            value={query}
            variant="panel"
          />
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function KbdDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-3">
        <span className={cn(MONO_CHIP, "gap-1.5")}>
          <Kbd bare>Ctrl</Kbd>
          <span aria-hidden="true" className="text-ink-3/60">
            +
          </span>
          <Kbd bare>K</Kbd>
        </span>
        <span className={cn(MONO_CHIP, "gap-1.5")}>
          <Kbd bare>⌘</Kbd>
          <span aria-hidden="true" className="text-ink-3/60">
            +
          </span>
          <Kbd bare>⇧</Kbd>
          <span aria-hidden="true" className="text-ink-3/60">
            +
          </span>
          <Kbd bare>P</Kbd>
        </span>
        <span className="text-sm text-ink-2">{t("label.keybinds")}</span>
      </div>
    </DemoCard>
  );
}

export function CopyButtonDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-3">
        <CopyButton label={t("label.copy")} value="hello zjdesign" />
        <CopyButton
          icon={<Save aria-hidden="true" className="size-3.5" />}
          label={t("label.copy")}
          text={t("label.copy")}
          value="npm install @hezhijie0327/zjdesign"
          variant="pill"
        />
      </div>
    </DemoCard>
  );
}
