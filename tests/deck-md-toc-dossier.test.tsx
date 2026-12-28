import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { type ReactNode, useRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SPEC_DECK_CSS } from "../playground/src/deck/SpecStage.tsx";
import { AnswerToc } from "../src/ai/render/report/AnswerToc.tsx";
import type { UnlockedBundle } from "../src/crypto/types.ts";
import * as unlockApi from "../src/crypto/unlock.ts";
import { HOST_CSS } from "../src/deck/DeckPlayerChrome.tsx";
import { LocaleProvider } from "../src/i18n/context.tsx";
import { TableOfContents } from "../src/layout/TableOfContents.tsx";
import { DECK_PLATE_SPECULAR_BG, DECK_PLATE_VARS } from "../src/lib/brandDeck.ts";
import { Markdown } from "../src/markdown/Markdown.tsx";
import { MARP_THEME_CSS } from "../src/markdown/marp-theme.ts";
import { compileDeck } from "../src/markdown/marpCompile.ts";
import { Prose } from "../src/markdown/Prose.tsx";
import { extractToc, textOfNode } from "../src/markdown/slug.ts";
import { DossierSheetView } from "../src/matter/DossierSheet/DossierSheetView.tsx";
import type { DossierSheet } from "../src/matter/DossierSheet/dossier.ts";
import { parseDossierSheet } from "../src/matter/DossierSheet/dossier.ts";
import { SealedDossier } from "../src/matter/SealedDossier/SealedDossier.tsx";

const proseCssRaw = readFileSync(join(process.cwd(), "src/tokens/prose.css"), "utf8");

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  window.location.hash = "";
  document.getElementById("zjs-deck-host-css")?.remove();
});

function wrap(ui: ReactNode) {
  return (
    <LocaleProvider locale="en" syncDocumentLang={false}>
      {ui}
    </LocaleProvider>
  );
}

