// JSX scenario examples for the six remaining actions.tsx core controls —
// imported ONLY by the lazy actions demo chunk. Never include Playground-only
// data hooks (data-dropdown-variant, data-kbd-standalone, data-slider-gallery).

import { Button, CopyButton, Dropdown, Kbd, SearchBox, Segmented, Slider, useIsMac } from "@hezhijie0327/zjdesign";
import { cn, MONO_CHIP } from "@hezhijie0327/zjdesign/styles";
import { AtSign, LayoutGrid, List, Lock, Mail, Shield, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

// ---------------------------------------------------------------- Segmented

const SEG_SCOPE_OPTIONS = [
  { value: "grid", label: "Grid", icon: <LayoutGrid aria-hidden="true" className="size-3.5" /> },
  { value: "list", label: "List", icon: <List aria-hidden="true" className="size-3.5" /> },
];

function SegmentedScopeSpecimen() {
  const [mode, setMode] = useState("grid");
  return (
    <div className="space-y-3">
      <Segmented label="Library layout" onChange={setMode} options={SEG_SCOPE_OPTIONS} value={mode} />
      <p className="text-xs text-ink-3">Active layout: {mode}</p>
    </div>
  );
}

const SEGMENTED_SCOPE_CODE = `import { Segmented } from "@hezhijie0327/zjdesign";
import { LayoutGrid, List } from "lucide-react";
import { useState } from "react";

export function SegmentedSearchScope() {
  const [mode, setMode] = useState("grid");
  return (
    <div className="space-y-3">
      <Segmented
        label="Library layout"
        onChange={setMode}
        options={[
          { value: "grid", label: "Grid", icon: <LayoutGrid aria-hidden="true" className="size-3.5" /> },
          { value: "list", label: "List", icon: <List aria-hidden="true" className="size-3.5" /> },
        ]}
        value={mode}
      />
      <p className="text-xs text-ink-3">Active layout: {mode}</p>
    </div>
  );
}
`;

function SegmentedDensitySpecimen() {
  const [tier, setTier] = useState("standard");
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-field border border-line bg-surface p-3">
      <SlidersHorizontal aria-hidden="true" className="size-4 text-ink-3" />
      <Segmented
        label="Density tier"
        onChange={setTier}
        options={[
          { value: "standard", label: "Standard" },
          { value: "compact", label: "Compact" },
        ]}
        size="sm"
        value={tier}
      />
      <span className="font-mono text-xs text-ink-3">{tier}</span>
    </div>
  );
}

const SEGMENTED_DENSITY_CODE = `import { Segmented } from "@hezhijie0327/zjdesign";
import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";

export function SegmentedCompactDensity() {
  const [tier, setTier] = useState("standard");
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-field border border-line bg-surface p-3">
      <SlidersHorizontal aria-hidden="true" className="size-4 text-ink-3" />
      <Segmented
        label="Density tier"
        onChange={setTier}
        options={[
          { value: "standard", label: "Standard" },
          { value: "compact", label: "Compact" },
        ]}
        size="sm"
        value={tier}
      />
      <span className="font-mono text-xs text-ink-3">{tier}</span>
    </div>
  );
}
`;

const SEG_WIDE_OPTIONS = [
  { value: "all", label: "All activity events" },
  { value: "mentions", label: "Mentions and replies" },
  { value: "deploys", label: "Deployment notices" },
];

function SegmentedWrapSpecimen() {
  const [scope, setScope] = useState("all");
  return (
    <div className="max-w-xs space-y-2">
      <Segmented label="Notification scope" onChange={setScope} options={SEG_WIDE_OPTIONS} value={scope} />
      <p className="text-xs text-ink-3">Scope: {scope}</p>
    </div>
  );
}

