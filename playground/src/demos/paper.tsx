import { Button, PaperSheet, type PaperSheetProps, type PaperTapeProps, Switch } from "@hezhijie0327/zjdesign";
import { NoteRow, Tape, tapePhysics } from "@hezhijie0327/zjdesign/paper";
import { CARD_TITLE, cn, GHOST_TEXT, GLASS, META } from "@hezhijie0327/zjdesign/styles";
import { Children, isValidElement, type ReactNode, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { createFields, type FieldDef } from "../workbench/controls.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { formatJsxProp, formatJsxProps, formatJsxTextChild, jsxExpr } from "../workbench/jsxCode.ts";
import type { WorkbenchPreset } from "../workbench/model.ts";
import { Workbench, type WorkbenchRenderContext } from "../workbench/Workbench.tsx";
import { noteRowDocData, paperSheetDocData, paperTapeDocData } from "./docs/paperDocData.ts";
import { noteRowExamples, paperSheetExamples, paperTapeExamples } from "./docs/paperExamples.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

function TapeDemoContent() {
  return (
    <DemoCard>
      <div className="flex flex-wrap items-start gap-8">
        {(["center", "start", "end"] as const).map((corner) => (
          <div className="relative border-line border-b p-4" key={corner}>
            <Tape className="w-20" corner={corner} seed={`demo-${corner}`} />
            <p className="mt-2 font-mono text-xs text-ink-3">{corner}</p>
          </div>
        ))}
      </div>
    </DemoCard>
  );
}

/* Decorative color fields live ONLY on the stage box behind each specimen;
   figcaptions sit below the stage in normal flow so no circle ever backs text. */
const MATERIAL_STAGE_BG = [
  "radial-gradient(circle at 24% 32%, color-mix(in oklab, var(--accent-strong) 42%, transparent) 0 32px, transparent 33px)",
  "radial-gradient(circle at 78% 72%, color-mix(in oklab, var(--ok) 26%, transparent) 0 40px, transparent 41px)",
  "radial-gradient(circle at 70% 24%, color-mix(in oklab, var(--accent) 26%, transparent) 0 18px, transparent 19px)",
  "linear-gradient(135deg, var(--bg), var(--surface-2))",
].join(", ");

export function MaterialsDemo() {
  const { t } = useT();
  const [trackOn, setTrackOn] = useState(true);
  const [inkOn, setInkOn] = useState(true);
  return (
    <DemoCard className="space-y-6">
      <p className="text-xs text-ink-3">{t("paper.materialsNote")}</p>
      <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-3">
        <figure className="flex min-w-0 flex-col gap-3">
          <div
            className="relative flex min-h-44 flex-1 items-center justify-center overflow-hidden rounded-panel border border-line p-4"
            style={{ backgroundImage: MATERIAL_STAGE_BG }}
          >
            <PaperSheet
              className="relative w-full max-w-52 p-4"
              tape={{ corner: "center", className: "w-20", seed: "mat-paper" }}
            >
              <span className="block font-serif text-base font-semibold text-ink">{t("paper.materialPaper")}</span>
              <span className="mt-1.5 block text-xs text-ink-2">
                Opaque cotton sheet, sibling tape, contour shadow.
              </span>
            </PaperSheet>
          </div>
          <figcaption className="text-center font-mono text-xs text-ink-3">paper — content</figcaption>
        </figure>

        <figure className="flex min-w-0 flex-col gap-3">
          <div
            className="relative flex min-h-44 flex-1 items-center justify-center overflow-hidden rounded-panel border border-line p-4"
            style={{ backgroundImage: MATERIAL_STAGE_BG }}
          >
            <div className={cn(GLASS, "w-full max-w-56 rounded-menu p-2")}>
              <p className="px-2 py-1.5 text-control font-medium text-ink">{t("paper.materialGlass")}</p>
              <div className="space-y-0.5">
                <div className="flex items-center justify-between gap-2 rounded-field px-2 py-1.5 text-control text-ink transition-colors hover:bg-surface-2/60">
                  <span className="text-xs">Translucent glass</span>
                  <Switch checked={trackOn} label={t("home.samplerSwitch")} onChange={setTrackOn} />
                </div>
                <div className="rounded-field px-2 py-1.5 text-xs text-ink-2">Backdrop colors blur through</div>
              </div>
            </div>
          </div>
          <figcaption className="text-center font-mono text-xs text-ink-3">glass — floating chrome</figcaption>
        </figure>

        <figure className="flex min-w-0 flex-col gap-3">
          <div
            className="relative flex min-h-44 flex-1 items-center justify-center overflow-hidden rounded-panel border border-line p-4"
            style={{ backgroundImage: MATERIAL_STAGE_BG }}
          >
            <div className="flex flex-col items-center gap-3">
              <Button variant="primary">{t("paper.materialInk")}</Button>
              <div className={cn(GLASS, "inline-flex items-center gap-2 rounded-full px-3 py-1.5")}>
                <span className="text-xs text-ink">{t("home.samplerSwitch")}</span>
                <Switch checked={inkOn} label={t("home.samplerSwitch")} onChange={setInkOn} />
              </div>
            </div>
          </div>
          <figcaption className="text-center font-mono text-xs text-ink-3">ink — amber action + switch</figcaption>
        </figure>
      </div>
    </DemoCard>
  );
}

export type PaperNoteTapePreset = "none" | "start" | "center" | "end" | "pair";

export interface PaperNoteModel {
  tilt: NonNullable<PaperSheetProps["tilt"]>;
  tapePreset: PaperNoteTapePreset;
  seed: string;
  ruled: boolean;
  blank: boolean;
  list: boolean;
  title: string;
  meta: string;
}

export const PAPER_NOTE_DEFAULTS: PaperNoteModel = {
  tilt: "none",
  tapePreset: "start",
  seed: "demo-note",
  ruled: false,
  blank: false,
  list: false,
  title: "Paper note with seeded tape",
  meta: "deterministic ±4..7° rotation",
};

const PAPER_NOTE_LIST_ROWS = ["Inspect the matte cotton field", "Check tape edge clearance", "Keep static notes level"];

function paperNoteChildren(model: Pick<PaperNoteModel, "title" | "meta" | "list">): ReactNode[] {
  const rows: ReactNode[] = [];
  if (model.title !== "") {
    rows.push(
      <p
        className={
          model.list
            ? "px-2 py-2 font-serif text-lg font-semibold text-ink"
            : "font-serif text-lg font-semibold tracking-editorial text-ink"
        }
        key="title"
      >
        {model.title}
      </p>,
    );
  }
  if (model.meta !== "") {
    rows.push(
      <p
        className={model.list ? "px-2 py-2 font-mono text-xs text-ink-3" : "mt-1 font-mono text-xs text-ink-3"}
        key="meta"
      >
        {model.meta}
      </p>,
    );
  }
  if (model.list) {
    for (const row of PAPER_NOTE_LIST_ROWS) {
      rows.push(
        <p className="px-2 py-2 text-sm text-ink-2" key={row}>
          {row}
        </p>,
      );
    }
  }
  return rows;
}

/** Pure model -> PaperSheetProps mapper. `blank` always wins over `ruled`; empty
 *  seed falls back deterministically (Workbench validate flags empty seed). */
export function toPaperNoteProps(model: PaperNoteModel): PaperSheetProps {
  const seed = model.seed === "" ? "demo-note" : model.seed;
  const tape: PaperTapeProps | undefined =
    model.tapePreset === "none" || model.tapePreset === "pair"
      ? undefined
      : { corner: model.tapePreset, className: "w-20", seed };
  const tapes: PaperTapeProps[] | undefined =
    model.tapePreset === "pair"
      ? [
          { corner: "start", className: "w-20", seed: `${seed}-start` },
          { corner: "end", className: "w-20", seed: `${seed}-end` },
        ]
      : undefined;
  return {
    tape,
    tapes,
    tilt: model.tilt,
    ruled: model.blank ? false : model.ruled,
    blank: model.blank,
    list: model.list,
    className: "p-5",
    children: paperNoteChildren(model),
  };
}

function formatTapeLiteral(t: PaperTapeProps): string {
  const entries: string[] = [];
  if (t.corner !== undefined) entries.push(`corner: ${JSON.stringify(t.corner)}`);
  if (t.className !== undefined) entries.push(`className: ${JSON.stringify(t.className)}`);
  entries.push(`seed: ${JSON.stringify(t.seed)}`);
  return `{ ${entries.join(", ")} }`;
}

function serializePaperNoteChildren(children: ReactNode): string {
  const lines: string[] = [];
  Children.forEach(children, (child) => {
    if (!isValidElement<{ className?: string; children?: ReactNode }>(child) || child.type !== "p") return;
    const cls = child.props.className ? ` ${formatJsxProp("className", child.props.className)}` : "";
    const text = typeof child.props.children === "string" ? formatJsxTextChild(child.props.children) : "";
    lines.push(`  <p${cls}>${text}</p>`);
  });
  return lines.join("\n");
}

/** Deterministic JSX snippet reading the exact resolved PaperSheetProps as Stage. */
export function paperNoteSnippet({ props }: WorkbenchRenderContext<PaperNoteModel, PaperSheetProps>): string {
  const serializable: Record<string, unknown> = {
    tape: props.tape ? jsxExpr(formatTapeLiteral(props.tape)) : undefined,
    tapes: props.tapes ? jsxExpr(`[${props.tapes.map(formatTapeLiteral).join(", ")}]`) : undefined,
    tilt: props.tilt,
    ruled: props.ruled,
    blank: props.blank,
    list: props.list,
    className: props.className,
  };
  const attrs = formatJsxProps(serializable, {
    defaults: { tilt: "none", ruled: false, blank: false, list: false },
    order: ["tape", "tapes", "tilt", "ruled", "blank", "list", "className"],
  });
  const body = serializePaperNoteChildren(props.children);
  const open = attrs ? `<PaperSheet\n${attrs}\n>` : "<PaperSheet>";
  return [
    'import { PaperSheet } from "@hezhijie0327/zjdesign";',
    "",
    body ? `${open}\n${body}\n</PaperSheet>` : `<PaperSheet${attrs ? `\n${attrs}\n` : ""} />`,
  ].join("\n");
}

const paperNoteF = createFields<PaperNoteModel>();

function buildPaperNoteFields(t: ReturnType<typeof useT>["t"]): FieldDef<PaperNoteModel>[] {
  const paperGroup = t("demo.paper.noteGroupPaper");
  const tapeGroup = t("demo.paper.noteGroupTape");
  const contentGroup = t("demo.paper.noteGroupContent");
  const seedError = (m: PaperNoteModel) => (m.seed.trim() === "" ? t("demo.paper.noteSeedRequired") : undefined);
  return [
    paperNoteF.segmented("tilt", {
      label: t("demo.paper.noteTiltField"),
      group: paperGroup,
      hint: t("demo.paper.noteTiltHint"),
      span: 2,
      options: (["none", "ccw", "cw", "auto"] as const).map((value) => ({ value, label: value })),
    }),
    paperNoteF.boolean("ruled", {
      label: t("demo.paper.noteRuledField"),
      group: paperGroup,
      disabled: (m) => m.blank,
      hint: t("demo.paper.noteRuledHint"),
    }),
    paperNoteF.boolean("blank", {
      label: t("demo.paper.noteBlankField"),
      group: paperGroup,
      toPatch: (blank) => (blank ? { blank: true, ruled: false } : { blank: false }),
    }),
    paperNoteF.boolean("list", {
      label: t("demo.paper.noteListField"),
      group: paperGroup,
    }),
    paperNoteF.segmented("tapePreset", {
      label: t("demo.paper.noteTapeField"),
      group: tapeGroup,
      span: 2,
      options: [
        { value: "none", label: t("demo.paper.noteTapeNone") },
        { value: "start", label: t("demo.paper.noteTapeStart") },
        { value: "center", label: t("demo.paper.noteTapeCenter") },
        { value: "end", label: t("demo.paper.noteTapeEnd") },
        { value: "pair", label: t("demo.paper.noteTapePair") },
      ],
    }),
    paperNoteF.text("seed", {
      label: t("demo.paper.noteSeedField"),
      group: tapeGroup,
      mono: true,
      span: 2,
      error: seedError,
      invalid: (m) => m.seed.trim() === "",
    }),
    paperNoteF.text("title", { label: t("demo.paper.noteTitleField"), group: contentGroup, span: 2 }),
    paperNoteF.text("meta", { label: t("demo.paper.noteMetaField"), group: contentGroup, span: 2 }),
  ];
}

const TORQUE_GALLERY_CASES = [
  { key: "bare", tape: undefined, tapes: undefined },
  { key: "corner", tape: { corner: "start", seed: "support-start" } as PaperTapeProps, tapes: undefined },
  { key: "center", tape: { corner: "center", seed: "support-center" } as PaperTapeProps, tapes: undefined },
  {
    key: "pair",
    tape: undefined,
    tapes: [
      { corner: "start", seed: "support-a" },
      { corner: "end", seed: "support-b" },
    ] as PaperTapeProps[],
  },
] as const;

function PaperNoteDemoContent() {
  const { t } = useT();
  const fields = buildPaperNoteFields(t);
  const presets: readonly WorkbenchPreset<PaperNoteModel>[] = [
    {
      id: "corner-auto",
      label: t("demo.paper.notePresetAuto"),
      state: { tilt: "auto", tapePreset: "start", seed: "corner-slip", ruled: false, blank: false, list: false },
    },
    {
      id: "ruled-list",
      label: t("demo.paper.notePresetRuled"),
      state: { tilt: "none", tapePreset: "pair", seed: "ruled-list", ruled: true, blank: false, list: true },
    },
    {
      id: "blank-center",
      label: t("demo.paper.notePresetBlank"),
      state: { tilt: "auto", tapePreset: "center", seed: "blank-center", ruled: false, blank: true, list: false },
    },
  ];
  const galleryLabels: Record<(typeof TORQUE_GALLERY_CASES)[number]["key"], string> = {
    bare: `${t("demo.paper.noteTapeNone")} · auto`,
    corner: `${t("demo.paper.noteTapeStart")} · auto`,
    center: `${t("demo.paper.noteTapeCenter")} · auto`,
    pair: `${t("demo.paper.noteTapePair")} · auto`,
  };
  const gallery = (
    <div className="space-y-3">
      <p className={CARD_TITLE}>{t("demo.paper.noteGalleryTitle")}</p>
      <div className="grid grid-cols-1 gap-6 rounded-card border border-line p-6 pt-10 sm:grid-cols-2">
        {TORQUE_GALLERY_CASES.map((item) => (
          <div className="space-y-2" data-paper-support={item.key} key={item.key}>
            <PaperSheet className="p-4" tape={item.tape} tapes={item.tapes ? [...item.tapes] : undefined} tilt="auto">
              <p className="font-serif text-base font-semibold text-ink">{t("paper.materialPaper")}</p>
            </PaperSheet>
            <p className={META}>{galleryLabels[item.key]}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <Workbench<PaperNoteModel, PaperSheetProps>
      code={paperNoteSnippet}
      codeFilename="PaperSheet.tsx"
      codeLang="typescript"
      defaults={PAPER_NOTE_DEFAULTS}
      fields={fields}
      gallery={gallery}
      presets={presets}
      renderStage={({ props }) => (
        <div className="flex min-h-44 items-center justify-center rounded-card border border-line p-6 pt-10">
          <div className="w-full max-w-sm" data-paper-note-stage="">
            <PaperSheet {...props} />
          </div>
        </div>
      )}
      toProps={toPaperNoteProps}
      validate={(m) => (m.seed.trim() === "" ? t("demo.paper.noteSeedRequired") : undefined)}
    />
  );
}

export function PhotoFrameDemo() {
  return (
    <DemoCard>
      <figure className="photo-frame w-48" style={{ transform: "rotate(-0.35deg)" }}>
        <img alt="Demo" height={220} src="/media/paper-photo.webp" width={320} />
        <figcaption className="mt-2 text-center font-serif text-xs text-ink-2">moments · 01</figcaption>
      </figure>
    </DemoCard>
  );
}

export function GhostTextDemo() {
  const { t } = useT();
  return (
    <DemoCard className="relative min-h-48 overflow-hidden sm:min-h-56">
      <span
        aria-hidden="true"
        className={cn(GHOST_TEXT, "top-1/2 right-4 -translate-y-1/2 text-watermark sm:text-watermark-lg")}
      >
        {t("brand.ghost")}
      </span>
      <div className="relative z-10 max-w-xs space-y-2 py-4">
        <p className={META}>hollow-text</p>
        <p className="text-xs leading-relaxed text-ink-2">{t("demo.paper.ghost")}</p>
      </div>
    </DemoCard>
  );
}

export function MarkerStripDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <p className="text-xl leading-relaxed">
        <mark>{t("demo.paper.markerText")}</mark>
        {t("demo.paper.markerAfter")}
      </p>
    </DemoCard>
  );
}

export function FilmNumberDemo() {
  return (
    <DemoCard>
      <div className="flex items-center gap-2 text-ink-3">
        {[1, 2, 3].map((n) => (
          <span className={cn("film-number font-mono text-xs", n === 2 && "text-accent")} key={n}>
            {String(n).padStart(2, "0")}
          </span>
        ))}
      </div>
    </DemoCard>
  );
}

export function PostmarkDemo() {
  return (
    <DemoCard>
      <div className="paper-postmark size-28 -rotate-6 text-center" style={{ transform: "rotate(-8deg)" }}>
        <p className="font-mono text-micro tracking-widest text-ink-2">XIAMEN</p>
        <p className="font-mono text-sm font-semibold text-ink">2026.06</p>
      </div>
    </DemoCard>
  );
}

function NoteSheetDemoContent() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap gap-10 pt-4">
        <div className="w-full max-w-xs">
          <PaperSheet className="w-full p-4" list tape={{ seed: "demo-notesheet" }} tilt="ccw">
            <p className="font-serif text-lg">Reading notes</p>
            <NoteRow category="paper" date="2026-11-02" href="#/paper/tape-physics" title="The tape physics spec" />
            <NoteRow date="2026-10-18" deck href="#/markdown/deck-demo" title="Deck embeds on paper" />
            <NoteRow date="2026-09-30" href="#/crypto/sealed-demo" locked title="Sealed dossier teardown" />
          </PaperSheet>
        </div>
        <div className="w-full max-w-64">
          <PaperSheet className="w-full p-4" tape={{ corner: "start", seed: "demo-notesheet-2" }} tilt="cw">
            <p className="font-serif text-lg">Bare note</p>
            <p className="mt-2 text-sm text-ink-2">{t("demo.paper.bareNoteBody")}</p>
          </PaperSheet>
        </div>
      </div>
    </DemoCard>
  );
}

