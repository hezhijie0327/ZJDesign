// Pure serializable DemoDoc payloads for the remaining actions.tsx core controls
// (Segmented, Slider, Dropdown, SearchBox, Kbd, CopyButton). Type-only imports only —
// Node-importable with zero JSX or React runtime imports; auto-discovered by agent-docs.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const segmentedDocData: DemoDocData = {
  componentName: "Segmented",
  routeKey: "controls/segmented",
  sourcePath: "src/elements/Segmented/Segmented.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.segWhen",
    variantGuide: [
      { label: 'size="md"', noteKey: "demo.docsA.segVarMd" },
      { label: 'size="sm"', noteKey: "demo.docsA.segVarSm" },
      { label: "options[].icon", noteKey: "demo.docsA.segVarIcon" },
      { label: "wrap", noteKey: "demo.docsA.segVarWrap" },
    ],
  },
  api: {
    props: [
      { name: "value", type: "T", defaultValue: "—", required: true, noteKey: "demo.docsA.segPropValue" },
      {
        name: "options",
        type: "{ value: T; label: string; icon?: ReactNode }[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.segPropOptions",
      },
      {
        name: "onChange",
        type: "(value: T) => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.segPropOnChange",
      },
      { name: "label", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsA.segPropLabel" },
      {
        name: "size",
        type: '"sm" | "md"',
        defaultValue: '"md"',
        noteKey: "demo.docsA.segPropSize",
      },
      { name: "className", type: "string", defaultValue: "undefined", noteKey: "demo.docsA.segPropClass" },
    ],
    types: [{ name: "options element", definition: "{ value: T; label: string; icon?: ReactNode }" }],
    inheritanceKeys: ["demo.docsA.segInhGeneric", "demo.docsA.segInhButtons", "demo.docsA.segInhStyle"],
  },
  behavior: [
    "demo.docsA.segBehKeyboard",
    "demo.docsA.segBehWrap",
    "demo.docsA.segBehStamp",
    "demo.docsA.segBehNoState",
  ],
  materials: {
    summaryKey: "demo.docsA.segMatSummary",
    items: [
      { label: "SEGMENT", noteKey: "demo.docsA.segMatTrack" },
      { label: "SEGMENT_ITEM_ON", noteKey: "demo.docsA.segMatOn" },
      { label: "SEGMENT_ITEM_OFF", noteKey: "demo.docsA.segMatOff" },
    ],
    fragments: ["SEGMENT", "SEGMENT_ITEM_ON", "SEGMENT_ITEM_OFF"],
    fragmentsNoteKey: "demo.docsA.segMatNote",
  },
  related: [
    { route: "controls/switch", label: "Switch", noteKey: "demo.docsA.segRelSwitch" },
    { route: "controls/radio", label: "Radio", noteKey: "demo.docsA.segRelRadio" },
    { route: "controls/dropdown", label: "Dropdown", noteKey: "demo.docsA.segRelDropdown" },
    { route: "controls/select", label: "Select", noteKey: "demo.docsA.segRelSelect" },
  ],
};

