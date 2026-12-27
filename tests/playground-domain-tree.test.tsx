import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { getComponentIndex } from "../playground/src/lib/componentIndex.ts";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import {
  DEFAULT_COMPONENT_ROUTE,
  DEFAULT_SKILL_ROUTE,
  DEFAULT_TOKEN_ROUTE,
  getRouteNavRole,
  type NavRole,
} from "../playground/src/lib/taxonomy.ts";
import { SidebarNav } from "../playground/src/SidebarNav.tsx";
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";

const ALL_ROUTES = getRegistryRoutes().map((r) => r.routeKey);
const EXPECTED_BY_ROLE: Record<NavRole, string[]> = {
  component: ALL_ROUTES.filter((r) => getRouteNavRole(r) === "component"),
  "design-token": ALL_ROUTES.filter((r) => getRouteNavRole(r) === "design-token"),
  skill: ALL_ROUTES.filter((r) => getRouteNavRole(r) === "skill"),
};

function renderTree(currentRoute: string) {
  return render(
    <I18nProvider>
      <SidebarNav currentRoute={currentRoute} variant="rail" />
    </I18nProvider>,
  );
}

function expandAll(container: HTMLElement) {
  // Small domains start fully expanded and render no "Expand all" control.
  const btn = Array.from(container.querySelectorAll("button")).find((b) => b.textContent?.includes(EN["ui.expandAll"]));
  if (btn) fireEvent.click(btn);
}

