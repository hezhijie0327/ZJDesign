// Pure serializable editor documentation data — Node-importable for agent-docs
// (type-only imports; zero JSX/React runtime imports).

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const tipTapEditorDocData: DemoDocData = {
  componentName: "TipTapEditor",
  routeKey: "markdown/tiptap-editor",
  sourcePath: "src/editor/tiptap/TipTapEditor.tsx",
  importFrom: "@hezhijie0327/zjdesign/editor",
  overview: {
    whenToUseKey: "demo.docsB.tteWhen",
    variantGuide: [
      { label: 'format="markdown"', noteKey: "demo.docsB.tteVarMd" },
      { label: 'format="text"', noteKey: "demo.docsB.tteVarText" },
      { label: "singleLine", noteKey: "demo.docsB.tteVarSingle" },
      { label: "mentionPeople", noteKey: "demo.docsB.tteVarMention" },
      { label: "CodeLanguageSelect", noteKey: "demo.docsB.tteVarLangSelect" },
    ],
  },
  api: {
    props: [
      { name: "value", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.ttePropValue" },
      {
        name: "onChange",
        type: "(value: string) => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.ttePropOnChange",
      },
      { name: "label", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.ttePropLabel" },
      {
        name: "format",
        type: '"markdown" | "text"',
        defaultValue: '"markdown"',
        noteKey: "demo.docsB.ttePropFormat",
      },
      { name: "singleLine", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.ttePropSingleLine" },
      { name: "toolbar", type: "boolean", defaultValue: "true", noteKey: "demo.docsB.ttePropToolbar" },
      { name: "placeholder", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.ttePropPlaceholder" },
      {
        name: "mentionPeople",
        type: "readonly string[]",
        defaultValue: "undefined",
        noteKey: "demo.docsB.ttePropMentionPeople",
      },
      { name: "disabled", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.ttePropDisabled" },
      { name: "autoFocus", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.ttePropAutoFocus" },
      { name: "minHeight", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.ttePropMinHeight" },
      { name: "maxHeight", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.ttePropMaxHeight" },
      { name: "ghostText", type: "string | null", defaultValue: "null", noteKey: "demo.docsB.ttePropGhostText" },
      { name: "compact", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.ttePropCompact" },
      {
        name: "toolbarClassName",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsB.ttePropToolbarClass",
      },
      {
        name: "editableRef",
        type: "Ref<HTMLDivElement>",
        defaultValue: "undefined",
        noteKey: "demo.docsB.ttePropEditableRef",
      },
    ],
    types: [
      {
        name: "CodeLanguageSelectProps",
        definition:
          "{ value: string; onValueChange: (value: string) => void; className?: string; label?: string; disabled?: boolean }",
      },
    ],
    inheritanceKeys: ["demo.docsB.tteInheritClass", "demo.docsB.tteInheritProps", "demo.docsB.tteInheritKeys"],
  },
  behavior: [
    "demo.docsB.tteBehPlainDoc",
    "demo.docsB.tteBehBridge",
    "demo.docsB.tteBehRebuild",
    "demo.docsB.tteBehGhostDetail",
    "demo.docsB.tteBehI18nIme",
    "demo.docsB.tteBehLangSelect",
  ],
  materials: {
    summaryKey: "demo.docsB.tteMatSummary",
    items: [{ label: "INPUT / INPUT_FOCUS_WITHIN", noteKey: "demo.docsB.tteMatInput" }],
    fragments: ["INPUT", "INPUT_FOCUS_WITHIN"],
    fragmentsNoteKey: "demo.docsB.tteMatFrag",
  },
  related: [
    { route: "controls/search-box", label: "SearchBox", noteKey: "demo.docsB.tteRelSearchBox" },
    { route: "feedback/inline-edit", label: "InlineEdit", noteKey: "demo.docsB.tteRelInlineEdit" },
    { route: "markdown/editor-chrome", label: "Editor chrome & palettes", noteKey: "demo.docsB.tteRelEditorChrome" },
    { route: "markdown/prose", label: "Prose", noteKey: "demo.docsB.tteRelProse" },
  ],
};
