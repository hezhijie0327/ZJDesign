import { FAMILY_GLYPHS, FamilyMark, Wordmark } from "@hezhijie0327/zjdesign/brand";
import { ScrollTo } from "@hezhijie0327/zjdesign/layout";
import { Moon, Sun, SunMoon } from "lucide-react";

import { useT } from "../lib/i18n.tsx";

/** Brand tier: the FamilyMark golden frame, the serif wordmark, the
 *  tri-state theme glyphs and the scroll-jump pair. */
export function BrandSection() {
  const { t } = useT();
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

      <section className="flex items-center justify-center rounded-2xl border border-line bg-surface p-6">
        <ScrollTo direction="bottom" label="Jump to bottom" />
      </section>

      <section className="xl:col-span-2">
        <h3 className="mb-4 text-sm font-semibold text-ink">Family favicons</h3>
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
