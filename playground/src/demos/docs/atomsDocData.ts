// Pure serializable atoms documentation data — Node-importable for the
// agent-docs generator (type-only imports; zero JSX/React runtime imports).

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const badgeDocData: DemoDocData = {
  componentName: "Badge",
  routeKey: "atoms/badge",
  sourcePath: "src/atoms/Badge/Badge.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.bdgWhen",
    variantGuide: [
      { label: "tone", noteKey: "demo.docsB.bdgVarTone" },
      { label: "variant", noteKey: "demo.docsB.bdgVarVariant" },
      { label: "size", noteKey: "demo.docsB.bdgVarSize" },
      { label: "Workbench vs component default", noteKey: "demo.docsB.bdgVarBench" },
    ],
  },
  api: {
    props: [
      {
        name: "tone",
        type: "BadgeTone",
        typeDetail: '"neutral" | "accent" | "ok" | "danger" | "warning"',
        defaultValue: '"neutral"',
        noteKey: "demo.docsB.bdgPropTone",
      },
      {
        name: "variant",
        type: "BadgeVariant",
        typeDetail: '"soft" | "solid" | "outline"',
        defaultValue: '"soft"',
        noteKey: "demo.docsB.bdgPropVariant",
      },
      {
        name: "size",
        type: "BadgeSize",
        typeDetail: '"sm" | "xs"',
        defaultValue: '"sm"',
        noteKey: "demo.docsB.bdgPropSize",
      },
      { name: "mono", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.bdgPropMono" },
      { name: "children", type: "ReactNode", defaultValue: "—", required: true, noteKey: "demo.docsB.bdgPropChildren" },
    ],
    types: [
      { name: "BadgeTone", definition: '"neutral" | "accent" | "ok" | "danger" | "warning"' },
      { name: "BadgeVariant", definition: '"soft" | "solid" | "outline"' },
      { name: "BadgeSize", definition: '"sm" | "xs"' },
    ],
    inheritanceKeys: ["demo.docsB.bdgInheritClass"],
  },
  behavior: ["demo.docsB.bdgBehSpan", "demo.docsB.bdgBehMatrix", "demo.docsB.bdgBehXs"],
  materials: {
    summaryKey: "demo.docsB.bdgMatSummary",
    items: [
      { label: "BADGE", noteKey: "demo.docsB.bdgMatBase" },
      { label: "BADGE_SOFT_ACCENT", noteKey: "demo.docsB.bdgMatSoft" },
      { label: "BADGE_SOLID_ACCENT", noteKey: "demo.docsB.bdgMatSolid" },
      { label: "BADGE_OUTLINE_ACCENT", noteKey: "demo.docsB.bdgMatOutline" },
    ],
    fragments: [
      "BADGE",
      "BADGE_SOFT_ACCENT",
      "BADGE_SOLID_ACCENT",
      "BADGE_OUTLINE_ACCENT",
      "BADGE_SOFT_NEUTRAL",
      "BADGE_SOLID_NEUTRAL",
    ],
    fragmentsNoteKey: "demo.docsB.bdgMatFrag",
  },
  related: [
    { route: "controls/button", label: "Button", noteKey: "demo.docsB.bdgRelButton" },
    { route: "data/tag", label: "Tag", noteKey: "demo.docsB.bdgRelTag" },
    { route: "data/meta", label: "Meta", noteKey: "demo.docsB.bdgRelMeta" },
  ],
};

