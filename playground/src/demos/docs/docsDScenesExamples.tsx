// JSX scenario examples for the 8 component-role routes in scenes.tsx.
// Imported ONLY by playground/src/demos/scenes.tsx.
// All examples use local real assets and deterministic props (no broken-src
// mounts, no timers, no network calls) and never import the retired EntityCard name.

import {
  AgendaCard,
  Button,
  EventCard,
  GuideCard,
  ProfileCard,
  ReceiptCard,
  RecipeCard,
  WeatherCard,
} from "@hezhijie0327/zjdesign";
import { CloudSun, Stamp, Wind } from "lucide-react";
import { type ReactNode, useState } from "react";
import type { StringKey } from "../../lib/i18n/en.ts";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

function buildModule(importLines: string[], exportName: string, bodyLines: string[], jsxLines: string[]): string {
  return [
    ...importLines,
    "",
    `export function ${exportName}() {`,
    ...bodyLines.map((line) => `  ${line}`),
    "  return (",
    ...jsxLines.map((line) => `    ${line}`),
    "  );",
    "}",
    "",
  ].join("\n");
}

function docExample(
  id: string,
  filename: string,
  titleKey: StringKey,
  rationaleKey: StringKey,
  code: string,
  specimen: ReactNode,
): DemoDocExample {
  return { id, filename, titleKey, rationaleKey, code, specimen };
}

/* ── EventCard (2) ─────────────────────────────────────────────────────── */

const EVENT_CLICKABLE_CODE = buildModule(
  ['import { EventCard } from "@hezhijie0327/zjdesign";', 'import { useState } from "react";'],
  "EventInteractiveScheduleExample",
  ["const [opened, setOpened] = useState(0);"],
  [
    '<div className="w-full max-w-md space-y-3">',
    '<EventCard day="24" month="DEC" title="Design systems review" description="Token optics, sticky rails and print contracts." meta="16:00 · Room A" onClick={() => setOpened((n) => n + 1)} />',
    '<p className="font-mono text-xs text-ink-3">{"opened count = " + opened}</p>',
    "</div>",
  ],
);

const EVENT_PASSIVE_CODE = buildModule(
  ['import { EventCard } from "@hezhijie0327/zjdesign";'],
  "EventPassivePairExample",
  [],
  [
    '<div className="grid grid-cols-1 w-full min-w-0 gap-4 sm:grid-cols-2">',
    '<EventCard day="24" month="DEC" title="Annual gathering" description="Passive schedule display without lift or button role." meta="Shanghai" />',
    '<EventCard day="07" month="JAN" title="Release day" />',
    "</div>",
  ],
);

/* ── ProfileCard (2) ───────────────────────────────────────────────────── */

const PROFILE_PERSON_CODE = buildModule(
  ['import { Button, ProfileCard } from "@hezhijie0327/zjdesign";'],
  "ProfilePersonSummaryExample",
  [],
  [
    '<div className="w-full max-w-sm">',
    "<ProfileCard",
    '  name="Zhijie He"',
    '  headline="Design systems engineer"',
    '  bio="Building warm paper interfaces from one versioned token contract."',
    '  stats={[{ label: "Posts", value: 128 }, { label: "Stars", value: "4.2k" }]}',
    '  actions={<Button variant="primary" size="sm">Follow</Button>}',
    "/>",
    "</div>",
  ],
);

const PROFILE_ROLE_CODE = buildModule(
  ['import { ProfileCard } from "@hezhijie0327/zjdesign";'],
  "ProfileRoleFallbackExample",
  [],
  [
    '<div className="grid grid-cols-1 w-full min-w-0 gap-4 sm:grid-cols-2">',
    '<ProfileCard name="Entity A" headline="Primary headline" subtitle="Fallback subtitle" bio="Headline wins over subtitle." />',
    '<ProfileCard name="Entity B" subtitle="Fallback subtitle" bio="Only subtitle renders when headline is omitted." />',
    "</div>",
  ],
);

/* ── ReceiptCard (2) ───────────────────────────────────────────────────── */

