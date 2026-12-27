// Pure serializable documentation data for controls-extra.tsx component routes.
// Type-only imports only — safe to import directly from Node.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const timePickerDocData = {
  componentName: "TimePicker",
  routeKey: "controls/time-picker",
  sourcePath: "src/elements/TimePicker/TimePicker.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.timeWhen",
    variantGuide: [
      { label: "value + onValueChange", noteKey: "demo.docsC.timeVarControlled" },
      { label: "defaultValue", noteKey: "demo.docsC.timeVarUncontrolled" },
      { label: "minuteStep", noteKey: "demo.docsC.timeVarStep" },
      { label: "label + disabled", noteKey: "demo.docsC.timeVarLabelDisabled" },
    ],
  },
  api: {
    props: [
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.timePropLabel",
      },
      {
        name: "value",
        type: "string",
        typeDetail: 'HH:MM (24-hour, e.g. "09:05"; parser also accepts "9:05")',
        defaultValue: "—",
        noteKey: "demo.docsC.timePropValue",
      },
      {
        name: "defaultValue",
        type: "string",
        defaultValue: '""',
        noteKey: "demo.docsC.timePropDefaultValue",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        defaultValue: "—",
        noteKey: "demo.docsC.timePropOnValueChange",
      },
      {
        name: "minuteStep",
        type: "number",
        defaultValue: "1",
        noteKey: "demo.docsC.timePropMinuteStep",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "—",
        noteKey: "demo.docsC.timePropDisabled",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.timePropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsC.timeInherit"],
  },
  behavior: [
    "demo.docsC.timeBehOffStepMinute",
    "demo.docsC.timeBehCommitClose",
    "demo.docsC.timeBehParseDisplay",
    "demo.docsC.timeBehKeyboard",
    "demo.docsC.timeBehInitialScroll",
    "demo.docsC.timeBehFieldTrigger",
  ],
  materials: {
    summaryKey: "demo.docsC.timeMatSummary",
    items: [
      { label: 'INPUT (Button variant="field")', noteKey: "demo.docsC.timeMatField" },
      { label: "MENU (Popover strong glass)", noteKey: "demo.docsC.timeMatMenu" },
      { label: "SCROLLBAR_NONE", noteKey: "demo.docsC.timeMatScrollbars" },
    ],
    fragments: ["SCROLLBAR_NONE", "INPUT", "MENU"],
    fragmentsNoteKey: "demo.docsC.timeMatFragNote",
  },
  related: [
    { route: "controls/select", label: "Select", noteKey: "demo.docsC.relSelect" },
    { route: "controls/input", label: "Input", noteKey: "demo.docsC.relInput" },
    { route: "feedback/popover", label: "Popover", noteKey: "demo.docsC.relPopover" },
  ],
} satisfies DemoDocData;

