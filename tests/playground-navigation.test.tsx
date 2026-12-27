import fs from "node:fs";
import path from "node:path";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "../playground/src/App.tsx";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import {
  compareRouteOrder,
  DEFAULT_COMPONENT_ROUTE,
  DEFAULT_SKILL_ROUTE,
  DEFAULT_TOKEN_ROUTE,
  DESIGN_TOKEN_ROUTES,
  getRouteNavRole,
  type NavRole,
  SKILL_ROUTES,
} from "../playground/src/lib/taxonomy.ts";
import { getRegistryRoutes } from "./playgroundInventory.ts";

const ALL_ROUTE_IDS = getRegistryRoutes().map((r) => r.routeKey);
const DOMAIN_ORDER: Record<NavRole, string[]> = {
  component: ALL_ROUTE_IDS.filter((r) => getRouteNavRole(r) === "component").sort(compareRouteOrder),
  "design-token": ALL_ROUTE_IDS.filter((r) => getRouteNavRole(r) === "design-token").sort(compareRouteOrder),
  skill: ALL_ROUTE_IDS.filter((r) => getRouteNavRole(r) === "skill").sort(compareRouteOrder),
};

function renderAppAt(hash: string) {
  window.location.hash = hash;
  return render(
    <I18nProvider>
      <App />
    </I18nProvider>,
  );
}

function desktopTopNavLinks(container: HTMLElement): HTMLAnchorElement[] {
  const nav = container.querySelector("header[data-zj-bar] nav");
  expect(nav).not.toBeNull();
  return Array.from(nav!.querySelectorAll("a"));
}

async function navigateHash(hash: string) {
  await act(async () => {
    window.location.hash = hash;
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  });
}

