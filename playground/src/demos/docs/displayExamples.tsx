// JSX scenario examples for display/composite documentation — imported ONLY
// by the lazy display demo module (playground/src/demos/display.tsx).

import {
  BareLink,
  CapList,
  Icon,
  PostNav,
  ProjectCard,
  SearchBox,
  SectionHeading,
  Tabs,
  Text,
} from "@hezhijie0327/zjdesign";
import { Camera, Printer, Search } from "lucide-react";
import { useState } from "react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

export const textExamples: readonly DemoDocExample[] = [
  {
    id: "text-voice-tracks",
    titleKey: "demo.docsB.txtExTitle",
    rationaleKey: "demo.docsB.txtExWhy",
    filename: "TextVoiceTracks.tsx",
    code: `import { Text } from "@hezhijie0327/zjdesign";

export function TextVoiceTracks() {
  return (
    <div className="flex flex-col gap-2">
      <Text as="p" font="serif" size="lg" tone="ink">
        Editorial serif voice on warm cotton paper
      </Text>
      <Text as="p" size="base" tone="ink">
        Sans body copy at the base tier for readable paragraphs.
      </Text>
      <Text as="p" font="mono" size="xs" tone="ink-3">
        meta readout · 2026-12-28 · 12px floor
      </Text>
      <Text size="sm" tone="accent" weight="medium">
        Accent emphasis label
      </Text>
    </div>
  );
}
`,
    specimen: (
      <div className="flex flex-col gap-2">
        <Text as="p" font="serif" size="lg" tone="ink">
          Editorial serif voice on warm cotton paper
        </Text>
        <Text as="p" size="base" tone="ink">
          Sans body copy at the base tier for readable paragraphs.
        </Text>
        <Text as="p" font="mono" size="xs" tone="ink-3">
          meta readout · 2026-12-28 · 12px floor
        </Text>
        <Text size="sm" tone="accent" weight="medium">
          Accent emphasis label
        </Text>
      </div>
    ),
  },
];

export const iconExamples: readonly DemoDocExample[] = [
  {
    id: "icon-labels-sizes",
    titleKey: "demo.docsB.icnExTitle",
    rationaleKey: "demo.docsB.icnExWhy",
    filename: "IconSizesAndLabels.tsx",
    code: `import { Icon } from "@hezhijie0327/zjdesign";
import { Camera, Printer } from "lucide-react";

export function IconSizesAndLabels() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      <Icon label="Print status: ready" size={5}>
        <Printer aria-hidden="true" />
      </Icon>
      <span className="inline-flex items-center gap-2 text-sm text-ink-2">
        <Icon size={3}>
          <Camera aria-hidden="true" />
        </Icon>
        <Icon size={4}>
          <Camera aria-hidden="true" />
        </Icon>
        <Icon size={4.5}>
          <Camera aria-hidden="true" />
        </Icon>
        Capture sizes 3 / 4 / 4.5
      </span>
    </div>
  );
}
`,
    specimen: (
      <div className="flex flex-wrap items-center gap-5">
        <Icon label="Print status: ready" size={5}>
          <Printer aria-hidden="true" />
        </Icon>
        <span className="inline-flex items-center gap-2 text-sm text-ink-2">
          <Icon size={3}>
            <Camera aria-hidden="true" />
          </Icon>
          <Icon size={4}>
            <Camera aria-hidden="true" />
          </Icon>
          <Icon size={4.5}>
            <Camera aria-hidden="true" />
          </Icon>
          Capture sizes 3 / 4 / 4.5
        </span>
      </div>
    ),
  },
];

