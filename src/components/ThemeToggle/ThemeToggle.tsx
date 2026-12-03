import { Languages, MonitorCog, Moon, Sun, SunMoon } from "lucide-react";
import { type ThemeStorage, type ThemeStyle, useTheme } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { cn, ICON_BTN } from "../../styles/index.ts";

export interface ThemeToggleProps {
  /** Accessible labels per preference (defaults to package i18n catalog) */
  labels?: Partial<Record<ThemeStyle, string>>;
  /** Cycle order; default follows the useTheme hook (auto → light → dark → black) */
  order?: ThemeStyle[];
  /** Persisted preference storage; defaults to localStorage — server-rendered
   *  apps pass the cookie adapter (cookieThemeStorage) to keep the first
   *  paint contract */
  storage?: ThemeStorage;
  /** Icon set: "tri" shows the four preference glyphs swapped by CSS
   *  (behaviors.css, correct from pre-paint); "dynamic" renders the active
   *  glyph from state. */
  variant?: "tri" | "dynamic";
  className?: string;
}

/** The family theme toggle (ZJBlog design): an ICON_BTN cycling the theme
 *  preference. The tri variant relies on behaviors.css's
 *  [data-theme-mode] .theme-icon rules; the dynamic variant reads state. */
export function ThemeToggle({ labels, order, storage, variant = "tri", className }: ThemeToggleProps) {
  const { style, cycle } = useTheme({ order, storage });
  const t = useZjT();
  const defaults: Record<ThemeStyle, string> = {
    auto: t("theme.auto"),
    light: t("theme.light"),
    dark: t("theme.dark"),
    black: t("theme.black"),
  };
  const label = labels?.[style] ?? defaults[style] ?? labels?.auto ?? defaults.auto;

  if (variant === "dynamic") {
    const Icon = style === "light" ? Sun : style === "auto" ? SunMoon : style === "black" ? MonitorCog : Moon;
    return (
      <button aria-label={label} className={cn(ICON_BTN, className)} onClick={cycle} title={label} type="button">
        <Icon aria-hidden="true" className="size-4" />
      </button>
    );
  }
  return (
    <button aria-label={label} className={cn(ICON_BTN, className)} onClick={cycle} title={label} type="button">
      <SunMoon aria-hidden="true" className="theme-icon theme-icon-auto size-4" />
      <Sun aria-hidden="true" className="theme-icon theme-icon-light size-4" />
      <Moon aria-hidden="true" className="theme-icon theme-icon-dark size-4" />
      <MonitorCog aria-hidden="true" className="theme-icon theme-icon-black size-4" />
    </button>
  );
}

/** The family language toggle (ZJBlog design): one Languages icon cycling
 *  system → en → zh (or any pref order); the label announces the target. */
export function LanguageToggle({
  label,
  onClick,
  className,
}: {
  label?: string;
  onClick: () => void;
  className?: string;
}) {
  const t = useZjT();
  const text = label ?? t("nav.language");
  return (
    <button aria-label={text} className={cn(ICON_BTN, className)} onClick={onClick} title={text} type="button">
      <Languages aria-hidden="true" className="size-4" />
    </button>
  );
}
