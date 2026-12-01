import { FAMILY_GLYPHS, FamilyMark, Wordmark } from "@hezhijie0327/zjdesign/brand";
import { ScrollTo } from "@hezhijie0327/zjdesign/layout";
import { Lightbox } from "@hezhijie0327/zjdesign/media";
import { Moon, Sun, SunMoon } from "lucide-react";
import { useState } from "react";

import { useT } from "../lib/i18n.tsx";

/** Brand tier: the FamilyMark golden frame, the serif wordmark, the
 *  tri-state theme glyphs, the scroll-jump pair, the family favicon suite
 *  (served from the package's favicons/) and the lightbox. */
export function BrandSection() {
  const { t } = useT();
  const [lightbox, setLightbox] = useState(false);
  return (
    <div className="grid gap-6 xl:grid-cols-2">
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

      <section className="flex flex-wrap items-center justify-center gap-6 rounded-2xl border border-line bg-surface p-6">
        <ScrollTo direction="top" label={t("brand.jumpTop")} threshold={100} />
        <ScrollTo direction="bottom" label={t("brand.jumpBottom")} threshold={100} />
      </section>

      <section className="flex items-center justify-center rounded-2xl border border-line bg-surface p-6">
        <figure className="photo-frame w-44">
          <button
            aria-label={t("brand.lightbox")}
            className="block cursor-zoom-in"
            onClick={() => {
              setLightbox(true);
            }}
            type="button"
          >
            <img alt="Demo" height={220} src="/media/paper-photo.webp" width={320} />
          </button>
          <figcaption className="mt-2 text-center font-serif text-xs text-ink-2">moments · 01</figcaption>
        </figure>
        <Lightbox label={t("brand.lightbox")} onClose={() => setLightbox(false)} open={lightbox}>
          <img alt="Demo" className="max-h-[85dvh] rounded-xl" src="/media/paper-photo.webp" />
        </Lightbox>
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
