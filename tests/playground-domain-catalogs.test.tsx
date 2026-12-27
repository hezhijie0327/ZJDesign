import fs from "node:fs";
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { BASE_EN } from "../playground/src/lib/i18n/baseEn.ts";
import { BASE_ZH } from "../playground/src/lib/i18n/baseZh.ts";
import { enDocsA } from "../playground/src/lib/i18n/en/docsA.ts";
import { enDocsB } from "../playground/src/lib/i18n/en/docsB.ts";
import { enDocsC } from "../playground/src/lib/i18n/en/docsC.ts";
import { enDocsD } from "../playground/src/lib/i18n/en/docsD.ts";
import { EN, type StringKey } from "../playground/src/lib/i18n/en.ts";
import { zhDocsA } from "../playground/src/lib/i18n/zh/docsA.ts";
import { zhDocsB } from "../playground/src/lib/i18n/zh/docsB.ts";
import { zhDocsC } from "../playground/src/lib/i18n/zh/docsC.ts";
import { zhDocsD } from "../playground/src/lib/i18n/zh/docsD.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import {
  collectDocDomains,
  DocCatalogProvider,
  type DocDomain,
  I18nProvider,
  useT,
} from "../playground/src/lib/i18n.tsx";

const enModules = import.meta.glob("../playground/src/lib/i18n/en/*.ts", { eager: true }) as Record<
  string,
  Record<string, unknown>
>;
const zhModules = import.meta.glob("../playground/src/lib/i18n/zh/*.ts", { eager: true }) as Record<
  string,
  Record<string, unknown>
>;

// Same part-discovery shape as tests/playground-coverage.test.ts collectPartKeys.
function collectPartKeys(modules: Record<string, Record<string, unknown>>): {
  keys: string[];
  duplicates: string[];
} {
  const seen = new Map<string, string>();
  const duplicates: string[] = [];
  const keys: string[] = [];
  for (const file of Object.keys(modules)) {
    const mod = modules[file]!;
    for (const exported of Object.values(mod)) {
      if (!exported || typeof exported !== "object" || Array.isArray(exported)) continue;
      for (const key of Object.keys(exported as Record<string, unknown>)) {
        if (seen.has(key)) duplicates.push(`${key} (${seen.get(key)} + ${file})`);
        seen.set(key, file);
        keys.push(key);
      }
    }
  }
  return { keys, duplicates };
}

type DomainDocsKey = keyof typeof enDocsA | keyof typeof enDocsB | keyof typeof enDocsC | keyof typeof enDocsD;

// Compile-time gate: every key ever appended to docsA–D must belong to StringKey (EN composition).
const docsKeysInStringKey: DomainDocsKey extends StringKey ? true : never = true;

function keysAcceptedByStringKey(catalog: Record<string, string>): StringKey[] {
  // Compile-time boundary gate above proves DomainDocsKey extends StringKey.
  return Object.keys(catalog) as StringKey[];
}

const DOMAIN_MODULES: Array<{ id: DocDomain; file: string; en: Record<string, string>; zh: Record<string, string> }> = [
  { id: "docsA", file: "docsA.ts", en: enDocsA, zh: zhDocsA },
  { id: "docsB", file: "docsB.ts", en: enDocsB, zh: zhDocsB },
  { id: "docsC", file: "docsC.ts", en: enDocsC, zh: zhDocsC },
  { id: "docsD", file: "docsD.ts", en: enDocsD, zh: zhDocsD },
];

const ALL_DOC_DOMAINS: readonly DocDomain[] = ["docsA", "docsB", "docsC", "docsD"];

function wrapper({ children }: { children: ReactNode }) {
  return <I18nProvider>{children}</I18nProvider>;
}

function AllDocsWrapper({ children }: { children: ReactNode }) {
  return (
    <I18nProvider>
      <DocCatalogProvider domains={ALL_DOC_DOMAINS}>{children}</DocCatalogProvider>
    </I18nProvider>
  );
}

function DocsBWrapper({ children }: { children: ReactNode }) {
  return (
    <I18nProvider>
      <DocCatalogProvider domains={["docsB"]}>{children}</DocCatalogProvider>
    </I18nProvider>
  );
}