describe("Marp theme shares Golden Matter PPT source and survives custom _color pages", () => {
  it("shares physical plate vars, specular optical field and print vars with PPT SPEC_DECK_CSS and HOST_CSS", () => {
    expect(MARP_THEME_CSS).toContain("var(--deck-plate)");
    expect(MARP_THEME_CSS).toContain("var(--deck-plate-ink)");
    expect(MARP_THEME_CSS).toContain("var(--brand-period)");
    expect(MARP_THEME_CSS).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(MARP_THEME_CSS).not.toMatch(/font-weight:\s*\d/);
    expect(MARP_THEME_CSS).toContain("-webkit-text-fill-color: transparent");

    // PPT stage and Marp compileDeck css read the exact same plate custom-property block
    expect(SPEC_DECK_CSS).toContain(DECK_PLATE_VARS);
    expect(SPEC_DECK_CSS).toContain(DECK_PLATE_SPECULAR_BG);
    expect(HOST_CSS).toContain(DECK_PLATE_VARS);
    expect(HOST_CSS).toContain("-webkit-text-fill-color: var(--ink) !important");
    expect(HOST_CSS).toContain(".black .deck-root .marpit section pre span");
    expect(HOST_CSS).toContain(".black .deck-root .marpit section pre {");

    const deck = compileDeck("# T\n\nBody");
    expect(deck.css).toContain(DECK_PLATE_VARS);
    expect(deck.css).toContain("div.marpit{");
  });

  it("inherits inline _color on headings/strong/th/brandline and uses currentColor washes for inline code", () => {
    const src =
      '<!-- _backgroundColor: "#241d0e" -->\n<!-- _color: "#faf0cf" -->\n\n# Inverted title\n\n`code` **bold** and <kbd>→</kbd>\n';
    const deck = compileDeck(src, { html: true });
    const html = deck.slides[0] ?? "";
    expect(html).toContain("background-color:#241d0e");
    expect(html).toContain("color:#faf0cf");
    expect(html).toContain('data-color="#faf0cf"');

    expect(deck.css).toMatch(/div\.marpit > section\[data-color\] code\{[^}]*color:inherit/);
    expect(deck.css).toMatch(/div\.marpit > section\[data-color\] code\{[^}]*currentColor/);
    expect(deck.css).toMatch(/div\.marpit > section :is\(h1, marp-h1\)[^{]*\{[^}]*color:inherit/);
    // Default inline code on paper uses the PPT command-chip accent-soft / accent recipe
    expect(MARP_THEME_CSS).toContain("background-color: var(--accent-soft)");
    expect(MARP_THEME_CSS).toContain("color: var(--accent);");
  });

  it("packs global `style:` and <style> directives scoped into deck css (math true and false)", () => {
    const md =
      '---\nstyle: "strong { color: var(--accent); }"\n---\n\n# Title\n\n**gold bold**\n\n<style>\np { letter-spacing: 0.01em; }\n</style>\n';
    for (const math of [false, true]) {
      const deck = compileDeck(md, { math });
      expect(deck.css).toContain("div.marpit > section strong{color:var(--accent)}");
      expect(deck.css).toContain("div.marpit > section p{letter-spacing:0.01em}");
      expect(deck.css).not.toContain("@page");
    }
  });
});

describe("Marp & Markdown task lists, checkboxes and callouts share one family aesthetic", () => {
  it("styles task-list checkboxes with Checkbox tokens (amber stamp + mask tick) without raw hexes", () => {
    const start = proseCssRaw.indexOf("ul.contains-task-list,");
    const end = proseCssRaw.indexOf(".prose :where(.blank)", start);
    expect(start).toBeGreaterThan(0);
    const block = proseCssRaw.slice(start, end);
    expect(block).toContain(".task-list-item::before");
    expect(block).toContain('.task-list-item:has(input[type="checkbox"]:checked)::before');
    expect(block).toContain("background-color: var(--accent-strong)");
    expect(block).toContain("background-color: var(--accent-contrast)");
    expect(block).toContain("M3 8.5 L6.5 12 L13 4.5");
    expect(block).toContain("ul.contains-task-list");
    expect(block).toContain("ul.task-list-container");
    expect(block).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
  });

  it("keeps callout body lines, inline title formatting and proper details/summary tags in Marp htmlAsArray", () => {
    const md = [
      "> [!tip] Callouts **bold** title",
      "> Body line one",
      "> body line two",
      "",
      "> [!warning]- Folded warning",
      "> Secret body",
      "",
      "> [!note]",
      "> Untitled note body",
      "",
      "> [!unknownx] Unknown stays quote",
      "> plain quote body",
    ].join("\n");
    for (const math of [false, true]) {
      const html = compileDeck(md, { math }).slides[0] ?? "";
      // Non-foldable callout: title paragraph + separate body paragraph inside callout
      expect(html).toContain('<p class="callout-title">Callouts <strong>bold</strong> title</p>');
      expect(html).toMatch(/<p class="callout-title">[^<]*(?:<strong>[^<]*<\/strong>[^<]*)*<\/p>\s*<p>Body line one/);
      expect(html).not.toContain('<p class="callout-title">Callouts <strong>bold</strong> title\nbody');

      // Foldable callout: <summary class="callout-title">...</summary> properly closed, no stray open attr on '-'
      expect(html).toContain('<details class="callout callout-warning">');
      expect(html).toContain('<summary class="callout-title">Folded warning</summary>');
      expect(html).toContain("<p>Secret body</p>");
      expect(html).not.toContain("</summary>\n</p>");

      // Untitled callout: default title Note, body line appears exactly once and in body
      expect(html).toContain('<p class="callout-title">Note</p>');
      expect(html.split("Untitled note body").length - 1).toBe(1);

      // Unknown category left as plain blockquote
      expect(html).toContain("<blockquote>");
      expect(html).toContain("Unknown stays quote");
    }
  });

  it("preserves callout body, fold open state and task-list classes in React <Markdown>", () => {
    const md = [
      "> [!tip] Tip **bold**",
      "> Body text kept",
      "",
      "> [!tip]+ Open fold",
      "> Open body",
      "",
      "> [!warning]- Closed fold",
      "> Closed body",
      "",
      "- [x] Done item",
      "- [ ] Todo item",
    ].join("\n");
    const { container } = render(wrap(<Markdown>{md}</Markdown>));
    const callouts = [...container.querySelectorAll(".callout")];
    expect(callouts.length).toBe(3);
    expect(callouts[0]?.querySelector(".callout-title")?.querySelector("strong")?.textContent).toBe("bold");
    expect(callouts[0]?.textContent).toContain("Body text kept");
    const titleText = callouts[0]?.querySelector(".callout-title")?.textContent ?? "";
    expect(titleText).not.toContain("Body text kept");

    const folds = [...container.querySelectorAll("details.callout")];
    expect(folds.length).toBe(2);
    expect(folds[0]?.hasAttribute("open")).toBe(true);
    expect(folds[0]?.querySelector("summary")?.classList.contains("callout-title")).toBe(true);
    expect(folds[1]?.hasAttribute("open")).toBe(false);

    const list = container.querySelector("ul.contains-task-list");
    expect(list).not.toBeNull();
    const items = [...container.querySelectorAll("li.task-list-item")];
    expect(items.length).toBe(2);
    expect(items[0]?.querySelector('input[type="checkbox"]:checked')).not.toBeNull();
  });

  it("keeps XSS sanitization working while preserving KaTeX math under htmlMode='allow'", async () => {
    const { container } = render(
      wrap(
        <Markdown htmlMode="allow">
          {"## Heading $$x^2$$\n\n<script>window.__zjsXss = true;</script>\n\nText $$y+1$$."}
        </Markdown>,
      ),
    );
    expect(container.querySelector("script")).toBeNull();
    expect((window as unknown as { __zjsXss?: boolean }).__zjsXss).toBeUndefined();
    await waitFor(() => expect(container.querySelector("h2 .katex")).not.toBeNull(), { timeout: 8000 });
    expect(container.querySelector("h2 .katex annotation")).not.toBeNull();
  });
});

function AnswerTocHostFixture() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div>
      <div ref={ref}>
        <h2>
          Alpha <code>c1</code>
        </h2>
        <h2>Beta</h2>
        <h3>
          Gamma <a href="https://example.com">Gamma reference</a>
        </h3>
      </div>
      <AnswerToc markdown="" minItems={1} scopeRef={ref} />
    </div>
  );
}

