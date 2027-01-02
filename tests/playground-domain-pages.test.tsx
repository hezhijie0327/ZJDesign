import { LocaleProvider } from "@hezhijie0327/zjdesign/i18n";
import { TableOfContents } from "@hezhijie0327/zjdesign/layout";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "../playground/src/App.tsx";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { DEFAULT_COMPONENT_ROUTE, DESIGN_TOKEN_ROUTES } from "../playground/src/lib/taxonomy.ts";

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

describe("Domain-specific pages: Home orbit, Component List, Design Tokens, Skills & Guides", () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem("zj-design-lang", "en");
    localStorage.setItem("zj-theme", "light");
    window.location.hash = "";
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    window.location.hash = "";
  });

  it("canonical TableOfContents supports custom deep-link hrefs, onSelect and controlled activeId", () => {
    const items = [
      { id: "surface", text: "Surface", depth: 2 as const, href: "#/tokens/palette?section=surface" },
      { id: "status", text: "Status", depth: 2 as const, href: "#/tokens/palette?section=status" },
    ];
    const onSelect = vi.fn();
    const view = render(
      <LocaleProvider locale="en">
        <div id="surface" />
        <div id="status" />
        <TableOfContents activeId="status" items={items} onSelect={onSelect} />
      </LocaleProvider>,
    );
    const links = view.container.querySelectorAll("nav a");
    expect(links).toHaveLength(2);
    expect(links[0]!.getAttribute("href")).toBe("#/tokens/palette?section=surface");
    expect(links[1]!.getAttribute("aria-current")).toBe("location");
    fireEvent.click(links[0]!);
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect.mock.calls[0]![0]).toBe("surface");
    // Modified clicks stay native (never intercepted).
    expect(fireEvent.click(links[0]!, { ctrlKey: true })).toBe(true);
    view.unmount();
  });

  it("Home hero orbit badges are decorative non-links and never jump to routes", () => {
    const { container } = renderAppAt("");
    const orbitMarks = container.querySelectorAll("[data-hero-orbit]");
    expect(orbitMarks).toHaveLength(4);
    const orbitLayer = orbitMarks[0]!.parentElement as HTMLElement;
    expect(orbitLayer.getAttribute("aria-hidden")).toBe("true");
    expect(orbitLayer.className).toContain("pointer-events-none");
    for (const mark of orbitMarks) {
      expect(mark.querySelector("a")).toBeNull();
      expect(mark.querySelector("button")).toBeNull();
      expect(mark.textContent?.trim().length).toBeGreaterThan(0);
    }
    // The two real hero CTAs stay interactive. jsdom reports no Apple platform,
    // so the search CTA interpolates the Ctrl combo.
    expect(screen.getByRole("button", { name: EN["landing.ctaDirectory"] })).toBeTruthy();
    expect(screen.getByRole("button", { name: EN["landing.ctaSearch"].replaceAll("{keys}", "Ctrl K") })).toBeTruthy();
  });

  it("Component List goes straight into Button detail (first tree item) via top nav and hero CTA, with no catalog page", async () => {
    expect(DEFAULT_COMPONENT_ROUTE).toBe("controls/button");

    // Top nav click from Home lands directly on #/controls/button (Button detail with tree + workbench).
    const { container } = renderAppAt("");
    const compNav = desktopTopNavLinks(container).find((a) => a.textContent === EN["nav.components"]);
    expect(compNav?.getAttribute("href")).toBe("#/controls/button");
    fireEvent.click(compNav!);
    await screen.findByRole("heading", { level: 1, name: EN["demoTitle.actions.button"] }, { timeout: 8000 });
    await waitFor(() => expect(container.querySelector("[data-demo-doc]")).not.toBeNull(), { timeout: 8000 });
    expect(window.location.hash).toBe("#/controls/button");
    expect(container.querySelectorAll('[data-sidebar-domain="component"]')).toHaveLength(1);
    const activeTreeLink = container.querySelector('[data-sidebar-domain="component"] a[href="#/controls/button"]');
    expect(activeTreeLink?.getAttribute("aria-current")).toBe("page");
    // Breadcrumb reads Home > Component List > General, links to #/ and #/controls/button.
    const header = screen.getByRole("heading", { level: 1 }).closest("header") as HTMLElement;
    expect(Array.from(header.querySelectorAll("a")).map((a) => a.getAttribute("href"))).toEqual([
      "#/",
      "#/controls/button",
    ]);
    // No intermediate #/components links anywhere in the sidebar.
    expect(container.querySelector('a[href="#/components"]')).toBeNull();
    cleanup();

    // Hero CTA also lands on #/controls/button.
    renderAppAt("");
    fireEvent.click(screen.getByRole("button", { name: EN["landing.ctaDirectory"] }));
    expect(window.location.hash).toBe("#/controls/button");
    cleanup();
    window.location.hash = "";

    // #/components has NO special page — normal unknown-route Home fallback without any catalog grid.
    const legacy = renderAppAt("#/components");
    await waitFor(() => expect(legacy.container.querySelector("[data-local-theme]")).not.toBeNull());
    expect(legacy.container.querySelector("[data-component-catalog]")).toBeNull();
    expect(legacy.container.querySelectorAll("[data-sidebar-domain]")).toHaveLength(0);
  }, 30_000);

  it("Design Tokens default page uses LobeHub-style split scopes, role sections and hash-safe outline", async () => {
    const { container } = renderAppAt("#/tokens/palette");
    await screen.findByRole("heading", { level: 1, name: EN["demoTitle.tokens.palette"] }, { timeout: 8000 });
    await waitFor(() => expect(container.querySelector('[data-ref-section="shadow"]')).not.toBeNull(), {
      timeout: 8000,
    });

    // No left component-style tree sidebar on desktop reference pages; topic nav strip replaces it.
    expect(container.querySelectorAll('[data-sidebar-domain="design-token"]')).toHaveLength(0);
    const topicNav = container.querySelector("[data-token-topics]") as HTMLElement;
    expect(topicNav).not.toBeNull();
    for (const r of DESIGN_TOKEN_ROUTES) {
      expect(topicNav.querySelector(`a[href="#/${r}"]`)).not.toBeNull();
    }
    expect(topicNav.querySelector('a[aria-current="page"]')?.getAttribute("href")).toBe("#/tokens/palette");

    // Role-grouped reference sections, never wrapped in DemoDoc or specimen cards.
    const sectionIds = Array.from(container.querySelectorAll("[data-ref-section]")).map((el) =>
      el.getAttribute("data-ref-section"),
    );
    expect(sectionIds).toEqual(["surface", "ink", "accent", "line", "status", "chart", "materials", "shadow"]);
    expect(container.querySelector("[data-demo-doc]")).toBeNull();

    // Split light/dark swatch halves exist side by side regardless of site theme.
    const paperCard = container.querySelector('[data-token-card="paper"]') as HTMLElement;
    expect(paperCard).not.toBeNull();
    expect(paperCard.querySelector(".theme-light")).not.toBeNull();
    expect(paperCard.querySelector(".dark")).not.toBeNull();

    // Local-scope scenes exist AND carry the real theme scope classes (so --surface etc. resolve per tier).
    const lightScenes = container.querySelectorAll('[data-scope-tier="light"]');
    const darkScenes = container.querySelectorAll('[data-scope-tier="dark"]');
    const blackScenes = container.querySelectorAll('[data-scope-tier="black"]');
    expect(lightScenes.length).toBeGreaterThan(4);
    expect(darkScenes.length).toBeGreaterThan(4);
    expect(blackScenes.length).toBeGreaterThanOrEqual(2);
    for (const el of lightScenes) expect(el.classList.contains("theme-light")).toBe(true);
    for (const el of darkScenes) expect(el.classList.contains("dark")).toBe(true);
    for (const el of blackScenes) {
      expect(el.classList.contains("dark")).toBe(true);
      expect(el.classList.contains("black")).toBe(true);
    }

    // Outline links are hash-router-safe (never bare #id that would trigger Home).
    await waitFor(
      () => {
        expect(container.querySelectorAll(`nav[aria-label="${EN["docs.onThisPage"]}"] a`).length).toBe(8);
      },
      { timeout: 5000 },
    );
    const tocLinks = container.querySelectorAll(`nav[aria-label="${EN["docs.onThisPage"]}"] a`);
    for (const a of tocLinks) {
      const href = a.getAttribute("href") ?? "";
      expect(href.startsWith("#/tokens/palette?section=")).toBe(true);
    }

    // Clicking Status tones updates ?section= and active outline without leaving the page.
    const statusLink = Array.from(tocLinks).find((a) => a.textContent === EN["tokenRef.secStatus"])!;
    fireEvent.click(statusLink);
    await waitFor(() => expect(window.location.hash).toBe("#/tokens/palette?section=status"));
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(EN["demoTitle.tokens.palette"]);
    expect(container.querySelector('[data-ref-section="surface"]')).not.toBeNull();
    const activeToc = container.querySelectorAll(
      `nav[aria-label="${EN["docs.onThisPage"]}"] a[aria-current="location"]`,
    );
    expect(activeToc.length).toBeGreaterThan(0);
    for (const a of activeToc) expect(a.textContent).toBe(EN["tokenRef.secStatus"]);
  });

  it("every remaining design-token route renders its own reference sections inside the reference shell", async () => {
    const expectedSections: Record<string, string[]> = {
      "tokens/spacing": ["rhythm", "grid", "frame"],
      "tokens/phi": ["font", "constants", "type-scale", "type-roles", "modulor", "radius", "duration", "brand-phi"],
      "tokens/motion": ["easing", "duration-tracks", "keyframes"],
      "tokens/liquid": ["transfer", "meniscus", "streaming", "compose"],
      "data/token-scales": ["scales", "cssvar"],
    };
    for (const route of DESIGN_TOKEN_ROUTES) {
      const { container } = renderAppAt(`#/${route}`);
      await waitFor(
        () => {
          const h1 = container.querySelector("h1");
          expect(h1, `h1 on ${route}`).not.toBeNull();
          if (expectedSections[route]) {
            expect(container.querySelectorAll("[data-ref-section]").length).toBeGreaterThan(0);
          } else if (route === "tokens/fragments") {
            expect(container.querySelector("[data-fragment-name]")).not.toBeNull();
          }
        },
        { timeout: 8000 },
      );
      expect(container.querySelector("[data-demo-doc]")).toBeNull();
      expect(screen.queryByRole("button", { name: EN["ui.resetDemo"] })).toBeNull();
      if (expectedSections[route]) {
        const ids = Array.from(container.querySelectorAll("[data-ref-section]")).map((el) =>
          el.getAttribute("data-ref-section"),
        );
        expect(ids).toEqual(expectedSections[route]);
      }
      cleanup();
      window.location.hash = "";
    }
  });

  it("ZH copy resolves for all new domain page labels without raw keys", async () => {
    localStorage.setItem("zj-design-lang", "zh");
    for (const key of Object.keys(EN) as Array<keyof typeof EN>) {
      if (/^(tokenRef\.|skillsPage\.|docs\.)/.test(key)) {
        expect(ZH[key], `ZH key ${key}`).toBeTruthy();
        expect(ZH[key]).not.toBe(key);
      }
    }
    const { container } = renderAppAt("#/skills/docs");
    await screen.findByRole("heading", { level: 1, name: ZH["demoTitle.skills.docs"] });
    await waitFor(() => expect(container.querySelector("[data-skills-page]")).not.toBeNull(), { timeout: 8000 });
    expect(container.textContent).toContain(ZH["skillsPage.workflowTitle"]);
    expect(container.textContent).toContain(ZH["skillsPage.indexLead"]);
    expect(container.textContent).not.toContain("skillsPage.");
    cleanup();
  });

  it("Skills & Guides renders formatted guides, lazy SKILL.md previews, reader and searchable .md index", async () => {
    const mdByPath: Record<string, string> = {
      "/skills.md": "---\nname: zjdesign\n---\n# ZJDesign\n\n## Setup\n\nManifest skill body.\n",
      "/llms.txt":
        "# ZJDesign Index\n\n## Components\n\n- [Button ref](/skills/controls/button.md): Button markdown reference\n",
      "/skills/design-tokens.md":
        "# Design Tokens Guide\n\nRendered guide prose here.\n\n| Token | Value |\n| --- | --- |\n| --ink | #1e1b16 |\n",
      "/skills/setup-and-styling.md": "# Setup Guide\n\nSetup guide body prose.\n",
      "/skills/zj-brand-favicon/SKILL.md":
        "---\nname: zj-brand-favicon\ndescription: Favicons\n---\n# Favicon Skill Heading\n\nFavicon skill body content.\n",
      "/skills/controls/button.md": "# Button Reference\n\nComponent button reference body.\n",
    };
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      const path = url.startsWith("http") ? new URL(url).pathname : url.split("?")[0]!;
      const body = mdByPath[path];
      if (!body) return new Response("not found", { status: 404 });
      return new Response(body, { status: 200 });
    });
    vi.stubGlobal("fetch", fetchMock);

    const { container } = renderAppAt("#/skills/docs");
    await screen.findByRole("heading", { level: 1, name: EN["demoTitle.skills.docs"] });
    await waitFor(() => expect(container.querySelector("[data-skills-page]")).not.toBeNull(), { timeout: 8000 });
    // No specimen bench toolbar and no PostNav on the skill reference page.
    expect(screen.queryByRole("toolbar")).toBeNull();
    expect(container.querySelector("nav.print-hide")).toBeNull();

    // Guides render formatted markdown by default (tables, no leading # raw text).
    await screen.findByText("Rendered guide prose here.", undefined, { timeout: 10_000 });
    expect(container.querySelector("table")).not.toBeNull();
    expect(await screen.findByText("Setup guide body prose.", undefined, { timeout: 10_000 })).toBeTruthy();

    // Repo skill SKILL.md files are NOT fetched until preview is clicked.
    expect(fetchMock.mock.calls.some((c) => String(c[0]).includes("SKILL.md"))).toBe(false);
    expect(screen.getByText("zj-brand-deck")).toBeTruthy();
    expect(screen.getByText("zj-brand-favicon")).toBeTruthy();

    const faviconCard = screen.getByText("zj-brand-favicon").closest("article") as HTMLElement;
    fireEvent.click(within(faviconCard).getByRole("button", { name: EN["skillsPage.previewSkill"] }));
    expect(await within(faviconCard).findByText("Favicon skill body content.")).toBeTruthy();
    expect(fetchMock.mock.calls.some((c) => String(c[0]) === "/skills/zj-brand-favicon/SKILL.md")).toBe(true);
    // Deck skill still unfetched (per-card lazy).
    expect(fetchMock.mock.calls.some((c) => String(c[0]) === "/skills/zj-brand-deck/SKILL.md")).toBe(false);

    // Reader defaults to Markdown preview for /skills.md too (frontmatter stripped, no raw pre block).
    const readerSection = container.querySelector("#skill-reader") as HTMLElement;
    expect(
      within(readerSection).getByRole("radio", { name: EN["docs.previewMode"] }).getAttribute("aria-checked"),
    ).toBe("true");
    await waitFor(() => {
      expect(readerSection.textContent).toContain("Manifest skill body.");
    });
    expect(readerSection.textContent).not.toContain("name: zjdesign");

    // Switching to Raw still shows verbatim source including frontmatter.
    fireEvent.click(within(readerSection).getByRole("radio", { name: EN["docs.rawMode"] }));
    await waitFor(() => {
      expect(readerSection.querySelector("pre")?.textContent).toContain("name: zjdesign");
    });

    // /llms.txt also opens in Markdown preview by default when its tab is clicked.
    fireEvent.click(within(readerSection).getByRole("button", { name: "/llms.txt" }));
    await within(readerSection).findByRole("link", { name: /Button ref/ });
    expect(readerSection.textContent).toContain("Button markdown reference");
    expect(readerSection.textContent).not.toContain("- [Button ref]");

    // Component .md index search + Read loads that reference into the reader.
    const search = screen.getByLabelText(EN["skillsPage.indexSearchLabel"]);
    fireEvent.change(search, { target: { value: "controls/button" } });
    await waitFor(() => {
      expect(container.querySelector('[data-ref-doc="controls/button"]')).not.toBeNull();
      expect(container.querySelector('[data-ref-doc="controls/icon-button"]')).toBeNull();
    });
    const row = container.querySelector('[data-ref-doc="controls/button"]') as HTMLElement;
    fireEvent.click(within(row).getByRole("button", { name: EN["skillsPage.readDoc"] }));
    await waitFor(() => {
      expect(readerSection.textContent).toContain("Component button reference body.");
      expect(readerSection.textContent).toContain("/skills/controls/button.md");
    });
    expect(fetchMock.mock.calls.some((c) => String(c[0]) === "/skills/controls/button.md")).toBe(true);
  }, 30_000);
});
