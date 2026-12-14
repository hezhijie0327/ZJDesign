import { NoteRow, NoteSheet, Tape, tapePhysics } from "@hezhijie0327/zjdesign/paper";
import { cn, GHOST_TEXT, META } from "@hezhijie0327/zjdesign/styles";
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

export function MaterialsDemo() {
  const { t } = useT();
  return (
    <DemoCard className="space-y-6">
      <p className="text-xs text-ink-3">{t("paper.materialsNote")}</p>
      <div className="grid gap-4 sm:grid-cols-3">
        <figure className="flex flex-col items-center gap-3 rounded-xl border border-line/60 p-5">
          <div className="paper-note--blank flex min-h-24 w-full items-center justify-center rounded p-3 text-center [clip-path:none]">
            <span className="font-serif text-sm">{t("paper.materialPaper")}</span>
          </div>
          <figcaption className="font-mono text-xs text-ink-3">paper — content</figcaption>
        </figure>
        <figure className="flex flex-col items-center gap-3 rounded-xl border border-glass-line bg-glass p-5 backdrop-blur-md">
          <div className="flex min-h-24 items-center justify-center">
            <span className="font-serif text-sm">{t("paper.materialGlass")}</span>
          </div>
          <figcaption className="font-mono text-xs text-ink-3">glass — floating chrome</figcaption>
        </figure>
        <figure className="flex flex-col items-center gap-3 rounded-xl border border-line/60 p-5">
          <div className="flex min-h-24 items-center justify-center">
            <button
              className="inline-flex h-10 items-center rounded-full bg-accent-strong px-5 text-sm font-semibold text-accent-contrast transition-all active:scale-[0.97] hover:bg-accent-strong-hover"
              type="button"
            >
              {t("paper.materialInk")}
            </button>
          </div>
          <figcaption className="font-mono text-xs text-ink-3">ink — the stamp</figcaption>
        </figure>
      </div>
    </DemoCard>
  );
}

export function PaperNoteDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="paper-note relative max-w-sm p-4" style={{ transform: "rotate(-0.35deg)" }}>
        <Tape className="w-20 opacity-80" corner="center" seed="demo-note" />
        <p className="font-serif text-lg">{t("paper.noteTitle")}</p>
        <p className={META}>{t("paper.noteMeta")}</p>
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
    <DemoCard className="relative overflow-hidden">
      <span aria-hidden="true" className={cn(GHOST_TEXT, "-bottom-4 -right-2 text-[6rem]")}>
        {t("brand.ghost")}
      </span>
    </DemoCard>
  );
}

export function MarkerStripDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <p className="text-xl">
        <span className="relative inline-block">
          <span aria-hidden="true" className="marker-strip absolute inset-x-0 bottom-0.5 top-1/2 bg-accent-soft/80" />
          <span className="relative font-semibold">{t("demo.paper.markerText")}</span>
        </span>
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
        <p className="font-mono text-[10px] tracking-widest text-ink-2">XIAMEN</p>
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
        <NoteSheet className="w-80 p-4" list tape={{ seed: "demo-notesheet" }} tilt="ccw">
          <p className="font-serif text-lg">Reading notes</p>
          <NoteRow category="paper" date="2026-11-02" href="#/paper/" title="The tape physics spec" />
          <NoteRow date="2026-10-18" deck href="#/paper/" title="Deck embeds on paper" />
          <NoteRow date="2026-09-30" href="#/paper/" locked title="Sealed dossier teardown" />
        </NoteSheet>
        <NoteSheet className="w-64 p-4" tape={{ corner: "start", seed: "demo-notesheet-2" }} tilt="cw">
          <p className="font-serif text-lg">Bare note</p>
          <p className="mt-2 text-sm text-ink-2">{t("demo.paper.bareNoteBody")}</p>
        </NoteSheet>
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
