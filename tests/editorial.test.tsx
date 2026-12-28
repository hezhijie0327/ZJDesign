import { SiGithub } from "@icons-pack/react-simple-icons";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { OgCard } from "../src/brand/index.ts";
import { GiscusComments } from "../src/comments/index.ts";
import {
  AuthorCard,
  BackLink,
  CommandPalette,
  LockScreen,
  MobileMenu,
  NotFound,
  PostList,
  SiteNav,
  TagList,
  ViewAllLink,
} from "../src/components/index.ts";
import { DECK_NOSCRIPT_CSS } from "../src/deck/index.ts";
import { LocaleProvider } from "../src/i18n/index.ts";
import { StoryBar } from "../src/layout/index.ts";
import { formatDateISO } from "../src/lib/format.ts";
import { deckCallouts, ensureKatexStyles, MARP_THEME_CSS, Prose, renderDeckEmbed } from "../src/markdown/index.ts";
import { FailedImage } from "../src/media/index.ts";
import { PrintButton } from "../src/print/index.ts";

afterEach(() => {
  cleanup();
});

const PALETTE_LABELS = {
  title: "Search",
  inputLabel: "Search query",
  placeholder: "Type to search…",
  results: "Results",
  loading: "Loading…",
  noResults: "No results",
  empty: "Empty",
  hintSelect: "Select",
  hintOpen: "Open",
  hintClose: "Close",
};

const LOCK_LABELS = {
  eyebrow: "SEALED",
  title: "Locked post",
  description: "Enter passphrase",
  label: "Passphrase",
  placeholder: "••••",
  show: "Show",
  hide: "Hide",
  submit: "Unlock",
  pending: "Unlocking…",
  wrong: "Wrong passphrase",
};

describe("CommandPalette", () => {
  it("opens via custom event, ranks title > tags > description, and selects via keyboard", async () => {
    // jsdom lacks scrollIntoView on elements
    Element.prototype.scrollIntoView = vi.fn();
    const onSelect = vi.fn();
    const items = [
      { id: "desc", title: "Alpha", description: "mentions rust here" },
      { id: "tag", title: "Beta", tags: ["rust"] },
      { id: "title", title: "Rust Guide" },
    ];

    render(<CommandPalette items={items} labels={PALETTE_LABELS} onSelect={onSelect} openEvent="open-palette" />);

    expect(screen.queryByRole("dialog")).toBeNull();

    fireEvent(window, new CustomEvent("open-palette"));
    const input = await screen.findByRole("combobox");
    const editable = input.querySelector('[contenteditable="true"]') as HTMLElement;
    await waitFor(() => expect(document.activeElement).toBe(editable));
    fireEvent.paste(editable, {
      clipboardData: {
        getData: (type: string) => (type === "text/plain" || type === "text" ? "rust" : ""),
        types: ["text/plain"],
      },
    });

    await waitFor(() => expect(screen.getAllByRole("option")[0]?.textContent).toContain("Rust Guide"));
    const options = screen.getAllByRole("option");
    expect(options).toHaveLength(3);
    expect(options[0]?.textContent).toContain("Rust Guide");
    expect(options[1]?.textContent).toContain("Beta");
    expect(options[2]?.textContent).toContain("Alpha");

    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSelect).toHaveBeenCalledWith(items[1]);
  });

  it("applies visible accent hover face on pointer mouseEnter and tracks aria-selected", async () => {
    Element.prototype.scrollIntoView = vi.fn();
    render(
      <CommandPalette
        items={[
          { id: "a", title: "Alpha" },
          { id: "b", title: "Beta" },
        ]}
        labels={PALETTE_LABELS}
        onSelect={vi.fn()}
        openEvent="open-palette-hover"
      />,
    );
    fireEvent(window, new CustomEvent("open-palette-hover"));
    await screen.findByRole("combobox");
    const options = screen.getAllByRole("option");
    const second = options[1] as HTMLElement;
    fireEvent.mouseEnter(second);
    expect(second.getAttribute("aria-selected")).toBe("true");
    expect(second.className).toContain("bg-accent-soft");
    expect(options[0]?.getAttribute("aria-selected")).toBe("false");
  });

  it("focuses the search input once the surface mounts (regression: focus raced the portal)", async () => {
    Element.prototype.scrollIntoView = vi.fn();
    render(
      <CommandPalette
        items={[{ id: "a", title: "Alpha" }]}
        labels={PALETTE_LABELS}
        onSelect={vi.fn()}
        openEvent="open-palette-focus"
      />,
    );
    fireEvent(window, new CustomEvent("open-palette-focus"));
    const input = await screen.findByRole("combobox");
    const editable = input.querySelector('[contenteditable="true"]') as HTMLElement;
    await waitFor(() => expect(document.activeElement).toBe(editable));
  });
});

