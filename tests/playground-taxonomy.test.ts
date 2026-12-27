import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getComponentIndex } from "../playground/src/ComponentDirectory.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import {
  buildDirectoryHref,
  CATEGORY_ORDER,
  CATEGORY_ROUTE_IDS,
  compareCategoryOrder,
  compareNavRoleOrder,
  compareNavRouteOrder,
  compareRouteOrder,
  curatedIndexInCategory,
  DESIGN_TOKEN_HUB_GROUPS,
  DESIGN_TOKEN_ROUTES,
  getRouteCategory,
  getRouteNavRole,
  getRouteTags,
  getRouteTier,
  NAV_ROLES,
  type NavRole,
  PHYSICAL_ATOM_TOKENS,
  PHYSICAL_ELEMENT_TOKENS,
  PHYSICAL_MATTER_TOKENS,
  PHYSICAL_TIERS,
  type PhysicalTier,
  physicalTokenTier,
  ROUTE_TAGS,
  SKILL_ROUTES,
  TASK_CATEGORIES,
  TIER_LABEL_KEYS,
  TIER_OVERRIDES,
} from "../playground/src/lib/taxonomy.ts";
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(items: readonly T[], seed: number): T[] {
  const out = [...items];
  const rand = mulberry32(seed);
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const a = out[i]!;
    out[i] = out[j]!;
    out[j] = a;
  }
  return out;
}

