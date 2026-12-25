import { BackToTop, Footer, NavBar, PageFrame } from "@hezhijie0327/zjdesign/layout";
import { cn, GRID_PHI, HERO, SECTION_DETAIL } from "@hezhijie0327/zjdesign/styles";
import { ChevronUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useT } from "../lib/i18n.tsx";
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

export function BackToTopDemo() {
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

export function FooterDemo() {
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

/** The family page frame, live: the readout names the viewport tier off the
 *  breakpoint ladder and reports the width --frame-measure resolves to, so
 *  resizing the playground window walks the whole ladder (320px … 4K). The
 *  probe is an invisible absolutely-positioned box at the frame's own width:
 *  it may exceed the demo card without clipping, and it is what gets measured. */
export function FrameDemo() {
  const { t } = useT();
  const probe = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState(0);
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    const measure = () => {
      setViewport(window.innerWidth);
      setFrame(probe.current?.getBoundingClientRect().width ?? 0);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  // the frame never exceeds the viewport: the share caps at 100%
  const share = viewport > 0 ? Math.min(100, (frame / viewport) * 100) : 0;
  return (
    <DemoCard>
      <div className="relative space-y-4">
        <div aria-hidden="true" className="invisible absolute h-0 w-[var(--frame-measure)]" ref={probe} />
        <div aria-hidden="true" className="flex flex-wrap gap-1.5">
          {LADDER.map(({ lit, tier }) => (
            <span className={cn("rounded-full bg-surface-2 px-2.5 py-1 font-mono text-xs text-ink-3", lit)} key={tier}>
              {tier}
            </span>
          ))}
        </div>
        {/* the frame's share of the viewport, to scale */}
        <div aria-hidden="true" className="h-6 border border-line bg-surface-2">
          <div className="mx-auto h-full bg-accent-strong/70" style={{ width: `${share}%` }} />
        </div>
        <p className="font-mono text-xs text-ink-3">
          {viewport}px · {Math.round(frame)}px · {Math.round(share)}%
        </p>
        <p className="text-xs text-ink-3">{t("layout.frameNote")}</p>
        <div className="overflow-hidden rounded-lg border border-line/60">
          <NavBar actions={<span className="px-4 font-mono text-xs text-ink-3">actions</span>}>
            <span className="font-serif text-sm font-semibold">Frame</span>
          </NavBar>
          <PageFrame width="reading">
            <div className={cn(SECTION_DETAIL, "py-6")}>
              <p className="text-sm text-ink-2">
                SECTION: shares the NavBar&apos;s exact MEASURE left/right edge on every viewport; the bar above reports
                the opt-in wide FRAME measure.
              </p>
            </div>
          </PageFrame>
        </div>
      </div>
    </DemoCard>
  );
}

export function ChassisDemo() {
  const { t } = useT();
  return (
    <DemoCard className="space-y-6">
      <p className="text-xs text-ink-3">{t("layout.chassisNote")}</p>
      {/* the chassis, scaled into a preview box: rail on the phi-squared split, sticky, collapsing below lg */}
      <div className="overflow-hidden rounded-xl border border-line">
        <div className="border-b border-line/70 bg-surface-2/60 px-4 py-2 font-mono text-xs text-ink-3">
          AppShell (header + footer + back-to-top + mobile sheet)
        </div>
        <PageFrame
          aside={
            <div className="space-y-1.5 py-2">
              {["Getting started", "Tokens", "Components", "Patterns", "Release"].map((item) => (
                <p className="rounded-lg px-2 py-1 text-control text-ink-2 hover:bg-surface-2" key={item}>
                  {item}
                </p>
              ))}
            </div>
          }
          width="reading"
        >
          <div className="space-y-4 py-2">
            <div
              className={cn(
                HERO,
                "grid place-items-center rounded-xl border border-dashed border-accent-strong/50 bg-accent-soft/30 p-6 text-center",
              )}
            >
              <div>
                <p className="font-mono text-xs text-accent">--band-phi = 61.8dvh</p>
                <p className="mt-1 font-serif text-lg text-ink">HERO: the golden section of the first viewport</p>
              </div>
            </div>
            <div className={GRID_PHI}>
              <div className="rounded-xl border border-line bg-surface-2/40 p-5">
                <p className="font-mono text-xs text-ink-3">1.618fr</p>
                <p className="mt-1 text-sm text-ink-2">
                  GRID_PHI: the heavier column first — feature + detail, hero + panel.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-surface-2/40 p-5">
                <p className="font-mono text-xs text-ink-3">1fr</p>
                <p className="mt-1 text-sm text-ink-2">38.2%: the quiet companion.</p>
              </div>
            </div>
          </div>
        </PageFrame>
      </div>
      <DemoRow label="Usage">
        <CodeSnippet
          code={[
            'import { AppShell, PageFrame } from "@hezhijie0327/zjdesign/layout";',
            "",
            "<AppShell actions={chrome} brand={<Wordmark>ZJ</Wordmark>} footer menu={navTree}>",
            '  <PageFrame aside={rail} width="reading">{page}</PageFrame>',
            "</AppShell>;",
          ].join("\n")}
        />
      </DemoRow>
    </DemoCard>
  );
}
