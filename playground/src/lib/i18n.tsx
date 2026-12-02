// UI copy dictionaries: EN (lib/i18n/en.ts) is the baseline; other locales fall
// back to the EN key by key. Three preference states — system (follow the
// browser language) / en / zh — cycled by the header toggle and persisted in
// localStorage ("zj-design-lang"), the family i18n contract.

import { LocaleProvider } from "@hezhijie0327/zjdesign/i18n";
import { createContext, type ReactNode, useContext, useMemo, useState } from "react";
import { EN, type StringKey } from "./i18n/en.ts";
import { ZH } from "./i18n/zh.ts";

type Translate = (key: StringKey) => string;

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
  /** advance the preference cycle and persist it */
  cycle: () => void;
}

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [pref, setPref] = useState<LangPref>(readLangPref);
  const lang = resolveLang(pref);
  const value = useMemo<I18n>(
    () => ({
      pref,
      lang,
      t: (key) => CATALOGS[lang][key] ?? EN[key],
      cycle: () => {
        const next = NEXT_PREF[pref];
        storeLangPref(next);
        setPref(next);
      },
    }),
    [pref, lang],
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
