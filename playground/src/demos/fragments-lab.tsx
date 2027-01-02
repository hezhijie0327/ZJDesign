import { Button, CopyButton, Input, Segmented } from "@hezhijie0327/zjdesign";
import * as styles from "@hezhijie0327/zjdesign/styles";
import {
  BADGE,
  BTN_PRIMARY,
  BUBBLE,
  BUBBLE_NEUTRAL,
  CARD,
  CHIP,
  CHIP_META,
  CHIP_OUTLINE,
  CHIP_OUTLINE_SM,
  CITE_CHIP,
  cn,
  EYEBROW,
  ICON_BTN,
  INPUT,
  MENU,
  MENU_ROW,
  META,
  MODAL_PANEL,
  PAGER_BTN,
  PAPER_CARD,
  SEGMENT,
  SEGMENT_ITEM_OFF,
  SEGMENT_ITEM_ON,
  SEGMENT_TOUCH,
  SEGMENT_TOUCH_ACTIVE,
  SWITCH_THUMB,
  SWITCH_TRACK,
} from "@hezhijie0327/zjdesign/styles";
import { ImageOff, Play, Search, Sparkles, Square, X } from "lucide-react";
import { type ReactNode, useMemo, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { CodeSnippet, DemoCard, DemoRow } from "./shared.tsx";

type Category = "all" | "button" | "chip" | "card" | "layout" | "material";
type Translator = ReturnType<typeof useT>["t"];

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

/** Trap fixed-position overlays inside their cell; isolate keeps high z-index fragments local. */
const CONTAINED =
  "relative isolate h-28 min-w-0 overflow-hidden rounded-field border border-line/70 bg-bg [transform:translateZ(0)]";

/* Token-only color geometry behind translucent materials so blur, tint and
   refraction are visible without relying on raw hex colors. */
const STAGE_BG = [
  "radial-gradient(circle at 22% 30%, color-mix(in oklab, var(--accent-strong) 48%, transparent) 0 30px, transparent 31px)",
  "radial-gradient(circle at 80% 72%, color-mix(in oklab, var(--ok) 32%, transparent) 0 38px, transparent 39px)",
  "repeating-linear-gradient(45deg, color-mix(in oklab, var(--accent) 16%, transparent) 0 6px, transparent 6px 14px)",
  "linear-gradient(135deg, var(--accent-soft), var(--surface-2))",
].join(", ");

const GLASS_FRAGMENTS = new Set([
  "CANVAS_PANEL",
  "CANVAS_PILL",
  "CARD_GLASS",
  "CHAT_STATUS_LENS",
  "GLASS",
  "GLASS_ICON_BTN",
  "GLASS_SHEEN",
  "GLASS_STRONG",
  "MENU",
  "TOOLBAR",
]);

const ICON_NODES: Record<string, ReactNode> = {
  CHIP_BTN: <X className="size-3.5" aria-hidden="true" />,
  GLASS_ICON_BTN: <Search className="size-4" aria-hidden="true" />,
  HOVER_CHIP: <X className="size-3.5" aria-hidden="true" />,
  ICON_BTN: <Search className="size-4" aria-hidden="true" />,
  ICON_BTN_PRIMARY: <Search className="size-4" aria-hidden="true" />,
  ICON_BTN_SQUARE: <Search className="size-4" aria-hidden="true" />,
  ICON_TILE_SOFT: <Sparkles className="size-4" aria-hidden="true" />,
  SEND_BTN_STOP: <Square className="size-3 fill-current" aria-hidden="true" />,
  TILE_ACTION_DARK: <Play className="size-4" aria-hidden="true" />,
  TILE_CENTER_ACTION: <Play className="size-5" aria-hidden="true" />,
  TILE_CLOSE_ACTION: <X className="size-3.5" aria-hidden="true" />,
};

const ICON_EXTRA_CLASS: Record<string, string> = {
  HOVER_CHIP: "opacity-100",
  ICON_BTN_PRIMARY: "size-9",
  ICON_TILE_SOFT: "size-10",
  TILE_ACTION_DARK: "size-10",
};

const STATE_PAIR_CLASS: Record<string, string> = {
  CHIP_HOVER: CHIP,
  CHIP_META_IDLE: CHIP_META,
  CHIP_OUTLINE_ACTIVE: CHIP_OUTLINE,
  CHIP_OUTLINE_IDLE: CHIP_OUTLINE,
  CHIP_OUTLINE_SM_ACTIVE: CHIP_OUTLINE_SM,
  CHIP_OUTLINE_SM_IDLE: CHIP_OUTLINE_SM,
};

const CARD_SHELLS = new Set([
  "CARD",
  "CARD_FLAT",
  "CARD_HOVER",
  "CARD_HOVER_LIFT",
  "CARD_SHEEN",
  "MODAL_PANEL",
  "PANEL",
  "PAPER_CARD",
  "SURFACE_CELL",
]);
const BETWEEN_ROWS = new Set(["LIST_ROW", "MONITOR_BAR", "PANEL_HEADER", "PANEL_ROW"]);
const SEGMENT_ITEMS = new Set(["SEGMENT_ITEM", "SEGMENT_ITEM_OFF", "SEGMENT_ITEM_ON"]);
const SEGMENT_TOUCH_ITEMS = new Set(["SEGMENT_TOUCH", "SEGMENT_TOUCH_ACTIVE", "SEGMENT_TOUCH_IDLE"]);

function StageBackdrop({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative flex h-full w-full min-w-0 items-center justify-center overflow-hidden p-3"
      style={{ backgroundImage: STAGE_BG }}
    >
      {children}
    </div>
  );
}

function renderGlassPreview(name: string, value: string, t: Translator): ReactNode {
  switch (name) {
    case "GLASS":
    case "GLASS_STRONG":
    case "GLASS_SHEEN":
      return (
        <StageBackdrop>
          <div className={cn(value, "relative w-44 rounded-card p-3")}>
            <p className="text-xs font-medium text-ink">{t("fragmentsLab.sampleChip")}</p>
            <p className="mt-0.5 font-mono text-xs text-ink-2">glass-optics</p>
          </div>
        </StageBackdrop>
      );
    case "CARD_GLASS":
    case "CANVAS_PANEL":
      return (
        <StageBackdrop>
          <div className={cn(value, "relative w-44 p-3")}>
            <p className="text-xs font-medium text-ink">{t("fragmentsLab.sampleTitle")}</p>
            <p className="mt-0.5 text-xs text-ink-2">glass-optics</p>
          </div>
        </StageBackdrop>
      );
    case "CANVAS_PILL":
      return (
        <StageBackdrop>
          <span className={cn(value, "relative px-3 py-1.5 text-xs font-medium text-ink")}>
            {t("fragmentsLab.sampleChip")}
          </span>
        </StageBackdrop>
      );
    case "CHAT_STATUS_LENS":
      return (
        <StageBackdrop>
          <span className={cn(value, "relative")}>
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-ok" />
            <span>AI · 2 tools</span>
          </span>
        </StageBackdrop>
      );
    case "MENU":
      return (
        <StageBackdrop>
          <div className={cn(value, "relative w-44")}>
            <div className={cn(MENU_ROW, "bg-accent-soft/70 text-accent")}>{t("fragmentsLab.sampleChip")}</div>
            <div className={MENU_ROW}>tokens.css</div>
          </div>
        </StageBackdrop>
      );
    case "TOOLBAR":
      return (
        <StageBackdrop>
          <div className={value}>
            <span className={cn(ICON_BTN, "size-7")}>
              <Search className="size-3.5" aria-hidden="true" />
            </span>
            <span className={cn(ICON_BTN, "size-7")}>
              <Play className="size-3.5" aria-hidden="true" />
            </span>
          </div>
        </StageBackdrop>
      );
    default:
      return null;
  }
}

function FragmentPreview({ name, value, t }: { name: string; value: string; t: Translator }) {
  if (GLASS_FRAGMENTS.has(name) && name !== "GLASS_ICON_BTN") {
    const glass = renderGlassPreview(name, value, t);
    if (glass) return glass;
  }

  if (name in ICON_NODES) {
    const node = <span className={cn(value, ICON_EXTRA_CLASS[name])}>{ICON_NODES[name]}</span>;
    return GLASS_FRAGMENTS.has(name) ? (
      <StageBackdrop>{node}</StageBackdrop>
    ) : (
      <div className="flex h-full w-full items-center justify-center p-3">{node}</div>
    );
  }

  if (name === "PAGER_BTN" || name === "PAGER_BTN_ON") {
    return (
      <div className="flex h-full w-full items-center justify-center p-3">
        <span className={name === "PAGER_BTN_ON" ? cn(PAGER_BTN, value) : value}>
          {name === "PAGER_BTN" ? "1" : "2"}
        </span>
      </div>
    );
  }

  if (name === "TAG_CLOSE") {
    return (
      <div className="flex h-full w-full items-center justify-center p-3">
        <span className={CHIP}>
          Tag
          <span className={value}>
            <X className="size-3" aria-hidden="true" />
          </span>
        </span>
      </div>
    );
  }

  if (name === "BADGE") {
    return (
      <div className="flex h-full w-full items-center justify-center p-3">
        <span className={cn(BADGE, "bg-surface-2 text-ink-2")}>{t("fragmentsLab.sampleChip")}</span>
      </div>
    );
  }
  if (name.startsWith("BADGE_")) {
    return (
      <div className="flex h-full w-full items-center justify-center p-3">
        <span className={cn(BADGE, value)}>{t("fragmentsLab.sampleChip")}</span>
      </div>
    );
  }

  if (name in STATE_PAIR_CLASS) {
    return (
      <div className="flex h-full w-full items-center justify-center p-3">
        <span className={cn(STATE_PAIR_CLASS[name], value)}>{t("fragmentsLab.sampleChip")}</span>
      </div>
    );
  }

  if (name === "INPUT" || name.startsWith("INPUT_")) {
    return (
      <div className="flex h-full w-full items-center p-3">
        <div className={cn(INPUT, value, "flex h-9 w-full items-center")}>
          <span className="text-xs text-ink-3">tokens.css</span>
        </div>
      </div>
    );
  }

  if (name === "BUBBLE" || name.startsWith("BUBBLE_")) {
    if (name === "BUBBLE_START" || name === "BUBBLE_END") {
      return (
        <div className="flex h-full w-full items-center px-3">
          <div className="w-full text-xs">
            <div className={cn(BUBBLE, BUBBLE_NEUTRAL, value)}>{t("fragmentsLab.sampleChip")}</div>
          </div>
        </div>
      );
    }
    return (
      <div className="flex h-full w-full items-center justify-center p-3">
        <div className={cn(BUBBLE, name === "BUBBLE" ? BUBBLE_NEUTRAL : value)}>{t("fragmentsLab.sampleChip")}</div>
      </div>
    );
  }

  if (name === "SEGMENT") {
    return (
      <div className="flex h-full w-full items-center justify-center p-3">
        <div className={value}>
          <span className={SEGMENT_ITEM_ON}>Alpha</span>
          <span className={SEGMENT_ITEM_OFF}>Beta</span>
        </div>
      </div>
    );
  }
  if (SEGMENT_ITEMS.has(name)) {
    return (
      <div className="flex h-full w-full items-center justify-center p-3">
        <div className={SEGMENT}>
          <span className={name === "SEGMENT_ITEM" ? cn(value, SEGMENT_ITEM_OFF) : value}>Alpha</span>
        </div>
      </div>
    );
  }
  if (SEGMENT_TOUCH_ITEMS.has(name)) {
    return (
      <div className="flex h-full w-full items-center p-3">
        <div className="flex w-full rounded-xl bg-surface-2 p-1">
          <span className={name === "SEGMENT_TOUCH" ? cn(value, SEGMENT_TOUCH_ACTIVE) : cn(SEGMENT_TOUCH, value)}>
            Alpha
          </span>
          <span className={cn(SEGMENT_TOUCH, "text-ink-3")}>Beta</span>
        </div>
      </div>
    );
  }
  if (name === "SEGMENT_TOUCH_SM") {
    return (
      <div className="flex h-full w-full items-center p-3">
        <div className="flex w-full gap-1 rounded-xl bg-surface-2 p-1">
          <span className={cn(value, "flex-1 bg-accent-soft text-accent")}>Alpha</span>
          <span className={cn(value, "flex-1 text-ink-2")}>Beta</span>
        </div>
      </div>
    );
  }

  switch (name) {
    case "SWITCH_TRACK":
      return (
        <div className="flex h-full w-full items-center justify-center p-3">
          <span className={cn(value, "bg-accent-strong")}>
            <span className={cn(SWITCH_THUMB, "translate-x-5")} />
          </span>
        </div>
      );
    case "SWITCH_THUMB":
      return (
        <div className="flex h-full w-full items-center justify-center p-3">
          <span className={cn(SWITCH_TRACK, "bg-accent-strong")}>
            <span className={cn(value, "translate-x-5")} />
          </span>
        </div>
      );
    case "MODAL_SCRIM":
    case "MODAL_SCRIM_PANEL":
      return (
        <div className="relative h-full w-full" style={{ backgroundImage: STAGE_BG }}>
          <div className={value}>
            <div className={cn(MODAL_PANEL, "max-w-[208px] p-3")}>
              <p className="text-xs font-semibold text-ink">{t("fragmentsLab.sampleTitle")}</p>
              <p className="mt-1 font-mono text-xs text-ink-3">Modal · z-100</p>
            </div>
          </div>
        </div>
      );
    case "SCRIM":
      return (
        <div className="relative h-full w-full" style={{ backgroundImage: STAGE_BG }}>
          <div className={cn(value, "absolute inset-0")} />
          <div className="absolute inset-0 flex items-center justify-center p-3">
            <div className={cn(MODAL_PANEL, "w-auto px-3 py-2")}>
              <span className="text-xs font-medium text-ink">{t("fragmentsLab.sampleChip")}</span>
            </div>
          </div>
        </div>
      );
    case "SHEET":
      return (
        <div className="relative h-full w-full" style={{ backgroundImage: STAGE_BG }}>
          <div className={value}>
            <div className="mx-auto mt-1.5 mb-2 h-1 w-10 rounded-full bg-line" />
            <p className="px-3 pb-2.5 text-xs font-medium text-ink">{t("fragmentsLab.sampleTitle")}</p>
          </div>
        </div>
      );
    case "TAPE":
      return (
        <div className="flex h-full w-full items-center justify-center p-3">
          <div className="relative h-20 w-36 rounded-sm border border-line bg-paper shadow-card">
            <span className={cn(value, "left-1/2 w-24 -translate-x-1/2 -rotate-6")} />
          </div>
        </div>
      );
    case "GHOST_DATE":
    case "GHOST_TEXT": {
      const cls =
        name === "GHOST_DATE" ? cn(value, "top-3 right-3 text-4xl sm:text-4xl") : cn(value, "top-3 right-3 text-4xl");
      return (
        <div className="relative h-full w-full overflow-hidden">
          <span aria-hidden="true" className={cls}>
            {name === "GHOST_DATE" ? "2026" : "ZJ"}
          </span>
          <div className="relative flex h-full items-end p-2.5">
            <span className={CHIP}>Label</span>
          </div>
        </div>
      );
    }
    case "BRAND_DOT":
      return (
        <div className="flex h-full w-full items-center justify-center p-3">
          <span className="font-serif text-3xl font-semibold text-ink">
            ZJDesign
            <span className={value} />
          </span>
        </div>
      );
    case "RECEIPT_LEADER":
      return (
        <div className="flex h-full w-full items-center p-3">
          <div className="flex w-full items-baseline text-xs text-ink-2">
            <span>Paper</span>
            <span className={value} />
            <span className="font-mono">$12</span>
          </div>
        </div>
      );
    case "TOOLBAR_DIVIDER":
      return (
        <div className="flex h-full w-full items-center justify-center p-3">
          <div className="flex items-center gap-2 text-xs text-ink-2">
            <span>Alpha</span>
            <span className={value} />
            <span>Beta</span>
          </div>
        </div>
      );
    case "TILE_BADGE":
      return (
        <div className="relative h-full w-full" style={{ backgroundImage: STAGE_BG }}>
          <span className={cn(value, "bottom-2 left-2")}>12:30</span>
        </div>
      );
    case "TILE_ACCENT_SOFT":
      return (
        <div className="flex h-full w-full items-center justify-center p-3">
          <span className={cn("grid size-10 place-items-center rounded-full", value)}>
            <Sparkles className="size-4" aria-hidden="true" />
          </span>
        </div>
      );
    case "FAVICON_PLATE":
      return (
        <div className="flex h-full w-full items-center justify-center p-3">
          <span className={cn(value, "grid size-10 place-items-center rounded-md")}>
            <img alt="" className="size-6" src="/favicons/design.svg" />
          </span>
        </div>
      );
    case "MEDIA_FAILED":
      return (
        <div className="flex h-full w-full items-center justify-center p-3">
          <div className={cn(value, "h-20 w-28 rounded-field")}>
            <ImageOff className="size-4" aria-hidden="true" />
            <span className="text-xs">404</span>
          </div>
        </div>
      );
    case "MONITOR_WELL":
      return (
        <div className="flex h-full w-full items-center justify-center p-3">
          <div className={cn(value, "flex h-20 w-full items-center justify-center rounded-field")}>
            <Play className="size-4 text-white" aria-hidden="true" />
          </div>
        </div>
      );
    case "CITE_CHIP":
    case "CITE_CHIP_PHANTOM":
      return (
        <div className="flex h-full w-full items-center justify-center p-3">
          <p className="text-xs text-ink-2">
            tokens
            <span className={value}>{name === "CITE_CHIP" ? "1" : "2"}</span>
          </p>
        </div>
      );
    case "CITE_CHIP_HOVER":
      return (
        <div className="flex h-full w-full items-center justify-center p-3">
          <p className="text-xs text-ink-2">
            tokens
            <span className={cn(CITE_CHIP, value)}>2</span>
          </p>
        </div>
      );
    case "CHAT_INLINE_LINK":
      return (
        <div className="flex h-full w-full items-center justify-center p-3">
          <p className="text-xs text-ink-2">
            Read <span className={value}>tokens.css</span>
          </p>
        </div>
      );
    case "SHIMMER_TEXT":
    case "STREAM_ROLL":
      return (
        <div className="flex h-full w-full items-center justify-center p-3">
          <span className={cn(value, "text-sm font-medium text-ink")}>{t("fragmentsLab.sampleChip")}</span>
        </div>
      );
    case "DISABLED":
      return (
        <div className="flex h-full w-full items-center justify-center p-3">
          <Button className={value} disabled size="sm" variant="outline">
            {t("fragmentsLab.sampleButton")}
          </Button>
        </div>
      );
    case "PRESS":
      return (
        <div className="flex h-full w-full items-center justify-center p-3">
          <Button className={value} size="sm" variant="outline">
            {t("fragmentsLab.sampleButton")}
          </Button>
        </div>
      );
    case "MESSAGE_ACTIONS_REVEAL":
      return (
        <div className="flex h-full w-full items-center p-3">
          <div className="group flex w-full items-center justify-between gap-2 rounded-field bg-surface-2/60 px-2.5 py-1.5 text-xs text-ink-2">
            <span>Bubble</span>
            <span className={cn(value, "pointer-events-auto opacity-100")}>
              <X className="size-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      );
    case "SCROLLBAR_NONE":
    case "SCROLLBAR_NONE_SM":
      return (
        <div className="flex h-full w-full items-center p-3">
          <div className={cn(value, "flex w-full gap-2 overflow-x-auto py-1")}>
            {["Alpha", "Beta", "Gamma", "Delta"].map((label) => (
              <span className={cn(CHIP, "shrink-0")} key={label}>
                {label}
              </span>
            ))}
          </div>
        </div>
      );
    case "DIVIDE_LIST":
      return (
        <div className="flex h-full w-full items-center p-3">
          <div className={cn(value, "w-full")}>
            <div className="py-1 text-xs text-ink-2">Alpha</div>
            <div className="py-1 text-xs text-ink-2">Beta</div>
          </div>
        </div>
      );
    case "HERO":
      return (
        <div className="h-full w-full p-2">
          <div className="h-full overflow-hidden rounded-field border border-dashed border-line bg-surface-2/40">
            <div
              className={cn(
                value,
                "flex h-full min-h-0 w-full items-center justify-center font-mono text-xs text-ink-2",
              )}
            >
              HERO · --band-phi
            </div>
          </div>
        </div>
      );
    case "RAIL_ASIDE":
      return (
        <div className="flex h-full w-full items-center p-3">
          <div className="flex w-full items-center gap-2">
            <div className={cn(value, "block h-14 w-16 shrink-0 rounded-field bg-accent-soft/70")} />
            <div className="h-14 flex-1 rounded-field border border-line bg-surface" />
          </div>
        </div>
      );
    case "TABLIST":
      return (
        <div className="flex h-full w-full items-center p-3">
          <div className={cn(value, "w-full")}>
            <span className={cn(CHIP, "bg-accent-soft text-accent")}>Alpha</span>
            <span className={CHIP}>Beta</span>
          </div>
        </div>
      );
    default:
      break;
  }

  if (BETWEEN_ROWS.has(name)) {
    return (
      <div className="flex h-full w-full items-center p-3">
        <div className={cn(value, "w-full px-3")}>
          <span className="text-xs font-medium text-ink">Label</span>
          <span className="font-mono text-xs text-ink-3">01</span>
        </div>
      </div>
    );
  }

  if (CARD_SHELLS.has(name)) {
    return (
      <div className="flex h-full w-full min-w-0 items-center p-3">
        <div className={cn(value, "w-full p-3")}>
          <p className="font-mono text-xs font-medium text-ink">{name}</p>
          <p className="mt-0.5 truncate text-xs text-ink-2">{t("fragmentsLab.sampleChip")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full min-w-0 items-center justify-center p-3">
      <div className={cn(value, "max-w-full")}>{TEXT_FRAGMENTS.has(name) ? name : t("fragmentsLab.sampleChip")}</div>
    </div>
  );
}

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
        <div className={cn(MENU, "w-56 max-w-full")}>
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
    <div className="min-w-0 space-y-8">
      <section className="min-w-0 scroll-mt-40 outline-none" id="fragments-composer" tabIndex={-1}>
        <h2 className="mb-4 font-serif text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          {t("fragmentsLab.composerTitle")}
        </h2>
        <DemoCard className="min-w-0 space-y-5">
          <DemoRow label={t("fragmentsLab.composerTitle")}>
            <p className="mb-3 text-sm text-ink-2">{t("fragmentsLab.composerHint")}</p>
            <div className="min-w-0 max-w-full">
              <Segmented
                className="max-w-full"
                label={t("fragmentsLab.composerTitle")}
                onChange={setPresetKey}
                options={presets.map((p) => ({ label: p.label, value: p.key }))}
                value={activePreset.key}
              />
            </div>
            <div className="mt-4 flex min-h-36 min-w-0 flex-wrap items-center rounded-card border border-line bg-surface-2/35 p-3 sm:p-5">
              {activePreset.render()}
            </div>
            <div className="mt-3 min-w-0">
              <CodeSnippet code={activePreset.code} lang="ts" />
            </div>
          </DemoRow>
        </DemoCard>
      </section>

      <section className="min-w-0 scroll-mt-40 outline-none" id="fragments-gallery" tabIndex={-1}>
        <h2 className="mb-4 font-serif text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          {t("fragmentsLab.galleryTitle")}
        </h2>
        <DemoCard className="min-w-0 space-y-5">
          <div className="flex min-w-0 flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <Input
              aria-label={t("fragmentsLab.searchPh")}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("fragmentsLab.searchPh")}
              prefix={<Search aria-hidden="true" className="size-4" />}
              value={query}
              className="min-w-0 lg:max-w-sm"
            />
            <p className="font-mono text-xs text-ink-3">
              {t("fragmentsLab.countLabel", { count: filtered.length, total: FRAGMENTS.length })}
            </p>
          </div>
          <div className="min-w-0 max-w-full">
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
              className="max-w-full"
            />
          </div>

          {filtered.length === 0 ? (
            <p className="py-10 text-center text-sm text-ink-3">{t("fragmentsLab.empty")}</p>
          ) : (
            <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map(([name, value]) => (
                <div className="flex min-w-0 flex-col gap-3 rounded-card border border-line bg-surface p-4" key={name}>
                  <div className="flex items-center justify-between gap-2">
                    <code className="min-w-0 truncate font-mono text-xs font-medium text-accent">{name}</code>
                    <CopyButton label={t("fragmentsLab.copyName")} value={name} />
                  </div>
                  <div data-fragment-preview data-fragment-name={name} className={CONTAINED}>
                    <FragmentPreview name={name} value={value} t={t} />
                  </div>
                  <p className="line-clamp-3 font-mono text-xs leading-relaxed text-ink-3">{value}</p>
                </div>
              ))}
            </div>
          )}
        </DemoCard>
      </section>
    </div>
  );
}
