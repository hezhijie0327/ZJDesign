import { afterEach, describe, expect, it, vi } from "vitest";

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
