// UI copy dictionaries: EN (lib/i18n/en.ts, composed from ./i18n/en/*.ts) is the
// baseline; ZH (./zh.ts + ./zh/*.ts) is type-checked against every StringKey.
// Three preference states — system (follow the browser language) / en / zh —
// persisted in localStorage ("zj-design-lang"), the family i18n contract.

import { LocaleProvider } from "@hezhijie0327/zjdesign/i18n";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { StringKey } from "./i18n/en.ts";
import { EN } from "./i18n/en.ts";
import { ZH } from "./i18n/zh.ts";

type Translate = (key: StringKey, params?: Record<string, string | number>) => string;

export type LangPref = "system" | "en" | "zh";
export type Lang = "en" | "zh";

const LANG_KEY = "zj-design-lang";

const CATALOGS: Record<Lang, Record<StringKey, string>> = { en: EN, zh: ZH };

export function readLangPref(): LangPref {
  try {
    const stored = localStorage.getItem(LANG_KEY);
    if (stored === "en" || stored === "zh" || stored === "system") {
      return stored;
    }
  } catch {
    // storage unavailable (private mode etc.) — decide by the browser language
  }
  return "system";
}

export function storeLangPref(pref: LangPref): void {
  try {
    localStorage.setItem(LANG_KEY, pref);
  } catch {
    // silent degradation: still effective for this session
  }
}

export function resolveLang(pref: LangPref): Lang {
  if (pref !== "system") return pref;
  return navigator.language?.toLowerCase().startsWith("zh") ? "zh" : "en";
}

const NEXT_PREF: Record<LangPref, LangPref> = { system: "en", en: "zh", zh: "system" };

export interface I18n {
  /** the raw preference (system / en / zh) */
  pref: LangPref;
  /** the resolved UI language */
  lang: Lang;
  t: Translate;
  /** set a specific preference and persist it */
  setPref: (next: LangPref) => void;
  /** advance the preference cycle and persist it */
  cycle: () => void;
}

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [pref, setPrefState] = useState<LangPref>(readLangPref);
  const lang = resolveLang(pref);

  const setPref = useCallback((next: LangPref) => {
    storeLangPref(next);
    setPrefState(next);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [lang]);

  const value = useMemo<I18n>(
    () => ({
      pref,
      lang,
      t: (key, params) => {
        let text: string = CATALOGS[lang][key] ?? EN[key] ?? key;
        if (params) {
          for (const [name, value] of Object.entries(params)) {
            text = text.replaceAll(`{${name}}`, String(value));
          }
        }
        return text;
      },
      setPref,
      cycle: () => setPref(NEXT_PREF[pref]),
    }),
    [pref, lang, setPref],
  );
  return (
    <LocaleProvider locale={lang === "zh" ? "zh-CN" : "en"} syncDocumentLang={false}>
      <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
    </LocaleProvider>
  );
}

/** The family translate hook — same call shape as every family app. */
export function useT(): I18n {
  const i18n = useContext(I18nContext);
  if (!i18n) {
    throw new Error("useT requires <I18nProvider> (playground/src/lib/i18n.tsx)");
  }
  return i18n;
}
