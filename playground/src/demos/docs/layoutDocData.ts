// Pure serializable documentation data for layout.tsx component routes.
// Type-only imports only — safe to import directly from Node.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const backToTopDocData = {
  componentName: "BackToTop",
  routeKey: "layout/back-to-top",
  sourcePath: "src/elements/BackToTop/BackToTop.tsx",
  importFrom: "@hezhijie0327/zjdesign/layout",
  overview: {
    whenToUseKey: "demo.docsC.bttWhen",
    variantGuide: [
      { label: 'direction="top" (default)', noteKey: "demo.docsC.bttVarTop" },
      { label: 'direction="bottom"', noteKey: "demo.docsC.bttVarBottom" },
      { label: 'position="fixed" | "absolute"', noteKey: "demo.docsC.bttVarPosition" },
      { label: "visible controlled", noteKey: "demo.docsC.bttVarControlled" },
    ],
  },
  api: {
    props: [
      {
        name: "direction",
        type: "ScrollDirection",
        typeDetail: '"top" | "bottom"',
        defaultValue: '"top"',
        noteKey: "demo.docsC.bttPropDirection",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.bttPropLabel",
      },
      {
        name: "threshold",
        type: "number",
        defaultValue: "400",
        noteKey: "demo.docsC.bttPropThreshold",
      },
      {
        name: "position",
        type: '"fixed" | "absolute"',
        defaultValue: '"fixed"',
        noteKey: "demo.docsC.bttPropPosition",
      },
      {
        name: "visible",
        type: "boolean",
        defaultValue: "—",
        noteKey: "demo.docsC.bttPropVisible",
      },
      {
        name: "onJump",
        type: "() => void",
        defaultValue: "—",
        noteKey: "demo.docsC.bttPropOnJump",
      },
      {
        name: "style",
        type: "CSSProperties",
        defaultValue: "—",
        noteKey: "demo.docsC.bttPropStyle",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.bttPropClassName",
      },
    ],
    types: [{ name: "ScrollDirection", definition: '"top" | "bottom"' }],
    inheritanceKeys: ["demo.docsC.bttInherit"],
  },
  behavior: [
    "demo.docsC.bttBehThreshold",
    "demo.docsC.bttBehAbsoluteNoBottom",
    "demo.docsC.bttBehJumpMotion",
    "demo.docsC.bttBehExitPresence",
    "demo.docsC.bttBehShellAlreadyMounts",
  ],
  materials: {
    summaryKey: "demo.docsC.bttMatSummary",
    items: [
      { label: "GLASS on IconButton ghost", noteKey: "demo.docsC.bttMatGlass" },
      { label: "FAB_STACK bottom-6", noteKey: "demo.docsC.bttMatStack" },
    ],
    fragments: ["GLASS"],
    fragmentsNoteKey: "demo.docsC.bttMatFragNote",
  },
  related: [
    { route: "layout/chassis", label: "Chassis", noteKey: "demo.docsC.relAppShell" },
    { route: "layout/page-frame", label: "Page frame", noteKey: "demo.docsC.relPageFrame" },
  ],
} satisfies DemoDocData;