describe("TOC labels render with the body renderer and ids stay math-stable", () => {
  it("extractToc parses inline markdown cleanly (no **/backticks/URLs), handles setext and skips code fences", () => {
    const src = [
      "## **Bold** and `code` with [label](https://example.com/path)",
      "",
      "Setext title",
      "------------",
      "",
      "### Sub `x`",
      "#### Too deep",
      "```md",
      "## Fenced not a heading",
      "```",
    ].join("\n");
    const items = extractToc(src, 3);
    expect(items.map((i) => i.text)).toEqual(["Bold and code with label", "Setext title", "Sub x"]);
    expect(items[0]?.id).not.toContain("http");
  });

  it("keeps heading id stable before/after lazy math and renders rich KaTeX/code labels inside TOC links", async () => {
    const source = "## Fourier $$E = mc^2$$ with `fft` **bold** [site](https://example.com)";
    const extracted = extractToc(source);
    const { container } = render(
      wrap(
        <div>
          <TableOfContents items={extracted} label="Outline" />
          <Markdown>{source}</Markdown>
        </div>,
      ),
    );
    const h2 = container.querySelector("h2") as HTMLHeadingElement;
    const initialId = h2.id;
    expect(extracted[0]?.id).toBe(initialId);

    await waitFor(() => expect(h2.querySelector(".katex")).not.toBeNull(), { timeout: 8000 });
    expect(h2.id).toBe(initialId);

    const tocLink = container.querySelector("nav a") as HTMLAnchorElement;
    expect(tocLink.getAttribute("href")).toBe(`#${h2.id}`);
    await waitFor(() => expect(tocLink.querySelector(".katex")).not.toBeNull());
    expect(tocLink.querySelector("code")).not.toBeNull();
    expect(tocLink.querySelector("strong")?.textContent).toBe("bold");
    expect(tocLink.querySelector("a")).toBeNull(); // heading link unwrapped — no nested <a>
  });

  it("clones only inline heading content when TOC item id belongs to a <section> wrapper (no buttons pulled in)", async () => {
    const { container } = render(
      wrap(
        <div>
          <TableOfContents items={[{ id: "wrap-sec", text: "Section head", depth: 2 }]} />
          <section id="wrap-sec">
            <h2>
              Section <code>chip</code>
            </h2>
            <button type="button">wide</button>
          </section>
        </div>,
      ),
    );
    await waitFor(() => expect(container.querySelector("nav code")).not.toBeNull());
    const link = container.querySelector("nav a") as HTMLAnchorElement;
    expect(link.querySelector("button")).toBeNull();
    expect(link.textContent).not.toContain("wide");
    expect(link.textContent).toContain("Section chip");
  });

  it("AnswerToc renders inline heading HTML from scopeRef with links unwrapped", async () => {
    render(wrap(<AnswerTocHostFixture />));
    await waitFor(() => expect(screen.getAllByRole("link").length).toBeGreaterThanOrEqual(3));
    const links = (screen.getAllByRole("link") as HTMLAnchorElement[]).filter((l) =>
      l.getAttribute("href")?.startsWith("#"),
    );
    expect(links[0]?.querySelector("code")?.textContent).toBe("c1");
    const gamma = links.find((l) => l.textContent?.includes("Gamma")) as HTMLAnchorElement;
    expect(gamma.querySelector("a")).toBeNull();
  });
});

