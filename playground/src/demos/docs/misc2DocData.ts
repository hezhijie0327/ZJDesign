// Pure serializable DemoDoc payloads — type-only imports only; Node-importable
// with zero JSX or React runtime imports. Generated copy keys live in demo.docsA.*.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const comboboxDocData: DemoDocData = {
  componentName: "Combobox",
  routeKey: "controls/auto-complete",
  sourcePath: "src/elements/Combobox/Combobox.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.comboWhen",
    variantGuide: [
      {
        label: "suggestions(query)",
        noteKey: "demo.docsA.comboVarSugg",
      },
      {
        label: "options (static)",
        noteKey: "demo.docsA.comboVarOptions",
      },
      {
        label: "allowFreeText",
        noteKey: "demo.docsA.comboVarFree",
      },
      {
        label: "labelCache",
        noteKey: "demo.docsA.comboVarCache",
      },
    ],
  },
  api: {
    props: [
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.comboPropLabel",
      },
      {
        name: "options",
        type: "readonly ComboboxOption[]",
        defaultValue: "undefined",
        noteKey: "demo.docsA.comboPropOptions",
      },
      {
        name: "suggestions",
        type: "(query: string) => readonly ComboboxOption[]",
        defaultValue: "undefined",
        noteKey: "demo.docsA.comboPropSuggestions",
      },
      {
        name: "value",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.comboPropValue",
      },
      {
        name: "defaultValue",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.comboPropDefaultValue",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsA.comboPropOnValueChange",
      },
      {
        name: "allowFreeText",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsA.comboPropAllowFreeText",
      },
      {
        name: "onPick",
        type: "(value: string) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsA.comboPropOnPick",
      },
      {
        name: "placeholder",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.comboPropPlaceholder",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsA.comboPropDisabled",
      },
      {
        name: "invalid",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsA.comboPropInvalid",
      },
      {
        name: "id",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.comboPropId",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.comboPropClassName",
      },
    ],
    types: [
      {
        name: "ComboboxOption",
        definition:
          "{ value: string; label: ReactNode } — committed value is option.value while input display uses string label from labelCache when available",
      },
    ],
    inheritanceKeys: ["demo.docsA.comboInhNativeInput", "demo.docsA.comboInhPopover"],
  },
  behavior: ["demo.docsA.comboBehKeyboard", "demo.docsA.comboBehAriaExpanded", "demo.docsA.comboBehFreeBlur"],
  materials: {
    summaryKey: "demo.docsA.comboMatSummary",
    items: [
      {
        label: "INPUT / INPUT_IDLE / INPUT_INVALID",
        noteKey: "demo.docsA.comboMatInput",
      },
      {
        label: "MENU_ROW",
        noteKey: "demo.docsA.comboMatRow",
      },
    ],
    fragments: ["INPUT", "INPUT_IDLE", "INPUT_INVALID", "MENU_ROW"],
    fragmentsNoteKey: "demo.docsA.comboMatNote",
  },
  related: [
    {
      route: "controls/combobox",
      label: "Combobox",
      noteKey: "demo.docsA.comboRelCombobox",
    },
    {
      route: "controls/dropdown",
      label: "Dropdown",
      noteKey: "demo.docsA.comboRelDropdown",
    },
    {
      route: "controls/search-box",
      label: "SearchBox",
      noteKey: "demo.docsA.comboRelSearch",
    },
    {
      route: "controls/select",
      label: "Select",
      noteKey: "demo.docsA.comboRelSelect",
    },
  ],
};