const TAPE_SEEDS = ["alpha", "bravo", "charlie", "delta", "echo"];

export function TapePhysicsDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow>
          <div className="flex flex-wrap items-end gap-6 pt-8">
            {TAPE_SEEDS.map((seed) => {
              const physics = tapePhysics(seed);
              const rotate = /rotate\((-?[\d.]+)deg\)/.exec(physics.transform ?? "")?.[1] ?? "0";
              return (
                <div className="relative border-line border-b bg-surface-2/30 p-4" key={seed}>
                  <Tape className="w-20" seed={seed} />
                  <p className="mt-3 font-mono text-xs text-ink-3">
                    {seed} · top {physics.top} · {rotate}deg
                  </p>
                </div>
              );
            })}
          </div>
        </DemoRow>
        <p className="text-xs text-ink-3">{t("demo.paper.tapePhysicsNote")}</p>
      </div>
    </DemoCard>
  );
}

export function TapeDemo() {
  return <DemoDoc data={paperTapeDocData} examples={paperTapeExamples} playground={<TapeDemoContent />} />;
}

export function PaperNoteDemo() {
  return <DemoDoc data={paperSheetDocData} examples={paperSheetExamples} playground={<PaperNoteDemoContent />} />;
}

export function NoteSheetDemo() {
  return <DemoDoc data={noteRowDocData} examples={noteRowExamples} playground={<NoteSheetDemoContent />} />;
}
