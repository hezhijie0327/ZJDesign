import { Button, PaperSheet, Switch } from "@hezhijie0327/zjdesign";
import { NoteRow, Tape, tapePhysics } from "@hezhijie0327/zjdesign/paper";
import { cn, GHOST_TEXT, GLASS, META } from "@hezhijie0327/zjdesign/styles";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

export function TapeDemo() {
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

export function PaperNoteDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="max-w-sm pt-4">
        <PaperSheet className="p-5" tape={{ className: "w-20", corner: "center", seed: "demo-note" }} tilt="ccw">
          <p className="font-serif text-lg font-semibold tracking-editorial text-ink">{t("paper.noteTitle")}</p>
          <p className={META}>{t("paper.noteMeta")}</p>
        </PaperSheet>
      </div>
    </DemoCard>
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

export function NoteSheetDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap gap-10 pt-4">
        <PaperSheet className="w-80 p-4" list tape={{ seed: "demo-notesheet" }} tilt="ccw">
          <p className="font-serif text-lg">Reading notes</p>
          <NoteRow category="paper" date="2026-11-02" href="#/paper/" title="The tape physics spec" />
          <NoteRow date="2026-10-18" deck href="#/paper/" title="Deck embeds on paper" />
          <NoteRow date="2026-09-30" href="#/paper/" locked title="Sealed dossier teardown" />
        </PaperSheet>
        <PaperSheet className="w-64 p-4" tape={{ corner: "start", seed: "demo-notesheet-2" }} tilt="cw">
          <p className="font-serif text-lg">Bare note</p>
          <p className="mt-2 text-sm text-ink-2">{t("demo.paper.bareNoteBody")}</p>
        </PaperSheet>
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