export const sliderDocData: DemoDocData = {
  componentName: "Slider",
  routeKey: "controls/slider",
  sourcePath: "src/elements/Slider/Slider.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.sliderWhen",
    variantGuide: [
      { label: "value / min / max", noteKey: "demo.docsA.sliderVarValue" },
      { label: "step", noteKey: "demo.docsA.sliderVarStep" },
      { label: "display", noteKey: "demo.docsA.sliderVarDisplay" },
      { label: "onCommit", noteKey: "demo.docsA.sliderVarCommit" },
    ],
  },
  api: {
    props: [
      { name: "value", type: "number", defaultValue: "—", required: true, noteKey: "demo.docsA.sliderPropValue" },
      { name: "min", type: "number", defaultValue: "—", required: true, noteKey: "demo.docsA.sliderPropMin" },
      { name: "max", type: "number", defaultValue: "—", required: true, noteKey: "demo.docsA.sliderPropMax" },
      { name: "step", type: "number", defaultValue: "1", noteKey: "demo.docsA.sliderPropStep" },
      {
        name: "onChange",
        type: "(value: number) => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.sliderPropOnChange",
      },
      { name: "label", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsA.sliderPropLabel" },
      { name: "display", type: "string", defaultValue: "undefined", noteKey: "demo.docsA.sliderPropDisplay" },
      { name: "disabled", type: "boolean", defaultValue: "false", noteKey: "demo.docsA.sliderPropDisabled" },
      { name: "onCommit", type: "() => void", defaultValue: "undefined", noteKey: "demo.docsA.sliderPropCommit" },
      { name: "className", type: "string", defaultValue: "undefined", noteKey: "demo.docsA.sliderPropClass" },
      {
        name: "ref",
        type: "Ref<HTMLInputElement>",
        defaultValue: "undefined",
        noteKey: "demo.docsA.sliderPropRef",
      },
    ],
    inheritanceKeys: ["demo.docsA.sliderInhNative", "demo.docsA.sliderInhSpreadOrder", "demo.docsA.sliderInhFragment"],
  },
  behavior: [
    "demo.docsA.sliderBehRangeSkin",
    "demo.docsA.sliderBehProgress",
    "demo.docsA.sliderBehLiveVsCommit",
    "demo.docsA.sliderBehAccessibility",
  ],
  materials: {
    summaryKey: "demo.docsA.sliderMatSummary",
    items: [
      { label: ".zj-range (src/tokens/base.css)", noteKey: "demo.docsA.sliderMatTrack" },
      { label: "META readout", noteKey: "demo.docsA.sliderMatReadout" },
    ],
    fragments: ["META"],
    fragmentsNoteKey: "demo.docsA.sliderMatNote",
  },
  related: [
    { route: "controls/switch", label: "Switch", noteKey: "demo.docsA.sliderRelSwitch" },
    { route: "controls/input", label: "Input", noteKey: "demo.docsA.sliderRelInput" },
    { route: "controls/dropdown", label: "Dropdown", noteKey: "demo.docsA.sliderRelDropdown" },
    { route: "controls/segmented", label: "Segmented", noteKey: "demo.docsA.sliderRelSegmented" },
  ],
};