describe("Playground task taxonomy metadata (266 routes, 10 categories, 3 nav roles)", () => {
  const routes = getRegistryRoutes();
  const allRouteIds = routes.map((r) => r.routeKey);
  const validRouteIds = new Set(allRouteIds);
  const curatedFlat = CATEGORY_ORDER.flatMap((id) => CATEGORY_ROUTE_IDS[id]);

  it("keeps 10 categories whose curated arrays are an exact permutation of all 266 route IDs", () => {
    expect(TASK_CATEGORIES).toHaveLength(10);
    expect(new Set(CATEGORY_ORDER).size).toBe(10);
    expect(allRouteIds).toHaveLength(266);
    expect(curatedFlat).toHaveLength(266);
    expect(new Set(curatedFlat).size).toBe(266);
    expect(new Set(curatedFlat)).toEqual(validRouteIds);

    for (const cat of CATEGORY_ORDER) {
      for (const routeId of CATEGORY_ROUTE_IDS[cat]) {
        expect(getRouteCategory(routeId), `${routeId} primary category`).toBe(cat);
      }
    }
  });

  it("partitions all 266 routes into disjoint nav roles (component 227 / design-token 15 / skill 24)", () => {
    const counts: Record<NavRole, number> = { component: 0, "design-token": 0, skill: 0 };
    for (const routeId of allRouteIds) counts[getRouteNavRole(routeId)]++;

    expect(counts).toEqual({ component: 227, "design-token": 15, skill: 24 });
    expect(DESIGN_TOKEN_ROUTES).toHaveLength(15);
    expect(new Set(DESIGN_TOKEN_ROUTES).size).toBe(15);
    expect(SKILL_ROUTES).toHaveLength(24);
    expect(new Set(SKILL_ROUTES).size).toBe(24);

    const designSet = new Set(DESIGN_TOKEN_ROUTES);
    const skillSet = new Set(SKILL_ROUTES);
    for (const k of designSet) {
      expect(validRouteIds.has(k)).toBe(true);
      expect(skillSet.has(k)).toBe(false);
      expect(getRouteNavRole(k)).toBe("design-token");
    }
    for (const k of skillSet) {
      expect(validRouteIds.has(k)).toBe(true);
      expect(getRouteNavRole(k)).toBe("skill");
    }
    const roleUnion = new Set([...designSet, ...skillSet]);
    for (const routeId of allRouteIds) {
      const role = getRouteNavRole(routeId);
      const inExceptionSets = roleUnion.has(routeId);
      expect(inExceptionSets, `${routeId} role override membership`).toBe(role !== "component");
    }

    const hubFlat = DESIGN_TOKEN_HUB_GROUPS.flatMap((g) => g.routes);
    expect(hubFlat).toHaveLength(15);
    expect(new Set(hubFlat).size).toBe(15);
    expect(new Set(hubFlat)).toEqual(designSet);
  });

  it("keeps DEMO_COMPONENTS byte-meaning and the 389-token canonical index decoupled from navRole", () => {
    const publicTokens = getPublicComponents().map((c) => c.token);
    expect(publicTokens).toHaveLength(389);

    const listed = Object.values(DEMO_COMPONENTS).flat();
    expect(listed).toHaveLength(389);
    expect(new Set(listed).size).toBe(389);

    const index = getComponentIndex();
    expect(index).toHaveLength(389);
    expect(new Set(index.map((e) => e.token))).toEqual(new Set(publicTokens));

    // Tokens whose canonical routes are design-token or skill roles still live in the A–Z index.
    for (const token of ["LocaleProvider", "ThemeToggle", "LanguageToggle"]) {
      const entry = index.find((e) => e.token === token);
      expect(entry, `${token} canonical index entry`).toBeTruthy();
      expect(getRouteNavRole(entry!.route)).not.toBe("component");
    }
    // Spot-check canonical owners untouched.
    expect(DEMO_COMPONENTS["data/qr-code"]).toEqual(["QRCode"]);
    expect(DEMO_COMPONENTS["media/monitor-frame"]).toEqual(["MobileSheet", "MonitorFrame"]);
    expect(DEMO_COMPONENTS["paper/paper-note"]).toEqual(["PaperSheet"]);
    expect(DEMO_COMPONENTS["controls/icon-button"]).toEqual(["IconButton"]);
    expect(DEMO_COMPONENTS["controls/groups"]).toEqual(["ButtonGroup"]);
  });

  it("validates override and tag keys and pins physical tiers to physical src directories", () => {
    const tierNames = new Set<string>(PHYSICAL_TIERS);
    for (const [routeId, tier] of Object.entries(TIER_OVERRIDES)) {
      expect(validRouteIds.has(routeId), `TIER_OVERRIDES key ${routeId}`).toBe(true);
      expect(tierNames.has(tier)).toBe(true);
      expect(getRouteNavRole(routeId), `${routeId} tier override only on component routes`).toBe("component");
    }

    for (const [routeId, tags] of Object.entries(ROUTE_TAGS)) {
      expect(validRouteIds.has(routeId), `ROUTE_TAGS key ${routeId}`).toBe(true);
      expect(tags.length).toBeGreaterThan(0);
      expect(new Set(tags).size, `duplicate tags on ${routeId}`).toBe(tags.length);
      for (const tag of tags) expect(tag.trim().length).toBeGreaterThan(0);
    }

    // Physical tier Sets match physical source directories of all 389 public components 1:1.
    const byTier: Record<PhysicalTier, string[]> = { Atom: [], Element: [], Matter: [], Domain: [] };
    for (const c of getPublicComponents()) {
      const seg = c.file.split("/")[1];
      if (seg === "atoms") byTier.Atom.push(c.token);
      else if (seg === "elements") byTier.Element.push(c.token);
      else if (seg === "matter") byTier.Matter.push(c.token);
      else byTier.Domain.push(c.token);
    }
    expect([...PHYSICAL_ATOM_TOKENS].sort()).toEqual(byTier.Atom.sort());
    expect([...PHYSICAL_ELEMENT_TOKENS].sort()).toEqual(byTier.Element.sort());
    expect([...PHYSICAL_MATTER_TOKENS].sort()).toEqual(byTier.Matter.sort());
    expect(byTier.Atom).toHaveLength(31);
    expect(byTier.Element).toHaveLength(102);
    expect(byTier.Matter).toHaveLength(65);
    expect(byTier.Domain).toHaveLength(191);

    const aSet = new Set(PHYSICAL_ATOM_TOKENS);
    const eSet = new Set(PHYSICAL_ELEMENT_TOKENS);
    const mSet = new Set(PHYSICAL_MATTER_TOKENS);
    for (const t of aSet) {
      expect(eSet.has(t)).toBe(false);
      expect(mSet.has(t)).toBe(false);
    }
    for (const t of eSet) expect(mSet.has(t)).toBe(false);

    for (const token of byTier.Domain) expect(physicalTokenTier(token)).toBe("Domain");
    for (const token of byTier.Atom) expect(physicalTokenTier(token)).toBe("Atom");

    // Every component route resolves a physical tier; non-component routes intentionally omit tier.
    for (const routeId of allRouteIds) {
      const tier = getRouteTier(routeId, DEMO_COMPONENTS[routeId]);
      if (getRouteNavRole(routeId) === "component") {
        expect(tierNames.has(tier ?? ""), `${routeId} component tier`).toBe(true);
      } else {
        expect(tier).toBeUndefined();
      }
    }

    // Task-vs-tier separation spot checks.
    expect(getRouteCategory("data/qr-code")).toBe("data-display");
    expect(getRouteTier("data/qr-code", ["QRCode"])).toBe("Element");
    expect(getRouteCategory("media/monitor-frame")).toBe("media-devices");
    expect(getRouteTier("media/monitor-frame", ["MobileSheet", "MonitorFrame"])).toBe("Domain");
    expect(getRouteCategory("paper/paper-note")).toBe("paper-editorial");
    expect(getRouteTier("paper/paper-note", ["PaperSheet"])).toBe("Element");
    expect(getRouteCategory("ai/chat-spine")).toBe("ai-conversation");
    expect(getRouteCategory("ai/chat-parts")).toBe("ai-conversation");

    // ActionIcon / ActionIconGroup stay search aliases only.
    expect(getRouteTags("controls/icon-button")).toContain("ActionIcon");
    expect(getRouteTags("controls/groups")).toContain("ActionIconGroup");
  });

  it("compare helpers define total deterministic curated and role/category orders", () => {
    for (let seed = 1; seed <= 5; seed++) {
      const byCurated = shuffled(allRouteIds, seed).sort(compareRouteOrder);
      expect(byCurated).toEqual(curatedFlat);

      const byNav = shuffled(allRouteIds, seed + 100).sort(compareNavRouteOrder);
      for (let i = 1; i < byNav.length; i++) {
        expect(compareNavRouteOrder(byNav[i - 1]!, byNav[i]!)).toBeLessThan(0);
      }
    }
    expect(compareCategoryOrder("general", "forms-input")).toBeLessThan(0);
    expect(compareCategoryOrder("paper-editorial", "ai-conversation")).toBeLessThan(0);
    expect(compareNavRoleOrder("component", "design-token")).toBeLessThan(0);
    expect(compareNavRoleOrder("design-token", "skill")).toBeLessThan(0);
    expect(curatedIndexInCategory("controls/button")).toBe(0);

    expect(buildDirectoryHref()).toBe("#/components");
    expect(buildDirectoryHref({ category: "forms-input", role: "component", view: "pages" })).toBe(
      "#/components?category=forms-input",
    );
    expect(
      buildDirectoryHref({ category: "general", tier: "Atom", role: "design-token", view: "components", q: "phi" }),
    ).toBe("#/components?q=phi&category=general&tier=Atom&role=design-token&view=components");
  });

  it("stays pure (never imports demos.ts, demo modules, or glob loaders) and resolves all label keys", () => {
    const src = fs.readFileSync(path.join(process.cwd(), "playground/src/lib/taxonomy.ts"), "utf8");
    expect(src).not.toMatch(/from\s+["'][^"']*demos(\.ts|\/)/);
    expect(src).not.toContain("import.meta.glob");

    for (const cat of TASK_CATEGORIES) {
      expect(EN[cat.labelKey as keyof typeof EN]).toBeTruthy();
      expect(ZH[cat.labelKey as keyof typeof ZH]).toBeTruthy();
    }
    for (const key of Object.values(TIER_LABEL_KEYS)) {
      expect(EN[key as keyof typeof EN]).toBeTruthy();
      expect(ZH[key as keyof typeof ZH]).toBeTruthy();
    }
    for (const group of DESIGN_TOKEN_HUB_GROUPS) {
      expect(EN[group.labelKey as keyof typeof EN]).toBeTruthy();
      expect(EN[group.descKey as keyof typeof EN]).toBeTruthy();
      expect(ZH[group.labelKey as keyof typeof ZH]).toBeTruthy();
      expect(ZH[group.descKey as keyof typeof ZH]).toBeTruthy();
    }
  });

  it("exports NAV_ROLES in component-first order", () => {
    expect(NAV_ROLES).toEqual(["component", "design-token", "skill"]);
  });
});
