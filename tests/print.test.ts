import { act } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { translateZj } from "../src/i18n/context.tsx";
import { printDocument } from "../src/print/print.ts";

// jsdom's window.print is a "not implemented" stub — the pipeline's dialog
// call must never blow the test up
vi.stubGlobal("print", vi.fn());

afterEach(() => {
  // printDocument mutates the shared document (title, body class, the root)
  document.body.className = "";
  document.getElementById("zjs-print-view-root")?.remove();
  document.title = "";
  vi.restoreAllMocks();
});

function buildPrintRoot(source: HTMLElement): HTMLElement {
  const dispose = printDocument({ brand: "ZJSearch", title: "t", source, sources: [] });
  const root = document.getElementById("zjs-print-view-root");
  expect(root).not.toBeNull();
  dispose();
  return root as HTMLElement;
}

describe("printDocument disclosures", () => {
  it("opens closed <details> blocks on the cloned paper", () => {
    const source = document.createElement("div");
    source.innerHTML = `<details><summary>背诵范文一</summary><p>正文</p></details>`;

    const root = buildPrintRoot(source);
    const details = root.querySelector("details");
    expect(details?.hasAttribute("open")).toBe(true);
    expect(details?.textContent).toContain("正文");
  });

  it("expands grid-folded Collapse panels (0fr → 1fr, aria/inert lifted)", () => {
    const source = document.createElement("div");
    source.innerHTML = `<div><button>折叠标题</button><div aria-hidden="true" inert style="grid-template-rows: 0fr;"><div class="min-h-0 overflow-hidden"><p>折叠正文</p></div></div></div>`;

    const root = buildPrintRoot(source);
    const panel = root.querySelector('[style*="grid-template-rows"]') as HTMLElement;
    expect(panel?.style.gridTemplateRows).toBe("1fr");
    expect(panel?.hasAttribute("aria-hidden")).toBe(false);
    expect(panel?.hasAttribute("inert")).toBe(false);
    // an already-expanded panel keeps its 1fr untouched
    const open = root.querySelector('[style*="1fr"]');
    expect(open).toBe(panel);
  });

  it("lifts the ClampReveal max-height cap and drops the scrim on the clone", () => {
    const source = document.createElement("div");
    source.innerHTML = `<div><button aria-controls="zj-clamp-1">Expand</button><div id="zj-clamp-1" style="max-height: 96px; overflow: hidden;"><p>长文</p><div data-zjs-clamp-scrim=""></div></div></div>`;

    const root = buildPrintRoot(source);
    const panel = root.querySelector("#zj-clamp-1") as HTMLElement;
    expect(panel?.style.maxHeight).toBe("");
    expect(root.querySelector("[data-zjs-clamp-scrim]")).toBeNull();
  });
});

