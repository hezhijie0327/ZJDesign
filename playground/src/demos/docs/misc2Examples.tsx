// JSX scenario examples for misc2.tsx component routes — imported ONLY by the
// lazy misc2 demo chunk. Never imported by TokensDemo or AwesomeDemo pages.

import {
  Button,
  ButtonGroup,
  Carousel,
  CodeEditor,
  Combobox,
  ConsoleShell,
  IconButton,
  ImageSelect,
  LoadingDots,
  SafeArea,
  ServiceIcon,
  TabBar,
} from "@hezhijie0327/zjdesign";
import { ChatHeader } from "@hezhijie0327/zjdesign/chat";
import { Bell, BookOpen, Box, Compass, Home, Settings } from "lucide-react";
import { useState } from "react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

// --------------------------------------------------------------- Combobox

function ComboboxTypeaheadSpecimen() {
  const filter = (q: string) =>
    ["Button", "Breadcrumb", "Bubble", "Carousel", "Checkbox", "Combobox"]
      .filter((name) => name.toLowerCase().includes(q.toLowerCase()))
      .map((name) => ({ value: name, label: name }));
  const [value, setValue] = useState("");
  const [lastPicked, setLastPicked] = useState("none");
  return (
    <div className="max-w-sm space-y-2">
      <Combobox
        label="Component lookup"
        onPick={setLastPicked}
        onValueChange={setValue}
        placeholder="Type to filter components…"
        suggestions={filter}
        value={value}
      />
      <p className="font-mono text-xs text-ink-3">
        Committed: {value || "—"} · Picked: {lastPicked}
      </p>
    </div>
  );
}

const COMBO_TYPEAHEAD_CODE = `import { Combobox } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function ComboboxTypeaheadDirectory() {
  const filter = (q: string) =>
    ["Button", "Breadcrumb", "Bubble", "Carousel", "Checkbox", "Combobox"]
      .filter((name) => name.toLowerCase().includes(q.toLowerCase()))
      .map((name) => ({ value: name, label: name }));
  const [value, setValue] = useState("");
  const [lastPicked, setLastPicked] = useState("none");
  return (
    <div className="max-w-sm space-y-2">
      <Combobox
        label="Component lookup"
        onPick={setLastPicked}
        onValueChange={setValue}
        placeholder="Type to filter components…"
        suggestions={filter}
        value={value}
      />
      <p className="font-mono text-xs text-ink-3">
        Committed: {value || "—"} · Picked: {lastPicked}
      </p>
    </div>
  );
}
`;

function ComboboxFreeTextSpecimen() {
  const [value, setValue] = useState("alpha");
  return (
    <div className="max-w-sm space-y-2">
      <Combobox
        allowFreeText
        label="Engine free text"
        onValueChange={setValue}
        options={[
          { value: "alpha", label: "Alpha engine" },
          { value: "beta", label: "Beta engine" },
        ]}
        value={value}
      />
      <p className="font-mono text-xs text-ink-3">Value: {value}</p>
    </div>
  );
}

const COMBO_FREE_CODE = `import { Combobox } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function ComboboxFreeTextCommit() {
  const [value, setValue] = useState("alpha");
  return (
    <div className="max-w-sm space-y-2">
      <Combobox
        allowFreeText
        label="Engine free text"
        onValueChange={setValue}
        options={[
          { value: "alpha", label: "Alpha engine" },
          { value: "beta", label: "Beta engine" },
        ]}
        value={value}
      />
      <p className="font-mono text-xs text-ink-3">Value: {value}</p>
    </div>
  );
}
`;