export const sectionHeadingExamples: readonly DemoDocExample[] = [
  {
    id: "section-heading-plain-as",
    titleKey: "demo.docsB.secExPlainTitle",
    rationaleKey: "demo.docsB.secExPlainWhy",
    filename: "SectionHeadingPlainAsH3.tsx",
    code: `import { SectionHeading } from "@hezhijie0327/zjdesign";

export function SectionHeadingPlainAsH3() {
  return (
    <SectionHeading
      as="h3"
      className="mb-0"
      description="Plain variant supports description and right-side hint; h3 override keeps outline order inside an h2 card."
      en="EXAMPLE"
      eyebrow="03"
      hint="12 items"
      level={2}
      title="Calibrated settings"
      variant="plain"
    />
  );
}
`,
    specimen: (
      <SectionHeading
        as="h3"
        className="mb-0"
        description="Plain variant supports description and right-side hint; h3 override keeps outline order inside an h2 card."
        en="EXAMPLE"
        eyebrow="03"
        hint="12 items"
        level={2}
        title="Calibrated settings"
        variant="plain"
      />
    ),
  },
  {
    id: "section-heading-rule-edge",
    titleKey: "demo.docsB.secExRuleTitle",
    rationaleKey: "demo.docsB.secExRuleWhy",
    filename: "SectionHeadingRuleEdge.tsx",
    code: `import { SectionHeading } from "@hezhijie0327/zjdesign";

export function SectionHeadingRuleEdge() {
  return (
    <div className="w-full max-w-full">
      <SectionHeading eyebrow="01" hint="2026" title="Selected work" />
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full">
        <SectionHeading eyebrow="01" hint="2026" title="Selected work" />
      </div>
    ),
  },
];

export const projectCardExamples: readonly DemoDocExample[] = [
  {
    id: "project-card-wide-compact",
    titleKey: "demo.docsB.pcExWideCompactTitle",
    rationaleKey: "demo.docsB.pcExWideCompactWhy",
    filename: "ProjectCardWideCompactH3.tsx",
    code: `import { ProjectCard } from "@hezhijie0327/zjdesign";

export function ProjectCardWideCompactH3() {
  return (
    <div className="w-full max-w-full">
      <ProjectCard
        compact
        date="2026-12"
        description="Metasearch with one AI answer thread and cited sources."
        domain="search.example.dev"
        heading="h3"
        index={4}
        link="#/feedback/project-card"
        linkComponent={({ href, className, children }) => (
          <a className={className} href={href} onClick={(event) => event.preventDefault()}>
            {children}
          </a>
        )}
        mediaAspect="wide"
        title="ZJSearch — Metasearch"
      />
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full">
        <ProjectCard
          compact
          date="2026-12"
          description="Metasearch with one AI answer thread and cited sources."
          domain="search.example.dev"
          heading="h3"
          index={4}
          link="#/feedback/project-card"
          linkComponent={({ href, className, children }) => (
            <a className={className} href={href} onClick={(event) => event.preventDefault()}>
              {children}
            </a>
          )}
          mediaAspect="wide"
          title="ZJSearch — Metasearch"
        />
      </div>
    ),
  },
];

const TABS_PILL_ITEMS = [
  { id: "all", label: "All", badge: "24" },
  { id: "pinned", label: "Pinned", badge: "5" },
  { id: "archived", label: "Archived" },
] as const;

type PillTabId = "all" | "pinned" | "archived";

function TabsPillSpecimen() {
  const [tab, setTab] = useState<PillTabId>("all");
  return (
    <div className="max-w-full overflow-x-auto">
      <Tabs ariaLabel="Example pill filters" onSelect={setTab} selected={tab} tabs={TABS_PILL_ITEMS} variant="pill" />
    </div>
  );
}

type TouchTabId = "overview" | "specs";

function TabsTouchSpecimen() {
  const [tab, setTab] = useState<TouchTabId>("overview");
  const tabs = [
    { id: "overview" as const, label: "Overview", controls: "docsb-tabpanel-overview" },
    { id: "specs" as const, label: "Specifications", controls: "docsb-tabpanel-specs" },
  ];
  return (
    <div className="w-full max-w-full space-y-3">
      <Tabs
        ariaLabel="Example product tabs"
        idPrefix="docsb-tabs-ex"
        onSelect={setTab}
        selected={tab}
        tabs={tabs}
        variant="touch"
      />
      <div
        aria-labelledby={`docsb-tabs-ex-${tab}`}
        className="rounded-field border border-line bg-surface p-3 text-xs text-ink-2"
        id={tab === "overview" ? "docsb-tabpanel-overview" : "docsb-tabpanel-specs"}
        role="tabpanel"
      >
        {tab === "overview"
          ? "Overview panel content controlled by the selected tab."
          : "Specifications panel content."}
      </div>
    </div>
  );
}

export const tabsExamples: readonly DemoDocExample[] = [
  {
    id: "tabs-pill-badges",
    titleKey: "demo.docsB.tabsExPillTitle",
    rationaleKey: "demo.docsB.tabsExPillWhy",
    filename: "TabsPillBadges.tsx",
    code: `import { Tabs } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function TabsPillBadges() {
  const [tab, setTab] = useState<"all" | "pinned" | "archived">("all");
  const tabs = [
    { id: "all", label: "All", badge: "24" },
    { id: "pinned", label: "Pinned", badge: "5" },
    { id: "archived", label: "Archived" },
  ] as const;
  return (
    <div className="max-w-full overflow-x-auto">
      <Tabs ariaLabel="Example pill filters" onSelect={setTab} selected={tab} tabs={tabs} variant="pill" />
    </div>
  );
}
`,
    specimen: <TabsPillSpecimen />,
  },
  {
    id: "tabs-touch-panels",
    titleKey: "demo.docsB.tabsExTouchTitle",
    rationaleKey: "demo.docsB.tabsExTouchWhy",
    filename: "TabsTouchPanels.tsx",
    code: `import { Tabs } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function TabsTouchPanels() {
  const [tab, setTab] = useState<"overview" | "specs">("overview");
  const tabs = [
    { id: "overview" as const, label: "Overview", controls: "docsb-tabpanel-overview" },
    { id: "specs" as const, label: "Specifications", controls: "docsb-tabpanel-specs" },
  ];
  return (
    <div className="w-full max-w-full space-y-3">
      <Tabs
        ariaLabel="Example product tabs"
        idPrefix="docsb-tabs-ex"
        onSelect={setTab}
        selected={tab}
        tabs={tabs}
        variant="touch"
      />
      <div
        aria-labelledby={"docsb-tabs-ex-" + tab}
        className="rounded-field border border-line bg-surface p-3 text-xs text-ink-2"
        id={tab === "overview" ? "docsb-tabpanel-overview" : "docsb-tabpanel-specs"}
        role="tabpanel"
      >
        {tab === "overview" ? "Overview panel content controlled by the selected tab." : "Specifications panel content."}
      </div>
    </div>
  );
}
`,
    specimen: <TabsTouchSpecimen />,
  },
];

export const postNavExamples: readonly DemoDocExample[] = [
  {
    id: "post-nav-adjacent-pair",
    titleKey: "demo.docsB.pnExTitle",
    rationaleKey: "demo.docsB.pnExWhy",
    filename: "PostNavAdjacentPair.tsx",
    code: `import { PostNav } from "@hezhijie0327/zjdesign";

export function PostNavAdjacentPair() {
  return (
    <PostNav
      className="mt-2 pt-4"
      hrefBase="#/blog/"
      hrefFor={(item) => "#/blog/" + item.slug}
      labels={{ nav: "Adjacent articles", next: "Next read", prev: "Previous read" }}
      linkComponent={({ href, className, children }) => (
        <a className={className} href={href} onClick={(event) => event.preventDefault()}>
          {children}
        </a>
      )}
      next={{ slug: "paper-physics", title: "Paper physics invariants" }}
      prev={{ slug: "token-contract", title: "The 39 color tokens" }}
    />
  );
}
`,
    specimen: (
      <PostNav
        className="mt-2 pt-4"
        hrefBase="#/blog/"
        hrefFor={(item) => `#/blog/${item.slug}`}
        labels={{ nav: "Adjacent articles", next: "Next read", prev: "Previous read" }}
        linkComponent={({ href, className, children }) => (
          <a className={className} href={href} onClick={(event) => event.preventDefault()}>
            {children}
          </a>
        )}
        next={{ slug: "paper-physics", title: "Paper physics invariants" }}
        prev={{ slug: "token-contract", title: "The 39 color tokens" }}
      />
    ),
  },
];

function SearchGrowSpecimen() {
  const [text, setText] = useState("Draft #1: warm paper *without* markdown escapes");
  return (
    <SearchBox
      format="text"
      label="Example plain note input"
      maxHeight="7rem"
      onChange={setText}
      placeholder="Type plain notes with # or * literally…"
      singleLine={false}
      value={text}
      variant="field"
    />
  );
}

function SearchSingleSpecimen() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("—");
  return (
    <div className="w-full max-w-full space-y-2">
      <SearchBox
        label="Example single-line query"
        onChange={setQuery}
        onSubmit={setSubmitted}
        placeholder="Type and press Enter…"
        prefix={<Search aria-hidden="true" className="size-4" />}
        value={query}
        variant="field"
      />
      <p className="m-0 font-mono text-xs text-ink-3">submitted: {submitted}</p>
    </div>
  );
}

