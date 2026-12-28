import { Badge, Button } from "@hezhijie0327/zjdesign";
import { BackToTop, Footer, NavBar, PageFrame, PageNavDock, type TocItem } from "@hezhijie0327/zjdesign/layout";
import {
  CARD_FLAT,
  cn,
  EYEBROW,
  FRAME,
  GRID_PHI,
  HERO,
  MEASURE,
  META,
  MONITOR_WELL,
} from "@hezhijie0327/zjdesign/styles";
import { ChevronUp, Compass, Gauge, Layers } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { backToTopDocData, chassisDocData, footerDocData, pageFrameDocData } from "./docs/layoutDocData.ts";
import { footerExamples, pageFrameExamples } from "./docs/layoutExamples.tsx";
import { CodeSnippet, DemoCard, DemoRow } from "./shared.tsx";

/** The ladder floor by floor. A chip lights once the viewport reaches its
 *  breakpoint, so the last lit chip names the current tier — the class names
 *  stay literal (Tailwind scans source text; a template-built variant never
 *  generates), which is also what makes the demo exercise every named tier
 *  the tokens declare. */
const LADDER = [
  { lit: "xs:bg-accent-strong xs:text-accent-contrast", tier: "xs" },
  { lit: "sm:bg-accent-strong sm:text-accent-contrast", tier: "sm" },
  { lit: "md:bg-accent-strong md:text-accent-contrast", tier: "md" },
  { lit: "lg:bg-accent-strong lg:text-accent-contrast", tier: "lg" },
  { lit: "xl:bg-accent-strong xl:text-accent-contrast", tier: "xl" },
  { lit: "2xl:bg-accent-strong 2xl:text-accent-contrast", tier: "2xl" },
  { lit: "3xl:bg-accent-strong 3xl:text-accent-contrast", tier: "3xl" },
  { lit: "4xl:bg-accent-strong 4xl:text-accent-contrast", tier: "4xl" },
] as const;

function BackToTopDemoContent() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-col items-center gap-3">
        <span
          aria-hidden="true"
          className="grid size-9 place-items-center rounded-full border border-line bg-surface shadow-pop"
        >
          <ChevronUp className="size-4" />
        </span>
        <p className="text-xs text-ink-3">{t("layout.backToTopNote")}</p>
      </div>
      {/* the live button: floats at the viewport corner once the page scrolls past the fold */}
      <BackToTop label={t("layout.backToTop")} />
    </DemoCard>
  );
}

function FooterDemoContent() {
  return (
    <DemoCard>
      <div className="space-y-4">
        {/* the default band: © {year} Zhijie Online, no props needed */}
        <div className="overflow-hidden rounded-lg border border-line/60">
          <Footer />
        </div>
        {/* a custom holder rides the same band */}
        <div className="overflow-hidden rounded-lg border border-line/60">
          <Footer copyright="ZJDesign" />
        </div>
      </div>
    </DemoCard>
  );
}