export const codeEditorDocData: DemoDocData = {
  componentName: "CodeEditor",
  routeKey: "controls/code-editor",
  sourcePath: "src/elements/CodeEditor/CodeEditor.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.ceWhen",
    variantGuide: [
      {
        label: "lineNumbers",
        noteKey: "demo.docsA.ceVarLine",
      },
      {
        label: "lang",
        noteKey: "demo.docsA.ceVarLang",
      },
      {
        label: "minHeight",
        noteKey: "demo.docsA.ceVarMinH",
      },
      {
        label: "value vs defaultValue",
        noteKey: "demo.docsA.ceVarCtrl",
      },
    ],
  },
  api: {
    props: [
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.cePropLabel",
      },
      {
        name: "value",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.cePropValue",
      },
      {
        name: "defaultValue",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.cePropDefaultValue",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsA.cePropOnChange",
      },
      {
        name: "lang",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.cePropLang",
      },
      {
        name: "lineNumbers",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsA.cePropLineNumbers",
      },
      {
        name: "minHeight",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.cePropMinHeight",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsA.cePropDisabled",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.cePropClassName",
      },
      {
        name: "ref",
        type: "Ref<HTMLTextAreaElement>",
        defaultValue: "undefined",
        noteKey: "demo.docsA.cePropRef",
      },
    ],
    inheritanceKeys: ["demo.docsA.ceInhNativeTextarea", "demo.docsA.ceInhTabKey"],
  },
  behavior: ["demo.docsA.ceBehScrollSync", "demo.docsA.ceBehGutterBox"],
  materials: {
    summaryKey: "demo.docsA.ceMatSummary",
    items: [
      {
        label: "CODE_CHIP",
        noteKey: "demo.docsA.ceMatChip",
      },
    ],
    fragments: ["CODE_CHIP"],
    fragmentsNoteKey: "demo.docsA.ceMatNote",
  },
  related: [
    {
      route: "controls/search-box",
      label: "SearchBox",
      noteKey: "demo.docsA.ceRelSearch",
    },
    {
      route: "controls/textarea",
      label: "Textarea",
      noteKey: "demo.docsA.ceRelTextarea",
    },
    {
      route: "markdown/block-islands",
      label: "Markdown blocks & islands",
      noteKey: "demo.docsA.ceRelCodeCard",
    },
  ],
};

export const imageSelectDocData: DemoDocData = {
  componentName: "ImageSelect",
  routeKey: "controls/image-select",
  sourcePath: "src/elements/ImageSelect/ImageSelect.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.isWhen",
    variantGuide: [
      {
        label: "options",
        noteKey: "demo.docsA.isVarOptions",
      },
      {
        label: "upload tile",
        noteKey: "demo.docsA.isVarUpload",
      },
      {
        label: "clear button",
        noteKey: "demo.docsA.isVarClear",
      },
    ],
  },
  api: {
    props: [
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.isPropLabel",
      },
      {
        name: "value",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.isPropValue",
      },
      {
        name: "defaultValue",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.isPropDefaultValue",
      },
      {
        name: "onValueChange",
        type: "(src: string | null) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsA.isPropOnValueChange",
      },
      {
        name: "options",
        type: "readonly string[]",
        defaultValue: "undefined",
        noteKey: "demo.docsA.isPropOptions",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsA.isPropDisabled",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.isPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsA.isInhImageAtom", "demo.docsA.isInhFileInput"],
  },
  behavior: ["demo.docsA.isBehRadioKeys", "demo.docsA.isBehObjectUrls"],
  related: [
    {
      route: "controls/upload",
      label: "Upload",
      noteKey: "demo.docsA.isRelUpload",
    },
    {
      route: "controls/input",
      label: "Input",
      noteKey: "demo.docsA.isRelInput",
    },
    {
      route: "atoms/image-atom",
      label: "Image & ImageGrid",
      noteKey: "demo.docsA.isRelImage",
    },
  ],
};

