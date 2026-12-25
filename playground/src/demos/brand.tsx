import { FAMILY_GLYPHS, FamilyMark, OgCard, Wordmark } from "@hezhijie0327/zjdesign/brand";
import { BackToTop } from "@hezhijie0327/zjdesign/layout";
import { cn, META } from "@hezhijie0327/zjdesign/styles";
import { ChevronDown, Contrast, Moon, Sun, SunMoon } from "lucide-react";
import { useEffect, useRef } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard, DemoRow, VariantGrid } from "./shared.tsx";

export function WordmarkDemo() {
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-10">
        <Wordmark className="text-xl">ZJBlog</Wordmark>
        <Wordmark className="text-xl">ZJSearch</Wordmark>
        <Wordmark className="text-2xl">ZJDesign</Wordmark>
        <Wordmark className="text-3xl">ZJKVM</Wordmark>
        <Wordmark className="text-4xl">ZJStudio</Wordmark>
      </div>
    </DemoCard>
  );
}

const PRODUCT_MARKS = [
  { key: "blog", name: "ZJBlog", glyph: FAMILY_GLYPHS.blog },
  { key: "search", name: "ZJSearch", glyph: FAMILY_GLYPHS.search },
  { key: "kvm", name: "ZJKVM", glyph: FAMILY_GLYPHS.kvm },
  { key: "studio", name: "ZJStudio", glyph: FAMILY_GLYPHS.studio },
  { key: "design", name: "ZJDesign", glyph: FAMILY_GLYPHS.design },
] as const;

export function FamilyMarkDemo() {
  const { t } = useT();
  return (
    <div className="space-y-6">
      <DemoCard>
        <DemoRow label={t("demo.brand.familyMarkSet")}>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {PRODUCT_MARKS.map((mark) => (
              <div
                className="flex flex-col items-center gap-3 rounded-card border border-line bg-paper p-5 text-center shadow-card"
                key={mark.key}
              >
                <FamilyMark
                  glyph={mark.glyph}
                  label={`${mark.name} mark`}
                  size={52}
                  strokeWidth={mark.key === "studio" ? 10 : 13}
                />
                <div>
                  <Wordmark className="text-base">{mark.name}</Wordmark>
                  <p className={cn(META, "mt-1")}>{mark.key}</p>
                </div>
              </div>
            ))}
          </div>
        </DemoRow>
      </DemoCard>
      <DemoCard>
        <DemoRow label={t("demo.brand.familyMarkVariants")}>
          <VariantGrid
            items={[
              { caption: "size 32 · stroke 13", node: <FamilyMark glyph={FAMILY_GLYPHS.design} size={32} /> },
              { caption: "hideDot · glyph only", node: <FamilyMark glyph={FAMILY_GLYPHS.blog} size={56} hideDot /> },
              {
                caption: "strokeWidth 10 · studio",
                node: <FamilyMark glyph={FAMILY_GLYPHS.studio} size={56} strokeWidth={10} />,
              },
            ]}
          />
        </DemoRow>
      </DemoCard>
    </div>
  );
}

export function ThemeGlyphsDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-4">
        <SunMoon aria-hidden="true" className="theme-icon theme-icon-auto size-5 text-ink" />
        <Sun aria-hidden="true" className="theme-icon theme-icon-light size-5 text-ink" />
        <Moon aria-hidden="true" className="theme-icon theme-icon-dark size-5 text-ink" />
        <Contrast aria-hidden="true" className="theme-icon theme-icon-black size-5 text-ink" />
        <span className="font-mono text-xs text-ink-3">
          {t("header.themeAuto")} / {t("header.themeLight")} / {t("header.themeDark")} / {t("header.themeBlack")}
        </span>
      </div>
    </DemoCard>
  );
}

export function ScrollToDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-9 rotate-180 place-items-center rounded-full border border-line bg-surface shadow-pop"
          >
            <ChevronDown className="size-4" />
          </span>
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-full border border-line bg-surface shadow-pop"
          >
            <ChevronDown className="size-4" />
          </span>
        </div>
        <p className="text-xs text-ink-3">{t("brand.jumpNote")}</p>
      </div>
      {/* the live pair: appears at the viewport corners once the page scrolls */}
      <BackToTop direction="bottom" label={t("brand.jumpBottom")} />
    </DemoCard>
  );
}

export function FaviconsDemo() {
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center justify-center gap-8">
        {[
          ["blog", "ZJBlog"],
          ["search", "ZJSearch"],
          ["kvm", "ZJKVM"],
          ["studio", "ZJStudio"],
          ["design", "ZJDesign"],
        ].map(([product, name]) => (
          <figure className="text-center" key={product}>
            <img alt={`${name} favicon`} className="mx-auto" height={64} src={`/favicons/${product}.svg`} width={64} />
            <figcaption className={cn("mt-2 font-serif text-xs text-ink-2", META)}>{name}</figcaption>
          </figure>
        ))}
      </div>
    </DemoCard>
  );
}

export function OgCardDemo() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) {
      return;
    }
    const sync = () => {
      canvas.style.setProperty("--og-scale", String(wrap.clientWidth / 1200));
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  return (
    <DemoCard>
      <div className="overflow-hidden rounded-xl border border-line bg-bg">
        <div className="relative aspect-[1200/630] w-full overflow-hidden" ref={wrapRef}>
          <div
            className="origin-top-left"
            ref={canvasRef}
            style={{ transform: "scale(var(--og-scale, 0.5))", width: 1200, height: 630 }}
          >
            <OgCard
              author="ZHIJIE HE"
              forceLight={false}
              host="www.zhijie.online"
              kicker="WELCOME TO MY CORNER OF THE WEB"
              motto="Stay Hungry, Stay Foolish."
              title="ZJDesign"
            />
          </div>
        </div>
      </div>
    </DemoCard>
  );
}