export const avatarDocData: DemoDocData = {
  componentName: "Avatar",
  routeKey: "atoms/avatar",
  sourcePath: "src/atoms/Avatar/Avatar.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.avWhen",
    variantGuide: [
      { label: "tone", noteKey: "demo.docsB.avVarTone" },
      { label: "decorative", noteKey: "demo.docsB.avVarDecorative" },
      { label: "fallback", noteKey: "demo.docsB.avVarFallback" },
    ],
  },
  api: {
    props: [
      { name: "name", type: "string", defaultValue: '""', noteKey: "demo.docsB.avPropName" },
      { name: "src", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.avPropSrc" },
      {
        name: "size",
        type: "AvatarSize",
        typeDetail: '"xs" | "sm" | "md" | "lg"',
        defaultValue: '"md"',
        noteKey: "demo.docsB.avPropSize",
      },
      {
        name: "tone",
        type: "AvatarTone",
        typeDetail: '"accent" | "neutral"',
        defaultValue: '"accent"',
        noteKey: "demo.docsB.avPropTone",
      },
      { name: "fallback", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.avPropFallback" },
      { name: "decorative", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.avPropDecorative" },
    ],
    types: [
      { name: "AvatarSize", definition: '"xs" | "sm" | "md" | "lg"' },
      { name: "AvatarTone", definition: '"accent" | "neutral"' },
    ],
    inheritanceKeys: ["demo.docsB.avInheritClassStyle"],
  },
  behavior: ["demo.docsB.avBehGrapheme", "demo.docsB.avBehReset", "demo.docsB.avBehDom"],
  related: [
    { route: "data/group-avatar", label: "GroupAvatar", noteKey: "demo.docsB.avRelGroupAvatar" },
    { route: "data/favicon", label: "Favicon", noteKey: "demo.docsB.avRelFavicon" },
    { route: "scenes/profile-card", label: "ProfileCard", noteKey: "demo.docsB.avRelProfileCard" },
    { route: "data/service-icon", label: "ServiceIcon", noteKey: "demo.docsB.avRelServiceIcon" },
  ],
};

export const spinnerSkeletonDocData: DemoDocData = {
  componentName: "Spinner",
  routeKey: "atoms/spinner-skeleton",
  sourcePath: "src/atoms/Spinner/Spinner.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.ssWhen",
    variantGuide: [
      { label: "label", noteKey: "demo.docsB.ssVarLabelled" },
      { label: "decorative Spinner", noteKey: "demo.docsB.ssVarDeco" },
      { label: "size", noteKey: "demo.docsB.ssVarSizes" },
    ],
  },
  api: {
    props: [
      {
        name: "size",
        type: "SpinnerSize",
        typeDetail: "3 | 3.5 | 4 | 5",
        defaultValue: "3.5",
        noteKey: "demo.docsB.ssPropSize",
      },
      { name: "label", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.ssPropLabel" },
    ],
    types: [
      { name: "SpinnerSize", definition: "3 | 3.5 | 4 | 5" },
      { name: "SkeletonProps", definition: "{ className?: string; children?: ReactNode }" },
    ],
    inheritanceKeys: ["demo.docsB.ssInheritClass"],
  },
  behavior: ["demo.docsB.ssBehSpin", "demo.docsB.ssBehSkeleton", "demo.docsB.ssBehBusy"],
  related: [
    { route: "feedback/skeleton", label: "Skeleton", noteKey: "demo.docsB.ssRelSkeleton" },
    { route: "feedback/progress-bar", label: "ProgressBar", noteKey: "demo.docsB.ssRelProgressBar" },
    { route: "data/elapsed-time", label: "ElapsedTime", noteKey: "demo.docsB.ssRelElapsed" },
  ],
};

export const imageAtomDocData: DemoDocData = {
  componentName: "Image",
  routeKey: "atoms/image-atom",
  sourcePath: "src/atoms/Image/Image.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.imgWhen",
    variantGuide: [
      { label: "fit", noteKey: "demo.docsB.imgVarFit" },
      { label: "fade", noteKey: "demo.docsB.imgVarFade" },
      { label: "ImageGrid", noteKey: "demo.docsB.imgVarGridWall" },
    ],
  },
  api: {
    props: [
      { name: "src", type: "string", defaultValue: "undefined", noteKey: "demo.docsB.imgPropSrc" },
      {
        name: "fit",
        type: '"cover" | "contain"',
        defaultValue: '"cover"',
        noteKey: "demo.docsB.imgPropFit",
      },
      { name: "caption", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.imgPropCaption" },
      { name: "fallback", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsB.imgPropFallback" },
      {
        name: "fallbackClassName",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsB.imgPropFallbackClass",
      },
      { name: "hideOnError", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.imgPropHideOnError" },
      { name: "graceMs", type: "number", defaultValue: "undefined", noteKey: "demo.docsB.imgPropGraceMs" },
      { name: "eager", type: "boolean", defaultValue: "false", noteKey: "demo.docsB.imgPropEager" },
      { name: "loading", type: '"eager" | "lazy"', defaultValue: "undefined", noteKey: "demo.docsB.imgPropLoading" },
      { name: "fade", type: "boolean", defaultValue: "true", noteKey: "demo.docsB.imgPropFade" },
    ],
    types: [
      { name: "ImageGridItem", definition: "{ src: string; alt: string }" },
      {
        name: "ImageGridProps",
        definition:
          "{ items: readonly ImageGridItem[]; columns?: 2 | 3 | 4; gap?: string; className?: string; onImageClick?: (index: number) => void }",
      },
    ],
    inheritanceKeys: ["demo.docsB.imgInheritNative", "demo.docsB.imgInheritClass"],
  },
  behavior: [
    "demo.docsB.imgBehHandlers",
    "demo.docsB.imgBehFailureAria",
    "demo.docsB.imgBehGrace",
    "demo.docsB.imgBehGrid",
  ],
  materials: {
    summaryKey: "demo.docsB.imgMatSummary",
    items: [{ label: "MEDIA_FAILED", noteKey: "demo.docsB.imgMatFailed" }],
    fragments: ["MEDIA_FAILED"],
    fragmentsNoteKey: "demo.docsB.imgMatFrag",
  },
  related: [
    { route: "media/failed-image", label: "FailedImage", noteKey: "demo.docsB.imgRelFailedImage" },
    { route: "media/progressive-image", label: "ProgressiveImage", noteKey: "demo.docsB.imgRelProgressive" },
    { route: "media/fallback-image", label: "Image failure slot", noteKey: "demo.docsB.imgRelFallbackMedia" },
    { route: "feedback/lightbox", label: "Lightbox", noteKey: "demo.docsB.imgRelLightbox" },
  ],
};

export const readoutsDocData: DemoDocData = {
  componentName: "Statistic",
  routeKey: "atoms/readouts",
  sourcePath: "src/atoms/Statistic/Statistic.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsB.roWhen",
    variantGuide: [
      { label: "numeric cluster", noteKey: "demo.docsB.roVarNumbers" },
      { label: "time & type cluster", noteKey: "demo.docsB.roVarTimeType" },
    ],
  },
  related: [
    { route: "data/statistic", label: "Statistic", noteKey: "demo.docsB.roRelStatistic" },
    { route: "data/animated-number", label: "AnimatedNumber", noteKey: "demo.docsB.roRelAnimated" },
    { route: "data/elapsed-time", label: "ElapsedTime", noteKey: "demo.docsB.roRelElapsed" },
    { route: "feedback/typography", label: "Text", noteKey: "demo.docsB.roRelText" },
  ],
};
