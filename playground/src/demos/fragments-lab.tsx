import { CopyButton, Input, Segmented } from "@hezhijie0327/zjdesign";
import * as styles from "@hezhijie0327/zjdesign/styles";
import { BTN_PRIMARY, CARD, CHIP, cn, EYEBROW, MENU, META, PAPER_CARD } from "@hezhijie0327/zjdesign/styles";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { CodeSnippet, DemoCard, DemoRow } from "./shared.tsx";

type Category = "all" | "button" | "chip" | "card" | "layout" | "material";

const FRAGMENTS: ReadonlyArray<readonly [string, string]> = Object.entries(styles)
  .filter((entry): entry is [string, string] => typeof entry[1] === "string")
  .sort(([a], [b]) => a.localeCompare(b));

function categoryOf(name: string): Exclude<Category, "all"> {
  if (name.startsWith("BTN_") || name === "PRESS" || name.startsWith("ICON_BTN")) return "button";
  if (/^(CHIP|BADGE|TAG|CITE|MONO_CHIP|AGENT_CHIP|PILL|OUTLINE_PILL|STATUS_CHIP|PANEL_STATE_CHIP)/.test(name))
    return "chip";
  if (/^(GLASS|MENU|MODAL|DRAWER|TOOLTIP|FLOAT|SCRIM|POPOVER|SHEET)/.test(name)) return "material";
  if (/^(GRID|FRAME|MEASURE|SECTION|RAIL|HERO|DETAIL|DIVIDE|ROW|LIST|SPLIT|STICKY)/.test(name)) return "layout";
  return "card";
}

const TEXT_FRAGMENTS = new Set(["EYEBROW", "META", "BODY", "CARD_TITLE", "CARD_TITLE_SM", "META_TOGGLE"]);

/** Trap fixed-position overlay fragments (MODAL_SCRIM etc.) inside their specimen cell. */
const CONTAINED =
  "relative h-28 overflow-hidden rounded-field border border-line/70 bg-bg p-3 [transform:translateZ(0)]";

