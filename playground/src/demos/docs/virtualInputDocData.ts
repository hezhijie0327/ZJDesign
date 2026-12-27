// Pure serializable virtual-input documentation data — Node-importable for
// agent-docs (type-only imports; zero JSX/React imports).

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const virtualKeyboardDocData: DemoDocData = {
  componentName: "VirtualKeyboard",
  routeKey: "virtual-input/virtual-keyboard",
  sourcePath: "src/keyboard/VirtualKeyboard.tsx",
  importFrom: "@hezhijie0327/zjdesign/keyboard",
  overview: {
    whenToUseKey: "demo.docsB.vkWhen",
    variantGuide: [
      { label: 'variant="full"', noteKey: "demo.docsB.vkVarFull" },
      { label: 'variant="compact"', noteKey: "demo.docsB.vkVarCompact" },
      { label: 'variant="numpad"', noteKey: "demo.docsB.vkVarNumpad" },
      { label: "mobile / <768px", noteKey: "demo.docsB.vkVarMobile" },
    ],
  },
  api: {
    props: [
      {
        name: "onReport",
        type: "(report: number[]) => void | Promise<void>",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.vkPropOnReport",
      },
      {
        name: "variant",
        type: "VirtualKeyboardVariant",
        defaultValue: '"full"',
        noteKey: "demo.docsB.vkPropVariant",
      },
      {
        name: "position",
        type: "DragPos | null",
        defaultValue: "undefined",
        noteKey: "demo.docsB.vkPropPosition",
      },
      {
        name: "onPositionChange",
        type: "(pos: DragPos) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsB.vkPropOnPosChange",
      },
      {
        name: "labels",
        type: "VirtualKeyboardLabels",
        defaultValue: "undefined",
        noteKey: "demo.docsB.vkPropLabels",
      },
      {
        name: "topClearance",
        type: "number",
        defaultValue: "64",
        noteKey: "demo.docsB.vkPropTopClearance",
      },
      {
        name: "isMac",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsB.vkPropIsMac",
      },
      {
        name: "onClose",
        type: "() => void",
        defaultValue: "undefined",
        noteKey: "demo.docsB.vkPropOnClose",
      },
      {
        name: "closing",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsB.vkPropClosing",
      },
    ],
    types: [
      { name: "VirtualKeyboardVariant", definition: '"full" | "compact" | "numpad"' },
      { name: "VirtualKeyboardLabels", definition: "{ title?: string; close?: string }" },
      { name: "DragPos", definition: "{ x: number; y: number }" },
    ],
    inheritanceKeys: ["demo.docsB.vkInheritNote"],
  },
  behavior: [
    "demo.docsB.vkBehHid8",
    "demo.docsB.vkBehRelease",
    "demo.docsB.vkBehMobileSheet",
    "demo.docsB.vkBehPlacement",
    "demo.docsB.vkBehDragInertia",
    "demo.docsB.vkBehEscLatch",
    "demo.docsB.vkBehLatchMachine",
    "demo.docsB.vkBehRovingKeys",
    "demo.docsB.vkBehDesktopTray",
    "demo.docsB.vkBehLayoutSpace",
  ],
  materials: {
    summaryKey: "demo.docsB.vkMatSummary",
    items: [
      { label: "GLASS_STRONG", noteKey: "demo.docsB.vkMatGlass" },
      { label: "SHEET", noteKey: "demo.docsB.vkMatSheet" },
      { label: "EYEBROW", noteKey: "demo.docsB.vkMatEyebrow" },
    ],
    fragments: ["GLASS_STRONG", "SHEET", "EYEBROW"],
    fragmentsNoteKey: "demo.docsB.vkMatFrag",
  },
  related: [
    { route: "virtual-input/keycap", label: "Keycap", noteKey: "demo.docsB.vkRelKeycap" },
    { route: "virtual-input/touchpad", label: "Touchpad", noteKey: "demo.docsB.vkRelTouchpad" },
    {
      route: "virtual-input/floating-touchpad",
      label: "FloatingTouchpad",
      noteKey: "demo.docsB.vkRelFloatingTouchpad",
    },
    { route: "controls/kbd", label: "Kbd", noteKey: "demo.docsB.vkRelKbd" },
  ],
};

