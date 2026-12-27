// Pure serializable DemoDoc payloads — type-only imports only; Node-importable
// with zero JSX or React runtime imports. Generated copy keys live in demo.docsA.*.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const wordmarkDocData: DemoDocData = {
  componentName: "Wordmark",
  routeKey: "brand/wordmark",
  sourcePath: "src/brand/Wordmark.tsx",
  importFrom: "@hezhijie0327/zjdesign/brand",
  overview: {
    whenToUseKey: "demo.docsA.wmWhen",
    variantGuide: [
      {
        label: "children text",
        noteKey: "demo.docsA.wmVarText",
      },
      {
        label: "className",
        noteKey: "demo.docsA.wmVarClass",
      },
      {
        label: "dotClassName",
        noteKey: "demo.docsA.wmVarDot",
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
        noteKey: "demo.docsA.wmPropChildren",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.wmPropClassName",
      },
      {
        name: "dotClassName",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.wmPropDotClassName",
      },
    ],
    inheritanceKeys: ["demo.docsA.wmInhExports", "demo.docsA.wmInhAriaDot"],
  },
  behavior: ["demo.docsA.wmBehDotGeometry", "demo.docsA.wmBehNoWrap"],
  materials: {
    summaryKey: "demo.docsA.wmMatSummary",
    items: [
      {
        label: "BRAND_DOT",
        noteKey: "demo.docsA.wmMatDot",
      },
    ],
    fragments: ["BRAND_DOT"],
    fragmentsNoteKey: "demo.docsA.wmMatNote",
  },
  related: [
    {
      route: "brand/family-mark",
      label: "FamilyMark",
      noteKey: "demo.docsA.wmRelFamily",
    },
    {
      route: "brand/og-card",
      label: "OgCard",
      noteKey: "demo.docsA.wmRelOg",
    },
    {
      route: "layout/chassis",
      label: "Chassis",
      noteKey: "demo.docsA.wmRelChassis",
    },
  ],
};

export const ogCardDocData: DemoDocData = {
  componentName: "OgCard",
  routeKey: "brand/og-card",
  sourcePath: "src/brand/OgCard.tsx",
  importFrom: "@hezhijie0327/zjdesign/brand",
  overview: {
    whenToUseKey: "demo.docsA.ogWhen",
    variantGuide: [
      {
        label: "forceLight=true (default)",
        noteKey: "demo.docsA.ogVarForceLight",
      },
      {
        label: "forceLight={false}",
        noteKey: "demo.docsA.ogVarFollow",
      },
      {
        label: "Fixed 1200×630 canvas",
        noteKey: "demo.docsA.ogVarFixed",
      },
    ],
  },
  api: {
    props: [
      {
        name: "kicker",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.ogPropKicker",
      },
      {
        name: "title",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.ogPropTitle",
      },
      {
        name: "motto",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.ogPropMotto",
      },
      {
        name: "author",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.ogPropAuthor",
      },
      {
        name: "host",
        type: "string",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsA.ogPropHost",
      },
      {
        name: "lang",
        type: "string",
        defaultValue: '"zh-CN"',
        noteKey: "demo.docsA.ogPropLang",
      },
      {
        name: "forceLight",
        type: "boolean",
        defaultValue: "true",
        noteKey: "demo.docsA.ogPropForceLight",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.ogPropClassName",
      },
    ],
    inheritanceKeys: ["demo.docsA.ogInhSelectorHook", "demo.docsA.ogInhSubpath"],
  },
  behavior: ["demo.docsA.ogBehPhysicalAnchors", "demo.docsA.ogBehFlexCenter"],
  related: [
    {
      route: "brand/wordmark",
      label: "Wordmark",
      noteKey: "demo.docsA.ogRelWordmark",
    },
    {
      route: "brand/family-mark",
      label: "FamilyMark",
      noteKey: "demo.docsA.ogRelFamily",
    },
    {
      route: "layout/chassis",
      label: "Chassis",
      noteKey: "demo.docsA.ogRelChassis",
    },
  ],
};