const SEGMENTED_WRAP_CODE = `import { Segmented } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function SegmentedWideLabels() {
  const [scope, setScope] = useState("all");
  return (
    <div className="max-w-xs space-y-2">
      <Segmented
        label="Notification scope"
        onChange={setScope}
        options={[
          { value: "all", label: "All activity events" },
          { value: "mentions", label: "Mentions and replies" },
          { value: "deploys", label: "Deployment notices" },
        ]}
        value={scope}
      />
      <p className="text-xs text-ink-3">Scope: {scope}</p>
    </div>
  );
}
`;

export const segmentedDocExamples: readonly DemoDocExample[] = [
  {
    id: "search-scope",
    filename: "SegmentedSearchScope.tsx",
    titleKey: "demo.docsA.segExScopeTitle",
    rationaleKey: "demo.docsA.segExScopeWhy",
    code: SEGMENTED_SCOPE_CODE,
    specimen: <SegmentedScopeSpecimen />,
  },
  {
    id: "compact-density",
    filename: "SegmentedCompactDensity.tsx",
    titleKey: "demo.docsA.segExCompactTitle",
    rationaleKey: "demo.docsA.segExCompactWhy",
    code: SEGMENTED_DENSITY_CODE,
    specimen: <SegmentedDensitySpecimen />,
  },
  {
    id: "wide-labels",
    filename: "SegmentedWideLabels.tsx",
    titleKey: "demo.docsA.segExWrapTitle",
    rationaleKey: "demo.docsA.segExWrapWhy",
    code: SEGMENTED_WRAP_CODE,
    specimen: <SegmentedWrapSpecimen />,
  },
];

// ---------------------------------------------------------------- Slider

function SliderVolumeSpecimen() {
  const [volume, setVolume] = useState(40);
  const [committed, setCommitted] = useState(40);
  return (
    <div className="space-y-3">
      <Slider
        display={`${volume}%`}
        label="Output volume"
        max={100}
        min={0}
        onChange={setVolume}
        onCommit={() => setCommitted(volume)}
        value={volume}
      />
      <p className="text-xs text-ink-3">
        Live: {volume}% · Committed: {committed}%
      </p>
    </div>
  );
}

const SLIDER_VOLUME_CODE = `import { Slider } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function SliderVolumeCommit() {
  const [volume, setVolume] = useState(40);
  const [committed, setCommitted] = useState(40);
  return (
    <div className="space-y-3">
      <Slider
        display={\`\${volume}%\`}
        label="Output volume"
        max={100}
        min={0}
        onChange={setVolume}
        onCommit={() => setCommitted(volume)}
        value={volume}
      />
      <p className="text-xs text-ink-3">
        Live: {volume}% · Committed: {committed}%
      </p>
    </div>
  );
}
`;

function SliderTemperatureSpecimen() {
  const [temp, setTemp] = useState(21.5);
  return (
    <div className="space-y-2">
      <Slider
        display={`${temp.toFixed(1)} °C`}
        label="Target room temperature"
        max={50}
        min={-10}
        onChange={setTemp}
        step={0.5}
        value={temp}
      />
    </div>
  );
}

const SLIDER_TEMP_CODE = `import { Slider } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function SliderTemperatureRange() {
  const [temp, setTemp] = useState(21.5);
  return (
    <div className="space-y-2">
      <Slider
        display={\`\${temp.toFixed(1)} °C\`}
        label="Target room temperature"
        max={50}
        min={-10}
        onChange={setTemp}
        step={0.5}
        value={temp}
      />
    </div>
  );
}
`;

function SliderDisabledSpecimen() {
  return (
    <div className="space-y-3">
      <Slider display="72" label="Enabled brightness" max={100} min={0} onChange={() => {}} value={72} />
      <Slider disabled display="72" label="Disabled brightness" max={100} min={0} onChange={() => {}} value={72} />
    </div>
  );
}

const SLIDER_DISABLED_CODE = `import { Slider } from "@hezhijie0327/zjdesign";

export function SliderDisabledComparison() {
  return (
    <div className="space-y-3">
      <Slider display="72" label="Enabled brightness" max={100} min={0} onChange={() => {}} value={72} />
      <Slider disabled display="72" label="Disabled brightness" max={100} min={0} onChange={() => {}} value={72} />
    </div>
  );
}
`;

