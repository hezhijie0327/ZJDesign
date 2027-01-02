// Pure serializable display/typography/tabs/composite documentation data —
// Node-importable for agent-docs (type-only imports; zero JSX/React runtime imports).

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const typographyDocData: DemoDocData = {
  componentName: "Text",
  routeKey: "feedback/typography",
  sourcePath: "src/atoms/Text/Text.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.txtWhen",
    variantGuide: [
      { label: 'font="serif"', noteKey: "demo.docsB.txtVarSerif" },
      { label: 'font="sans"', noteKey: "demo.docsB.txtVarSans" },
      { label: 'font="mono"', noteKey: "demo.docsB.txtVarMono" },
      { label: "tone", noteKey: "demo.docsB.txtVarTone" },
    ],
  },
  api: {
    props: [
      { name: "children", type: "ReactNode", defaultValue: "—", required: true, noteKey: "demo.docsB.txtPropChildren" },
      {
        name: "size",
        type: "TextSize",
        defaultValue: '"sm"',
        noteKey: "demo.docsB.txtPropSize",
      },
      {
        name: "tone",
        type: "TextTone",
        defaultValue: '"ink"',
        noteKey: "demo.docsB.txtPropTone",
      },
      {
        name: "weight",
        type: "TextWeight",
        defaultValue: "undefined",
        noteKey: "demo.docsB.txtPropWeight",
      },
      {
        name: "font",
        type: '"sans" | "serif" | "mono"',
        defaultValue: '"sans"',
        noteKey: "demo.docsB.txtPropFont",
      },
      {
        name: "italic",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsB.txtPropItalic",
      },
      {
        name: "as",
        type: '"p" | "span" | "div"',
        defaultValue: '"span"',
        noteKey: "demo.docsB.txtPropAs",
      },
    ],
    types: [
      {
        name: "TextSize",
        definition:
          '"micro" | "chip" | "xs" | "control" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl"',
      },
      {
        name: "TextTone",
        definition: '"ink" | "ink-2" | "ink-3" | "accent" | "accent-hover" | "danger" | "warning" | "ok"',
      },
      { name: "TextWeight", definition: '"normal" | "medium" | "semibold" | "bold"' },
    ],
    inheritanceKeys: ["demo.docsB.txtInheritClass"],
  },
  related: [
    { route: "feedback/icon", label: "Icon", noteKey: "demo.docsB.txtRelIcon" },
    { route: "data/statistic", label: "Statistic", noteKey: "demo.docsB.txtRelStatistic" },
    { route: "feedback/section-heading", label: "SectionHeading", noteKey: "demo.docsB.txtRelSectionHeading" },
    { route: "markdown/prose", label: "Prose", noteKey: "demo.docsB.txtRelProse" },
  ],
};

export const iconDocData: DemoDocData = {
  componentName: "Icon",
  routeKey: "feedback/icon",
  sourcePath: "src/atoms/Icon/Icon.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.icnWhen",
    variantGuide: [
      { label: "decorative (no label)", noteKey: "demo.docsB.icnVarDecorative" },
      { label: "label", noteKey: "demo.docsB.icnVarLabelled" },
      { label: "IconSize", noteKey: "demo.docsB.icnVarSizes" },
    ],
  },
  api: {
    props: [
      { name: "children", type: "ReactNode", defaultValue: "—", required: true, noteKey: "demo.docsB.icnPropChildren" },
      { name: "size", type: "IconSize", defaultValue: "4", noteKey: "demo.docsB.icnPropSize" },
      { name: "label", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.icnPropLabel" },
    ],
    types: [{ name: "IconSize", definition: "3 | 3.5 | 4 | 4.5 | 5" }],
    inheritanceKeys: ["demo.docsB.icnInheritClass"],
  },
  behavior: ["demo.docsB.icnBehSquare", "demo.docsB.icnBehInnerAria"],
  related: [
    { route: "controls/icon-button", label: "IconButton", noteKey: "demo.docsB.icnRelIconButton" },
    { route: "data/service-icon", label: "ServiceIcon", noteKey: "demo.docsB.icnRelServiceIcon" },
    { route: "feedback/typography", label: "Text", noteKey: "demo.docsB.icnRelTypography" },
  ],
};