export const autoGrowExamples: readonly DemoDocExample[] = [
  {
    id: "searchbox-field-grow",
    titleKey: "demo.docsB.agExGrowTitle",
    rationaleKey: "demo.docsB.agExGrowWhy",
    filename: "SearchBoxFieldPlainGrow.tsx",
    code: `import { SearchBox } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function SearchBoxFieldPlainGrow() {
  const [text, setText] = useState("Draft #1: warm paper *without* markdown escapes");
  return (
    <SearchBox
      format="text"
      label="Example plain note input"
      maxHeight="7rem"
      onChange={setText}
      placeholder="Type plain notes with # or * literally…"
      singleLine={false}
      value={text}
      variant="field"
    />
  );
}
`,
    specimen: <SearchGrowSpecimen />,
  },
  {
    id: "searchbox-field-single-submit",
    titleKey: "demo.docsB.agExSingleTitle",
    rationaleKey: "demo.docsB.agExSingleWhy",
    filename: "SearchBoxFieldSingleSubmit.tsx",
    code: `import { SearchBox } from "@hezhijie0327/zjdesign";
import { Search } from "lucide-react";
import { useState } from "react";

export function SearchBoxFieldSingleSubmit() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("—");
  return (
    <div className="w-full max-w-full space-y-2">
      <SearchBox
        label="Example single-line query"
        onChange={setQuery}
        onSubmit={setSubmitted}
        placeholder="Type and press Enter…"
        prefix={<Search aria-hidden="true" className="size-4" />}
        value={query}
        variant="field"
      />
      <p className="m-0 font-mono text-xs text-ink-3">submitted: {submitted}</p>
    </div>
  );
}
`,
    specimen: <SearchSingleSpecimen />,
  },
];