export const sliderDocExamples: readonly DemoDocExample[] = [
  {
    id: "volume-commit",
    filename: "SliderVolumeCommit.tsx",
    titleKey: "demo.docsA.sliderExVolumeTitle",
    rationaleKey: "demo.docsA.sliderExVolumeWhy",
    code: SLIDER_VOLUME_CODE,
    specimen: <SliderVolumeSpecimen />,
  },
  {
    id: "temperature-range",
    filename: "SliderTemperatureRange.tsx",
    titleKey: "demo.docsA.sliderExRangeTitle",
    rationaleKey: "demo.docsA.sliderExRangeWhy",
    code: SLIDER_TEMP_CODE,
    specimen: <SliderTemperatureSpecimen />,
  },
  {
    id: "disabled-legibility",
    filename: "SliderDisabledComparison.tsx",
    titleKey: "demo.docsA.sliderExDisabledTitle",
    rationaleKey: "demo.docsA.sliderExDisabledWhy",
    code: SLIDER_DISABLED_CODE,
    specimen: <SliderDisabledSpecimen />,
  },
];

// ---------------------------------------------------------------- Dropdown

function DropdownFieldSpecimen() {
  const [zone, setZone] = useState("utc");
  return (
    <div className="max-w-xs space-y-2">
      <Dropdown
        label="Timezone field"
        onChange={setZone}
        options={[
          { value: "utc", label: "UTC" },
          { value: "shanghai", label: "Asia/Shanghai (UTC+8)" },
          { value: "tokyo", label: "Asia/Tokyo (UTC+9)" },
        ]}
        placeholder="Pick a timezone"
        value={zone}
        variant="field"
      />
      <p className="font-mono text-xs text-ink-3">value = {zone}</p>
    </div>
  );
}

const DROPDOWN_FIELD_CODE = `import { Dropdown } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function DropdownTimezoneField() {
  const [zone, setZone] = useState("utc");
  return (
    <div className="max-w-xs space-y-2">
      <Dropdown
        label="Timezone field"
        onChange={setZone}
        options={[
          { value: "utc", label: "UTC" },
          { value: "shanghai", label: "Asia/Shanghai (UTC+8)" },
          { value: "tokyo", label: "Asia/Tokyo (UTC+9)" },
        ]}
        placeholder="Pick a timezone"
        value={zone}
        variant="field"
      />
      <p className="font-mono text-xs text-ink-3">value = {zone}</p>
    </div>
  );
}
`;

function DropdownMultiSpecimen() {
  const [picked, setPicked] = useState<string[]>(["email"]);
  const toggle = (value: string) => {
    setPicked((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));
  };
  const summary = picked.length === 0 ? "Choose channels" : `${picked.length} channels active`;
  return (
    <div className="max-w-xs space-y-2">
      <Dropdown
        isSelected={(value) => picked.includes(value)}
        label="Alert channels multi-select"
        multiple
        onChange={toggle}
        options={[
          { value: "email", label: "Email" },
          { value: "webhook", label: "Webhook" },
          { value: "slack", label: "Slack" },
        ]}
        triggerLabel={summary}
        value={picked[0] ?? "email"}
        variant="boxed"
      />
      <p className="font-mono text-xs text-ink-3">{picked.length > 0 ? picked.join(", ") : "none"}</p>
    </div>
  );
}

const DROPDOWN_MULTI_CODE = `import { Dropdown } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function DropdownMultiChannels() {
  const [picked, setPicked] = useState<string[]>(["email"]);
  const toggle = (value: string) => {
    setPicked((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));
  };
  const summary = picked.length === 0 ? "Choose channels" : \`\${picked.length} channels active\`;
  return (
    <div className="max-w-xs space-y-2">
      <Dropdown
        isSelected={(value) => picked.includes(value)}
        label="Alert channels multi-select"
        multiple
        onChange={toggle}
        options={[
          { value: "email", label: "Email" },
          { value: "webhook", label: "Webhook" },
          { value: "slack", label: "Slack" },
        ]}
        triggerLabel={summary}
        value={picked[0] ?? "email"}
        variant="boxed"
      />
      <p className="font-mono text-xs text-ink-3">{picked.length > 0 ? picked.join(", ") : "none"}</p>
    </div>
  );
}
`;

