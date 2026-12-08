import { BTN_OUTLINE, BTN_PRIMARY } from "@hezhijie0327/zjdesign/styles";
import { ChevronLeft, ChevronRight, Download, LayoutGrid } from "lucide-react";
import { useEffect, useState } from "react";
import { FitStage } from "../deck/SpecStage.tsx";
import { SLIDES } from "../deck/slides.ts";
import { useT } from "../lib/i18n.tsx";
import { DemoCard } from "./shared.tsx";

// The family presentation template (#brand/deck-template). The 14 slides are
// React-rendered from the spec in src/deck/ (the single edit point); the
// .pptx download is generated client-side from the same spec via
// lib/deckPptx.ts — preview and export can never drift apart.
export function DeckTemplateDemo() {
  const { t } = useT();
  const [idx, setIdx] = useState(0);
  const [grid, setGrid] = useState(false);
  const [busy, setBusy] = useState(false);
  const [hover, setHover] = useState(false);
  const download = async () => {
    setBusy(true);
    try {
      const { downloadDeckPptx } = await import("../lib/deckPptx.ts");
      await downloadDeckPptx();
    } finally {
      setBusy(false);
    }
  };
  // arrow-key paging while the pointer is over the viewer — no focus juggling,
  // no global hijack: the listener only exists while hovering
  useEffect(() => {
    if (!hover) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        setIdx((i) => (i + 1) % SLIDES.length);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hover]);
  const slide = SLIDES[idx] ?? SLIDES[0];
  if (!slide) return null;
  return (
    <DemoCard>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-3">
            14 layouts · 1920×1080 · zero-webfont
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className={BTN_PRIMARY}
              disabled={busy}
              onClick={() => {
                void download();
              }}
            >
              <Download aria-hidden="true" className="size-4" />
              {busy ? t("brand.deckTemplate.exporting") : t("brand.deckTemplate.download")}
            </button>
            <button
              type="button"
              className={BTN_OUTLINE}
              onClick={() => {
                setGrid(!grid);
              }}
            >
              <LayoutGrid aria-hidden="true" className="size-4" />
              {t("brand.deckTemplate.grid")}
            </button>
          </div>
        </div>
        {grid ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.layout}
                type="button"
                onClick={() => {
                  setIdx(i);
                  setGrid(false);
                }}
                className={`overflow-hidden rounded-xl border bg-surface text-start transition-shadow hover:shadow-pop ${i === idx ? "border-gold" : "border-line"}`}
              >
                <FitStage slide={slide} index={i} total={SLIDES.length} />
                <p className="px-3 py-2 font-mono text-xs text-ink-3">{`${String(i + 1).padStart(2, "0")} · ${slide.kind}`}</p>
              </button>
            ))}
          </div>
        ) : (
          <div
            role="group"
            aria-label={t("demoTitle.brand.deckTemplate")}
            className="overflow-hidden rounded-xl border border-line bg-surface shadow-card"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            <FitStage slide={slide} index={idx} total={SLIDES.length} />
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={t("brand.deckTemplate.prev")}
              className="inline-flex size-9 items-center justify-center rounded-full border border-line text-ink-2 hover:bg-surface-2"
              onClick={() => {
                setIdx((idx - 1 + SLIDES.length) % SLIDES.length);
              }}
            >
              <ChevronLeft aria-hidden="true" className="size-4" />
            </button>
            <span className="font-mono text-sm text-ink-2">{`${String(idx + 1).padStart(2, "0")} / ${String(SLIDES.length).padStart(2, "0")}`}</span>
            <button
              type="button"
              aria-label={t("brand.deckTemplate.next")}
              className="inline-flex size-9 items-center justify-center rounded-full border border-line text-ink-2 hover:bg-surface-2"
              onClick={() => {
                setIdx((idx + 1) % SLIDES.length);
              }}
            >
              <ChevronRight aria-hidden="true" className="size-4" />
            </button>
          </div>
          <p className="font-mono text-xs text-ink-3">{t("brand.deckTemplate.hint")}</p>
        </div>
      </div>
    </DemoCard>
  );
}
