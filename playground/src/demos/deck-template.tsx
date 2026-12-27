import { Button, IconButton, Segmented } from "@hezhijie0327/zjdesign";
import { cn, META, PAPER_CARD } from "@hezhijie0327/zjdesign/styles";
import { ChevronLeft, ChevronRight, Download, Printer, RotateCcw } from "lucide-react";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { DeckContentPreset } from "../deck/presets.ts";
import { FitStage, SpecPrintSheetList } from "../deck/SpecStage.tsx";
import type { DeckSeedPreset } from "../deck/seed.ts";
import { DECK_SEEDS, DEFAULT_DECK_SEED, seedPhysics } from "../deck/seed.ts";
import { createSlides } from "../deck/slides.ts";
import type { DeckTier } from "../deck/tokens.ts";
import type { SlideSpec } from "../deck/types.ts";
import { useT } from "../lib/i18n.tsx";

interface DeckModel {
  idx: number;
  tier: DeckTier;
  content: DeckContentPreset;
  seed: DeckSeedPreset;
}

const DEFAULT_MODEL: DeckModel = { idx: 0, tier: "light", content: "brand", seed: DEFAULT_DECK_SEED as DeckSeedPreset };

const tierScopeClass = (tier: DeckTier): string =>
  tier === "light" ? "theme-light" : tier === "dark" ? "dark" : "dark black";

const pad2 = (n: number): string => String(n).padStart(2, "0");

const ThumbnailCard = memo(function ThumbnailCard({
  slide,
  index,
  tier,
  active,
  onSelect,
}: {
  slide: SlideSpec;
  index: number;
  tier: DeckTier;
  active: boolean;
  onSelect: (index: number) => void;
}) {
  const handleClick = useCallback(() => onSelect(index), [onSelect, index]);
  return (
    <Button
      variant="bare"
      aria-pressed={active}
      data-layout-thumb={slide.layout}
      onClick={handleClick}
      className={cn(
        "group block w-full overflow-hidden rounded-card border bg-surface p-0 text-start transition-shadow dur-fast hover:shadow-pop",
        active ? "border-accent-strong ring-1 ring-accent-strong" : "border-line",
      )}
    >
      <div className={tierScopeClass(tier)} style={{ backgroundColor: "var(--bg)" }}>
        <FitStage slide={slide} />
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-line px-3 py-2">
        <span className="truncate font-mono text-xs text-ink-2">{`${pad2(index + 1)} · ${slide.kind}`}</span>
        <span className="shrink-0 font-mono text-xs text-ink-3">{slide.layout}</span>
      </div>
    </Button>
  );
});

