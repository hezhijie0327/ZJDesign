// Pure serializable DemoDoc data for the 8 component-role routes in scenes.tsx.
// Type-only imports only; Node-importable and JSON-serializable.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const eventCardDocData: DemoDocData = {
  componentName: "EventCard",
  routeKey: "scenes/event-card",
  sourcePath: "src/matter/EventCard/EventCard.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.eventCard.when",
    variantGuide: [
      { label: "passive (no onClick)", noteKey: "demo.docsD.eventCard.varPassive" },
      { label: "onClick interactive", noteKey: "demo.docsD.eventCard.varInteractive" },
      { label: "minimal slots", noteKey: "demo.docsD.eventCard.varMinimal" },
    ],
  },
  api: {
    props: [
      { name: "day", type: "ReactNode", defaultValue: "—", required: true, noteKey: "demo.docsD.eventCard.propDay" },
      { name: "month", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.eventCard.propMonth" },
      {
        name: "title",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.eventCard.propTitle",
      },
      {
        name: "description",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsD.eventCard.propDescription",
      },
      { name: "meta", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.eventCard.propMeta" },
      {
        name: "onClick",
        type: "() => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.eventCard.propOnClick",
      },
    ],
    inheritanceKeys: ["demo.docsD.eventCard.inhStandalone"],
  },
  behavior: ["demo.docsD.eventCard.behKeys", "demo.docsD.eventCard.behA11y", "demo.docsD.eventCard.behDisc"],
  materials: {
    summaryKey: "demo.docsD.eventCard.matSummary",
    items: [
      { label: "CARD vs CARD_HOVER_LIFT", noteKey: "demo.docsD.eventCard.matPassive" },
      { label: "interactive lift gate", noteKey: "demo.docsD.eventCard.matInteractive" },
    ],
    fragments: ["CARD", "CARD_HOVER_LIFT", "CARD_TITLE", "META"],
    fragmentsNoteKey: "demo.docsD.eventCard.matFrag",
  },
  related: [
    { route: "scenes/agenda-card", label: "AgendaCard", noteKey: "demo.docsD.eventCard.relAgenda" },
    { route: "scenes/weather-card", label: "WeatherCard", noteKey: "demo.docsD.eventCard.relWeather" },
    { route: "feedback/modal", label: "Modal", noteKey: "demo.docsD.eventCard.relModal" },
  ],
};

export const profileCardDocData: DemoDocData = {
  componentName: "ProfileCard",
  routeKey: "scenes/profile-card",
  sourcePath: "src/matter/ProfileCard/ProfileCard.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.profile.when",
    variantGuide: [
      { label: 'align="center" (default)', noteKey: "demo.docsD.profile.varCenter" },
      { label: 'align="start"', noteKey: "demo.docsD.profile.varStart" },
      { label: "headline vs subtitle", noteKey: "demo.docsD.profile.varRoleLine" },
      { label: "avatar & fallback", noteKey: "demo.docsD.profile.varAvatar" },
    ],
  },
  api: {
    props: [
      { name: "name", type: "ReactNode", defaultValue: "—", required: true, noteKey: "demo.docsD.profile.propName" },
      { name: "avatar", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.profile.propAvatar" },
      { name: "headline", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.profile.propHeadline" },
      { name: "subtitle", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.profile.propSubtitle" },
      { name: "bio", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.profile.propBio" },
      { name: "icon", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.profile.propIcon" },
      {
        name: "stats",
        type: "readonly { label: ReactNode; value: ReactNode }[]",
        defaultValue: "undefined",
        noteKey: "demo.docsD.profile.propStats",
      },
      {
        name: "chips",
        type: "readonly ReactNode[]",
        defaultValue: "undefined",
        noteKey: "demo.docsD.profile.propChips",
      },
      {
        name: "attributes",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsD.profile.propAttributes",
      },
      { name: "actions", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.profile.propActions" },
      {
        name: "align",
        type: '"center" | "start"',
        defaultValue: '"center"',
        noteKey: "demo.docsD.profile.varStart",
      },
    ],
    inheritanceKeys: ["demo.docsD.profile.inhStandalone"],
  },
  behavior: ["demo.docsD.profile.behAvatarInitials", "demo.docsD.profile.behPassive"],
  materials: {
    summaryKey: "demo.docsD.profile.matSummary",
    items: [{ label: "CARD / CARD_TITLE", noteKey: "demo.docsD.profile.matShell" }],
    fragments: ["CARD", "CARD_TITLE"],
    fragmentsNoteKey: "demo.docsD.profile.matFrag",
  },
  related: [
    { route: "scenes/entity-card", label: "EntityCard", noteKey: "demo.docsD.profile.relEntity" },
    { route: "scenes/author-card", label: "AuthorCard", noteKey: "demo.docsD.profile.relAuthor" },
    { route: "data/tag", label: "Tag", noteKey: "demo.docsD.profile.relTag" },
    { route: "atoms/avatar", label: "Avatar", noteKey: "demo.docsD.profile.relAvatar" },
  ],
};

export const receiptCardDocData: DemoDocData = {
  componentName: "ReceiptCard",
  routeKey: "scenes/receipt-card",
  sourcePath: "src/matter/ReceiptCard/ReceiptCard.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.receipt.when",
    variantGuide: [
      { label: "bare slip", noteKey: "demo.docsD.receipt.varBare" },
      { label: "tape", noteKey: "demo.docsD.receipt.varTape" },
      { label: "leading / muted lines", noteKey: "demo.docsD.receipt.varLines" },
      { label: "stamp / stampNote", noteKey: "demo.docsD.receipt.varStamp" },
    ],
  },
  api: {
    props: [
      { name: "title", type: "ReactNode", defaultValue: "—", required: true, noteKey: "demo.docsD.receipt.propTitle" },
      { name: "meta", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.receipt.propMeta" },
      {
        name: "lines",
        type: "readonly ReceiptLine[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.receipt.propLines",
      },
      { name: "total", type: "ReactNode", defaultValue: "—", required: true, noteKey: "demo.docsD.receipt.propTotal" },
      {
        name: "totalLabel",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsD.receipt.propTotalLabel",
      },
      { name: "stamp", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.receipt.propStamp" },
      {
        name: "stampNote",
        type: "ReactNode",
        defaultValue: "undefined",
        noteKey: "demo.docsD.receipt.propStampNote",
      },
      {
        name: "tape",
        type: "PaperTapeProps",
        defaultValue: "undefined",
        noteKey: "demo.docsD.receipt.propTape",
      },
    ],
    types: [
      {
        name: "ReceiptLine",
        definition: "{ label: ReactNode; value: ReactNode; muted?: boolean; leading?: ReactNode }",
      },
      { name: "PaperTapeProps", definition: "{ corner?: TapeCorner; seed: string; className?: string }" },
    ],
    inheritanceKeys: ["demo.docsD.receipt.inhClassName"],
  },
  behavior: ["demo.docsD.receipt.behMono", "demo.docsD.receipt.behTruncate", "demo.docsD.receipt.behNoCalc"],
  materials: {
    summaryKey: "demo.docsD.receipt.matSummary",
    items: [{ label: "RECEIPT_LEADER dotted leaders", noteKey: "demo.docsD.receipt.matLines" }],
    fragments: ["CARD_TITLE_SM", "RECEIPT_LEADER"],
    fragmentsNoteKey: "demo.docsD.receipt.matFrag",
  },
  related: [
    { route: "scenes/polaroid", label: "PolaroidCard & ReceiptCard", noteKey: "demo.docsD.receipt.relPolaroid" },
    { route: "data/descriptions", label: "Descriptions", noteKey: "demo.docsD.receipt.relDescriptions" },
    { route: "data/table", label: "Table", noteKey: "demo.docsD.receipt.relTable" },
    { route: "paper/postmark-component", label: "Postmark", noteKey: "demo.docsD.receipt.relPostmark" },
  ],
};

export const recipeCardDocData: DemoDocData = {
  componentName: "RecipeCard",
  routeKey: "scenes/recipe-card",
  sourcePath: "src/matter/RecipeCard/RecipeCard.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.recipe.when",
    variantGuide: [
      { label: "cover photo", noteKey: "demo.docsD.recipe.varCover" },
      { label: "ruled cover (cover omitted)", noteKey: "demo.docsD.recipe.varRuled" },
      { label: "minutes / servings", noteKey: "demo.docsD.recipe.varMeta" },
      { label: "onClick interactive", noteKey: "demo.docsD.recipe.varInteractive" },
    ],
  },
  api: {
    props: [
      { name: "title", type: "ReactNode", defaultValue: "—", required: true, noteKey: "demo.docsD.recipe.propTitle" },
      { name: "cover", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.recipe.propCover" },
      { name: "tag", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.recipe.propTag" },
      { name: "minutes", type: "number", defaultValue: "undefined", noteKey: "demo.docsD.recipe.propMinutes" },
      { name: "servings", type: "number", defaultValue: "undefined", noteKey: "demo.docsD.recipe.propServings" },
      {
        name: "ingredients",
        type: "readonly ReactNode[]",
        defaultValue: "undefined",
        noteKey: "demo.docsD.recipe.propIngredients",
      },
      { name: "onClick", type: "() => void", defaultValue: "undefined", noteKey: "demo.docsD.recipe.propOnClick" },
    ],
    inheritanceKeys: ["demo.docsD.recipe.inhStandalone"],
  },
  behavior: ["demo.docsD.recipe.behImageLoad", "demo.docsD.recipe.behA11y"],
  materials: {
    summaryKey: "demo.docsD.recipe.matSummary",
    items: [
      { label: "aspect-phi + opaque Badge", noteKey: "demo.docsD.recipe.matCover" },
      { label: "CARD vs CARD_HOVER_LIFT", noteKey: "demo.docsD.recipe.matLift" },
    ],
    fragments: ["CARD", "CARD_HOVER_LIFT", "CARD_TITLE"],
    fragmentsNoteKey: "demo.docsD.recipe.matFrag",
  },
  related: [
    { route: "data/tag", label: "Tag", noteKey: "demo.docsD.recipe.relTag" },
    { route: "atoms/image-atom", label: "Image & ImageGrid", noteKey: "demo.docsD.recipe.relImageAtom" },
    { route: "feedback/project-card", label: "ProjectCard", noteKey: "demo.docsD.recipe.relProject" },
    { route: "scenes/event-card", label: "EventCard", noteKey: "demo.docsD.recipe.relEvent" },
  ],
};

export const weatherCardDocData: DemoDocData = {
  componentName: "WeatherCard",
  routeKey: "scenes/weather-card",
  sourcePath: "src/matter/WeatherCard/WeatherCard.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.weather.when",
    variantGuide: [
      { label: "default Sun icon", noteKey: "demo.docsD.weather.varDefaultIcon" },
      { label: "details metrics", noteKey: "demo.docsD.weather.varDetails" },
      { label: "passive CARD", noteKey: "demo.docsD.weather.varStatic" },
    ],
  },
  api: {
    props: [
      { name: "place", type: "ReactNode", defaultValue: "—", required: true, noteKey: "demo.docsD.weather.propPlace" },
      {
        name: "temperature",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.weather.propTemperature",
      },
      {
        name: "condition",
        type: "ReactNode",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.weather.propCondition",
      },
      { name: "icon", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.weather.propIcon" },
      {
        name: "details",
        type: "readonly { icon?: ReactNode; label: ReactNode; value: ReactNode }[]",
        defaultValue: "undefined",
        noteKey: "demo.docsD.weather.propDetails",
      },
    ],
    inheritanceKeys: ["demo.docsD.weather.inhStandalone"],
  },
  behavior: ["demo.docsD.weather.behAria", "demo.docsD.weather.behUnits"],
  materials: {
    summaryKey: "demo.docsD.weather.matSummary",
    items: [{ label: "typography & ICON_TILE_SOFT", noteKey: "demo.docsD.weather.matType" }],
    fragments: ["CARD", "EYEBROW", "ICON_TILE_SOFT"],
    fragmentsNoteKey: "demo.docsD.weather.matFrag",
  },
  related: [
    { route: "feedback/icon", label: "Icon", noteKey: "demo.docsD.weather.relIcon" },
    { route: "scenes/event-card", label: "EventCard", noteKey: "demo.docsD.weather.relEvent" },
    { route: "data/statistic", label: "Statistic", noteKey: "demo.docsD.weather.relStat" },
    { route: "data/descriptions", label: "Descriptions", noteKey: "demo.docsD.weather.relDetailsComp" },
  ],
};

export const agendaCardDocData: DemoDocData = {
  componentName: "AgendaCard",
  routeKey: "scenes/agenda-card",
  sourcePath: "src/matter/AgendaCard/AgendaCard.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.agenda.when",
    variantGuide: [
      { label: "active: true", noteKey: "demo.docsD.agenda.varActive" },
      { label: "past: true", noteKey: "demo.docsD.agenda.varPast" },
      { label: "optional title", noteKey: "demo.docsD.agenda.varTitle" },
      { label: "description & meta", noteKey: "demo.docsD.agenda.varMeta" },
    ],
  },
  api: {
    props: [
      { name: "title", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.agenda.propTitle" },
      {
        name: "slots",
        type: "readonly AgendaSlot[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.agenda.propSlots",
      },
    ],
    types: [
      {
        name: "AgendaSlot",
        definition:
          "{ time: ReactNode; title: ReactNode; description?: ReactNode; meta?: ReactNode; active?: boolean; past?: boolean }",
      },
    ],
    inheritanceKeys: ["demo.docsD.agenda.inhTypes", "demo.docsD.agenda.inhStandalone"],
  },
  behavior: ["demo.docsD.agenda.behStaticList", "demo.docsD.agenda.behBar", "demo.docsD.agenda.behTime"],
  materials: {
    summaryKey: "demo.docsD.agenda.matSummary",
    items: [{ label: "active band", noteKey: "demo.docsD.agenda.matActive" }],
    fragments: ["CARD", "CARD_TITLE"],
    fragmentsNoteKey: "demo.docsD.agenda.matFrag",
  },
  related: [
    { route: "scenes/event-card", label: "EventCard", noteKey: "demo.docsD.agenda.relEvent" },
    { route: "navigation/steps", label: "Steps", noteKey: "demo.docsD.agenda.relSteps" },
    { route: "atoms/badge", label: "Badge", noteKey: "demo.docsD.agenda.relBadge" },
    { route: "data/tag", label: "Tag", noteKey: "demo.docsD.agenda.relTag" },
  ],
};

export const guideCardDocData: DemoDocData = {
  componentName: "GuideCard",
  routeKey: "scenes/guide-card",
  sourcePath: "src/matter/GuideCard/GuideCard.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.guide.when",
    variantGuide: [
      { label: "title + lead + steps", noteKey: "demo.docsD.guide.varDefault" },
      { label: "auto numbers", noteKey: "demo.docsD.guide.varNumbers" },
      { label: "duplicate steps", noteKey: "demo.docsD.guide.varDuplicates" },
    ],
  },
  api: {
    props: [
      { name: "title", type: "ReactNode", defaultValue: "—", required: true, noteKey: "demo.docsD.guide.propTitle" },
      { name: "lead", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.guide.propLead" },
      {
        name: "steps",
        type: "readonly ReactNode[]",
        defaultValue: "—",
        required: true,
        noteKey: "demo.docsD.guide.propSteps",
      },
    ],
    inheritanceKeys: ["demo.docsD.guide.inhStandalone"],
  },
  behavior: ["demo.docsD.guide.behKeys", "demo.docsD.guide.behOrdered"],
  materials: {
    summaryKey: "demo.docsD.guide.matSummary",
    items: [{ label: "unruled step rhythm", noteKey: "demo.docsD.guide.matSteps" }],
    fragments: ["CARD_TITLE", "PAPER_CARD"],
    fragmentsNoteKey: "demo.docsD.guide.matFrag",
  },
  related: [
    { route: "paper/paper-note", label: "paper-note", noteKey: "demo.docsD.guide.relPaperSheet" },
    { route: "navigation/steps", label: "Steps", noteKey: "demo.docsD.guide.relSteps" },
    { route: "scenes/agenda-card", label: "AgendaCard", noteKey: "demo.docsD.guide.relAgenda" },
    { route: "data/tag", label: "Tag", noteKey: "demo.docsD.guide.relTag" },
  ],
};

// Retired alias page: documents ProfileCard align='start' with NO parallel invented EntityCard props.
export const entityCardDocData: DemoDocData = {
  componentName: "ProfileCard",
  routeKey: "scenes/entity-card",
  sourcePath: "src/matter/ProfileCard/ProfileCard.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.entity.when",
    variantGuide: [
      { label: 'ProfileCard align="start"', noteKey: "demo.docsD.entity.varStart" },
      { label: "chips / attributes", noteKey: "demo.docsD.entity.varChips" },
      { label: "full ProfileCardProps", noteKey: "demo.docsD.entity.varFullApi" },
    ],
  },
  api: {
    props: [
      {
        name: "align",
        type: '"center" | "start"',
        defaultValue: '"center"',
        noteKey: "demo.docsD.entity.propAlign",
      },
    ],
    inheritanceKeys: ["demo.docsD.entity.inhProps", "demo.docsD.entity.inhBoundary"],
  },
  behavior: ["demo.docsD.entity.behTruncate", "demo.docsD.entity.behAlignLeft", "demo.docsD.entity.behAvatarMd"],
  related: [
    { route: "scenes/profile-card", label: "ProfileCard", noteKey: "demo.docsD.entity.relProfile" },
    { route: "scenes/author-card", label: "AuthorCard", noteKey: "demo.docsD.entity.relAuthor" },
    { route: "data/tag", label: "Tag", noteKey: "demo.docsD.entity.relTag" },
  ],
};