export const comboboxDocExamples: readonly DemoDocExample[] = [
  {
    id: "typeahead-directory",
    filename: "ComboboxTypeaheadDirectory.tsx",
    titleKey: "demo.docsA.comboExTypeaheadDirectoryTitle",
    rationaleKey: "demo.docsA.comboExTypeaheadDirectoryWhy",
    code: COMBO_TYPEAHEAD_CODE,
    specimen: <ComboboxTypeaheadSpecimen />,
  },
  {
    id: "free-text-commit",
    filename: "ComboboxFreeTextCommit.tsx",
    titleKey: "demo.docsA.comboExFreeTextCommitTitle",
    rationaleKey: "demo.docsA.comboExFreeTextCommitWhy",
    code: COMBO_FREE_CODE,
    specimen: <ComboboxFreeTextSpecimen />,
  },
];

// -------------------------------------------------------------- CodeEditor

function CodeEditorControlledSpecimen() {
  const [code, setCode] = useState("const a = 1;\nconst b = 2;");
  return (
    <div className="space-y-2">
      <CodeEditor label="TypeScript snippet" lang="typescript" lineNumbers onChange={setCode} value={code} />
      <p className="font-mono text-xs text-ink-3">{code.split("\n").length} lines</p>
    </div>
  );
}

const CE_CONTROLLED_CODE = `import { CodeEditor } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function CodeEditorControlledGutter() {
  const [code, setCode] = useState("const a = 1;\\nconst b = 2;");
  return (
    <div className="space-y-2">
      <CodeEditor label="TypeScript snippet" lang="typescript" lineNumbers onChange={setCode} value={code} />
      <p className="font-mono text-xs text-ink-3">{code.split("\\n").length} lines</p>
    </div>
  );
}
`;

function CodeEditorSqlSpecimen() {
  return <CodeEditor defaultValue="SELECT * FROM pages;" label="SQL query" lang="sql" minHeight="8rem" />;
}

const CE_SQL_CODE = `import { CodeEditor } from "@hezhijie0327/zjdesign";

export function CodeEditorSqlUncontrolled() {
  return <CodeEditor defaultValue="SELECT * FROM pages;" label="SQL query" lang="sql" minHeight="8rem" />;
}
`;

export const codeEditorDocExamples: readonly DemoDocExample[] = [
  {
    id: "controlled-gutter",
    filename: "CodeEditorControlledGutter.tsx",
    titleKey: "demo.docsA.ceExControlledGutterTitle",
    rationaleKey: "demo.docsA.ceExControlledGutterWhy",
    code: CE_CONTROLLED_CODE,
    specimen: <CodeEditorControlledSpecimen />,
  },
  {
    id: "sql-uncontrolled",
    filename: "CodeEditorSqlUncontrolled.tsx",
    titleKey: "demo.docsA.ceExSqlUncontrolledTitle",
    rationaleKey: "demo.docsA.ceExSqlUncontrolledWhy",
    code: CE_SQL_CODE,
    specimen: <CodeEditorSqlSpecimen />,
  },
];

// -------------------------------------------------------------- ImageSelect

function ImageSelectPresetSpecimen() {
  const [value, setValue] = useState("/favicons/blog.svg");
  return (
    <div className="space-y-2">
      <ImageSelect
        label="Choose brand mark"
        onValueChange={(src) => setValue(src ?? "")}
        options={["/favicons/blog.svg", "/favicons/search.svg", "/favicons/studio.svg"]}
        value={value}
      />
      <p className="font-mono text-xs text-ink-3">Value: {value || "none"}</p>
    </div>
  );
}

const IS_PRESET_CODE = `import { ImageSelect } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function ImageSelectPresetMarks() {
  const [value, setValue] = useState("/favicons/blog.svg");
  return (
    <div className="space-y-2">
      <ImageSelect
        label="Choose brand mark"
        onValueChange={(src) => setValue(src ?? "")}
        options={["/favicons/blog.svg", "/favicons/search.svg", "/favicons/studio.svg"]}
        value={value}
      />
      <p className="font-mono text-xs text-ink-3">Value: {value || "none"}</p>
    </div>
  );
}
`;

