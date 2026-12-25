import { readFileSync } from "node:fs";
import { join } from "node:path";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { FAMILY_GLYPHS, FamilyMark } from "../src/brand/FamilyMark.tsx";
import { familyMarkSvg } from "../src/brand/familyMarkSvg.ts";
import { FAMILY_MARKS, familyMarkGlyphD, shapeToPathD } from "../src/brand/familyMarks.ts";
import { OgCard } from "../src/brand/OgCard.tsx";
import { ensureDeckHostCss, HOST_CSS } from "../src/deck/DeckPlayerChrome.tsx";
import { DeckViewer } from "../src/deck/DeckViewer.tsx";
import { LocaleProvider } from "../src/i18n/context.tsx";
import { CodeCard } from "../src/markdown/CodeCard.tsx";
import { escapeHtml as markdownEscapeHtml } from "../src/markdown/escapeHtml.ts";
import { Markdown } from "../src/markdown/Markdown.tsx";
import { inlineMdHtml, MD } from "../src/markdown/md.ts";
import { Prose } from "../src/markdown/Prose.tsx";
import { Streamdown } from "../src/markdown/Streamdown.tsx";
import { extractToc } from "../src/markdown/slug.ts";
import { escapeHtml as printEscapeHtml } from "../src/print/print.ts";
import { CHAT_INLINE_LINK } from "../src/styles/fragments.ts";

afterEach(() => {
  cleanup();
  document.getElementById("zjs-print-view-root")?.remove();
  document.body.classList.remove("zjs-print-view");
  document.documentElement.classList.remove("dark", "black");
  vi.unstubAllGlobals();
});

function deckHtml(label: string): string {
  return `<section data-slide="1"><h1>${label}</h1></section><section data-slide="2"><h1>Two</h1></section>`;
}

describe("Markdown atom-first mapping and slug geometry", () => {
  it("strips HAST node from DOM props, renders Kbd atom on <kbd>, table-scroll, and resilient figure image", () => {
    const md = [
      "| A | B |",
      "| - | - |",
      "| 1 | 2 |",
      "",
      "Press <kbd>Ctrl</kbd> now.",
      "",
      "![photo](/photo.png)",
    ].join("\n");
    const { container, rerender } = render(<Markdown htmlMode="allow">{md}</Markdown>);

    expect(container.querySelector("[node]")).toBeNull();
    const kbd = container.querySelector("kbd");
    expect(kbd).not.toBeNull();
    expect(kbd?.textContent).toBe("Ctrl");
    expect(kbd?.className).toContain("rounded-field");
    expect(kbd?.className).toContain("shadow-card");

    const wrap = container.querySelector(".zjs-md-table");
    expect(wrap?.classList.contains("table-scroll")).toBe(true);
    expect(wrap?.classList.contains("overflow-x-auto")).toBe(true);

    const img = container.querySelector("img");
    expect(img?.getAttribute("src")).toBe("/photo.png");
    expect(img?.getAttribute("alt")).toBe("photo");
    fireEvent.error(img as HTMLImageElement);
    const failedTile = container.querySelector("[data-media-failed]");
    expect(failedTile).not.toBeNull();
    expect(failedTile?.tagName).toBe("SPAN");

    // A changed src resets failure through useImgFallback and mounts a new <img>
    rerender(<Markdown>{"![other](/other.png)"}</Markdown>);
    expect(container.querySelector("[data-media-failed]")).toBeNull();
    expect(container.querySelector("img")?.getAttribute("src")).toBe("/other.png");
  });

  it("deduplicates repeated heading ids deterministically and matches extractToc", () => {
    const source = "## Repeat\n\n## Repeat\n\n## Repeat 1\n\n## Repeat";
    const { container } = render(<Markdown>{source}</Markdown>);
    const ids = Array.from(container.querySelectorAll("h2")).map((h) => h.id);
    expect(ids).toEqual(["repeat", "repeat-1", "repeat-1-1", "repeat-2"]);
    expect(extractToc(source).map((item) => item.id)).toEqual(ids);
  });

  it("unifies MD.a with CHAT_INLINE_LINK and inlineMdHtml with MD.code", () => {
    expect(MD.a).toBe(CHAT_INLINE_LINK);
    expect(inlineMdHtml("`code`")).toBe(`<code class="${MD.code}">code</code>`);
  });

  it("Streamdown forwards preset props to StreamingMarkdown", () => {
    const { container } = render(<Streamdown content="Hello **world**" settled />);
    expect(container.querySelector("strong")?.textContent).toBe("world");
  });
});

