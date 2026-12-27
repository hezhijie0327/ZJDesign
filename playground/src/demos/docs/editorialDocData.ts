// Pure serializable editorial/layout/media-comments documentation data —
// Node-importable for agent-docs (type-only imports; zero JSX/React imports).

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const postListDocData: DemoDocData = {
  componentName: "PostList",
  routeKey: "feedback/post-list",
  sourcePath: "src/matter/PostList/PostList.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.plWhen",
    variantGuide: [
      { label: "href priority", noteKey: "demo.docsB.plVarHref" },
      { label: "locked / deck", noteKey: "demo.docsB.plVarStatus" },
      { label: "companions", noteKey: "demo.docsB.plVarCompanions" },
    ],
  },
  api: {
    props: [
      { name: "items", type: "PostListItem[]", defaultValue: "—", required: true, noteKey: "demo.docsB.plPropItems" },
      { name: "hrefBase", type: "string", defaultValue: '"/blogs/"', noteKey: "demo.docsB.plPropHrefBase" },
      {
        name: "hrefFor",
        type: "(item: PostListItem) => string",
        defaultValue: "undefined",
        noteKey: "demo.docsB.plPropHrefFor",
      },
      { name: "linkComponent", type: "LinkComponent", defaultValue: "undefined", noteKey: "demo.docsB.plPropLink" },
      {
        name: "labels",
        type: "{ locked?: string; deck?: string }",
        defaultValue: "undefined",
        noteKey: "demo.docsB.plPropLabels",
      },
    ],
    types: [
      {
        name: "PostListItem",
        definition:
          "{ slug: string; title: string; date?: string; dateLabel?: string; meta?: string; category?: string; description?: string; tags?: string[]; locked?: boolean; deck?: boolean; href?: string }",
      },
      {
        name: "TagListProps",
        definition:
          "{ tags: string[]; exclude?: string; hoverable?: boolean; hrefFor?: (tag: string) => string; linkComponent?: LinkComponent; className?: string }",
      },
      {
        name: "BackLinkProps / ViewAllLinkProps",
        definition: "{ href: string; label: string; linkComponent?: LinkComponent; className?: string }",
      },
    ],
    inheritanceKeys: ["demo.docsB.plInheritClass"],
  },
  behavior: ["demo.docsB.plBehStructure", "demo.docsB.plBehMetaTags", "demo.docsB.plBehCompanions"],
  materials: {
    summaryKey: "demo.docsB.plMatSummary",
    items: [{ label: "META / DIVIDE_LIST / GHOST_DATE", noteKey: "demo.docsB.plMatMeta" }],
    fragments: ["META", "DIVIDE_LIST", "GHOST_DATE"],
    fragmentsNoteKey: "demo.docsB.plMatFrag",
  },
  related: [
    { route: "navigation/post-nav", label: "PostNav", noteKey: "demo.docsB.plRelPostNav" },
    { route: "feedback/detail-header", label: "DetailHeader", noteKey: "demo.docsB.plRelDetailHeader" },
    { route: "data/tag", label: "Tag", noteKey: "demo.docsB.plRelTag" },
    { route: "feedback/bare-link", label: "BareLink", noteKey: "demo.docsB.plRelBareLink" },
  ],
};