export const buttonGroupDocData: DemoDocData = {
  componentName: "ButtonGroup",
  routeKey: "controls/groups",
  sourcePath: "src/elements/ButtonGroup/ButtonGroup.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.bgWhen",
    variantGuide: [
      {
        label: 'variant="joined"',
        noteKey: "demo.docsA.bgVarJoined",
      },
      {
        label: 'variant="divided"',
        noteKey: "demo.docsA.bgVarDivided",
      },
      {
        label: 'variant="bare"',
        noteKey: "demo.docsA.bgVarBare",
      },
      {
        label: "joined legacy boolean",
        noteKey: "demo.docsA.bgVarLegacy",
      },
    ],
  },
  api: {
    props: [
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.bgPropChildren",
      },
      {
        name: "variant",
        type: "ButtonGroupVariant",
        typeDetail: '"joined" | "divided" | "bare"',
        defaultValue: "undefined",
        noteKey: "demo.docsA.bgPropVariant",
      },
      {
        name: "joined",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsA.bgPropJoined",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.bgPropClassName",
      },
    ],
    types: [
      {
        name: "ButtonGroupVariant",
        definition: '"joined" | "divided" | "bare"',
      },
    ],
    inheritanceKeys: ["demo.docsA.bgInhNoRole", "demo.docsA.bgInhChildSelectors"],
  },
  behavior: ["demo.docsA.bgBehResolutionOrder", "demo.docsA.bgBehDivRule"],
  materials: {
    summaryKey: "demo.docsA.bgMatSummary",
    items: [
      {
        label: "GROUP_SHELL",
        noteKey: "demo.docsA.bgMatShell",
      },
    ],
    fragments: ["GROUP_SHELL"],
    fragmentsNoteKey: "demo.docsA.bgMatNote",
  },
  related: [
    {
      route: "controls/button",
      label: "Button",
      noteKey: "demo.docsA.bgRelButton",
    },
    {
      route: "controls/icon-button",
      label: "IconButton",
      noteKey: "demo.docsA.bgRelIconBtn",
    },
    {
      route: "controls/segmented",
      label: "Segmented",
      noteKey: "demo.docsA.bgRelSegmented",
    },
  ],
};

export const carouselDocData: DemoDocData = {
  componentName: "Carousel",
  routeKey: "controls/carousel",
  sourcePath: "src/elements/Carousel/Carousel.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.carWhen",
    variantGuide: [
      {
        label: "slides",
        noteKey: "demo.docsA.carVarSlides",
      },
      {
        label: "arrows",
        noteKey: "demo.docsA.carVarArrows",
      },
      {
        label: "noArrows / short decks",
        noteKey: "demo.docsA.carVarNoArrows",
      },
    ],
  },
  api: {
    props: [
      {
        name: "slides",
        type: "readonly ReactNode[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.carPropSlides",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.carPropLabel",
      },
      {
        name: "noArrows",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsA.carPropNoArrows",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.carPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsA.carInhRoles", "demo.docsA.carInhIconsRtl"],
  },
  behavior: ["demo.docsA.carBehNearest", "demo.docsA.carBehGoToInstant", "demo.docsA.carBehCellBox"],
  materials: {
    summaryKey: "demo.docsA.carMatSummary",
    items: [
      {
        label: "SCROLLBAR_NONE",
        noteKey: "demo.docsA.carMatScroll",
      },
      {
        label: "Overlay arrow discs",
        noteKey: "demo.docsA.carMatArrows",
      },
    ],
    fragments: ["SCROLLBAR_NONE"],
    fragmentsNoteKey: "demo.docsA.carMatNote",
  },
  related: [
    {
      route: "feedback/lightbox",
      label: "Lightbox",
      noteKey: "demo.docsA.carRelLightbox",
    },
    {
      route: "data/statistic",
      label: "Statistic",
      noteKey: "demo.docsA.carRelStat",
    },
    {
      route: "navigation/tabs",
      label: "Tabs",
      noteKey: "demo.docsA.carRelTabs",
    },
  ],
};