function TocSpecimen({ label, items }: { label: string; items: string[] }) {
  return (
    <nav aria-label={label}>
      <p className={cn(EYEBROW, "mb-3")}>{label}</p>
      <ul className="space-y-1 border-l border-line">
        {items.map((item, i) => (
          <li key={item}>
            <a
              className={cn(
                "-ml-px block border-l py-1 pl-4 text-sm transition-colors",
                i === 0
                  ? "border-accent font-medium text-accent"
                  : "border-transparent text-ink-3 hover:border-line hover:text-ink",
              )}
              href={`#preview-${i}`}
              onClick={(event) => event.preventDefault()}
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** The family page frame, live: `position: fixed` probes resolve MEASURE's inner
 *  track and `--frame-measure` without ever affecting scrollWidth. The boxed
 *  shell then proves NavBar, PageFrame's end rail and Footer share exact content
 *  edges (Δ = 0px), and `width` buttons switch real reading/wide/full tracks. */
function FrameDemoContent() {
  const { t } = useT();
  const shellRef = useRef<HTMLDivElement>(null);
  const measureProbeRef = useRef<HTMLDivElement>(null);
  const frameProbeRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const footerBodyRef = useRef<HTMLDivElement>(null);
  const [widthMode, setWidthMode] = useState<"reading" | "wide" | "full">("reading");
  const [m, setM] = useState({
    viewport: 0,
    measureInner: 0,
    frameTrack: 0,
    edgeDelta: 0,
    mainW: 0,
  });

  useEffect(() => {
    const measure = () => {
      const mp = measureProbeRef.current;
      const fp = frameProbeRef.current;
      if (!mp || !fp) return;
      const viewport = window.innerWidth;
      const measureCs = getComputedStyle(mp);
      const frameCs = getComputedStyle(fp);
      const measureInner =
        mp.getBoundingClientRect().width -
        Number.parseFloat(measureCs.paddingLeft) -
        Number.parseFloat(measureCs.paddingRight);
      // FRAME itself is measured (w-full = viewport on a fixed box, capped by
      // max-w-[var(--frame-measure)]), minus its own px-4 gutters.
      const frameTrack =
        fp.getBoundingClientRect().width -
        Number.parseFloat(frameCs.paddingLeft) -
        Number.parseFloat(frameCs.paddingRight);

      const navInner = shellRef.current?.querySelector<HTMLElement>("[data-zj-bar] > div");
      const footerInner = footerBodyRef.current?.parentElement ?? null;
      const railOuter = railRef.current?.parentElement?.parentElement ?? null;
      const nr = navInner?.getBoundingClientRect();
      const fr = footerInner?.getBoundingClientRect();
      const rr = railOuter?.getBoundingClientRect();
      const navCs = navInner ? getComputedStyle(navInner) : null;
      const footerCs = footerInner ? getComputedStyle(footerInner) : null;
      const railVisible = Boolean(railOuter && getComputedStyle(railOuter).display !== "none");
      const navContentLeft = nr && navCs ? nr.left + Number.parseFloat(navCs.paddingLeft) : 0;
      const footerContentLeft = fr && footerCs ? fr.left + Number.parseFloat(footerCs.paddingLeft) : 0;
      const footerContentRight = fr && footerCs ? fr.right - Number.parseFloat(footerCs.paddingRight) : 0;
      const edgeDelta = Math.max(
        nr && fr && navCs && footerCs ? Math.abs(navContentLeft - footerContentLeft) : 0,
        rr && fr && footerCs && railVisible ? Math.abs(rr.right - footerContentRight) : 0,
      );
      setM({
        viewport,
        measureInner,
        frameTrack,
        edgeDelta: Math.round(edgeDelta * 10) / 10,
        mainW: bodyRef.current?.parentElement?.getBoundingClientRect().width ?? 0,
      });
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (shellRef.current) ro?.observe(shellRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const measureShare = m.viewport > 0 ? Math.min(100, (m.measureInner / m.viewport) * 100) : 0;
  const frameShare = m.viewport > 0 ? Math.min(100, (m.frameTrack / m.viewport) * 100) : 0;

  return (
    <div className="min-w-0 space-y-6">
      {/* Fixed probes never widen document.scrollWidth; visibility:hidden avoids paint. */}
      <div
        aria-hidden="true"
        className={cn(MEASURE, "invisible pointer-events-none fixed left-0 top-0 h-0")}
        ref={measureProbeRef}
      />
      <div
        aria-hidden="true"
        className={cn(FRAME, "invisible pointer-events-none fixed left-0 top-0 h-0")}
        ref={frameProbeRef}
      />
      <DemoCard className="space-y-4">
        <div aria-hidden="true" className="flex flex-wrap gap-1.5">
          {LADDER.map(({ lit, tier }) => (
            <span className={cn("rounded-full bg-surface-2 px-2.5 py-1 font-mono text-xs text-ink-3", lit)} key={tier}>
              {tier}
            </span>
          ))}
        </div>
        <div className="space-y-2 rounded-field border border-line bg-surface-2/40 p-3">
          <div className="h-4 w-full overflow-hidden rounded-sm bg-surface-2">
            <div className="mx-auto h-full bg-accent-strong/60" style={{ width: `${measureShare}%` }} />
          </div>
          <p className={META}>{t("layout.measureTrackLabel")}</p>
          <div className="h-4 w-full overflow-hidden rounded-sm bg-surface-2">
            <div className="mx-auto h-full bg-accent/50" style={{ width: `${frameShare}%` }} />
          </div>
          <p className={META}>{t("layout.frameTrackLabel")}</p>
          <p className="font-mono text-xs text-ink-3">
            {Math.round(m.viewport)}px · MEASURE {Math.round(m.measureInner)}px · FRAME {Math.round(m.frameTrack)}px
          </p>
        </div>
        <p className="text-xs text-ink-3">{t("layout.frameNote")}</p>
      </DemoCard>

      <section className="min-w-0 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className={META}>{t("layout.edgeAligned")}</p>
          <div aria-label="PageFrame width" className="flex flex-wrap items-center gap-1.5" role="group">
            {(["reading", "wide", "full"] as const).map((w) => (
              <Button
                className="h-8 px-3 font-mono text-xs"
                key={w}
                onClick={() => setWidthMode(w)}
                variant={widthMode === w ? "primary" : "outline"}
              >
                {w}
              </Button>
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-card border border-line bg-bg" ref={shellRef}>
          <NavBar actions={<Badge variant="outline">{widthMode}</Badge>}>
            <span className="font-serif text-sm font-semibold text-ink">PageFrame</span>
          </NavBar>
          <PageFrame
            aside={
              <div ref={railRef}>
                <TocSpecimen
                  items={[t("layout.tocItemIntro"), t("layout.tocItemMeasure"), t("layout.tocItemRhythm")]}
                  label={t("layout.railLabel")}
                />
              </div>
            }
            asideSide="end"
            width={widthMode}
          >
            <div className="min-w-0" ref={bodyRef}>
              <article className="prose max-w-none">
                <h2>{t("layout.intentEditorialTitle")}</h2>
                <p>{t("layout.editorialBody1")}</p>
                <h3>{t("layout.tocItemMeasure")}</h3>
                <p>{t("layout.editorialBody2")}</p>
              </article>
            </div>
          </PageFrame>
          <Footer copyright="ZJDesign">
            <div className="font-mono text-xs text-ink-3" ref={footerBodyRef}>
              {t("layout.footerTrackLabel")}
            </div>
          </Footer>
        </div>
        <p className="font-mono text-xs text-ink-3">
          {t("layout.mainTrackLabel")}: {Math.round(m.mainW)}px · Δedge {m.edgeDelta.toFixed(1)}px
        </p>
      </section>
    </div>
  );
}

/** Golden-section inline artwork: viewBox is 1618.034 × 1000 so `aspect-phi` +
 *  `h-auto w-full` render the exact source ratio with zero crop or stretch. */
function PhiArtwork() {
  return (
    <svg
      aria-label="Golden section composition"
      className="aspect-phi h-auto w-full rounded-field border border-line"
      role="img"
      viewBox="0 0 1618.034 1000"
    >
      <rect fill="var(--paper)" height="1000" width="1618.034" />
      <rect fill="var(--accent-soft)" height="1000" width="1000" />
      <rect fill="var(--accent-strong)" height="618" width="1000" y="382" />
      <rect fill="var(--surface)" height="382" width="618.034" x="1000" />
      <rect fill="var(--surface-2)" height="618" width="382" x="1000" y="382" />
      <g fill="none" stroke="var(--line)" strokeWidth="2">
        <line x1="1000" x2="1000" y1="0" y2="1000" />
        <line x1="0" x2="1618.034" y1="382" y2="382" />
      </g>
      <text fill="var(--ink)" fontFamily="Georgia, serif" fontSize="92" x="96" y="170">
        Warm paper
      </text>
      <text fill="var(--ink-2)" fontFamily="Georgia, serif" fontSize="46" x="96" y="250">
        ink · amber gold · φ
      </text>
      <g stroke="var(--ink-3)" strokeOpacity="0.45" strokeWidth="6">
        <line x1="1080" x2="1520" y1="112" y2="112" />
        <line x1="1080" x2="1440" y1="168" y2="168" />
        <line x1="1080" x2="1500" y1="224" y2="224" />
        <line x1="1080" x2="1460" y1="280" y2="280" />
      </g>
      <circle cx="808" cy="760" fill="none" r="104" stroke="var(--ink)" strokeOpacity="0.55" strokeWidth="5" />
    </svg>
  );
}

/** The chassis: the surrounding playground page IS the live AppShell. Below,
 *  the three approved layout intents are composed from existing primitives
 *  with no parallel layout API:
 *  - Editorial: bounded reading measure + end-docked TOC rail (PageFrame / Reader)
 *  - Showcase: real HERO statement band + GRID_PHI composition preserving media ratio
 *  - Instrument: viewport / media-aspect-driven tool stage on a full or explicit frame track */
function ChassisDemoContent() {
  const { t } = useT();
  const [overlayOn, setOverlayOn] = useState(true);
  const [dockBox, setDockBox] = useState<HTMLDivElement | null>(null);
  const dockToc = useMemo<TocItem[]>(
    () => [
      { id: "chassis-dock-a", text: t("layout.tocItemIntro"), depth: 2 },
      { id: "chassis-dock-b", text: t("layout.tocItemMeasure"), depth: 2 },
      { id: "chassis-dock-c", text: t("layout.tocItemRhythm"), depth: 2 },
    ],
    [t],
  );

  return (
    <div className="min-w-0 space-y-10">
      <p className="text-xs text-ink-3">{t("layout.chassisNote")}</p>

      {/* 1. Editorial — reading + TOC, rails on 4px tracks, never forced to 61.8/38.2 */}
      <section className="min-w-0 space-y-2">
        <p className={cn(EYEBROW, "text-accent")}>{t("layout.intentEditorialLabel")}</p>
        <div className="rounded-card border border-line bg-surface paper-optics shadow-card">
          <PageFrame
            aside={
              <TocSpecimen
                items={[t("layout.tocItemIntro"), t("layout.tocItemMeasure"), t("layout.tocItemRhythm")]}
                label={t("layout.railLabel")}
              />
            }
            asideSide="end"
            className="py-6 sm:py-8"
            mainClassName="max-w-[72ch]"
            width="reading"
          >
            <article className="prose max-w-none">
              <h2 className="mt-0!">{t("layout.editorialTitle")}</h2>
              <p>{t("layout.editorialBody1")}</p>
              <p>{t("layout.editorialBody2")}</p>
            </article>
          </PageFrame>
        </div>
        <p className="text-xs text-ink-3">{t("layout.intentEditorialDesc")}</p>
        {/* the unified PageNavDock capsule over an inner scroll track (TOC + top/bottom) */}
        <div className="relative h-48 overflow-hidden rounded-field border border-line bg-bg">
          <div className="h-full overflow-y-auto p-4" ref={setDockBox}>
            {dockToc.map((item) => (
              <div className="mb-16 last:mb-0" key={item.id}>
                <p className="font-medium text-ink text-sm" id={item.id}>
                  {item.text}
                </p>
                <p className="mt-2 text-xs text-ink-3">{t("layout.editorialBody1")}</p>
              </div>
            ))}
          </div>
          {dockBox ? <PageNavDock position="absolute" scroller={dockBox} style={{ bottom: 12 }} toc={dockToc} /> : null}
        </div>
      </section>

      {/* 2. Showcase — real HERO first-viewport statement band + GRID_PHI with aspect-true media */}
      <section className="min-w-0 space-y-4">
        <p className={cn(EYEBROW, "text-accent")}>{t("layout.intentShowcaseLabel")}</p>
        <div className="rounded-card border border-line bg-paper paper-optics shadow-card">
          <div className={cn(HERO, "flex flex-col justify-center gap-6 p-6 sm:p-10")}>
            <div className="max-w-2xl space-y-4">
              <p className={EYEBROW}>ZJStudio · Paper workspace</p>
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink text-pretty sm:text-5xl">
                {t("layout.showcaseHeroTitle")}
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-ink-2">{t("layout.showcaseHeroLead")}</p>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary">{t("layout.showcasePrimaryCta")}</Button>
                <Button variant="outline">{t("layout.showcaseSecondaryCta")}</Button>
              </div>
            </div>
          </div>
        </div>
        <div className={cn(GRID_PHI, "items-start")}>
          <figure className={cn(CARD_FLAT, "m-0 space-y-3 p-3 sm:p-4")}>
            <PhiArtwork />
            <figcaption className="text-sm text-ink-2">{t("layout.showcaseFeatureCaption")}</figcaption>
            <p className="m-0 text-xs text-ink-3">{t("layout.showcaseFeatureBody")}</p>
          </figure>
          <aside className={cn(CARD_FLAT, "space-y-3 p-4")}>
            <div className="flex items-center gap-2">
              <Layers aria-hidden="true" className="size-4 text-accent" />
              <h3 className="m-0 text-sm font-semibold text-ink">{t("layout.showcasePanelTitle")}</h3>
            </div>
            <ul className="m-0 space-y-2 p-0 text-xs text-ink-2">
              <li className="flex items-center justify-between gap-2 border-b border-line/60 pb-2">
                <span>{t("layout.showcaseSpec1")}</span>
                <Badge mono size="xs">
                  1.618 : 1
                </Badge>
              </li>
              <li className="flex items-center justify-between gap-2 border-b border-line/60 pb-2">
                <span>{t("layout.showcaseSpec2")}</span>
                <Badge size="xs">aspect-phi</Badge>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span>{t("layout.showcaseSpec3")}</span>
                <Badge size="xs" tone="accent">
                  GRID_PHI
                </Badge>
              </li>
            </ul>
            <p className="m-0 text-xs text-ink-3">{t("layout.intentShowcaseDesc")}</p>
          </aside>
        </div>
      </section>

      {/* 3. Instrument — viewport/media-driven stage on the full MEASURE track, never HERO/GRID_PHI */}
      <section className="min-w-0 space-y-2">
        <p className={cn(EYEBROW, "text-accent")}>{t("layout.intentInstrumentLabel")}</p>
        <div className="w-full space-y-2 rounded-card border border-line bg-surface p-2 sm:p-3">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1 py-1">
            <div className="flex items-center gap-2">
              <Gauge aria-hidden="true" className="size-4 text-accent" />
              <span className="text-sm font-medium text-ink">{t("layout.instrumentStageTitle")}</span>
              <Badge mono size="xs">
                16:9
              </Badge>
            </div>
            <Button className="h-8 px-3 text-xs" onClick={() => setOverlayOn((v) => !v)} variant="outline">
              <Compass aria-hidden="true" className="size-3.5" />
              {t("layout.instrumentOverlayBtn")}
            </Button>
          </div>
          <div className={cn(MONITOR_WELL, "aspect-video w-full overflow-hidden rounded-field")}>
            <svg aria-hidden="true" className="size-full" viewBox="0 0 1600 900">
              <rect fill="var(--light-shadow)" height="900" opacity="0.55" width="1600" />
              <rect
                fill="none"
                height="420"
                stroke="var(--accent-strong)"
                strokeWidth="3"
                width="680"
                x="460"
                y="240"
              />
              <circle
                cx="800"
                cy="450"
                fill="none"
                r="110"
                stroke="var(--light-specular)"
                strokeOpacity="0.5"
                strokeWidth="2"
              />
              {overlayOn ? (
                <g stroke="var(--light-specular)" strokeOpacity="0.18" strokeWidth="1.5">
                  <line x1="533" x2="533" y1="0" y2="900" />
                  <line x1="1066" x2="1066" y1="0" y2="900" />
                  <line x1="0" x2="1600" y1="300" y2="300" />
                  <line x1="0" x2="1600" y1="600" y2="600" />
                </g>
              ) : null}
            </svg>
          </div>
        </div>
        <p className="text-xs text-ink-3">{t("layout.intentInstrumentDesc")}</p>
      </section>

      <section className="min-w-0">
        <DemoRow label={t("layout.usageLabel")}>
          <CodeSnippet
            code={[
              'import { AppShell, PageFrame, Reader } from "@hezhijie0327/zjdesign/layout";',
              'import { GRID_PHI, HERO } from "@hezhijie0327/zjdesign/styles";',
              "",
              "// Editorial (bounded reading + TOC; Reader caps text at 72ch inside 48rem):",
              '<AppShell brand={brand} menu={nav} footerCopyright="Acme">',
              "  <Reader toc={toc}>{article}</Reader>",
              "</AppShell>",
              "",
              "// Showcase (MEASURE statement band + GRID_PHI media/panel split):",
              '<PageFrame width="full">',
              "  <section className={HERO}>…statement + CTA…</section>",
              "  <div className={GRID_PHI}><figure>…aspect-phi…</figure><aside>…panel…</aside></div>",
              "</PageFrame>",
              "",
              "// Instrument (viewport canvas: AppShell fullBleed or consistent FRAME chrome):",
              "<AppShell fullBleed header={false}>{viewportStage}</AppShell>",
            ].join("\n")}
          />
        </DemoRow>
      </section>
    </div>
  );
}

export function BackToTopDemo() {
  return <DemoDoc data={backToTopDocData} playground={<BackToTopDemoContent />} />;
}

export function FooterDemo() {
  return <DemoDoc data={footerDocData} examples={footerExamples} playground={<FooterDemoContent />} />;
}

export function FrameDemo() {
  return <DemoDoc data={pageFrameDocData} examples={pageFrameExamples} playground={<FrameDemoContent />} />;
}

export function ChassisDemo() {
  return <DemoDoc data={chassisDocData} playground={<ChassisDemoContent />} />;
}
