import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ZjStringKey } from "./en.ts";
import { ZJ_EN } from "./en.ts";
import { ZJ_ZH_CN } from "./zh-CN.ts";

/** Family locales shipped with ZJDesign's built-in component catalog. */
export type ZjLocale = "zh-CN" | "en";

export const ZJ_CATALOGS: Record<ZjLocale, Record<ZjStringKey, string>> = {
  en: ZJ_EN,
  "zh-CN": ZJ_ZH_CN,
};

export type Translator<K extends string> = (key: K, params?: Record<string, string | number>) => string;

const DEFAULT_STORAGE_KEY = "zj-locale";

/** Normalize any BCP-47 tag onto the shipped family locales (`zh*` → `"zh-CN"`, else `"en"`). */
export function normalizeLocale(locale: string): ZjLocale {
  return locale.toLowerCase().startsWith("zh") ? "zh-CN" : "en";
}

/** Read stored preference, falling back to browser primary language and finally `"zh-CN"` (SSR-safe). */
export function readLocalePreference(storageKey = DEFAULT_STORAGE_KEY): ZjLocale {
  if (typeof window === "undefined") {
    return "zh-CN";
  }
  try {
    const stored = window.localStorage.getItem(storageKey);
    if (stored === "en" || stored === "zh-CN") {
      return stored;
    }
  } catch {
    // storage unavailable (private mode etc.)
  }
  const primary = navigator.language ?? navigator.languages?.[0];
  return primary ? normalizeLocale(primary) : "zh-CN";
}

export function storeLocalePreference(locale: ZjLocale, storageKey = DEFAULT_STORAGE_KEY): void {
  try {
    window.localStorage.setItem(storageKey, locale);
  } catch {
    // silent degradation when storage is unavailable
  }
}

/** Build a pure context-free translator factory over any app's wordbooks. */
export function createTranslator<K extends string>(
  catalogs: Record<ZjLocale, Partial<Record<K, string>>>,
  baseline: Record<K, string>,
): (locale: string) => Translator<K> {
  return (locale: string) => {
    const catalog = catalogs[normalizeLocale(locale)] ?? baseline;
    return (key, params) => {
      let text: string = catalog[key] ?? baseline[key] ?? key;
      if (params) {
        for (const [name, value] of Object.entries(params)) {
          text = text.replaceAll(`{${name}}`, String(value));
        }
      }
      return text;
    };
  };
}

/** Context-free translator for ZJDesign's built-in component catalog. */
export const translateZj = createTranslator<ZjStringKey>(ZJ_CATALOGS, ZJ_EN);

export interface ZjLocaleContextValue {
  locale: ZjLocale;
  setLocale: (next: ZjLocale) => void;
  toggleLocale: () => void;
}

const LocaleContext = createContext<ZjLocaleContextValue>({
  locale: "en",
  setLocale: () => {},
  toggleLocale: () => {},
});

export interface LocaleProviderProps {
  /** Controlled locale; omit to let `LocaleProvider` manage persistence via `localStorage`. */
  locale?: ZjLocale;
  /** SSR / initial render locale before client preference hydration (defaults to `"zh-CN"`). */
  initialLocale?: ZjLocale;
  /** Called whenever the locale switches (controlled or uncontrolled). */
  onLocaleChange?: (next: ZjLocale) => void;
  /** Persist preference in `localStorage` under this key (defaults to `"zj-locale"`; pass `false` to disable). */
  storageKey?: string | false;
  /** Keep `<html lang>` synced with the active locale (defaults to `true`). */
  syncDocumentLang?: boolean;
  children: ReactNode;
}

/** Shared locale provider powering all ZJDesign components' default labels
 *  and any host app's own domain wordbooks. */
export function LocaleProvider({
  locale: controlledLocale,
  initialLocale = "zh-CN",
  onLocaleChange,
  storageKey = DEFAULT_STORAGE_KEY,
  syncDocumentLang = true,
  children,
}: LocaleProviderProps) {
  const isControlled = controlledLocale !== undefined;
  const [internalLocale, setInternalLocale] = useState<ZjLocale>(initialLocale);
  const locale = isControlled ? controlledLocale : internalLocale;

  useEffect(() => {
    if (isControlled || storageKey === false) {
      return;
    }
    const stored = readLocalePreference(storageKey);
    if (syncDocumentLang) {
      document.documentElement.lang = stored === "en" ? "en" : "zh";
    }
    setInternalLocale((current) => (stored === current ? current : stored));
  }, [isControlled, storageKey, syncDocumentLang]);

  useEffect(() => {
    if (syncDocumentLang && typeof document !== "undefined") {
      document.documentElement.lang = locale === "en" ? "en" : "zh";
    }
  }, [locale, syncDocumentLang]);

  const setLocale = useCallback(
    (next: ZjLocale) => {
      if (!isControlled) {
        if (storageKey !== false) {
          storeLocalePreference(next, storageKey);
        }
        setInternalLocale(next);
      }
      onLocaleChange?.(next);
    },
    [isControlled, storageKey, onLocaleChange],
  );

  const toggleLocale = useCallback(() => {
    setLocale(locale === "zh-CN" ? "en" : "zh-CN");
  }, [locale, setLocale]);

  const value = useMemo(() => ({ locale, setLocale, toggleLocale }), [locale, setLocale, toggleLocale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

/** Active family locale + switcher from the nearest `LocaleProvider`. */
export function useZjLocale(): ZjLocaleContextValue {
  return useContext(LocaleContext);
}

/** Translator bound to the nearest `LocaleProvider` for ZJDesign's built-in component catalog. */
/** The AiTranslate adapter: the ONE place a strict-key translator widens
 *  into the AI domain's free-key face — components inside src may not cast
 *  through `as unknown as` (the host-boundary cast stays host-side).
 *  Translator is contravariant in its key, so any `Translator<K>` widens
 *  through the `never` key. */
export function asAiTranslate(t: Translator<never>): (key: string, params?: Record<string, string | number>) => string {
  return (key, params) => t(key as never, params);
}

export function useZjT(): Translator<ZjStringKey> {
  const { locale } = useZjLocale();
  return useMemo(() => translateZj(locale), [locale]);
}