export const sectionHeadingDocData: DemoDocData = {
  componentName: "SectionHeading",
  routeKey: "feedback/section-heading",
  sourcePath: "src/elements/SectionHeading/SectionHeading.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.secWhen",
    variantGuide: [
      { label: 'variant="rule"', noteKey: "demo.docsB.secVarRule" },
      { label: 'variant="plain"', noteKey: "demo.docsB.secVarPlain" },
      { label: "level / as", noteKey: "demo.docsB.secVarLevels" },
    ],
  },
  api: {
    props: [
      { name: "title", type: "ReactNode", defaultValue: "—", required: true, noteKey: "demo.docsB.secPropTitle" },
      { name: "level", type: "1 | 2", defaultValue: "2", noteKey: "demo.docsB.secPropLevel" },
      {
        name: "as",
        type: '"h1" | "h2" | "h3" | "p"',
        defaultValue: "undefined",
        noteKey: "demo.docsB.secPropAs",
      },
      {
        name: "variant",
        type: '"rule" | "plain"',
        defaultValue: '"rule"',
        noteKey: "demo.docsB.secPropVariant",
      },
      { name: "eyebrow", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.secPropEyebrow" },
      { name: "en", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.secPropEn" },
      { name: "hint", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.secPropHint" },
      { name: "description", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.secPropDesc" },
      { name: "actions", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.secPropActions" },
      { name: "id", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.secPropId" },
    ],
    types: [
      {
        name: "EmptyStateProps",
        definition:
          '{ icon?: ReactNode; eyebrow?: string; title?: ReactNode; line?: ReactNode; children?: ReactNode; action?: ReactNode; hint?: ReactNode; heading?: "h1" | "h2"; id?: string; progress?: { label: ReactNode; done: number; total: number; cancelLabel?: string; onCancel?: () => void }; bare?: boolean; className?: string }',
      },
      { name: "TypewriterProps", definition: "{ text: string; interval?: number; className?: string }" },
    ],
    inheritanceKeys: ["demo.docsB.secInheritClass"],
  },
  behavior: ["demo.docsB.secBehEmptyProps", "demo.docsB.secBehEmptyProgress", "demo.docsB.secBehTypewriter"],
  materials: {
    summaryKey: "demo.docsB.secMatSummary",
    items: [
      { label: "EYEBROW", noteKey: "demo.docsB.secMatEyebrow" },
      { label: "META", noteKey: "demo.docsB.secMatMeta" },
      { label: "CARD", noteKey: "demo.docsB.secMatCard" },
      { label: "ICON_TILE_SOFT", noteKey: "demo.docsB.secMatTile" },
    ],
    fragments: ["EYEBROW", "META", "CARD", "ICON_TILE_SOFT"],
    fragmentsNoteKey: "demo.docsB.secMatFrag",
  },
  related: [
    { route: "markdown/toc", label: "TableOfContents", noteKey: "demo.docsB.secRelSectionOutline" },
    { route: "feedback/not-found", label: "NotFound", noteKey: "demo.docsB.secRelNotFound" },
    { route: "feedback/detail-header", label: "DetailHeader", noteKey: "demo.docsB.secRelDetailHeader" },
  ],
};

export const projectCardDocData: DemoDocData = {
  componentName: "ProjectCard",
  routeKey: "feedback/project-card",
  sourcePath: "src/matter/ProjectCard/ProjectCard.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.pcWhen",
    variantGuide: [
      { label: 'mediaAspect="phi"', noteKey: "demo.docsB.pcVarPhi" },
      { label: 'mediaAspect="wide"', noteKey: "demo.docsB.pcVarWide" },
      { label: "compact", noteKey: "demo.docsB.pcVarCompact" },
      { label: "image vs branded cover", noteKey: "demo.docsB.pcVarCover" },
    ],
  },
  api: {
    props: [
      { name: "title", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.pcPropTitle" },
      { name: "link", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.pcPropLink" },
      { name: "index", type: "number", defaultValue: "—", required: true, noteKey: "demo.docsB.pcPropIndex" },
      {
        name: "mediaAspect",
        type: '"phi" | "wide"',
        defaultValue: '"phi"',
        noteKey: "demo.docsB.pcPropMediaAspect",
      },
      {
        name: "heading",
        type: '"h2" | "h3"',
        defaultValue: '"h2"',
        noteKey: "demo.docsB.pcPropHeading",
      },
      { name: "compact", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.pcPropCompact" },
      { name: "showDate", type: "boolean", defaultValue: "true", noteKey: "demo.docsB.pcPropShowDate" },
      { name: "description", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.pcPropDescription" },
      { name: "image", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.pcPropImage" },
      { name: "domain", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.pcPropDomain" },
      { name: "date", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.pcPropDate" },
      {
        name: "linkComponent",
        type: "LinkComponent",
        defaultValue: "undefined",
        noteKey: "demo.docsB.pcPropLinkComponent",
      },
    ],
    inheritanceKeys: ["demo.docsB.pcInheritClass"],
  },
  behavior: [
    "demo.docsB.pcBehIconMap",
    "demo.docsB.pcBehLift",
    "demo.docsB.pcBehConcentric",
    "demo.docsB.pcBehCoverText",
  ],
  materials: {
    summaryKey: "demo.docsB.pcMatSummary",
    items: [
      { label: "PAPER_CARD", noteKey: "demo.docsB.pcMatCard" },
      { label: "CARD_TITLE", noteKey: "demo.docsB.pcMatTitle" },
      { label: "META", noteKey: "demo.docsB.pcMatMeta" },
    ],
    fragments: ["PAPER_CARD", "CARD_TITLE", "META"],
    fragmentsNoteKey: "demo.docsB.pcMatFrag",
  },
  related: [
    { route: "scenes/profile-card", label: "ProfileCard", noteKey: "demo.docsB.pcRelProfile" },
    { route: "feedback/detail-header", label: "DetailHeader", noteKey: "demo.docsB.pcRelDetailHeader" },
    { route: "feedback/post-list", label: "PostList", noteKey: "demo.docsB.pcRelPostList" },
  ],
};

export const tabsDocData: DemoDocData = {
  componentName: "Tabs",
  routeKey: "navigation/tabs",
  sourcePath: "src/elements/Tabs/Tabs.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.tabsWhen",
    variantGuide: [
      { label: "underline", noteKey: "demo.docsB.tabsVarUnderline" },
      { label: "pill", noteKey: "demo.docsB.tabsVarPill" },
      { label: "touch", noteKey: "demo.docsB.tabsVarTouch" },
      { label: "TabButton standalone", noteKey: "demo.docsB.tabsVarStandalone" },
    ],
  },
  api: {
    props: [
      {
        name: "tabs",
        type: "readonly TabItem<Id>[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.tabsPropTabs",
      },
      { name: "selected", type: "Id", defaultValue: "—", required: true, noteKey: "demo.docsB.tabsPropSelected" },
      {
        name: "onSelect",
        type: "(id: Id, event: MouseEvent<HTMLButtonElement> | KeyboardEvent<HTMLButtonElement>) => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.tabsPropOnSelect",
      },
      {
        name: "variant",
        type: '"underline" | "pill" | "touch"',
        defaultValue: '"underline"',
        noteKey: "demo.docsB.tabsPropVariant",
      },
      { name: "idPrefix", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.tabsPropIdPrefix" },
      { name: "ariaLabel", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.tabsPropAriaLabel" },
    ],
    types: [
      {
        name: "TabItem<Id>",
        definition:
          "{ id: Id; label: ReactNode; icon?: TabIcon; title?: string; badge?: ReactNode; key?: string; controls?: string }",
      },
      { name: "TabIcon", definition: "ComponentType<{ className?: string }> | ReactNode" },
      {
        name: "TabButtonProps",
        definition:
          '{ label: ReactNode; icon?: TabIcon; selected?: boolean; badge?: ReactNode; indicator?: boolean; iconClassName?: string } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">',
      },
    ],
    inheritanceKeys: ["demo.docsB.tabsInheritClass"],
  },
  behavior: [
    "demo.docsB.tabsBehKeyboard",
    "demo.docsB.tabsBehAria",
    "demo.docsB.tabsBehIcon",
    "demo.docsB.tabsBehControls",
    "demo.docsB.tabsBehReveal",
    "demo.docsB.tabsBehTabButton",
    "demo.docsB.tabsBehNarrowScroll",
  ],
  materials: {
    summaryKey: "demo.docsB.tabsMatSummary",
    items: [
      { label: "TABLIST", noteKey: "demo.docsB.tabsMatTablist" },
      { label: "SEGMENT_TOUCH", noteKey: "demo.docsB.tabsMatTouch" },
      { label: "SEGMENT_TOUCH_ACTIVE", noteKey: "demo.docsB.tabsMatActive" },
      { label: "SEGMENT_TOUCH_IDLE", noteKey: "demo.docsB.tabsMatIdle" },
    ],
    fragments: ["TABLIST", "SEGMENT_TOUCH", "SEGMENT_TOUCH_ACTIVE", "SEGMENT_TOUCH_IDLE"],
    fragmentsNoteKey: "demo.docsB.tabsMatFrag",
  },
  related: [
    { route: "controls/segmented", label: "Segmented", noteKey: "demo.docsB.tabsRelSegmented" },
    { route: "controls/toggle-group", label: "ToggleGroup", noteKey: "demo.docsB.tabsRelToggleGroup" },
    { route: "navigation/side-nav", label: "SideNav", noteKey: "demo.docsB.tabsRelSideNav" },
    { route: "controls/dropdown", label: "Dropdown", noteKey: "demo.docsB.tabsRelDropdown" },
  ],
};

export const postNavDocData: DemoDocData = {
  componentName: "PostNav",
  routeKey: "navigation/post-nav",
  sourcePath: "src/matter/PostNav/PostNav.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.pnWhen",
    variantGuide: [
      { label: "prev + next", noteKey: "demo.docsB.pnVarPair" },
      { label: "boundary (one side)", noteKey: "demo.docsB.pnVarBoundary" },
      { label: "hrefFor vs hrefBase", noteKey: "demo.docsB.pnVarHrefs" },
    ],
  },
  api: {
    props: [
      { name: "prev", type: "PostNavLinkItem", defaultValue: "undefined", noteKey: "demo.docsB.pnPropPrev" },
      { name: "next", type: "PostNavLinkItem", defaultValue: "undefined", noteKey: "demo.docsB.pnPropNext" },
      { name: "hrefBase", type: "string", defaultValue: '"/"', noteKey: "demo.docsB.pnPropHrefBase" },
      {
        name: "hrefFor",
        type: "(item: PostNavLinkItem) => string",
        defaultValue: "undefined",
        noteKey: "demo.docsB.pnPropHrefFor",
      },
      { name: "linkComponent", type: "LinkComponent", defaultValue: "undefined", noteKey: "demo.docsB.pnPropLink" },
      {
        name: "labels",
        type: "Partial<{ nav: string; prev: string; next: string }>",
        defaultValue: "undefined",
        noteKey: "demo.docsB.pnPropLabels",
      },
    ],
    types: [{ name: "PostNavLinkItem", definition: "{ slug: string; title: string }" }],
    inheritanceKeys: ["demo.docsB.pnInheritClass"],
  },
  behavior: ["demo.docsB.pnBehNull", "demo.docsB.pnBehLabels", "demo.docsB.pnBehPrint"],
  materials: {
    summaryKey: "demo.docsB.pnMatSummary",
    items: [
      { label: "CARD_HOVER_LIFT", noteKey: "demo.docsB.pnMatLift" },
      { label: "META", noteKey: "demo.docsB.pnMatMeta" },
    ],
    fragments: ["CARD_HOVER_LIFT", "META"],
    fragmentsNoteKey: "demo.docsB.pnMatFrag",
  },
  related: [
    { route: "navigation/breadcrumb", label: "Breadcrumb", noteKey: "demo.docsB.pnRelBreadcrumb" },
    { route: "feedback/post-list", label: "PostList", noteKey: "demo.docsB.pnRelPostList" },
    { route: "feedback/bare-link", label: "BareLink", noteKey: "demo.docsB.pnRelBareLink" },
  ],
};

export const autoGrowDocData: DemoDocData = {
  componentName: "SearchBox",
  routeKey: "feedback/auto-grow",
  sourcePath: "src/elements/SearchBox/SearchBox.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.agWhen",
    variantGuide: [
      { label: 'variant="field"', noteKey: "demo.docsB.agVarField" },
      { label: "singleLine={false}", noteKey: "demo.docsB.agVarGrow" },
      { label: 'format="text"', noteKey: "demo.docsB.agVarPlain" },
      { label: 'variant="capsule"', noteKey: "demo.docsB.agVarVsCapsule" },
    ],
  },
  api: {
    props: [
      { name: "value", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.agPropValue" },
      {
        name: "onChange",
        type: "(value: string) => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.agPropOnChange",
      },
      {
        name: "variant",
        type: '"capsule" | "panel" | "bare" | "field"',
        defaultValue: '"capsule"',
        noteKey: "demo.docsB.agPropVariant",
      },
      { name: "format", type: '"markdown" | "text"', defaultValue: "undefined", noteKey: "demo.docsB.agPropFormat" },
      { name: "singleLine", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsB.agPropSingleLine" },
      { name: "maxHeight", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.agPropMaxHeight" },
      { name: "placeholder", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.agPropPlaceholder" },
      { name: "label", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.agPropLabel" },
      { name: "invalid", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.agPropInvalid" },
      { name: "disabled", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.agPropDisabled" },
      { name: "prefix", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.agPropPrefix" },
      { name: "suffix", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.agPropSuffix" },
      { name: "hideSubmit", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.agPropHideSubmit" },
    ],
    inheritanceKeys: ["demo.docsB.agInheritClass"],
  },
  behavior: [
    "demo.docsB.agBehSingleDefault",
    "demo.docsB.agBehTipTap",
    "demo.docsB.agBehClear",
    "demo.docsB.agBehSubmit",
    "demo.docsB.agBehFocusOpen",
  ],
  materials: {
    summaryKey: "demo.docsB.agMatSummary",
    items: [
      { label: "INPUT", noteKey: "demo.docsB.agMatInput" },
      { label: "INPUT_FOCUS_WITHIN", noteKey: "demo.docsB.agMatFocus" },
      { label: "INPUT_INVALID", noteKey: "demo.docsB.agMatInvalid" },
    ],
    fragments: ["INPUT", "INPUT_FOCUS_WITHIN", "INPUT_INVALID"],
    fragmentsNoteKey: "demo.docsB.agMatFrag",
  },
  related: [
    { route: "controls/search-box", label: "SearchBox", noteKey: "demo.docsB.agRelSearchBox" },
    { route: "controls/input", label: "Input", noteKey: "demo.docsB.agRelInput" },
    { route: "controls/textarea", label: "Textarea", noteKey: "demo.docsB.agRelTextarea" },
    { route: "feedback/inline-edit", label: "InlineEdit", noteKey: "demo.docsB.agRelInlineEdit" },
  ],
};

export const capListDocData: DemoDocData = {
  componentName: "CapList",
  routeKey: "feedback/cap-list",
  sourcePath: "src/elements/CapList/CapList.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.capWhen",
    variantGuide: [
      { label: 'variant="more"', noteKey: "demo.docsB.capVarMore" },
      { label: 'variant="count"', noteKey: "demo.docsB.capVarCount" },
      { label: "reverse", noteKey: "demo.docsB.capVarReverse" },
    ],
  },
  api: {
    props: [
      { name: "items", type: "T[]", defaultValue: "—", required: true, noteKey: "demo.docsB.capPropItems" },
      {
        name: "renderItem",
        type: "(item: T, index: number) => ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.capPropRenderItem",
      },
      { name: "cap", type: "number", defaultValue: "4", noteKey: "demo.docsB.capPropCap" },
      { name: "expanded", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsB.capPropExpanded" },
      {
        name: "onToggle",
        type: "(next: boolean) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsB.capPropOnToggle",
      },
      { name: "reverse", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.capPropReverse" },
      {
        name: "variant",
        type: '"more" | "count"',
        defaultValue: '"more"',
        noteKey: "demo.docsB.capPropVariant",
      },
      { name: "listRole", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.capPropListRole" },
    ],
    inheritanceKeys: ["demo.docsB.capInheritClass"],
  },
  behavior: ["demo.docsB.capBehOneRow", "demo.docsB.capBehUnmount", "demo.docsB.capBehChip", "demo.docsB.capBehMore"],
  materials: {
    summaryKey: "demo.docsB.capMatSummary",
    items: [{ label: "CHIP_OUTLINE_SM", noteKey: "demo.docsB.capMatChipOutline" }],
    fragments: ["CHIP_OUTLINE_SM"],
    fragmentsNoteKey: "demo.docsB.capMatFrag",
  },
  related: [
    { route: "feedback/clamp-reveal", label: "ClampReveal", noteKey: "demo.docsB.capRelClampReveal" },
    { route: "feedback/collapse", label: "Collapse", noteKey: "demo.docsB.capRelCollapse" },
    { route: "data/tag", label: "Tag", noteKey: "demo.docsB.capRelTag" },
  ],
};

export const detailHeaderDocData: DemoDocData = {
  componentName: "DetailHeader",
  routeKey: "feedback/detail-header",
  sourcePath: "src/matter/DetailHeader/DetailHeader.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.dhWhen",
    variantGuide: [
      { label: "actions (print-hide)", noteKey: "demo.docsB.dhVarActions" },
      { label: "meta / tags", noteKey: "demo.docsB.dhVarMeta" },
      { label: "[data-print-source]", noteKey: "demo.docsB.dhVarPrint" },
    ],
  },
  api: {
    props: [
      { name: "title", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.dhPropTitle" },
      { name: "cover", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.dhPropCover" },
      { name: "actions", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.dhPropActions" },
      { name: "description", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.dhPropDesc" },
      { name: "meta", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.dhPropMeta" },
      { name: "tags", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.dhPropTags" },
      { name: "children", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.dhPropChildren" },
    ],
    inheritanceKeys: ["demo.docsB.dhInheritClass"],
  },
  behavior: ["demo.docsB.dhBehSlots", "demo.docsB.dhBehH1", "demo.docsB.dhBehExport"],
  materials: {
    summaryKey: "demo.docsB.dhMatSummary",
    items: [{ label: "META_ROW", noteKey: "demo.docsB.dhMatMetaRow" }],
    fragments: ["META_ROW"],
    fragmentsNoteKey: "demo.docsB.dhMatFrag",
  },
  related: [
    { route: "print/export-actions", label: "ExportActions", noteKey: "demo.docsB.dhRelExport" },
    { route: "print/print-button", label: "PrintButton", noteKey: "demo.docsB.dhRelPrintButton" },
    { route: "navigation/breadcrumb", label: "Breadcrumb", noteKey: "demo.docsB.dhRelBreadcrumb" },
  ],
};

export const inlineEditDocData: DemoDocData = {
  componentName: "InlineEdit",
  routeKey: "feedback/inline-edit",
  sourcePath: "src/elements/InlineEdit/InlineEdit.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.ieWhen",
    variantGuide: [
      { label: "autoGrow=false", noteKey: "demo.docsB.ieVarOneLine" },
      { label: "autoGrow=true", noteKey: "demo.docsB.ieVarAutoGrow" },
      { label: "footer render prop", noteKey: "demo.docsB.ieVarFooter" },
    ],
  },
  api: {
    props: [
      { name: "value", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.iePropValue" },
      {
        name: "onSave",
        type: "(value: string) => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.iePropOnSave",
      },
      {
        name: "onCancel",
        type: "() => void",
        defaultValue: "undefined",
        required: false,
        noteKey: "demo.docsB.iePropOnCancel",
      },
      { name: "label", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.iePropLabel" },
      { name: "placeholder", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.iePropPlaceholder" },
      { name: "autoGrow", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.iePropAutoGrow" },
      { name: "maxLength", type: "number", defaultValue: "undefined", noteKey: "demo.docsB.iePropMaxLength" },
      {
        name: "footer",
        type: "(draft: string, commit: () => void) => ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsB.iePropFooter",
      },
      { name: "surface", type: '"line" | "field"', defaultValue: '"field"', noteKey: "demo.docsB.iePropSurface" },
      { name: "open", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsB.iePropOpen" },
      { name: "defaultOpen", type: "boolean", defaultValue: "true", noteKey: "demo.docsB.iePropDefaultOpen" },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsB.iePropOnOpenChange",
      },
      { name: "triggerLabel", type: "string", defaultValue: "label", noteKey: "demo.docsB.iePropTriggerLabel" },
    ],
    inheritanceKeys: ["demo.docsB.ieInheritClass"],
  },
  behavior: [
    "demo.docsB.ieBehFocus",
    "demo.docsB.ieBehTrim",
    "demo.docsB.ieBehKeys",
    "demo.docsB.ieBehKeyRules",
    "demo.docsB.ieBehFormat",
  ],
  materials: {
    summaryKey: "demo.docsB.ieMatSummary",
    items: [
      { label: "INPUT + INPUT_FOCUS_WITHIN", noteKey: "demo.docsB.ieMatInput" },
      { label: "IconButton actions", noteKey: "demo.docsB.ieMatIcons" },
    ],
    fragments: ["INPUT", "INPUT_FOCUS_WITHIN"],
    fragmentsNoteKey: "demo.docsB.ieMatFrag",
  },
  related: [
    { route: "controls/input", label: "Input", noteKey: "demo.docsB.ieRelInput" },
    { route: "controls/search-box", label: "SearchBox", noteKey: "demo.docsB.ieRelSearchBox" },
    { route: "feedback/auto-grow", label: "SearchBox (auto-grow)", noteKey: "demo.docsB.ieRelAutoGrow" },
    { route: "markdown/tiptap-editor", label: "TipTapEditor", noteKey: "demo.docsB.ieRelTipTap" },
  ],
};

export const gripDotsDocData: DemoDocData = {
  componentName: "GripDots",
  routeKey: "feedback/grip-dots",
  sourcePath: "src/atoms/GripDots/GripDots.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.grpWhen",
    variantGuide: [
      { label: "geometry", noteKey: "demo.docsB.grpVarDots" },
      { label: "currentColor", noteKey: "demo.docsB.grpVarColor" },
    ],
  },
  behavior: ["demo.docsB.grpBehZeroProps", "demo.docsB.grpBehAria", "demo.docsB.grpBehDrag"],
  related: [
    { route: "data/sortable-list", label: "SortableList", noteKey: "demo.docsB.grpRelSortable" },
    { route: "virtual-input/virtual-keyboard", label: "VirtualKeyboard", noteKey: "demo.docsB.grpRelKeyboard" },
    { route: "feedback/float-panel", label: "FloatPanel", noteKey: "demo.docsB.grpRelFloatPanel" },
  ],
};

export const floatPanelDocData: DemoDocData = {
  componentName: "FloatPanel",
  routeKey: "feedback/float-panel",
  sourcePath: "src/elements/FloatPanel/FloatPanel.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.fpWhen",
    variantGuide: [
      { label: 'role="group"', noteKey: "demo.docsB.fpVarRoleGroup" },
      { label: 'role="button"', noteKey: "demo.docsB.fpVarRoleButton" },
      { label: "portal (container)", noteKey: "demo.docsB.fpVarPortal" },
    ],
  },
  api: {
    props: [
      {
        name: "panel",
        type: "FloatPanelState | null",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.fpPropPanel",
      },
      { name: "keep", type: "() => void", defaultValue: "—", required: true, noteKey: "demo.docsB.fpPropKeep" },
      {
        name: "closeSoon",
        type: "() => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.fpPropCloseSoon",
      },
      { name: "children", type: "ReactNode", defaultValue: "—", required: true, noteKey: "demo.docsB.fpPropChildren" },
      { name: "onEscape", type: "() => void", defaultValue: "undefined", noteKey: "demo.docsB.fpPropOnEscape" },
      { name: "onClick", type: "() => void", defaultValue: "undefined", noteKey: "demo.docsB.fpPropOnClick" },
      { name: "ariaLabel", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.fpPropAriaLabel" },
      { name: "role", type: '"button" | "group"', defaultValue: '"group"', noteKey: "demo.docsB.fpPropRole" },
      { name: "tabIndex", type: "number", defaultValue: "-1", noteKey: "demo.docsB.fpPropTabIndex" },
      {
        name: "container",
        type: "HTMLElement | null",
        defaultValue: "undefined",
        noteKey: "demo.docsB.fpPropContainer",
      },
    ],
    types: [{ name: "FloatPanelState", definition: "{ x: number; y: number; w: number }" }],
    inheritanceKeys: ["demo.docsB.fpInheritClass"],
  },
  behavior: [
    "demo.docsB.fpBehExit",
    "demo.docsB.fpBehPosition",
    "demo.docsB.fpBehHook",
    "demo.docsB.fpBehClickGuard",
    "demo.docsB.fpBehEscape",
  ],
  materials: {
    summaryKey: "demo.docsB.fpMatSummary",
    items: [
      { label: "PANEL", noteKey: "demo.docsB.fpMatPanel" },
      { label: "paper-in / paper-out", noteKey: "demo.docsB.fpMatMotion" },
    ],
    fragments: ["PANEL"],
    fragmentsNoteKey: "demo.docsB.fpMatFrag",
  },
  related: [
    { route: "controls/tooltip", label: "Tooltip", noteKey: "demo.docsB.fpRelTooltip" },
    { route: "feedback/popover", label: "Popover", noteKey: "demo.docsB.fpRelPopover" },
    { route: "navigation/context-menu", label: "ContextMenu", noteKey: "demo.docsB.fpRelContextMenu" },
  ],
};

export const bareLinkDocData: DemoDocData = {
  componentName: "BareLink",
  routeKey: "feedback/bare-link",
  sourcePath: "src/atoms/BareLink/BareLink.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.blWhen",
    variantGuide: [
      { label: "ariaCurrent / ariaLabel", noteKey: "demo.docsB.blVarLinkProps" },
      { label: "{...rest} native", noteKey: "demo.docsB.blVarNative" },
      { label: "zero skin", noteKey: "demo.docsB.blVarUnstyled" },
    ],
  },
  api: {
    props: [
      { name: "href", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.blPropHref" },
      {
        name: "ariaCurrent",
        type: '"page" | "location" | "step" | "true"',
        defaultValue: "undefined",
        noteKey: "demo.docsB.blPropAriaCurrent",
      },
      { name: "ariaLabel", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.blPropAriaLabel" },
      {
        name: "onClick",
        type: "(event: MouseEvent<HTMLAnchorElement>) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsB.blPropOnClick",
      },
    ],
    types: [{ name: "LinkComponent", definition: "(props: LinkProps) => ReactNode" }],
    inheritanceKeys: ["demo.docsB.blInheritClass"],
  },
  behavior: ["demo.docsB.blBehJsx", "demo.docsB.blBehContract", "demo.docsB.blBehSpa"],
  related: [
    { route: "controls/button", label: "Button", noteKey: "demo.docsB.blRelButton" },
    { route: "navigation/breadcrumb", label: "Breadcrumb", noteKey: "demo.docsB.blRelBreadcrumb" },
    { route: "navigation/post-nav", label: "PostNav", noteKey: "demo.docsB.blRelPostNav" },
    { route: "navigation/side-nav", label: "SideNav", noteKey: "demo.docsB.blRelSideNav" },
  ],
};