describe("printDocument hint platform shortcut", () => {
  async function withHint(hint: string, inspect: (hintEl: HTMLElement | null) => void): Promise<void> {
    const source = document.createElement("div");
    let dispose = (): void => {};
    await act(async () => {
      dispose = printDocument({ brand: "ZJBlog", title: "t", source, sources: [], hint });
      await new Promise((r) => setTimeout(r, 0));
    });
    inspect(document.querySelector<HTMLElement>("#zjs-print-view-root .zjs-print-hint"));
    await act(async () => {
      dispose();
      await new Promise((r) => setTimeout(r, 0));
    });
  }

  // Hotkey renders Kbd in its default span form — select the keycap elements by their font-mono recipe
  const capsOf = (hintEl: HTMLElement | null): HTMLElement[] => [
    ...(hintEl?.querySelectorAll<HTMLElement>(".font-mono") ?? []),
  ];

  it("renders {shortcut} as two separate adjacent Kbd keycaps with no + separator: ⌘ P on Mac, Ctrl P elsewhere", async () => {
    vi.spyOn(navigator, "platform", "get").mockReturnValue("MacIntel");
    await withHint("菜单「打印」（{shortcut}）", (hintEl) => {
      const kbds = capsOf(hintEl);
      expect(kbds.map((k) => k.textContent)).toEqual(["⌘", "P"]);
      expect(hintEl?.textContent).not.toContain("+");
      for (const k of kbds) {
        expect(k.tagName).toBe("SPAN");
        expect(k.className).toContain("rounded-field");
        expect(k.className).toContain("border");
      }
    });

    vi.spyOn(navigator, "platform", "get").mockReturnValue("Win32");
    await withHint("菜单「打印」（{shortcut}）", (hintEl) => {
      const kbds = capsOf(hintEl);
      expect(kbds.map((k) => k.textContent)).toEqual(["Ctrl", "P"]);
      expect(hintEl?.textContent).not.toContain("+");
    });
  });

  it("resolves built-in print.hint, print_hint_webview and deck.printHint catalog strings without leftover placeholders", async () => {
    vi.spyOn(navigator, "platform", "get").mockReturnValue("Win32");
    for (const key of ["print.hint", "print_hint_webview", "deck.printHint"] as const) {
      await withHint(translateZj("zh-CN")(key), (hintEl) => {
        const kbds = capsOf(hintEl);
        expect(kbds.map((k) => k.textContent)).toEqual(["Ctrl", "P"]);
        expect(hintEl?.textContent).not.toContain("{shortcut}");
        expect(hintEl?.textContent).not.toContain("⌘");
      });
    }
  });

  it("keeps custom hints XSS-safe and verbatim when they contain no {shortcut}, and omits empty hints", async () => {
    vi.spyOn(navigator, "platform", "get").mockReturnValue("MacIntel");
    await withHint('内嵌 webview 无效。<img src=x onerror="alert(1)">', (hintEl) => {
      expect(hintEl?.querySelector("img")).toBeNull();
      expect(capsOf(hintEl)).toHaveLength(0);
      expect(hintEl?.textContent).toBe('内嵌 webview 无效。<img src=x onerror="alert(1)">');
    });
    await withHint("前缀 {shortcut} 后缀 <b>粗体</b>", (hintEl) => {
      expect(hintEl?.querySelector("b")).toBeNull();
      expect(capsOf(hintEl).map((k) => k.textContent)).toEqual(["⌘", "P"]);
      expect(hintEl?.textContent).toBe("前缀 ⌘P 后缀 <b>粗体</b>");
    });
    await withHint("", (hintEl) => {
      expect(hintEl).toBeNull();
    });
  });
});

describe("printDocument preview close icon", () => {
  it("renders the lucide X icon component and unmounts its root cleanly inside a React commit (no sync-unmount warning)", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const source = document.createElement("div");
    const dispose = printDocument({ brand: "ZJBlog", title: "t", source, sources: [] });
    const chip = document.querySelector<HTMLButtonElement>("[data-zjs-print-close]");
    expect(chip).not.toBeNull();
    expect(document.getElementById("zjs-print-view-root")?.contains(chip ?? null)).toBe(true);

    await act(async () => {
      await new Promise((r) => setTimeout(r, 0));
    });
    expect(chip?.querySelector("svg")).not.toBeNull();

    // Simulate teardown during a host component's effect cleanup (commit phase)
    act(() => {
      dispose();
    });
    expect(document.getElementById("zjs-print-view-root")).toBeNull();
    await act(async () => {
      await new Promise((r) => setTimeout(r, 0));
    });
    const syncUnmountWarnings = errorSpy.mock.calls.filter((args) =>
      args.some((a) => typeof a === "string" && a.includes("Attempted to synchronously unmount")),
    );
    expect(syncUnmountWarnings).toEqual([]);
  });
});

