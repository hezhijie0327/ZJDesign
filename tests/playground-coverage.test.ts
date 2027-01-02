import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { GROUPS, resolveRoute } from "../playground/src/lib/demos.ts";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { ZJ_EN, ZJ_ZH_CN } from "../src/i18n/index.ts";
import { demoModuleExports, getPublicComponents, getRegistryRoutes, walkFiles } from "./playgroundInventory.ts";

function collectPartKeys(modules: Record<string, unknown>): { keys: string[]; duplicates: string[] } {
  const seen = new Map<string, string>();
  const duplicates: string[] = [];
  const keys: string[] = [];
  for (const [file, mod] of Object.entries(modules)) {
    for (const exported of Object.values(mod as Record<string, unknown>)) {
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

describe("Playground wordbook modules", () => {
  it("playground EN and ZH modules have disjoint keys and exact parity", () => {
    const enParts = collectPartKeys(import.meta.glob("../playground/src/lib/i18n/en/*.ts", { eager: true }));
    const zhParts = collectPartKeys(import.meta.glob("../playground/src/lib/i18n/zh/*.ts", { eager: true }));
    expect(enParts.duplicates).toEqual([]);
    expect(zhParts.duplicates).toEqual([]);
    expect(enParts.keys.length).toBe(Object.keys(EN).length);
    expect(zhParts.keys.length).toBe(Object.keys(ZH).length);
    expect(Object.keys(ZH).sort()).toEqual(Object.keys(EN).sort());
    for (const k of Object.keys(EN)) {
      expect(EN[k as keyof typeof EN].trim().length, `empty EN value for ${k}`).toBeGreaterThan(0);
      expect(ZH[k as keyof typeof ZH].trim().length, `empty ZH value for ${k}`).toBeGreaterThan(0);
    }
  });

  it("built-in package ZJ_EN and ZJ_ZH_CN modules have disjoint keys and exact parity", () => {
    const enParts = collectPartKeys(import.meta.glob("../src/i18n/en/*.ts", { eager: true }));
    const zhParts = collectPartKeys(import.meta.glob("../src/i18n/zh/*.ts", { eager: true }));
    expect(enParts.duplicates).toEqual([]);
    expect(zhParts.duplicates).toEqual([]);
    expect(enParts.keys.length).toBe(Object.keys(ZJ_EN).length);
    expect(zhParts.keys.length).toBe(Object.keys(ZJ_ZH_CN).length);
    expect(Object.keys(ZJ_ZH_CN).sort()).toEqual(Object.keys(ZJ_EN).sort());
    expect(ZJ_ZH_CN["misc.scrollDown"]).toBe("向下滚动");
    expect(ZJ_EN["misc.scrollDown"]).toBe("Scroll down");
  });

  it("every route and group i18n key resolves to non-empty strings in EN and ZH", () => {
    const en = EN as Record<string, string>;
    const zh = ZH as Record<string, string>;
    for (const group of GROUPS) {
      expect(en[group.nameKey], `missing group EN key ${group.nameKey}`).toBeTruthy();
      expect(zh[group.nameKey], `missing group ZH key ${group.nameKey}`).toBeTruthy();
      for (const demo of group.demos) {
        expect(en[demo.titleKey], `missing title EN key ${demo.titleKey}`).toBeTruthy();
        expect(zh[demo.titleKey], `missing title ZH key ${demo.titleKey}`).toBeTruthy();
        expect(en[demo.descKey], `missing desc EN key ${demo.descKey}`).toBeTruthy();
        expect(zh[demo.descKey], `missing desc ZH key ${demo.descKey}`).toBeTruthy();
        expect(/[\u3400-\u9fff]/.test(zh[demo.titleKey]!), `unlocalized ZH title for ${demo.titleKey}`).toBe(true);
        expect(/[\u3400-\u9fff]/.test(zh[demo.descKey]!), `unlocalized ZH description for ${demo.descKey}`).toBe(true);
      }
    }
  });

  it('every literal t("...") key in playground UI resolves in EN or built-in ZJ_EN', () => {
    const uiKeys = new Set([...Object.keys(EN), ...Object.keys(ZJ_EN)]);
    const files = [
      ...walkFiles("playground/src/demos").filter((f) => f.endsWith(".tsx")),
      ...walkFiles("playground/src/lib").filter((f) => f.endsWith(".tsx")),
      ...walkFiles("playground/src/workbench").filter((f) => f.endsWith(".tsx")),
      ...fs
        .readdirSync("playground/src")
        .filter((f) => f.endsWith(".tsx"))
        .map((f) => path.join("playground/src", f)),
    ];
    const missing: string[] = [];
    for (const file of files) {
      const src = fs.readFileSync(file, "utf8");
      for (const m of src.matchAll(/(?<![\w$.])t\(\s*"([^"]+)"/g)) {
        if (!uiKeys.has(m[1]!)) missing.push(`${file}: ${m[1]}`);
      }
    }
    expect(missing).toEqual([]);
  });
});

describe("Playground component coverage & routing", () => {
  it("routes are unique, resolve through resolveRoute, and map to real module exports", () => {
    const flat = GROUPS.flatMap((group) => group.demos.map((entry) => ({ group, entry })));
    const routeKeys = flat.map(({ group, entry }) => `${group.id}/${entry.id}`);
    expect(new Set(routeKeys).size).toBe(routeKeys.length);

    for (const { group, entry } of flat) {
      const resolved = resolveRoute(`${group.id}/${entry.id}`);
      expect(resolved?.entry.id).toBe(entry.id);
      expect(resolved?.group.id).toBe(group.id);
      expect(resolveRoute(`#/${group.id}/${entry.id}`)).not.toBeNull();
      expect(entry.component).toBeTruthy();
    }
    expect(resolveRoute("")).toBeNull();
    expect(resolveRoute("unknown-group/unknown-demo")).toBeNull();

    // Static parser used by inventory helpers must agree 1:1 with the live registry.
    const parsed = getRegistryRoutes();
    expect(parsed.map((r) => r.routeKey).sort()).toEqual([...routeKeys].sort());
    const missingExports = parsed
      .filter((r) => !demoModuleExports(r.file, r.exportName))
      .map((r) => `${r.routeKey} -> ${r.file}#${r.exportName}`);
    expect(missingExports).toEqual([]);
  });

  it("every public React component export has a unique canonical route and valid tokens", () => {
    const components = getPublicComponents();
    const canonicalTokens = new Set(components.map((c) => c.token));
    expect(canonicalTokens.size).toBe(components.length);
    expect(components.length).toBeGreaterThan(350);

    const validRoutes = new Set(getRegistryRoutes().map((r) => r.routeKey));
    const allListed: string[] = [];
    const unknownTokens: string[] = [];
    const unknownRoutes: string[] = [];
    for (const [routeKey, tokens] of Object.entries(DEMO_COMPONENTS)) {
      if (!validRoutes.has(routeKey)) unknownRoutes.push(routeKey);
      for (const token of tokens) {
        allListed.push(token);
        if (!canonicalTokens.has(token)) unknownTokens.push(token);
      }
    }
    expect(unknownRoutes).toEqual([]);
    expect(unknownTokens).toEqual([]);

    const listedSet = new Set(allListed);
    const duplicates = allListed.filter((t, i) => allListed.indexOf(t) !== i);
    expect(duplicates).toEqual([]);

    const uncovered = [...canonicalTokens].filter((t) => !listedSet.has(t)).sort();
    expect(uncovered).toEqual([]);
  }, 20_000);
});
