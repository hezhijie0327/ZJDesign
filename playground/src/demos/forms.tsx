import {
  Button,
  Checkbox,
  type CheckboxProps,
  ColorPicker,
  ColorSwatches,
  Combobox,
  DatePicker,
  Field,
  Input,
  type InputProps,
  Meter,
  Radio,
  RadioGroup,
  type RadioGroupProps,
  Rate,
  Select,
  type SelectOption,
  type SelectProps,
  Textarea,
  type TextareaProps,
  ToggleGroup,
  type ToggleGroupProps,
  Upload,
} from "@hezhijie0327/zjdesign";
import { CARD_TITLE, CHIP_OUTLINE, CHIP_OUTLINE_ACTIVE, CHIP_OUTLINE_IDLE, cn } from "@hezhijie0327/zjdesign/styles";
import { Children, isValidElement, type ReactNode, useEffect, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { createFields, type FieldDef } from "../workbench/controls.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { formatJsxProps, formatJsxTextChild, type JsxExpr, jsxExpr } from "../workbench/jsxCode.ts";
import { Workbench, type WorkbenchRenderContext } from "../workbench/Workbench.tsx";
import {
  checkboxDocData,
  colorPickerDocData,
  colorSwatchesDocData,
  comboboxDocData,
  datePickerDocData,
  fieldDocData,
  inputDocData,
  radioDocData,
  rateDocData,
  selectDocData,
  textareaDocData,
  toggleGroupDocData,
  uploadDocData,
} from "./docs/docsDFormsDocData.ts";
import {
  checkboxDocExamples,
  colorPickerDocExamples,
  colorSwatchesDocExamples,
  comboboxDocExamples,
  datePickerDocExamples,
  fieldDocExamples,
  inputDocExamples,
  radioDocExamples,
  rateDocExamples,
  selectDocExamples,
  textareaDocExamples,
  toggleGroupDocExamples,
  uploadDocExamples,
} from "./docs/docsDFormsExamples.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

/* ── Workbench form studios: shared stateful snippet helpers ─────────────────
   Stage binds live Workbench model via ctx.patch on the resolved toProps value;
   snippets serialize that same resolved props object inside a small useState
   wrapper with a real change handler so pasted examples are never read-only. */

function nonEmpty(value: string): string | undefined {
  return value === "" ? undefined : value;
}

function finiteNumber(raw: string, fallback: number): number {
  const n = Number(raw);
  return raw.trim() !== "" && Number.isFinite(n) ? n : fallback;
}

function optionsExpr(options: readonly { value: string; label: string; disabled?: boolean }[]): JsxExpr {
  const items = options.map((o) => {
    const head = `{ value: ${JSON.stringify(o.value)}, label: ${JSON.stringify(o.label)}`;
    return `${head}${o.disabled ? ", disabled: true" : ""} }`;
  });
  return jsxExpr(`[${items.join(", ")}]`);
}

function composeStatefulModule(packageImports: string[], stateLines: string[], jsxLines: string[]): string {
  return [
    'import { useState } from "react";',
    ...packageImports,
    "",
    "export function Example() {",
    ...stateLines.map((line) => `  ${line}`),
    "  return (",
    ...jsxLines.map((line) => `    ${line}`),
    "  );",
    "}",
    "",
  ].join("\n");
}

function tagLines(tag: string, attrs: string, childrenLines?: readonly string[]): string[] {
  const openAndAttrs = attrs ? [`<${tag}`, ...attrs.split("\n")] : [`<${tag}`];
  if (childrenLines === undefined) return [...openAndAttrs, "/>"];
  return [...openAndAttrs, ">", ...childrenLines.map((line) => `  ${line}`), `</${tag}>`];
}

function wrapLines(componentLines: string[], wrapperClass: string): string[] {
  return [`<div className="${wrapperClass}">`, ...componentLines.map((line) => `  ${line}`), "</div>"];
}

function stageShell(children: ReactNode) {
  return (
    <div className="flex min-h-32 items-center justify-center rounded-card border border-line p-4 sm:p-6">
      {children}
    </div>
  );
}

function galleryShell(title: string, cells: readonly { caption: string; node: ReactNode }[], cols: 1 | 2 = 2) {
  return (
    <div className="space-y-3">
      <p className={CARD_TITLE}>{title}</p>
      <div className={cols === 2 ? "grid grid-cols-1 gap-3 sm:grid-cols-2" : "grid grid-cols-1 gap-3"}>
        {cells.map((cell) => (
          <div className="min-w-0 space-y-2 rounded-field border border-line p-3" key={cell.caption}>
            <span className="font-mono text-xs text-ink-3">{cell.caption}</span>
            <div className="min-w-0">{cell.node}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export interface CheckboxModel {
  checked: boolean;
  label: string;
  disabled: boolean;
  indeterminate: boolean;
}

export const CHECKBOX_DEFAULTS: CheckboxModel = {
  checked: true,
  label: "I agree to the terms",
  disabled: false,
  indeterminate: false,
};

/** Single pure model -> CheckboxProps mapper feeding Stage and code. */
export function toCheckboxProps(model: CheckboxModel): CheckboxProps {
  return {
    checked: model.checked,
    disabled: model.disabled,
    indeterminate: model.indeterminate,
    children: nonEmpty(model.label),
  };
}

export function checkboxSnippet({ props }: WorkbenchRenderContext<CheckboxModel, CheckboxProps>): string {
  const { children, ...rest } = props;
  const serializable: Record<string, unknown> = {
    ...rest,
    checked: jsxExpr("checked"),
    indeterminate: props.indeterminate ? jsxExpr("indeterminate") : false,
    onCheckedChange: jsxExpr(
      props.indeterminate ? "(next) => { setChecked(next); setIndeterminate(false); }" : "setChecked",
    ),
  };
  const attrs = formatJsxProps(serializable, {
    defaults: { disabled: false, indeterminate: false },
    order: ["checked", "onCheckedChange", "indeterminate", "disabled"],
  });
  const componentLines =
    children !== undefined
      ? tagLines("Checkbox", attrs, [formatJsxTextChild(String(children))])
      : tagLines("Checkbox", attrs);
  const stateLines = [`const [checked, setChecked] = useState(${props.checked ? "true" : "false"});`];
  if (props.indeterminate) stateLines.push("const [indeterminate, setIndeterminate] = useState(true);");
  return composeStatefulModule(
    ['import { Checkbox } from "@hezhijie0327/zjdesign";'],
    stateLines,
    wrapLines(componentLines, "w-full max-w-md"),
  );
}

const cbF = createFields<CheckboxModel>();

function buildCheckboxFields(t: ReturnType<typeof useT>["t"]): FieldDef<CheckboxModel>[] {
  return [
    cbF.text("label", { label: t("demo.forms.wbLabelText"), group: t("demo.forms.wbGroupContent"), span: 2 }),
    cbF.boolean("checked", { label: t("demo.forms.wbChecked"), group: t("demo.forms.state") }),
    cbF.boolean("indeterminate", { label: t("demo.forms.wbIndeterminate"), group: t("demo.forms.state") }),
    cbF.boolean("disabled", { label: t("demo.forms.disabled"), group: t("demo.forms.state") }),
  ];
}

export function CheckboxDemo() {
  const { t } = useT();
  const fields = buildCheckboxFields(t);
  const presets = [
    {
      id: "checked",
      label: t("demo.forms.wbPresetChecked"),
      state: { checked: true, indeterminate: false, disabled: false },
    },
    {
      id: "unchecked",
      label: t("demo.forms.wbPresetUnchecked"),
      state: { checked: false, indeterminate: false, disabled: false },
    },
    {
      id: "indeterminate",
      label: t("demo.forms.wbPresetIndeterminate"),
      state: { checked: false, indeterminate: true, disabled: false },
    },
    {
      id: "disabled-checked",
      label: t("demo.forms.wbPresetDisabledChecked"),
      state: { checked: true, indeterminate: false, disabled: true },
    },
  ] satisfies readonly { id: string; label: string; state: Partial<CheckboxModel> }[];

  const gallery = galleryShell(t("demo.forms.wbGalleryStateMatrix"), [
    { caption: "unchecked", node: <Checkbox defaultChecked={false}>unchecked</Checkbox> },
    { caption: "checked", node: <Checkbox defaultChecked>checked</Checkbox> },
    {
      caption: "indeterminate",
      node: (
        <Checkbox defaultChecked={false} indeterminate>
          indeterminate
        </Checkbox>
      ),
    },
    {
      caption: "disabled",
      node: (
        <Checkbox defaultChecked={false} disabled>
          disabled
        </Checkbox>
      ),
    },
    {
      caption: "disabled checked",
      node: (
        <Checkbox defaultChecked disabled>
          disabled checked
        </Checkbox>
      ),
    },
    { caption: "no label", node: <Checkbox defaultChecked /> },
  ]);

  const playground = (
    <Workbench<CheckboxModel, CheckboxProps>
      code={checkboxSnippet}
      codeFilename="Checkbox.tsx"
      codeLang="typescript"
      defaults={CHECKBOX_DEFAULTS}
      fields={fields}
      gallery={gallery}
      presets={presets}
      renderStage={({ props, patch }) =>
        stageShell(
          <div className="w-full max-w-md">
            <Checkbox {...props} onCheckedChange={(next) => patch({ checked: next, indeterminate: false })} />
          </div>,
        )
      }
      toProps={toCheckboxProps}
    />
  );

  return <DemoDoc data={checkboxDocData} examples={checkboxDocExamples} playground={playground} />;
}

export const RADIO_DEMO_OPTIONS = [
  { value: "free", label: "Free" },
  { value: "pro", label: "Pro" },
  { value: "enterprise", label: "Enterprise" },
] as const;

export interface RadioModel {
  value: string;
  label: string;
  name: string;
  vertical: boolean;
  disabled: boolean;
}

export const RADIO_DEFAULTS: RadioModel = {
  value: "pro",
  label: "Plan",
  name: "plan",
  vertical: false,
  disabled: false,
};

/** Single pure model -> RadioGroupProps (including Radio children) feeding Stage and code. */
export function toRadioGroupProps(model: RadioModel): RadioGroupProps {
  return {
    label: model.label || "Plan",
    name: nonEmpty(model.name),
    value: model.value,
    vertical: model.vertical,
    children: RADIO_DEMO_OPTIONS.map((opt) => (
      <Radio disabled={model.disabled || undefined} key={opt.value} value={opt.value}>
        {opt.label}
      </Radio>
    )),
  };
}

export function radioSnippet({ props }: WorkbenchRenderContext<RadioModel, RadioGroupProps>): string {
  const radioLines: string[] = [];
  Children.forEach(props.children, (child) => {
    if (!isValidElement<{ value?: string; disabled?: boolean; children?: ReactNode }>(child)) return;
    const valueAttr = JSON.stringify(String(child.props.value ?? ""));
    const disabledAttr = child.props.disabled ? " disabled" : "";
    radioLines.push(
      `  <Radio value=${valueAttr}${disabledAttr}>${formatJsxTextChild(String(child.props.children ?? ""))}</Radio>`,
    );
  });
  const serializable: Record<string, unknown> = {
    label: props.label,
    name: props.name,
    value: jsxExpr("value"),
    onValueChange: jsxExpr("setValue"),
    vertical: props.vertical,
  };
  const attrs = formatJsxProps(serializable, {
    defaults: { vertical: false },
    order: ["label", "name", "value", "onValueChange", "vertical"],
  });
  return composeStatefulModule(
    ['import { Radio, RadioGroup } from "@hezhijie0327/zjdesign";'],
    [`const [value, setValue] = useState(${JSON.stringify(props.value ?? "")});`],
    wrapLines(tagLines("RadioGroup", attrs, radioLines), "w-full max-w-md"),
  );
}

const rdF = createFields<RadioModel>();

function buildRadioFields(t: ReturnType<typeof useT>["t"]): FieldDef<RadioModel>[] {
  return [
    rdF.select("value", {
      label: t("demo.forms.wbValue"),
      group: t("demo.forms.wbGroupContent"),
      options: RADIO_DEMO_OPTIONS.map((o) => ({ value: o.value, label: o.label })),
    }),
    rdF.text("label", { label: t("demo.forms.wbGroupLabel"), group: t("demo.forms.wbGroupContent") }),
    rdF.text("name", { label: t("demo.forms.wbName"), group: t("demo.forms.wbGroupContent") }),
    rdF.boolean("vertical", { label: t("demo.forms.wbVertical"), group: t("demo.forms.state") }),
    rdF.boolean("disabled", { label: t("demo.forms.disabled"), group: t("demo.forms.state") }),
  ];
}

export function RadioDemo() {
  const { t } = useT();
  const fields = buildRadioFields(t);
  const presets = [
    {
      id: "horizontal",
      label: t("demo.forms.wbRadioPresetRow"),
      state: { vertical: false, value: "pro", disabled: false },
    },
    {
      id: "vertical",
      label: t("demo.forms.wbRadioPresetColumn"),
      state: { vertical: true, value: "free", disabled: false },
    },
    {
      id: "disabled",
      label: t("demo.forms.wbRadioPresetDisabled"),
      state: { disabled: true, value: "pro" },
    },
  ] satisfies readonly { id: string; label: string; state: Partial<RadioModel> }[];

  const gallery = galleryShell(t("demo.forms.wbGalleryRadio"), [
    {
      caption: "horizontal · defaultValue=pro",
      node: (
        <RadioGroup defaultValue="pro" label="Gallery horizontal">
          {RADIO_DEMO_OPTIONS.map((o) => (
            <Radio key={o.value} value={o.value}>
              {o.label}
            </Radio>
          ))}
        </RadioGroup>
      ),
    },
    {
      caption: "vertical · option disabled",
      node: (
        <RadioGroup defaultValue="free" label="Gallery vertical" vertical>
          {RADIO_DEMO_OPTIONS.map((o, i) => (
            <Radio disabled={i === 2} key={o.value} value={o.value}>
              {o.label}
            </Radio>
          ))}
        </RadioGroup>
      ),
    },
  ]);

  const playground = (
    <Workbench<RadioModel, RadioGroupProps>
      code={radioSnippet}
      codeFilename="RadioGroup.tsx"
      codeLang="typescript"
      defaults={RADIO_DEFAULTS}
      fields={fields}
      gallery={gallery}
      presets={presets}
      renderStage={({ props, patch }) =>
        stageShell(
          <div className="w-full max-w-md">
            <RadioGroup {...props} onValueChange={(next) => patch({ value: next })} />
          </div>,
        )
      }
      toProps={toRadioGroupProps}
    />
  );

  return <DemoDoc data={radioDocData} examples={radioDocExamples} playground={playground} />;
}

export type InputDemoType = "text" | "email" | "password" | "search";

export interface InputModel {
  value: string;
  placeholder: string;
  label: string;
  type: InputDemoType;
  prefix: string;
  suffix: string;
  disabled: boolean;
  readOnly: boolean;
  invalid: boolean;
}

export const INPUT_DEFAULTS: InputModel = {
  value: "",
  placeholder: "you@example.com",
  label: "Email",
  type: "text",
  prefix: "",
  suffix: "",
  disabled: false,
  readOnly: false,
  invalid: false,
};

const INPUT_TYPES: readonly InputDemoType[] = ["text", "email", "password", "search"];

/** Single pure model -> InputProps mapper feeding Stage and code. */
export function toInputProps(model: InputModel): InputProps {
  return {
    className: "w-full",
    disabled: model.disabled,
    invalid: model.invalid,
    placeholder: nonEmpty(model.placeholder),
    prefix: nonEmpty(model.prefix),
    readOnly: model.readOnly,
    suffix: nonEmpty(model.suffix),
    type: model.type === "text" ? undefined : model.type,
    value: model.value,
    "aria-label": nonEmpty(model.label),
  };
}

export function inputSnippet({ props }: WorkbenchRenderContext<InputModel, InputProps>): string {
  const serializable: Record<string, unknown> = {
    ...props,
    value: jsxExpr("value"),
    onChange: jsxExpr("(event) => setValue(event.target.value)"),
  };
  const attrs = formatJsxProps(serializable, {
    defaults: { disabled: false, invalid: false, readOnly: false },
    order: [
      "aria-label",
      "type",
      "placeholder",
      "prefix",
      "suffix",
      "value",
      "onChange",
      "className",
      "disabled",
      "readOnly",
      "invalid",
    ],
  });
  return composeStatefulModule(
    ['import { Input } from "@hezhijie0327/zjdesign";'],
    [`const [value, setValue] = useState(${JSON.stringify(props.value ?? "")});`],
    wrapLines(tagLines("Input", attrs), "w-full max-w-md"),
  );
}

const inF = createFields<InputModel>();

function buildInputFields(t: ReturnType<typeof useT>["t"]): FieldDef<InputModel>[] {
  const contentGroup = t("demo.forms.wbGroupContent");
  const optionsGroup = t("demo.forms.wbGroupOptions");
  const stateGroup = t("demo.forms.state");
  return [
    inF.text("value", { label: t("demo.forms.wbValue"), group: contentGroup, span: 2 }),
    inF.text("placeholder", { label: t("demo.forms.wbPlaceholder"), group: contentGroup }),
    inF.text("label", { label: t("demo.forms.wbAriaLabel"), group: contentGroup }),
    inF.select("type", {
      label: t("demo.forms.wbType"),
      group: optionsGroup,
      options: INPUT_TYPES.map((v) => ({ value: v, label: v })),
    }),
    inF.text("prefix", { label: t("demo.forms.wbPrefix"), group: optionsGroup }),
    inF.text("suffix", { label: t("demo.forms.wbSuffix"), group: optionsGroup }),
    inF.boolean("disabled", { label: t("demo.forms.disabled"), group: stateGroup }),
    inF.boolean("readOnly", { label: t("demo.forms.wbReadOnly"), group: stateGroup }),
    inF.boolean("invalid", { label: t("demo.forms.stateInvalid"), group: stateGroup }),
  ];
}

export function InputDemo() {
  const { t } = useT();
  const fields = buildInputFields(t);
  const presets = [
    {
      id: "basic-email",
      label: t("demo.forms.wbInputPresetBasic"),
      state: { value: "hello@example.com", type: "email" as const, placeholder: "you@example.com", label: "Email" },
    },
    {
      id: "slots",
      label: t("demo.forms.wbInputPresetSlots"),
      state: {
        value: "zhijie",
        type: "text" as const,
        prefix: "@",
        suffix: ".com",
        label: "Domain",
        placeholder: "domain",
      },
    },
    {
      id: "invalid-readonly",
      label: t("demo.forms.wbInputPresetInvalidRo"),
      state: { value: "not-an-email", type: "email" as const, invalid: true, readOnly: true },
    },
    {
      id: "disabled",
      label: t("demo.forms.wbInputPresetDisabled"),
      state: { disabled: true, value: "disabled@example.com" },
    },
  ] satisfies readonly { id: string; label: string; state: Partial<InputModel> }[];

  const gallery = galleryShell(t("demo.forms.wbGalleryStateMatrix"), [
    { caption: "default", node: <Input aria-label="Gallery default" className="w-full" defaultValue="Paper text" /> },
    {
      caption: "invalid",
      node: <Input aria-label="Gallery invalid" className="w-full" defaultValue="not-an-email" invalid />,
    },
    {
      caption: "readOnly",
      node: <Input aria-label="Gallery readOnly" className="w-full" defaultValue="Read-only value" readOnly />,
    },
    {
      caption: "disabled",
      node: <Input aria-label="Gallery disabled" className="w-full" defaultValue="Disabled value" disabled />,
    },
  ]);

  const playground = (
    <Workbench<InputModel, InputProps>
      code={inputSnippet}
      codeFilename="Input.tsx"
      codeLang="typescript"
      defaults={INPUT_DEFAULTS}
      fields={fields}
      gallery={gallery}
      presets={presets}
      renderStage={({ props, patch }) =>
        stageShell(
          <div className="w-full max-w-md">
            <Input {...props} onChange={(event) => patch({ value: event.target.value })} />
          </div>,
        )
      }
      toProps={toInputProps}
    />
  );

  return <DemoDoc data={inputDocData} examples={inputDocExamples} playground={playground} />;
}

export interface TextareaModel {
  value: string;
  placeholder: string;
  label: string;
  rows: string;
  disabled: boolean;
  readOnly: boolean;
  invalid: boolean;
}

export const TEXTAREA_DEFAULTS: TextareaModel = {
  value: "",
  placeholder: "Write a note on paper...",
  label: "Note",
  rows: "4",
  disabled: false,
  readOnly: false,
  invalid: false,
};

const ROW_OPTIONS = ["2", "3", "4", "6", "8"].map((v) => ({ value: v, label: v }));

/** Single pure model -> TextareaProps mapper feeding Stage and code. */
export function toTextareaProps(model: TextareaModel): TextareaProps {
  return {
    disabled: model.disabled,
    invalid: model.invalid,
    placeholder: nonEmpty(model.placeholder),
    readOnly: model.readOnly,
    rows: finiteNumber(model.rows, 4),
    value: model.value,
    "aria-label": nonEmpty(model.label),
  };
}

export function textareaSnippet({ props }: WorkbenchRenderContext<TextareaModel, TextareaProps>): string {
  const serializable: Record<string, unknown> = {
    ...props,
    value: jsxExpr("value"),
    onChange: jsxExpr("(event) => setValue(event.target.value)"),
  };
  const attrs = formatJsxProps(serializable, {
    defaults: { rows: 4, disabled: false, invalid: false, readOnly: false },
    order: ["aria-label", "placeholder", "rows", "value", "onChange", "disabled", "readOnly", "invalid"],
  });
  return composeStatefulModule(
    ['import { Textarea } from "@hezhijie0327/zjdesign";'],
    [`const [value, setValue] = useState(${JSON.stringify(props.value ?? "")});`],
    wrapLines(tagLines("Textarea", attrs), "w-full max-w-md"),
  );
}

const taF = createFields<TextareaModel>();

function buildTextareaFields(t: ReturnType<typeof useT>["t"]): FieldDef<TextareaModel>[] {
  const contentGroup = t("demo.forms.wbGroupContent");
  const stateGroup = t("demo.forms.state");
  return [
    taF.text("value", { label: t("demo.forms.wbValue"), group: contentGroup, span: 2, multiline: true, rows: 3 }),
    taF.text("placeholder", { label: t("demo.forms.wbPlaceholder"), group: contentGroup }),
    taF.text("label", { label: t("demo.forms.wbAriaLabel"), group: contentGroup }),
    taF.select("rows", { label: t("demo.forms.wbRows"), group: contentGroup, options: ROW_OPTIONS }),
    taF.boolean("disabled", { label: t("demo.forms.disabled"), group: stateGroup }),
    taF.boolean("readOnly", { label: t("demo.forms.wbReadOnly"), group: stateGroup }),
    taF.boolean("invalid", { label: t("demo.forms.stateInvalid"), group: stateGroup }),
  ];
}

export function TextareaDemo() {
  const { t } = useT();
  const fields = buildTextareaFields(t);
  const presets = [
    {
      id: "default-notes",
      label: t("demo.forms.wbTextareaPresetDefault"),
      state: { value: "", rows: "4" },
    },
    {
      id: "tall-rows",
      label: t("demo.forms.wbTextareaPresetTall"),
      state: { value: "Long-form draft on warm paper.", rows: "8" },
    },
    {
      id: "invalid-readonly",
      label: t("demo.forms.wbInputPresetInvalidRo"),
      state: { value: "Archived draft (locked)", rows: "3", invalid: true, readOnly: true },
    },
    {
      id: "disabled",
      label: t("demo.forms.wbInputPresetDisabled"),
      state: { disabled: true, value: "Disabled note copy" },
    },
  ] satisfies readonly { id: string; label: string; state: Partial<TextareaModel> }[];

  const gallery = galleryShell(t("demo.forms.wbGalleryStateMatrix"), [
    { caption: "rows=2", node: <Textarea aria-label="Gallery compact" defaultValue="Compact two-row note" rows={2} /> },
    {
      caption: "rows=4 (default)",
      node: <Textarea aria-label="Gallery default" defaultValue="Default four-row paper note" />,
    },
    { caption: "invalid", node: <Textarea aria-label="Gallery invalid" defaultValue="Needs review" invalid /> },
    { caption: "disabled", node: <Textarea aria-label="Gallery disabled" defaultValue="Disabled note" disabled /> },
  ]);

  const playground = (
    <Workbench<TextareaModel, TextareaProps>
      code={textareaSnippet}
      codeFilename="Textarea.tsx"
      codeLang="typescript"
      defaults={TEXTAREA_DEFAULTS}
      fields={fields}
      gallery={gallery}
      presets={presets}
      renderStage={({ props, patch }) =>
        stageShell(
          <div className="w-full max-w-md">
            <Textarea {...props} onChange={(event) => patch({ value: event.target.value })} />
          </div>,
        )
      }
      toProps={toTextareaProps}
    />
  );

  return <DemoDoc data={textareaDocData} examples={textareaDocExamples} playground={playground} />;
}

export type SelectOptionSetKey = "languages" | "frameworks" | "long";

export const SELECT_OPTION_SETS: Record<SelectOptionSetKey, readonly SelectOption[]> = {
  languages: [
    { value: "ts", label: "TypeScript" },
    { value: "py", label: "Python" },
    { value: "go", label: "Go" },
    { value: "rs", label: "Rust" },
    { value: "java", label: "Java" },
  ],
  frameworks: [
    { value: "react", label: "React" },
    { value: "vue", label: "Vue" },
    { value: "svelte", label: "Svelte" },
    { value: "solid", label: "Solid" },
    { value: "legacy", label: "Ember (legacy)", disabled: true },
  ],
  long: Array.from({ length: 18 }, (_, i) => ({
    value: `item-${i + 1}`,
    label: `Option ${String(i + 1).padStart(2, "0")}`,
  })),
};

function selectSetOptions(key: SelectOptionSetKey): readonly SelectOption[] {
  return SELECT_OPTION_SETS[key] ?? SELECT_OPTION_SETS.languages;
}

function firstEnabledValue(options: readonly SelectOption[]): string {
  return options.find((o) => !o.disabled)?.value ?? options[0]?.value ?? "";
}

export interface SelectModel {
  value: string;
  optionsSet: SelectOptionSetKey;
  placeholder: string;
  label: string;
  disabled: boolean;
  invalid: boolean;
}

export const SELECT_DEFAULTS: SelectModel = {
  value: "ts",
  optionsSet: "languages",
  placeholder: "Pick a language",
  label: "Language",
  disabled: false,
  invalid: false,
};

/** Single pure model -> SelectProps mapper feeding Stage and code. */
export function toSelectProps(model: SelectModel): SelectProps {
  return {
    label: model.label || "Select",
    options: selectSetOptions(model.optionsSet),
    value: model.value,
    placeholder: nonEmpty(model.placeholder),
    disabled: model.disabled,
    invalid: model.invalid,
  };
}

export function selectSnippet({ props }: WorkbenchRenderContext<SelectModel, SelectProps>): string {
  const serializable: Record<string, unknown> = {
    label: props.label,
    options: optionsExpr(props.options),
    value: jsxExpr("value"),
    onValueChange: jsxExpr("setValue"),
    placeholder: props.placeholder,
    disabled: props.disabled,
    invalid: props.invalid,
  };
  const attrs = formatJsxProps(serializable, {
    defaults: { disabled: false, invalid: false },
    order: ["label", "options", "value", "onValueChange", "placeholder", "disabled", "invalid"],
  });
  return composeStatefulModule(
    ['import { Select } from "@hezhijie0327/zjdesign";'],
    [`const [value, setValue] = useState(${JSON.stringify(props.value ?? "")});`],
    wrapLines(tagLines("Select", attrs), "w-full max-w-xs"),
  );
}

const selF = createFields<SelectModel>();

function buildSelectFields(t: ReturnType<typeof useT>["t"]): FieldDef<SelectModel>[] {
  const contentGroup = t("demo.forms.wbGroupContent");
  const optionsGroup = t("demo.forms.wbGroupOptions");
  const stateGroup = t("demo.forms.state");
  return [
    selF.custom({
      id: "value",
      group: contentGroup,
      label: t("demo.forms.wbValue"),
      render: ({ model: m, patch }) => (
        <div className="w-full">
          <Select
            label={t("demo.forms.wbValue")}
            onValueChange={(next) => patch({ value: next })}
            options={selectSetOptions(m.optionsSet)
              .filter((o) => !o.disabled)
              .map((o) => ({ value: o.value, label: o.label }))}
            value={m.value}
          />
        </div>
      ),
    }),
    selF.text("label", { label: t("demo.forms.wbLabel"), group: contentGroup }),
    selF.text("placeholder", { label: t("demo.forms.wbPlaceholder"), group: contentGroup }),
    selF.select("optionsSet", {
      label: t("demo.forms.wbOptionSet"),
      group: optionsGroup,
      options: [
        { value: "languages", label: t("demo.forms.wbOptLanguages") },
        { value: "frameworks", label: t("demo.forms.wbOptFrameworks") },
        { value: "long", label: t("demo.forms.wbOptLong") },
      ],
      toPatch: (nextSet) => {
        const opts = selectSetOptions(nextSet);
        return { optionsSet: nextSet, value: firstEnabledValue(opts) };
      },
    }),
    selF.boolean("disabled", { label: t("demo.forms.disabled"), group: stateGroup }),
    selF.boolean("invalid", { label: t("demo.forms.stateInvalid"), group: stateGroup }),
  ];
}

export function SelectDemo() {
  const { t } = useT();
  const fields = buildSelectFields(t);
  const presets = [
    {
      id: "language",
      label: t("demo.forms.wbSelectPresetLanguage"),
      state: { optionsSet: "languages" as const, value: "ts", label: "Language" },
    },
    {
      id: "frameworks",
      label: t("demo.forms.wbSelectPresetFramework"),
      state: { optionsSet: "frameworks" as const, value: "react", label: "Framework" },
    },
    {
      id: "scroll",
      label: t("demo.forms.wbSelectPresetScroll"),
      state: { optionsSet: "long" as const, value: "item-1", label: "Pick option" },
    },
    {
      id: "disabled-invalid",
      label: t("demo.forms.wbSelectPresetDisabledInvalid"),
      state: { disabled: true, invalid: true, optionsSet: "languages" as const, value: "py" },
    },
  ] satisfies readonly { id: string; label: string; state: Partial<SelectModel> }[];

  const gallery = galleryShell(t("demo.forms.wbGalleryStateMatrix"), [
    {
      caption: "defaultValue",
      node: <Select defaultValue="ts" label="Gallery default" options={SELECT_OPTION_SETS.languages} />,
    },
    {
      caption: "placeholder",
      node: <Select label="Gallery placeholder" options={SELECT_OPTION_SETS.languages} placeholder="Choose..." />,
    },
    {
      caption: "invalid",
      node: <Select defaultValue="py" invalid label="Gallery invalid" options={SELECT_OPTION_SETS.languages} />,
    },
    {
      caption: "disabled",
      node: <Select defaultValue="go" disabled label="Gallery disabled" options={SELECT_OPTION_SETS.languages} />,
    },
  ]);

  const playground = (
    <Workbench<SelectModel, SelectProps>
      code={selectSnippet}
      codeFilename="Select.tsx"
      codeLang="typescript"
      defaults={SELECT_DEFAULTS}
      fields={fields}
      gallery={gallery}
      presets={presets}
      renderStage={({ props, patch }) =>
        stageShell(
          <div className="w-full max-w-xs">
            <Select {...props} onValueChange={(next) => patch({ value: next })} />
          </div>,
        )
      }
      toProps={toSelectProps}
    />
  );

  return <DemoDoc data={selectDocData} examples={selectDocExamples} playground={playground} />;
}

export function ComboboxDemo() {
  const [value, setValue] = useState("");
  const { t } = useT();
  const playground = (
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

  return <DemoDoc data={comboboxDocData} examples={comboboxDocExamples} playground={playground} />;
}

export function DatePickerDemo() {
  const [date, setDate] = useState("");
  const [week, setWeek] = useState<{ from: string; to: string } | null>(null);
  const [picked, setPicked] = useState<{ from: string; to: string }>({ from: "", to: "" });
  const { t } = useT();
  const playground = (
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

  return <DemoDoc data={datePickerDocData} examples={datePickerDocExamples} playground={playground} />;
}

export function ColorSwatchesDemo() {
  const [color, setColor] = useState("#f5c84c");
  const { t } = useT();
  const playground = (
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

  return <DemoDoc data={colorSwatchesDocData} examples={colorSwatchesDocExamples} playground={playground} />;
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
  const playground = (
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

  return <DemoDoc data={colorPickerDocData} examples={colorPickerDocExamples} playground={playground} />;
}

export type ToggleDemoOptionValue = "bold" | "italic" | "underline";

export const TOGGLE_DEMO_OPTIONS: readonly { value: ToggleDemoOptionValue; label: string }[] = [
  { value: "bold", label: "Bold" },
  { value: "italic", label: "Italic" },
  { value: "underline", label: "Underline" },
];

export interface ToggleGroupModel {
  value: string | string[];
  multiple: boolean;
  label: string;
}

export const TOGGLE_GROUP_DEFAULTS: ToggleGroupModel = {
  value: ["bold"],
  multiple: true,
  label: "Text style",
};

function normalizeToggleValue(value: string | string[], multiple: boolean): string | string[] {
  if (multiple) return Array.isArray(value) ? value : value === "" ? [] : [value];
  return Array.isArray(value) ? (value[0] ?? "bold") : value;
}

/** Single pure model -> ToggleGroupProps mapper feeding Stage and code. */
export function toToggleGroupProps(model: ToggleGroupModel): ToggleGroupProps {
  return {
    label: model.label || "Toggle group",
    multiple: model.multiple,
    options: TOGGLE_DEMO_OPTIONS,
    value: normalizeToggleValue(model.value, model.multiple),
  };
}

export function toggleGroupSnippet({ props }: WorkbenchRenderContext<ToggleGroupModel, ToggleGroupProps>): string {
  const serializable: Record<string, unknown> = {
    label: props.label,
    multiple: props.multiple,
    options: optionsExpr(props.options.map((o) => ({ value: String(o.value), label: String(o.label) }))),
    value: jsxExpr("value"),
    onValueChange: jsxExpr("setValue"),
  };
  const attrs = formatJsxProps(serializable, {
    defaults: { multiple: false },
    order: ["label", "multiple", "options", "value", "onValueChange"],
  });
  return composeStatefulModule(
    ['import { ToggleGroup } from "@hezhijie0327/zjdesign";'],
    [`const [value, setValue] = useState<string | readonly string[]>(${JSON.stringify(props.value)});`],
    wrapLines(tagLines("ToggleGroup", attrs), "w-full max-w-md"),
  );
}

const tgF = createFields<ToggleGroupModel>();

function buildToggleGroupFields(t: ReturnType<typeof useT>["t"]): FieldDef<ToggleGroupModel>[] {
  return [
    tgF.text("label", { label: t("demo.forms.wbGroupLabel"), group: t("demo.forms.wbGroupContent"), span: 2 }),
    tgF.custom({
      id: "selection",
      group: t("demo.forms.wbGroupContent"),
      label: t("demo.forms.wbSelection"),
      span: 2,
      render: ({ model: m, patch }) => (
        <div className="flex flex-wrap gap-2">
          {TOGGLE_DEMO_OPTIONS.map((opt) => {
            const arr = Array.isArray(m.value) ? m.value : [m.value];
            const active = arr.includes(opt.value);
            return (
              <Button
                aria-pressed={active}
                className={cn(CHIP_OUTLINE, active ? CHIP_OUTLINE_ACTIVE : CHIP_OUTLINE_IDLE)}
                key={opt.value}
                onClick={() => {
                  if (m.multiple) {
                    const nextArr = active ? arr.filter((v) => v !== opt.value) : [...arr, opt.value];
                    patch({ value: nextArr });
                  } else {
                    patch({ value: opt.value });
                  }
                }}
                type="button"
                variant="bare"
              >
                {opt.label}
              </Button>
            );
          })}
        </div>
      ),
    }),
    tgF.boolean("multiple", {
      label: t("demo.forms.wbMultiple"),
      group: t("demo.forms.wbGroupOptions"),
      toPatch: (next, m) => ({
        multiple: next,
        value: normalizeToggleValue(m.value, next),
      }),
    }),
  ];
}

function ToggleGroupGallerySpecimen({
  caption,
  initial,
  multiple,
  label,
}: {
  caption: string;
  initial: string | string[];
  multiple: boolean;
  label: string;
}) {
  const [value, setValue] = useState<string | readonly string[]>(initial);
  return (
    <div className="min-w-0 space-y-2 rounded-field border border-line p-3">
      <span className="font-mono text-xs text-ink-3">{caption}</span>
      <ToggleGroup
        label={label}
        multiple={multiple}
        onValueChange={setValue}
        options={TOGGLE_DEMO_OPTIONS}
        value={value}
      />
    </div>
  );
}

export function ToggleGroupDemo() {
  const { t } = useT();
  const fields = buildToggleGroupFields(t);
  const presets = [
    {
      id: "multi-bold",
      label: t("demo.forms.wbTogglePresetMultiBold"),
      state: { multiple: true, value: ["bold"] },
    },
    {
      id: "multi-pair",
      label: t("demo.forms.wbTogglePresetMultiPair"),
      state: { multiple: true, value: ["bold", "underline"] },
    },
    {
      id: "single-italic",
      label: t("demo.forms.wbTogglePresetSingleItalic"),
      state: { multiple: false, value: "italic" },
    },
  ] satisfies readonly { id: string; label: string; state: Partial<ToggleGroupModel> }[];

  const gallery = (
    <div className="space-y-3">
      <p className={CARD_TITLE}>{t("demo.forms.wbGalleryToggle")}</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <ToggleGroupGallerySpecimen caption="multiple={false}" initial="bold" label="Gallery single" multiple={false} />
        <ToggleGroupGallerySpecimen caption="multiple" initial={["italic"]} label="Gallery multiple" multiple />
      </div>
    </div>
  );

  const playground = (
    <Workbench<ToggleGroupModel, ToggleGroupProps>
      code={toggleGroupSnippet}
      codeFilename="ToggleGroup.tsx"
      codeLang="typescript"
      defaults={TOGGLE_GROUP_DEFAULTS}
      fields={fields}
      gallery={gallery}
      presets={presets}
      renderStage={({ props, patch }) =>
        stageShell(
          <div className="w-full max-w-md">
            <ToggleGroup
              {...props}
              onValueChange={(next) => patch({ value: Array.isArray(next) ? [...next] : String(next) })}
            />
          </div>,
        )
      }
      toProps={toToggleGroupProps}
    />
  );

  return <DemoDoc data={toggleGroupDocData} examples={toggleGroupDocExamples} playground={playground} />;
}

export function RateDemo() {
  const [stars, setStars] = useState(3);
  const { t } = useT();
  const playground = (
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

  return <DemoDoc data={rateDocData} examples={rateDocExamples} playground={playground} />;
}

export function UploadDemo() {
  const { t } = useT();
  const [uploads, setUploads] = useState<Array<{ id: string; name: string; progress: number }>>([]);

  useEffect(() => {
    if (uploads.length === 0 || uploads.every((u) => u.progress >= 100)) return;
    const timer = window.setInterval(() => {
      setUploads((prev) =>
        prev.map((u, index) => {
          if (u.progress >= 100) return u;
          const step = 5 + ((index * 7 + Math.floor(u.progress)) % 13);
          return { ...u, progress: Math.min(100, u.progress + step) };
        }),
      );
    }, 140);
    return () => window.clearInterval(timer);
  }, [uploads]);

  const playground = (
    <DemoCard>
      <div className="max-w-lg space-y-4">
        <Upload
          accept="image/*,.pdf"
          hint={t("demo.forms.uploadHint")}
          label={t("demoTitle.forms.upload")}
          multiple
          onFiles={(files) => {
            setUploads(
              files.map((f, index) => ({ id: `${f.name}-${f.lastModified}-${index}`, name: f.name, progress: 6 })),
            );
          }}
        />
        {uploads.length > 0 ? (
          <div className="space-y-3 rounded-field border border-line bg-surface p-3">
            {uploads.map((u) => (
              <div className="space-y-1.5" key={u.id}>
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="min-w-0 truncate text-ink-2">{u.name}</span>
                  <span className="shrink-0 font-mono tabular-nums text-ink-3">{u.progress}%</span>
                </div>
                <Meter ariaLabel={u.name} max={100} trackClassName="h-1.5 w-full bg-surface-2" value={u.progress} />
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </DemoCard>
  );

  return <DemoDoc data={uploadDocData} examples={uploadDocExamples} playground={playground} />;
}

export function FieldDemo() {
  const { t } = useT();
  const playground = (
    <DemoCard>
      <div className="grid grid-cols-1 max-w-lg gap-5">
        <Field hint={t("demo.forms.fieldHint")} label={t("demo.forms.fieldName")} required>
          <Input />
        </Field>
        <Field error={t("demo.forms.fieldError")} label={t("demo.forms.fieldEmail")}>
          <Input invalid readOnly value="nope" />
        </Field>
      </div>
    </DemoCard>
  );

  return <DemoDoc data={fieldDocData} examples={fieldDocExamples} playground={playground} />;
}
