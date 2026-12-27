import { cleanup, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it } from "vitest";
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
import { I18nProvider, useT } from "../playground/src/lib/i18n.tsx";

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

function keysAcceptedByStringKey<T extends Record<string, string>>(
  catalog: T & Record<keyof T, StringKey>,
): StringKey[] {
  // Boundary constraint above proves keyof T extends StringKey without casting at call sites.
  return Object.keys(catalog) as StringKey[];
}

const DOMAIN_MODULES: Array<{ id: string; file: string; en: Record<string, string>; zh: Record<string, string> }> = [
  { id: "docsA", file: "docsA.ts", en: enDocsA, zh: zhDocsA },
  { id: "docsB", file: "docsB.ts", en: enDocsB, zh: zhDocsB },
  { id: "docsC", file: "docsC.ts", en: enDocsC, zh: zhDocsC },
  { id: "docsD", file: "docsD.ts", en: enDocsD, zh: zhDocsD },
];

function wrapper({ children }: { children: ReactNode }) {
  return <I18nProvider>{children}</I18nProvider>;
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

  it("passes collectPartKeys discovery, disjoint keys, and EN/ZH exact parity (empty catalogs today, append-safe later)", () => {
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

  it("accepts each domain catalog key in useT (typed as StringKey, zero casts at call site) and resolves via EN/ZH", () => {
    localStorage.setItem("zj-design-lang", "en");
    const enHook = renderHook(() => useT(), { wrapper });
    expect(enHook.result.current.t("nav.home")).toBe(EN["nav.home"]);
    for (const [d, t] of [
      [enDocsA, enHook.result.current.t] as const,
      [enDocsB, enHook.result.current.t] as const,
      [enDocsC, enHook.result.current.t] as const,
      [enDocsD, enHook.result.current.t] as const,
    ]) {
      for (const key of keysAcceptedByStringKey(d)) {
        const resolved = t(key);
        expect(resolved).toBe(EN[key]);
        expect(resolved.trim().length).toBeGreaterThan(0);
      }
    }
    enHook.unmount();

    localStorage.setItem("zj-design-lang", "zh");
    const zhHook = renderHook(() => useT(), { wrapper });
    expect(zhHook.result.current.t("nav.home")).toBe(ZH["nav.home"]);
    for (const [d, t] of [
      [zhDocsA, zhHook.result.current.t] as const,
      [zhDocsB, zhHook.result.current.t] as const,
      [zhDocsC, zhHook.result.current.t] as const,
      [zhDocsD, zhHook.result.current.t] as const,
    ]) {
      for (const key of keysAcceptedByStringKey(d)) {
        expect(t(key)).toBe(ZH[key]);
      }
    }
    zhHook.unmount();
  });
});