describe("printDocument adaptive paper layout & scenario isolation", () => {
  it("flattens rail shells (aside stripped), tags content grids for zjsp reflow, and clears clone gutters", () => {
    const source = document.createElement("div");
    source.className = "mx-auto w-full max-w-7xl px-4 py-12";
    source.innerHTML = `
      <div class="grid grid-cols-1 gap-x-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <header class="w-full lg:col-start-1 lg:row-start-1">Header</header>
        <article class="w-full max-w-2xl lg:col-start-1 lg:row-start-2">
          Body
          <div class="grid grid-cols-1 sm:grid-cols-3"><p>a</p><p>b</p><p>c</p></div>
          <div class="grid grid-cols-4"><p>a</p><p>b</p><p>c</p><p>d</p></div>
          <div class="grid grid-cols-[1fr_2fr]"><p>a</p><p>b</p></div>
        </article>
        <aside>TOC rail</aside>
      </div>`;

    const dispose = printDocument({
      brand: "ZJBlog",
      title: "t",
      source,
      sources: [],
      dropSelectors: ["aside"],
    });
    try {
      const root = document.getElementById("zjs-print-view-root") as HTMLElement;
      expect(root.dataset.paperSize).toBe("a4");
      expect(document.head.querySelector("[data-zjs-print-page-size]")).toBeNull();
      expect(root.style.getPropertyValue("--zjs-paper-w")).toBe("210mm");

      const paper = root.querySelector(".zjs-print-paper") as HTMLElement;
      expect(paper).not.toBeNull();
      const clone = paper.querySelector("[class*='max-w-7xl']") as HTMLElement;
      expect(clone.style.paddingLeft).toBe("0px");
      expect(clone.style.paddingRight).toBe("0px");
      expect(clone.style.maxWidth).toBe("none");

      const railGrid = clone.firstElementChild as HTMLElement;
      expect(railGrid.getAttribute("data-zjs-print-rail")).toBe("1");
      expect(railGrid.hasAttribute("data-zjs-print-cols")).toBe(false);
      expect(railGrid.querySelector("aside")).toBeNull();

      const grids = railGrid.querySelectorAll("article [data-zjs-print-cols]");
      expect(grids[0]!.getAttribute("data-zjs-print-cols")).toBe("3");
      expect(grids[1]!.getAttribute("data-zjs-print-cols")).toBe("4");
      expect(grids[2]!.getAttribute("data-zjs-print-cols")).toBe("2");
    } finally {
      dispose();
    }
    expect(document.head.querySelector("[data-zjs-print-page-size]")).toBeNull();
  });

  it("explicit a3/a5 presets scope @page size to fixed paper while deck stays unwrapped", () => {
    const source = document.createElement("div");
    source.textContent = "body";

    const d3 = printDocument({ brand: "ZJBlog", title: "a3", source, sources: [], paper: "a3" });
    const root = document.getElementById("zjs-print-view-root") as HTMLElement;
    expect(root.dataset.paperSize).toBe("a3");
    expect(root.style.getPropertyValue("--zjs-paper-w")).toBe("297mm");
    expect(document.head.querySelector("[data-zjs-print-page-size]")?.textContent).toContain("size: A3 portrait");
    d3();
    expect(document.head.querySelector("[data-zjs-print-page-size]")).toBeNull();

    const d5 = printDocument({ brand: "ZJBlog", title: "a5", source, sources: [], paper: "a5" });
    expect(document.getElementById("zjs-print-view-root")!.style.getPropertyValue("--zjs-paper-w")).toBe("148mm");
    expect(document.head.querySelector("[data-zjs-print-page-size]")?.textContent).toContain("size: A5 portrait");
    d5();
    expect(document.head.querySelector("[data-zjs-print-page-size]")).toBeNull();

    const dDeck = printDocument({
      brand: "ZJBlog",
      title: "deck",
      source,
      sources: [],
      paper: "deck",
      wordmark: false,
    });
    const deckRoot = document.getElementById("zjs-print-view-root") as HTMLElement;
    expect(deckRoot.classList.contains("zjs-print-deck")).toBe(true);
    expect(deckRoot.querySelector(".zjs-print-paper")).toBeNull();
    dDeck();
  });

  it("never retags Dossier internal grids or injects an orphan divider above wordmark-less sources, and wraps source tails", () => {
    const source = document.createElement("div");
    source.setAttribute("data-dossier-sheet", "");
    source.innerHTML = `<article class="@container w-full px-8"><div class="grid grid-cols-2 @sm:grid-cols-4"><span>a</span></div></article>`;
    const dispose = printDocument({
      brand: "ZJBlog",
      title: "dossier",
      source,
      sources: [
        {
          n: 1,
          title: "A very long source title that must wrap instead of clipping on A5 paper",
          netloc: "example.com",
        },
      ],
      sourcesLabel: "Sources",
      wordmark: false,
    });
    try {
      const root = document.getElementById("zjs-print-view-root") as HTMLElement;
      const paper = root.querySelector(".zjs-print-paper") as HTMLElement;
      expect(root.querySelector("[data-zjs-print-cols]")).toBeNull();
      expect(root.querySelector("[data-zjs-print-rail]")).toBeNull();
      const bodyWrap = paper.querySelector(".zjs-print-body") as HTMLElement;
      expect(bodyWrap.firstElementChild?.getAttribute("data-dossier-sheet")).toBe("");
      const refRow = root.querySelector("#ref-1") as HTMLElement;
      expect(refRow.getAttribute("style")).toContain("overflow-wrap:anywhere");
      expect(refRow.getAttribute("style")).not.toContain("nowrap");
    } finally {
      dispose();
    }
  });
});