describe("Domain documentation i18n catalogs (docsA–docsD parallel authoring boundary)", () => {
  afterEach(() => {
    cleanup();
    localStorage.removeItem("zj-design-lang");
  });

  it("is discovered by import.meta.glob in both EN and ZH with exact named exports", () => {
    expect(docsKeysInStringKey).toBe(true);
    for (const d of DOMAIN_MODULES) {
      const enPath = `../playground/src/lib/i18n/en/${d.file}`;
      const zhPath = `../playground/src/lib/i18n/zh/${d.file}`;
      expect(enModules[enPath], `glob discovered ${enPath}`).toBeTruthy();
      expect(zhModules[zhPath], `glob discovered ${zhPath}`).toBeTruthy();
      expect(Object.values(enModules[enPath]!)).toContain(d.en);
      expect(Object.values(zhModules[zhPath]!)).toContain(d.zh);
    }
  });

  it("passes collectPartKeys discovery, disjoint keys, and EN/ZH exact parity", () => {
    const enParts = collectPartKeys(enModules);
    const zhParts = collectPartKeys(zhModules);
    expect(enParts.duplicates).toEqual([]);
    expect(zhParts.duplicates).toEqual([]);
    expect(enParts.keys.length).toBe(Object.keys(EN).length);
    expect(zhParts.keys.length).toBe(Object.keys(ZH).length);
    expect(Object.keys(ZH).sort()).toEqual(Object.keys(EN).sort());
    for (const k of Object.keys(EN)) {
      expect(EN[k as StringKey].trim().length, `non-empty EN ${k}`).toBeGreaterThan(0);
      expect(ZH[k as StringKey].trim().length, `non-empty ZH ${k}`).toBeGreaterThan(0);
    }
  });

  it("keeps the four domain catalogs pairwise disjoint and disjoint from every existing catalog module", () => {
    for (let i = 0; i < DOMAIN_MODULES.length; i++) {
      const keysI = Object.keys(DOMAIN_MODULES[i]!.en);
      for (let j = i + 1; j < DOMAIN_MODULES.length; j++) {
        const keysJ = Object.keys(DOMAIN_MODULES[j]!.en);
        expect(
          keysI.filter((k) => keysJ.includes(k)),
          `${DOMAIN_MODULES[i]!.id} vs ${DOMAIN_MODULES[j]!.id}`,
        ).toEqual([]);
      }
      for (const [path, mod] of Object.entries(enModules)) {
        if (path.endsWith(`/${DOMAIN_MODULES[i]!.file}`)) continue;
        for (const exported of Object.values(mod)) {
          if (!exported || typeof exported !== "object" || Array.isArray(exported)) continue;
          const otherKeys = Object.keys(exported as Record<string, unknown>);
          expect(
            keysI.filter((k) => otherKeys.includes(k)),
            `${DOMAIN_MODULES[i]!.id} collision in ${path}`,
          ).toEqual([]);
        }
      }
    }
  });

  it("builds lean BASE_EN/BASE_ZH from exactly the non-doc modules while full EN/ZH stay total over StringKey", () => {
    const baseEnExpected = Object.assign(
      {},
      ...Object.entries(enModules)
        .filter(([file]) => !DOMAIN_MODULES.some((d) => file.endsWith(`/${d.file}`)))
        .map(([, mod]) => Object.values(mod).find((v) => v && typeof v === "object") as Record<string, string>),
    );
    const baseZhExpected = Object.assign(
      {},
      ...Object.entries(zhModules)
        .filter(([file]) => !DOMAIN_MODULES.some((d) => file.endsWith(`/${d.file}`)))
        .map(([, mod]) => Object.values(mod).find((v) => v && typeof v === "object") as Record<string, string>),
    );
    expect(BASE_EN).toEqual(baseEnExpected);
    expect(BASE_ZH).toEqual(baseZhExpected);
    expect(Object.keys(BASE_ZH).sort()).toEqual(Object.keys(BASE_EN).sort());

    const docKeyCount = DOMAIN_MODULES.reduce((sum, d) => sum + Object.keys(d.en).length, 0);
    expect(Object.keys(BASE_EN).length + docKeyCount).toBe(Object.keys(EN).length);
    for (const d of DOMAIN_MODULES) {
      for (const key of Object.keys(d.en)) {
        expect(key.startsWith(`demo.${d.id}.`), `${key} follows ${d.id} prefix`).toBe(true);
        expect(key in BASE_EN, `base runtime must not bundle ${key}`).toBe(false);
        expect(key in BASE_ZH).toBe(false);
        expect(EN[key as StringKey]).toBe(d.en[key]);
        expect(ZH[key as StringKey]).toBe(d.zh[key]);
      }
    }
  });

  it("shell runtime files never statically import docsA–D or full EN/ZH catalogs (dynamic import only)", () => {
    const read = (rel: string) => fs.readFileSync(rel, "utf8");
    const shellFiles = [
      "playground/src/App.tsx",
      "playground/src/HomePage.tsx",
      "playground/src/SidebarNav.tsx",
      "playground/src/lib/i18n.tsx",
      "playground/src/lib/i18n/baseEn.ts",
      "playground/src/lib/i18n/baseZh.ts",
      "playground/src/workbench/DemoDoc.tsx",
    ];
    const staticImportRe = /^\s*import\s+(?!type\b)[\s\S]*?from\s*["']([^"']+)["']/gm;
    for (const file of shellFiles) {
      const src = read(file);
      for (const m of src.matchAll(staticImportRe)) {
        const spec = m[1]!;
        expect(/(?:en|zh)\/docs[ABCD](?:\.ts)?$/.test(spec), `${file} static doc catalog import ${spec}`).toBe(false);
        expect(/\/i18n\/(?:en|zh)\.ts$/.test(spec), `${file} static full EN/ZH import ${spec}`).toBe(false);
      }
    }
    const i18nSrc = read("playground/src/lib/i18n.tsx");
    for (const id of ALL_DOC_DOMAINS) {
      expect(i18nSrc).toContain(`import("./i18n/en/${id}.ts")`);
      expect(i18nSrc).toContain(`import("./i18n/zh/${id}.ts")`);
    }
  });

  it("detects catalog domains from actual doc keys rather than route category", () => {
    expect(
      collectDocDomains({ routeKey: "forms/button", overview: { whenToUseKey: "demo.docsA.segWhen" as StringKey } }, [
        ["demo.docsD.checkbox.behVisual" as StringKey],
      ]),
    ).toEqual(["docsA", "docsD"]);
    expect(collectDocDomains({ routeKey: "tokens/motion", noteKey: "nav.home" as StringKey })).toEqual([]);
    expect(collectDocDomains("demo.docsC.aiDocWhen")).toEqual(["docsC"]);
  });

  it("keeps base useT lean (raw-key fallback for unloaded docs keys, base copy intact in EN and ZH)", () => {
    localStorage.setItem("zj-design-lang", "en");
    const enHook = renderHook(() => useT(), { wrapper });
    expect(enHook.result.current.t("nav.home")).toBe(BASE_EN["nav.home"]);
    expect(enHook.result.current.t("demo.docsA.segWhen" as StringKey)).toBe("demo.docsA.segWhen");
    enHook.unmount();

    localStorage.setItem("zj-design-lang", "zh");
    const zhHook = renderHook(() => useT(), { wrapper });
    expect(zhHook.result.current.t("nav.home")).toBe(BASE_ZH["nav.home"]);
    expect(zhHook.result.current.t("demo.docsB.bcWhen")).toBe("demo.docsB.bcWhen");
    zhHook.unmount();
  });

  it("DocCatalogProvider resolves every docsA–D key via useT after async load, across live EN→ZH→EN switching", async () => {
    localStorage.setItem("zj-design-lang", "en");
    const enHook = renderHook(() => useT(), { wrapper: AllDocsWrapper });
    for (const d of DOMAIN_MODULES) {
      await waitFor(() => {
        for (const key of keysAcceptedByStringKey(d.en)) {
          expect(enHook.result.current.t(key)).toBe(EN[key]);
        }
      });
    }
    expect(enHook.result.current.t("nav.home")).toBe(BASE_EN["nav.home"]);

    act(() => {
      enHook.result.current.setPref("zh");
    });
    for (const d of DOMAIN_MODULES) {
      await waitFor(() => {
        for (const key of keysAcceptedByStringKey(d.zh)) {
          expect(enHook.result.current.t(key)).toBe(ZH[key]);
        }
      });
    }
    expect(enHook.result.current.t("nav.home")).toBe(BASE_ZH["nav.home"]);

    // Switching back to already-cached EN resolves synchronously from cache.
    act(() => {
      enHook.result.current.setPref("en");
    });
    for (const d of DOMAIN_MODULES) {
      for (const key of keysAcceptedByStringKey(d.en)) {
        expect(enHook.result.current.t(key)).toBe(EN[key]);
      }
    }
    enHook.unmount();
  });

  it("DocCatalogProvider loads only requested domains and leaves other doc keys on clean fallback", async () => {
    localStorage.setItem("zj-design-lang", "en");
    const sampleA = Object.keys(enDocsA)[0] as StringKey;
    const sampleB = Object.keys(enDocsB)[0] as StringKey;
    const hook = renderHook(() => useT(), { wrapper: DocsBWrapper });
    await waitFor(() => {
      expect(hook.result.current.t(sampleB)).toBe(EN[sampleB]);
    });
    expect(hook.result.current.t(sampleA)).toBe(sampleA);
    hook.unmount();
  });
});
