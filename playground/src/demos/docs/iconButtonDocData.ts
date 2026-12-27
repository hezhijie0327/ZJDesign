// Pure serializable IconButton documentation data — safe to import in Node
// (agent-docs generator) with zero JSX/React runtime imports. Prose fields are
// StringKey values resolved against EN/ZH catalogs; type/default literals are data.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const iconButtonDocData: DemoDocData = {
  componentName: "IconButton",
  routeKey: "controls/icon-button",
  sourcePath: "src/atoms/IconButton/IconButton.tsx",
  importFrom: "@hezhijie0327/zjdesign",

  overview: {
    whenToUseKey: "demo.actions.iconButtonDocWhen",
    variantGuide: [
      { label: "ghost", noteKey: "demo.actions.iconButtonDocVarGhost" },
      { label: "primary", noteKey: "demo.actions.iconButtonDocVarPrimary" },
      { label: "glass", noteKey: "demo.actions.iconButtonDocVarGlass" },
      { label: "bare", noteKey: "demo.actions.iconButtonDocVarBare" },
    ],
  },

  api: {
    props: [
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.actions.iconButtonDocPropLabel",
      },
      {
        name: "variant",
        type: "IconButtonVariant",
        typeDetail: '"ghost" | "primary" | "glass" | "bare"',
        defaultValue: '"ghost"',
        noteKey: "demo.actions.iconButtonDocPropVariant",
      },
      {
        name: "size",
        type: "IconButtonSize",
        typeDetail: '"md" | "sm" | "xs"',
        defaultValue: '"md"',
        noteKey: "demo.actions.iconButtonDocPropSize",
      },
      {
        name: "shape",
        type: '"round" | "square"',
        defaultValue: '"round"',
        noteKey: "demo.actions.iconButtonDocPropShape",
      },
      {
        name: "active",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.actions.iconButtonDocPropActive",
      },
      {
        name: "expanded",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.actions.iconButtonDocPropExpanded",
      },
      {
        name: "dot",
        type: "IconButtonDotTone",
        typeDetail: '"accent" | "ok" | "danger"',
        defaultValue: "undefined",
        noteKey: "demo.actions.iconButtonDocPropDot",
      },
      {
        name: "dotPulse",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.actions.iconButtonDocPropDotPulse",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.actions.iconButtonDocPropDisabled",
      },
    ],
    types: [
      { name: "IconButtonVariant", definition: '"ghost" | "primary" | "glass" | "bare"' },
      { name: "IconButtonSize", definition: '"md" | "sm" | "xs"' },
      { name: "IconButtonDotTone", definition: '"accent" | "ok" | "danger"' },
    ],
    inheritanceKeys: [
      "demo.actions.iconButtonDocInheritNative",
      "demo.actions.iconButtonDocInheritType",
      "demo.actions.iconButtonDocInheritChildrenClass",
      "demo.actions.iconButtonDocInheritPointer",
    ],
  },

  behavior: [
    "demo.actions.iconButtonDocBehLabelTitle",
    "demo.actions.iconButtonDocBehToggleTrigger",
    "demo.actions.iconButtonDocBehActiveTint",
    "demo.actions.iconButtonDocBehDecorativeDot",
    "demo.actions.iconButtonDocBehFocusableDisabled",
  ],

  materials: {
    summaryKey: "demo.actions.iconButtonDocMatSummary",
    items: [
      { label: "ghost · ICON_BTN", noteKey: "demo.actions.iconButtonDocMatGhostNote" },
      { label: "primary · ink-stamp", noteKey: "demo.actions.iconButtonDocMatPrimaryNote" },
      { label: "glass · glass-disc-sheen", noteKey: "demo.actions.iconButtonDocMatGlassNote" },
      { label: "usePointerSheen", noteKey: "demo.actions.iconButtonDocMatObserverNote" },
      { label: "motion & print", noteKey: "demo.actions.iconButtonDocMatReducedNote" },
    ],
    fragments: ["ICON_BTN", "ICON_BTN_SQUARE", "ICON_BTN_PRIMARY", "GLASS_ICON_BTN", "PRESS"],
    fragmentsNoteKey: "demo.actions.iconButtonDocMatFragmentNote",
  },

  related: [
    { route: "controls/button", label: "Button", noteKey: "demo.actions.iconButtonDocRelButton" },
    { route: "controls/dropdown", label: "Dropdown", noteKey: "demo.actions.iconButtonDocRelDropdown" },
    { route: "controls/tooltip", label: "Tooltip", noteKey: "demo.actions.iconButtonDocRelTooltip" },
    { route: "controls/segmented", label: "Segmented", noteKey: "demo.actions.iconButtonDocRelSegmented" },
    { route: "controls/copy-button", label: "CopyButton", noteKey: "demo.actions.iconButtonDocRelCopyButton" },
  ],
};
