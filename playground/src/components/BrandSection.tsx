import { FAMILY_GLYPHS, FamilyMark, Wordmark } from "@hezhijie0327/zjdesign/brand";
import { ScrollTo } from "@hezhijie0327/zjdesign/layout";
import { cn, ICON_BTN } from "@hezhijie0327/zjdesign/styles";

import { useT } from "../lib/i18n.tsx";

/** Wordmark + the theme icon set (three-state glyphs swapped by
 *  html[data-theme-mode] — the family pre-paint pattern). */
export function BrandSection() {
  const { t } = useT();
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <section className={cn(ICON_BTN, "pointer-events-none relative size-auto border border-line bg-surface p-6")}>
        <Wordmark>ZJDesign</Wordmark>
      </section>
      <section className="flex items-center justify-center rounded-2xl border border-line bg-surface p-6">
        <div className="flex items-center gap-4">
          <span className={cn("font-mono text-xs text-ink-3")}>{t("header.themeAuto")} → light / dark</span>
        </div>
      </section>
    </div>
  );
}