const RICH_REGIONS = [
  { value: "auto", label: "Auto route", hint: "Lowest measured round-trip" },
  { value: "hk", label: "Hong Kong", hint: "Southeast Asia edge" },
  { value: "legacy", label: "Legacy relay", hint: "Maintenance window", disabled: true },
];

function DropdownRichSpecimen() {
  const [region, setRegion] = useState("auto");
  return (
    <Dropdown
      icon={<Shield aria-hidden="true" className="size-3.5" />}
      label="Edge region chip"
      onChange={setRegion}
      options={RICH_REGIONS}
      value={region}
      variant="chip"
    />
  );
}

const DROPDOWN_RICH_CODE = `import { Dropdown } from "@hezhijie0327/zjdesign";
import { Shield } from "lucide-react";
import { useState } from "react";

export function DropdownRichMenu() {
  const [region, setRegion] = useState("auto");
  return (
    <Dropdown
      icon={<Shield aria-hidden="true" className="size-3.5" />}
      label="Edge region chip"
      onChange={setRegion}
      options={[
        { value: "auto", label: "Auto route", hint: "Lowest measured round-trip" },
        { value: "hk", label: "Hong Kong", hint: "Southeast Asia edge" },
        { value: "legacy", label: "Legacy relay", hint: "Maintenance window", disabled: true },
      ]}
      value={region}
      variant="chip"
    />
  );
}
`;

export const dropdownDocExamples: readonly DemoDocExample[] = [
  {
    id: "field-placeholder",
    filename: "DropdownTimezoneField.tsx",
    titleKey: "demo.docsA.ddExFieldTitle",
    rationaleKey: "demo.docsA.ddExFieldWhy",
    code: DROPDOWN_FIELD_CODE,
    specimen: <DropdownFieldSpecimen />,
  },
  {
    id: "multi-channels",
    filename: "DropdownMultiChannels.tsx",
    titleKey: "demo.docsA.ddExMultiTitle",
    rationaleKey: "demo.docsA.ddExMultiWhy",
    code: DROPDOWN_MULTI_CODE,
    specimen: <DropdownMultiSpecimen />,
  },
  {
    id: "rich-chip",
    filename: "DropdownRichMenu.tsx",
    titleKey: "demo.docsA.ddExRichTitle",
    rationaleKey: "demo.docsA.ddExRichWhy",
    code: DROPDOWN_RICH_CODE,
    specimen: <DropdownRichSpecimen />,
  },
];

// ---------------------------------------------------------------- SearchBox

function SearchBoxCapsuleSpecimen() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("—");
  return (
    <div className="space-y-2">
      <SearchBox
        label="Documentation search"
        onChange={setQuery}
        onClear={() => setQuery("")}
        onSubmit={setSubmitted}
        placeholder="Search guides…"
        value={query}
      />
      <p className="font-mono text-xs text-ink-3">Last submitted: {submitted}</p>
    </div>
  );
}

const SEARCHBOX_CAPSULE_CODE = `import { SearchBox } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function SearchBoxCapsuleBar() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("—");
  return (
    <div className="space-y-2">
      <SearchBox
        label="Documentation search"
        onChange={setQuery}
        onClear={() => setQuery("")}
        onSubmit={setSubmitted}
        placeholder="Search guides…"
        value={query}
      />
      <p className="font-mono text-xs text-ink-3">Last submitted: {submitted}</p>
    </div>
  );
}
`;