describe("Prose embedded deck locale survival", () => {
  it("keeps embedded DeckViewer alive across locale provider changes without wiping source nodes", async () => {
    const html = `<div class="deck-embed"><style data-deck-css>.x{color:red}</style><div data-deck-content>${deckHtml("One")}</div></div>`;
    const { container, rerender, unmount } = render(
      <LocaleProvider locale="zh-CN" syncDocumentLang={false}>
        <Prose html={html} />
      </LocaleProvider>,
    );

    await waitFor(() => expect(container.querySelector(".deck-embed .deck-root")).not.toBeNull());
    const embed = container.querySelector(".deck-embed") as HTMLElement;
    expect(embed.querySelector(":scope > [data-deck-content]")).not.toBeNull();
    expect(await screen.findByRole("button", { name: "上一页" })).toBeTruthy();

    rerender(
      <LocaleProvider locale="en" syncDocumentLang={false}>
        <Prose html={html} />
      </LocaleProvider>,
    );

    await waitFor(() => expect(embed.querySelector(".deck-root")).not.toBeNull());
    await screen.findByRole("button", { name: "Previous slide" });
    // Source nodes survived every effect teardown; deck canvas still populated
    expect(embed.querySelector(":scope > [data-deck-content]")?.innerHTML).toContain("<h1>One</h1>");
    expect(embed.querySelectorAll(".deck-canvas section").length).toBe(2);

    rerender(
      <LocaleProvider locale="zh-CN" syncDocumentLang={false}>
        <Prose html={html} />
      </LocaleProvider>,
    );
    await screen.findByRole("button", { name: "下一页" });
    expect(embed.querySelectorAll(".deck-canvas section").length).toBe(2);

    unmount();
    expect(embed.querySelectorAll(".deck-root")).toHaveLength(0);
  });
});

