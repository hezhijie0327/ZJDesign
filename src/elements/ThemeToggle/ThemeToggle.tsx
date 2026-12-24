import { Check, Contrast, Languages, Moon, Sun, SunMoon } from "lucide-react";
import { useRef, useState } from "react";

import { IconButton } from "../../atoms/IconButton/index.ts";
import { type ThemeStorage, type ThemeStyle, useTheme } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { cn, MENU_ROW } from "../../styles/index.ts";
import { Popover } from "../Popover/index.ts";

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

/** The family theme toggle: single click advances the four-step preference
 *  loop (`auto → light → dark → black`, or custom `order`) via `useTheme().cycle`.
 *  Trigger icon + accessible label reflect the current preference; `storage`
 *  adapts persistence (localStorage default or host cookie adapter). */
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

export interface LanguageToggleProps {
  label?: string;
  /** Direct click handler (cycle mode — default when `options` is omitted) */
  onClick?: () => void;
  /** Optional explicit language choices: renders a glass `MENU`/`MENU_ROW` popover */
  options?: readonly { value: string; label: string }[];
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

/** The family language toggle: a Languages `IconButton`. With `onClick`
 *  (and no `options`) it cycles locales on click; with `options` it opens a
 *  strong-glass `Popover` (`MENU`/`MENU_ROW`) of language choices. */
export function LanguageToggle({ label, onClick, options, value, onValueChange, className }: LanguageToggleProps) {
  const t = useZjT();
  const text = label ?? t("nav.language");
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  if (options && options.length > 0) {
    return (
      <>
        <IconButton
          ref={triggerRef}
          label={text}
          expanded={open}
          aria-haspopup="menu"
          className={className}
          onClick={() => setOpen((v) => !v)}
        >
          <Languages aria-hidden="true" className="size-4" />
        </IconButton>
        <Popover align="end" anchorRef={triggerRef} onClose={() => setOpen(false)} open={open} variant="strong">
          <div role="menu" aria-label={text} className="w-40">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                role="menuitemradio"
                aria-checked={option.value === value}
                className={cn(MENU_ROW, "justify-between gap-2")}
                onClick={() => {
                  onValueChange?.(option.value);
                  setOpen(false);
                }}
              >
                <span className="truncate">{option.label}</span>
                {option.value === value ? <Check aria-hidden="true" className="size-4 shrink-0 text-accent" /> : null}
              </button>
            ))}
          </div>
        </Popover>
      </>
    );
  }

  return (
    <IconButton label={text} className={className} onClick={onClick}>
      <Languages aria-hidden="true" className="size-4" />
    </IconButton>
  );
}