const RECEIPT_TAPE_CODE = buildModule(
  ['import { ReceiptCard } from "@hezhijie0327/zjdesign";', 'import { Stamp } from "lucide-react";'],
  "ReceiptTapedItemizedExample",
  [],
  [
    '<div className="w-full max-w-sm">',
    "<ReceiptCard",
    '  className="w-full"',
    '  title="Cloud studio"',
    '  meta="2026-12-27"',
    '  lines={[{ label: "Token run", value: "¥1.20" }, { label: "Cache discount", value: "−¥0.12", muted: true }, { label: "Stamp", value: "×1", leading: <Stamp aria-hidden="true" className="size-4" /> }]}',
    '  total="¥1.08"',
    '  totalLabel="Total"',
    '  stampNote="NO. 20261227"',
    '  stamp={<span className="rounded-xs border border-accent px-2 py-1 font-mono text-xs text-accent">PAID</span>}',
    '  tape={{ corner: "center", seed: "doc-receipt-top" }}',
    "/>",
    "</div>",
  ],
);

const RECEIPT_BARE_CODE = buildModule(
  ['import { ReceiptCard } from "@hezhijie0327/zjdesign";'],
  "ReceiptBareMinimalExample",
  [],
  [
    "<ReceiptCard",
    '  title="Corner bakery"',
    '  lines={[{ label: "Sourdough", value: "¥28.00" }, { label: "Coffee", value: "¥18.00" }]}',
    '  total="¥46.00"',
    '  totalLabel="Total"',
    "/>",
  ],
);

/* ── RecipeCard (2) ────────────────────────────────────────────────────── */

const RECIPE_COVER_CODE = buildModule(
  ['import { RecipeCard } from "@hezhijie0327/zjdesign";', 'import { useState } from "react";'],
  "RecipeInteractiveCoverExample",
  ["const [opens, setOpens] = useState(0);"],
  [
    '<div className="w-full max-w-sm space-y-2">',
    '<RecipeCard title="Paper-map noodles" cover="/media/paper-photo.webp" tag="Vegetarian" minutes={25} servings={2} ingredients={["Noodles", "Mushroom", "Scallion"]} onClick={() => setOpens((n) => n + 1)} />',
    '<p className="font-mono text-xs text-ink-3">{"opens = " + opens}</p>',
    "</div>",
  ],
);

const RECIPE_RULED_CODE = buildModule(
  ['import { RecipeCard } from "@hezhijie0327/zjdesign";'],
  "RecipeRuledFallbackExample",
  [],
  ['<div className="w-full max-w-sm">', '<RecipeCard title="Simple citrus tea" tag="Drink" />', "</div>"],
);

/* ── WeatherCard (2) ───────────────────────────────────────────────────── */

const WEATHER_DETAILS_CODE = buildModule(
  ['import { WeatherCard } from "@hezhijie0327/zjdesign";', 'import { CloudSun, Wind } from "lucide-react";'],
  "WeatherCustomDetailsExample",
  [],
  [
    '<div className="w-full max-w-sm">',
    '<WeatherCard place="Shanghai" temperature="18°" condition="Partly cloudy" icon={<CloudSun />} details={[{ icon: <Wind />, label: "Wind", value: "12 km/h" }, { label: "Humidity", value: "62%" }]} />',
    "</div>",
  ],
);

const WEATHER_DEFAULT_CODE = buildModule(
  ['import { WeatherCard } from "@hezhijie0327/zjdesign";'],
  "WeatherDefaultIconExample",
  [],
  [
    '<div className="w-full max-w-xs">',
    '<WeatherCard place="Hangzhou" temperature="22°" condition="Sunny" />',
    "</div>",
  ],
);

/* ── AgendaCard (2) ────────────────────────────────────────────────────── */

const AGENDA_DAY_CODE = buildModule(
  ['import { AgendaCard } from "@hezhijie0327/zjdesign";'],
  "AgendaDayTimelineExample",
  [],
  [
    '<div className="w-full max-w-lg">',
    "<AgendaCard",
    '  title="Workshop day"',
    "  slots={[",
    '    { time: "09:00", title: "Registration", past: true },',
    '    { time: "10:00", title: "Design tokens keynote", description: "Main hall session", active: true, meta: <span className="rounded-xs bg-surface px-1.5 py-0.5 font-mono text-micro text-ink-2">Hall A</span> },',
    '    { time: "11:30", title: "Paper optics lab" },',
    "  ]}",
    "/>",
    "</div>",
  ],
);