export const footerDocData = {
  componentName: "Footer",
  routeKey: "layout/footer",
  sourcePath: "src/layout/Footer.tsx",
  importFrom: "@hezhijie0327/zjdesign/layout",
  overview: {
    whenToUseKey: "demo.docsC.footerWhen",
    variantGuide: [
      { label: "default (copyright)", noteKey: "demo.docsC.footerVarDefault" },
      { label: 'copyright="..."', noteKey: "demo.docsC.footerVarHolder" },
      { label: "children override", noteKey: "demo.docsC.footerVarChildren" },
      { label: "copyright={null}", noteKey: "demo.docsC.footerVarNull" },
    ],
  },
  api: {
    props: [
      {
        name: "copyright",
        type: "string | null",
        defaultValue: '"Zhijie Online"',
        noteKey: "demo.docsC.footerPropCopyright",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.footerPropChildren",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.footerPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsC.footerInherit"],
  },
  behavior: ["demo.docsC.footerBehYearClock", "demo.docsC.footerBehNullContrast", "demo.docsC.footerBehGroundTrack"],
  materials: {
    summaryKey: "demo.docsC.footerMatSummary",
    items: [
      { label: "flat bg-bg hairline band", noteKey: "demo.docsC.footerMatGround" },
      { label: "MEASURE inner track", noteKey: "demo.docsC.footerMatMeasure" },
    ],
    fragments: ["MEASURE"],
    fragmentsNoteKey: "demo.docsC.footerMatFragNote",
  },
  related: [
    { route: "layout/chassis", label: "Chassis", noteKey: "demo.docsC.relAppShell" },
    { route: "layout/page-frame", label: "Page frame", noteKey: "demo.docsC.relPageFrame" },
    { route: "feedback/usage-footer", label: "UsageFooter", noteKey: "demo.docsC.relUsageFooter" },
  ],
} satisfies DemoDocData;

export const pageFrameDocData = {
  componentName: "PageFrame",
  routeKey: "layout/page-frame",
  sourcePath: "src/layout/PageFrame.tsx",
  importFrom: "@hezhijie0327/zjdesign/layout",
  overview: {
    whenToUseKey: "demo.docsC.frameWhen",
    variantGuide: [
      { label: "width (3 caps)", noteKey: "demo.docsC.frameVarWidth" },
      { label: 'asideSide="start" | "end"', noteKey: "demo.docsC.frameVarAsideSide" },
      { label: "sticky rail track", noteKey: "demo.docsC.frameVarSticky" },
      { label: "mainClassName", noteKey: "demo.docsC.frameVarMainClass" },
    ],
  },
  api: {
    props: [
      {
        name: "width",
        type: '"reading" | "wide" | "full"',
        typeDetail: "max-w-3xl (48rem) | max-w-6xl (64rem) | uncapped",
        defaultValue: '"reading"',
        noteKey: "demo.docsC.framePropWidth",
      },
      {
        name: "aside",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.framePropAside",
      },
      {
        name: "asideSide",
        type: '"start" | "end"',
        defaultValue: '"start"',
        noteKey: "demo.docsC.framePropAsideSide",
      },
      {
        name: "sticky",
        type: "boolean",
        defaultValue: "true",
        noteKey: "demo.docsC.framePropSticky",
      },
      {
        name: "mainClassName",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.framePropMainClassName",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.framePropClassName",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.framePropChildren",
      },
    ],
    inheritanceKeys: ["demo.docsC.frameInherit"],
  },
  behavior: [
    "demo.docsC.frameBehMeasureNotFrame",
    "demo.docsC.frameBehRailBreakpoints",
    "demo.docsC.frameBehAlignment",
    "demo.docsC.frameBehNestedRule",
    "demo.docsC.frameBehNavBarCenter",
  ],
  materials: {
    summaryKey: "demo.docsC.frameMatSummary",
    items: [
      { label: "MEASURE", noteKey: "demo.docsC.frameMatMeasure" },
      { label: "RAIL_ASIDE", noteKey: "demo.docsC.frameMatRail" },
      { label: "RAIL_STICKY", noteKey: "demo.docsC.frameMatSticky" },
      { label: "FRAME (--frame-measure)", noteKey: "demo.docsC.frameMatFrame" },
    ],
    fragments: ["MEASURE", "RAIL_ASIDE", "RAIL_STICKY"],
    fragmentsNoteKey: "demo.docsC.frameMatFragNote",
  },
  related: [
    { route: "layout/chassis", label: "Chassis", noteKey: "demo.docsC.relAppShell" },
    { route: "layout/footer", label: "Footer", noteKey: "demo.docsC.relFooter" },
    { route: "markdown/reader", label: "Reader & TOC", noteKey: "demo.docsC.relReader" },
  ],
} satisfies DemoDocData;

export const chassisDocData = {
  componentName: "AppShell",
  routeKey: "layout/chassis",
  sourcePath: "src/layout/AppShell.tsx",
  importFrom: "@hezhijie0327/zjdesign/layout",
  overview: {
    whenToUseKey: "demo.docsC.chassisWhen",
    variantGuide: [
      { label: "header omitted / ReactNode / false", noteKey: "demo.docsC.chassisVarHeader" },
      { label: "menu (mobile sheet)", noteKey: "demo.docsC.chassisVarMenu" },
      { label: "fullBleed", noteKey: "demo.docsC.chassisVarFullBleed" },
      { label: "footerCopyright / backToTopLabel", noteKey: "demo.docsC.chassisVarChromeLabels" },
    ],
  },
  api: {
    props: [
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsC.chassisPropChildren",
      },
      {
        name: "header",
        type: "ReactNode",
        typeDetail: "ReactNode includes boolean false — pass false for no header",
        defaultValue: "—",
        noteKey: "demo.docsC.chassisPropHeader",
      },
      {
        name: "brand",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.chassisPropBrand",
      },
      {
        name: "center",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.chassisPropCenter",
      },
      {
        name: "centerClass",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.chassisPropCenterClass",
      },
      {
        name: "actions",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.chassisPropActions",
      },
      {
        name: "menu",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.chassisPropMenu",
      },
      {
        name: "menuLabel",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.chassisPropMenuLabel",
      },
      {
        name: "loading",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsC.chassisPropLoading",
      },
      {
        name: "skipLabel",
        type: "string | boolean",
        defaultValue: "—",
        noteKey: "demo.docsC.chassisPropSkipLabel",
      },
      {
        name: "mainId",
        type: "string",
        defaultValue: '"main-content"',
        noteKey: "demo.docsC.chassisPropMainId",
      },
      {
        name: "footer",
        type: "ReactNode",
        defaultValue: "—",
        noteKey: "demo.docsC.chassisPropFooter",
      },
      {
        name: "footerCopyright",
        type: "string | null",
        defaultValue: "—",
        noteKey: "demo.docsC.chassisPropFooterCopyright",
      },
      {
        name: "backToTopLabel",
        type: "string | boolean",
        defaultValue: "—",
        noteKey: "demo.docsC.chassisPropBackToTopLabel",
      },
      {
        name: "pageNav",
        type: "boolean | PageNavDockProps",
        defaultValue: "—",
        noteKey: "demo.docsC.chassisPropPageNav",
      },
      {
        name: "fullBleed",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsC.chassisPropFullBleed",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        noteKey: "demo.docsC.chassisPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsC.chassisInherit"],
  },
  behavior: [
    "demo.docsC.chassisBehClassOnMain",
    "demo.docsC.chassisBehHeaderFalseMenu",
    "demo.docsC.chassisBehSheetDismiss",
    "demo.docsC.chassisBehFooterRules",
    "demo.docsC.chassisBehThreeIntents",
    "demo.docsC.chassisBehNoNestedExamples",
  ],
  materials: {
    summaryKey: "demo.docsC.chassisMatSummary",
    items: [
      { label: "GLASS_STRONG mobile nav sheet", noteKey: "demo.docsC.chassisMatNav" },
      { label: "SCRIM sheet veil", noteKey: "demo.docsC.chassisMatScrim" },
      { label: "HERO / GRID_PHI / MONITOR_WELL intents", noteKey: "demo.docsC.chassisMatIntents" },
    ],
    fragments: ["GLASS_STRONG", "SCRIM"],
    fragmentsNoteKey: "demo.docsC.chassisMatFragNote",
  },
  related: [
    { route: "layout/page-frame", label: "Page frame", noteKey: "demo.docsC.relPageFrame" },
    { route: "layout/footer", label: "Footer", noteKey: "demo.docsC.relFooter" },
    { route: "layout/back-to-top", label: "BackToTop", noteKey: "demo.docsC.relBackToTop" },
    { route: "layout/mobile-chrome", label: "SafeArea & TabBar", noteKey: "demo.docsC.relMobileChromeShort" },
  ],
} satisfies DemoDocData;
