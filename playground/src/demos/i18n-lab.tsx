import {
  Badge,
  Button,
  Citation,
  CopyButton,
  Input,
  LockScreen,
  Modal,
  Pagination,
  PanelHeader,
  SearchBox,
  Switch,
  Tag,
  ThemeToggle,
} from "@hezhijie0327/zjdesign";
import { CodeLanguageSelect } from "@hezhijie0327/zjdesign/editor";
import {
  createTranslator,
  LocaleProvider,
  normalizeLocale,
  translateZj,
  useZjLocale,
  useZjT,
  ZJ_CATALOGS,
  ZJ_EN,
  ZJ_ZH_CN,
  type ZjLocale,
  type ZjStringKey,
} from "@hezhijie0327/zjdesign/i18n";
import { EYEBROW, META } from "@hezhijie0327/zjdesign/styles";
import { Languages, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { SAMPLE_ZH_CART, SAMPLE_ZH_OVERRIDES } from "../lib/i18n/samples.ts";
import { ZH } from "../lib/i18n/zh.ts";
import type { LangPref } from "../lib/i18n.tsx";
import { useT } from "../lib/i18n.tsx";
import { CodeSnippet, DemoCard, DemoRow } from "./shared.tsx";

const KEYS = (Object.keys(ZJ_EN) as ZjStringKey[]).sort((a, b) => a.localeCompare(b));

const PLACEHOLDER_DEFAULTS: Record<string, string | number> = {
  n: 3,
  m: 5,
  s: 12,
  t: "12",
  a: 18,
  b: 24,
  id: 7,
  q: "ZJDesign",
  text: "tokens",
  label: "Label",
  name: "Zhijie",
  names: "Ada, Grace",
  params: "limit, offset",
  activity: "research",
  activityName: "research",
  activity_label: "research",
  activityLabel: "research",
  time: "2m 14s",
  date: "2026-12-25",
  target: "2026-12-31",
  year: 2026,
  month: "December",
  day: 25,
  zodiac: "Horse",
  pre: 12_400,
  post: 3_200,
  rounds: 6,
  tokens: "1.2k",
  files: 4,
  file: "tokens.css",
  model: "glm-4.7-flash",
  provider: "zai",
  reason: "timeout",
  message: "network unreachable",
  count: 4,
  total: 12,
  done: 7,
  current: 2,
  page: 2,
  pages: 8,
  items: 9,
  size: "4.2 MB",
  price: "19",
  unit: "px",
  from: "10 km",
  to: "6.21 mi",
  value: "42",
  key: "Enter",
  shortcut: "Ctrl+K",
  cmd: "pnpm build",
  mode: "fast",
  lang: "zh-CN",
  domain: "github.com",
  host: "github.com",
  url: "https://github.com",
  version: "0.10.0",
  hash: "a1b2c3d",
  branch: "main",
  agent: "explore",
  tool: "search_web",
  server: "fs",
  attempt: 2,
  max: 5,
  retries: 2,
  limit: 10,
  offset: 20,
  index: 1,
  step: 2,
  x: 120,
  y: 240,
  w: 1280,
  h: 760,
};

function sampleParamsFor(...texts: string[]): Record<string, string | number> {
  const params: Record<string, string | number> = { ...PLACEHOLDER_DEFAULTS };
  for (const text of texts) {
    for (const m of text.matchAll(/\{([a-zA-Z0-9_]+)\}/g)) {
      const name = m[1]!;
      if (!(name in params)) params[name] = name;
    }
  }
  return params;
}

/** Pure built-in-label strip: relies on each component's OWN useZjT() defaults. */
function BuiltinLabelStrip() {
  const [query, setQuery] = useState("paper");
  const [page, setPage] = useState(2);
  const [modalOpen, setModalOpen] = useState(false);
  const zjT = useZjT();

  return (
    <div className="space-y-4">
      <PanelHeader
        actions={<Badge tone="accent">{zjT("theme.light")}</Badge>}
        eyebrow="ZJDesign"
        onClose={() => {}}
        title={zjT("nav.mobileNav")}
      />
      <div className="flex flex-wrap items-center gap-3 px-1">
        <CopyButton value="ZJDesign tokens" variant="pill" />
        <Tag accent onClose={() => {}}>
          tokens
        </Tag>
        <span className="inline-flex items-center gap-1 text-sm text-ink-2">
          Source <Citation n={2} onClick={() => {}} />
          <Citation n={9} />
        </span>
        <ThemeToggle />
      </div>
      <SearchBox onChange={setQuery} value={query} />
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => setModalOpen(true)} variant="outline">
          {zjT("search.title")}
        </Button>
        <CodeLanguageSelect label={zjT("editor.codeLanguage")} onValueChange={() => {}} value="ts" />
      </div>
      <Pagination onPageChange={setPage} page={page} pageCount={9} variant="labeled" />
      <Modal label={zjT("search.title")} onClose={() => setModalOpen(false)} open={modalOpen} showClose>
        <div className="p-6 text-sm text-ink-2">{zjT("search.empty")}</div>
      </Modal>
    </div>
  );
}