export const serviceIconDocData: DemoDocData = {
  componentName: "ServiceIcon",
  routeKey: "data/service-icon",
  sourcePath: "src/atoms/ServiceIcon/ServiceIcon.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.svcWhen",
    variantGuide: [
      {
        label: "known services (14)",
        noteKey: "demo.docsA.svcVarKnown",
      },
      {
        label: "case-insensitive lookup",
        noteKey: "demo.docsA.svcVarCase",
      },
      {
        label: "unknown fallback",
        noteKey: "demo.docsA.svcVarUnknown",
      },
    ],
  },
  api: {
    props: [
      {
        name: "service",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.svcPropService",
      },
      {
        name: "size",
        type: "number",
        defaultValue: "18",
        noteKey: "demo.docsA.svcPropSize",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.svcPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsA.svcInhSimpleIcons", "demo.docsA.svcInhBoxRole"],
  },
  behavior: ["demo.docsA.svcInhLobeNames", "demo.docsA.svcBehShrinkZero"],
  related: [
    {
      route: "data/favicon",
      label: "Favicon",
      noteKey: "demo.docsA.svcRelFavicon",
    },
    {
      route: "atoms/badge",
      label: "Badge",
      noteKey: "demo.docsA.svcRelBadge",
    },
    {
      route: "data/list",
      label: "List",
      noteKey: "demo.docsA.svcRelList",
    },
  ],
};

export const chatHeaderDocData: DemoDocData = {
  componentName: "ChatHeader",
  routeKey: "ai/chat-bits",
  sourcePath: "src/chat/ChatHeader.tsx",
  importFrom: "@hezhijie0327/zjdesign/chat",
  overview: {
    whenToUseKey: "demo.docsA.chbitsWhen",
    variantGuide: [
      {
        label: "avatar vs icon",
        noteKey: "demo.docsA.chbitsVarLead",
      },
      {
        label: "subtitle / status",
        noteKey: "demo.docsA.chbitsVarSub",
      },
      {
        label: "actions / trailing",
        noteKey: "demo.docsA.chbitsVarActions",
      },
      {
        label: "LoadingDots",
        noteKey: "demo.docsA.chbitsVarDots",
      },
    ],
  },
  api: {
    props: [
      {
        name: "title",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.chbitsPropTitle",
      },
      {
        name: "subtitle",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.chbitsPropSubtitle",
      },
      {
        name: "status",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.chbitsPropStatus",
      },
      {
        name: "avatar",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.chbitsPropAvatar",
      },
      {
        name: "icon",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.chbitsPropIcon",
      },
      {
        name: "actions",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.chbitsPropActions",
      },
      {
        name: "trailing",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsA.chbitsPropTrailing",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.chbitsPropClassName",
      },
    ],
    types: [
      {
        name: "LoadingDotsProps (companion on this page)",
        definition:
          '{ className?: string; label?: string } — label defaults to package t("chat.loadingResponse"); exported from both main entry and ./chat',
      },
    ],
    inheritanceKeys: ["demo.docsA.chbitsInhHeaderTag", "demo.docsA.chbitsInhLoadingDots"],
  },
  behavior: ["demo.docsA.chbitsBehDelays", "demo.docsA.chbitsBehLoadingLabel", "demo.docsA.chbitsBehTruncate"],
  materials: {
    summaryKey: "demo.docsA.chbitsMatSummary",
    items: [
      {
        label: "PANEL_HEADER",
        noteKey: "demo.docsA.chbitsMatHeader",
      },
      {
        label: "CARD_TITLE_SM",
        noteKey: "demo.docsA.chbitsMatTitle",
      },
    ],
    fragments: ["CARD_TITLE_SM", "PANEL_HEADER"],
    fragmentsNoteKey: "demo.docsA.chbitsMatNote",
  },
  related: [
    {
      route: "ai/chat-kit",
      label: "ChatBot Kit",
      noteKey: "demo.docsA.chbitsRelKit",
    },
    {
      route: "ai/chat-parts",
      label: "ChatHeader, SendButton & ComposerShell",
      noteKey: "demo.docsA.chbitsRelParts",
    },
    {
      route: "controls/icon-button",
      label: "IconButton",
      noteKey: "demo.docsA.chbitsRelIconBtn",
    },
    {
      route: "atoms/spinner-skeleton",
      label: "Spinner & Skeleton",
      noteKey: "demo.docsA.chbitsRelSpinner",
    },
  ],
};

export const tabBarDocData: DemoDocData = {
  componentName: "TabBar",
  routeKey: "layout/mobile-chrome",
  sourcePath: "src/elements/TabBar/TabBar.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.mobWhen",
    variantGuide: [
      {
        label: "activeKey + onPick",
        noteKey: "demo.docsA.mobVarActive",
      },
      {
        label: "label",
        noteKey: "demo.docsA.mobVarLabel",
      },
      {
        label: "SafeArea edges",
        noteKey: "demo.docsA.mobVarSafe",
      },
    ],
  },
  api: {
    props: [
      {
        name: "items",
        type: "readonly TabBarItem[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.mobPropItems",
      },
      {
        name: "activeKey",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.mobPropActiveKey",
      },
      {
        name: "onPick",
        type: "(key: string) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsA.mobPropOnPick",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.mobPropLabel",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.mobPropClassName",
      },
    ],
    types: [
      {
        name: "TabBarItem",
        definition: "{ key: string; label: ReactNode; icon?: ReactNode }",
      },
      {
        name: "SafeAreaProps (companion on this page)",
        definition:
          '{ children: ReactNode; edges?: "top" | "bottom" | "both"; className?: string } — edges default "both"; plain div wrapper with pt-safe / pb-safe',
      },
    ],
    inheritanceKeys: ["demo.docsA.mobInhTabBarSafe", "demo.docsA.mobInhButtonCells", "demo.docsA.mobInhSafePlain"],
  },
  behavior: ["demo.docsA.mobBehPress", "demo.docsA.mobBehIconBox"],
  materials: {
    summaryKey: "demo.docsA.mobMatSummary",
    items: [
      {
        label: "GLASS",
        noteKey: "demo.docsA.mobMatGlass",
      },
      {
        label: "PRESS",
        noteKey: "demo.docsA.mobMatPress",
      },
    ],
    fragments: ["GLASS", "PRESS"],
    fragmentsNoteKey: "demo.docsA.mobMatNote",
  },
  related: [
    {
      route: "layout/back-to-top",
      label: "BackToTop",
      noteKey: "demo.docsA.mobRelBtt",
    },
    {
      route: "navigation/tabs",
      label: "Tabs",
      noteKey: "demo.docsA.mobRelTabs",
    },
    {
      route: "feedback/drawer",
      label: "Drawer",
      noteKey: "demo.docsA.mobRelDrawer",
    },
  ],
};