export const actionDockDocData = {
  componentName: "ActionDock",
  routeKey: "controls/action-dock",
  sourcePath: "src/elements/ActionDock/ActionDock.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.dockWhen",
    variantGuide: [
      { label: "toggle item (expanded omitted)", noteKey: "demo.docsC.dockVarToggle" },
      { label: "disclosure item (expanded set)", noteKey: "demo.docsC.dockVarDisclosure" },
      { label: "activeKey: string | null", noteKey: "demo.docsC.dockVarActiveKey" },
    ],
  },
  api: {
    props: [
      {
        name: "items",
        type: "readonly ActionDockItem[]",
        typeDetail: "{ key: string; label: ReactNode; icon: ReactNode; expanded?: boolean }",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.dockPropItems",
      },
      {
        name: "onSelect",
        type: "(key: string) => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.dockPropOnSelect",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.dockPropLabel",
      },
      {
        name: "activeKey",
        type: "string | null",
        defaultValue: "—",
        noteKey: "demo.docsC.dockPropActiveKey",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.dockPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsC.dockInherit"],
  },
  behavior: [
    "demo.docsC.dockBehAriaSwitch",
    "demo.docsC.dockBehVisualToneSplit",
    "demo.docsC.dockBehGroupNotToolbar",
    "demo.docsC.dockBehItemChrome",
    "demo.docsC.dockBehHostToggle",
  ],
  materials: {
    summaryKey: "demo.docsC.dockMatSummary",
    items: [
      { label: "ACTION_DOCK", noteKey: "demo.docsC.dockMatShell" },
      { label: "ACTION_DOCK_ITEM", noteKey: "demo.docsC.dockMatItem" },
      { label: "active vs idle color pair", noteKey: "demo.docsC.dockMatTone" },
    ],
    fragments: ["ACTION_DOCK", "ACTION_DOCK_ITEM"],
    fragmentsNoteKey: "demo.docsC.dockMatFragNote",
  },
  related: [
    { route: "media/monitor-frame", label: "MonitorFrame", noteKey: "demo.docsC.relMonitorFrame" },
    { route: "layout/panel-header", label: "PanelHeader", noteKey: "demo.docsC.relPanelHeader" },
    { route: "feedback/collapse", label: "Collapse", noteKey: "demo.docsC.relCollapse" },
  ],
} satisfies DemoDocData;

export const formDialogDocData = {
  componentName: "FormDialog",
  routeKey: "feedback/form-dialog",
  sourcePath: "src/elements/FormDialog/FormDialog.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.formWhen",
    variantGuide: [
      { label: "busy", noteKey: "demo.docsC.formVarBusy" },
      { label: "description", noteKey: "demo.docsC.formVarDescription" },
      { label: "onSubmit + onCancel", noteKey: "demo.docsC.formVarCallbacks" },
      { label: "children (field stack)", noteKey: "demo.docsC.formVarFields" },
    ],
  },
  api: {
    props: [
      {
        name: "open",
        type: "boolean",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.formPropOpen",
      },
      {
        name: "title",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.formPropTitle",
      },
      {
        name: "submitLabel",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.formPropSubmitLabel",
      },
      {
        name: "cancelLabel",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.formPropCancelLabel",
      },
      {
        name: "onSubmit",
        type: "() => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.formPropOnSubmit",
      },
      {
        name: "onCancel",
        type: "() => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.formPropOnCancel",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.formPropChildren",
      },
      {
        name: "description",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.formPropDescription",
      },
      {
        name: "busy",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsC.formPropBusy",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.formPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsC.formInherit"],
  },
  behavior: [
    "demo.docsC.formBehDismissDuringBusy",
    "demo.docsC.formBehNativeForm",
    "demo.docsC.formBehCallbackNoEvent",
    "demo.docsC.formBehFieldsEditable",
    "demo.docsC.formBehInitialFocus",
  ],
  related: [
    { route: "feedback/modal", label: "Modal", noteKey: "demo.docsC.relModal" },
    { route: "feedback/confirm", label: "Confirm dialog", noteKey: "demo.docsC.relConfirmDialog" },
    { route: "controls/input", label: "Input", noteKey: "demo.docsC.relInput" },
    { route: "controls/select", label: "Select", noteKey: "demo.docsC.relSelect" },
  ],
} satisfies DemoDocData;

export const panelHeaderDocData = {
  componentName: "PanelHeader",
  routeKey: "layout/panel-header",
  sourcePath: "src/elements/PanelHeader/PanelHeader.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.panelWhen",
    variantGuide: [
      { label: "title only", noteKey: "demo.docsC.panelVarTitleOnly" },
      { label: "eyebrow + subtitle + leading", noteKey: "demo.docsC.panelVarSlots" },
      { label: "onClose + closeLabel", noteKey: "demo.docsC.panelVarClose" },
      { label: "className sticky top-0", noteKey: "demo.docsC.panelVarSticky" },
    ],
  },
  api: {
    props: [
      {
        name: "title",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.panelPropTitle",
      },
      {
        name: "leading",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.panelPropLeading",
      },
      {
        name: "eyebrow",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.panelPropEyebrow",
      },
      {
        name: "subtitle",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.panelPropSubtitle",
      },
      {
        name: "actions",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.panelPropActions",
      },
      {
        name: "onClose",
        type: "() => void",
        defaultValue: "—",
        noteKey: "demo.docsC.panelPropOnClose",
      },
      {
        name: "closeLabel",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.panelPropCloseLabel",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.panelPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsC.panelInherit"],
  },
  behavior: [
    "demo.docsC.panelBehCloseHook",
    "demo.docsC.panelBehParentOwnsState",
    "demo.docsC.panelBehTextWrappers",
    "demo.docsC.panelBehRightCluster",
    "demo.docsC.panelBehOpaqueSticky",
  ],
  materials: {
    summaryKey: "demo.docsC.panelMatSummary",
    items: [
      { label: "PANEL_HEADER", noteKey: "demo.docsC.panelMatShell" },
      { label: "CARD_TITLE_SM + EYEBROW", noteKey: "demo.docsC.panelMatType" },
      { label: "opaque bg-surface (no optics)", noteKey: "demo.docsC.panelMatOpaque" },
    ],
    fragments: ["PANEL_HEADER", "CARD_TITLE_SM", "EYEBROW"],
    fragmentsNoteKey: "demo.docsC.panelMatFragNote",
  },
  related: [
    { route: "controls/action-dock", label: "ActionDock", noteKey: "demo.docsC.relActionDock" },
    { route: "feedback/popover", label: "Popover", noteKey: "demo.docsC.relPopover" },
    { route: "layout/page-frame", label: "Page frame", noteKey: "demo.docsC.relPageFrame" },
  ],
} satisfies DemoDocData;

export const chipActionsDocData = {
  componentName: "CapChip, CapMoreButton, CopyButton & Snippet",
  routeKey: "data/chip-actions",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsC.chipWhen",
    variantGuide: [
      { label: "CopyButton (replaces ClickToCopy)", noteKey: "demo.docsC.chipVarCopy" },
      { label: "CapChip (+N count chip)", noteKey: "demo.docsC.chipVarCapChip" },
      { label: "CapMoreButton (list pill)", noteKey: "demo.docsC.chipVarCapMore" },
      { label: "Snippet (HTML line clamp)", noteKey: "demo.docsC.chipVarSnippet" },
    ],
  },
  behavior: [
    "demo.docsC.chipBehClickToCopyGone",
    "demo.docsC.chipBehCopyContract",
    "demo.docsC.chipBehCopyFeedback",
    "demo.docsC.chipBehCapChip",
    "demo.docsC.chipBehCapMore",
    "demo.docsC.chipBehSnippetSecurity",
    "demo.docsC.chipBehSnippetClampAndSpace",
    "demo.docsC.chipBehNoSharedApi",
  ],
  materials: {
    summaryKey: "demo.docsC.chipMatSummary",
    items: [
      { label: "OUTLINE_PILL (CopyButton pill)", noteKey: "demo.docsC.chipMatPill" },
      { label: "CHIP_OUTLINE_SM", noteKey: "demo.docsC.chipMatChipOutline" },
      { label: "META_TOGGLE vs CHIP_META_OUTLINE", noteKey: "demo.docsC.chipMatSnippetToggle" },
    ],
    fragments: ["OUTLINE_PILL", "CHIP_OUTLINE_SM", "CHIP_OUTLINE_SM_IDLE", "META_TOGGLE", "CHIP_META_OUTLINE"],
    fragmentsNoteKey: "demo.docsC.chipMatFragNote",
  },
  related: [
    { route: "controls/copy-button", label: "CopyButton", noteKey: "demo.docsC.relCopyButton" },
    { route: "feedback/cap-list", label: "CapList", noteKey: "demo.docsC.relCapList" },
    { route: "feedback/clamp-reveal", label: "ClampReveal", noteKey: "demo.docsC.relClampReveal" },
  ],
} satisfies DemoDocData;