function LockScreenProbe() {
  const { t } = useT();
  return (
    <div className="space-y-2">
      <LockScreen
        onSubmit={async () => {
          await new Promise((resolve) => setTimeout(resolve, 320));
          return false;
        }}
        seed="i18n-lab"
      />
      <p className="text-xs text-ink-3">{t("demo.i18n.lockHint")}</p>
    </div>
  );
}

function ScopeBadge() {
  const { locale } = useZjLocale();
  return (
    <Badge variant="outline" tone="accent">
      LocaleProvider: {locale}
    </Badge>
  );
}

const HOST_KEYS = ["cart.title", "cart.items", "cart.empty"] as const;
type HostKey = (typeof HOST_KEYS)[number];

const hostBaseline: Record<HostKey, string> = {
  "cart.title": "Your paper basket",
  "cart.items": "{count} items reserved",
  "cart.empty": "Nothing in the basket yet",
};

const hostCatalogs: Record<string, Partial<Record<HostKey, string>>> = {
  en: hostBaseline,
  // cart.empty intentionally omitted -> falls back to hostBaseline
  "zh-CN": SAMPLE_ZH_CART,
};

const translateHost = createTranslator<HostKey>(hostCatalogs, hostBaseline);

function HostOverrideProbe() {
  const { t } = useT();
  const overrideCatalogs: Record<ZjLocale, Partial<Record<ZjStringKey, string>>> = useMemo(
    () => ({
      en: { "copy.idle": "Copy citation", "theme.dark": "Midnight ink" },
      "zh-CN": SAMPLE_ZH_OVERRIDES,
    }),
    [],
  );
  const translateOverride = useMemo(() => createTranslator<ZjStringKey>(overrideCatalogs, ZJ_EN), [overrideCatalogs]);
  return (
    <div className="space-y-3 rounded-card border border-line bg-surface-2/40 p-4">
      <p className={META}>{t("demo.i18n.overrideLabel")}</p>
      <div className="grid grid-cols-1 gap-2 font-mono text-xs sm:grid-cols-2">
        {(["en", "zh-CN"] as const).map((loc) => {
          const tr = translateOverride(loc);
          return (
            <div className="space-y-1 rounded-field bg-surface p-3" key={loc}>
              <p className="text-accent">{loc}</p>
              <p>
                copy.idle → <span className="text-ink">{tr("copy.idle")}</span>
              </p>
              <p>
                theme.dark → <span className="text-ink">{tr("theme.dark")}</span>
              </p>
              <p>
                copy.copied → <span className="text-ink">{tr("copy.copied")}</span>
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function I18nLabDemo() {
  const { t, pref, lang, setPref } = useT();
  const [scopeLocale, setScopeLocale] = useState<ZjLocale>("zh-CN");
  const [query, setQuery] = useState("");
  const [namespace, setNamespace] = useState("all");
  const [fillParams, setFillParams] = useState(true);
  const [page, setPage] = useState(1);
  const [hostTag, setHostTag] = useState("zh-TW");

  const pageSize = 15;
  const namespaces = useMemo(() => {
    const counts = new Map<string, number>();
    for (const k of KEYS) {
      const ns = k.includes(".") ? k.split(".")[0]! : k.startsWith("ai_") ? "ai_" : "other";
      counts.set(ns, (counts.get(ns) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
  }, []);

  const filteredKeys = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KEYS.filter((k) => {
      const ns = k.includes(".") ? k.split(".")[0]! : k.startsWith("ai_") ? "ai_" : "other";
      if (namespace !== "all" && ns !== namespace) return false;
      if (!q) return true;
      return k.toLowerCase().includes(q) || ZJ_EN[k].toLowerCase().includes(q) || ZJ_ZH_CN[k].toLowerCase().includes(q);
    });
  }, [query, namespace]);

  const pageCount = Math.max(1, Math.ceil(filteredKeys.length / pageSize));
  const safePage = Math.min(page, pageCount);
  const visibleKeys = filteredKeys.slice((safePage - 1) * pageSize, safePage * pageSize);
  const differingCount = KEYS.filter((k) => ZJ_EN[k] !== ZJ_ZH_CN[k]).length;
  const pct = ((differingCount / KEYS.length) * 100).toFixed(1);
  const translatedPair = (k: ZjStringKey, loc: ZjLocale) => {
    const base = loc === "en" ? ZJ_EN[k] : ZJ_ZH_CN[k];
    if (!fillParams) return base;
    return translateZj(loc)(k, sampleParamsFor(ZJ_EN[k], ZJ_ZH_CN[k]));
  };

  const normalized = normalizeLocale(hostTag);
  const hostTr = translateHost(hostTag);

  return (
    <div className="space-y-6">
      <DemoCard>
        <DemoRow label={t("demo.i18n.globalTitle")}>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="space-y-3">
              <p className="text-sm text-ink-2">{t("demo.i18n.prefLabel")}</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label={t("demo.i18n.prefLabel")}>
                {(["system", "en", "zh"] as LangPref[]).map((p) => (
                  <Button key={p} onClick={() => setPref(p)} variant={pref === p ? "primary" : "outline"}>
                    {p === "system" ? t("demo.i18n.prefSystem") : p === "en" ? "English" : ZH["ui.langZhShort"]}
                  </Button>
                ))}
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-field bg-surface-2/50 p-3">
                <dt className={META}>{t("demo.i18n.resolvedLabel")}</dt>
                <dd className="mt-1 font-mono text-ink">{lang}</dd>
              </div>
              <div className="rounded-field bg-surface-2/50 p-3">
                <dt className={META}>{t("demo.i18n.htmlLangLabel")}</dt>
                <dd className="mt-1 font-mono text-ink">{document.documentElement.lang}</dd>
              </div>
              <div className="rounded-field bg-surface-2/50 p-3">
                <dt className={META}>{t("demo.i18n.componentLocaleLabel")}</dt>
                <dd className="mt-1 font-mono text-ink">{lang === "zh" ? "zh-CN" : "en"}</dd>
              </div>
              <div className="rounded-field bg-surface-2/50 p-3">
                <dt className={META}>ZJ_CATALOGS</dt>
                <dd className="mt-1 font-mono text-ink">{Object.keys(ZJ_CATALOGS).join(" · ")}</dd>
              </div>
            </dl>
          </div>
        </DemoRow>
      </DemoCard>

      <DemoCard className="space-y-6">
        <DemoRow label={t("demo.i18n.sideBySideTitle")}>
          <p className="mb-4 text-sm text-ink-2">{t("demo.i18n.sideBySideHint")}</p>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {(["en", "zh-CN"] as const).map((loc) => (
              <LocaleProvider key={loc} locale={loc} storageKey={false} syncDocumentLang={false}>
                <div className="rounded-card border border-line bg-bg p-4">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <ScopeBadge />
                    <span className={EYEBROW}>{loc}</span>
                  </div>
                  <BuiltinLabelStrip />
                </div>
              </LocaleProvider>
            ))}
          </div>
        </DemoRow>

        <DemoRow label={t("demo.i18n.interactiveScopeTitle")}>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <div className="flex gap-2" role="group" aria-label={t("demo.i18n.interactiveScopeTitle")}>
              {(["en", "zh-CN"] as const).map((loc) => (
                <Button
                  key={loc}
                  onClick={() => setScopeLocale(loc)}
                  variant={scopeLocale === loc ? "primary" : "outline"}
                >
                  {loc}
                </Button>
              ))}
            </div>
            <LocaleProvider locale={scopeLocale} storageKey={false} syncDocumentLang={false}>
              <ScopeBadge />
            </LocaleProvider>
          </div>
          <LocaleProvider locale={scopeLocale} storageKey={false} syncDocumentLang={false}>
            <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
              <div className="rounded-card border border-line bg-bg p-4">
                <BuiltinLabelStrip />
              </div>
              <LockScreenProbe />
            </div>
          </LocaleProvider>
        </DemoRow>
      </DemoCard>

      <DemoCard className="space-y-5">
        <DemoRow label={t("demo.i18n.catalogTitle")}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <Badge tone="ok" variant="soft">
              {t("demo.i18n.catalogStats", { total: KEYS.length, translated: differingCount, pct })}
            </Badge>
            <Switch checked={fillParams} label={t("demo.i18n.fillParams")} onChange={setFillParams} />
          </div>
          <div className="mb-3 max-w-md">
            <Input
              aria-label={t("demo.i18n.searchPh")}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder={t("demo.i18n.searchPh")}
              prefix={<Search aria-hidden="true" className="size-4" />}
              value={query}
            />
          </div>
          <div className="mb-4 flex flex-wrap gap-1.5">
            <Button
              onClick={() => {
                setNamespace("all");
                setPage(1);
              }}
              variant={namespace === "all" ? "primary" : "ghost"}
              className="h-8 px-3 text-control"
            >
              {t("demo.i18n.allGroups")}
            </Button>
            {namespaces.map(([ns, count]) => (
              <Button
                className="h-8 px-3 font-mono text-control"
                key={ns}
                onClick={() => {
                  setNamespace(ns);
                  setPage(1);
                }}
                variant={namespace === ns ? "primary" : "ghost"}
              >
                {ns} · {count}
              </Button>
            ))}
          </div>

          {visibleKeys.length === 0 ? (
            <p className="py-8 text-center text-sm text-ink-3">{t("demo.i18n.emptyFilter")}</p>
          ) : (
            <div className="overflow-x-auto rounded-card border border-line">
              <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
                <thead className="bg-surface-2/70 font-mono text-xs text-ink-3">
                  <tr>
                    <th className="w-72 px-3 py-2.5 font-medium">{t("demo.i18n.colKey")}</th>
                    <th className="px-3 py-2.5 font-medium">{t("demo.i18n.colEn")}</th>
                    <th className="px-3 py-2.5 font-medium">{t("demo.i18n.colZh")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/70">
                  {visibleKeys.map((k) => (
                    <tr className="align-top hover:bg-surface-2/40" key={k}>
                      <td className="px-3 py-2.5">
                        <div className="flex items-start gap-1.5">
                          <code className="break-all font-mono text-xs text-accent">{k}</code>
                          <CopyButton label={t("demo.i18n.copyKeyLabel")} value={k} />
                        </div>
                        {ZJ_EN[k] === ZJ_ZH_CN[k] ? (
                          <Badge className="mt-1" tone="neutral" variant="soft">
                            {t("demo.i18n.sameValue")}
                          </Badge>
                        ) : null}
                      </td>
                      <td className="px-3 py-2.5 text-ink">{translatedPair(k, "en")}</td>
                      <td className="px-3 py-2.5 text-ink">{translatedPair(k, "zh-CN")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <div className="mt-4 flex justify-center">
            <Pagination label={t("demo.i18n.pageLabel")} onPageChange={setPage} page={safePage} pageCount={pageCount} />
          </div>
        </DemoRow>
      </DemoCard>

      <DemoCard className="space-y-5">
        <DemoRow label={t("demo.i18n.hostTitle")}>
          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
            <div className="space-y-4 rounded-card border border-line bg-surface-2/40 p-4">
              <div className="flex flex-wrap items-center gap-3">
                <Languages aria-hidden="true" className="size-4 text-accent" />
                <label className="text-sm text-ink" htmlFor="host-locale-tag">
                  {t("demo.i18n.hostLocaleLabel")}
                </label>
                <Input
                  className="w-32"
                  id="host-locale-tag"
                  onChange={(e) => setHostTag(e.target.value)}
                  value={hostTag}
                />
              </div>
              <p className="font-mono text-xs text-ink-3">
                {t("demo.i18n.normalizedLabel")} → <span className="text-accent">{normalized}</span>
              </p>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between gap-3 border-b border-line/60 pb-2">
                  <dt className="font-mono text-xs text-ink-3">cart.title</dt>
                  <dd className="text-ink">{hostTr("cart.title")}</dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-line/60 pb-2">
                  <dt className="font-mono text-xs text-ink-3">cart.items</dt>
                  <dd className="text-ink">{hostTr("cart.items", { count: 3 })}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="font-mono text-xs text-ink-3">cart.empty</dt>
                  <dd className="text-ink">{hostTr("cart.empty")}</dd>
                </div>
              </dl>
              <p className="text-xs text-ink-3">{t("demo.i18n.hostFallbackLabel")}</p>
            </div>
            <HostOverrideProbe />
          </div>
          <div className="mt-5">
            <CodeSnippet
              lang="tsx"
              code={`import { createTranslator } from "@hezhijie0327/zjdesign/i18n";

const t = createTranslator(
  { en: { "cart.empty": "Empty basket" }, "zh-CN": {} },
  { "cart.empty": "Empty basket" },
)("zh-CN");`}
            />
          </div>
        </DemoRow>
      </DemoCard>
    </div>
  );
}