function ImageSelectClearSpecimen() {
  const [last, setLast] = useState("initial");
  return (
    <div className="space-y-2">
      <ImageSelect
        defaultValue="/favicons/design.svg"
        label="Avatar mark"
        onValueChange={(src) => setLast(src === null ? "cleared" : src)}
        options={["/favicons/design.svg", "/favicons/blog.svg"]}
      />
      <p className="font-mono text-xs text-ink-3">Last callback: {last}</p>
    </div>
  );
}

const IS_CLEAR_CODE = `import { ImageSelect } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function ImageSelectDefaultClear() {
  const [last, setLast] = useState("initial");
  return (
    <div className="space-y-2">
      <ImageSelect
        defaultValue="/favicons/design.svg"
        label="Avatar mark"
        onValueChange={(src) => setLast(src === null ? "cleared" : src)}
        options={["/favicons/design.svg", "/favicons/blog.svg"]}
      />
      <p className="font-mono text-xs text-ink-3">Last callback: {last}</p>
    </div>
  );
}
`;

export const imageSelectDocExamples: readonly DemoDocExample[] = [
  {
    id: "preset-marks",
    filename: "ImageSelectPresetMarks.tsx",
    titleKey: "demo.docsA.isExPresetMarksTitle",
    rationaleKey: "demo.docsA.isExPresetMarksWhy",
    code: IS_PRESET_CODE,
    specimen: <ImageSelectPresetSpecimen />,
  },
  {
    id: "default-clear",
    filename: "ImageSelectDefaultClear.tsx",
    titleKey: "demo.docsA.isExDefaultClearTitle",
    rationaleKey: "demo.docsA.isExDefaultClearWhy",
    code: IS_CLEAR_CODE,
    specimen: <ImageSelectClearSpecimen />,
  },
];

// -------------------------------------------------------------- ButtonGroup

function ButtonGroupDividedSpecimen() {
  const [active, setActive] = useState("bell");
  return (
    <ButtonGroup variant="divided">
      <IconButton active={active === "bell"} label="Notifications" onClick={() => setActive("bell")}>
        <Bell aria-hidden="true" className="size-4" />
      </IconButton>
      <IconButton active={active === "settings"} label="Settings panel" onClick={() => setActive("settings")}>
        <Settings aria-hidden="true" className="size-4" />
      </IconButton>
      <IconButton active={active === "explore"} label="Explore pages" onClick={() => setActive("explore")}>
        <Compass aria-hidden="true" className="size-4" />
      </IconButton>
    </ButtonGroup>
  );
}

const BG_DIVIDED_CODE = `import { ButtonGroup, IconButton } from "@hezhijie0327/zjdesign";
import { Bell, Compass, Settings } from "lucide-react";
import { useState } from "react";

export function ButtonGroupToolbarIcons() {
  const [active, setActive] = useState("bell");
  return (
    <ButtonGroup variant="divided">
      <IconButton active={active === "bell"} label="Notifications" onClick={() => setActive("bell")}>
        <Bell aria-hidden="true" className="size-4" />
      </IconButton>
      <IconButton active={active === "settings"} label="Settings panel" onClick={() => setActive("settings")}>
        <Settings aria-hidden="true" className="size-4" />
      </IconButton>
      <IconButton active={active === "explore"} label="Explore pages" onClick={() => setActive("explore")}>
        <Compass aria-hidden="true" className="size-4" />
      </IconButton>
    </ButtonGroup>
  );
}
`;

function ButtonGroupJoinedSpecimen() {
  const [range, setRange] = useState("day");
  const cls = (key: string) =>
    range === key
      ? "rounded-field px-3 py-2 text-control font-medium text-ink"
      : "rounded-field px-3 py-2 text-control text-ink-2";
  return (
    <ButtonGroup>
      <Button className={cls("day")} onClick={() => setRange("day")} type="button" variant="bare">
        Day
      </Button>
      <Button className={cls("week")} onClick={() => setRange("week")} type="button" variant="bare">
        Week
      </Button>
      <Button className={cls("month")} onClick={() => setRange("month")} type="button" variant="bare">
        Month
      </Button>
    </ButtonGroup>
  );
}

