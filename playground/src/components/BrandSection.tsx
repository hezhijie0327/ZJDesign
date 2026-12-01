import { Wordmark } from "@hezhijie0327/zjdesign/brand";
import { cn, ICON_BTN } from "@hezhijie0327/zjdesign/styles";
import { Moon, Sun, SunMoon } from "lucide-react";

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
          <SunMoon aria-hidden="true" className="theme-icon theme-icon-auto size-5 text-ink" />
          <Sun aria-hidden="true" className="theme-icon theme-icon-light size-5 text-ink" />
          <Moon aria-hidden="true" className="theme-icon theme-icon-dark size-5 text-ink" />
          <span className={cn("font-mono text-xs text-ink-3")}>{t("header.themeAuto")} → light / dark</span>
        </div>
      </section>
    </div>
  );
}
