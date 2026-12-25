import {
  Checkbox,
  ColorPicker,
  ColorSwatches,
  Combobox,
  DatePicker,
  Field,
  Input,
  Radio,
  RadioGroup,
  Rate,
  Select,
  Textarea,
  ToggleGroup,
  toast,
  Upload,
} from "@hezhijie0327/zjdesign";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

export function CheckboxDemo() {
  const [checked, setChecked] = useState(true);
  const { t } = useT();
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow>
          <div className="flex flex-wrap items-center gap-6">
            <Checkbox checked={checked} onCheckedChange={setChecked}>
              {t("demo.forms.agree")}
            </Checkbox>
            <Checkbox defaultChecked>{t("demo.forms.default")}</Checkbox>
            <Checkbox disabled>{t("demo.forms.disabled")}</Checkbox>
          </div>
        </DemoRow>
        <DemoRow label={t("demo.forms.state")}>
          <p className="text-sm text-ink-2">{checked ? t("demo.forms.checkedOn") : t("demo.forms.checkedOff")}</p>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function RadioDemo() {
  const [plan, setPlan] = useState("pro");
  const { t } = useT();
  return (
    <DemoCard>
      <DemoRow>
        <RadioGroup label={t("demoTitle.forms.radio")} onValueChange={setPlan} value={plan}>
          <Radio value="free">{t("demo.forms.planFree")}</Radio>
          <Radio value="pro">{t("demo.forms.planPro")}</Radio>
          <Radio disabled value="enterprise">
            {t("demo.forms.planEnt")}
          </Radio>
        </RadioGroup>
      </DemoRow>
    </DemoCard>
  );
}

export function InputDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="grid max-w-lg gap-4">
        <DemoRow>
          <Input placeholder={t("demo.forms.inputPh")} />
        </DemoRow>
        <DemoRow label={t("demo.forms.withSlots")}>
          <Input prefix="@" suffix=".com" />
        </DemoRow>
        <DemoRow label={t("demo.forms.stateInvalid")}>
          <Input invalid readOnly value="not-an-email" />
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function TextareaDemo() {
  const [text, setText] = useState("");
  const { t } = useT();
  return (
    <DemoCard>
      <div className="max-w-lg">
        <Textarea
          onChange={(event) => setText(event.target.value)}
          placeholder={t("demo.forms.textareaPh")}
          value={text}
        />
      </div>
    </DemoCard>
  );
}

export function SelectDemo() {
  const [lang, setLang] = useState("ts");
  const { t } = useT();
  return (
    <DemoCard>
      <div className="max-w-xs">
        <Select
          label={t("demoTitle.forms.select")}
          onValueChange={setLang}
          options={[
            { value: "ts", label: "TypeScript" },
            { value: "py", label: "Python" },
            { value: "go", label: "Go" },
          ]}
          value={lang}
        />
        <p className="mt-2 font-mono text-xs text-ink-3">{lang}</p>
      </div>
    </DemoCard>
  );
}

export function ComboboxDemo() {
  const [value, setValue] = useState("");
  const { t } = useT();
  return (
    <DemoCard>
      <div className="max-w-xs">
        <Combobox
          allowFreeText
          label={t("demoTitle.forms.combobox")}
          onValueChange={setValue}
          options={["React", "Vue", "Svelte", "Solid", "Preact"].map((name) => ({ value: name, label: name }))}
          placeholder={t("demo.forms.comboboxPh")}
        />
        <p className="mt-2 font-mono text-xs text-ink-3">{value || "—"}</p>
      </div>
    </DemoCard>
  );
}

export function DatePickerDemo() {
  const [date, setDate] = useState("");
  const [week, setWeek] = useState<{ from: string; to: string } | null>(null);
  const [picked, setPicked] = useState<{ from: string; to: string }>({ from: "", to: "" });
  const { t } = useT();
  return (
    <DemoCard>
      <div className="max-w-xs space-y-5">
        <DatePicker label={t("demoTitle.forms.datePicker")} onValueChange={setDate} value={date} weekNumbers />
        <p className="font-mono text-xs text-ink-3">{date || "—"}</p>
        <DemoRow label={t("demo.forms.weekSelect")}>
          <div className="max-w-xs">
            <DatePicker label={t("demo.forms.weekSelect")} onWeekSelect={setWeek} weekNumbers />
            <p className="mt-2 font-mono text-xs text-ink-3">{week ? `${week.from} → ${week.to}` : "—"}</p>
          </div>
        </DemoRow>
        <DemoRow label={t("demo.forms.rangeSelect")}>
          <div className="max-w-xs">
            <DatePicker
              label={t("demo.forms.rangeSelect")}
              onRangeChange={(next) => setPicked(next)}
              range
              rangeValue={picked}
              weekNumbers
            />
            <p className="mt-2 font-mono text-xs text-ink-3">
              {picked.from ? `${picked.from} → ${picked.to || "…"}` : "—"}
            </p>
          </div>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function ColorSwatchesDemo() {
  const [color, setColor] = useState("#f5c84c");
  const { t } = useT();
  return (
    <DemoCard>
      <DemoRow>
        <ColorSwatches
          colors={[
            { color: "#f5c84c", name: "gold-strong" },
            { color: "#8c6800", name: "gold" },
            { color: "#5a7ba6", name: "chart-blue" },
            { color: "#3d8a8a", name: "chart-teal" },
            { color: "#b4635a", name: "chart-rust" },
            { color: "#8a6a9e", name: "chart-plum" },
            { color: "#15803d", name: "ok" },
            { color: "#dc2626", name: "danger" },
            { color: "#201d17", name: "ink" },
          ]}
          label={t("demoTitle.forms.colorSwatches")}
          onValueChange={setColor}
          value={color}
        />
      </DemoRow>
    </DemoCard>
  );
}

export function ColorPickerDemo() {
  const [color, setColor] = useState("#8c6800");
  const { t } = useT();
  const colors = [
    { color: "#f5c84c" },
    { color: "#8c6800" },
    { color: "#5a7ba6" },
    { color: "#3d8a8a" },
    { color: "#b4635a" },
    { color: "#8a6a9e" },
    { color: "#15803d" },
    { color: "#dc2626" },
    { color: "#201d17" },
  ];
  return (
    <DemoCard>
      <div className="space-y-6">
        <ColorPicker colors={colors} label={t("demoTitle.forms.colorPicker")} onValueChange={setColor} value={color} />
        <DemoRow label={t("demo.forms.pickerOpen")}>
          {/* the controlled-open face: the manual shows the SV square, the
              hue bar and the hex field without requiring a click */}
          <div className="flex flex-wrap items-start gap-10">
            <ColorPicker colors={colors} label={t("demoTitle.forms.colorPicker")} open value={color} />
            <ColorPicker
              colors={colors}
              label={t("demoTitle.forms.colorPicker")}
              onValueChange={setColor}
              value={color}
            />
          </div>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function ToggleGroupDemo() {
  const [sel, setSel] = useState<readonly string[]>(["bold"]);
  const { t } = useT();
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow>
          <ToggleGroup
            label={t("demoTitle.forms.toggleGroup")}
            multiple
            onValueChange={(next) => setSel(Array.isArray(next) ? next : [next])}
            options={[
              { value: "bold", label: "Bold" },
              { value: "italic", label: "Italic" },
              { value: "underline", label: "Underline" },
            ]}
            value={sel}
          />
        </DemoRow>
        <DemoRow label={t("demo.forms.state")}>
          <p className="font-mono text-xs text-ink-2">[{sel.join(", ")}]</p>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function RateDemo() {
  const [stars, setStars] = useState(3);
  const { t } = useT();
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow>
          <Rate label={t("demoTitle.forms.rate")} onChange={setStars} value={stars} />
        </DemoRow>
        <DemoRow label={t("demo.forms.rateReadOnly")}>
          <Rate label={t("demoTitle.forms.rate")} readOnly value={4} />
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function UploadDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="max-w-lg">
        <Upload
          accept="image/*,.pdf"
          hint={t("demo.forms.uploadHint")}
          label={t("demoTitle.forms.upload")}
          multiple
          onFiles={(files) => toast(`${files.length} file(s) picked`)}
        />
      </div>
    </DemoCard>
  );
}

export function FieldDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="grid max-w-lg gap-5">
        <Field hint={t("demo.forms.fieldHint")} label={t("demo.forms.fieldName")} required>
          <Input />
        </Field>
        <Field error={t("demo.forms.fieldError")} label={t("demo.forms.fieldEmail")}>
          <Input invalid readOnly value="nope" />
        </Field>
      </div>
    </DemoCard>
  );
}