export const authorCardDocData: DemoDocData = {
  componentName: "AuthorCard",
  routeKey: "scenes/author-card",
  sourcePath: "src/matter/AuthorCard/AuthorCard.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.acWhen",
    variantGuide: [
      { label: "tape + auto tilt", noteKey: "demo.docsB.acVarTape" },
      { label: "avatar fallback", noteKey: "demo.docsB.acVarAvatar" },
    ],
  },
  api: {
    props: [
      { name: "name", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.acPropName" },
      { name: "title", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.acPropTitle" },
      { name: "subtitle", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.acPropSubtitle" },
      { name: "avatar", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.acPropAvatar" },
      {
        name: "postmark",
        type: "{ top: string; bottom: string }",
        defaultValue: "undefined",
        noteKey: "demo.docsB.acPropPostmark",
      },
      { name: "seed", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.acPropSeed" },
    ],
    inheritanceKeys: ["demo.docsB.acInheritClass"],
  },
  behavior: ["demo.docsB.acBehSheet", "demo.docsB.acBehAvatarText"],
  related: [
    { route: "paper/postmark-component", label: "Postmark", noteKey: "demo.docsB.acRelPostmark" },
    { route: "atoms/avatar", label: "Avatar", noteKey: "demo.docsB.acRelAvatar" },
  ],
};

export const notFoundDocData: DemoDocData = {
  componentName: "NotFound",
  routeKey: "feedback/not-found",
  sourcePath: "src/matter/NotFound/NotFound.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.nfWhen",
    variantGuide: [
      { label: "onAction vs href", noteKey: "demo.docsB.nfVarAction" },
      { label: 'heading="h1"', noteKey: "demo.docsB.nfVarH1" },
    ],
  },
  api: {
    props: [
      { name: "title", type: "string", defaultValue: '"404"', noteKey: "demo.docsB.nfPropTitle" },
      { name: "description", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.nfPropDescription" },
      { name: "actionLabel", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.nfPropActionLabel" },
      { name: "href", type: "string", defaultValue: '"/"', noteKey: "demo.docsB.nfPropHref" },
      { name: "onAction", type: "() => void", defaultValue: "undefined", noteKey: "demo.docsB.nfPropOnAction" },
      {
        name: "linkComponent",
        type: "LinkComponent",
        defaultValue: "undefined",
        noteKey: "demo.docsB.nfPropLinkComponent",
      },
      { name: "icon", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.nfPropIcon" },
    ],
    inheritanceKeys: ["demo.docsB.nfInheritClass"],
  },
  behavior: ["demo.docsB.nfBehTree", "demo.docsB.nfBehHref"],
  materials: {
    summaryKey: "demo.docsB.nfMatSummary",
    items: [
      { label: "PAPER_CARD", noteKey: "demo.docsB.nfMatPaper" },
      { label: "BTN_PRIMARY", noteKey: "demo.docsB.nfMatPrimary" },
    ],
    fragments: ["PAPER_CARD", "BTN_PRIMARY"],
    fragmentsNoteKey: "demo.docsB.nfMatFrag",
  },
  related: [
    { route: "feedback/section-heading", label: "EmptyState", noteKey: "demo.docsB.nfRelSectionHeading" },
    { route: "controls/button", label: "Button", noteKey: "demo.docsB.nfRelButton" },
    { route: "navigation/breadcrumb", label: "Breadcrumb", noteKey: "demo.docsB.nfRelBreadcrumb" },
  ],
};

export const giscusCommentsDocData: DemoDocData = {
  componentName: "GiscusComments",
  routeKey: "feedback/giscus-comments",
  sourcePath: "src/comments/GiscusComments.tsx",
  importFrom: "@hezhijie0327/zjdesign/comments",
  overview: {
    whenToUseKey: "demo.docsB.gcWhen",
    variantGuide: [
      { label: "unconfigured", noteKey: "demo.docsB.gcVarUnconfigured" },
      { label: "lazy inView", noteKey: "demo.docsB.gcVarLazy" },
      { label: "theme tiers / routeKey", noteKey: "demo.docsB.gcVarTheme" },
    ],
  },
  api: {
    props: [
      {
        name: "repo",
        type: 'GiscusConfig["repo"]',
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.gcPropRepo",
      },
      { name: "repoId", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.gcPropRepoId" },
      { name: "category", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.gcPropCategory" },
      { name: "categoryId", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.gcPropCategoryId" },
      { name: "routeKey", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.gcPropRouteKey" },
      { name: "lang", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.gcPropLang" },
      {
        name: "mapping",
        type: '"pathname" | "url" | "title" | "og:title" | "specific" | "number"',
        defaultValue: '"pathname"',
        noteKey: "demo.docsB.gcPropMapping",
      },
      {
        name: "themeFor",
        type: "(dark: boolean) => string",
        defaultValue: "undefined",
        noteKey: "demo.docsB.gcPropThemeFor",
      },
      {
        name: "labels",
        type: "Partial<GiscusCommentsLabels>",
        defaultValue: "undefined",
        noteKey: "demo.docsB.gcPropLabels",
      },
    ],
    types: [
      {
        name: "GiscusConfig",
        // biome-ignore lint/suspicious/noTemplateCurlyInString: literal TypeScript template-literal type of GiscusConfig.repo
        definition: '{ repo: `${string}/${string}` | ""; repoId: string; category: string; categoryId: string }',
      },
      {
        name: "GiscusCommentsLabels",
        definition: "{ title: string; notConfigured: string; notConfiguredBlurb: string }",
      },
    ],
    inheritanceKeys: ["demo.docsB.gcInheritClass"],
  },
  behavior: [
    "demo.docsB.gcBehConfigured",
    "demo.docsB.gcBehInView",
    "demo.docsB.gcBehThemeSync",
    "demo.docsB.gcBehPeer",
  ],
  materials: {
    summaryKey: "demo.docsB.gcMatSummary",
    items: [
      { label: "CARD", noteKey: "demo.docsB.gcMatCard" },
      { label: "CARD_TITLE", noteKey: "demo.docsB.gcMatTitle" },
    ],
    fragments: ["CARD", "CARD_TITLE"],
    fragmentsNoteKey: "demo.docsB.gcMatFrag",
  },
  related: [
    { route: "markdown/prose", label: "Prose", noteKey: "demo.docsB.gcRelProse" },
    { route: "feedback/post-list", label: "PostList", noteKey: "demo.docsB.gcRelPostList" },
    { route: "markdown/reader", label: "Reader", noteKey: "demo.docsB.gcRelReader" },
    { route: "layout/footer", label: "Footer", noteKey: "demo.docsB.gcRelFooter" },
  ],
};

export const commandPaletteDocData: DemoDocData = {
  componentName: "CommandPalette",
  routeKey: "navigation/command-palette",
  sourcePath: "src/matter/CommandPalette/CommandPalette.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.cpWhen",
    variantGuide: [
      { label: "items static", noteKey: "demo.docsB.cpVarStatic" },
      { label: "loadItems lazy", noteKey: "demo.docsB.cpVarLazy" },
      { label: "controlled vs uncontrolled", noteKey: "demo.docsB.cpVarUncontrolled" },
    ],
  },
  api: {
    props: [
      {
        name: "onSelect",
        type: "(item: T) => void",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.cpPropOnSelect",
      },
      { name: "items", type: "T[]", defaultValue: "undefined", noteKey: "demo.docsB.cpPropItems" },
      {
        name: "loadItems",
        type: "() => Promise<T[]>",
        defaultValue: "undefined",
        noteKey: "demo.docsB.cpPropLoadItems",
      },
      { name: "open", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsB.cpPropOpen" },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsB.cpPropOnOpenChange",
      },
      { name: "hotkey", type: "boolean", defaultValue: "true", noteKey: "demo.docsB.cpPropHotkey" },
      { name: "openEvent", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.cpPropOpenEvent" },
      { name: "emptyLimit", type: "number", defaultValue: "8", noteKey: "demo.docsB.cpPropEmptyLimit" },
      { name: "resultLimit", type: "number", defaultValue: "12", noteKey: "demo.docsB.cpPropResultLimit" },
      {
        name: "labels",
        type: "Partial<CommandPaletteLabels>",
        defaultValue: "undefined",
        noteKey: "demo.docsB.cpPropLabels",
      },
    ],
    types: [
      {
        name: "CommandPaletteItem",
        definition:
          "{ id: string; title: string; description?: string; tags?: string[]; badge?: string; icon?: ReactNode }",
      },
      {
        name: "CommandPaletteLabels",
        definition:
          "{ title: string; inputLabel: string; placeholder: string; results: string; loading: string; noResults: string; empty: string; hintSelect: string; hintOpen: string; hintClose: string }",
      },
    ],
    inheritanceKeys: ["demo.docsB.cpInheritClass"],
  },
  behavior: [
    "demo.docsB.cpBehSetOpen",
    "demo.docsB.cpBehLazyCatch",
    "demo.docsB.cpBehRankHighlight",
    "demo.docsB.cpBehKeys",
    "demo.docsB.cpBehFocusExit",
    "demo.docsB.cpBehDomA11y",
    "demo.docsB.cpBehShellHotkey",
  ],
  materials: {
    summaryKey: "demo.docsB.cpMatSummary",
    items: [
      { label: "MENU", noteKey: "demo.docsB.cpMatMenu" },
      { label: "MODAL_SCRIM / MODAL_SCRIM_PANEL", noteKey: "demo.docsB.cpMatScrim" },
      { label: "META", noteKey: "demo.docsB.cpMatMeta" },
    ],
    fragments: ["MENU", "MODAL_SCRIM", "MODAL_SCRIM_PANEL", "META"],
    fragmentsNoteKey: "demo.docsB.cpMatFrag",
  },
  related: [
    { route: "controls/search-box", label: "SearchBox", noteKey: "demo.docsB.cpRelSearchBox" },
    { route: "navigation/hotkey", label: "Hotkey", noteKey: "demo.docsB.cpRelHotkey" },
    { route: "controls/kbd", label: "Kbd", noteKey: "demo.docsB.cpRelKbd" },
    { route: "feedback/modal", label: "Modal", noteKey: "demo.docsB.cpRelModal" },
  ],
};

export const lockScreenDocData: DemoDocData = {
  componentName: "LockScreen",
  routeKey: "crypto/lock-screen",
  sourcePath: "src/matter/LockScreen/LockScreen.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.lsWhen",
    variantGuide: [
      { label: "submit states", noteKey: "demo.docsB.lsVarSubmit" },
      { label: "reveal toggle", noteKey: "demo.docsB.lsVarReveal" },
    ],
  },
  api: {
    props: [
      { name: "seed", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.lsPropSeed" },
      {
        name: "onSubmit",
        type: "(password: string) => Promise<boolean>",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.lsPropOnSubmit",
      },
      {
        name: "labels",
        type: "Partial<LockScreenLabels>",
        defaultValue: "undefined",
        noteKey: "demo.docsB.lsPropLabels",
      },
    ],
    types: [
      {
        name: "LockScreenLabels",
        definition:
          "{ eyebrow: string; title: string; description: string; label: string; placeholder: string; show: string; hide: string; submit: string; pending: string; wrong: string; stamp?: string }",
      },
    ],
    inheritanceKeys: ["demo.docsB.lsInheritClass"],
  },
  behavior: [
    "demo.docsB.lsBehSubmitFlow",
    "demo.docsB.lsBehErrorAria",
    "demo.docsB.lsBehInputQ2",
    "demo.docsB.lsBehSuccessHost",
  ],
  materials: {
    summaryKey: "demo.docsB.lsMatSummary",
    items: [
      { label: "PAPER_CARD", noteKey: "demo.docsB.lsMatPaper" },
      { label: "EYEBROW", noteKey: "demo.docsB.lsMatEyebrow" },
    ],
    fragments: ["PAPER_CARD", "EYEBROW"],
    fragmentsNoteKey: "demo.docsB.lsMatFrag",
  },
  related: [
    { route: "scenes/sealed-dossier", label: "SealedDossier", noteKey: "demo.docsB.lsRelSealedDossier" },
    { route: "controls/input", label: "Input", noteKey: "demo.docsB.lsRelInput" },
  ],
};

export const siteNavDocData: DemoDocData = {
  componentName: "SiteNav",
  routeKey: "navigation/site-nav",
  sourcePath: "src/matter/SiteNav/SiteNav.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.sn2When",
    variantGuide: [
      { label: "desktop center", noteKey: "demo.docsB.sn2VarDesktop" },
      { label: "mobile sheet", noteKey: "demo.docsB.sn2VarMobile" },
      { label: 'className="static"', noteKey: "demo.docsB.sn2VarClass" },
    ],
  },
  api: {
    props: [
      { name: "brand", type: "ReactNode", defaultValue: "—", required: true, noteKey: "demo.docsB.sn2PropBrand" },
      { name: "items", type: "SiteNavItem[]", defaultValue: "—", required: true, noteKey: "demo.docsB.sn2PropItems" },
      { name: "actions", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.sn2PropActions" },
      { name: "linkComponent", type: "LinkComponent", defaultValue: "undefined", noteKey: "demo.docsB.sn2PropLink" },
      {
        name: "labels",
        type: "Partial<SiteNavLabels>",
        defaultValue: "undefined",
        noteKey: "demo.docsB.sn2PropLabels",
      },
      { name: "menuId", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.sn2PropMenuId" },
      { name: "collapseKey", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.sn2PropCollapseKey" },
    ],
    types: [
      { name: "SiteNavItem", definition: "{ href: string; label: string; active?: boolean }" },
      { name: "SiteNavLabels", definition: "{ menu: string; open: string; close: string }" },
    ],
    inheritanceKeys: ["demo.docsB.sn2InheritClass"],
  },
  behavior: [
    "demo.docsB.sn2BehAria",
    "demo.docsB.sn2BehHamburger",
    "demo.docsB.sn2BehLinkOnClick",
    "demo.docsB.sn2MatDesktop",
    "demo.docsB.sn2MatMobile",
  ],
  related: [
    { route: "navigation/mobile-menu", label: "MobileMenu", noteKey: "demo.docsB.sn2RelMobileMenu" },
    { route: "layout/page-frame", label: "NavBar", noteKey: "demo.docsB.sn2RelLayoutNav" },
    { route: "brand/wordmark", label: "Wordmark", noteKey: "demo.docsB.sn2RelWordmark" },
  ],
};

export const storyBarDocData: DemoDocData = {
  componentName: "StoryBar",
  routeKey: "layout/story-bar",
  sourcePath: "src/layout/StoryBar.tsx",
  importFrom: "@hezhijie0327/zjdesign/layout",
  overview: {
    whenToUseKey: "demo.docsB.sbWhen",
    variantGuide: [
      { label: "sticky vs static", noteKey: "demo.docsB.sbVarSticky" },
      { label: "scroll-spy", noteKey: "demo.docsB.sbVarSpy" },
    ],
  },
  api: {
    props: [
      {
        name: "sections",
        type: "StorySection[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsB.sbPropSections",
      },
      { name: "label", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.sbPropLabel" },
      { name: "trailing", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.sbPropTrailing" },
      {
        name: "onJump",
        type: "(event: MouseEvent<HTMLAnchorElement>, id: string) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsB.sbPropOnJump",
      },
    ],
    types: [{ name: "StorySection", definition: "{ id: string; no: string; label: string }" }],
    inheritanceKeys: ["demo.docsB.sbInheritClass"],
  },
  behavior: ["demo.docsB.sbBehSpy", "demo.docsB.sbBehJumpHash", "demo.docsB.sbBehOverflow"],
  materials: {
    summaryKey: "demo.docsB.sbMatSummary",
    items: [
      { label: "GLASS", noteKey: "demo.docsB.sbMatGlass" },
      { label: "MEASURE", noteKey: "demo.docsB.sbMatMeasure" },
    ],
    fragments: ["GLASS", "MEASURE"],
    fragmentsNoteKey: "demo.docsB.sbMatFrag",
  },
  related: [
    { route: "navigation/anchor", label: "Anchor", noteKey: "demo.docsB.sbRelAnchor" },
    { route: "navigation/site-nav", label: "SiteNav", noteKey: "demo.docsB.sbRelSiteNav" },
    { route: "layout/page-frame", label: "PageFrame", noteKey: "demo.docsB.sbRelLayoutPageFrame" },
  ],
};

export const proseDocData: DemoDocData = {
  componentName: "Prose",
  routeKey: "markdown/prose",
  sourcePath: "src/markdown/Prose.tsx",
  importFrom: "@hezhijie0327/zjdesign/markdown",
  overview: {
    whenToUseKey: "demo.docsB.prWhen",
    variantGuide: [
      { label: "html (trusted)", noteKey: "demo.docsB.prVarHtml" },
      { label: "needsKatex / onNeedsKatex", noteKey: "demo.docsB.prVarKatex" },
      { label: "islands", noteKey: "demo.docsB.prVarIslands" },
    ],
  },
  api: {
    props: [
      { name: "html", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsB.prPropHtml" },
      { name: "needsKatex", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsB.prPropNeedsKatex" },
      { name: "onNeedsKatex", type: "() => void", defaultValue: "undefined", noteKey: "demo.docsB.prPropOnNeedsKatex" },
      { name: "labels", type: "ProseLabels", defaultValue: "undefined", noteKey: "demo.docsB.prPropLabels" },
      {
        name: "deckPrint",
        type: 'DeckViewerProps["print"]',
        defaultValue: "undefined",
        noteKey: "demo.docsB.prPropDeckPrint",
      },
    ],
    types: [
      {
        name: "ProseLabels",
        definition:
          '{ copyCode?: string; copied?: string; imageReveal?: string; deck?: DeckViewerLabels; lightbox?: LightboxViewerProps["labels"] }',
      },
    ],
    inheritanceKeys: ["demo.docsB.prInheritClass"],
  },
  behavior: [
    "demo.docsB.prBehIslands",
    "demo.docsB.prBehTeardown",
    "demo.docsB.prBehCopy",
    "demo.docsB.prBehLightbox",
    "demo.docsB.prBehFallback",
    "demo.docsB.prMatSummary",
  ],
  related: [
    { route: "markdown/markdown", label: "Markdown", noteKey: "demo.docsB.prRelMarkdown" },
    { route: "markdown/streamdown", label: "Streamdown", noteKey: "demo.docsB.prRelStreamdown" },
    { route: "markdown/reader", label: "Reader", noteKey: "demo.docsB.prRelReader" },
    { route: "media/failed-image", label: "FailedImage", noteKey: "demo.docsB.prRelFailedImage" },
  ],
};

export const failedImageDocData: DemoDocData = {
  componentName: "FailedImage",
  routeKey: "media/failed-image",
  sourcePath: "src/atoms/FailedImage/FailedImage.tsx",
  importFrom: "@hezhijie0327/zjdesign/media",
  overview: {
    whenToUseKey: "demo.docsB.fiWhen",
    variantGuide: [
      { label: "children glyph", noteKey: "demo.docsB.fiVarGlyph" },
      { label: "alt / caption", noteKey: "demo.docsB.fiVarAria" },
    ],
  },
  api: {
    props: [
      { name: "alt", type: "string", defaultValue: '""', noteKey: "demo.docsB.fiPropAlt" },
      { name: "caption", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.fiPropCaption" },
      { name: "children", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.fiPropChildren" },
    ],
    inheritanceKeys: ["demo.docsB.fiInheritClassStyle"],
  },
  behavior: ["demo.docsB.fiBehStatic", "demo.docsB.fiBehDelegate"],
  materials: {
    summaryKey: "demo.docsB.fiMatSummary",
    items: [{ label: "MEDIA_FAILED", noteKey: "demo.docsB.fiMatFailed" }],
    fragments: ["MEDIA_FAILED"],
    fragmentsNoteKey: "demo.docsB.fiMatFrag",
  },
  related: [
    { route: "atoms/image-atom", label: "Image", noteKey: "demo.docsB.fiRelImageAtom" },
    { route: "media/fallback-image", label: "Image failure slot", noteKey: "demo.docsB.fiRelFallbackMedia" },
    { route: "media/progressive-image", label: "ProgressiveImage", noteKey: "demo.docsB.fiRelProgressive" },
    { route: "markdown/prose", label: "Prose", noteKey: "demo.docsB.fiRelProse" },
  ],
};