const AGENDA_COMPACT_CODE = buildModule(
  ['import { AgendaCard } from "@hezhijie0327/zjdesign";'],
  "AgendaCompactSlotsExample",
  [],
  [
    '<div className="w-full max-w-xs">',
    "<AgendaCard",
    "  slots={[",
    '    { time: "14:00", title: "Standup", past: true },',
    '    { time: "14:30", title: "Review", active: true },',
    '    { time: "16:00", title: "Ship" },',
    "  ]}",
    "/>",
    "</div>",
  ],
);

/* ── GuideCard (2) ─────────────────────────────────────────────────────── */

const GUIDE_DUP_CODE = buildModule(
  ['import { GuideCard } from "@hezhijie0327/zjdesign";'],
  "GuideDuplicateStepsExample",
  [],
  [
    '<div className="w-full max-w-md">',
    '<GuideCard title="Release checklist" lead="Run these in order before tagging." steps={["Run tests", "Review changes", "Review changes", "Tag release"]} />',
    "</div>",
  ],
);

const GUIDE_MIN_CODE = buildModule(
  ['import { GuideCard } from "@hezhijie0327/zjdesign";'],
  "GuideCompactLeadlessExample",
  [],
  [
    '<div className="w-full max-w-sm">',
    '<GuideCard className="p-4" title="Quick start" steps={["Install exact version", "Import tokens CSS", "Render Button"]} />',
    "</div>",
  ],
);

/* ── EntityCard alias route -> ProfileCard align='start' (2) ────────────── */

const ENTITY_START_CODE = buildModule(
  ['import { ProfileCard } from "@hezhijie0327/zjdesign";'],
  "ProfileEntityHeaderExample",
  [],
  [
    '<div className="w-full max-w-md">',
    '<ProfileCard align="start" name="ZJDesign" headline="Shared design system" bio="Warm paper, ink text and amber gold across four products." chips={["tokens", "paper", "amber"]} />',
    "</div>",
  ],
);

const ENTITY_COMPARE_CODE = buildModule(
  ['import { ProfileCard } from "@hezhijie0327/zjdesign";'],
  "ProfileAlignCompareExample",
  [],
  [
    '<div className="grid grid-cols-1 w-full min-w-0 items-start gap-4 sm:grid-cols-2">',
    '<ProfileCard name="ZJ Studio" headline="Desktop suite" bio="Compare default centered anatomy." />',
    '<ProfileCard align="start" name="ZJ Studio" headline="Desktop suite" bio="Entity header anatomy with align start." />',
    "</div>",
  ],
);

export const eventCardDocExamples: readonly DemoDocExample[] = [
  docExample(
    "interactive-keyboard-event",
    "EventCardInteractive.tsx",
    "demo.docsD.eventCard.exInteractiveTitle",
    "demo.docsD.eventCard.exInteractiveWhy",
    EVENT_CLICKABLE_CODE,
    <EventClickableSpecimen />,
  ),
  docExample(
    "passive-minimal-pair",
    "EventCardPassivePair.tsx",
    "demo.docsD.eventCard.exPassiveTitle",
    "demo.docsD.eventCard.exPassiveWhy",
    EVENT_PASSIVE_CODE,
    <div className="grid grid-cols-1 w-full min-w-0 gap-4 sm:grid-cols-2">
      <EventCard
        day="24"
        month="DEC"
        title="Annual gathering"
        description="Passive schedule display without lift or button role."
        meta="Shanghai"
      />
      <EventCard day="07" month="JAN" title="Release day" />
    </div>,
  ),
];

function EventClickableSpecimen() {
  const [opened, setOpened] = useState(0);
  return (
    <div className="w-full max-w-md space-y-3">
      <EventCard
        day="24"
        month="DEC"
        title="Design systems review"
        description="Token optics, sticky rails and print contracts."
        meta="16:00 · Room A"
        onClick={() => setOpened((n) => n + 1)}
      />
      <p className="font-mono text-xs text-ink-3">{`opened count = ${opened}`}</p>
    </div>
  );
}

function ProfilePersonSpecimen() {
  return (
    <div className="w-full max-w-sm">
      <ProfileCard
        name="Zhijie He"
        headline="Design systems engineer"
        bio="Building warm paper interfaces from one versioned token contract."
        stats={[
          { label: "Posts", value: 128 },
          { label: "Stars", value: "4.2k" },
        ]}
        actions={
          <Button variant="primary" size="sm">
            Follow
          </Button>
        }
      />
    </div>
  );
}

