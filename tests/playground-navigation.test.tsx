import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "../playground/src/App.tsx";
import { ComponentDirectory, getComponentIndex } from "../playground/src/ComponentDirectory.tsx";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { CATEGORY_ROUTE_IDS, DESIGN_TOKEN_ROUTES, SKILL_ROUTES } from "../playground/src/lib/taxonomy.ts";
import { SidebarNav } from "../playground/src/SidebarNav.tsx";
import { getRegistryRoutes } from "./playgroundInventory.ts";

const ALL_ROUTE_IDS = new Set(getRegistryRoutes().map((r) => r.routeKey));
const FORMS_COMPONENT_ROUTES = CATEGORY_ROUTE_IDS["forms-input"].filter((r) => !SKILL_ROUTES.includes(r));

function renderAt(node: React.ReactElement, hash = "") {
  window.location.hash = hash;
  return render(<I18nProvider>{node}</I18nProvider>);
}

function renderAppAt(hash: string) {
  return renderAt(<App />, hash);
}

function desktopTopNavLinks(container: HTMLElement): HTMLAnchorElement[] {
  const nav = container.querySelector("header[data-zj-bar] nav");
  expect(nav).not.toBeNull();
  return Array.from(nav!.querySelectorAll("a"));
}

function renderedCardRoutes(container: HTMLElement): string[] {
  return Array.from(container.querySelectorAll("a.card-sheen[href]"))
    .map((a) => (a.getAttribute("href") ?? "").replace(/^#\//, ""))
    .filter((r) => ALL_ROUTE_IDS.has(r));
}

function pickSelectOption(label: string, optionText: string | RegExp) {
  fireEvent.click(screen.getByRole("combobox", { name: label }));
  const matcher =
    typeof optionText === "string"
      ? (name: string) => name === optionText || name.startsWith(`${optionText} (`)
      : (name: string) => optionText.test(name);
  const options = screen.getAllByRole("option").filter((el) => matcher(el.textContent ?? ""));
  expect(options.length, `option matching ${String(optionText)} for ${label}`).toBe(1);
  fireEvent.click(options[0]!);
}

describe("Playground Wave 1 — three-entry navigation, directory filters and mobile tree", () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem("zj-design-lang", "en");
    localStorage.setItem("zj-theme", "light");
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    window.location.hash = "";
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    window.location.hash = "";
  });

  it("has exactly Home / Design Token / Component List in top nav (EN + ZH) and active rules for token vs non-token routes", () => {
    expect(EN["nav.components"]).toBe("Component List");
    expect(ZH["nav.components"]).toBe("组件列表");
    expect(EN["nav.tokens"]).toBe("Design Token");
    expect(ZH["nav.tokens"]).toBe("设计令牌");

    const { container } = renderAppAt("");
    let links = desktopTopNavLinks(container);
    expect(links.map((a) => a.getAttribute("href"))).toEqual(["#/", "#/tokens", "#/components"]);
    expect(links.map((a) => a.textContent)).toEqual(["Home", "Design Token", "Component List"]);
    expect(links[0]!.getAttribute("aria-current")).toBe("page");
    // No Paper / AI / i18n links in the desktop top nav.
    expect(links.some((a) => (a.getAttribute("href") ?? "").startsWith("#/paper"))).toBe(false);
    expect(links.some((a) => (a.getAttribute("href") ?? "").startsWith("#/ai"))).toBe(false);
    expect(links.some((a) => (a.getAttribute("href") ?? "").startsWith("#/i18n"))).toBe(false);
    cleanup();

    const cases: Array<[string, string | null]> = [
      ["#/components", "#/components"],
      ["#/controls/button", "#/components"],
      ["#/paper/tape", "#/components"],
      ["#/ai/chat-kit", "#/components"],
      ["#/i18n/lab", "#/components"],
      ["#/tokens", "#/tokens"],
      ["#/tokens/palette", "#/tokens"],
      ["#/paper/materials", "#/tokens"],
    ];
    for (const [hash, activeHref] of cases) {
      const r = renderAppAt(hash);
      links = desktopTopNavLinks(r.container);
      expect(links).toHaveLength(3);
      const active = links.filter((a) => a.getAttribute("aria-current") === "page");
      if (activeHref === null) expect(active).toHaveLength(0);
      else expect(active.map((a) => a.getAttribute("href"))).toEqual([activeHref]);
      cleanup();
    }
  });

  it("defaults directory to component role (227) with accurate category counts, curated order, and one primary category", () => {
    const { container } = renderAt(<ComponentDirectory />, "#/components");
    expect(container.textContent).toContain("10 categories · 227 component pages");
    expect((screen.getByRole("combobox", { name: "Category" }) as HTMLButtonElement).textContent).toContain(
      "All categories (227)",
    );

    // Category overview exposes the 10 curated categories; clicking Forms & Input filters to its 27 routes.
    pickSelectOption("Category", "Forms & Input");
    expect(window.location.hash).toBe("#/components?category=forms-input");
    expect(screen.getByText("Showing 24 of 27 pages")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Show all 27" }));
    const routes = renderedCardRoutes(container);
    expect(routes).toHaveLength(27);
    expect(new Set(routes).size).toBe(27);
    expect(new Set(routes)).toEqual(new Set(FORMS_COMPONENT_ROUTES));
    // Curated order (not alphabetical): input/textarea/search-box precede date/color pickers and field/settings.
    expect(routes.slice(0, 4)).toEqual([
      "controls/input",
      "controls/textarea",
      "controls/search-box",
      "feedback/auto-grow",
    ]);
    expect(routes.indexOf("controls/input")).toBeLessThan(routes.indexOf("controls/date-picker"));
  });

  it("URL-syncs q/category/tier/role/view via replaceState without hashchange, scroll jumps, or per-keystroke history spam", async () => {
    renderAppAt("#/components");
    await screen.findByText("10 categories · 227 component pages");

    const hashSpy = vi.fn();
    const scrollSpy = vi.spyOn(window, "scrollTo");
    const replaceSpy = vi.spyOn(window.history, "replaceState");
    const lengthBefore = window.history.length;
    window.addEventListener("hashchange", hashSpy);
    scrollSpy.mockClear();
    try {
      const search = screen.getByRole("textbox", { name: EN["search.title"] });
      for (const ch of ["p", "pa", "pal", "pale", "palet", "palette"]) {
        fireEvent.change(search, { target: { value: ch } });
      }
      expect(window.history.length).toBe(lengthBefore);
      expect(hashSpy).not.toHaveBeenCalled();
      expect(scrollSpy).not.toHaveBeenCalled();
      expect(replaceSpy).toHaveBeenCalled();
      expect(window.location.hash).toContain("q=palette");

      // Search reaches design-token routes (tokens/palette) even while role filter is component.
      const container = document.body;
      expect(renderedCardRoutes(container)).toContain("tokens/palette");

      // Pick tier filter -> URL updates via replaceState only.
      pickSelectOption("Physical tier", /^Element/);
      expect(window.location.hash).toContain("tier=Element");
      expect(hashSpy).not.toHaveBeenCalled();
      expect(scrollSpy).not.toHaveBeenCalled();
      expect(window.history.length).toBe(lengthBefore);

      // Simulated Back restoring a previously pushed directory entry URL restores filter state.
      const savedHash = "#/components?category=forms-input";
      window.history.replaceState(null, "", savedHash);
      await act(async () => {
        window.dispatchEvent(new HashChangeEvent("hashchange"));
        window.dispatchEvent(new PopStateEvent("popstate"));
      });
      await waitFor(() => expect(window.location.hash).toBe(savedHash));
      expect(screen.getByText("Showing 24 of 27 pages")).toBeTruthy();
    } finally {
      window.removeEventListener("hashchange", hashSpy);
    }
  });

  it("keeps design-token (15), skill (24) and all (266) reachable via role filters and search", () => {
    const { container } = renderAt(<ComponentDirectory />, "#/components");

    pickSelectOption("Role", "Design tokens & styles");
    expect(screen.getByText("Showing 15 of 15 pages")).toBeTruthy();
    let routes = renderedCardRoutes(container);
    expect(new Set(routes)).toEqual(new Set(DESIGN_TOKEN_ROUTES));
    expect(window.location.hash).toContain("role=design-token");

    pickSelectOption("Role", "Skills & guides");
    expect(screen.getByText("Showing 24 of 24 pages")).toBeTruthy();
    routes = renderedCardRoutes(container);
    expect(new Set(routes)).toEqual(new Set(SKILL_ROUTES));

    pickSelectOption("Role", "All pages");
    expect(screen.getByText("Showing 24 of 266 pages")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Show all 266" }));
    routes = renderedCardRoutes(container);
    expect(routes).toHaveLength(266);
    expect(new Set(routes).size).toBe(266);

    // Physical tier filter narrows component routes by physical tier.
    pickSelectOption("Role", "Components");
    pickSelectOption("Physical tier", /^Atom/);
    const atomCountMatch = (screen.getByText(/Showing .* of \d+ pages/).textContent ?? "").match(/of (\d+) pages/);
    const atomCount = Number(atomCountMatch?.[1]);
    expect(atomCount).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: `Show all ${atomCount}` }));
    routes = renderedCardRoutes(container);
    expect(routes).toHaveLength(atomCount);
  });

  it("keeps the A–Z 389-token index decoupled from navRole and synced via view=components", () => {
    const { container } = renderAt(<ComponentDirectory />, "#/components?role=design-token");
    // Switch role back is irrelevant to A–Z index: it always indexes 389 tokens.
    fireEvent.click(screen.getByRole("radio", { name: /^A–Z \(389\)$/ }));
    expect(window.location.hash).toContain("view=components");
    expect(getComponentIndex()).toHaveLength(389);

    const search = screen.getByRole("textbox", { name: EN["search.title"] });
    fireEvent.change(search, { target: { value: "LocaleProvider" } });
    const links = Array.from(container.querySelectorAll("a[href='#/i18n/lab']"));
    expect(links.some((a) => a.textContent?.includes("LocaleProvider"))).toBe(true);

    fireEvent.change(search, { target: { value: "LanguageToggle" } });
    expect(container.querySelector('a[href="#/brand/theme-glyphs"]')).not.toBeNull();
  });

  it("sidebar reaches all 266 routes across sections, preserves manual expansion, and searches tags", () => {
    const { container, rerender } = render(
      <I18nProvider>
        <SidebarNav currentRoute="controls/input" variant="rail" />
      </I18nProvider>,
    );
    const nav = container.querySelector("nav")!;

    // Initial active category (forms-input) is expanded; manually expand general.
    const sectionButtons = Array.from(
      nav.parentElement!.querySelectorAll("button[aria-expanded]"),
    ) as HTMLButtonElement[];
    const generalBtn = sectionButtons.find((b) => b.textContent?.includes("General"))!;
    const formsBtn = sectionButtons.find((b) => b.textContent?.includes("Forms & Input"))!;
    expect(formsBtn.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(generalBtn);
    expect(generalBtn.getAttribute("aria-expanded")).toBe("true");

    // Route change adds active category without wiping manually expanded sections.
    rerender(
      <I18nProvider>
        <SidebarNav currentRoute="data/table" variant="rail" />
      </I18nProvider>,
    );
    const buttonsAfter = Array.from(
      nav.parentElement!.querySelectorAll("button[aria-expanded]"),
    ) as HTMLButtonElement[];
    expect(buttonsAfter.find((b) => b.textContent?.includes("General"))!.getAttribute("aria-expanded")).toBe("true");
    expect(buttonsAfter.find((b) => b.textContent?.includes("Data Display"))!.getAttribute("aria-expanded")).toBe(
      "true",
    );

    // Search narrows with tags and alias ActionIconGroup -> controls/groups; clearing restores manual state.
    const search = screen.getByRole("textbox", { name: EN["ui.sidebarFilterPh"] });
    fireEvent.change(search, { target: { value: "ActionIconGroup" } });
    expect(container.querySelector('a[href="#/controls/groups"]')).not.toBeNull();
    expect(container.textContent).toContain("1 matches");

    fireEvent.change(search, { target: { value: "formatDate" } });
    expect(container.querySelector('a[href="#/i18n/format"]')).not.toBeNull();

    fireEvent.change(search, { target: { value: "" } });
    expect(container.textContent).toContain("266 pages");
    // Manual expansion of General survived search; manual collapse works.
    const generalAfter = (
      Array.from(nav.parentElement!.querySelectorAll("button[aria-expanded]")) as HTMLButtonElement[]
    ).find((b) => b.textContent?.includes("General"))!;
    expect(generalAfter.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(generalAfter);
    expect(generalAfter.getAttribute("aria-expanded")).toBe("false");

    // Expand all -> all 266 routes present as links in the nav tree.
    fireEvent.click(screen.getByRole("button", { name: EN["ui.expandAll"] }));
    const hrefs = Array.from(nav.querySelectorAll('a[href^="#/"]'))
      .map((a) => (a.getAttribute("href") ?? "").replace(/^#\//, ""))
      .filter((h) => ALL_ROUTE_IDS.has(h));
    expect(hrefs).toHaveLength(266);
    expect(new Set(hrefs).size).toBe(266);
  });

  it("opens mobile component tree drawer with sheet SidebarNav and closes on route change and link click", async () => {
    const { container } = renderAppAt("#/controls/button");
    await screen.findByRole("heading", { level: 1, name: "Button" });

    // Breadcrumb category links to the filtered directory.
    const breadcrumb = container.querySelector('nav[aria-label="More demos"]')!;
    expect(breadcrumb.querySelector('a[href="#/components?category=general"]')).not.toBeNull();

    const trigger = screen.getByRole("button", { name: "Component tree" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(trigger);
    const dialog = await screen.findByRole("dialog", { name: "Component tree" });
    expect(dialog.querySelector('a[href="#/controls/icon-button"]')).not.toBeNull();

    // Programmatic route change closes drawer (key remount + open reset).
    await act(async () => {
      window.location.hash = "#/controls/icon-button";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Component tree" })).toBeNull(), {
      timeout: 2000,
    });
    await screen.findByRole("heading", { level: 1, name: "IconButton" });

    // Re-open and close via link click inside sheet.
    fireEvent.click(screen.getByRole("button", { name: "Component tree" }));
    const dialog2 = await screen.findByRole("dialog", { name: "Component tree" });
    fireEvent.click(within(dialog2).getByRole("button", { name: EN["ui.expandAll"] }));
    fireEvent.click(dialog2.querySelector('a[href="#/controls/input"]')!);
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Component tree" })).toBeNull(), { timeout: 2000 });
    expect(window.location.hash).toBe("#/controls/input");
  });

  it("renders canonical SEARCH_TRIGGER search button on Button bare with text-control label and working palette shortcuts", async () => {
    renderAppAt("#/");
    const btn = screen.getByRole("button", { name: EN["search.title"] });
    expect(btn.tagName).toBe("BUTTON");
    expect(btn.getAttribute("title")).toBe(EN["search.title"]);
    expect(btn.className).toContain("card-sheen");
    expect(btn.className).toContain("text-control");
    expect(btn.className).toContain("h-9");
    expect(btn.className).toContain("w-9");
    expect(btn.className).not.toMatch(/\btext-(?:base|sm|lg|xl|2xl)\b/);
    expect(btn.querySelector("svg")?.getAttribute("class")).toContain("size-4");
    const hintWrap = btn.querySelector("[data-shortcut-hint]");
    expect(hintWrap).not.toBeNull();
    const kbdSpans = Array.from(hintWrap!.querySelectorAll("span.font-mono"));
    expect(kbdSpans.length).toBe(2);
    for (const k of kbdSpans) expect(k.className).toContain("text-xs");

    // Lazy CommandPalette opens on click, closes on Ctrl+K, reopens and closes via Ctrl+K.
    fireEvent.click(btn);
    expect(await screen.findByRole("dialog")).toBeTruthy();
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull(), { timeout: 2000 });
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(await screen.findByRole("dialog", {}, { timeout: 2500 })).toBeTruthy();
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull(), { timeout: 2000 });
  });

  it("renders lightweight #/tokens hub with all 15 design-token routes and opens filtered directory", async () => {
    const { container } = renderAppAt("#/tokens");
    await screen.findByRole("heading", { level: 1, name: EN["hub.title"] });
    const cardRoutes = renderedCardRoutes(container);
    expect(cardRoutes).toHaveLength(15);
    expect(new Set(cardRoutes)).toEqual(new Set(DESIGN_TOKEN_ROUTES));

    const links = desktopTopNavLinks(container);
    expect(links).toHaveLength(3);
    expect(links[1]!.getAttribute("aria-current")).toBe("page");

    const headerBtn = screen.getAllByRole("button", { name: EN["hub.filterInDirectory"] })[0]!;
    fireEvent.click(headerBtn);
    expect(window.location.hash).toBe("#/components?role=design-token");
    await screen.findByRole("heading", { level: 1, name: "Component List" });
    await waitFor(() => expect(screen.getByText("Showing 15 of 15 pages")).toBeTruthy());
  });
});
