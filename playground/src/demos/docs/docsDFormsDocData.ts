// Pure serializable DemoDoc data for the 13 component-role routes in forms.tsx.
// Type-only imports only: safe for Node 24 type-stripping import and the
// agent-docs curated loader (never imports JSX or examples).

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const checkboxDocData: DemoDocData = {
  componentName: "Checkbox",
  routeKey: "controls/checkbox",
  sourcePath: "src/elements/Checkbox/Checkbox.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.checkbox.when",
    variantGuide: [
      { label: "checked + onCheckedChange", noteKey: "demo.docsD.checkbox.varControlled" },
      { label: "defaultChecked", noteKey: "demo.docsD.checkbox.varUncontrolled" },
      { label: "indeterminate", noteKey: "demo.docsD.checkbox.varMixed" },
      { label: "children omitted", noteKey: "demo.docsD.checkbox.varLabelless" },
    ],
  },
  api: {
    props: [
      { name: "checked", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsD.checkbox.propChecked" },
      {
        name: "defaultChecked",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsD.checkbox.propDefaultChecked",
      },
      {
        name: "onCheckedChange",
        type: "(checked: boolean) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.checkbox.propOnCheckedChange",
      },
      {
        name: "indeterminate",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsD.checkbox.propIndeterminate",
      },
      { name: "children", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.checkbox.propChildren" },
    ],
    inheritanceKeys: ["demo.docsD.checkbox.inhNative", "demo.docsD.checkbox.inhRef"],
  },
  behavior: ["demo.docsD.checkbox.behGroup", "demo.docsD.checkbox.behVisual", "demo.docsD.checkbox.behDisabled"],
  related: [
    { route: "controls/switch", label: "Switch", noteKey: "demo.docsD.checkbox.relSwitch" },
    { route: "controls/radio", label: "Radio", noteKey: "demo.docsD.checkbox.relRadio" },
    { route: "controls/toggle-group", label: "ToggleGroup", noteKey: "demo.docsD.checkbox.relToggle" },
    { route: "controls/field", label: "Field", noteKey: "demo.docsD.checkbox.relField" },
  ],
};

export const radioDocData: DemoDocData = {
  componentName: "RadioGroup",
  routeKey: "controls/radio",
  sourcePath: "src/elements/Radio/RadioGroup.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.radio.when",
    variantGuide: [
      { label: "horizontal (default)", noteKey: "demo.docsD.radio.varRow" },
      { label: "vertical", noteKey: "demo.docsD.radio.varVertical" },
      { label: "value controlled", noteKey: "demo.docsD.radio.varControlled" },
      { label: "Radio disabled", noteKey: "demo.docsD.radio.varOptionDisabled" },
    ],
  },
  api: {
    props: [
      { name: "label", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.radio.propLabel" },
      { name: "value", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.radio.propValue" },
      {
        name: "defaultValue",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsD.radio.propDefaultValue",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.radio.propOnValueChange",
      },
      { name: "name", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.radio.propName" },
      { name: "vertical", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsD.radio.propVertical" },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.radio.propChildren",
      },
    ],
    types: [
      {
        name: "RadioProps",
        definition:
          "{ onValueChange?: (value: string) => void; children?: ReactNode } & Omit<InputHTMLAttributes<HTMLInputElement>, 'children' | 'onChange'>",
      },
    ],
    inheritanceKeys: ["demo.docsD.radio.inhStandalone", "demo.docsD.radio.inhRadio", "demo.docsD.radio.typeRadioProps"],
  },
  behavior: [
    "demo.docsD.radio.behNativeKeys",
    "demo.docsD.radio.behCheckedGate",
    "demo.docsD.radio.behDot",
    "demo.docsD.radio.behLabel",
  ],
  related: [
    { route: "controls/checkbox", label: "Checkbox", noteKey: "demo.docsD.radio.relCheckbox" },
    { route: "controls/segmented", label: "Segmented", noteKey: "demo.docsD.radio.relSegmented" },
    { route: "controls/select", label: "Select", noteKey: "demo.docsD.radio.relSelect" },
    { route: "controls/toggle-group", label: "ToggleGroup", noteKey: "demo.docsD.radio.relToggle" },
  ],
};

export const inputDocData: DemoDocData = {
  componentName: "Input",
  routeKey: "controls/input",
  sourcePath: "src/elements/Input/Input.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.input.when",
    variantGuide: [
      { label: "text (default)", noteKey: "demo.docsD.input.varBasic" },
      { label: "prefix / suffix", noteKey: "demo.docsD.input.varAffix" },
      { label: "invalid", noteKey: "demo.docsD.input.varInvalid" },
      { label: "disabled / readOnly", noteKey: "demo.docsD.input.varDisabled" },
    ],
  },
  api: {
    props: [
      { name: "prefix", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.input.propPrefix" },
      { name: "suffix", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.input.propSuffix" },
      { name: "invalid", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsD.input.propInvalid" },
      {
        name: "inputClassName",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsD.input.propInputClass",
      },
    ],
    inheritanceKeys: [
      "demo.docsD.input.inhNative",
      "demo.docsD.input.inhRef",
      "demo.docsD.input.inhClass",
      "demo.docsD.input.inhType",
    ],
  },
  behavior: ["demo.docsD.input.behFocus", "demo.docsD.input.behControlled", "demo.docsD.input.behReadOnly"],
  materials: {
    summaryKey: "demo.docsD.input.matSummary",
    items: [
      { label: "INPUT shell", noteKey: "demo.docsD.input.matShell" },
      { label: "INPUT_FOCUS_WITHIN vs INPUT_INVALID", noteKey: "demo.docsD.input.matFocus" },
    ],
    fragments: ["INPUT", "INPUT_FOCUS_WITHIN", "INPUT_INVALID"],
    fragmentsNoteKey: "demo.docsD.input.matFrag",
  },
  related: [
    { route: "controls/textarea", label: "Textarea", noteKey: "demo.docsD.input.relTextarea" },
    { route: "controls/search-box", label: "SearchBox", noteKey: "demo.docsD.input.relSearch" },
    { route: "controls/combobox", label: "Combobox", noteKey: "demo.docsD.input.relCombobox" },
    { route: "controls/field", label: "Field", noteKey: "demo.docsD.input.relField" },
  ],
};

export const textareaDocData: DemoDocData = {
  componentName: "Textarea",
  routeKey: "controls/textarea",
  sourcePath: "src/elements/Textarea/Textarea.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.textarea.when",
    variantGuide: [
      { label: "rows={4} default", noteKey: "demo.docsD.textarea.varRows" },
      { label: "invalid", noteKey: "demo.docsD.textarea.varInvalid" },
      { label: "resize-y manual", noteKey: "demo.docsD.textarea.varManual" },
    ],
  },
  api: {
    props: [
      { name: "invalid", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsD.textarea.propInvalid" },
    ],
    inheritanceKeys: ["demo.docsD.textarea.inhNative", "demo.docsD.textarea.inhRows", "demo.docsD.textarea.inhRef"],
  },
  behavior: ["demo.docsD.textarea.behControlled", "demo.docsD.textarea.behFixed", "demo.docsD.textarea.behDisabled"],
  materials: {
    summaryKey: "demo.docsD.textarea.matSummary",
    items: [
      { label: "INPUT_IDLE", noteKey: "demo.docsD.textarea.matIdle" },
      { label: "INPUT_INVALID", noteKey: "demo.docsD.textarea.matInvalid" },
    ],
    fragments: ["INPUT", "INPUT_IDLE", "INPUT_INVALID"],
    fragmentsNoteKey: "demo.docsD.textarea.matFrag",
  },
  related: [
    { route: "controls/input", label: "Input", noteKey: "demo.docsD.textarea.relInput" },
    { route: "controls/search-box", label: "SearchBox", noteKey: "demo.docsD.textarea.relSearch" },
    {
      route: "markdown/tiptap-editor",
      label: "TipTapEditor",
      noteKey: "demo.docsD.textarea.relTiptap",
    },
    { route: "controls/field", label: "Field", noteKey: "demo.docsD.textarea.relField" },
  ],
};

export const selectDocData: DemoDocData = {
  componentName: "Select",
  routeKey: "controls/select",
  sourcePath: "src/elements/Select/Select.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.select.when",
    variantGuide: [
      { label: "value controlled", noteKey: "demo.docsD.select.varControlled" },
      { label: "defaultValue uncontrolled", noteKey: "demo.docsD.select.varUncontrolled" },
      { label: "placeholder", noteKey: "demo.docsD.select.varPlaceholder" },
      { label: "menuClassName", noteKey: "demo.docsD.select.varMenuLayer" },
    ],
  },
  api: {
    props: [
      { name: "label", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.select.propLabel" },
      {
        name: "options",
        type: "readonly SelectOption[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.select.propOptions",
      },
      { name: "value", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.select.propValue" },
      {
        name: "defaultValue",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsD.select.propDefaultValue",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.select.propOnValueChange",
      },
      {
        name: "placeholder",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsD.select.propPlaceholder",
      },
      { name: "disabled", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsD.select.propDisabled" },
      { name: "invalid", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsD.select.propInvalid" },
      {
        name: "menuClassName",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsD.select.propMenuClassName",
      },
    ],
    types: [{ name: "SelectOption", definition: "{ value: string; label: string; disabled?: boolean }" }],
    inheritanceKeys: ["demo.docsD.select.inhDropdown"],
  },
  behavior: ["demo.docsD.select.behKeyboard", "demo.docsD.select.behPortal", "demo.docsD.select.behSinglePick"],
  materials: {
    summaryKey: "demo.docsD.select.matSummary",
    items: [
      { label: "field trigger (Dropdown variant='field')", noteKey: "demo.docsD.select.matTrigger" },
      { label: "MENU + MENU_ROW", noteKey: "demo.docsD.select.matMenu" },
    ],
    fragments: ["INPUT", "INPUT_IDLE", "INPUT_INVALID", "MENU", "MENU_ROW"],
    fragmentsNoteKey: "demo.docsD.select.matFrag",
  },
  related: [
    { route: "controls/combobox", label: "Combobox", noteKey: "demo.docsD.select.relCombobox" },
    { route: "controls/dropdown", label: "Dropdown", noteKey: "demo.docsD.select.relDropdown" },
    { route: "controls/radio", label: "Radio", noteKey: "demo.docsD.select.relRadio" },
    { route: "controls/field", label: "Field", noteKey: "demo.docsD.select.relField" },
  ],
};

export const comboboxDocData: DemoDocData = {
  componentName: "Combobox",
  routeKey: "controls/combobox",
  sourcePath: "src/elements/Combobox/Combobox.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.combobox.when",
    variantGuide: [
      { label: "options (filtered)", noteKey: "demo.docsD.combobox.varStatic" },
      { label: "suggestions(query)", noteKey: "demo.docsD.combobox.varSuggestions" },
      { label: "allowFreeText", noteKey: "demo.docsD.combobox.varFreeText" },
      { label: "id + Field htmlFor", noteKey: "demo.docsD.combobox.varFieldId" },
    ],
  },
  api: {
    props: [
      { name: "label", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.combobox.propLabel" },
      {
        name: "options",
        type: "readonly ComboboxOption[]",
        defaultValue: "undefined",
        noteKey: "demo.docsD.combobox.propOptions",
      },
      {
        name: "suggestions",
        type: "(query: string) => readonly ComboboxOption[]",
        defaultValue: "undefined",
        noteKey: "demo.docsD.combobox.propSuggestions",
      },
      { name: "value", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.combobox.propValue" },
      {
        name: "defaultValue",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsD.combobox.propDefaultValue",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.combobox.propOnValueChange",
      },
      {
        name: "allowFreeText",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsD.combobox.propAllowFreeText",
      },
      {
        name: "onPick",
        type: "(value: string) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.combobox.propOnPick",
      },
      {
        name: "placeholder",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsD.combobox.propPlaceholder",
      },
      { name: "disabled", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsD.combobox.propDisabled" },
      { name: "invalid", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsD.combobox.propInvalid" },
      { name: "id", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.combobox.propId" },
    ],
    types: [{ name: "ComboboxOption", definition: "{ value: string; label: ReactNode }" }],
    inheritanceKeys: ["demo.docsD.combobox.inhStandalone"],
  },
  behavior: [
    "demo.docsD.combobox.behAria",
    "demo.docsD.combobox.behIme",
    "demo.docsD.combobox.behEnter",
    "demo.docsD.combobox.behBlur",
    "demo.docsD.combobox.behCommit",
  ],
  materials: {
    summaryKey: "demo.docsD.combobox.matSummary",
    items: [
      { label: "INPUT field shell", noteKey: "demo.docsD.combobox.matInput" },
      { label: "MENU_ROW option rows", noteKey: "demo.docsD.combobox.matRow" },
    ],
    fragments: ["INPUT", "INPUT_IDLE", "INPUT_INVALID", "MENU_ROW"],
    fragmentsNoteKey: "demo.docsD.combobox.matFrag",
  },
  related: [
    { route: "controls/select", label: "Select", noteKey: "demo.docsD.combobox.relSelect" },
    { route: "controls/input", label: "Input", noteKey: "demo.docsD.combobox.relInput" },
    { route: "controls/field", label: "Field", noteKey: "demo.docsD.combobox.relField" },
    { route: "controls/dropdown", label: "Dropdown", noteKey: "demo.docsD.combobox.relDropdown" },
  ],
};

export const datePickerDocData: DemoDocData = {
  componentName: "DatePicker",
  routeKey: "controls/date-picker",
  sourcePath: "src/elements/DatePicker/DatePicker.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.datePicker.when",
    variantGuide: [
      { label: "single day (default)", noteKey: "demo.docsD.datePicker.varDay" },
      { label: "range", noteKey: "demo.docsD.datePicker.varRange" },
      { label: "min / max", noteKey: "demo.docsD.datePicker.varBounded" },
      { label: "weekNumbers", noteKey: "demo.docsD.datePicker.varWeek" },
    ],
  },
  api: {
    props: [
      { name: "label", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.datePicker.propLabel" },
      { name: "value", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.datePicker.propValue" },
      {
        name: "defaultValue",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsD.datePicker.propDefaultValue",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.datePicker.propOnValueChange",
      },
      { name: "range", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsD.datePicker.propRange" },
      {
        name: "rangeValue",
        type: "DateRange",
        defaultValue: "undefined",
        noteKey: "demo.docsD.datePicker.propRangeValue",
      },
      {
        name: "onRangeChange",
        type: "(range: DateRange) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.datePicker.propOnRangeChange",
      },
      { name: "min", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.datePicker.propMin" },
      { name: "max", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.datePicker.propMax" },
      {
        name: "weekNumbers",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsD.datePicker.propWeekNumbers",
      },
      {
        name: "onWeekSelect",
        type: "(range: DateRange & { sunday: string }) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.datePicker.propOnWeekSelect",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsD.datePicker.propDisabled",
      },
    ],
    types: [{ name: "DateRange", definition: "{ from: string; to: string }" }],
    inheritanceKeys: ["demo.docsD.datePicker.inhStandalone"],
  },
  behavior: [
    "demo.docsD.datePicker.behGrid",
    "demo.docsD.datePicker.behTrigger",
    "demo.docsD.datePicker.behLocale",
    "demo.docsD.datePicker.behViewSeed",
  ],
  materials: {
    summaryKey: "demo.docsD.datePicker.matSummary",
    items: [
      { label: "Button variant='field' trigger", noteKey: "demo.docsD.datePicker.matField" },
      { label: "range day discs", noteKey: "demo.docsD.datePicker.matDay" },
    ],
    fragments: ["INPUT"],
    fragmentsNoteKey: "demo.docsD.datePicker.matFrag",
  },
  related: [
    { route: "controls/select", label: "Select", noteKey: "demo.docsD.datePicker.relSelect" },
    { route: "controls/time-picker", label: "TimePicker", noteKey: "demo.docsD.datePicker.relTime" },
    { route: "controls/field", label: "Field", noteKey: "demo.docsD.datePicker.relField" },
    { route: "controls/input", label: "Input", noteKey: "demo.docsD.datePicker.relInput" },
  ],
};

export const colorSwatchesDocData: DemoDocData = {
  componentName: "ColorSwatches",
  routeKey: "controls/color-swatches",
  sourcePath: "src/elements/ColorSwatches/ColorSwatches.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.colorSwatches.when",
    variantGuide: [
      { label: "value controlled", noteKey: "demo.docsD.colorSwatches.varControlled" },
      { label: "defaultValue", noteKey: "demo.docsD.colorSwatches.varUncontrolled" },
      { label: "string name", noteKey: "demo.docsD.colorSwatches.varNamed" },
    ],
  },
  api: {
    props: [
      {
        name: "colors",
        type: "readonly ColorSwatch[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.colorSwatches.propColors",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.colorSwatches.propLabel",
      },
      { name: "value", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.colorSwatches.propValue" },
      {
        name: "defaultValue",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsD.colorSwatches.propDefaultValue",
      },
      {
        name: "onValueChange",
        type: "(color: string) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.colorSwatches.propOnValueChange",
      },
    ],
    types: [{ name: "ColorSwatch", definition: "{ color: string; name?: ReactNode }" }],
    inheritanceKeys: ["demo.docsD.colorSwatches.inhStandalone"],
  },
  behavior: [
    "demo.docsD.colorSwatches.behKeys",
    "demo.docsD.colorSwatches.behRoving",
    "demo.docsD.colorSwatches.behRing",
  ],
  related: [
    { route: "controls/color-picker", label: "ColorPicker", noteKey: "demo.docsD.colorSwatches.relPicker" },
    { route: "controls/select", label: "Select", noteKey: "demo.docsD.colorSwatches.relSelect" },
    { route: "controls/toggle-group", label: "ToggleGroup", noteKey: "demo.docsD.colorSwatches.relToggle" },
    { route: "controls/field", label: "Field", noteKey: "demo.docsD.colorSwatches.relField" },
  ],
};

export const colorPickerDocData: DemoDocData = {
  componentName: "ColorPicker",
  routeKey: "controls/color-picker",
  sourcePath: "src/elements/ColorPicker/ColorPicker.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.colorPicker.when",
    variantGuide: [
      { label: "value controlled", noteKey: "demo.docsD.colorPicker.varControlled" },
      { label: "defaultValue seed chain", noteKey: "demo.docsD.colorPicker.varSeedChain" },
      { label: "open controlled", noteKey: "demo.docsD.colorPicker.varOpenState" },
      { label: "CSS color / token value", noteKey: "demo.docsD.colorPicker.varCssColor" },
    ],
  },
  api: {
    props: [
      {
        name: "colors",
        type: "readonly ColorSwatch[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.colorPicker.propColors",
      },
      { name: "label", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.colorPicker.propLabel" },
      { name: "value", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.colorPicker.propValue" },
      {
        name: "defaultValue",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsD.colorPicker.propDefaultValue",
      },
      {
        name: "onValueChange",
        type: "(color: string) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.colorPicker.propOnValueChange",
      },
      { name: "open", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsD.colorPicker.propOpen" },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.colorPicker.propOnOpenChange",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsD.colorPicker.propDisabled",
      },
    ],
    types: [{ name: "ColorSwatch", definition: "{ color: string; name?: ReactNode }" }],
    inheritanceKeys: ["demo.docsD.colorPicker.inhStandalone"],
  },
  behavior: [
    "demo.docsD.colorPicker.behTrigger",
    "demo.docsD.colorPicker.behHex",
    "demo.docsD.colorPicker.behCustomSurfaces",
  ],
  materials: {
    summaryKey: "demo.docsD.colorPicker.matSummary",
    items: [{ label: "Input (hex field)", noteKey: "demo.docsD.colorPicker.matInput" }],
    fragments: ["INPUT"],
    fragmentsNoteKey: "demo.docsD.colorPicker.matFrag",
  },
  related: [
    { route: "controls/color-swatches", label: "ColorSwatches", noteKey: "demo.docsD.colorPicker.relSwatches" },
    { route: "controls/button", label: "Button", noteKey: "demo.docsD.colorPicker.relButton" },
    { route: "controls/field", label: "Field", noteKey: "demo.docsD.colorPicker.relField" },
    { route: "controls/input", label: "Input", noteKey: "demo.docsD.colorPicker.relInput" },
  ],
};

export const toggleGroupDocData: DemoDocData = {
  componentName: "ToggleGroup",
  routeKey: "controls/toggle-group",
  sourcePath: "src/elements/ToggleGroup/ToggleGroup.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.toggle.when",
    variantGuide: [
      { label: "multiple", noteKey: "demo.docsD.toggle.varMulti" },
      { label: "multiple={false}", noteKey: "demo.docsD.toggle.varSingle" },
      { label: "option.disabled", noteKey: "demo.docsD.toggle.varDisabledOption" },
      { label: "option.icon", noteKey: "demo.docsD.toggle.varIcon" },
    ],
  },
  api: {
    props: [
      { name: "label", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.toggle.propLabel" },
      {
        name: "value",
        type: "string | readonly string[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.toggle.propValue",
      },
      {
        name: "options",
        type: "readonly ToggleGroupItem[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.toggle.propOptions",
      },
      {
        name: "onValueChange",
        type: "(value: string | readonly string[]) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.toggle.propOnValueChange",
      },
      { name: "multiple", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsD.toggle.propMultiple" },
    ],
    types: [
      {
        name: "ToggleGroupItem",
        definition: "{ value: string; label: ReactNode; icon?: ReactNode; disabled?: boolean }",
      },
    ],
    inheritanceKeys: ["demo.docsD.toggle.inhStandalone"],
  },
  behavior: ["demo.docsD.toggle.behAria", "demo.docsD.toggle.behPure", "demo.docsD.toggle.behDisabled"],
  materials: {
    summaryKey: "demo.docsD.toggle.matSummary",
    items: [{ label: "DISABLED", noteKey: "demo.docsD.toggle.matDisabled" }],
    fragments: ["CHIP_OUTLINE", "CHIP_OUTLINE_IDLE", "CHIP_OUTLINE_ACTIVE", "DISABLED"],
    fragmentsNoteKey: "demo.docsD.toggle.matFrag",
  },
  related: [
    { route: "controls/segmented", label: "Segmented", noteKey: "demo.docsD.toggle.relSegmented" },
    { route: "controls/checkbox", label: "Checkbox", noteKey: "demo.docsD.toggle.relCheckbox" },
    { route: "controls/radio", label: "Radio", noteKey: "demo.docsD.toggle.relRadio" },
    { route: "controls/button", label: "Button", noteKey: "demo.docsD.toggle.relToolbar" },
  ],
};

export const rateDocData: DemoDocData = {
  componentName: "Rate",
  routeKey: "controls/rate",
  sourcePath: "src/elements/Rate/Rate.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.rate.when",
    variantGuide: [
      { label: "interactive (default)", noteKey: "demo.docsD.rate.varInteractive" },
      { label: "readOnly", noteKey: "demo.docsD.rate.varReadOnly" },
      { label: "allowClear", noteKey: "demo.docsD.rate.varClear" },
      { label: "count", noteKey: "demo.docsD.rate.varCount" },
    ],
  },
  api: {
    props: [
      { name: "value", type: "number", defaultValue: "undefined", noteKey: "demo.docsD.rate.propValue" },
      { name: "defaultValue", type: "number", defaultValue: "0", noteKey: "demo.docsD.rate.propDefaultValue" },
      {
        name: "onChange",
        type: "(value: number) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.rate.propOnChange",
      },
      { name: "count", type: "number", defaultValue: "5", noteKey: "demo.docsD.rate.propCount" },
      { name: "readOnly", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsD.rate.propReadOnly" },
      {
        name: "allowClear",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsD.rate.propAllowClear",
      },
      { name: "label", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.rate.propLabel" },
    ],
    inheritanceKeys: ["demo.docsD.rate.inhStandalone"],
  },
  behavior: ["demo.docsD.rate.behKeys", "demo.docsD.rate.behHover", "demo.docsD.rate.behControlled"],
  related: [
    { route: "controls/slider", label: "Slider", noteKey: "demo.docsD.rate.relSlider" },
    { route: "data/statistic", label: "Statistic", noteKey: "demo.docsD.rate.relStatistic" },
    { route: "controls/switch", label: "Switch", noteKey: "demo.docsD.rate.relSwitch" },
    { route: "controls/field", label: "Field", noteKey: "demo.docsD.rate.relField" },
  ],
};

export const uploadDocData: DemoDocData = {
  componentName: "Upload",
  routeKey: "controls/upload",
  sourcePath: "src/elements/Upload/Upload.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.upload.when",
    variantGuide: [
      { label: "click to browse", noteKey: "demo.docsD.upload.varPicker" },
      { label: "drag and drop", noteKey: "demo.docsD.upload.varDrop" },
      { label: "multiple={false}", noteKey: "demo.docsD.upload.varSingle" },
      { label: "disabled", noteKey: "demo.docsD.upload.varDisabled" },
    ],
  },
  api: {
    props: [
      {
        name: "onFiles",
        type: "(files: File[]) => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.upload.propOnFiles",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.upload.propLabel",
      },
      { name: "accept", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.upload.propAccept" },
      { name: "multiple", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsD.upload.propMultiple" },
      { name: "disabled", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsD.upload.propDisabled" },
      { name: "hint", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.upload.propHint" },
    ],
    inheritanceKeys: ["demo.docsD.upload.inhStandalone"],
  },
  behavior: ["demo.docsD.upload.behReset", "demo.docsD.upload.behHidden", "demo.docsD.upload.behPhrasing"],
  related: [
    { route: "controls/image-select", label: "ImageSelect", noteKey: "demo.docsD.upload.relImageSelect" },
    { route: "controls/button", label: "Button", noteKey: "demo.docsD.upload.relButton" },
    { route: "controls/field", label: "Field", noteKey: "demo.docsD.upload.relField" },
    { route: "feedback/toast", label: "Toaster", noteKey: "demo.docsD.upload.relToast" },
  ],
};

export const fieldDocData: DemoDocData = {
  componentName: "Field",
  routeKey: "controls/field",
  sourcePath: "src/elements/Field/Field.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.field.when",
    variantGuide: [
      { label: "vertical (default)", noteKey: "demo.docsD.field.varVertical" },
      { label: "horizontal", noteKey: "demo.docsD.field.varHorizontal" },
      { label: "required", noteKey: "demo.docsD.field.varRequired" },
      { label: "error", noteKey: "demo.docsD.field.varError" },
    ],
  },
  api: {
    props: [
      { name: "label", type: "ReactNode", defaultValue: "—", required: true, noteKey: "demo.docsD.field.propLabel" },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.field.propChildren",
      },
      { name: "hint", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.field.propHint" },
      { name: "error", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.field.propError" },
      { name: "required", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsD.field.propRequired" },
      {
        name: "horizontal",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsD.field.propHorizontal",
      },
      { name: "htmlFor", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.field.propHtmlFor" },
    ],
    inheritanceKeys: ["demo.docsD.field.inhStandalone"],
  },
  behavior: ["demo.docsD.field.behFocus", "demo.docsD.field.behNativeLabel"],
  related: [
    { route: "controls/input", label: "Input", noteKey: "demo.docsD.field.relInput" },
    { route: "controls/combobox", label: "Combobox", noteKey: "demo.docsD.field.relCombobox" },
    { route: "controls/textarea", label: "Textarea", noteKey: "demo.docsD.field.relTextarea" },
    { route: "data/settings", label: "SettingParts", noteKey: "demo.docsD.field.relSettings" },
  ],
};
