import { FAMILY_GLYPHS, FamilyMark, Wordmark } from "@hezhijie0327/zjdesign/brand";
import { LightboxRoot } from "@hezhijie0327/zjdesign/media";
import { ChevronDown, Moon, Sun, SunMoon } from "lucide-react";

import { useT } from "../lib/i18n.tsx";

/** Brand tier: the FamilyMark golden frame, the serif wordmark, the
 *  tri-state theme glyphs, the scroll-jump pair, the family favicon suite
 *  (served from the package's favicons/) and the lightbox binding (the
 *  photo opens the zoomable viewer straight from its frame). */
export function BrandSection() {
  const { t } = useT();
  return (
    <div className="grid gap-[var(--card-gap)] xl:grid-cols-2">
      <section className="flex items-center justify-center rounded-2xl border border-line bg-surface p-6">
        <FamilyMark glyph={FAMILY_GLYPHS.blog} label="ZJBlog brand mark" size={48} />
      </section>

      <section className="flex items-center justify-center rounded-2xl border border-line bg-surface p-6">
        <Wordmark>ZJDesign</Wordmark>
      </section>

      <section className="flex items-center justify-center rounded-2xl border border-line bg-surface p-6">
        <div className="flex items-center gap-4">
          <SunMoon aria-hidden="true" className="theme-icon theme-icon-auto size-5 text-ink" />
          <Sun aria-hidden="true" className="theme-icon theme-icon-light size-5 text-ink" />
          <Moon aria-hidden="true" className="theme-icon theme-icon-dark size-5 text-ink" />
          <span className="font-mono text-xs text-ink-3">{t("header.themeAuto")} → light / dark</span>
        </div>
      </section>

      <section className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-surface p-6">
        {/* the scroll-jump pair, shown in place: the live buttons are fixed
            overlays (viewport corners once you scroll) — a demo card would
            sit empty until then */}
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
      </section>

      <section className="flex items-center justify-center rounded-2xl border border-line bg-surface p-6">
        {/* the lightbox binding: no per-image wiring — the root delegates
            clicks on any img it contains to the zoomable viewer */}
        <LightboxRoot labels={{ close: t("brand.lightbox") }}>
          <figure className="photo-frame w-44">
            <img alt="Demo" className="cursor-zoom-in" height={220} src="/media/paper-photo.webp" width={320} />
            <figcaption className="mt-2 text-center font-serif text-xs text-ink-2">moments · 01</figcaption>
          </figure>
        </LightboxRoot>
      </section>

      <section className="xl:col-span-2">
        <h3 className="mb-4 text-sm font-semibold text-ink">{t("brand.favicons")}</h3>
        <div className="flex flex-wrap items-center justify-center gap-8 rounded-2xl border border-line bg-surface p-6">
          {[
            ["blog", "ZJBlog"],
            ["search", "ZJSearch"],
            ["kvm", "ZJKVM"],
            ["studio", "ZJStudio"],
            ["design", "ZJDesign"],
          ].map(([product, name]) => (
            <figure className="text-center" key={product}>
              <img
                alt={`${name} favicon`}
                className="mx-auto"
                height={64}
                src={`/favicons/${product}.svg`}
                width={64}
              />
              <figcaption className="mt-2 font-serif text-xs text-ink-2">{name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