describe("Shared serialized mermaid engine", () => {
  it("serializes initialize+parse+render on one queue, tracks theme key across print batches, and never deadlocks on failure", async () => {
    let releaseFirst: ((v: { svg: string }) => void) | undefined;
    const firstGate = new Promise<{ svg: string }>((resolve) => {
      releaseFirst = resolve;
    });
    let renderCall = 0;
    const api = {
      initialize: vi.fn(),
      parse: vi.fn(async () => ({})),
      render: vi.fn(async (_id: string, code: string) => {
        renderCall += 1;
        if (code === "A") return firstGate;
        if (code === "BAD") throw new Error("bad diagram");
        return { svg: `<svg data-code="${code}"></svg>` };
      }),
    };
    vi.resetModules();
    vi.doMock("mermaid", () => ({ default: api }));

    try {
      const engine = await import("../src/markdown/mermaidEngine.ts");
      const themeA = { theme: "base", themeVariables: { primaryColor: "#111111" } };
      const themeB = { theme: "base", themeVariables: { primaryColor: "#222222" } };

      const p1 = engine.renderMermaidSvg({ code: "A", theme: themeA, parseFirst: true });
      const p2 = engine.renderMermaidSvg({ code: "B", theme: themeB, parseFirst: true });

      await waitFor(() => expect(api.render).toHaveBeenCalledTimes(1));
      expect(api.initialize).toHaveBeenCalledTimes(1);
      expect(api.parse).toHaveBeenCalledWith("A");
      // B is queued: it must NOT switch global theme while A is rendering
      expect(api.initialize).toHaveBeenCalledTimes(1);

      releaseFirst?.({ svg: "<svg>A</svg>" });
      await expect(p1).resolves.toBe("<svg>A</svg>");
      await expect(p2).resolves.toBe('<svg data-code="B"></svg>');
      expect(api.render).toHaveBeenCalledTimes(2);
      expect(api.initialize).toHaveBeenCalledTimes(2);

      // Same theme again reuses applied key (no redundant global initialize)
      await engine.renderMermaidSvg({ code: "C", theme: themeB });
      expect(api.initialize).toHaveBeenCalledTimes(2);

      // Print batch runs atomically on the same queue and restores exact prior config
      const countBeforePrint = api.initialize.mock.calls.length;
      await engine.withMermaidTheme({ theme: "neutral", themeVariables: { primaryColor: "#ffffff" } }, async (m) => {
        await m.render("print-1", "PRINT_CHART");
      });
      // initialize for print theme + restore initialize for themeB
      expect(api.initialize).toHaveBeenCalledTimes(countBeforePrint + 2);
      const lastInit = api.initialize.mock.calls.at(-1)?.[0] as { theme: string };
      expect(lastInit.theme).toBe("base");
      // Restored key matches actual global state -> no extra init needed for themeB next render
      await engine.renderMermaidSvg({ code: "D", theme: themeB });
      expect(api.initialize).toHaveBeenCalledTimes(countBeforePrint + 2);

      // A failed render rejects its caller without poisoning later queued renders
      await expect(engine.renderMermaidSvg({ code: "BAD", theme: themeA })).rejects.toThrow("bad diagram");
      await expect(engine.renderMermaidSvg({ code: "E", theme: themeB })).resolves.toBe('<svg data-code="E"></svg>');
      expect(renderCall).toBeGreaterThanOrEqual(5);
    } finally {
      vi.doUnmock("mermaid");
      vi.resetModules();
    }
  });

  it("keeps mermaid and three behind dynamic imports only and uses one IO hook in lazy blocks", () => {
    const markdownDir = join(process.cwd(), "src/markdown");
    for (const file of ["MermaidBlock.tsx", "mermaidEngine.ts", "StlBlock.tsx"]) {
      const src = readFileSync(join(markdownDir, file), "utf8");
      expect(src).not.toMatch(/^import\s+(?:type\s+)?[\w*{][^\n]*from\s+["'](?:mermaid|three)["']/m);
    }
    expect(readFileSync(join(markdownDir, "mermaidEngine.ts"), "utf8")).toContain('import("mermaid")');
    expect(readFileSync(join(markdownDir, "StlBlock.tsx"), "utf8")).toContain('import("three")');
    for (const file of ["MermaidBlock.tsx", "PlantUmlBlock.tsx", "StlBlock.tsx"]) {
      const src = readFileSync(join(markdownDir, file), "utf8");
      expect(src).toContain("useInView");
      expect(src).not.toContain("new IntersectionObserver");
    }
    const printSrc = readFileSync(join(process.cwd(), "src/print/print.ts"), "utf8");
    expect(printSrc).not.toContain("mermaid.initialize");
    expect(printSrc).not.toContain('import("mermaid")');
  });
});

describe("Brand, escapeHtml and OgCard contracts", () => {
  it("shares ONE escapeHtml reference and escapes familyMarkSvg titles", () => {
    expect(printEscapeHtml).toBe(markdownEscapeHtml);
    expect(markdownEscapeHtml("A & <B> 'C'")).toBe("A &amp; &lt;B&gt; &#39;C&#39;");
    const svg = familyMarkSvg("blog", { label: 'A & <B> "C"' });
    expect(svg).toContain("<title>A &amp; &lt;B&gt; &quot;C&quot;</title>");
    expect(svg).not.toContain("<B>");
    // Default output still byte-matches committed favicon (label unescaped-safe)
    expect(familyMarkSvg("blog")).toContain("<title>ZJBlog</title>");
  });

  it("derives FAMILY_GLYPHS raw path strings from full canonical geometry (handle, chevron, two bars)", () => {
    expect(FAMILY_GLYPHS.search).toContain("M 58 58 L 68 68");
    expect(FAMILY_GLYPHS.kvm).toContain("M 32 37 L 45 45 L 32 53");
    const designSubpaths = FAMILY_GLYPHS.design.match(/M /g)?.length ?? 0;
    expect(designSubpaths).toBe(2);
    expect(FAMILY_GLYPHS.design).toBe(FAMILY_MARKS.design.shapes.map(shapeToPathD).join(" "));
    for (const key of ["blog", "search", "kvm", "studio", "design"] as const) {
      expect(FAMILY_GLYPHS[key]).toBe(familyMarkGlyphD(key));
    }
    // Raw d strings themselves carry complete artwork when rendered outside FamilyMark too
    const { container } = render(
      <svg aria-hidden="true" viewBox="0 0 100 100">
        <path d={FAMILY_GLYPHS.search} />
      </svg>,
    );
    expect(container.querySelector("path")?.getAttribute("d")).toContain("L 68 68");
    // And glyph tokens still map to exact multi-primitive canonical artwork
    const mark = render(<FamilyMark glyph={FAMILY_GLYPHS.design} />);
    expect(mark.container.querySelectorAll("rect")).toHaveLength(2);
  });

  it("OgCard pins light locally via theme-light without mutating html classes or italicizing CJK", async () => {
    document.documentElement.classList.add("dark");
    const { container, unmount } = render(
      <OgCard author="A" host="example.com" kicker="K" motto="保持好奇" title="ZJBlog" />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.classList.contains("theme-light")).toBe(true);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 20));
    });
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    const mottoP = screen.getByText("保持好奇");
    expect(mottoP.className).not.toContain("italic");
    unmount();
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    const darkOff = render(<OgCard author="A" forceLight={false} host="h" kicker="K" motto="m" title="t" />);
    expect(darkOff.container.firstElementChild?.classList.contains("theme-light")).toBe(false);
  });
});