describe("LockScreen", () => {
  it("toggles passphrase visibility and surfaces wrong-passphrase alert while keeping input", async () => {
    const onSubmit = vi.fn().mockResolvedValue(false);
    render(<LockScreen labels={LOCK_LABELS} onSubmit={onSubmit} seed="secret-post" />);

    const input = screen.getByLabelText("Passphrase") as HTMLInputElement;
    const submit = screen.getByRole("button", { name: "Unlock" }) as HTMLButtonElement;
    expect(submit.disabled).toBe(true);
    expect(input.type).toBe("password");

    fireEvent.click(screen.getByRole("button", { name: "Show" }));
    expect(input.type).toBe("text");

    fireEvent.change(input, { target: { value: "wrong-key" } });
    expect(submit.disabled).toBe(false);

    fireEvent.submit(input.closest("form") as HTMLFormElement);
    await waitFor(() => {
      expect(screen.getByRole("alert").textContent).toBe("Wrong passphrase");
    });
    expect(onSubmit).toHaveBeenCalledWith("wrong-key");
    expect(input.value).toBe("wrong-key");
  });
});

describe("editorial atoms & cards", () => {
  it("renders PostList, TagList exclude/links, BackLink and ViewAllLink", () => {
    render(
      <div>
        <BackLink href="/blogs/" label="Back to posts" />
        <PostList
          items={[
            {
              slug: "hello",
              title: "Hello Paper",
              date: "2026-12-02",
              meta: "4 min",
              category: "Tech",
              description: "Warm paper notes",
              tags: ["Tech", "Design"],
              locked: true,
            },
          ]}
          labels={{ locked: "Locked", deck: "Deck" }}
        />
        <TagList hrefFor={(tag) => `/tags/${tag}/`} tags={["Design", "Notes"]} />
        <ViewAllLink href="/blogs/" label="View all" />
      </div>,
    );

    expect(screen.getByRole("link", { name: "Back to posts" }).getAttribute("href")).toBe("/blogs/");
    expect(screen.getByRole("link", { name: "View all" }).getAttribute("href")).toBe("/blogs/");
    expect(screen.getByRole("link", { name: "#Design" }).getAttribute("href")).toBe("/tags/Design/");
    expect(screen.getByText("Hello Paper")).toBeTruthy();
    expect(screen.getByText("Warm paper notes")).toBeTruthy();
    // Category "Tech" is excluded from the PostList's TagList
    expect(screen.queryByText("#Tech")).toBeNull();
  });

  it("renders AuthorCard fallback, FailedImage, StoryBar and SiGithub", () => {
    render(
      <div>
        <AuthorCard name="ZJ" postmark={{ top: "CC", bottom: "BY-NC-SA" }} subtitle="License note" />
        <FailedImage alt="Missing diagram" caption />
        <StoryBar label="CHAPTERS" sections={[{ id: "s1", no: "01", label: "Intro" }]} />
        <SiGithub data-testid="gh" />
      </div>,
    );

    expect(screen.getByText("ZJ")).toBeTruthy();
    expect(screen.getByText("BY-NC-SA")).toBeTruthy();
    expect(screen.getByText("Missing diagram")).toBeTruthy();
    expect(screen.getByRole("navigation", { name: "CHAPTERS" })).toBeTruthy();
    expect(screen.getByTestId("gh").tagName.toLowerCase()).toBe("svg");
  });

  it("StoryBar recentres the active section link inside the narrow horizontal row", () => {
    // Reduced motion makes animateScroll apply its target instantly, so the
    // recentring offset is assertable without advancing rAF frames.
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    let rectSpy: ReturnType<typeof vi.spyOn> | null = null;
    try {
      const sections = [
        { id: "sb-s1", no: "01", label: "One" },
        { id: "sb-s2", no: "02", label: "Two" },
        { id: "sb-s3", no: "03", label: "Three" },
      ];
      // Empty sections first so the row exists before geometry stubbing; the
      // spy's ids key changes on rerender, which re-runs its effect — all
      // anchors sit above the reading band (zero rects), so the last wins.
      const page = (barSections: typeof sections) => (
        <div>
          <div id="sb-s1" />
          <div id="sb-s2" />
          <div id="sb-s3" />
          <StoryBar label="CHAPTERS" sections={barSections} />
        </div>
      );
      const { rerender } = render(page([]));
      const row = screen.getByRole("navigation", { name: "CHAPTERS" }).querySelector(".overflow-x-auto") as HTMLElement;
      Object.defineProperty(row, "scrollWidth", { configurable: true, value: 800 });
      Object.defineProperty(row, "clientWidth", { configurable: true, value: 320 });
      rectSpy = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function rectForRecentre(
        this: HTMLElement,
      ) {
        if (this === row) {
          return new DOMRect(0, 0, 320, 44);
        }
        if (this instanceof HTMLAnchorElement) {
          return new DOMRect(400, 0, 80, 28);
        }
        return new DOMRect(0, 0, 0, 0);
      });

      rerender(page(sections));
      expect(row.querySelector('a[aria-current="location"]')?.textContent).toContain("Three");
      // Link centre 440 recentres inside the 320px row: 440 - 160 = 280,
      // clamped to [0, scrollWidth - clientWidth] = [0, 480].
      expect(row.scrollLeft).toBe(280);
    } finally {
      rectSpy?.mockRestore();
      window.matchMedia = originalMatchMedia;
    }
  });

  it("renders PrintButton and closes MobileMenu on Escape", () => {
    const onClose = vi.fn();
    render(
      <div>
        <PrintButton brand="ZJBlog" label="Print" title="Hello" />
        <MobileMenu id="nav-sheet" label="Mobile navigation" onClose={onClose} open>
          <a href="/blogs/">Blogs</a>
        </MobileMenu>
      </div>,
    );

    expect(screen.getByRole("button", { name: "Print" }).className).toContain("print-hide");
    expect(screen.getByRole("navigation", { name: "Mobile navigation" }).id).toBe("nav-sheet");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("renders SiteNav with active pill, opens the sheet, and folds it on item click", async () => {
    Element.prototype.scrollIntoView = vi.fn();
    render(
      <SiteNav
        brand={<span>ZJ</span>}
        collapseKey="/blogs/"
        items={[
          { active: true, href: "/blogs/", label: "Blogs" },
          { href: "/about/", label: "About" },
        ]}
        labels={{ close: "Close menu", menu: "Mobile navigation", open: "Open menu" }}
        menuId="site-sheet"
      />,
    );

    // Desktop link carries aria-current; hamburger renders folded
    expect(screen.getByRole("link", { name: "Blogs" }).getAttribute("aria-current")).toBe("page");
    const hamburger = screen.getByRole("button", { name: "Open menu" });
    expect(hamburger.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(hamburger);
    expect(screen.getByRole("button", { name: "Close menu" }).getAttribute("aria-expanded")).toBe("true");

    // The sheet mounts collapsed (0fr) and becomes accessible once expanded
    const sheet = await screen.findByRole("navigation", { name: "Mobile navigation" });
    fireEvent.click(sheet.querySelector('a[href="/about/"]') as HTMLElement);
    expect(screen.getByRole("button", { name: "Open menu" }).getAttribute("aria-expanded")).toBe("false");
  });

  it("renders NotFound, Prose code-card copy labels, and exports deck helpers", () => {
    const onKatex = vi.fn();
    render(
      <div>
        <NotFound actionLabel="Back home" description="Page missing" />
        <Prose
          html='<div class="code-card"><div class="code-card-head"><button class="copy-code" type="button">Raw</button></div><pre><code>hello</code></pre></div>'
          labels={{ copyCode: "Copy snippet" }}
          needsKatex
          onNeedsKatex={onKatex}
        />
      </div>,
    );

    expect(screen.getByRole("heading", { level: 1, name: "404" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Back home" }).getAttribute("href")).toBe("/");
    expect(screen.getByRole("button", { name: "Copy snippet" })).toBeTruthy();
    expect(onKatex).toHaveBeenCalledTimes(1);
    expect(DECK_NOSCRIPT_CSS).toContain("deck-stage");
    expect(MARP_THEME_CSS).toContain("@theme zjblog");
    expect(typeof deckCallouts).toBe("function");
    expect(formatDateISO("2026-12-02")).toBe("2026/12/02");

    ensureKatexStyles("/katex.min.css");
    ensureKatexStyles("/katex.min.css");
    expect(document.head.querySelectorAll("link[data-katex]")).toHaveLength(1);
  });

  it("renders GiscusComments, NotFound, and OgCard with built-in LocaleProvider catalogs", () => {
    render(
      <LocaleProvider locale="zh-CN" syncDocumentLang={false}>
        <GiscusComments category="" categoryId="" repo="" repoId="" routeKey="/blogs/hello/" />
        <NotFound />
        <OgCard
          author="ZHIJIE HE"
          forceLight={false}
          host="www.zhijie.online"
          kicker="WELCOME"
          motto="Stay curious"
          title="ZJBlog"
        />
      </LocaleProvider>,
    );
    expect(screen.getByText("评论与讨论")).toBeTruthy();
    expect(screen.getByText("评论区准备中")).toBeTruthy();
    expect(screen.getByRole("link", { name: "返回首页" }).getAttribute("href")).toBe("/");
    expect(screen.getByText("ZJBlog")).toBeTruthy();
    expect(
      renderDeckEmbed({ slides: ["<section>1</section>"], css: "@page { size: 1280px 720px; } .a{}", count: 1 }),
    ).not.toContain("@page");
  });
});

describe("Prose deck islands", () => {
  it("re-provides the active locale to the mounted deck island: the toolbar speaks Chinese inside a zh LocaleProvider", async () => {
    const slides = `<div class="deck-embed"><style data-deck-css></style><div data-deck-content><section><h1>标题</h1></section></div></div>`;
    render(
      <LocaleProvider locale="zh-CN" syncDocumentLang={false}>
        <Prose html={slides} />
      </LocaleProvider>,
    );
    // the island mounts in its own root; without the island LocaleProvider
    // the prev/next labels would fall back to the English forms
    await screen.findByRole("button", { name: "上一页" });
    expect(screen.getByRole("button", { name: "下一页" })).toBeTruthy();
  });
});
