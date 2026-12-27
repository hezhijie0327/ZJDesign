// Pure serializable Button documentation data — Node-importable for the
// agent-docs generator (type-only imports; zero JSX or React runtime imports).

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const buttonDocData: DemoDocData = {
  componentName: "Button",
  routeKey: "controls/button",
  sourcePath: "src/atoms/Button/Button.tsx",
  importFrom: "@hezhijie0327/zjdesign",

  overview: {
    whenToUseKey: "demo.actions.buttonDocWhen",
    variantGuide: [
      { label: "primary", noteKey: "demo.actions.buttonDocVarPrimary" },
      { label: "outline", noteKey: "demo.actions.buttonDocVarOutline" },
      { label: "ghost", noteKey: "demo.actions.buttonDocVarGhost" },
      { label: "danger", noteKey: "demo.actions.buttonDocVarDanger" },
      { label: "field", noteKey: "demo.actions.buttonDocVarField" },
      { label: "bare", noteKey: "demo.actions.buttonDocVarBare" },
    ],
  },

  api: {
    props: [
      {
        name: "variant",
        type: "ButtonVariant",
        typeDetail: '"primary" | "outline" | "ghost" | "danger" | "bare" | "field"',
        defaultValue: '"outline"',
        noteKey: "demo.actions.buttonDocPropVariant",
      },
      {
        name: "size",
        type: "ButtonSize",
        typeDetail: '"md" | "sm" | "xs"',
        defaultValue: '"md"',
        noteKey: "demo.actions.buttonDocPropSize",
      },
    ],
    types: [
      {
        name: "ButtonVariant",
        definition: '"primary" | "outline" | "ghost" | "danger" | "bare" | "field"',
      },
      { name: "ButtonSize", definition: '"md" | "sm" | "xs"' },
    ],
    inheritanceKeys: [
      "demo.actions.buttonDocInheritNative",
      "demo.actions.buttonDocInheritType",
      "demo.actions.buttonDocInheritChildren",
      "demo.actions.buttonDocInheritClass",
    ],
  },

  behavior: [
    "demo.actions.buttonDocBehBare",
    "demo.actions.buttonDocBehField",
    "demo.actions.buttonDocBehSheen",
    "demo.actions.buttonDocBehDisabled",
    "demo.actions.buttonDocBehSizeField",
  ],

  materials: {
    summaryKey: "demo.actions.buttonDocMatSummary",
    items: [
      { label: "primary", noteKey: "demo.actions.buttonDocMatPrimaryNote" },
      { label: "outline", noteKey: "demo.actions.buttonDocMatOutlineNote" },
      { label: "ghost", noteKey: "demo.actions.buttonDocMatGhostNote" },
      { label: "danger", noteKey: "demo.actions.buttonDocMatDangerNote" },
      { label: "field", noteKey: "demo.actions.buttonDocMatFieldNote" },
      { label: "bare", noteKey: "demo.actions.buttonDocMatBareNote" },
      { label: "chromatic vs mechanical", noteKey: "demo.actions.buttonDocMatMotionNote" },
    ],
    fragments: ["BTN_PRIMARY", "BTN_OUTLINE", "BTN_GHOST", "BTN_DANGER", "INPUT", "PRESS"],
    fragmentsNoteKey: "demo.actions.buttonDocMatFragmentNote",
  },

  related: [
    { route: "controls/icon-button", label: "IconButton", noteKey: "demo.actions.buttonDocRelIconButton" },
    { route: "controls/segmented", label: "Segmented", noteKey: "demo.actions.buttonDocRelSegmented" },
    { route: "controls/dropdown", label: "Dropdown", noteKey: "demo.actions.buttonDocRelDropdown" },
    { route: "controls/copy-button", label: "CopyButton", noteKey: "demo.actions.buttonDocRelCopyButton" },
  ],
};