// Golden Matter brand presentation template (#brand/deck-template). One φ-grid
// Workbench keeps the large live stage AND the 14-layout contact sheet visible
// together (no navigation away), with content preset / material tier / seed
// preset controls in Inspector. Preview, native print and PPTX all read the
// exact same createSlides() output for the current model.
export function DeckTemplateDemo() {
  const { t } = useT();
  const [model, setModel] = useState<DeckModel>(DEFAULT_MODEL);
  const hoverRef = useRef(false);
  const [busy, setBusy] = useState(false);
  const printSourceRef = useRef<HTMLDivElement>(null);
  const printDisposeRef = useRef<(() => void) | null>(null);

  useEffect(
    () => () => {
      printDisposeRef.current?.();
      printDisposeRef.current = null;
    },
    [],
  );

  // Resolved slides from the single model — shared by stage, gallery and print.
  const slides = useMemo(() => createSlides({ content: model.content, seed: model.seed }), [model.content, model.seed]);
  const safeIdx = Math.min(model.idx, slides.length - 1);
  const slide = slides[safeIdx] ?? slides[0];
  const physics = useMemo(() => seedPhysics(model.seed), [model.seed]);

  const selectLayout = useCallback((idx: number) => {
    setModel((prev) => ({ ...prev, idx }));
  }, []);

  const stepBy = useCallback(
    (delta: number) => {
      setModel((prev) => ({
        ...prev,
        idx: (prev.idx + delta + slides.length) % slides.length,
      }));
    },
    [slides.length],
  );

  // Arrow-key paging when hovering the stage OR when stage/thumbnail focus is in
  // the deck (after a thumbnail click). App's route arrows are separately scoped
  // away via deckOwnsArrowKey; useHotkeys may have called preventDefault on the
  // skipped route binding already, so do not gate on e.defaultPrevented here.
  useEffect(() => {
    const inZone = (node: EventTarget | null) =>
      node instanceof Element && node.closest("[data-deck-stage-box], [data-layout-thumb]") !== null;
    const onKey = (e: KeyboardEvent) => {
      if (e.isComposing) return;
      if (e.target instanceof HTMLElement && e.target.closest("input, textarea, select, [contenteditable='true']")) {
        return;
      }
      const targetInZone = inZone(e.target);
      const activeInZone = inZone(document.activeElement);
      const focusOnOtherControl =
        !targetInZone &&
        e.target instanceof Element &&
        e.target.closest("button, input, select, textarea, [role='radio'], [role='tab']") !== null;
      const ownsKeys = !focusOnOtherControl && (hoverRef.current || targetInZone || activeInZone);
      if (!ownsKeys) return;
      const spaceOnControl =
        e.key === " " &&
        ((e.target instanceof Element && e.target.closest("button, [role='radio']") !== null) ||
          (document.activeElement instanceof Element &&
            document.activeElement.closest("button, [role='radio']") !== null));
      if (e.key === "ArrowRight" || (e.key === " " && !spaceOnControl)) {
        e.preventDefault();
        stepBy(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepBy(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [stepBy]);

  const download = async () => {
    setBusy(true);
    try {
      const { downloadDeckPptx } = await import("../lib/deckPptx.ts");
      await downloadDeckPptx({ tier: model.tier, content: model.content, seed: model.seed });
    } finally {
      setBusy(false);
    }
  };

  const printPaper = async () => {
    const source = printSourceRef.current;
    if (!source) return;
    const { printDocument } = await import("@hezhijie0327/zjdesign/print");
    printDisposeRef.current?.();
    printDisposeRef.current = printDocument({
      brand: "ZJDesign",
      title: `ZJDesign-${model.content}`,
      source,
      sources: [],
      paper: "deck",
      wordmark: false,
      closeLabel: t("brand.deckTemplate.closePrint"),
    });
  };

  const codeText = useMemo(
    () =>
      [
        "// playground/src/deck/slides.ts — one spec, three outputs",
        'import { createSlides } from "../deck/slides.ts";',
        'import { downloadDeckPptx } from "../lib/deckPptx.ts";',
        "",
        `const slides = createSlides({ content: "${model.content}", seed: "${model.seed}" });`,
        `// <FitStage slide={slides[${safeIdx}]} /> // ${slides.length} slides, current: ${slide?.layout ?? "COVER"}`,
        `await downloadDeckPptx({ tier: "${model.tier}", content: "${model.content}", seed: "${model.seed}" });`,
      ].join("\n"),
    [model.content, model.seed, model.tier, slides.length, safeIdx, slide?.layout],
  );

  if (!slide) return null;

  return (
    <div
      data-workbench=""
      data-deck-workbench=""
      data-tier={model.tier}
      data-content={model.content}
      data-seed={model.seed}
      className="min-w-0"
    >
      <div className="grid min-w-0 grid-cols-1 items-start gap-[var(--card-gap)] xl:grid-cols-[var(--phi-fr)_1fr]">
        {/* Main column: live stage + speaker notes + always-on contact sheet */}
        <div className="min-w-0 space-y-5">
          <div className={cn(PAPER_CARD, "overflow-hidden border border-line")}>
            <div
              data-workbench-chrome=""
              className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3"
            >
              <div className="flex min-w-0 flex-wrap items-center gap-2.5">
                <span className={META}>{t("workbench.stageLabel")}</span>
                <span className="truncate font-mono text-xs font-medium text-ink">
                  {`${pad2(safeIdx + 1)} · ${slide.kind} · ${slide.layout}`}
                </span>
                <span className="rounded-full bg-surface-2 px-2 py-0.5 font-mono text-xs text-ink-3">
                  {slide.archetype}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <IconButton label={t("brand.deckTemplate.prev")} onClick={() => stepBy(-1)} size="sm">
                  <ChevronLeft aria-hidden="true" className="size-4" />
                </IconButton>
                <span className="min-w-14 text-center font-mono text-xs text-ink-2 tabular-nums">
                  {`${pad2(safeIdx + 1)} / ${pad2(slides.length)}`}
                </span>
                <IconButton label={t("brand.deckTemplate.next")} onClick={() => stepBy(1)} size="sm">
                  <ChevronRight aria-hidden="true" className="size-4" />
                </IconButton>
              </div>
            </div>

            <div className="bg-bg p-3 sm:p-5">
              <div data-workbench-stage="" className="min-w-0">
                <div
                  role="group"
                  aria-label={t("demoTitle.brand.deckTemplate")}
                  data-deck-stage-box={slide.layout}
                  className={tierScopeClass(model.tier)}
                  onMouseEnter={(e) => {
                    hoverRef.current = true;
                    e.currentTarget.setAttribute("data-deck-hover", "");
                  }}
                  onMouseLeave={(e) => {
                    hoverRef.current = false;
                    e.currentTarget.removeAttribute("data-deck-hover");
                  }}
                >
                  <div className="overflow-hidden rounded-card border border-line shadow-card">
                    <FitStage slide={slide} />
                  </div>
                </div>
              </div>
            </div>

            <div
              data-workbench-chrome=""
              className="space-y-1.5 border-t border-line px-4 py-3 text-xs leading-relaxed text-ink-3"
            >
              <p className="font-medium text-ink-2">
                {`${t("brand.deckTemplate.speakerNotes")}: `}
                <span className="font-normal text-ink-2">{slide.notes}</span>
              </p>
              <p className="font-mono">{t("brand.deckTemplate.hint")}</p>
            </div>
          </div>

          {/* All 14 layouts rendered directly below the stage — no navigation away */}
          <div data-workbench-gallery="" className="space-y-3">
            <p className={META}>{t("brand.deckTemplate.galleryLabel")}</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {slides.map((s, i) => (
                <ThumbnailCard
                  key={s.layout}
                  slide={s}
                  index={i}
                  tier={model.tier}
                  active={i === safeIdx}
                  onSelect={selectLayout}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Inspector chrome */}
        <div data-workbench-chrome="" className="min-w-0 space-y-4 xl:sticky xl:top-32">
          <div className={cn(PAPER_CARD, "space-y-5 border border-line p-4 sm:p-5")}>
            <div className="flex items-center justify-between gap-2">
              <span className="font-serif text-base font-semibold text-ink">{t("workbench.inspectorLabel")}</span>
              <Button
                variant="outline"
                size="xs"
                onClick={() => setModel(DEFAULT_MODEL)}
                disabled={JSON.stringify(model) === JSON.stringify(DEFAULT_MODEL)}
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
                {t("workbench.reset")}
              </Button>
            </div>

            <div className="space-y-2" data-control="content">
              <p className={META}>{t("brand.deckTemplate.contentGroup")}</p>
              <Segmented
                label={t("brand.deckTemplate.contentGroup")}
                className="max-w-full flex-wrap rounded-menu"
                size="sm"
                value={model.content}
                onChange={(value) => {
                  if (value === "brand" || value === "launch" || value === "review") {
                    setModel((prev) => ({ ...prev, content: value, idx: 0 }));
                  }
                }}
                options={[
                  { value: "brand", label: t("brand.deckTemplate.contentBrand") },
                  { value: "launch", label: t("brand.deckTemplate.contentLaunch") },
                  { value: "review", label: t("brand.deckTemplate.contentReview") },
                ]}
              />
            </div>

            <div className="space-y-2" data-control="tier">
              <p className={META}>{t("brand.deckTemplate.tierGroup")}</p>
              <Segmented
                label={t("brand.deckTemplate.tierGroup")}
                className="max-w-full flex-wrap rounded-menu"
                size="sm"
                value={model.tier}
                onChange={(value) => {
                  if (value === "light" || value === "dark" || value === "black") {
                    setModel((prev) => ({ ...prev, tier: value }));
                  }
                }}
                options={[
                  { value: "light", label: t("brand.deckTemplate.light") },
                  { value: "dark", label: t("brand.deckTemplate.dark") },
                  { value: "black", label: t("brand.deckTemplate.black") },
                ]}
              />
            </div>

            <div className="space-y-2" data-control="seed">
              <p className={META}>{t("brand.deckTemplate.seedGroup")}</p>
              <Segmented
                label={t("brand.deckTemplate.seedGroup")}
                className="max-w-full flex-wrap rounded-menu"
                size="sm"
                value={model.seed}
                onChange={(value) => {
                  if ((DECK_SEEDS as readonly string[]).includes(value)) {
                    setModel((prev) => ({ ...prev, seed: value as DeckSeedPreset }));
                  }
                }}
                options={[
                  { value: "golden-matter", label: t("brand.deckTemplate.seedA") },
                  { value: "raking-light", label: t("brand.deckTemplate.seedB") },
                  { value: "archive-desk", label: t("brand.deckTemplate.seedC") },
                ]}
              />
              <p className="font-mono text-xs text-ink-3">
                {`${t("brand.deckTemplate.seedPhysicsLabel")}: tape ${physics.tapeRotate}° · postmark ${physics.postmarkRotate}° · seed "${model.seed}"`}
              </p>
            </div>

            <div className="space-y-2 border-t border-line pt-4">
              <Button
                variant="primary"
                className="w-full justify-center"
                disabled={busy}
                data-export-pptx=""
                onClick={() => {
                  void download();
                }}
              >
                <Download aria-hidden="true" className="size-4" />
                {busy ? t("brand.deckTemplate.exporting") : t("brand.deckTemplate.download")}
              </Button>
              <Button
                variant="outline"
                className="w-full justify-center"
                data-print-deck=""
                onClick={() => {
                  void printPaper();
                }}
              >
                <Printer aria-hidden="true" className="size-4" />
                {t("brand.deckTemplate.print")}
              </Button>
              <p className="text-xs leading-relaxed text-ink-3">{t("brand.deckTemplate.exportNote")}</p>
              <p className="text-xs leading-relaxed text-ink-3">{t("brand.deckTemplate.printNote")}</p>
            </div>

            <div className="space-y-2 border-t border-line pt-4">
              <p className={META}>{t("brand.deckTemplate.contentGroup")} · TS</p>
              <pre className="m-0 overflow-x-auto rounded-card border border-line bg-code-bg p-3 font-mono text-xs leading-relaxed text-ink">
                {codeText}
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Native browser print source (portal straight to body so @page rules apply cleanly). */}
      {typeof document !== "undefined"
        ? createPortal(
            <div className="zj-spec-native-print" data-spec-deck-portal="">
              <div ref={printSourceRef}>
                <SpecPrintSheetList slides={slides} />
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