describe("Dossier segmented MD layouts, ink-plate materials and dynamic viewing postmark", () => {
  it("parses <!-- layout: kind/variant --> directives into standalone custom bands and skips non-layout comments", () => {
    const html = [
      "<p>Ada Lovelace</p>",
      "<h2>Skills · SKILLS</h2>",
      "<!-- layout: chips/columns -->",
      "<ul><li>Core<ul><li><code>React</code></li></ul></li></ul>",
      "<h2>Roles · ROLES</h2>",
      "<!-- layout: cards/list -->",
      "<h3>Engineer</h3><p>2020.01 – now</p>",
      "<!-- layout: cards/grid -->",
      "<h2>Projects · PROJECTS</h2><h3>Proj</h3><p>body</p>",
      "<h2>Notes</h2><p>First</p><!-- a stray note comment --><p>Second</p>",
      "<h2>Next Auto</h2><p>A</p>",
      "<h2>Next Auto 2</h2><p>B</p>",
    ].join("\n");
    const sheet = parseDossierSheet(html);
    expect(sheet.letterhead.name).toBe("Ada Lovelace");
    const customBands = sheet.bands.filter((b) => b.kind === "custom");
    expect(customBands.map((b) => [b.section.layout, b.section.variant, b.index])).toEqual([
      ["chips", "columns", "01"],
      ["cards", "list", "02"],
      ["cards", "grid", "03"],
    ]);
    // Auto entry-less sections never merge with explicit custom sections and pair at most 2
    for (const b of sheet.bands) {
      if (b.kind === "compact") expect(b.sections.length).toBeLessThanOrEqual(2);
    }
    const notesBand = sheet.bands.find(
      (b) => b.kind === "narrative" || (b.kind === "compact" && b.sections.some((s) => s.title === "Notes")),
    );
    expect(notesBand).toBeTruthy();
    const notesSection =
      notesBand?.kind === "compact"
        ? notesBand.sections[0]
        : notesBand?.kind === "narrative"
          ? notesBand.section
          : undefined;
    const proseHtml =
      notesSection?.blocks
        .filter((b) => b.kind === "prose")
        .map((b) => (b.kind === "prose" ? b.html : ""))
        .join("") ?? "";
    expect(proseHtml).toContain("First");
    expect(proseHtml).toContain("Second");
    expect(proseHtml).not.toContain("undefined");
    expect(notesSection?.bodyHtml).toContain("<p>First</p>");
  });

  it("supports layout directive placed BEFORE the h2 and ignores unknown layout kinds", () => {
    const html = [
      "<!-- layout: ledger/grid -->",
      "<h2>Languages</h2><p>English</p>",
      "<!-- layout: not-a-kind -->",
      "<h2>Fallback</h2><p>Body</p>",
    ].join("\n");
    const sheet = parseDossierSheet(html);
    const first = sheet.bands[0];
    expect(first?.kind).toBe("custom");
    if (first?.kind === "custom") {
      expect(first.section.layout).toBe("ledger");
      expect(first.section.variant).toBe("grid");
    }
    const fallbackSection = sheet.bands
      .flatMap((b) => (b.kind === "compact" ? b.sections : [b.section]))
      .find((s) => s.title === "Fallback");
    expect(fallbackSection?.layout).toBeUndefined();
  });

  it("renders different layout variants on sections of the same kind and routes prose layout via renderProse(bodyHtml)", () => {
    const sheet: DossierSheet = {
      letterhead: { name: "Ada", facts: [], contacts: [], stats: [] },
      bands: [
        {
          kind: "custom",
          index: "01",
          section: {
            title: "Strengths A",
            layout: "cards",
            variant: "grid",
            blocks: [],
            entries: [{ title: "One", blocks: [{ kind: "prose", html: "<p>Body one</p>" }] }],
          },
        },
        {
          kind: "custom",
          index: "02",
          section: {
            title: "Strengths B",
            layout: "cards",
            variant: "list",
            blocks: [],
            entries: [{ title: "Two", blocks: [{ kind: "prose", html: "<p>Body two</p>" }] }],
          },
        },
        {
          kind: "custom",
          index: "03",
          section: {
            title: "Freeform",
            layout: "prose",
            blocks: [{ kind: "prose", html: "<p>Para</p>" }],
            bodyHtml: "<p>Para</p><blockquote><p>Quote</p></blockquote>",
            entries: [],
          },
        },
      ],
    };
    const renderProse = vi.fn((html: string) => <div data-prose-run="">{html}</div>);
    const { container } = render(<DossierSheetView sheet={sheet} fallbackName="Ada" renderProse={renderProse} />);
    const cardLists = container.querySelectorAll("ul.grid");
    expect(cardLists[0]?.className).toContain("@md:grid-cols-2");
    expect(cardLists[1]?.className).toContain("grid-cols-1");
    expect(renderProse).toHaveBeenCalledWith("<p>Para</p><blockquote><p>Quote</p></blockquote>", undefined);
  });

  it("renders warm paper letterhead with eager portrait and animated screen-only postmark", () => {
    const sheet: DossierSheet = {
      letterhead: {
        name: "Ada",
        photo: { src: "/photo.jpg", alt: "Ada" },
        facts: [],
        contacts: [],
        stats: [],
      },
      bands: [],
    };
    const { container } = render(<DossierSheetView sheet={sheet} fallbackName="Ada" postmark="2026.12.28" />);
    const plate = container.querySelector(".dossier-plate") as HTMLElement;
    expect(plate).not.toBeNull();
    expect(plate.style.getPropertyValue("--deck-plate")).toBe("");
    expect(plate.className).toContain("paper-optics");
    const img = container.querySelector("header img") as HTMLImageElement;
    expect(img.getAttribute("loading")).toBe("eager");
    expect(img.getAttribute("decoding")).toBe("sync");
    const stamp = container.querySelector(".paper-postmark") as HTMLElement;
    expect(stamp.className).toContain("animate-stamp");
    expect(stamp.className).toContain("zjs-print-hide");
    expect(stamp.textContent).toContain("2026.12.28");
  });

  it("SealedDossier stamps the live viewing date (YYYY.MM.DD) and renders the glass TOOLBAR pill once unlocked", async () => {
    const html = "<p>Ada Lovelace</p><h2>Work</h2><h3>Engineer</h3><p>2020.01 – now</p><ul><li>Built things</li></ul>";
    const bundle: UnlockedBundle = { html, markdown: "Ada markdown" };
    vi.spyOn(unlockApi, "getCachedUnlock").mockImplementation((key: string) =>
      key === "test-resume:cv-live" ? bundle : undefined,
    );
    const { container } = render(
      wrap(
        <SealedDossier
          base={{ slug: "cv-live", title: "Ada" }}
          labels={{ sectionTitle: "Resume" }}
          namespace="test-resume"
          renderProse={(h) => <Prose html={h} />}
        />,
      ),
    );
    await waitFor(() => expect(container.querySelector(".paper-postmark")).not.toBeNull());
    const now = new Date();
    const expectedDate = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(now.getDate()).padStart(2, "0")}`;
    const stamp = container.querySelector(".paper-postmark") as HTMLElement;
    expect(stamp.textContent).toContain(expectedDate);
    expect(stamp.textContent).toContain("RESUME");

    const toolbar = container.querySelector(".glass-sheen.backdrop-blur-glass") as HTMLElement;
    expect(toolbar).not.toBeNull();
    expect(toolbar.className).toContain("glass-sheen");
  });

  it("textOfNode extracts single TeX annotation from a .katex HAST node without triplicating", () => {
    const node = {
      type: "element",
      tagName: "span",
      properties: { className: ["katex"] },
      children: [
        {
          type: "element",
          tagName: "span",
          properties: { className: ["katex-mathml"] },
          children: [
            {
              type: "element",
              tagName: "math",
              children: [
                { type: "element", tagName: "mi", children: [{ type: "text", value: "E" }] },
                {
                  type: "element",
                  tagName: "annotation",
                  children: [{ type: "text", value: "E = mc^2" }],
                },
              ],
            },
          ],
        },
        {
          type: "element",
          tagName: "span",
          properties: { className: ["katex-html"] },
          children: [{ type: "text", value: "Emc2" }],
        },
      ],
    };
    expect(textOfNode(node)).toBe("E = mc^2");
  });
});