export const keycapDocData: DemoDocData = {
  componentName: "Keycap",
  routeKey: "virtual-input/keycap",
  sourcePath: "src/keyboard/Keycap.tsx",
  importFrom: "@hezhijie0327/zjdesign/keyboard",
  overview: {
    whenToUseKey: "demo.docsB.kcWhen",
    variantGuide: [
      { label: "dual legends", noteKey: "demo.docsB.kcVarLegends" },
      { label: "board.pressed", noteKey: "demo.docsB.kcVarHeld" },
      { label: "isMac / isMobile", noteKey: "demo.docsB.kcVarMac" },
    ],
  },
  api: {
    props: [
      { name: "k", type: "VKey", defaultValue: "—", required: true, noteKey: "demo.docsB.kcPropK" },
      { name: "board", type: "KeycapBoard", defaultValue: "—", required: true, noteKey: "demo.docsB.kcPropBoard" },
      { name: "extraClass", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.kcPropExtraClass" },
      { name: "fullHeight", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsB.kcPropFullHeight" },
      { name: "skipWidth", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsB.kcPropSkipWidth" },
      { name: "grow", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsB.kcPropGrow" },
      { name: "tabIndex", type: "number", defaultValue: "undefined", noteKey: "demo.docsB.kcPropTabIndex" },
      { name: "onFocus", type: "() => void", defaultValue: "undefined", noteKey: "demo.docsB.kcPropOnFocus" },
      {
        name: "ref",
        type: "Ref<HTMLButtonElement>",
        defaultValue: "undefined",
        noteKey: "demo.docsB.kcPropRef",
      },
    ],
    types: [
      {
        name: "VKey",
        definition:
          "{ code: string; label: string; width?: number; shift?: string; shifted?: boolean; layer?: MobileLayer; icon?: LucideIcon }",
      },
      {
        name: "KeycapBoard",
        definition:
          "{ isMac: boolean; isMobile: boolean; pressed: Set<string>; capsOn: boolean; upperActive: boolean; onPress: (key: VKey) => void; onRelease: (key: VKey) => void }",
      },
    ],
    inheritanceKeys: ["demo.docsB.kcInheritRef"],
  },
  behavior: [
    "demo.docsB.kcBehDom",
    "demo.docsB.kcBehHeld",
    "demo.docsB.kcBehChannel",
    "demo.docsB.kcBehPointer",
    "demo.docsB.kcBehKeyboard",
    "demo.docsB.kcBehLegendsK",
  ],
  related: [
    { route: "virtual-input/virtual-keyboard", label: "VirtualKeyboard", noteKey: "demo.docsB.kcRelKeyboard" },
    { route: "controls/kbd", label: "Kbd", noteKey: "demo.docsB.kcRelKbd" },
    { route: "controls/button", label: "Button", noteKey: "demo.docsB.kcRelButton" },
  ],
};

export const touchpadDocData: DemoDocData = {
  componentName: "Touchpad",
  routeKey: "virtual-input/touchpad",
  sourcePath: "src/touchpad/Touchpad.tsx",
  importFrom: "@hezhijie0327/zjdesign/touchpad",
  overview: {
    whenToUseKey: "demo.docsB.tpadWhen",
    variantGuide: [
      { label: "bare={false} GLASS", noteKey: "demo.docsB.tpadVarGlass" },
      { label: "bare={true}", noteKey: "demo.docsB.tpadVarBare" },
      { label: "clickBar", noteKey: "demo.docsB.tpadVarClickBar" },
    ],
  },
  api: {
    props: [
      {
        name: "onMouse",
        type: "(event: TouchpadEvent) => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.tpadPropOnMouse",
      },
      { name: "labels", type: "TouchpadLabels", defaultValue: "undefined", noteKey: "demo.docsB.tpadPropLabels" },
      { name: "wheelInterval", type: "number", defaultValue: "50", noteKey: "demo.docsB.tpadPropWheelInterval" },
      { name: "wheelDirection", type: "number", defaultValue: "1", noteKey: "demo.docsB.tpadPropWheelDirection" },
      { name: "clickBar", type: "boolean", defaultValue: "true", noteKey: "demo.docsB.tpadPropClickBar" },
      { name: "bare", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.tpadPropBare" },
    ],
    types: [
      {
        name: "TouchpadEvent",
        definition:
          '{ type: "move"; dx: number; dy: number } | { type: "button"; button: 0 | 1 | 2; down: boolean } | { type: "wheel"; deltaY: number }',
      },
      { name: "TouchpadLabels", definition: "{ title?: string; leftClick?: string; rightClick?: string }" },
      {
        name: "TOUCHPAD_THRESHOLDS",
        definition: "{ TAP: 8; DRAG: 10; VELOCITY: 0.3; LONG_PRESS: 800 } (as const, from ./touchpad)",
      },
    ],
    inheritanceKeys: ["demo.docsB.tpadInheritClass"],
  },
  behavior: [
    "demo.docsB.tpadBehEvents",
    "demo.docsB.tpadBehThresholds",
    "demo.docsB.tpadBehTapDrag",
    "demo.docsB.tpadBehLongPress",
    "demo.docsB.tpadBehWheel",
    "demo.docsB.tpadBehDomKeys",
  ],
  materials: {
    summaryKey: "demo.docsB.tpadMatSummary",
    items: [
      { label: "GLASS", noteKey: "demo.docsB.tpadMatGlass" },
      { label: "bare={true} tray", noteKey: "demo.docsB.tpadMatBare" },
    ],
    fragments: ["GLASS"],
    fragmentsNoteKey: "demo.docsB.tpadMatFrag",
  },
  related: [
    { route: "virtual-input/virtual-keyboard", label: "VirtualKeyboard", noteKey: "demo.docsB.tpadRelKeyboard" },
    { route: "virtual-input/floating-touchpad", label: "FloatingTouchpad", noteKey: "demo.docsB.tpadRelFloating" },
    { route: "virtual-input/keycap", label: "Keycap", noteKey: "demo.docsB.tpadRelKeycap" },
  ],
};