const BG_JOINED_CODE = `import { Button, ButtonGroup } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function ButtonGroupJoinedPills() {
  const [range, setRange] = useState("day");
  const cls = (key: string) =>
    range === key ? "rounded-field px-3 py-2 text-control font-medium text-ink" : "rounded-field px-3 py-2 text-control text-ink-2";
  return (
    <ButtonGroup>
      <Button className={cls("day")} onClick={() => setRange("day")} type="button" variant="bare">
        Day
      </Button>
      <Button className={cls("week")} onClick={() => setRange("week")} type="button" variant="bare">
        Week
      </Button>
      <Button className={cls("month")} onClick={() => setRange("month")} type="button" variant="bare">
        Month
      </Button>
    </ButtonGroup>
  );
}
`;

export const buttonGroupDocExamples: readonly DemoDocExample[] = [
  {
    id: "toolbar-icons",
    filename: "ButtonGroupToolbarIcons.tsx",
    titleKey: "demo.docsA.bgExToolbarIconsTitle",
    rationaleKey: "demo.docsA.bgExToolbarIconsWhy",
    code: BG_DIVIDED_CODE,
    specimen: <ButtonGroupDividedSpecimen />,
  },
  {
    id: "joined-pills",
    filename: "ButtonGroupJoinedPills.tsx",
    titleKey: "demo.docsA.bgExJoinedPillsTitle",
    rationaleKey: "demo.docsA.bgExJoinedPillsWhy",
    code: BG_JOINED_CODE,
    specimen: <ButtonGroupJoinedSpecimen />,
  },
];

// --------------------------------------------------------------- Carousel

const CAROUSEL_SLIDES = [
  { title: "Queries", value: "112k" },
  { title: "Blocked", value: "18.4k" },
  { title: "Latency", value: "24 ms" },
];

function CarouselKpiSpecimen() {
  return (
    <Carousel
      label="Dashboard highlights"
      slides={CAROUSEL_SLIDES.map((s) => (
        <div key={s.title} className="flex flex-col items-center gap-1 rounded-card border border-line bg-surface p-6">
          <span className="font-mono text-2xl font-semibold text-ink">{s.value}</span>
          <span className="text-xs text-ink-3">{s.title}</span>
        </div>
      ))}
    />
  );
}

const CAROUSEL_KPI_CODE = `import { Carousel } from "@hezhijie0327/zjdesign";

export function CarouselKpiSlides() {
  const slides = [
    { title: "Queries", value: "112k" },
    { title: "Blocked", value: "18.4k" },
    { title: "Latency", value: "24 ms" },
  ];
  return (
    <Carousel
      label="Dashboard highlights"
      slides={slides.map((s) => (
        <div key={s.title} className="flex flex-col items-center gap-1 rounded-card border border-line bg-surface p-6">
          <span className="font-mono text-2xl font-semibold text-ink">{s.value}</span>
          <span className="text-xs text-ink-3">{s.title}</span>
        </div>
      ))}
    />
  );
}
`;

function CarouselNoArrowsSpecimen() {
  return (
    <Carousel
      label="Swipe-only gallery"
      noArrows
      slides={CAROUSEL_SLIDES.map((s) => (
        <div
          key={s.title}
          className="rounded-field border border-line bg-surface px-6 py-4 text-sm font-medium text-ink"
        >
          {s.title}
        </div>
      ))}
    />
  );
}

const CAROUSEL_NO_ARROWS_CODE = `import { Carousel } from "@hezhijie0327/zjdesign";

export function CarouselNoArrows() {
  const slides = [
    { title: "Queries", value: "112k" },
    { title: "Blocked", value: "18.4k" },
    { title: "Latency", value: "24 ms" },
  ];
  return (
    <Carousel
      label="Swipe-only gallery"
      noArrows
      slides={slides.map((s) => (
        <div key={s.title} className="rounded-field border border-line bg-surface px-6 py-4 text-sm font-medium text-ink">{s.title}</div>
      ))}
    />
  );
}
`;

