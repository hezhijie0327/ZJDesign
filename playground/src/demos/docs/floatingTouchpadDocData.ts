// Pure serializable FloatingTouchpad documentation data — Node-importable for
// agent-docs (type-only imports; zero JSX/React imports).

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const floatingTouchpadDocData: DemoDocData = {
  componentName: "FloatingTouchpad",
  routeKey: "virtual-input/floating-touchpad",
  sourcePath: "src/touchpad/FloatingTouchpad.tsx",
  importFrom: "@hezhijie0327/zjdesign/touchpad",
  overview: {
    whenToUseKey: "demo.docsB.ftWhen",
    variantGuide: [
      { label: "one fixed window", noteKey: "demo.docsB.ftVarWindow" },
      { label: "Touchpad bare inside", noteKey: "demo.docsB.ftVarBare" },
      { label: "closeOnEscape opt-in", noteKey: "demo.docsB.ftVarEscape" },
    ],
  },
  api: {
    props: [
      {
        name: "onMouse",
        type: "(event: TouchpadEvent) => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.ftPropOnMouse",
      },
      { name: "position", type: "DragPos | null", defaultValue: "undefined", noteKey: "demo.docsB.ftPropPosition" },
      {
        name: "onPositionChange",
        type: "(pos: DragPos) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsB.ftPropOnPositionChange",
      },
      {
        name: "labels",
        type: "FloatingTouchpadLabels",
        defaultValue: "undefined",
        noteKey: "demo.docsB.ftPropLabels",
      },
      { name: "topClearance", type: "number", defaultValue: "64", noteKey: "demo.docsB.ftPropTopClearance" },
      { name: "onClose", type: "() => void", defaultValue: "undefined", noteKey: "demo.docsB.ftPropOnClose" },
      { name: "wheelDirection", type: "number", defaultValue: "undefined", noteKey: "demo.docsB.ftPropWheelDirection" },
      { name: "wheelInterval", type: "number", defaultValue: "undefined", noteKey: "demo.docsB.ftPropWheelInterval" },
      { name: "closing", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.ftPropClosing" },
      {
        name: "closeOnEscape",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsB.ftPropCloseOnEscape",
      },
    ],
    types: [
      { name: "FloatingTouchpadLabels", definition: "{ title?: string; close?: string }" },
      { name: "DragPos", definition: "{ x: number; y: number }" },
      {
        name: "TouchpadEvent",
        definition:
          '{ type: "move"; dx: number; dy: number } | { type: "button"; button: 0 | 1 | 2; down: boolean } | { type: "wheel"; deltaY: number }',
      },
    ],
    inheritanceKeys: ["demo.docsB.ftInheritNoClass"],
  },
  behavior: [
    "demo.docsB.ftBehHostExit",
    "demo.docsB.ftBehPlacement",
    "demo.docsB.ftBehEscapeClose",
    "demo.docsB.ftBehDomInner",
    "demo.docsB.ftBehEventsHost",
  ],
  materials: {
    summaryKey: "demo.docsB.ftMatSummary",
    items: [
      { label: "GLASS_STRONG", noteKey: "demo.docsB.ftMatGlass" },
      { label: "EYEBROW", noteKey: "demo.docsB.ftMatEyebrow" },
    ],
    fragments: ["GLASS_STRONG", "EYEBROW"],
    fragmentsNoteKey: "demo.docsB.ftMatFrag",
  },
  related: [
    { route: "virtual-input/touchpad", label: "Touchpad", noteKey: "demo.docsB.ftRelTouchpad" },
    { route: "virtual-input/virtual-keyboard", label: "VirtualKeyboard", noteKey: "demo.docsB.ftRelKeyboard" },
    { route: "virtual-input/keycap", label: "Keycap", noteKey: "demo.docsB.ftRelKeycap" },
  ],
};