describe("CodeCard and DeckPlayerChrome composition", () => {
  it("CodeCard highlight=false renders plain shell with code-card-head CopyButton and filename", () => {
    render(<CodeCard code="const x = 1" filename="demo.ts" highlight={false} lang="ts" />);
    expect(document.querySelector(".code-card")).not.toBeNull();
    expect(document.querySelector(".code-card-head")?.textContent).toContain("demo.ts");
    expect(document.querySelector(".code-card pre code")?.textContent).toBe("const x = 1");
    expect(screen.getByRole("button", { name: "Copy code" })).toBeTruthy();
  });

  it("CodeCard noCopy hides copy action", () => {
    render(<CodeCard code="x" highlight={false} lang="text" noCopy />);
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("CodeCard highlighted mode rides the ONE shared createCodeHighlighter with defaultColor:false and cached html", async () => {
    const codeToHtml = vi.fn(
      (code: string) =>
        `<pre style="--shiki-light:#000000;--shiki-dark:#ffffff"><code><span style="--shiki-light:#111111;--shiki-dark:#eeeeee">${code}</span></code></pre>`,
    );
    const createHighlighter = vi.fn(async () => ({ codeToHtml }));
    vi.resetModules();
    vi.doMock("shiki", () => ({ createHighlighter }));

    try {
      const shikiMod = await import("../src/markdown/shiki.ts");
      const { CodeCard: FreshCodeCard } = await import("../src/markdown/CodeCard.tsx");
      const highlight = await shikiMod.createCodeHighlighter();
      const html = highlight("ts", "const a = 1");
      expect(html).toContain("--shiki-light:");
      expect(html).toContain("--shiki-dark:");
      expect(createHighlighter).toHaveBeenCalledTimes(1);
      expect(codeToHtml).toHaveBeenLastCalledWith("const a = 1", expect.objectContaining({ defaultColor: false }));

      const first = render(<FreshCodeCard code="const b = 2" highlight lang="ts" />);
      const second = render(<FreshCodeCard code="const b = 2" highlight lang="ts" />);
      await waitFor(() => {
        expect(first.container.querySelectorAll(".code-card pre code span").length).toBeGreaterThan(0);
        expect(second.container.querySelectorAll(".code-card pre code span").length).toBeGreaterThan(0);
      });
      // Still ONE shiki instance and htmlCache de-dupes the identical (lang, code) render across two cards
      expect(createHighlighter).toHaveBeenCalledTimes(1);
      expect(first.container.querySelector(".code-card-head")).not.toBeNull();
      first.unmount();
      second.unmount();
    } finally {
      vi.doUnmock("shiki");
      vi.resetModules();
    }
  });

  it("DeckViewer hoists HOST_CSS once, tracks latest mountExtras, and builds atom toolbar", async () => {
    cleanup();
    document.getElementById("zjs-deck-host-css")?.remove();
    const clean1 = vi.fn();
    const cb1 = vi.fn((_canvas: HTMLElement, _opts: { locale: string }) => clean1);
    const cb2 = vi.fn();
    const html1 = deckHtml("First");
    const html2 = `<section data-slide="1"><h1>Updated</h1></section><section data-slide="2"><h1>Two</h1></section>`;

    const first = render(<DeckViewer html={html1} mountExtras={cb1} />);
    const second = render(<DeckViewer html={html1} />);
    expect(document.querySelectorAll("#zjs-deck-host-css")).toHaveLength(1);
    expect(HOST_CSS).toContain("backwards");
    expect(HOST_CSS).toContain("--deck-slide-dir");
    expect(HOST_CSS).not.toContain("14px");
    expect(cb1).toHaveBeenCalledTimes(1);

    first.rerender(<DeckViewer html={html2} mountExtras={cb2} />);
    expect(clean1).toHaveBeenCalledTimes(1);
    expect(cb2).toHaveBeenCalledTimes(1);
    expect(cb1).toHaveBeenCalledTimes(1);
    expect(cb1.mock.calls[0]?.[1]).toEqual({ locale: expect.any(String) });

    // Atom toolbar + Segmented mode selector + Collapse notes
    const notesHtml = `<section data-slide="1"><h1>First</h1><aside class="deck-notes">Note line</aside></section><section data-slide="2">Two</section>`;
    first.rerender(<DeckViewer html={notesHtml} mountExtras={cb2} />);
    const q = within(first.container);
    const radiogroup = q.getByRole("radiogroup");
    expect(radiogroup.querySelectorAll('[role="radio"]')).toHaveLength(2);
    const notesBtn = q.getByRole("button", { name: "Speaker notes" });
    expect(notesBtn.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(notesBtn);
    expect(notesBtn.getAttribute("aria-pressed")).toBe("true");
    await waitFor(() => expect(first.container.querySelector("[data-deck-notes]")?.textContent).toBe("Note line"));

    // Direction flag flips negative on Back
    fireEvent.click(q.getByRole("button", { name: "Next slide" }));
    await waitFor(() => {
      const canvas = first.container.querySelector(".deck-canvas") as HTMLElement;
      expect(canvas.style.getPropertyValue("--deck-slide-dir")).toBe("1");
    });
    fireEvent.click(q.getByRole("button", { name: "Previous slide" }));
    await waitFor(() => {
      const canvas = first.container.querySelector(".deck-canvas") as HTMLElement;
      expect(canvas.style.getPropertyValue("--deck-slide-dir")).toBe("-1");
    });
    expect(second.container.querySelector(".deck-root")).not.toBeNull();
    ensureDeckHostCss();
    expect(document.querySelectorAll("#zjs-deck-host-css")).toHaveLength(1);
  });

  it("DeckViewer print flushes stacked mode synchronously (no timer race) and printDocument closes cleanly", async () => {
    const printSpy = vi.fn();
    vi.stubGlobal("print", printSpy);
    const { container } = render(<DeckViewer html={deckHtml("Cover")} print={{ title: "Deck paper" }} />);
    const root = container.querySelector(".deck-root") as HTMLElement;
    expect(root.getAttribute("data-mode")).toBe("paged");

    fireEvent.click(screen.getByRole("button", { name: "Print deck (one slide per page)" }));
    // flushSync committed stacked mode BEFORE returning from click — zero setTimeout
    expect(root.getAttribute("data-mode")).toBe("stacked");

    await waitFor(() => expect(document.getElementById("zjs-print-view-root")).not.toBeNull());
    const closeChip = document.querySelector("[data-zjs-print-close]") as HTMLButtonElement;
    expect(closeChip).not.toBeNull();
    expect(closeChip.querySelector("svg")).not.toBeNull();
    expect(closeChip.textContent).not.toContain("✕");
    fireEvent.click(closeChip);
    expect(document.getElementById("zjs-print-view-root")).toBeNull();
    expect(document.body.classList.contains("zjs-print-view")).toBe(false);
  });
});

describe("Print pipeline light-diagram pass through shared engine", () => {
  it("printDocument re-renders neutral light diagrams via shared queue and swaps SVG into paper clone", async () => {
    const api = {
      initialize: vi.fn(),
      parse: vi.fn(async () => ({})),
      render: vi.fn(async () => ({ svg: '<svg data-print-light="1"></svg>' })),
    };
    vi.resetModules();
    vi.doMock("mermaid", () => ({ default: api }));
    try {
      const { printDocument: freshPrintDocument } = await import("../src/print/print.ts");
      const source = document.createElement("div");
      source.innerHTML = `<div data-zjs-mermaid="graph TD; A-->B"><p>placeholder</p></div>`;
      const dispose = freshPrintDocument({ brand: "Test", title: "Paper", source, sources: [] });
      try {
        await waitFor(() => expect(document.getElementById("zjs-print-view-root")).not.toBeNull());
        await waitFor(() => expect(document.querySelector("#zjs-print-view-root [data-print-light]")).not.toBeNull());
        const firstConfig = api.initialize.mock.calls[0]?.[0] as { theme: string; securityLevel: string };
        expect(firstConfig.theme).toBe("neutral");
        expect(firstConfig.securityLevel).toBe("strict");
        expect(api.render).toHaveBeenCalledWith(expect.stringMatching(/^zjs-print-mmd-/), "graph TD; A-->B");
      } finally {
        dispose();
      }
      expect(document.getElementById("zjs-print-view-root")).toBeNull();
    } finally {
      vi.doUnmock("mermaid");
      vi.resetModules();
    }
  });
});