export const dropdownDocData: DemoDocData = {
  componentName: "Dropdown",
  routeKey: "controls/dropdown",
  sourcePath: "src/elements/Dropdown/Dropdown.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.ddWhen",
    variantGuide: [
      { label: "boxed", noteKey: "demo.docsA.ddVarBoxed" },
      { label: "field", noteKey: "demo.docsA.ddVarField" },
      { label: "chip", noteKey: "demo.docsA.ddVarChip" },
      { label: "bare", noteKey: "demo.docsA.ddVarBare" },
    ],
  },
  api: {
    props: [
      { name: "value", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsA.ddPropValue" },
      {
        name: "options",
        type: "readonly DropdownOption[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.ddPropOptions",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.ddPropOnChange",
      },
      {
        name: "variant",
        type: '"bare" | "boxed" | "chip" | "field"',
        defaultValue: '"boxed"',
        noteKey: "demo.docsA.ddPropVariant",
      },
      { name: "align", type: '"start" | "end"', defaultValue: '"start"', noteKey: "demo.docsA.ddPropAlign" },
      { name: "multiple", type: "boolean", defaultValue: "false", noteKey: "demo.docsA.ddPropMultiple" },
      {
        name: "isSelected",
        type: "(value: string) => boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsA.ddPropIsSelected",
      },
      { name: "label", type: "string", defaultValue: "undefined", noteKey: "demo.docsA.ddPropLabel" },
      { name: "ariaLabel", type: "string", defaultValue: "undefined", noteKey: "demo.docsA.ddPropAriaLabel" },
      { name: "triggerLabel", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsA.ddPropTriggerLabel" },
      { name: "placeholder", type: "string", defaultValue: "undefined", noteKey: "demo.docsA.ddPropPlaceholder" },
      { name: "invalid", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsA.ddPropInvalid" },
      { name: "disabled", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsA.ddPropDisabled" },
      { name: "minWidth", type: "number", defaultValue: "undefined", noteKey: "demo.docsA.ddPropMinWidth" },
      { name: "icon", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsA.ddPropIcon" },
      { name: "onOpen", type: "() => void", defaultValue: "undefined", noteKey: "demo.docsA.ddPropOnOpen" },
    ],
    types: [
      {
        name: "DropdownOption",
        definition: "{ value: string; label: ReactNode; disabled?: boolean; icon?: ReactNode; hint?: string }",
      },
    ],
    inheritanceKeys: [
      "demo.docsA.ddInhOverlay",
      "demo.docsA.ddInhSlots",
      "demo.docsA.ddInhClassNames",
      "demo.docsA.ddInhMoreProps",
    ],
  },
  behavior: [
    "demo.docsA.ddBehKeyboard",
    "demo.docsA.ddBehActiveScroll",
    "demo.docsA.ddBehPlacement",
    "demo.docsA.ddBehDismiss",
    "demo.docsA.ddBehSelection",
  ],
  materials: {
    summaryKey: "demo.docsA.ddMatSummary",
    items: [
      { label: "INPUT / INPUT_IDLE / INPUT_INVALID", noteKey: "demo.docsA.ddMatField" },
      { label: "CHIP_OUTLINE / CHIP_OUTLINE_IDLE", noteKey: "demo.docsA.ddMatChip" },
      { label: "MENU", noteKey: "demo.docsA.ddMatMenu" },
      { label: "MENU_ROW", noteKey: "demo.docsA.ddMatRow" },
    ],
    fragments: ["INPUT", "INPUT_IDLE", "INPUT_INVALID", "CHIP_OUTLINE", "CHIP_OUTLINE_IDLE", "MENU", "MENU_ROW"],
    fragmentsNoteKey: "demo.docsA.ddMatNote",
  },
  related: [
    { route: "controls/select", label: "Select", noteKey: "demo.docsA.ddRelSelect" },
    { route: "controls/combobox", label: "Combobox", noteKey: "demo.docsA.ddRelCombobox" },
    { route: "controls/segmented", label: "Segmented", noteKey: "demo.docsA.ddRelSegmented" },
    { route: "controls/search-box", label: "SearchBox", noteKey: "demo.docsA.ddRelSearchBox" },
  ],
};

export const searchBoxDocData: DemoDocData = {
  componentName: "SearchBox",
  routeKey: "controls/search-box",
  sourcePath: "src/elements/SearchBox/SearchBox.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.sbWhen",
    variantGuide: [
      { label: "capsule", noteKey: "demo.docsA.sbVarCapsule" },
      { label: "panel", noteKey: "demo.docsA.sbVarPanel" },
      { label: "bare", noteKey: "demo.docsA.sbVarBare" },
      { label: "field", noteKey: "demo.docsA.sbVarField" },
    ],
  },
  api: {
    props: [
      { name: "value", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsA.sbPropValue" },
      {
        name: "onChange",
        type: "(value: string) => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.sbPropOnChange",
      },
      {
        name: "variant",
        type: '"capsule" | "panel" | "bare" | "field"',
        defaultValue: '"capsule"',
        noteKey: "demo.docsA.sbPropVariant",
      },
      {
        name: "onSubmit",
        type: "(query: string) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsA.sbPropOnSubmit",
      },
      { name: "placeholder", type: "string", defaultValue: "undefined", noteKey: "demo.docsA.sbPropPlaceholder" },
      { name: "label", type: "string", defaultValue: "undefined", noteKey: "demo.docsA.sbPropLabel" },
      { name: "hideSubmit", type: "boolean", defaultValue: "false", noteKey: "demo.docsA.sbPropHideSubmit" },
      { name: "onClear", type: "() => void", defaultValue: "undefined", noteKey: "demo.docsA.sbPropOnClear" },
      {
        name: "suggestions",
        type: "SearchSuggestion[]",
        defaultValue: "undefined",
        noteKey: "demo.docsA.sbPropSuggestions",
      },
      { name: "open", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsA.sbPropOpen" },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsA.sbPropOnOpenChange",
      },
      { name: "activeIndex", type: "number", defaultValue: "-1", noteKey: "demo.docsA.sbPropActiveIndex" },
      {
        name: "onSuggestionSelect",
        type: "(suggestion: SearchSuggestion) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsA.sbPropOnSuggestionSelect",
      },
      { name: "invalid", type: "boolean", defaultValue: "false", noteKey: "demo.docsA.sbPropInvalid" },
      { name: "disabled", type: "boolean", defaultValue: "false", noteKey: "demo.docsA.sbPropDisabled" },
      { name: "singleLine", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsA.sbPropSingleLine" },
      { name: "format", type: '"markdown" | "text"', defaultValue: "undefined", noteKey: "demo.docsA.sbPropFormat" },
      { name: "prefix", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsA.sbPropPrefix" },
      { name: "suffix", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsA.sbPropSuffix" },
    ],
    types: [
      {
        name: "SearchSuggestion",
        definition: "{ value: string; label: string; title?: string; subtitle?: string; image?: string }",
      },
    ],
    inheritanceKeys: ["demo.docsA.sbInhTipTap", "demo.docsA.sbInhPassThrough", "demo.docsA.sbInhLabels"],
  },
  behavior: [
    "demo.docsA.sbBehIme",
    "demo.docsA.sbBehLastSuggestions",
    "demo.docsA.sbBehMouseDown",
    "demo.docsA.sbBehRowContent",
  ],
  materials: {
    summaryKey: "demo.docsA.sbMatSummary",
    items: [
      { label: "INPUT", noteKey: "demo.docsA.sbMatInput" },
      { label: "INPUT_FOCUS_WITHIN / INPUT_INVALID", noteKey: "demo.docsA.sbMatFocus" },
      { label: "MENU_ROW", noteKey: "demo.docsA.sbMatRow" },
    ],
    fragments: ["INPUT", "INPUT_FOCUS_WITHIN", "INPUT_INVALID", "MENU_ROW"],
    fragmentsNoteKey: "demo.docsA.sbMatNote",
  },
  related: [
    { route: "controls/dropdown", label: "Dropdown", noteKey: "demo.docsA.sbRelDropdown" },
    { route: "controls/combobox", label: "Combobox", noteKey: "demo.docsA.sbRelCombobox" },
    { route: "navigation/command-palette", label: "CommandPalette", noteKey: "demo.docsA.sbRelCommand" },
    { route: "controls/input", label: "Input", noteKey: "demo.docsA.sbRelInput" },
  ],
};

export const kbdDocData: DemoDocData = {
  componentName: "Kbd",
  routeKey: "controls/kbd",
  sourcePath: "src/atoms/Kbd/Kbd.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.kbdWhen",
    variantGuide: [
      { label: 'as="span"', noteKey: "demo.docsA.kbdVarSpan" },
      { label: 'as="kbd"', noteKey: "demo.docsA.kbdVarKbd" },
      { label: "bare", noteKey: "demo.docsA.kbdVarBare" },
    ],
  },
  api: {
    props: [
      { name: "children", type: "ReactNode", defaultValue: "—", required: true, noteKey: "demo.docsA.kbdPropChildren" },
      { name: "bare", type: "boolean", defaultValue: "false", noteKey: "demo.docsA.kbdPropBare" },
      { name: "as", type: '"span" | "kbd"', defaultValue: '"span"', noteKey: "demo.docsA.kbdPropAs" },
      { name: "className", type: "string", defaultValue: "undefined", noteKey: "demo.docsA.kbdPropClass" },
    ],
    inheritanceKeys: ["demo.docsA.kbdInhProps", "demo.docsA.kbdInhKeycap", "demo.docsA.kbdInhClose"],
  },
  behavior: ["demo.docsA.kbdBehShadow", "demo.docsA.kbdBehComboSeparators", "demo.docsA.kbdBehSemantic"],
  materials: {
    summaryKey: "demo.docsA.kbdMatSummary",
    items: [
      { label: "MONO_CHIP", noteKey: "demo.docsA.kbdMatMono" },
      { label: "bare", noteKey: "demo.docsA.kbdMatBare" },
    ],
    fragments: ["MONO_CHIP"],
    fragmentsNoteKey: "demo.docsA.kbdMatNote",
  },
  related: [
    { route: "layout/console", label: "ConsoleShell & SectionHeading", noteKey: "demo.docsA.kbdRelLabelKey" },
    { route: "controls/button", label: "Button", noteKey: "demo.docsA.kbdRelButton" },
    { route: "controls/tooltip", label: "Tooltip", noteKey: "demo.docsA.kbdRelTooltip" },
    { route: "atoms/badge", label: "Badge", noteKey: "demo.docsA.kbdRelBadge" },
  ],
};

export const copyButtonDocData: DemoDocData = {
  componentName: "CopyButton",
  routeKey: "controls/copy-button",
  sourcePath: "src/elements/CopyButton/CopyButton.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.copyWhen",
    variantGuide: [
      { label: 'variant="icon"', noteKey: "demo.docsA.copyVarIcon" },
      { label: 'variant="pill"', noteKey: "demo.docsA.copyVarPill" },
      { label: 'feedback="swap"', noteKey: "demo.docsA.copyVarSwap" },
      { label: 'feedback="toast"', noteKey: "demo.docsA.copyVarToast" },
    ],
  },
  api: {
    props: [
      { name: "value", type: "CopyValue", defaultValue: "—", required: true, noteKey: "demo.docsA.copyPropValue" },
      { name: "variant", type: '"icon" | "pill"', defaultValue: '"icon"', noteKey: "demo.docsA.copyPropVariant" },
      { name: "label", type: "string", defaultValue: "undefined", noteKey: "demo.docsA.copyPropLabel" },
      { name: "copiedLabel", type: "string", defaultValue: "undefined", noteKey: "demo.docsA.copyPropCopiedLabel" },
      {
        name: "feedback",
        type: "CopyFeedback",
        typeDetail: '"swap" | "toast"',
        defaultValue: '"swap"',
        noteKey: "demo.docsA.copyPropFeedback",
      },
      { name: "feedbackMs", type: "number", defaultValue: "1600", noteKey: "demo.docsA.copyPropFeedbackMs" },
      { name: "toastText", type: "string", defaultValue: "undefined", noteKey: "demo.docsA.copyPropToastText" },
      { name: "text", type: "string", defaultValue: "undefined", noteKey: "demo.docsA.copyPropText" },
      { name: "icon", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsA.copyPropIcon" },
    ],
    types: [
      { name: "CopyValue", definition: "string | (() => string | Promise<string>)" },
      { name: "CopyFeedback", definition: '"swap" | "toast"' },
    ],
    inheritanceKeys: ["demo.docsA.copyInhIconBranch", "demo.docsA.copyInhPillBranch", "demo.docsA.copyInhClipboard"],
  },
  behavior: [
    "demo.docsA.copyBehFailure",
    "demo.docsA.copyBehCopiedIcon",
    "demo.docsA.copyBehTiming",
    "demo.docsA.copyBehToasterHost",
  ],
  materials: {
    summaryKey: "demo.docsA.copyMatSummary",
    items: [
      { label: "OUTLINE_PILL", noteKey: "demo.docsA.copyMatPill" },
      { label: "IconButton face", noteKey: "demo.docsA.copyMatIcon" },
    ],
    fragments: ["OUTLINE_PILL"],
    fragmentsNoteKey: "demo.docsA.copyMatNote",
  },
  related: [
    { route: "controls/button", label: "Button", noteKey: "demo.docsA.copyRelButton" },
    { route: "controls/icon-button", label: "IconButton", noteKey: "demo.docsA.copyRelIconBtn" },
    { route: "feedback/toast", label: "Toaster", noteKey: "demo.docsA.copyRelToast" },
    { route: "markdown/block-islands", label: "Markdown blocks & islands", noteKey: "demo.docsA.copyRelCodeCard" },
  ],
};