function SearchBoxFieldSpecimen() {
  const [handle, setHandle] = useState("paper_studio");
  const [slug, setSlug] = useState("bad slug!");
  return (
    <div className="space-y-3">
      <SearchBox
        label="Handle field"
        onChange={setHandle}
        placeholder="username"
        prefix={<AtSign aria-hidden="true" />}
        suffix={<span className="text-xs">handle</span>}
        value={handle}
        variant="field"
      />
      <SearchBox invalid label="Invalid slug field" onChange={setSlug} value={slug} variant="field" />
    </div>
  );
}

const SEARCHBOX_FIELD_CODE = `import { SearchBox } from "@hezhijie0327/zjdesign";
import { AtSign } from "lucide-react";
import { useState } from "react";

export function SearchBoxFieldTokens() {
  const [handle, setHandle] = useState("paper_studio");
  const [slug, setSlug] = useState("bad slug!");
  return (
    <div className="space-y-3">
      <SearchBox
        label="Handle field"
        onChange={setHandle}
        placeholder="username"
        prefix={<AtSign aria-hidden="true" />}
        suffix={<span className="text-xs">handle</span>}
        value={handle}
        variant="field"
      />
      <SearchBox invalid label="Invalid slug field" onChange={setSlug} value={slug} variant="field" />
    </div>
  );
}
`;

const SEARCH_SUGGEST_POOL = [
  { value: "paper", label: "paper", subtitle: "Token group" },
  { value: "paper-optics", label: "paper-optics", subtitle: "Optical material class" },
  { value: "panel", label: "panel", subtitle: "Fragment constant" },
];

function SearchBoxSuggestSpecimen() {
  const [value, setValue] = useState("pa");
  const [pickedLabel, setPickedLabel] = useState("none");
  const matches = SEARCH_SUGGEST_POOL.filter((s) => s.value.includes(value.toLowerCase()));
  return (
    <div className="space-y-2">
      <SearchBox
        label="Token lookup"
        onChange={setValue}
        onSuggestionSelect={(s) => setPickedLabel(s.label)}
        placeholder="Type pa…"
        suggestions={value ? matches : []}
        value={value}
        variant="capsule"
      />
      <p className="font-mono text-xs text-ink-3">Picked: {pickedLabel}</p>
    </div>
  );
}

const SEARCHBOX_SUGGEST_CODE = `import { SearchBox } from "@hezhijie0327/zjdesign";
import { useState } from "react";

export function SearchBoxSuggestPopover() {
  const pool = [
    { value: "paper", label: "paper", subtitle: "Token group" },
    { value: "paper-optics", label: "paper-optics", subtitle: "Optical material class" },
    { value: "panel", label: "panel", subtitle: "Fragment constant" },
  ];
  const [value, setValue] = useState("pa");
  const [pickedLabel, setPickedLabel] = useState("none");
  const matches = pool.filter((s) => s.value.includes(value.toLowerCase()));
  return (
    <div className="space-y-2">
      <SearchBox
        label="Token lookup"
        onChange={setValue}
        onSuggestionSelect={(s) => setPickedLabel(s.label)}
        placeholder="Type pa…"
        suggestions={value ? matches : []}
        value={value}
        variant="capsule"
      />
      <p className="font-mono text-xs text-ink-3">Picked: {pickedLabel}</p>
    </div>
  );
}
`;

export const searchBoxDocExamples: readonly DemoDocExample[] = [
  {
    id: "capsule-submit",
    filename: "SearchBoxCapsuleBar.tsx",
    titleKey: "demo.docsA.sbExCapsuleTitle",
    rationaleKey: "demo.docsA.sbExCapsuleWhy",
    code: SEARCHBOX_CAPSULE_CODE,
    specimen: <SearchBoxCapsuleSpecimen />,
  },
  {
    id: "field-prefix-invalid",
    filename: "SearchBoxFieldTokens.tsx",
    titleKey: "demo.docsA.sbExFieldTitle",
    rationaleKey: "demo.docsA.sbExFieldWhy",
    code: SEARCHBOX_FIELD_CODE,
    specimen: <SearchBoxFieldSpecimen />,
  },
  {
    id: "suggest-popover",
    filename: "SearchBoxSuggestPopover.tsx",
    titleKey: "demo.docsA.sbExSuggestTitle",
    rationaleKey: "demo.docsA.sbExSuggestWhy",
    code: SEARCHBOX_SUGGEST_CODE,
    specimen: <SearchBoxSuggestSpecimen />,
  },
];