const CAP_ITEMS = ["Google", "Bing", "Brave", "DuckDuckGo", "Mojeek", "Marginalia"];

export const capListExamples: readonly DemoDocExample[] = [
  {
    id: "cap-list-count-chip",
    titleKey: "demo.docsB.capExCountTitle",
    rationaleKey: "demo.docsB.capExCountWhy",
    filename: "CapListCountChips.tsx",
    code: `import { CapList } from "@hezhijie0327/zjdesign";

export function CapListCountChips() {
  const items = ["Google", "Bing", "Brave", "DuckDuckGo", "Mojeek", "Marginalia"];
  return (
    <CapList
      cap={3}
      headClassName="flex flex-wrap items-center gap-2"
      items={items}
      renderItem={(engine) => (
        <span className="rounded-full border border-line px-2.5 py-0.5 text-xs text-ink-2" key={engine}>
          {engine}
        </span>
      )}
      variant="count"
    />
  );
}
`,
    specimen: (
      <CapList
        cap={3}
        headClassName="flex flex-wrap items-center gap-2"
        items={CAP_ITEMS}
        renderItem={(engine) => (
          <span className="rounded-full border border-line px-2.5 py-0.5 text-xs text-ink-2" key={engine}>
            {engine}
          </span>
        )}
        variant="count"
      />
    ),
  },
];

