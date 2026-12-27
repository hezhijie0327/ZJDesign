// Shell UI copy dictionaries: lean BASE_EN/BASE_ZH catalogs (no docsA–D prose) are
// the eager baseline; full EN/ZH in ./i18n/en.ts + ./zh.ts remain the complete
// StringKey + agent-docs source. Detail-page DemoDoc prose loads per domain via
// DocCatalogProvider below, without Suspense. Language preference states —
// system (follow the browser language) / en / zh — persist in localStorage
// ("zj-design-lang"), the family i18n contract.

import { LocaleProvider } from "@hezhijie0327/zjdesign/i18n";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { BASE_EN } from "./i18n/baseEn.ts";
import { BASE_ZH } from "./i18n/baseZh.ts";
import type { StringKey } from "./i18n/en.ts";

type Translate = (key: StringKey, params?: Record<string, string | number>) => string;
type CatalogMap = Partial<Record<StringKey, string>>;

export type LangPref = "system" | "en" | "zh";
export type Lang = "en" | "zh";
export type DocDomain = "docsA" | "docsB" | "docsC" | "docsD";

const LANG_KEY = "zj-design-lang";

const BASE_CATALOGS: Record<Lang, CatalogMap> = { en: BASE_EN, zh: BASE_ZH };

function formatText(text: string, params?: Record<string, string | number>): string {
  let out = text;
  if (params) {
    for (const [name, value] of Object.entries(params)) {
      out = out.replaceAll(`{${name}}`, String(value));
    }
  }
  return out;
}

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
        const text: string = BASE_CATALOGS[lang][key] ?? BASE_EN[key] ?? key;
        return formatText(text, params);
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

const EN_DOC_LOADERS: Record<DocDomain, () => Promise<CatalogMap>> = {
  docsA: () => import("./i18n/en/docsA.ts").then((m) => m.enDocsA),
  docsB: () => import("./i18n/en/docsB.ts").then((m) => m.enDocsB),
  docsC: () => import("./i18n/en/docsC.ts").then((m) => m.enDocsC),
  docsD: () => import("./i18n/en/docsD.ts").then((m) => m.enDocsD),
};

const ZH_DOC_LOADERS: Record<DocDomain, () => Promise<CatalogMap>> = {
  docsA: () => import("./i18n/zh/docsA.ts").then((m) => m.zhDocsA),
  docsB: () => import("./i18n/zh/docsB.ts").then((m) => m.zhDocsB),
  docsC: () => import("./i18n/zh/docsC.ts").then((m) => m.zhDocsC),
  docsD: () => import("./i18n/zh/docsD.ts").then((m) => m.zhDocsD),
};

const DOC_CACHES: Record<Lang, Partial<Record<DocDomain, CatalogMap>>> = { en: {}, zh: {} };
const DOC_INFLIGHT: Record<Lang, Partial<Record<DocDomain, Promise<CatalogMap>>>> = { en: {}, zh: {} };

function loadDocCatalog(lang: Lang, domain: DocDomain): Promise<CatalogMap> {
  const cached = DOC_CACHES[lang][domain];
  if (cached) return Promise.resolve(cached);
  const pending = DOC_INFLIGHT[lang][domain];
  if (pending) return pending;
  const loader = lang === "en" ? EN_DOC_LOADERS[domain] : ZH_DOC_LOADERS[domain];
  const promise = loader().then(
    (catalog) => {
      DOC_CACHES[lang][domain] = catalog;
      delete DOC_INFLIGHT[lang][domain];
      return catalog;
    },
    (error: unknown) => {
      delete DOC_INFLIGHT[lang][domain];
      throw error;
    },
  );
  DOC_INFLIGHT[lang][domain] = promise;
  return promise;
}

const DOC_DOMAIN_BY_PREFIX: Record<string, DocDomain> = {
  "demo.docsA.": "docsA",
  "demo.docsB.": "docsB",
  "demo.docsC.": "docsC",
  "demo.docsD.": "docsD",
};

/** Collect documentation catalog domains referenced by string keys inside doc data/example keys. */
export function collectDocDomains(...sources: unknown[]): DocDomain[] {
  const found = new Set<DocDomain>();
  const seen = new Set<object>();
  const visit = (value: unknown) => {
    if (typeof value === "string") {
      for (const [prefix, domain] of Object.entries(DOC_DOMAIN_BY_PREFIX)) {
        if (value.startsWith(prefix)) {
          found.add(domain);
          break;
        }
      }
      return;
    }
    if (!value || typeof value !== "object" || seen.has(value)) return;
    seen.add(value);
    if (Array.isArray(value)) {
      for (const item of value) visit(item);
      return;
    }
    for (const item of Object.values(value)) visit(item);
  };
  for (const source of sources) visit(source);
  return [...found].sort();
}

export interface DocCatalogProviderProps {
  /** Documentation domains needed by this subtree (e.g. ["docsA"]). */
  domains: readonly DocDomain[];
  children: ReactNode;
}

/** Route/doc-scoped translator overlay: merges loaded domain dictionaries into the
 *  parent translator. Never suspends — before a domain chunk arrives (or if it
 *  fails to load), base strings and key fallbacks render, then prose hydrates in place. */
export function DocCatalogProvider({ domains, children }: DocCatalogProviderProps) {
  const parent = useT();
  const domainKey = [...new Set(domains)].sort().join(",");
  const domainList = useMemo(() => (domainKey ? (domainKey.split(",") as DocDomain[]) : []), [domainKey]);
  const [version, setVersion] = useState(0);
  const { lang } = parent;

  useEffect(() => {
    const missing = domainList.filter((domain) => !DOC_CACHES[lang][domain]);
    if (missing.length === 0) return;
    let active = true;
    void Promise.all(missing.map((domain) => loadDocCatalog(lang, domain).catch(() => undefined))).then(() => {
      if (active) setVersion((v) => v + 1);
    });
    return () => {
      active = false;
    };
  }, [lang, domainList]);

  const value = useMemo<I18n>(() => {
    // Recompute after async domain imports populate the module-level caches.
    void version;
    const activeCatalog: CatalogMap = {};
    const enCatalog: CatalogMap = {};
    for (const domain of domainList) {
      const activeDict = DOC_CACHES[lang][domain];
      if (activeDict) Object.assign(activeCatalog, activeDict);
      if (lang === "zh") {
        const enDict = DOC_CACHES.en[domain];
        if (enDict) Object.assign(enCatalog, enDict);
      }
    }
    const baseCatalog = BASE_CATALOGS[lang];
    return {
      ...parent,
      t: (key, params) => {
        const text = activeCatalog[key] ?? baseCatalog[key] ?? enCatalog[key] ?? BASE_EN[key];
        return text !== undefined ? formatText(text, params) : parent.t(key, params);
      },
    };
  }, [parent, lang, domainList, version]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** The family translate hook — same call shape as every family app. */
export function useT(): I18n {
  const i18n = useContext(I18nContext);
  if (!i18n) {
    throw new Error("useT requires <I18nProvider> (playground/src/lib/i18n.tsx)");
  }
  return i18n;
}
