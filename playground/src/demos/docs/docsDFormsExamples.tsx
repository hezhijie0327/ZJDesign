// JSX scenario examples for the 13 forms.tsx component routes.
// Imported ONLY by playground/src/demos/forms.tsx (lazy chunk).
// Every `code` string is a self-contained, import-complete runnable module
// with a single top-level `export function` and no external file imports.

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
  Upload,
} from "@hezhijie0327/zjdesign";
import { AlignCenter, AlignLeft, AlignRight, Bold, Italic, Search, Underline } from "lucide-react";
import { type ReactNode, useState } from "react";
import type { StringKey } from "../../lib/i18n/en.ts";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

function defineDocExample(
  id: string,
  filename: string,
  titleKey: StringKey,
  rationaleKey: StringKey,
  code: string,
  specimen: ReactNode,
): DemoDocExample {
  return { id, filename, titleKey, rationaleKey, code, specimen };
}

/* ── Input (3 examples) ────────────────────────────────────────────────── */

function InputDomainAffixesSpecimen() {
  const [domain, setDomain] = useState("paper");
  return (
    <div className="w-full max-w-sm space-y-4">
      <Input
        aria-label="Domain handle"
        className="w-full"
        onChange={(event) => setDomain(event.target.value)}
        placeholder="handle"
        prefix="@"
        suffix=".com"
        value={domain}
      />
      <Input
        aria-label="Search notes"
        className="w-full"
        placeholder="Search notes"
        prefix={<Search aria-hidden="true" className="size-4" />}
        type="search"
      />
    </div>
  );
}