export function FragmentsLabDemo() {
  const { t } = useT();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FRAGMENTS.filter(([name, value]) => {
      if (category !== "all" && categoryOf(name) !== category) return false;
      return !q || name.toLowerCase().includes(q) || value.toLowerCase().includes(q);
    });
  }, [query, category]);

  const presets = [
    {
      key: "hero",
      label: t("fragmentsLab.presetHero"),
      code: `cn(CARD, "p-5")`,
      render: () => (
        <div className={cn(CARD, "max-w-md p-5")}>
          <p className={EYEBROW}>ZJDesign · fragments</p>
          <p className="mt-2 font-serif text-lg font-semibold text-ink">{t("fragmentsLab.sampleTitle")}</p>
          <p className="mt-1 text-sm text-ink-2">{t("fragmentsLab.sampleBody")}</p>
        </div>
      ),
    },
    {
      key: "action",
      label: t("fragmentsLab.presetAction"),
      code: `cn(CHIP, "border-accent-strong/40 bg-accent-soft text-accent")`,
      render: () => (
        <div className="flex flex-wrap items-center gap-3">
          <span className={cn(BTN_PRIMARY)}>{t("fragmentsLab.sampleButton")}</span>
          <span className={cn(CHIP, "border-accent-strong/40 bg-accent-soft text-accent")}>
            {t("fragmentsLab.sampleChip")}
          </span>
          <span className={META}>React 19 · TypeScript</span>
        </div>
      ),
    },
    {
      key: "meta",
      label: t("fragmentsLab.presetMeta"),
      code: `cn(META, "flex flex-wrap items-center gap-3")`,
      render: () => (
        <div className={cn(META, "flex flex-wrap items-center gap-3 rounded-field bg-surface-2/60 px-3 py-2")}>
          <span>ZJDesign</span>
          <span aria-hidden="true">·</span>
          <span>2026-12-25</span>
          <span className={cn(CHIP, "font-sans")}>{t("fragmentsLab.sampleChip")}</span>
        </div>
      ),
    },
    {
      key: "panel",
      label: t("fragmentsLab.presetPanel"),
      code: `cn(MENU, "w-56")`,
      render: () => (
        <div className={cn(MENU, "w-56")}>
          <div className="rounded-field bg-accent-soft px-2.5 py-1.5 text-control text-accent">
            {t("fragmentsLab.sampleChip")}
          </div>
          <div className="px-2.5 py-1.5 text-control text-ink-2">tokens.css</div>
          <div className="px-2.5 py-1.5 text-control text-ink-2">fragments.ts</div>
        </div>
      ),
    },
    {
      key: "paper",
      label: t("fragmentsLab.presetPaper"),
      code: `cn(PAPER_CARD, "border border-line p-5")`,
      render: () => (
        <div className={cn(PAPER_CARD, "max-w-sm border border-line p-5")}>
          <p className="font-serif text-base font-semibold text-ink">{t("fragmentsLab.sampleTitle")}</p>
          <p className="mt-1 text-sm text-ink-2">{t("fragmentsLab.sampleBody")}</p>
        </div>
      ),
    },
  ];
  const [presetKey, setPresetKey] = useState("hero");
  const activePreset = presets.find((p) => p.key === presetKey) ?? presets[0]!;

  return (
    <div className="space-y-6">
      <DemoCard className="space-y-5">
        <DemoRow label={t("fragmentsLab.composerTitle")}>
          <p className="mb-3 text-sm text-ink-2">{t("fragmentsLab.composerHint")}</p>
          <Segmented
            label={t("fragmentsLab.composerTitle")}
            onChange={setPresetKey}
            options={presets.map((p) => ({ label: p.label, value: p.key }))}
            value={activePreset.key}
          />
          <div className="mt-4 flex min-h-36 flex-wrap items-center rounded-card border border-line bg-surface-2/35 p-5">
            {activePreset.render()}
          </div>
          <div className="mt-3">
            <CodeSnippet code={activePreset.code} lang="ts" />
          </div>
        </DemoRow>
      </DemoCard>

      <DemoCard className="space-y-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <Input
            aria-label={t("fragmentsLab.searchPh")}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("fragmentsLab.searchPh")}
            prefix={<Search aria-hidden="true" className="size-4" />}
            value={query}
            className="lg:max-w-sm"
          />
          <p className="font-mono text-xs text-ink-3">
            {t("fragmentsLab.countLabel", { count: filtered.length, total: FRAGMENTS.length })}
          </p>
        </div>
        <Segmented
          label={t("fragmentsLab.category")}
          onChange={(v) => setCategory(v as Category)}
          options={[
            { value: "all", label: t("fragmentsLab.catAll") },
            { value: "button", label: t("fragmentsLab.catButton") },
            { value: "chip", label: t("fragmentsLab.catChip") },
            { value: "card", label: t("fragmentsLab.catCard") },
            { value: "layout", label: t("fragmentsLab.catLayout") },
            { value: "material", label: t("fragmentsLab.catMaterial") },
          ]}
          size="sm"
          value={category}
          className="w-fit max-w-full flex-wrap"
        />

        {filtered.length === 0 ? (
          <p className="py-10 text-center text-sm text-ink-3">{t("fragmentsLab.empty")}</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map(([name, value]) => (
              <div className="flex min-w-0 flex-col gap-3 rounded-card border border-line bg-surface p-4" key={name}>
                <div className="flex items-center justify-between gap-2">
                  <code className="truncate font-mono text-xs font-medium text-accent">{name}</code>
                  <CopyButton label={t("fragmentsLab.copyName")} value={name} />
                </div>
                <div data-fragment-preview className={CONTAINED}>
                  <div className={value}>{TEXT_FRAGMENTS.has(name) ? name : t("fragmentsLab.sampleChip")}</div>
                </div>
                <p className="line-clamp-3 font-mono text-xs leading-relaxed text-ink-3">{value}</p>
              </div>
            ))}
          </div>
        )}
      </DemoCard>
    </div>
  );
}