function ReceiptTapedSpecimen() {
  return (
    <div className="w-full max-w-sm">
      <ReceiptCard
        className="w-full"
        title="Cloud studio"
        meta="2026-12-27"
        lines={[
          { label: "Token run", value: "¥1.20" },
          { label: "Cache discount", value: "−¥0.12", muted: true },
          { label: "Stamp", value: "×1", leading: <Stamp aria-hidden="true" className="size-4" /> },
        ]}
        total="¥1.08"
        totalLabel="Total"
        stampNote="NO. 20261227"
        stamp={<span className="rounded-xs border border-accent px-2 py-1 font-mono text-xs text-accent">PAID</span>}
        tape={{ corner: "center", seed: "doc-receipt-top" }}
      />
    </div>
  );
}

function RecipeInteractiveSpecimen() {
  const [opens, setOpens] = useState(0);
  return (
    <div className="w-full max-w-sm space-y-2">
      <RecipeCard
        title="Paper-map noodles"
        cover="/media/paper-photo.webp"
        tag="Vegetarian"
        minutes={25}
        servings={2}
        ingredients={["Noodles", "Mushroom", "Scallion"]}
        onClick={() => setOpens((n) => n + 1)}
      />
      <p className="font-mono text-xs text-ink-3">{`opens = ${opens}`}</p>
    </div>
  );
}

export const profileCardDocExamples: readonly DemoDocExample[] = [
  docExample(
    "centered-person-with-actions",
    "ProfileCardPersonSummary.tsx",
    "demo.docsD.profile.exPersonTitle",
    "demo.docsD.profile.exPersonWhy",
    PROFILE_PERSON_CODE,
    <ProfilePersonSpecimen />,
  ),
  docExample(
    "headline-over-subtitle",
    "ProfileCardRoleLine.tsx",
    "demo.docsD.profile.exRoleTitle",
    "demo.docsD.profile.exRoleWhy",
    PROFILE_ROLE_CODE,
    <div className="grid grid-cols-1 w-full min-w-0 gap-4 sm:grid-cols-2">
      <ProfileCard
        name="Entity A"
        headline="Primary headline"
        subtitle="Fallback subtitle"
        bio="Headline wins over subtitle."
      />
      <ProfileCard name="Entity B" subtitle="Fallback subtitle" bio="Only subtitle renders when headline is omitted." />
    </div>,
  ),
];

export const receiptCardDocExamples: readonly DemoDocExample[] = [
  docExample(
    "taped-itemized-stamp",
    "ReceiptCardTapedStamp.tsx",
    "demo.docsD.receipt.exTapeTitle",
    "demo.docsD.receipt.exTapeWhy",
    RECEIPT_TAPE_CODE,
    <ReceiptTapedSpecimen />,
  ),
  docExample(
    "bare-no-stamp-footer",
    "ReceiptCardBareSlip.tsx",
    "demo.docsD.receipt.exBareTitle",
    "demo.docsD.receipt.exBareWhy",
    RECEIPT_BARE_CODE,
    <ReceiptCard
      title="Corner bakery"
      lines={[
        { label: "Sourdough", value: "¥28.00" },
        { label: "Coffee", value: "¥18.00" },
      ]}
      total="¥46.00"
      totalLabel="Total"
    />,
  ),
];

export const recipeCardDocExamples: readonly DemoDocExample[] = [
  docExample(
    "cover-photo-meta-tags",
    "RecipeCardCoverMeta.tsx",
    "demo.docsD.recipe.exCoverTitle",
    "demo.docsD.recipe.exCoverWhy",
    RECIPE_COVER_CODE,
    <RecipeInteractiveSpecimen />,
  ),
  docExample(
    "ruled-cover-minimal",
    "RecipeCardRuledFallback.tsx",
    "demo.docsD.recipe.exRuledTitle",
    "demo.docsD.recipe.exRuledWhy",
    RECIPE_RULED_CODE,
    <div className="w-full max-w-sm">
      <RecipeCard title="Simple citrus tea" tag="Drink" />
    </div>,
  ),
];