function CapListReverseSpecimen() {
  const [open, setOpen] = useState(false);
  return (
    <CapList
      cap={2}
      expanded={open}
      headClassName="flex flex-col gap-1.5"
      items={["Step 1 · seed", "Step 2 · plan", "Step 3 · research", "Step 4 · write"]}
      onToggle={setOpen}
      renderItem={(step, index) => (
        <span className="text-xs text-ink-2" key={step}>
          #{index + 1} · {step}
        </span>
      )}
      reverse
    />
  );
}

export const capListControlledExamples: readonly DemoDocExample[] = [
  {
    id: "cap-list-reverse-controlled",
    titleKey: "demo.docsB.capExMoreTitle",
    rationaleKey: "demo.docsB.capExMoreWhy",
    filename: "CapListReverseControlled.tsx",
    code: `import { CapList } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function CapListReverseControlled() {
  const [open, setOpen] = useState(false);
  return (
    <CapList
      cap={2}
      expanded={open}
      headClassName="flex flex-col gap-1.5"
      items={["Step 1 · seed", "Step 2 · plan", "Step 3 · research", "Step 4 · write"]}
      onToggle={setOpen}
      renderItem={(step, index) => (
        <span className="text-xs text-ink-2" key={step}>
          #{index + 1} · {step}
        </span>
      )}
      reverse
    />
  );
}
`,
    specimen: <CapListReverseSpecimen />,
  },
];

export const bareLinkExamples: readonly DemoDocExample[] = [
  {
    id: "bare-link-inline-aria",
    titleKey: "demo.docsB.blExTitle",
    rationaleKey: "demo.docsB.blExWhy",
    filename: "BareLinkInlineAria.tsx",
    code: `import { BareLink } from "@hezhijie0327/zjdesign";

export function BareLinkInlineAria() {
  return (
    <div className="space-y-2 text-sm text-ink-2">
      <p className="m-0">
        Read the{" "}
        <BareLink
          className="text-accent underline decoration-line underline-offset-2 hover:decoration-accent"
          href="#/feedback/bare-link"
          onClick={(event) => event.preventDefault()}
        >
          BareLink contract
        </BareLink>{" "}
        in plain prose.
      </p>
      <p className="m-0">
        <BareLink
          ariaCurrent="page"
          className="font-medium text-accent"
          href="#/feedback/bare-link"
          onClick={(event) => event.preventDefault()}
        >
          Current page link
        </BareLink>
      </p>
    </div>
  );
}
`,
    specimen: (
      <div className="space-y-2 text-sm text-ink-2">
        <p className="m-0">
          Read the{" "}
          <BareLink
            className="text-accent underline decoration-line underline-offset-2 hover:decoration-accent"
            href="#/feedback/bare-link"
            onClick={(event) => event.preventDefault()}
          >
            BareLink contract
          </BareLink>{" "}
          in plain prose.
        </p>
        <p className="m-0">
          <BareLink
            ariaCurrent="page"
            className="font-medium text-accent"
            href="#/feedback/bare-link"
            onClick={(event) => event.preventDefault()}
          >
            Current page link
          </BareLink>
        </p>
      </div>
    ),
  },
];