export const carouselDocExamples: readonly DemoDocExample[] = [
  {
    id: "kpi-slides",
    filename: "CarouselKpiSlides.tsx",
    titleKey: "demo.docsA.carExKpiSlidesTitle",
    rationaleKey: "demo.docsA.carExKpiSlidesWhy",
    code: CAROUSEL_KPI_CODE,
    specimen: <CarouselKpiSpecimen />,
  },
  {
    id: "no-arrows",
    filename: "CarouselNoArrows.tsx",
    titleKey: "demo.docsA.carExNoArrowsTitle",
    rationaleKey: "demo.docsA.carExNoArrowsWhy",
    code: CAROUSEL_NO_ARROWS_CODE,
    specimen: <CarouselNoArrowsSpecimen />,
  },
];

// -------------------------------------------------------------- ServiceIcon

function ServiceKnownSpecimen() {
  return (
    <div className="flex flex-wrap items-center gap-5 text-xs text-ink-2">
      {["github", "telegram", "cloudflare", "wechat"].map((name) => (
        <span className="flex items-center gap-2 font-mono" key={name}>
          <ServiceIcon service={name} size={20} />
          {name}
        </span>
      ))}
    </div>
  );
}

const SVC_KNOWN_CODE = `import { ServiceIcon } from "@hezhijie0327/zjdesign";

export function ServiceIconKnownBrands() {
  return (
    <div className="flex flex-wrap items-center gap-5 text-xs text-ink-2">
      {["github", "telegram", "cloudflare", "wechat"].map((name) => (
        <span className="flex items-center gap-2 font-mono" key={name}>
          <ServiceIcon service={name} size={20} />
          {name}
        </span>
      ))}
    </div>
  );
}
`;

function ServiceFallbackSpecimen() {
  return (
    <div className="flex flex-wrap items-center gap-5 text-xs text-ink-2">
      {["custom.internal", "slack"].map((name) => (
        <span className="flex items-center gap-2 font-mono" key={name}>
          <ServiceIcon service={name} size={20} />
          {name}
        </span>
      ))}
    </div>
  );
}

const SVC_FALLBACK_CODE = `import { ServiceIcon } from "@hezhijie0327/zjdesign";

export function ServiceIconBoxFallback() {
  return (
    <div className="flex flex-wrap items-center gap-5 text-xs text-ink-2">
      {["custom.internal", "slack"].map((name) => (
        <span className="flex items-center gap-2 font-mono" key={name}>
          <ServiceIcon service={name} size={20} />
          {name}
        </span>
      ))}
    </div>
  );
}
`;

export const serviceIconDocExamples: readonly DemoDocExample[] = [
  {
    id: "known-brands",
    filename: "ServiceIconKnownBrands.tsx",
    titleKey: "demo.docsA.svcExKnownBrandsTitle",
    rationaleKey: "demo.docsA.svcExKnownBrandsWhy",
    code: SVC_KNOWN_CODE,
    specimen: <ServiceKnownSpecimen />,
  },
  {
    id: "box-fallback",
    filename: "ServiceIconBoxFallback.tsx",
    titleKey: "demo.docsA.svcExBoxFallbackTitle",
    rationaleKey: "demo.docsA.svcExBoxFallbackWhy",
    code: SVC_FALLBACK_CODE,
    specimen: <ServiceFallbackSpecimen />,
  },
];

// ------------------------------------------------- ChatHeader + LoadingDots

