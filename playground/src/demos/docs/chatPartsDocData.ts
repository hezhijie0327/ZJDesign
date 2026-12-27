// Pure serializable documentation data for ai/chat-parts.
// Components export from @hezhijie0327/zjdesign/chat even though route group is ai.
// Type-only imports only — Node-importable and JSON-serializable.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const chatPartsDocData = {
  componentName: "ComposerShell",
  routeKey: "ai/chat-parts",
  sourcePath: "src/chat/ComposerShell.tsx",
  importFrom: "@hezhijie0327/zjdesign/chat",
  overview: {
    whenToUseKey: "demo.docsC.chatPWhen",
    variantGuide: [
      { label: "ComposerShell (layout + optional form)", noteKey: "demo.docsC.chatPVarShell" },
      { label: "SendButton (send/stop/split capsule)", noteKey: "demo.docsC.chatPVarSend" },
      { label: "Bubble (placement × tone)", noteKey: "demo.docsC.chatPVarBubble" },
      { label: "ChatHeader (on ai/chat-bits canonical)", noteKey: "demo.docsC.chatPVarHeader" },
    ],
  },
  api: {
    props: [
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.csPropChildren",
      },
      {
        name: "onSubmit",
        type: "() => void",
        defaultValue: "—",
        noteKey: "demo.docsC.csPropOnSubmit",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsC.csPropDisabled",
      },
      {
        name: "invalid",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsC.csPropInvalid",
      },
      {
        name: "error",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.csPropError",
      },
      {
        name: "header",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.csPropHeader",
      },
      {
        name: "above",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.csPropAbove",
      },
      {
        name: "toolbar",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.csPropToolbar",
      },
      {
        name: "status",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.csPropStatus",
      },
      {
        name: "actions",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.csPropActions",
      },
      {
        name: "footer",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.csPropFooter",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsC.csPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsC.csInherit"],
  },
  behavior: [
    "demo.docsC.csBehFormVsDiv",
    "demo.docsC.csBehFooterOverrideAll",
    "demo.docsC.csBehDisabledScope",
    "demo.docsC.csBehAboveOutsideForm",
    "demo.docsC.csBehBottomRowWrap",
    "demo.docsC.sbBehThreeBranches",
    "demo.docsC.sbBehBusyBeatsDisabled",
    "demo.docsC.sbBehChevronEnabledWhenDisabled",
    "demo.docsC.sbBehSendKeyControlled",
    "demo.docsC.sbBehSendKeyStorage",
    "demo.docsC.sbBehNoKeyHandling",
    "demo.docsC.sbBehStampsAndStopTone",
    "demo.docsC.bubBehCornerRule",
    "demo.docsC.bubBehToneStyles",
    "demo.docsC.bubBehPureContent",
    "demo.docsC.chatHeaderBehCanonicalHome",
    "demo.docsC.chatAttachBehSummary",
  ],
  materials: {
    summaryKey: "demo.docsC.chatPMatSummary",
    items: [
      { label: "SEND_BTN_STOP", noteKey: "demo.docsC.chatPMatStop" },
      { label: "ink-stamp on enabled split capsule (CSS class)", noteKey: "demo.docsC.chatPMatInk" },
      { label: "BUBBLE family fragments", noteKey: "demo.docsC.chatPMatBubble" },
    ],
    fragments: [
      "SEND_BTN_STOP",
      "BUBBLE",
      "BUBBLE_ACCENT",
      "BUBBLE_END",
      "BUBBLE_NEUTRAL",
      "BUBBLE_PAPER",
      "BUBBLE_START",
    ],
    fragmentsNoteKey: "demo.docsC.chatPMatFragNote",
  },
  related: [
    { route: "ai/chat-spine", label: "Chat spine", noteKey: "demo.docsC.relChatSpine" },
    { route: "ai/chat-bits", label: "LoadingDots & ChatHeader", noteKey: "demo.docsC.relChatBits" },
    { route: "controls/search-box", label: "SearchBox", noteKey: "demo.docsC.relSearchBox" },
  ],
} satisfies DemoDocData;