export const weatherCardDocExamples: readonly DemoDocExample[] = [
  docExample(
    "custom-icon-mixed-details",
    "WeatherCardDetails.tsx",
    "demo.docsD.weather.exDetailsTitle",
    "demo.docsD.weather.exDetailsWhy",
    WEATHER_DETAILS_CODE,
    <div className="w-full max-w-sm">
      <WeatherCard
        place="Shanghai"
        temperature="18°"
        condition="Partly cloudy"
        icon={<CloudSun />}
        details={[
          { icon: <Wind />, label: "Wind", value: "12 km/h" },
          { label: "Humidity", value: "62%" },
        ]}
      />
    </div>,
  ),
  docExample(
    "default-sun-no-details",
    "WeatherCardDefaultSun.tsx",
    "demo.docsD.weather.exDefaultTitle",
    "demo.docsD.weather.exDefaultWhy",
    WEATHER_DEFAULT_CODE,
    <div className="w-full max-w-xs">
      <WeatherCard place="Hangzhou" temperature="22°" condition="Sunny" />
    </div>,
  ),
];

export const agendaCardDocExamples: readonly DemoDocExample[] = [
  docExample(
    "past-active-upcoming",
    "AgendaCardDayTimeline.tsx",
    "demo.docsD.agenda.exDayTitle",
    "demo.docsD.agenda.exDayWhy",
    AGENDA_DAY_CODE,
    <div className="w-full max-w-lg">
      <AgendaCard
        title="Workshop day"
        slots={[
          { time: "09:00", title: "Registration", past: true },
          {
            time: "10:00",
            title: "Design tokens keynote",
            description: "Main hall session",
            active: true,
            meta: <span className="rounded-xs bg-surface px-1.5 py-0.5 font-mono text-micro text-ink-2">Hall A</span>,
          },
          { time: "11:30", title: "Paper optics lab" },
        ]}
      />
    </div>,
  ),
  docExample(
    "titleless-single-line",
    "AgendaCardCompact.tsx",
    "demo.docsD.agenda.exCompactTitle",
    "demo.docsD.agenda.exCompactWhy",
    AGENDA_COMPACT_CODE,
    <div className="w-full max-w-xs">
      <AgendaCard
        slots={[
          { time: "14:00", title: "Standup", past: true },
          { time: "14:30", title: "Review", active: true },
          { time: "16:00", title: "Ship" },
        ]}
      />
    </div>,
  ),
];

export const guideCardDocExamples: readonly DemoDocExample[] = [
  docExample(
    "duplicate-steps-safe-keys",
    "GuideCardDuplicateSteps.tsx",
    "demo.docsD.guide.exDupTitle",
    "demo.docsD.guide.exDupWhy",
    GUIDE_DUP_CODE,
    <div className="w-full max-w-md">
      <GuideCard
        title="Release checklist"
        lead="Run these in order before tagging."
        steps={["Run tests", "Review changes", "Review changes", "Tag release"]}
      />
    </div>,
  ),
  docExample(
    "compact-leadless-cotton",
    "GuideCardCompactStart.tsx",
    "demo.docsD.guide.exMinimalTitle",
    "demo.docsD.guide.exMinimalWhy",
    GUIDE_MIN_CODE,
    <div className="w-full max-w-sm">
      <GuideCard
        className="p-4"
        title="Quick start"
        steps={["Install exact version", "Import tokens CSS", "Render Button"]}
      />
    </div>,
  ),
];

export const entityCardDocExamples: readonly DemoDocExample[] = [
  docExample(
    "profile-align-start-entity",
    "ProfileEntityHeaderStart.tsx",
    "demo.docsD.entity.exStartTitle",
    "demo.docsD.entity.exStartWhy",
    ENTITY_START_CODE,
    <div className="w-full max-w-md">
      <ProfileCard
        align="start"
        name="ZJDesign"
        headline="Shared design system"
        bio="Warm paper, ink text and amber gold across four products."
        chips={["tokens", "paper", "amber"]}
      />
    </div>,
  ),
  docExample(
    "center-vs-start-alignment",
    "ProfileAlignCompare.tsx",
    "demo.docsD.entity.exCompareTitle",
    "demo.docsD.entity.exCompareWhy",
    ENTITY_COMPARE_CODE,
    <div className="grid grid-cols-1 w-full min-w-0 items-start gap-4 sm:grid-cols-2">
      <ProfileCard name="ZJ Studio" headline="Desktop suite" bio="Compare default centered anatomy." />
      <ProfileCard
        align="start"
        name="ZJ Studio"
        headline="Desktop suite"
        bio="Entity header anatomy with align start."
      />
    </div>,
  ),
];