const INPUT_DOMAIN_AFFIXES_CODE = [
  'import { Input } from "@hezhijie0327/zjdesign";',
  'import { Search } from "lucide-react";',
  'import { useState } from "react";',
  "",
  "export function InputDomainAffixesExample() {",
  '  const [domain, setDomain] = useState("paper");',
  "  return (",
  '    <div className="w-full max-w-sm space-y-4">',
  "      <Input",
  '        aria-label="Domain handle"',
  '        className="w-full"',
  "        onChange={(event) => setDomain(event.target.value)}",
  '        placeholder="handle"',
  '        prefix="@"',
  '        suffix=".com"',
  "        value={domain}",
  "      />",
  "      <Input",
  '        aria-label="Search notes"',
  '        className="w-full"',
  '        placeholder="Search notes"',
  '        prefix={<Search aria-hidden="true" className="size-4" />}',
  '        type="search"',
  "      />",
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

function InputValidationStatesSpecimen() {
  const [email, setEmail] = useState("not-an-email");
  return (
    <div className="w-full max-w-sm space-y-4">
      <Input
        aria-label="Email address"
        className="w-full"
        invalid={email.length > 0 && !email.includes("@")}
        onChange={(event) => setEmail(event.target.value)}
        type="email"
        value={email}
      />
      <Input aria-label="Read-only key" className="w-full" readOnly value="Locked API key preview" />
    </div>
  );
}

const INPUT_VALIDATION_STATES_CODE = [
  'import { Input } from "@hezhijie0327/zjdesign";',
  'import { useState } from "react";',
  "",
  "export function InputValidationStatesExample() {",
  '  const [email, setEmail] = useState("not-an-email");',
  "  return (",
  '    <div className="w-full max-w-sm space-y-4">',
  "      <Input",
  '        aria-label="Email address"',
  '        className="w-full"',
  '        invalid={email.length > 0 && !email.includes("@")}',
  "        onChange={(event) => setEmail(event.target.value)}",
  '        type="email"',
  "        value={email}",
  "      />",
  '      <Input aria-label="Read-only key" className="w-full" readOnly value="Locked API key preview" />',
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

function InputMonoCodeSpecimen() {
  const [code, setCode] = useState("");
  return (
    <div className="w-full max-w-xs">
      <Input
        aria-label="Verification code"
        className="w-full"
        inputClassName="font-mono uppercase tracking-widest"
        inputMode="text"
        maxLength={6}
        onChange={(event) => setCode(event.target.value.toUpperCase())}
        placeholder="AB12CD"
        value={code}
      />
    </div>
  );
}

const INPUT_MONO_CODE = [
  'import { Input } from "@hezhijie0327/zjdesign";',
  'import { useState } from "react";',
  "",
  "export function InputMonoCodeExample() {",
  '  const [code, setCode] = useState("");',
  "  return (",
  '    <div className="w-full max-w-xs">',
  "      <Input",
  '        aria-label="Verification code"',
  '        className="w-full"',
  '        inputClassName="font-mono uppercase tracking-widest"',
  '        inputMode="text"',
  "        maxLength={6}",
  "        onChange={(event) => setCode(event.target.value.toUpperCase())}",
  '        placeholder="AB12CD"',
  "        value={code}",
  "      />",
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

/* ── Textarea (2 examples) ─────────────────────────────────────────────── */

function TextareaDraftNotesSpecimen() {
  const [draft, setDraft] = useState("Warm paper tokens keep prose calm.");
  return (
    <div className="w-full max-w-md space-y-2">
      <Textarea
        aria-label="Release notes"
        maxLength={280}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="Write release notes..."
        rows={5}
        value={draft}
      />
      <p className="text-end text-xs text-ink-3">{`${draft.length} / 280`}</p>
    </div>
  );
}

const TEXTAREA_DRAFT_NOTES_CODE = [
  'import { Textarea } from "@hezhijie0327/zjdesign";',
  'import { useState } from "react";',
  "",
  "export function TextareaDraftNotesExample() {",
  '  const [draft, setDraft] = useState("Warm paper tokens keep prose calm.");',
  "  return (",
  '    <div className="w-full max-w-md space-y-2">',
  "      <Textarea",
  '        aria-label="Release notes"',
  "        maxLength={280}",
  "        onChange={(event) => setDraft(event.target.value)}",
  '        placeholder="Write release notes..."',
  "        rows={5}",
  "        value={draft}",
  "      />",
  '      <p className="text-end text-xs text-ink-3">{draft.length + " / 280"}</p>',
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

const TEXTAREA_GRID_CODE = [
  'import { Textarea } from "@hezhijie0327/zjdesign";',
  "",
  "export function TextareaGridExample() {",
  "  return (",
  '    <div className="grid grid-cols-1 w-full gap-4 sm:grid-cols-2">',
  '      <Textarea aria-label="Compact note" className="w-full" defaultValue="Compact note on two rows." rows={2} />',
  '      <Textarea aria-label="Long brief" className="w-full" defaultValue="Uncontrolled six-row paper brief with manual resize handle." rows={6} />',
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

/* ── Checkbox (2 examples) ─────────────────────────────────────────────── */

const CHECK_ALL_ITEMS = [
  { value: "tokens", label: "Design tokens" },
  { value: "components", label: "Components" },
  { value: "guides", label: "Guides" },
] as const;

function CheckboxSelectAllSpecimen() {
  const [selected, setSelected] = useState<string[]>(["tokens", "components"]);
  const allChecked = selected.length === CHECK_ALL_ITEMS.length;
  const someChecked = selected.length > 0;
  return (
    <div className="w-full max-w-xs space-y-3">
      <Checkbox
        checked={allChecked}
        indeterminate={someChecked && !allChecked}
        onCheckedChange={(next) => setSelected(next ? CHECK_ALL_ITEMS.map((item) => item.value) : [])}
      >
        Select all modules
      </Checkbox>
      <div className="space-y-2 ps-6">
        {CHECK_ALL_ITEMS.map((item) => (
          <Checkbox
            checked={selected.includes(item.value)}
            key={item.value}
            onCheckedChange={(next) =>
              setSelected((prev) => (next ? [...prev, item.value] : prev.filter((v) => v !== item.value)))
            }
          >
            {item.label}
          </Checkbox>
        ))}
      </div>
    </div>
  );
}

const CHECKBOX_SELECT_ALL_CODE = [
  'import { Checkbox } from "@hezhijie0327/zjdesign";',
  'import { useState } from "react";',
  "",
  "export function CheckboxSelectAllExample() {",
  '  const items = [{ value: "tokens", label: "Design tokens" }, { value: "components", label: "Components" }, { value: "guides", label: "Guides" }];',
  '  const [selected, setSelected] = useState(["tokens", "components"]);',
  "  const allChecked = selected.length === items.length;",
  "  const someChecked = selected.length > 0;",
  "  return (",
  '    <div className="w-full max-w-xs space-y-3">',
  "      <Checkbox",
  "        checked={allChecked}",
  "        indeterminate={someChecked && !allChecked}",
  "        onCheckedChange={(next) => setSelected(next ? items.map((item) => item.value) : [])}",
  "      >",
  "        Select all modules",
  "      </Checkbox>",
  '      <div className="space-y-2 ps-6">',
  "        {items.map((item) => (",
  "          <Checkbox",
  "            checked={selected.includes(item.value)}",
  "            key={item.value}",
  "            onCheckedChange={(next) => setSelected((prev) => (next ? [...prev, item.value] : prev.filter((v) => v !== item.value)))}",
  "          >",
  "            {item.label}",
  "          </Checkbox>",
  "        ))}",
  "      </div>",
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

function CheckboxLabellessRowSpecimen() {
  const [enabled, setEnabled] = useState(true);
  return (
    <div className="flex w-full max-w-xs items-center gap-3 rounded-field border border-line px-3 py-2">
      <Checkbox aria-label="Enable webhook endpoint" checked={enabled} onCheckedChange={setEnabled} />
      <span className="text-sm text-ink">Webhook endpoint active</span>
    </div>
  );
}

const CHECKBOX_LABELLESS_ROW_CODE = [
  'import { Checkbox } from "@hezhijie0327/zjdesign";',
  'import { useState } from "react";',
  "",
  "export function CheckboxLabellessRowExample() {",
  "  const [enabled, setEnabled] = useState(true);",
  "  return (",
  '    <div className="flex w-full max-w-xs items-center gap-3 rounded-field border border-line px-3 py-2">',
  '      <Checkbox aria-label="Enable webhook endpoint" checked={enabled} onCheckedChange={setEnabled} />',
  '      <span className="text-sm text-ink">Webhook endpoint active</span>',
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

/* ── Radio (2 examples) ────────────────────────────────────────────────── */

function RadioPlanSpecimen() {
  const [plan, setPlan] = useState("pro");
  return (
    <div className="w-full max-w-md">
      <RadioGroup label="Billing plan" name="doc-billing-plan" onValueChange={setPlan} value={plan}>
        <Radio value="free">Free</Radio>
        <Radio value="pro">Pro</Radio>
        <Radio disabled value="enterprise">
          Enterprise
        </Radio>
      </RadioGroup>
    </div>
  );
}

const RADIO_PLAN_CODE = [
  'import { Radio, RadioGroup } from "@hezhijie0327/zjdesign";',
  'import { useState } from "react";',
  "",
  "export function RadioPlanExample() {",
  '  const [plan, setPlan] = useState("pro");',
  "  return (",
  '    <div className="w-full max-w-md">',
  '      <RadioGroup label="Billing plan" name="doc-billing-plan" onValueChange={setPlan} value={plan}>',
  '        <Radio value="free">Free</Radio>',
  '        <Radio value="pro">Pro</Radio>',
  '        <Radio disabled value="enterprise">',
  "          Enterprise",
  "        </Radio>",
  "      </RadioGroup>",
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

function RadioVerticalSpecimen() {
  const [cadence, setCadence] = useState("weekly");
  return (
    <div className="w-full max-w-xs space-y-3">
      <RadioGroup
        defaultValue="weekly"
        label="Delivery cadence"
        name="delivery-cadence"
        onValueChange={setCadence}
        vertical
      >
        <Radio value="daily">Daily digest</Radio>
        <Radio value="weekly">Weekly summary</Radio>
        <Radio value="monthly">Monthly archive</Radio>
      </RadioGroup>
      <p className="font-mono text-xs text-ink-3">{cadence}</p>
    </div>
  );
}

const RADIO_VERTICAL_CODE = [
  'import { Radio, RadioGroup } from "@hezhijie0327/zjdesign";',
  'import { useState } from "react";',
  "",
  "export function RadioVerticalExample() {",
  '  const [cadence, setCadence] = useState("weekly");',
  "  return (",
  '    <div className="w-full max-w-xs space-y-3">',
  "      <RadioGroup",
  '        defaultValue="weekly"',
  '        label="Delivery cadence"',
  '        name="delivery-cadence"',
  "        onValueChange={setCadence}",
  "        vertical",
  "      >",
  '        <Radio value="daily">Daily digest</Radio>',
  '        <Radio value="weekly">Weekly summary</Radio>',
  '        <Radio value="monthly">Monthly archive</Radio>',
  "      </RadioGroup>",
  '      <p className="font-mono text-xs text-ink-3">{cadence}</p>',
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

/* ── Select (2 examples) ───────────────────────────────────────────────── */

const DOC_LANGUAGE_OPTIONS = [
  { value: "ts", label: "TypeScript" },
  { value: "py", label: "Python" },
  { value: "go", label: "Go" },
  { value: "legacy", label: "Legacy stack", disabled: true },
];

function SelectLanguageSpecimen() {
  const [value, setValue] = useState("ts");
  return (
    <div className="w-full max-w-xs">
      <Select
        label="Language"
        onValueChange={setValue}
        options={DOC_LANGUAGE_OPTIONS}
        placeholder="Pick a language"
        value={value}
      />
    </div>
  );
}

const SELECT_LANGUAGE_CODE = [
  'import { Select } from "@hezhijie0327/zjdesign";',
  'import { useState } from "react";',
  "",
  "export function SelectLanguageExample() {",
  "  const options = [",
  '    { value: "ts", label: "TypeScript" },',
  '    { value: "py", label: "Python" },',
  '    { value: "go", label: "Go" },',
  '    { value: "legacy", label: "Legacy stack", disabled: true },',
  "  ];",
  '  const [value, setValue] = useState("ts");',
  "  return (",
  '    <div className="w-full max-w-xs">',
  "      <Select",
  '        label="Language"',
  "        onValueChange={setValue}",
  "        options={options}",
  '        placeholder="Pick a language"',
  "        value={value}",
  "      />",
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

function SelectModalLayerSpecimen() {
  return (
    <div className="w-full max-w-xs rounded-card border border-line bg-surface p-4">
      <Select
        defaultValue="paper"
        label="Surface preset"
        menuClassName="z-110"
        options={[
          { value: "paper", label: "Cotton paper" },
          { value: "surface", label: "Ivory surface" },
          { value: "accent", label: "Amber accent" },
        ]}
      />
    </div>
  );
}

const SELECT_MODAL_LAYER_CODE = [
  'import { Select } from "@hezhijie0327/zjdesign";',
  "",
  "export function SelectModalLayerExample() {",
  "  return (",
  '    <div className="w-full max-w-xs rounded-card border border-line bg-surface p-4">',
  "      <Select",
  '        defaultValue="paper"',
  '        label="Surface preset"',
  '        menuClassName="z-110"',
  "        options={[",
  '          { value: "paper", label: "Cotton paper" },',
  '          { value: "surface", label: "Ivory surface" },',
  '          { value: "accent", label: "Amber accent" },',
  "        ]}",
  "      />",
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

/* ── Combobox (2 examples) ─────────────────────────────────────────────── */

const DOC_ASSIGNEE_OPTIONS = [
  { value: "zhijie", label: "Zhijie" },
  { value: "lin", label: "Lin" },
  { value: "alex", label: "Alex" },
];

function ComboboxFreeTextSpecimen() {
  const [value, setValue] = useState("zhijie");
  return (
    <div className="w-full max-w-xs space-y-2">
      <Combobox
        allowFreeText
        label="Assignee"
        onValueChange={setValue}
        options={DOC_ASSIGNEE_OPTIONS}
        placeholder="Pick or type a name"
        value={value}
      />
      <p className="font-mono text-xs text-ink-3">{value}</p>
    </div>
  );
}

const COMBOBOX_FREE_TEXT_CODE = [
  'import { Combobox } from "@hezhijie0327/zjdesign";',
  'import { useState } from "react";',
  "",
  "export function ComboboxFreeTextExample() {",
  '  const options = [{ value: "zhijie", label: "Zhijie" }, { value: "lin", label: "Lin" }, { value: "alex", label: "Alex" }];',
  '  const [value, setValue] = useState("zhijie");',
  "  return (",
  '    <div className="w-full max-w-xs space-y-2">',
  "      <Combobox",
  "        allowFreeText",
  '        label="Assignee"',
  "        onValueChange={setValue}",
  "        options={options}",
  '        placeholder="Pick or type a name"',
  "        value={value}",
  "      />",
  '      <p className="font-mono text-xs text-ink-3">{value}</p>',
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

function ComboboxSuggestionsSpecimen() {
  const [value, setValue] = useState("");
  const frameworks = [
    { value: "react", label: "React" },
    { value: "vue", label: "Vue" },
    { value: "svelte", label: "Svelte" },
    { value: "solid", label: "Solid" },
  ];
  return (
    <div className="w-full max-w-xs space-y-2">
      <Combobox
        label="Framework"
        onValueChange={setValue}
        placeholder="Type to filter frameworks"
        suggestions={(query) =>
          frameworks.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase()))
        }
        value={value}
      />
      <p className="font-mono text-xs text-ink-3">{value || "—"}</p>
    </div>
  );
}

const COMBOBOX_SUGGESTIONS_CODE = [
  'import { Combobox } from "@hezhijie0327/zjdesign";',
  'import { useState } from "react";',
  "",
  "export function ComboboxSuggestionsExample() {",
  '  const [value, setValue] = useState("");',
  '  const frameworks = [{ value: "react", label: "React" }, { value: "vue", label: "Vue" }, { value: "svelte", label: "Svelte" }, { value: "solid", label: "Solid" }];',
  "  return (",
  '    <div className="w-full max-w-xs space-y-2">',
  "      <Combobox",
  '        label="Framework"',
  "        onValueChange={setValue}",
  '        placeholder="Type to filter frameworks"',
  "        suggestions={(query) => frameworks.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase()))}",
  "        value={value}",
  "      />",
  '      <p className="font-mono text-xs text-ink-3">{value || "—"}</p>',
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

/* ── DatePicker (2 examples) ───────────────────────────────────────────── */

function DatePickerBoundedSpecimen() {
  const [day, setDay] = useState("2026-12-18");
  return (
    <div className="w-full max-w-xs space-y-2">
      <DatePicker
        label="Release date"
        max="2026-12-31"
        min="2026-12-01"
        onValueChange={setDay}
        value={day}
        weekNumbers
      />
      <p className="font-mono text-xs text-ink-3">{day}</p>
    </div>
  );
}

const DATE_PICKER_BOUNDED_CODE = [
  'import { DatePicker } from "@hezhijie0327/zjdesign";',
  'import { useState } from "react";',
  "",
  "export function DatePickerBoundedExample() {",
  '  const [day, setDay] = useState("2026-12-18");',
  "  return (",
  '    <div className="w-full max-w-xs space-y-2">',
  "      <DatePicker",
  '        label="Release date"',
  '        max="2026-12-31"',
  '        min="2026-12-01"',
  "        onValueChange={setDay}",
  "        value={day}",
  "        weekNumbers",
  "      />",
  '      <p className="font-mono text-xs text-ink-3">{day}</p>',
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

function DatePickerRangeSpecimen() {
  const [range, setRange] = useState({ from: "2026-12-14", to: "2026-12-18" });
  return (
    <div className="w-full max-w-xs space-y-2">
      <DatePicker label="Sprint window" onRangeChange={setRange} range rangeValue={range} value="2026-12-14" />
      <p className="font-mono text-xs text-ink-3">{`${range.from} to ${range.to || "…"}`}</p>
    </div>
  );
}

const DATE_PICKER_RANGE_CODE = [
  'import { DatePicker } from "@hezhijie0327/zjdesign";',
  'import { useState } from "react";',
  "",
  "export function DatePickerRangeExample() {",
  '  const [range, setRange] = useState({ from: "2026-12-14", to: "2026-12-18" });',
  "  return (",
  '    <div className="w-full max-w-xs space-y-2">',
  "      <DatePicker",
  '        label="Sprint window"',
  "        onRangeChange={setRange}",
  "        range",
  "        rangeValue={range}",
  '        value="2026-12-14"',
  "      />",
  '      <p className="font-mono text-xs text-ink-3">{range.from + " to " + (range.to || "…")}</p>',
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

/* ── ColorSwatches (2 examples) ────────────────────────────────────────── */

const DOC_TOKEN_SWATCHES = [
  { color: "#f5c84c", name: "Gold strong" },
  { color: "#8c6800", name: "Gold" },
  { color: "#5a7ba6", name: "Chart blue" },
  { color: "#3d8a8a", name: "Chart teal" },
  { color: "#201d17", name: "Ink" },
];

function ColorSwatchesControlledSpecimen() {
  const [color, setColor] = useState("#8c6800");
  return (
    <div className="w-full max-w-xs space-y-3">
      <ColorSwatches colors={DOC_TOKEN_SWATCHES} label="Accent token" onValueChange={setColor} value={color} />
      <p className="font-mono text-xs text-ink-2">{color}</p>
    </div>
  );
}

const COLOR_SWATCHES_CONTROLLED_CODE = [
  'import { ColorSwatches } from "@hezhijie0327/zjdesign";',
  'import { useState } from "react";',
  "",
  "export function ColorSwatchesControlledExample() {",
  '  const colors = [{ color: "#f5c84c", name: "Gold strong" }, { color: "#8c6800", name: "Gold" }, { color: "#5a7ba6", name: "Chart blue" }, { color: "#3d8a8a", name: "Chart teal" }, { color: "#201d17", name: "Ink" }];',
  '  const [color, setColor] = useState("#8c6800");',
  "  return (",
  '    <div className="w-full max-w-xs space-y-3">',
  '      <ColorSwatches colors={colors} label="Accent token" onValueChange={setColor} value={color} />',
  '      <p className="font-mono text-xs text-ink-2">{color}</p>',
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

const COLOR_SWATCHES_UNCONTROLLED_CODE = [
  'import { ColorSwatches } from "@hezhijie0327/zjdesign";',
  "",
  "export function ColorSwatchesUncontrolledExample() {",
  "  return (",
  "    <ColorSwatches",
  '      defaultValue="#5a7ba6"',
  '      colors={[{ color: "#5a7ba6", name: "Blue" }, { color: "#b4635a", name: "Rust" }, { color: "#201d17" }]}',
  '      label="Uncontrolled palette"',
  "    />",
  "  );",
  "}",
  "",
].join("\n");

/* ── ColorPicker (2 examples) ──────────────────────────────────────────── */

const DOC_PICKER_COLORS = [{ color: "#f5c84c" }, { color: "#8c6800" }, { color: "#5a7ba6" }, { color: "#3d8a8a" }];

function ColorPickerBrandSpecimen() {
  const [color, setColor] = useState("#8c6800");
  return (
    <div className="w-full max-w-xs space-y-3">
      <ColorPicker colors={DOC_PICKER_COLORS} label="Brand accent" onValueChange={setColor} value={color} />
      <div className="flex items-center gap-2 text-xs text-ink-2">
        <span className="size-4 rounded-full border border-line" style={{ background: color }} />
        <span className="font-mono">{color}</span>
      </div>
    </div>
  );
}

const COLOR_PICKER_BRAND_CODE = [
  'import { ColorPicker } from "@hezhijie0327/zjdesign";',
  'import { useState } from "react";',
  "",
  "export function ColorPickerBrandExample() {",
  '  const colors = [{ color: "#f5c84c" }, { color: "#8c6800" }, { color: "#5a7ba6" }, { color: "#3d8a8a" }];',
  '  const [color, setColor] = useState("#8c6800");',
  "  return (",
  '    <div className="w-full max-w-xs space-y-3">',
  '      <ColorPicker colors={colors} label="Brand accent" onValueChange={setColor} value={color} />',
  '      <div className="flex items-center gap-2 text-xs text-ink-2">',
  '        <span className="size-4 rounded-full border border-line" style={{ background: color }} />',
  '        <span className="font-mono">{color}</span>',
  "      </div>",
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

function ColorPickerOpenSpecimen() {
  const [open, setOpen] = useState(false);
  const [color, setColor] = useState("#5a7ba6");
  return (
    <div className="w-full max-w-xs">
      <ColorPicker
        colors={DOC_PICKER_COLORS}
        label="Surface tint"
        onOpenChange={setOpen}
        onValueChange={setColor}
        open={open}
        value={color}
      />
    </div>
  );
}

const COLOR_PICKER_OPEN_CODE = [
  'import { ColorPicker } from "@hezhijie0327/zjdesign";',
  'import { useState } from "react";',
  "",
  "export function ColorPickerOpenExample() {",
  "  const [open, setOpen] = useState(false);",
  '  const [color, setColor] = useState("#5a7ba6");',
  "  return (",
  '    <div className="w-full max-w-xs">',
  "      <ColorPicker",
  '        colors={[{ color: "#f5c84c" }, { color: "#8c6800" }, { color: "#5a7ba6" }, { color: "#3d8a8a" }]}',
  '        label="Surface tint"',
  "        onOpenChange={setOpen}",
  "        onValueChange={setColor}",
  "        open={open}",
  "        value={color}",
  "      />",
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

/* ── ToggleGroup (2 examples) ──────────────────────────────────────────── */

function ToggleMultiSpecimen() {
  const [value, setValue] = useState<string | readonly string[]>(["bold"]);
  return (
    <div className="w-full max-w-md">
      <ToggleGroup
        label="Text style"
        multiple
        onValueChange={setValue}
        options={[
          { value: "bold", label: "Bold", icon: <Bold aria-hidden="true" className="size-3.5" /> },
          { value: "italic", label: "Italic", icon: <Italic aria-hidden="true" className="size-3.5" /> },
          { value: "underline", label: "Underline", icon: <Underline aria-hidden="true" className="size-3.5" /> },
        ]}
        value={value}
      />
    </div>
  );
}

const TOGGLE_MULTI_CODE = [
  'import { ToggleGroup } from "@hezhijie0327/zjdesign";',
  'import { Bold, Italic, Underline } from "lucide-react";',
  'import { useState } from "react";',
  "",
  "export function ToggleMultiExample() {",
  '  const [value, setValue] = useState<string | readonly string[]>(["bold"]);',
  "  return (",
  '    <div className="w-full max-w-md">',
  "      <ToggleGroup",
  '        label="Text style"',
  "        multiple",
  "        onValueChange={setValue}",
  "        options={[",
  '          { value: "bold", label: "Bold", icon: <Bold aria-hidden="true" className="size-3.5" /> },',
  '          { value: "italic", label: "Italic", icon: <Italic aria-hidden="true" className="size-3.5" /> },',
  '          { value: "underline", label: "Underline", icon: <Underline aria-hidden="true" className="size-3.5" /> },',
  "        ]}",
  "        value={value}",
  "      />",
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

function ToggleSingleSpecimen() {
  const [align, setAlign] = useState("left");
  return (
    <div className="w-full max-w-md">
      <ToggleGroup
        label="Text alignment"
        multiple={false}
        onValueChange={(next) => setAlign(String(next))}
        options={[
          { value: "left", label: "Left", icon: <AlignLeft aria-hidden="true" className="size-3.5" /> },
          { value: "center", label: "Center", icon: <AlignCenter aria-hidden="true" className="size-3.5" /> },
          { value: "right", label: "Right", icon: <AlignRight aria-hidden="true" className="size-3.5" /> },
        ]}
        value={align}
      />
    </div>
  );
}

const TOGGLE_SINGLE_CODE = [
  'import { ToggleGroup } from "@hezhijie0327/zjdesign";',
  'import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";',
  'import { useState } from "react";',
  "",
  "export function ToggleSingleExample() {",
  '  const [align, setAlign] = useState("left");',
  "  return (",
  '    <div className="w-full max-w-md">',
  "      <ToggleGroup",
  '        label="Text alignment"',
  "        multiple={false}",
  "        onValueChange={(next) => setAlign(String(next))}",
  "        options={[",
  '          { value: "left", label: "Left", icon: <AlignLeft aria-hidden="true" className="size-3.5" /> },',
  '          { value: "center", label: "Center", icon: <AlignCenter aria-hidden="true" className="size-3.5" /> },',
  '          { value: "right", label: "Right", icon: <AlignRight aria-hidden="true" className="size-3.5" /> },',
  "        ]}",
  "        value={align}",
  "      />",
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

/* ── Rate (2 examples) ─────────────────────────────────────────────────── */

function RateClearSpecimen() {
  const [stars, setStars] = useState(3);
  return (
    <div className="space-y-2">
      <Rate allowClear label="Rate this article" onChange={setStars} value={stars} />
      <p className="font-mono text-xs text-ink-3">{`${stars} / 5`}</p>
    </div>
  );
}

const RATE_CLEAR_CODE = [
  'import { Rate } from "@hezhijie0327/zjdesign";',
  'import { useState } from "react";',
  "",
  "export function RateClearExample() {",
  "  const [stars, setStars] = useState(3);",
  "  return (",
  '    <div className="space-y-2">',
  '      <Rate allowClear label="Rate this article" onChange={setStars} value={stars} />',
  '      <p className="font-mono text-xs text-ink-3">{stars + " / 5"}</p>',
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

function RateSummarySpecimen() {
  const [score, setScore] = useState(5);
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Rate label="Average score 4 of 5" readOnly value={4} />
      <Rate count={7} label="Seven-point scale" onChange={setScore} value={score} />
    </div>
  );
}

const RATE_SUMMARY_CODE = [
  'import { Rate } from "@hezhijie0327/zjdesign";',
  'import { useState } from "react";',
  "",
  "export function RateSummaryExample() {",
  "  const [score, setScore] = useState(5);",
  "  return (",
  '    <div className="flex flex-wrap items-center gap-6">',
  '      <Rate label="Average score 4 of 5" readOnly value={4} />',
  '      <Rate count={7} label="Seven-point scale" onChange={setScore} value={score} />',
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

/* ── Upload (2 examples) ───────────────────────────────────────────────── */

function UploadAvatarSpecimen() {
  const [names, setNames] = useState<string[]>([]);
  return (
    <div className="w-full max-w-md space-y-2">
      <Upload
        accept="image/*"
        hint="Drop one avatar image or click to browse"
        label="Upload avatar image"
        multiple={false}
        onFiles={(files) => setNames(files.map((file) => file.name))}
      />
      {names.length > 0 ? <p className="font-mono text-xs text-ink-2">{names.join(", ")}</p> : null}
    </div>
  );
}

const UPLOAD_AVATAR_CODE = [
  'import { Upload } from "@hezhijie0327/zjdesign";',
  'import { useState } from "react";',
  "",
  "export function UploadAvatarExample() {",
  "  const [names, setNames] = useState<string[]>([]);",
  "  return (",
  '    <div className="w-full max-w-md space-y-2">',
  "      <Upload",
  '        accept="image/*"',
  '        hint="Drop one avatar image or click to browse"',
  '        label="Upload avatar image"',
  "        multiple={false}",
  "        onFiles={(files) => setNames(files.map((file) => file.name))}",
  "      />",
  '      {names.length > 0 ? <p className="font-mono text-xs text-ink-2">{names.join(", ")}</p> : null}',
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

const UPLOAD_STATES_CODE = [
  'import { Upload } from "@hezhijie0327/zjdesign";',
  "",
  "export function UploadStatesExample() {",
  "  return (",
  '    <div className="grid grid-cols-1 w-full gap-4 sm:grid-cols-2">',
  '      <Upload accept=".pdf,application/pdf" hint="Multiple PDF reports" label="Upload PDF reports" multiple onFiles={() => undefined} />',
  '      <Upload disabled hint="Uploads paused while archiving" label="Uploads disabled" onFiles={() => undefined} />',
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

/* ── Field (2 examples) ────────────────────────────────────────────────── */

const FIELD_ERROR_CODE = [
  'import { Field, Input } from "@hezhijie0327/zjdesign";',
  "",
  "export function FieldErrorExample() {",
  "  return (",
  '    <div className="w-full max-w-sm space-y-5">',
  '      <Field error="Enter a valid email address" hint="Work email preferred" htmlFor="field-doc-email" label="Work email" required>',
  '        <Input defaultValue="nope" id="field-doc-email" invalid type="email" />',
  "      </Field>",
  '      <Field hint="Shown on your public profile" htmlFor="field-doc-name" label="Display name">',
  '        <Input id="field-doc-name" placeholder="Zhijie" />',
  "      </Field>",
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

const FIELD_HORIZONTAL_CODE = [
  'import { Field, Input } from "@hezhijie0327/zjdesign";',
  "",
  "export function FieldHorizontalExample() {",
  "  return (",
  '    <div className="w-full">',
  '      <Field hint="Lowercase letters and hyphens" horizontal htmlFor="field-doc-slug" label="Workspace URL">',
  '        <Input defaultValue="paper-lab" id="field-doc-slug" prefix="https://" suffix=".example.com" />',
  "      </Field>",
  "    </div>",
  "  );",
  "}",
  "",
].join("\n");

export const checkboxDocExamples: readonly DemoDocExample[] = [
  defineDocExample(
    "select-all-indeterminate",
    "CheckboxSelectAllGroup.tsx",
    "demo.docsD.checkbox.exAllTitle",
    "demo.docsD.checkbox.exAllWhy",
    CHECKBOX_SELECT_ALL_CODE,
    <CheckboxSelectAllSpecimen />,
  ),
  defineDocExample(
    "labelless-list-row",
    "CheckboxListRow.tsx",
    "demo.docsD.checkbox.exRowTitle",
    "demo.docsD.checkbox.exRowWhy",
    CHECKBOX_LABELLESS_ROW_CODE,
    <CheckboxLabellessRowSpecimen />,
  ),
];

export const radioDocExamples: readonly DemoDocExample[] = [
  defineDocExample(
    "plan-group-option-disabled",
    "RadioPlanOptions.tsx",
    "demo.docsD.radio.exPlanTitle",
    "demo.docsD.radio.exPlanWhy",
    RADIO_PLAN_CODE,
    <RadioPlanSpecimen />,
  ),
  defineDocExample(
    "vertical-uncontrolled",
    "RadioCadenceVertical.tsx",
    "demo.docsD.radio.exVerticalTitle",
    "demo.docsD.radio.exVerticalWhy",
    RADIO_VERTICAL_CODE,
    <RadioVerticalSpecimen />,
  ),
];

export const inputDocExamples: readonly DemoDocExample[] = [
  defineDocExample(
    "domain-affixes",
    "InputDomainAffixes.tsx",
    "demo.docsD.input.exAffixTitle",
    "demo.docsD.input.exAffixWhy",
    INPUT_DOMAIN_AFFIXES_CODE,
    <InputDomainAffixesSpecimen />,
  ),
  defineDocExample(
    "validation-states",
    "InputValidationStates.tsx",
    "demo.docsD.input.exStateTitle",
    "demo.docsD.input.exStateWhy",
    INPUT_VALIDATION_STATES_CODE,
    <InputValidationStatesSpecimen />,
  ),
  defineDocExample(
    "mono-code-slot",
    "InputMonoCodeSlot.tsx",
    "demo.docsD.input.exMonoTitle",
    "demo.docsD.input.exMonoWhy",
    INPUT_MONO_CODE,
    <InputMonoCodeSpecimen />,
  ),
];

export const textareaDocExamples: readonly DemoDocExample[] = [
  defineDocExample(
    "draft-maxlength-counter",
    "TextareaDraftCounter.tsx",
    "demo.docsD.textarea.exDraftTitle",
    "demo.docsD.textarea.exDraftWhy",
    TEXTAREA_DRAFT_NOTES_CODE,
    <TextareaDraftNotesSpecimen />,
  ),
  defineDocExample(
    "rows-grid-states",
    "TextareaRowSizes.tsx",
    "demo.docsD.textarea.exGridTitle",
    "demo.docsD.textarea.exGridWhy",
    TEXTAREA_GRID_CODE,
    <div className="grid grid-cols-1 w-full gap-4 sm:grid-cols-2">
      <Textarea aria-label="Compact note" className="w-full" defaultValue="Compact note on two rows." rows={2} />
      <Textarea
        aria-label="Long brief"
        className="w-full"
        defaultValue="Uncontrolled six-row paper brief with manual resize handle."
        rows={6}
      />
    </div>,
  ),
];

export const selectDocExamples: readonly DemoDocExample[] = [
  defineDocExample(
    "controlled-language-filter",
    "SelectLanguageFilter.tsx",
    "demo.docsD.select.exFilterTitle",
    "demo.docsD.select.exFilterWhy",
    SELECT_LANGUAGE_CODE,
    <SelectLanguageSpecimen />,
  ),
  defineDocExample(
    "menu-z-110-override",
    "SelectMenuLayer.tsx",
    "demo.docsD.select.exLayerTitle",
    "demo.docsD.select.exLayerWhy",
    SELECT_MODAL_LAYER_CODE,
    <SelectModalLayerSpecimen />,
  ),
];

export const comboboxDocExamples: readonly DemoDocExample[] = [
  defineDocExample(
    "allow-free-text-assignee",
    "ComboboxFreeTextAssignee.tsx",
    "demo.docsD.combobox.exFreeTitle",
    "demo.docsD.combobox.exFreeWhy",
    COMBOBOX_FREE_TEXT_CODE,
    <ComboboxFreeTextSpecimen />,
  ),
  defineDocExample(
    "suggestions-typeahead",
    "ComboboxSuggestionsSource.tsx",
    "demo.docsD.combobox.exSugTitle",
    "demo.docsD.combobox.exSugWhy",
    COMBOBOX_SUGGESTIONS_CODE,
    <ComboboxSuggestionsSpecimen />,
  ),
];

export const datePickerDocExamples: readonly DemoDocExample[] = [
  defineDocExample(
    "bounded-week-numbers",
    "DatePickerBoundedWeeks.tsx",
    "demo.docsD.datePicker.exBoundedTitle",
    "demo.docsD.datePicker.exBoundedWhy",
    DATE_PICKER_BOUNDED_CODE,
    <DatePickerBoundedSpecimen />,
  ),
  defineDocExample(
    "range-preselected",
    "DatePickerRangeSpan.tsx",
    "demo.docsD.datePicker.exRangeTitle",
    "demo.docsD.datePicker.exRangeWhy",
    DATE_PICKER_RANGE_CODE,
    <DatePickerRangeSpecimen />,
  ),
];

export const colorSwatchesDocExamples: readonly DemoDocExample[] = [
  defineDocExample(
    "named-token-swatches",
    "ColorSwatchesTokenPalette.tsx",
    "demo.docsD.colorSwatches.exTokenTitle",
    "demo.docsD.colorSwatches.exTokenWhy",
    COLOR_SWATCHES_CONTROLLED_CODE,
    <ColorSwatchesControlledSpecimen />,
  ),
  defineDocExample(
    "uncontrolled-hex-fallback",
    "ColorSwatchesMixedNames.tsx",
    "demo.docsD.colorSwatches.exMixedTitle",
    "demo.docsD.colorSwatches.exMixedWhy",
    COLOR_SWATCHES_UNCONTROLLED_CODE,
    <ColorSwatches
      defaultValue="#5a7ba6"
      colors={[{ color: "#5a7ba6", name: "Blue" }, { color: "#b4635a", name: "Rust" }, { color: "#201d17" }]}
      label="Uncontrolled palette"
    />,
  ),
];

export const colorPickerDocExamples: readonly DemoDocExample[] = [
  defineDocExample(
    "controlled-brand-accent",
    "ColorPickerBrandAccent.tsx",
    "demo.docsD.colorPicker.exBrandTitle",
    "demo.docsD.colorPicker.exBrandWhy",
    COLOR_PICKER_BRAND_CODE,
    <ColorPickerBrandSpecimen />,
  ),
  defineDocExample(
    "controlled-open-state",
    "ColorPickerControlledOpen.tsx",
    "demo.docsD.colorPicker.exOpenTitle",
    "demo.docsD.colorPicker.exOpenWhy",
    COLOR_PICKER_OPEN_CODE,
    <ColorPickerOpenSpecimen />,
  ),
];

export const toggleGroupDocExamples: readonly DemoDocExample[] = [
  defineDocExample(
    "multi-formatting-icons",
    "ToggleGroupFormattingIcons.tsx",
    "demo.docsD.toggle.exMultiTitle",
    "demo.docsD.toggle.exMultiWhy",
    TOGGLE_MULTI_CODE,
    <ToggleMultiSpecimen />,
  ),
  defineDocExample(
    "single-alignment-no-clear",
    "ToggleGroupAlignment.tsx",
    "demo.docsD.toggle.exSingleTitle",
    "demo.docsD.toggle.exSingleWhy",
    TOGGLE_SINGLE_CODE,
    <ToggleSingleSpecimen />,
  ),
];

export const rateDocExamples: readonly DemoDocExample[] = [
  defineDocExample(
    "allow-clear-live-score",
    "RateAllowClearScore.tsx",
    "demo.docsD.rate.exClearTitle",
    "demo.docsD.rate.exClearWhy",
    RATE_CLEAR_CODE,
    <RateClearSpecimen />,
  ),
  defineDocExample(
    "read-only-and-custom-count",
    "RateScaleSummary.tsx",
    "demo.docsD.rate.exReadOnlyTitle",
    "demo.docsD.rate.exReadOnlyWhy",
    RATE_SUMMARY_CODE,
    <RateSummarySpecimen />,
  ),
];

export const uploadDocExamples: readonly DemoDocExample[] = [
  defineDocExample(
    "single-avatar-dropzone",
    "UploadAvatarDropzone.tsx",
    "demo.docsD.upload.exAvatarTitle",
    "demo.docsD.upload.exAvatarWhy",
    UPLOAD_AVATAR_CODE,
    <UploadAvatarSpecimen />,
  ),
  defineDocExample(
    "multiple-vs-disabled",
    "UploadPdfStates.tsx",
    "demo.docsD.upload.exDisabledTitle",
    "demo.docsD.upload.exDisabledWhy",
    UPLOAD_STATES_CODE,
    <div className="grid grid-cols-1 w-full gap-4 sm:grid-cols-2">
      <Upload
        accept=".pdf,application/pdf"
        hint="Multiple PDF reports"
        label="Upload PDF reports"
        multiple
        onFiles={() => undefined}
      />
      <Upload disabled hint="Uploads paused while archiving" label="Uploads disabled" onFiles={() => undefined} />
    </div>,
  ),
];

export const fieldDocExamples: readonly DemoDocExample[] = [
  defineDocExample(
    "error-overrides-hint",
    "FieldErrorAndHint.tsx",
    "demo.docsD.field.exErrorTitle",
    "demo.docsD.field.exErrorWhy",
    FIELD_ERROR_CODE,
    <div className="w-full max-w-sm space-y-5">
      <Field
        error="Enter a valid email address"
        hint="Work email preferred"
        htmlFor="field-doc-email"
        label="Work email"
        required
      >
        <Input defaultValue="nope" id="field-doc-email" invalid type="email" />
      </Field>
      <Field hint="Shown on your public profile" htmlFor="field-doc-name" label="Display name">
        <Input id="field-doc-name" placeholder="Zhijie" />
      </Field>
    </div>,
  ),
  defineDocExample(
    "horizontal-affixed-input",
    "FieldHorizontalSlug.tsx",
    "demo.docsD.field.exHorizTitle",
    "demo.docsD.field.exHorizWhy",
    FIELD_HORIZONTAL_CODE,
    <div className="w-full">
      <Field hint="Lowercase letters and hyphens" horizontal htmlFor="field-doc-slug" label="Workspace URL">
        <Input defaultValue="paper-lab" id="field-doc-slug" prefix="https://" suffix=".example.com" />
      </Field>
    </div>,
  ),
];
