import { FAMILY_GLYPHS, FamilyMark, OgCard, Wordmark } from "@hezhijie0327/zjdesign/brand";
import { BackToTop } from "@hezhijie0327/zjdesign/layout";
import { cn, META } from "@hezhijie0327/zjdesign/styles";
import { ChevronDown, Moon, Sun, SunMoon } from "lucide-react";
import { useEffect, useRef } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard } from "./shared.tsx";

export function WordmarkDemo() {
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-10">
        <Wordmark className="text-xl">ZJBlog</Wordmark>
        <Wordmark className="text-xl">ZJSearch</Wordmark>
        <Wordmark className="text-2xl">ZJDesign</Wordmark>
      </div>
    </DemoCard>
  );
}

export function FamilyMarkDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-8">
        <div className="text-center">
          <FamilyMark glyph={FAMILY_GLYPHS.blog} label={t("demo.brand.markAria")} size={48} />
          <p className="mt-2 font-mono text-xs text-ink-3">{t("demo.brand.markNote")}</p>
        </div>
      </div>
    </DemoCard>
  );
}

export function ThemeGlyphsDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex items-center gap-4">
        <SunMoon aria-hidden="true" className="theme-icon theme-icon-auto size-5 text-ink" />
        <Sun aria-hidden="true" className="theme-icon theme-icon-light size-5 text-ink" />
        <Moon aria-hidden="true" className="theme-icon theme-icon-dark size-5 text-ink" />
        <span className="font-mono text-xs text-ink-3">{t("header.themeAuto")} → light / dark</span>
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