describe("printDocument WYSIWYG preview == paper parity", () => {
  it("wraps paper in fit-scaler box and strips viewport variant classes while keeping container variants and pre-computed grid tags", () => {
    const source = document.createElement("div");
    source.className = "mx-auto w-full px-4 sm:px-12";
    source.innerHTML = `
      <div class="sm:py-6 lg:mt-4">
        <h1 class="text-3xl sm:text-4xl lg:text-5xl">Title</h1>
        <div class="grid grid-cols-1 sm:grid-cols-3 @sm:grid-cols-2"><span>a</span><span>b</span></div>
      </div>`;
    const dispose = printDocument({ brand: "ZJBlog", title: "t", source, sources: [] });
    try {
      const root = document.getElementById("zjs-print-view-root") as HTMLElement;
      const fit = root.querySelector(".zjs-print-fit") as HTMLElement;
      const paper = root.querySelector(".zjs-print-paper") as HTMLElement;
      expect(fit).not.toBeNull();
      expect(fit.querySelector(".zjs-print-paper")).toBe(paper);

      const h1 = paper.querySelector("h1") as HTMLElement;
      expect(h1.getAttribute("class")).toBe("text-3xl");
      const innerWrap = h1.parentElement as HTMLElement;
      expect(innerWrap.getAttribute("class")).toBe("");

      const grid = paper.querySelector("[data-zjs-print-cols]") as HTMLElement;
      // sm:grid-cols-3 was read for tag before stripping sm:
      expect(grid.getAttribute("data-zjs-print-cols")).toBe("3");
      expect(grid.getAttribute("class")).toBe("grid grid-cols-1 @sm:grid-cols-2");
    } finally {
      dispose();
    }
  });

  it("deck paper never gets fit wrapper or viewport class stripping", () => {
    const source = document.createElement("div");
    source.className = "sm:grid sm:grid-cols-2";
    const dispose = printDocument({ brand: "ZJBlog", title: "deck", source, sources: [], paper: "deck" });
    try {
      const root = document.getElementById("zjs-print-view-root") as HTMLElement;
      expect(root.querySelector(".zjs-print-fit")).toBeNull();
      expect(root.querySelector("[class*='sm:grid']")).not.toBeNull();
    } finally {
      dispose();
    }
  });
});