// ---------------------------------------------------------------- Kbd

function KbdSequenceSpecimen() {
  return (
    <p className="text-sm text-ink-2">
      Press <Kbd as="kbd">Esc</Kbd> to close, use <Kbd as="kbd">←</Kbd> <Kbd as="kbd">→</Kbd> to move, then{" "}
      <Kbd as="kbd">Enter</Kbd> to confirm.
    </p>
  );
}

const KBD_SEQUENCE_CODE = `import { Kbd } from "@hezhijie0327/zjdesign";

export function KbdSemanticSequence() {
  return (
    <p className="text-sm text-ink-2">
      Press <Kbd as="kbd">Esc</Kbd> to close, use <Kbd as="kbd">←</Kbd> <Kbd as="kbd">→</Kbd> to move, then{" "}
      <Kbd as="kbd">Enter</Kbd> to confirm.
    </p>
  );
}
`;

function KbdComboSpecimen() {
  const isMac = useIsMac();
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className={cn(MONO_CHIP, "gap-1.5")}>
        <Kbd bare>{isMac ? "⌘" : "Ctrl"}</Kbd>
        <span aria-hidden="true" className="text-ink-3/60">
          +
        </span>
        <Kbd bare>K</Kbd>
      </span>
      <span className={cn(MONO_CHIP, "gap-1.5")}>
        <Kbd bare>{isMac ? "⌘" : "Ctrl"}</Kbd>
        <span aria-hidden="true" className="text-ink-3/60">
          +
        </span>
        <Kbd bare>{isMac ? "⇧" : "Shift"}</Kbd>
        <span aria-hidden="true" className="text-ink-3/60">
          +
        </span>
        <Kbd bare>P</Kbd>
      </span>
    </div>
  );
}

const KBD_COMBO_CODE = `import { Kbd, useIsMac } from "@hezhijie0327/zjdesign";
import { cn, MONO_CHIP } from "@hezhijie0327/zjdesign/styles";

export function KbdBareComboStrip() {
  const isMac = useIsMac();
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className={cn(MONO_CHIP, "gap-1.5")}>
        <Kbd bare>{isMac ? "⌘" : "Ctrl"}</Kbd>
        <span aria-hidden="true" className="text-ink-3/60">
          +
        </span>
        <Kbd bare>K</Kbd>
      </span>
      <span className={cn(MONO_CHIP, "gap-1.5")}>
        <Kbd bare>{isMac ? "⌘" : "Ctrl"}</Kbd>
        <span aria-hidden="true" className="text-ink-3/60">
          +
        </span>
        <Kbd bare>{isMac ? "⇧" : "Shift"}</Kbd>
        <span aria-hidden="true" className="text-ink-3/60">
          +
        </span>
        <Kbd bare>P</Kbd>
      </span>
    </div>
  );
}
`;

export const kbdDocExamples: readonly DemoDocExample[] = [
  {
    id: "semantic-sequence",
    filename: "KbdSemanticSequence.tsx",
    titleKey: "demo.docsA.kbdExSeqTitle",
    rationaleKey: "demo.docsA.kbdExSeqWhy",
    code: KBD_SEQUENCE_CODE,
    specimen: <KbdSequenceSpecimen />,
  },
  {
    id: "bare-combo-strip",
    filename: "KbdBareComboStrip.tsx",
    titleKey: "demo.docsA.kbdExComboTitle",
    rationaleKey: "demo.docsA.kbdExComboWhy",
    code: KBD_COMBO_CODE,
    specimen: <KbdComboSpecimen />,
  },
];