function ChatHeaderBarSpecimen() {
  return (
    <div className="overflow-hidden rounded-card border border-line">
      <ChatHeader
        actions={
          <IconButton label="Session menu">
            <Bell aria-hidden="true" className="size-4" />
          </IconButton>
        }
        icon={
          <span className="grid size-8 place-items-center rounded-full bg-accent-soft text-accent">
            <Box aria-hidden="true" className="size-4" />
          </span>
        }
        status="Online"
        subtitle="paper-model · context 12k"
        title="Paper Studio Assistant"
        trailing={<span className="font-mono text-xs text-ink-3">v2</span>}
      />
    </div>
  );
}

const CHAT_HEADER_CODE = `import { IconButton } from "@hezhijie0327/zjdesign";
import { ChatHeader } from "@hezhijie0327/zjdesign/chat";
import { Bell, Box } from "lucide-react";

export function ChatHeaderModelBar() {
  return (
    <div className="overflow-hidden rounded-card border border-line">
      <ChatHeader
        actions={
          <IconButton label="Session menu">
            <Bell aria-hidden="true" className="size-4" />
          </IconButton>
        }
        icon={
          <span className="grid size-8 place-items-center rounded-full bg-accent-soft text-accent">
            <Box aria-hidden="true" className="size-4" />
          </span>
        }
        status="Online"
        subtitle="paper-model · context 12k"
        title="Paper Studio Assistant"
        trailing={<span className="font-mono text-xs text-ink-3">v2</span>}
      />
    </div>
  );
}
`;

function LoadingDotsLineSpecimen() {
  return (
    <div className="flex items-center gap-3 text-sm text-ink-2">
      <LoadingDots label="Searching sources" />
      <span>Searching 24 sources…</span>
    </div>
  );
}

const LOADING_DOTS_CODE = `import { LoadingDots } from "@hezhijie0327/zjdesign";

export function LoadingDotsThinkingLine() {
  return (
    <div className="flex items-center gap-3 text-sm text-ink-2">
      <LoadingDots label="Searching sources" />
      <span>Searching 24 sources…</span>
    </div>
  );
}
`;

export const chatBitsDocExamples: readonly DemoDocExample[] = [
  {
    id: "session-bar",
    filename: "ChatHeaderModelBar.tsx",
    titleKey: "demo.docsA.chbitsExSessionBarTitle",
    rationaleKey: "demo.docsA.chbitsExSessionBarWhy",
    code: CHAT_HEADER_CODE,
    specimen: <ChatHeaderBarSpecimen />,
  },
  {
    id: "thinking-line",
    filename: "LoadingDotsThinkingLine.tsx",
    titleKey: "demo.docsA.chbitsExThinkingLineTitle",
    rationaleKey: "demo.docsA.chbitsExThinkingLineWhy",
    code: LOADING_DOTS_CODE,
    specimen: <LoadingDotsLineSpecimen />,
  },
];

// ---------------------------------------------------- TabBar + SafeArea

function TabBarNavSpecimen() {
  const [tab, setTab] = useState("home");
  return (
    <div className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-line bg-bg">
      <TabBar
        activeKey={tab}
        items={[
          { icon: <Home aria-hidden="true" />, key: "home", label: "Home" },
          { icon: <BookOpen aria-hidden="true" />, key: "blog", label: "Blog" },
          { icon: <Box aria-hidden="true" />, key: "apps", label: "Apps" },
        ]}
        label="Demo phone tabs"
        onPick={setTab}
      />
    </div>
  );
}

const TAB_BAR_CODE = `import { TabBar } from "@hezhijie0327/zjdesign";
import { BookOpen, Box, Home } from "lucide-react";
import { useState } from "react";

export function TabBarBottomNav() {
  const [tab, setTab] = useState("home");
  return (
    <div className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-line bg-bg">
      <TabBar
        activeKey={tab}
        items={[
          { icon: <Home aria-hidden="true" />, key: "home", label: "Home" },
          { icon: <BookOpen aria-hidden="true" />, key: "blog", label: "Blog" },
          { icon: <Box aria-hidden="true" />, key: "apps", label: "Apps" },
        ]}
        label="Demo phone tabs"
        onPick={setTab}
      />
    </div>
  );
}
`;

