import { Contrast, Moon, Sun, SunMoon } from "lucide-react";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import type { ThemeStorage, ThemeStyle } from "../../hooks/theme.ts";
import { useTheme } from "../../hooks/useTheme.ts";
import { useZjT } from "../../i18n/context.tsx";

export interface ThemeToggleProps {
  /** Accessible labels per preference (defaults to package i18n catalog) */
  labels?: Partial<Record<ThemeStyle, string>>;
  /** Cycle order on click (auto → light → dark → black by default) */
  order?: ThemeStyle[];
  /** Persisted preference storage; defaults to localStorage — server-rendered
   *  apps pass the cookie adapter (cookieThemeStorage) to keep the first
   *  paint contract */
  storage?: ThemeStorage;
  /** Trigger icon set: "tri" shows the four preference glyphs swapped by CSS
   *  (behaviors.css, correct from pre-paint); "dynamic" renders the active
   *  glyph from state. */
  variant?: "tri" | "dynamic";
  className?: string;
}

export function ThemeToggle({ labels, order, storage, variant = "tri", className }: ThemeToggleProps) {
  const { style, cycle } = useTheme({ storage, order });
  const t = useZjT();
  const defaults: Record<ThemeStyle, string> = {
    auto: t("theme.auto"),
    light: t("theme.light"),
    dark: t("theme.dark"),
    black: t("theme.black"),
  };
  const label = labels?.[style] ?? defaults[style] ?? labels?.auto ?? defaults.auto;

  return (
    <IconButton label={label} onClick={cycle} className={className}>
      {variant === "dynamic" ? (
        (() => {
          const Icon = style === "black" ? Contrast : style === "dark" ? Moon : style === "light" ? Sun : SunMoon;
          return <Icon aria-hidden="true" className="size-4" />;
        })()
      ) : (
        <>
          <SunMoon aria-hidden="true" className="theme-icon theme-icon-auto size-4" />
          <Sun aria-hidden="true" className="theme-icon theme-icon-light size-4" />
          <Moon aria-hidden="true" className="theme-icon theme-icon-dark size-4" />
          <Contrast aria-hidden="true" className="theme-icon theme-icon-black size-4" />
        </>
      )}
    </IconButton>
  );
}