export const consoleShellDocData: DemoDocData = {
  componentName: "ConsoleShell",
  routeKey: "layout/console",
  sourcePath: "src/matter/ConsoleShell/ConsoleShell.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsA.conWhen",
    variantGuide: [
      {
        label: 'as="div" inside AppShell',
        noteKey: "demo.docsA.conVarAsDiv",
      },
      {
        label: 'as="main" standalone',
        noteKey: "demo.docsA.conVarAsMain",
      },
      {
        label: "responsive rail fold",
        noteKey: "demo.docsA.conVarFold",
      },
    ],
  },
  api: {
    props: [
      {
        name: "nav",
        type: "readonly SideNavItem[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.conPropNav",
      },
      {
        name: "activeId",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.conPropActiveId",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.conPropChildren",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.conPropClassName",
      },
      {
        name: "as",
        type: '"main" | "div"',
        defaultValue: '"main"',
        noteKey: "demo.docsA.conPropAs",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.conPropLabel",
      },
    ],
    types: [
      {
        name: "SideNavItem",
        definition:
          "{ id: string; label: ReactNode; icon?: ReactNode; trailing?: ReactNode; href?: string; disabled?: boolean; onClick?: () => void }",
      },
    ],
    inheritanceKeys: ["demo.docsA.conInhSideNav", "demo.docsA.conInhPageSkeleton", "demo.docsA.conInhLabelKey"],
  },
  behavior: ["demo.docsA.conBehFrameMeasure", "demo.docsA.conBehStickyRail"],
  materials: {
    summaryKey: "demo.docsA.conMatSummary",
    items: [
      {
        label: "FRAME",
        noteKey: "demo.docsA.conMatFrame",
      },
      {
        label: "CARD_FLAT (PageSkeleton)",
        noteKey: "demo.docsA.conMatFlat",
      },
    ],
    fragments: ["FRAME"],
    fragmentsNoteKey: "demo.docsA.conMatNote",
  },
  related: [
    {
      route: "layout/chassis",
      label: "Chassis",
      noteKey: "demo.docsA.conRelChassis",
    },
    {
      route: "layout/page-frame",
      label: "Page frame",
      noteKey: "demo.docsA.conRelPageFrame",
    },
    {
      route: "navigation/side-nav",
      label: "SideNav",
      noteKey: "demo.docsA.conRelSideNav",
    },
    {
      route: "feedback/skeleton",
      label: "Skeleton",
      noteKey: "demo.docsA.conRelSkeleton",
    },
  ],
};