function SafeAreaEdgesSpecimen() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <SafeArea className="rounded-field border border-line bg-surface p-3" edges="top">
        <p className="text-xs text-ink-2">Top inset only</p>
      </SafeArea>
      <SafeArea className="rounded-field border border-line bg-surface p-3" edges="bottom">
        <p className="text-xs text-ink-2">Bottom inset only</p>
      </SafeArea>
    </div>
  );
}

const SAFE_AREA_CODE = `import { SafeArea } from "@hezhijie0327/zjdesign";

export function SafeAreaTopHeader() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <SafeArea className="rounded-field border border-line bg-surface p-3" edges="top">
        <p className="text-xs text-ink-2">Top inset only</p>
      </SafeArea>
      <SafeArea className="rounded-field border border-line bg-surface p-3" edges="bottom">
        <p className="text-xs text-ink-2">Bottom inset only</p>
      </SafeArea>
    </div>
  );
}
`;

export const mobileChromeDocExamples: readonly DemoDocExample[] = [
  {
    id: "bottom-tabs",
    filename: "TabBarBottomNav.tsx",
    titleKey: "demo.docsA.mobExBottomTabsTitle",
    rationaleKey: "demo.docsA.mobExBottomTabsWhy",
    code: TAB_BAR_CODE,
    specimen: <TabBarNavSpecimen />,
  },
  {
    id: "safe-edges",
    filename: "SafeAreaTopHeader.tsx",
    titleKey: "demo.docsA.mobExSafeEdgesTitle",
    rationaleKey: "demo.docsA.mobExSafeEdgesWhy",
    code: SAFE_AREA_CODE,
    specimen: <SafeAreaEdgesSpecimen />,
  },
];

// ------------------------------------------------------------- ConsoleShell

function ConsoleShellSpecimen() {
  const [active, setActive] = useState("runs");
  return (
    <ConsoleShell
      activeId={active}
      as="div"
      label="Console sections"
      nav={[
        {
          icon: <Home aria-hidden="true" className="size-4" />,
          id: "runs",
          label: "Runs",
          onClick: () => setActive("runs"),
        },
        {
          icon: <Settings aria-hidden="true" className="size-4" />,
          id: "keys",
          label: "API keys",
          onClick: () => setActive("keys"),
        },
      ]}
    >
      <div className="rounded-card border border-line bg-surface p-4 text-sm text-ink-2">Active section: {active}</div>
    </ConsoleShell>
  );
}

const CONSOLE_SHELL_CODE = `import { ConsoleShell } from "@hezhijie0327/zjdesign";
import { Home, Settings } from "lucide-react";
import { useState } from "react";

export function ConsoleShellNavFrame() {
  const [active, setActive] = useState("runs");
  return (
    <ConsoleShell
      activeId={active}
      as="div"
      label="Console sections"
      nav={[
        {
          icon: <Home aria-hidden="true" className="size-4" />,
          id: "runs",
          label: "Runs",
          onClick: () => setActive("runs"),
        },
        {
          icon: <Settings aria-hidden="true" className="size-4" />,
          id: "keys",
          label: "API keys",
          onClick: () => setActive("keys"),
        },
      ]}
    >
      <div className="rounded-card border border-line bg-surface p-4 text-sm text-ink-2">Active section: {active}</div>
    </ConsoleShell>
  );
}
`;

export const consoleShellDocExamples: readonly DemoDocExample[] = [
  {
    id: "nav-frame",
    filename: "ConsoleShellNavFrame.tsx",
    titleKey: "demo.docsA.conExNavFrameTitle",
    rationaleKey: "demo.docsA.conExNavFrameWhy",
    code: CONSOLE_SHELL_CODE,
    specimen: <ConsoleShellSpecimen />,
  },
];