// ---------------------------------------------------------------- CopyButton

function CopyIconSpecimen() {
  return (
    <div className="flex items-center justify-between gap-3 rounded-field border border-line bg-surface px-3 py-2">
      <code className="font-mono text-xs text-ink break-all">npm i @hezhijie0327/zjdesign</code>
      <CopyButton label="Copy install command" size="sm" value="npm install @hezhijie0327/zjdesign" />
    </div>
  );
}

const COPY_ICON_CODE = `import { CopyButton } from "@hezhijie0327/zjdesign";

export function CopyButtonIconCode() {
  return (
    <div className="flex items-center justify-between gap-3 rounded-field border border-line bg-surface px-3 py-2">
      <code className="font-mono text-xs text-ink break-all">npm i @hezhijie0327/zjdesign</code>
      <CopyButton label="Copy install command" size="sm" value="npm install @hezhijie0327/zjdesign" />
    </div>
  );
}
`;

function CopyPillSpecimen() {
  return (
    <CopyButton
      copiedLabel="Copied token"
      icon={<Lock aria-hidden="true" className="size-3.5" />}
      label="Copy access token"
      text="Copy token"
      value="zj_pat_9f2c7a41"
      variant="pill"
    />
  );
}

const COPY_PILL_CODE = `import { CopyButton } from "@hezhijie0327/zjdesign";
import { Lock } from "lucide-react";

export function CopyButtonPillCommand() {
  return (
    <CopyButton
      copiedLabel="Copied token"
      icon={<Lock aria-hidden="true" className="size-3.5" />}
      label="Copy access token"
      text="Copy token"
      value="zj_pat_9f2c7a41"
      variant="pill"
    />
  );
}
`;

function CopyToastSpecimen() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <CopyButton
        feedback="toast"
        icon={<Mail aria-hidden="true" className="size-4" />}
        label="Copy digest"
        toastText="Digest copied"
        value={() => `Digest #${count + 1}: paper family summary`}
        variant="pill"
      />
      <Button onClick={() => setCount((n) => n + 1)} size="xs" variant="outline">
        Next digest
      </Button>
      <span className="font-mono text-xs text-ink-3">Builds digest #{count + 1}</span>
    </div>
  );
}

const COPY_TOAST_CODE = `import { Button, CopyButton } from "@hezhijie0327/zjdesign";
import { Mail } from "lucide-react";
import { useState } from "react";

export function CopyButtonAsyncToast() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <CopyButton
        feedback="toast"
        icon={<Mail aria-hidden="true" className="size-4" />}
        label="Copy digest"
        toastText="Digest copied"
        value={() => \`Digest #\${count + 1}: paper family summary\`}
        variant="pill"
      />
      <Button onClick={() => setCount((n) => n + 1)} size="xs" variant="outline">
        Next digest
      </Button>
      <span className="font-mono text-xs text-ink-3">Builds digest #{count + 1}</span>
    </div>
  );
}
`;

export const copyButtonDocExamples: readonly DemoDocExample[] = [
  {
    id: "icon-code",
    filename: "CopyButtonIconCode.tsx",
    titleKey: "demo.docsA.copyExIconTitle",
    rationaleKey: "demo.docsA.copyExIconWhy",
    code: COPY_ICON_CODE,
    specimen: <CopyIconSpecimen />,
  },
  {
    id: "pill-feedback",
    filename: "CopyButtonPillCommand.tsx",
    titleKey: "demo.docsA.copyExPillTitle",
    rationaleKey: "demo.docsA.copyExPillWhy",
    code: COPY_PILL_CODE,
    specimen: <CopyPillSpecimen />,
  },
  {
    id: "async-toast",
    filename: "CopyButtonAsyncToast.tsx",
    titleKey: "demo.docsA.copyExToastTitle",
    rationaleKey: "demo.docsA.copyExToastWhy",
    code: COPY_TOAST_CODE,
    specimen: <CopyToastSpecimen />,
  },
];