export const familyMarkDocData: DemoDocData = {
  componentName: "FamilyMark",
  routeKey: "brand/family-mark",
  sourcePath: "src/brand/FamilyMark.tsx",
  importFrom: "@hezhijie0327/zjdesign/brand",
  overview: {
    whenToUseKey: "demo.docsA.fmWhen",
    variantGuide: [
      {
        label: "product",
        noteKey: "demo.docsA.fmVarProduct",
      },
      {
        label: "glyph",
        noteKey: "demo.docsA.fmVarGlyph",
      },
      {
        label: "hideDot",
        noteKey: "demo.docsA.fmVarHideDot",
      },
      {
        label: "label",
        noteKey: "demo.docsA.fmVarLabel",
      },
    ],
  },
  api: {
    props: [
      {
        name: "product",
        type: "FamilyMarkKey",
        typeDetail: '"blog" | "search" | "kvm" | "studio" | "design"',
        defaultValue: "undefined",
        noteKey: "demo.docsA.fmPropProduct",
      },
      {
        name: "glyph",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.fmPropGlyph",
      },
      {
        name: "size",
        type: "number",
        defaultValue: "30",
        noteKey: "demo.docsA.fmPropSize",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.fmPropLabel",
      },
      {
        name: "hideDot",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsA.fmPropHideDot",
      },
      {
        name: "strokeWidth",
        type: "number",
        defaultValue: "13",
        noteKey: "demo.docsA.fmPropStrokeWidth",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.fmPropClassName",
      },
    ],
    types: [
      {
        name: "FamilyMarkKey",
        definition:
          '"blog" | "search" | "kvm" | "studio" | "design" — matches FAMILY_MARK_KEYS and favicons/{key}.svg artwork',
      },
    ],
    inheritanceKeys: ["demo.docsA.fmInhGradientIds", "demo.docsA.fmInhColors"],
  },
  behavior: ["demo.docsA.fmBehCanonicalShapes", "demo.docsA.fmBehSvgArtwork"],
  related: [
    {
      route: "brand/wordmark",
      label: "Wordmark",
      noteKey: "demo.docsA.fmRelWordmark",
    },
    {
      route: "brand/og-card",
      label: "OgCard",
      noteKey: "demo.docsA.fmRelOg",
    },
    {
      route: "data/favicon",
      label: "Favicon",
      noteKey: "demo.docsA.fmRelFavicon",
    },
    {
      route: "data/service-icon",
      label: "ServiceIcon",
      noteKey: "demo.docsA.fmRelService",
    },
  ],
};

export const backToTopDocData: DemoDocData = {
  componentName: "BackToTop",
  routeKey: "brand/scroll-to",
  sourcePath: "src/elements/BackToTop/BackToTop.tsx",
  importFrom: "@hezhijie0327/zjdesign/layout",
  overview: {
    whenToUseKey: "demo.docsA.bttWhen",
    variantGuide: [
      {
        label: 'direction="top"',
        noteKey: "demo.docsA.bttVarTop",
      },
      {
        label: 'direction="bottom"',
        noteKey: "demo.docsA.bttVarBottom",
      },
      {
        label: "visible + onJump (inner scrollers)",
        noteKey: "demo.docsA.bttVarControlled",
      },
    ],
  },
  api: {
    props: [
      {
        name: "direction",
        type: "ScrollDirection",
        typeDetail: '"top" | "bottom"',
        defaultValue: '"top"',
        noteKey: "demo.docsA.bttPropDirection",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.bttPropLabel",
      },
      {
        name: "threshold",
        type: "number",
        defaultValue: "400",
        noteKey: "demo.docsA.bttPropThreshold",
      },
      {
        name: "position",
        type: '"fixed" | "absolute"',
        defaultValue: '"fixed"',
        noteKey: "demo.docsA.bttPropPosition",
      },
      {
        name: "visible",
        type: "boolean",
        defaultValue: "undefined",
        noteKey: "demo.docsA.bttPropVisible",
      },
      {
        name: "onJump",
        type: "() => void",
        defaultValue: "undefined",
        noteKey: "demo.docsA.bttPropOnJump",
      },
      {
        name: "style",
        type: "CSSProperties",
        defaultValue: "undefined",
        noteKey: "demo.docsA.bttPropStyle",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsA.bttPropClassName",
      },
    ],
    types: [
      {
        name: "ScrollDirection",
        definition: '"top" | "bottom"',
      },
    ],
    inheritanceKeys: ["demo.docsA.bttInhIconButton", "demo.docsA.bttInhFabStack"],
  },
  behavior: ["demo.docsA.bttBehExitPresence", "demo.docsA.bttBehScrollListener", "demo.docsA.bttBehReducedMotion"],
  materials: {
    summaryKey: "demo.docsA.bttMatSummary",
    items: [
      {
        label: "GLASS",
        noteKey: "demo.docsA.bttMatGlass",
      },
    ],
    fragments: ["GLASS"],
    fragmentsNoteKey: "demo.docsA.bttMatNote",
  },
  related: [
    {
      route: "layout/back-to-top",
      label: "BackToTop",
      noteKey: "demo.docsA.bttRelCanonical",
    },
    {
      route: "layout/chassis",
      label: "Chassis",
      noteKey: "demo.docsA.bttRelChassis",
    },
    {
      route: "controls/icon-button",
      label: "IconButton",
      noteKey: "demo.docsA.bttRelIconBtn",
    },
    {
      route: "controls/tooltip",
      label: "Tooltip",
      noteKey: "demo.docsA.bttRelTooltip",
    },
  ],
};