describe("Playground direct defaults, domain navigation & shell behavior", () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem("zj-design-lang", "en");
    localStorage.setItem("zj-theme", "light");
    window.location.hash = "";
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    window.location.hash = "";
  });

  it("has no catalog or hub component files left on disk and no references in App/Home/sidebar sources", () => {
    for (const f of [
      "ComponentDirectory.tsx",
      "DesignTokenHub.tsx",
      "DesignTokenHubPage.tsx",
      "SkillsHubPage.tsx",
      "SkillsGuideHubPage.tsx",
    ]) {
      expect(fs.existsSync(path.join(process.cwd(), "playground/src", f)), `${f} deleted`).toBe(false);
    }
    for (const f of ["App.tsx", "HomePage.tsx", "SidebarNav.tsx"]) {
      const src = fs.readFileSync(path.join(process.cwd(), "playground/src", f), "utf8");
      expect(src).not.toMatch(/ComponentDirectory|DesignTokenHub|SkillsGuideHub/);
      expect(src).not.toContain('"#/components"');
      expect(src).not.toContain('"#/tokens"');
      expect(src).not.toContain('"#/skills"');
    }
  });

  it("top nav has exactly Home / Design Token / Component List / Skills & Guides with direct default hrefs (EN + ZH)", () => {
    expect(EN["nav.components"]).toBe("Component List");
    expect(ZH["nav.components"]).toBe("组件列表");
    expect(EN["nav.skills"]).toBe("Skills & Guides");
    expect(ZH["nav.skills"]).toBe("技能与指南");
    expect(DEFAULT_COMPONENT_ROUTE).toBe("controls/input");
    expect(DEFAULT_TOKEN_ROUTE).toBe("tokens/palette");
    expect(DEFAULT_SKILL_ROUTE).toBe("skills/docs");

    const { container } = renderAppAt("");
    const links = desktopTopNavLinks(container);
    expect(links.map((a) => a.getAttribute("href"))).toEqual([
      "#/",
      "#/tokens/palette",
      "#/controls/input",
      "#/skills/docs",
    ]);
    expect(links.map((a) => a.textContent)).toEqual(["Home", "Design Token", "Component List", "Skills & Guides"]);
    expect(links[0]!.getAttribute("aria-current")).toBe("page");
    cleanup();

    // ZH top labels
    localStorage.setItem("zj-design-lang", "zh");
    const zhRender = renderAppAt("");
    expect(desktopTopNavLinks(zhRender.container).map((a) => a.textContent)).toEqual([
      "首页",
      "设计令牌",
      "组件列表",
      "技能与指南",
    ]);
    cleanup();

    const activeCases: Array<[string, string]> = [
      ["controls/input", "#/controls/input"],
      ["controls/button", "#/controls/input"],
      ["data/qr-code", "#/controls/input"],
      ["tokens/palette", "#/tokens/palette"],
      ["tokens/phi", "#/tokens/palette"],
      ["paper/materials", "#/controls/input"],
      ["markdown/inline", "#/controls/input"],
      ["markdown/headings", "#/controls/input"],
      ["i18n/lab", "#/controls/input"],
      ["print/print", "#/controls/input"],
    ];
    for (const [routeId, expectedHref] of activeCases) {
      const r = renderAppAt(`#/${routeId}`);
      const active = desktopTopNavLinks(r.container).filter((a) => a.getAttribute("aria-current") === "page");
      expect(
        active.map((a) => a.getAttribute("href")),
        `active top nav for ${routeId}`,
      ).toEqual([expectedHref]);
      cleanup();
      window.location.hash = "";
    }
  });

  it("all three defaults render real detail content immediately with domain-scoped trees", async () => {
    for (const [defaultRoute, expectedRole, expectedTitleKey] of [
      [DEFAULT_COMPONENT_ROUTE, "component", "demoTitle.forms.input"],
      [DEFAULT_TOKEN_ROUTE, "design-token", "demoTitle.tokens.palette"],
      [DEFAULT_SKILL_ROUTE, "skill", "demoTitle.skills.docs"],
    ] as const) {
      const { container } = renderAppAt(`#/${defaultRoute}`);
      const title = EN[expectedTitleKey as keyof typeof EN];
      await screen.findByRole("heading", { level: 1, name: title });
      const domainTrees = container.querySelectorAll(`[data-sidebar-domain="${expectedRole}"]`);
      expect(domainTrees.length).toBe(1); // only rail mounted when drawer closed
      expect(container.querySelector('input[aria-label="Search components"]')).toBeNull(); // no catalog search box
      expect(container.querySelector("[data-local-theme]")).toBeNull(); // not Home
      cleanup();
      window.location.hash = "";
    }
  });

  it("legacy #/components, #/tokens, #/skills have no special redirects and follow normal unknown-route handling", async () => {
    for (const short of ["#/components", "#/components?category=forms-input", "#/tokens", "#/skills"]) {
      const { container } = renderAppAt(short);
      await waitFor(() => expect(container.querySelector("[data-local-theme]")).not.toBeNull()); // normal Home fallback
      expect(window.location.hash).toBe(short); // never rewritten by bespoke compatibility code
      expect(container.querySelector('input[aria-label="Search components"]')).toBeNull();
      expect(container.querySelector("h1")?.textContent).not.toBe(EN["demoTitle.forms.input"]);
      expect(container.querySelectorAll("[data-sidebar-domain]")).toHaveLength(0); // not a detail tree page
      cleanup();
      window.location.hash = "";
    }
  });

  it("sidebar topic switching works within each domain and keeps the domain top-nav item active", async () => {
    const { container } = renderAppAt("#/controls/input");
    await screen.findByRole("heading", { level: 1, name: EN["demoTitle.forms.input"] });

    const switchTo = async (fromHref: string, toHref: string, nextTitleKey: string, activeNavHref: string) => {
      const treeRoot = container.querySelector("[data-sidebar-domain]") as HTMLElement;
      const expandBtn = Array.from(treeRoot.querySelectorAll("button")).find((b) =>
        b.textContent?.trim().includes(EN["ui.expandAll"]),
      );
      if (expandBtn) fireEvent.click(expandBtn); // only present when not all open — idempotent expand
      const link = container.querySelector(`[data-sidebar-domain] a[href="${toHref}"]`);
      expect(link, `sidebar link ${fromHref} -> ${toHref}`).not.toBeNull();
      await navigateHash(toHref);
      await screen.findByRole("heading", { level: 1, name: EN[nextTitleKey as keyof typeof EN] });
      const active = desktopTopNavLinks(container).filter((a) => a.getAttribute("aria-current") === "page");
      expect(active.map((a) => a.getAttribute("href"))).toEqual([activeNavHref]);
      expect(container.querySelectorAll("[data-sidebar-domain]")).toHaveLength(1);
    };

    await switchTo("controls/input", "#/controls/icon-button", "demoTitle.actions.iconButton", "#/controls/input");
    await switchTo("#/controls/icon-button", "#/data/qr-code", "demoTitle.data.qrCode", "#/controls/input");
    await navigateHash("#/tokens/palette");
    await switchTo("tokens/palette", "#/tokens/phi", "demoTitle.tokens.phi", "#/tokens/palette");
    await navigateHash("#/markdown/inline");
    await switchTo("markdown/inline", "#/markdown/headings", "demoTitle.markdown.headings", "#/controls/input");
  });

  it("PostNav and ArrowLeft/ArrowRight stay inside the current navRole domain for all three defaults", async () => {
    for (const defaultRoute of [DEFAULT_COMPONENT_ROUTE, DEFAULT_TOKEN_ROUTE, DEFAULT_SKILL_ROUTE]) {
      const role = getRouteNavRole(defaultRoute);
      const order = DOMAIN_ORDER[role];
      const idx = order.indexOf(defaultRoute);
      const expectedPrev = idx > 0 ? `#/${order[idx - 1]}` : undefined;
      const expectedNext = idx < order.length - 1 ? `#/${order[idx + 1]}` : undefined;

      const { container } = renderAppAt(`#/${defaultRoute}`);
      await screen.findByRole("heading", {
        level: 1,
        name: EN[
          ["demoTitle.forms.input", "demoTitle.tokens.palette", "demoTitle.skills.docs"][
            [DEFAULT_COMPONENT_ROUTE, DEFAULT_TOKEN_ROUTE, DEFAULT_SKILL_ROUTE].indexOf(defaultRoute)
          ]! as keyof typeof EN
        ],
      });
      // Single-route domains (the skills docs page) render no PostNav at all.
      if (!expectedPrev && !expectedNext) {
        expect(container.querySelector("nav.print-hide")).toBeNull();
        cleanup();
        window.location.hash = "";
        continue;
      }
      const postNav = container.querySelector("nav.print-hide");
      expect(postNav).not.toBeNull();
      const hrefs = Array.from(postNav!.querySelectorAll("a")).map((a) => a.getAttribute("href"));
      expect(hrefs).toEqual([expectedPrev, expectedNext].filter(Boolean));
      for (const h of hrefs) expect(getRouteNavRole(h!.replace(/^#\//, ""))).toBe(role);

      if (expectedNext) {
        fireEvent.keyDown(window, { key: "ArrowRight" });
        await waitFor(() => expect(window.location.hash).toBe(expectedNext));
        expect(getRouteNavRole(window.location.hash.replace(/^#\//, ""))).toBe(role);
      }
      if (expectedPrev) {
        fireEvent.keyDown(window, { key: "ArrowLeft" });
        await waitFor(() => expect(window.location.hash).toBe(`#/${defaultRoute}`));
      }
      cleanup();
      window.location.hash = "";
    }
  });

  it("mobile domain drawer scopes routes to current domain and closes on route change and link click", async () => {
    // Component domain drawer
    renderAppAt(`#/${DEFAULT_COMPONENT_ROUTE}`);
    await screen.findByRole("heading", { level: 1, name: EN["demoTitle.forms.input"] });
    fireEvent.click(screen.getByRole("button", { name: EN["ui.componentTree"] }));
    const dlg1 = await screen.findByRole("dialog", { name: EN["ui.componentTree"] });
    const tree1 = dlg1.querySelector('[data-sidebar-domain="component"]')!;
    expect(tree1).not.toBeNull();
    await act(async () => {
      window.location.hash = "#/controls/switch";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull(), { timeout: 2500 });
    cleanup();
    window.location.hash = "";

    // Token domain drawer (domain title trigger + only token links)
    renderAppAt(`#/${DEFAULT_TOKEN_ROUTE}`);
    await screen.findByRole("heading", { level: 1, name: EN["demoTitle.tokens.palette"] });
    fireEvent.click(screen.getByRole("button", { name: EN["navRole.designToken"] }));
    const dlg2 = await screen.findByRole("dialog", { name: EN["navRole.designToken"] });
    expect(dlg2.querySelector('[data-sidebar-domain="design-token"]')).not.toBeNull();
    fireEvent.click(dlg2.querySelector('a[href="#/tokens/phi"]')!);
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull(), { timeout: 2500 });
    expect(window.location.hash).toBe("#/tokens/phi");
    cleanup();
    window.location.hash = "";

    // Skill domain drawer
    renderAppAt(`#/${DEFAULT_SKILL_ROUTE}`);
    await screen.findByRole("heading", { level: 1, name: EN["demoTitle.skills.docs"] });
    fireEvent.click(screen.getByRole("button", { name: EN["navRole.skill"] }));
    const dlg3 = await screen.findByRole("dialog", { name: EN["navRole.skill"] });
    expect(dlg3.querySelector('[data-sidebar-domain="skill"]')).not.toBeNull();
    expect(dlg3.querySelector('a[href="#/tokens/palette"]')).toBeNull(); // no token links in skill drawer
  });

  it("global CommandPalette searches across domains and badges results Component / Design Token / Skill", async () => {
    renderAppAt("#/");
    const trigger = screen.getByLabelText(EN["search.title"]);
    fireEvent.click(trigger);
    const dialog = await screen.findByRole("dialog", {}, { timeout: 5000 });

    await waitFor(
      () => {
        const badgeTexts = new Set(
          Array.from(dialog.querySelectorAll("span"))
            .map((s) => s.textContent?.trim())
            .filter(
              (t) =>
                t === EN["roleBadge.component"] || t === EN["roleBadge.designToken"] || t === EN["roleBadge.skill"],
            ),
        );
        expect(badgeTexts.has(EN["roleBadge.component"])).toBe(true);
        expect(badgeTexts.has(EN["roleBadge.designToken"])).toBe(true);
        expect(badgeTexts.has(EN["roleBadge.skill"])).toBe(true);
      },
      { timeout: 5000 },
    );
    // Palette contains links/items spanning all 3 domains (global index, not scoped tree).
    expect(DESIGN_TOKEN_ROUTES.length).toBe(6);
    expect(SKILL_ROUTES.length).toBe(1);
  });

  it("detail headers have no legacy catalog shortcut: domain-local links only, no cross-domain Component List link or redundant self-link", async () => {
    expect("ui.backToCatalog" in EN).toBe(false);
    expect("ui.backToCatalog" in ZH).toBe(false);
    expect("ui.navCatalog" in EN).toBe(false);
    expect("ui.navCatalog" in ZH).toBe(false);
    expect(EN["landing.ctaDirectory"]).toBe("Explore components");
    expect(ZH["landing.ctaDirectory"]).toBe("浏览组件");

    // Home hero CTA uses the direct component wording and points to Input detail.
    const home = renderAppAt("");
    const cta = screen.getByRole("button", { name: "Explore components" });
    expect(cta.textContent).toContain("Explore components");
    expect(home.container.querySelectorAll("[data-local-theme]").length).toBe(3);
    cleanup();

    const cases: Array<[string, NavRole]> = [
      ["tokens/palette", "design-token"],
      ["paper/materials", "component"],
      ["markdown/inline", "component"],
      ["i18n/lab", "component"],
      ["controls/input", "component"],
      ["controls/button", "component"],
    ];
    for (const [routeId, role] of cases) {
      renderAppAt(`#/${routeId}`);
      const h1 = await screen.findByRole("heading", { level: 1 });
      const header = h1.closest("header") as HTMLElement;
      expect(header, `${routeId} detail header`).not.toBeNull();

      const links = Array.from(header.querySelectorAll("a"));
      // Every link inside the detail header lives in the breadcrumb nav (zero replacement right-slot controls).
      for (const a of links) expect(a.closest("nav"), `${routeId} non-breadcrumb link`).not.toBeNull();
      // Domain-local links only: Home (#/) or a route in the current navRole domain.
      for (const a of links) {
        const href = a.getAttribute("href") ?? "";
        if (href === "#/" || href === "") continue;
        const target = href.replace(/^#\/?/, "").split("?")[0] ?? "";
        expect(getRouteNavRole(target), `${routeId} header link ${href} domain role`).toBe(role);
      }

      if (role !== "component") {
        expect(header.querySelector(`a[href="#/${DEFAULT_COMPONENT_ROUTE}"]`)).toBeNull();
      } else if (routeId === "controls/input") {
        // Domain breadcrumb link preserved once; legacy duplicate self-link removed.
        expect(links.map((a) => a.getAttribute("href"))).toEqual(["#/", `#/${DEFAULT_COMPONENT_ROUTE}`]);
      }
      cleanup();
      window.location.hash = "";
    }
  });

  it("search trigger uses canonical Button bare + SEARCH_TRIGGER (text-control) and palette shortcuts work", async () => {
    renderAppAt("#/");
    const btn = screen.getByLabelText(EN["search.title"]);
    expect(btn.tagName).toBe("BUTTON");
    expect(btn.getAttribute("title")).toBe(EN["search.title"]);
    expect(btn.className).toContain("card-sheen");
    expect(btn.className).toContain("text-control");
    expect(btn.className).toContain("h-9");
    expect(btn.className).toContain("w-9");
    expect(btn.className).not.toMatch(/\btext-(?:base|sm|lg|xl|2xl)\b/);
    expect(btn.querySelector("svg")?.getAttribute("class")).toContain("size-4");
    const hintWrap = btn.querySelector("[data-shortcut-hint]")!;
    expect(hintWrap).not.toBeNull();
    const kbdSpans = Array.from(hintWrap.querySelectorAll("span.font-mono"));
    expect(kbdSpans.length).toBe(2);
    for (const k of kbdSpans) expect(k.className).toContain("text-xs");

    fireEvent.click(btn);
    expect(await screen.findByRole("dialog")).toBeTruthy();
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull(), { timeout: 2000 });
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(await screen.findByRole("dialog", {}, { timeout: 2500 })).toBeTruthy();
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull(), { timeout: 2000 });
  });
});
