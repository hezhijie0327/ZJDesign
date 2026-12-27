// Pure serializable DemoDoc payloads — type-only imports only; Node-importable
// with zero JSX or React runtime imports. Generated copy keys live in demo.docsA.*.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const editorChromeDocData: DemoDocData = {
  componentName: "TipTapToolbar",
  routeKey: "markdown/editor-chrome",
  sourcePath: "src/editor/tiptap/TipTapToolbar.tsx",
  importFrom: "@hezhijie0327/zjdesign/editor",
  overview: {
    whenToUseKey: "demo.docsA.edWhen",
    variantGuide: [
      {
        label: "TipTapToolbar",
        noteKey: "demo.docsA.edVarToolbar",
      },
      {
        label: "TipTapBubbleMenu",
        noteKey: "demo.docsA.edVarBubble",
      },
      {
        label: "TipTapMentionMenu + MentionMenu",
        noteKey: "demo.docsA.edVarMention",
      },
      {
        label: "TipTapSlashMenu",
        noteKey: "demo.docsA.edVarSlash",
      },
    ],
  },
  api: {
    props: [
      {
        name: "editor",
        type: "Editor",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.edPropEditor",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.edPropClassName",
      },
    ],
    types: [
      {
        name: "TipTapToolbarProps",
        definition: "{ editor: Editor; className?: string }",
      },
      {
        name: "TipTapBubbleMenuProps",
        definition: "{ editor: Editor } — TipTapBubbleMenu has NO className prop in its public interface",
      },
      {
        name: "TipTapMentionMenuProps",
        definition: "{ editor: Editor; people: readonly string[] }",
      },
      {
        name: "TipTapSlashMenuProps",
        definition: "{ editor: Editor }",
      },
      {
        name: "MentionMenuOptions",
        definition: "{ people: readonly string[] } — passed via MentionMenu.configure({ people })",
      },
    ],
    inheritanceKeys: ["demo.docsA.edInhSameInstance", "demo.docsA.edInhEditorPropsNote", "demo.docsA.edInhLazyNote"],
  },
  behavior: [
    "demo.docsA.edBehToolbarState",
    "demo.docsA.edBehBubbleShow",
    "demo.docsA.edBehMentionSlashState",
    "demo.docsA.edBehSlashLabels",
    "demo.docsA.edBehTipTapEditorInternal",
  ],
  materials: {
    summaryKey: "demo.docsA.edMatSummary",
    items: [
      {
        label: "TipTapToolbar (bg-surface bar)",
        noteKey: "demo.docsA.edMatBar",
      },
      {
        label: "MENU / MENU_ROW (floating menus)",
        noteKey: "demo.docsA.edMatMenu",
      },
      {
        label: "TOOLBAR_DIVIDER",
        noteKey: "demo.docsA.edMatDivider",
      },
    ],
    fragments: ["MENU", "MENU_ROW", "SCROLLBAR_NONE", "TOOLBAR_DIVIDER"],
    fragmentsNoteKey: "demo.docsA.edMatNote",
  },
  related: [
    {
      route: "markdown/tiptap-editor",
      label: "TipTapEditor",
      noteKey: "demo.docsA.edRelEditor",
    },
    {
      route: "markdown/markdown",
      label: "Markdown",
      noteKey: "demo.docsA.edRelMarkdown",
    },
    {
      route: "markdown/block-islands",
      label: "Markdown blocks & islands",
      noteKey: "demo.docsA.edRelIslands",
    },
  ],
};