function routeLinksIn(container: HTMLElement): string[] {
  const nav = container.querySelector("nav")!;
  return Array.from(nav.querySelectorAll('a[href^="#/"]'))
    .map((a) => (a.getAttribute("href") ?? "").replace(/^#\//, ""))
    .filter((h) => ALL_ROUTES.includes(h));
}

describe("SidebarNav strict domain scoping (260 component / 6 design-token / 1 skill)", () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem("zj-design-lang", "en");
    window.location.hash = "";
  });

  afterEach(() => {
    cleanup();
    window.location.hash = "";
  });

  it("domain totals are 260 / 6 / 1 and partition all 267 real routes", () => {
    expect(EXPECTED_BY_ROLE.component).toHaveLength(260);
    expect(EXPECTED_BY_ROLE["design-token"]).toHaveLength(6);
    expect(EXPECTED_BY_ROLE.skill).toHaveLength(1);
    const union = new Set([
      ...EXPECTED_BY_ROLE.component,
      ...EXPECTED_BY_ROLE["design-token"],
      ...EXPECTED_BY_ROLE.skill,
    ]);
    expect(union.size).toBe(267);
    expect([...union].sort()).toEqual([...ALL_ROUTES].sort());
  });

  for (const [defaultRoute, role, countLabelKey] of [
    [DEFAULT_COMPONENT_ROUTE, "component", "ui.componentPageCount"],
    [DEFAULT_TOKEN_ROUTE, "design-token", "ui.tokenPageCount"],
    [DEFAULT_SKILL_ROUTE, "skill", "ui.skillPageCount"],
  ] as const) {
    it(`${defaultRoute} tree contains EXACTLY the ${EXPECTED_BY_ROLE[role].length} ${role} routes (zero cross-domain routes)`, () => {
      const { container } = renderTree(defaultRoute);
      const root = container.querySelector(`[data-sidebar-domain="${role}"]`) as HTMLElement;
      expect(root).not.toBeNull();
      expect(container.textContent).toContain(EN[countLabelKey].replace("{n}", String(EXPECTED_BY_ROLE[role].length)));
      expect(container.textContent).not.toContain("267 pages");
      expect(container.textContent).not.toContain("267 个");

      // Initially active route's link is present and aria-current="page".
      const activeLink = root.querySelector(`a[href="#/${defaultRoute}"]`);
      expect(activeLink).not.toBeNull();
      expect(activeLink!.getAttribute("aria-current")).toBe("page");

      // Search that would match other domains only matches inside this domain.
      const search = root.querySelector("input")!;
      fireEvent.change(search, { target: { value: "button" } });
      for (const link of routeLinksIn(root)) expect(getRouteNavRole(link)).toBe(role);

      // Expand all -> exact domain membership set.
      fireEvent.change(search, { target: { value: "" } });
      expandAll(root);
      const links = routeLinksIn(root);
      expect(links).toHaveLength(EXPECTED_BY_ROLE[role].length);
      expect(new Set(links)).toEqual(new Set(EXPECTED_BY_ROLE[role]));
      for (const l of links) expect(getRouteNavRole(l)).toBe(role);
    });
  }

  it("domain search and match counts never leak other navRole routes (e.g. button, input, phi, markdown)", () => {
    const tokenTree = renderTree(DEFAULT_TOKEN_ROUTE).container;
    fireEvent.change(tokenTree.querySelector("input")!, { target: { value: "Button" } });
    // Button is a component-role route: token domain must not show controls/button even though tags exist.
    expect(routeLinksIn(tokenTree).every((r) => getRouteNavRole(r) === "design-token")).toBe(true);
    expect(tokenTree.querySelector('a[href="#/controls/button"]')).toBeNull();

    const skillTree = renderTree(DEFAULT_SKILL_ROUTE).container;
    fireEvent.change(skillTree.querySelector("input")!, { target: { value: "palette" } });
    expect(skillTree.querySelector('a[href="#/tokens/palette"]')).toBeNull(); // palette is design-token, not skill
    fireEvent.change(skillTree.querySelector("input")!, { target: { value: "agent" } });
    const skillLinks = routeLinksIn(skillTree);
    expect(skillLinks.length).toBeGreaterThan(0);
    for (const l of skillLinks) expect(getRouteNavRole(l)).toBe("skill");

    const compTree = renderTree(DEFAULT_COMPONENT_ROUTE).container;
    fireEvent.change(compTree.querySelector("input")!, { target: { value: "ActionIconGroup" } });
    expect(compTree.querySelector('a[href="#/controls/groups"]')).not.toBeNull(); // alias tag search works
    expect(compTree.querySelector('a[href="#/tokens/palette"]')).toBeNull();
    expect(compTree.textContent).toContain("1 matches");
  });

  it("preserves manual expansion across route changes within a domain and across searches", () => {
    const { container, rerender } = renderTree("controls/input");
    const findBtn = (text: string) =>
      Array.from(container.querySelectorAll("button[aria-expanded]")).find((b) => b.textContent?.includes(text))!;
    const generalBtn = findBtn("General");
    fireEvent.click(generalBtn);
    expect(generalBtn.getAttribute("aria-expanded")).toBe("true");

    rerender(
      <I18nProvider>
        <SidebarNav currentRoute="controls/button" variant="rail" />
      </I18nProvider>,
    );
    expect(findBtn("General").getAttribute("aria-expanded")).toBe("true");
    expect(findBtn("Forms & Input").getAttribute("aria-expanded")).toBe("true");

    // Switch to a different domain -> only that domain's tree renders.
    rerender(
      <I18nProvider>
        <SidebarNav currentRoute={DEFAULT_SKILL_ROUTE} variant="rail" />
      </I18nProvider>,
    );
    expect(container.querySelector('[data-sidebar-domain="skill"]')).not.toBeNull();
    expect(container.querySelector('[data-sidebar-domain="component"]')).toBeNull();
  });

  it("all 267 routes are reachable across their three domain trees and all 389 canonical tokens stay indexed", () => {
    const reached = new Set<string>();
    for (const d of [DEFAULT_COMPONENT_ROUTE, DEFAULT_TOKEN_ROUTE, DEFAULT_SKILL_ROUTE]) {
      const c = renderTree(d).container;
      expandAll(c);
      for (const r of routeLinksIn(c)) reached.add(r);
      cleanup();
    }
    expect(reached.size).toBe(267);
    expect([...reached].sort()).toEqual([...ALL_ROUTES].sort());

    const idx = getComponentIndex();
    expect(idx).toHaveLength(389);
    expect(new Set(idx.map((e) => e.token)).size).toBe(389);
    expect(idx.length).toBe(getPublicComponents().length);
    expect(idx.map((e) => e.name)).toEqual([...idx.map((e) => e.name)].sort((a, b) => a.localeCompare(b, "en")));
  });

  it("ZH domain labels and counts resolve cleanly without raw 267 global labels", () => {
    localStorage.setItem("zj-design-lang", "zh");
    const c = renderTree(DEFAULT_COMPONENT_ROUTE).container;
    expect(c.textContent).toContain(ZH["ui.componentPageCount"].replace("{n}", "260"));
    expect(c.textContent).toContain("组件");
  });
});
