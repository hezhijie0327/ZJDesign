// Pure serializable Switch documentation data — Node-importable for the
// agent-docs generator (type-only imports; zero JSX or React runtime imports).

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const switchDocData: DemoDocData = {
  componentName: "Switch",
  routeKey: "controls/switch",
  sourcePath: "src/elements/Switch/Switch.tsx",
  importFrom: "@hezhijie0327/zjdesign",

  overview: {
    whenToUseKey: "demo.actions.switchDocWhen",
    variantGuide: [
      { label: "checked", noteKey: "demo.actions.switchDocConceptChecked" },
      { label: "onChange(next)", noteKey: "demo.actions.switchDocConceptOnChange" },
      { label: "label", noteKey: "demo.actions.switchDocConceptLabel" },
      { label: "disabled", noteKey: "demo.actions.switchDocConceptDisabled" },
    ],
  },

  api: {
    props: [
      {
        name: "checked",
        type: "boolean",
        defaultValue: "—",
        required: true,
        noteKey: "demo.actions.switchDocPropChecked",
      },
      {
        name: "onChange",
        type: "(checked: boolean) => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.actions.switchDocPropOnChange",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.actions.switchDocPropLabel",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "undefined",
        required: false,
        noteKey: "demo.actions.switchDocPropDisabled",
      },
    ],
    inheritanceKeys: [
      "demo.actions.switchDocInheritNative",
      "demo.actions.switchDocInheritRef",
      "demo.actions.switchDocInheritStyle",
      "demo.actions.switchDocInheritClass",
    ],
  },

  behavior: [
    "demo.actions.switchDocBehRole",
    "demo.actions.switchDocBehSpace",
    "demo.actions.switchDocBehRtl",
    "demo.actions.switchDocBehSpringStop",
    "demo.actions.switchDocBehStoneThumb",
    "demo.actions.switchDocBehStaticTrack",
    "demo.actions.switchDocBehScaleOnly",
  ],

  materials: {
    summaryKey: "demo.actions.switchDocMatSummary",
    items: [
      { label: "on track · ink-stamp", noteKey: "demo.actions.switchDocMatTrackOn" },
      { label: "off track · recessed", noteKey: "demo.actions.switchDocMatTrackOff" },
      { label: "knob · bg-switch-thumb", noteKey: "demo.actions.switchDocMatKnobNote" },
      { label: "carrier · Button bare", noteKey: "demo.actions.switchDocMatCarrierNote" },
    ],
    fragments: ["SWITCH_TRACK", "SWITCH_THUMB"],
    fragmentsNoteKey: "demo.actions.switchDocMatFragmentNote",
  },

  related: [
    { route: "controls/checkbox", label: "Checkbox", noteKey: "demo.actions.switchDocRelCheckbox" },
    { route: "controls/segmented", label: "Segmented", noteKey: "demo.actions.switchDocRelSegmented" },
    { route: "controls/select", label: "Select", noteKey: "demo.actions.switchDocRelSelect" },
    { route: "controls/button", label: "Button", noteKey: "demo.actions.switchDocRelButton" },
  ],
};
