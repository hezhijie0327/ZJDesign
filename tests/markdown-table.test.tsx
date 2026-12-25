import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { LocaleProvider } from "../src/i18n/index.ts";
import { hastTableToMarkdown, Markdown, MarkdownTable } from "../src/markdown/index.ts";

type HastNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

const text = (value: string): HastNode => ({ type: "text", value });
const el = (tagName: string, children: HastNode[] = [], properties?: Record<string, unknown>): HastNode => ({
  type: "element",
  tagName,
  properties: properties ?? {},
  children,
});
const cell = (tag: "th" | "td", children: HastNode[], properties?: Record<string, unknown>): HastNode =>
  el(tag, children, properties);
const row = (cells: HastNode[]): HastNode => el("tr", cells);
const tableOf = (header: HastNode[], body: HastNode[][]): HastNode => ({
  type: "element",
  tagName: "table",
  children: [text("\n"), el("thead", [row(header)]), text("\n"), el("tbody", body.map(row))],
});

let writeTextSpy: ReturnType<typeof vi.fn>;

beforeEach(() => {
  writeTextSpy = vi.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText: writeTextSpy },
  });
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("hastTableToMarkdown", () => {
  it("serializes thead/tbody tables with whitespace text nodes between rows", () => {
    const node = tableOf(
      [cell("th", [text("Name")]), cell("th", [text("Age")])],
      [[cell("td", [text("Alice")]), cell("td", [text("25")])]],
    );
    expect(hastTableToMarkdown(node)).toBe("| Name | Age |\n| --- | --- |\n| Alice | 25 |");
  });

  it("serializes inline formatting, code-span backtick runs, links, br and escaped pipes", () => {
    const cellContent = [
      el("strong", [text("B")]),
      text(" "),
      el("b", [text("B2")]),
      text(" "),
      el("em", [text("I")]),
      text(" "),
      el("i", [text("I2")]),
      text(" "),
      el("del", [text("D")]),
      text(" "),
      el("s", [text("S")]),
      el("br"),
      el("a", [text("link")], { href: "https://example.com/a?b=1" }),
    ];
    const codeRun = el("code", [text("a`b")]);
    const codePad = el("code", [text("`x")]);
    const pipeNewline = text("a | b\nc");
    const node = tableOf(
      [cell("th", [text("Fmt")]), cell("th", [text("Code")])],
      [[cell("td", cellContent), cell("td", [codeRun, text(" "), codePad])]],
    );
    const md = hastTableToMarkdown(node);
    const lines = md.split("\n");
    expect(lines[0]).toBe("| Fmt | Code |");
    expect(lines[1]).toBe("| --- | --- |");
    expect(lines[2]).toBe(
      "| **B** **B2** *I* *I2* ~~D~~ ~~S~~<br>[link](https://example.com/a?b=1) | ``a`b`` `` `x `` |",
    );
    expect(hastTableToMarkdown(tableOf([cell("th", [pipeNewline])], []))).toBe("| a \\| b<br>c |\n| --- |");
  });

  it("reads text-align style, align fallback and prefers style over align", () => {
    const node = tableOf(
      [
        cell("th", [text("A")], { style: "text-align: left" }),
        cell("th", [text("B")], { style: "text-align: center" }),
        cell("th", [text("C")], { style: "text-align: right" }),
        cell("th", [text("D")]),
        cell("th", [text("E")], { style: "color: red", align: "right" }),
      ],
      [[cell("td", [text("1")])]],
    );
    expect(hastTableToMarkdown(node)).toBe(
      "| A | B | C | D | E |\n| :--- | :---: | ---: | --- | ---: |\n| 1 |  |  |  |  |",
    );

    const styleWins = tableOf([cell("th", [text("S")], { style: "text-align: center", align: "left" })], []);
    expect(hastTableToMarkdown(styleWins)).toBe("| S |\n| :---: |");
  });

  it("pads ragged rows to the max column count and handles tfoot and direct tr rows", () => {
    const node: HastNode = el("table", [
      row([cell("th", [text("H1")])]),
      el("tbody", [
        row([cell("td", [text("b1")]), cell("td", [text("b2")]), cell("td", [text("b3")])]),
        row([cell("td", [text("short")])]),
      ]),
      el("tfoot", [row([cell("td", [text("f1")])])]),
    ]);
    expect(hastTableToMarkdown(node)).toBe(
      "| H1 |  |  |\n| --- | --- | --- |\n| b1 | b2 | b3 |\n| short |  |  |\n| f1 |  |  |",
    );
  });

  it("returns empty string for non-table or malformed input", () => {
    expect(hastTableToMarkdown(undefined)).toBe("");
    expect(hastTableToMarkdown(null)).toBe("");
    expect(hastTableToMarkdown({})).toBe("");
    expect(hastTableToMarkdown(el("div", [text("x")]))).toBe("");
    expect(hastTableToMarkdown(el("table", []))).toBe("");
  });
});

describe("MarkdownTable component", () => {
  it("renders wide-table classes, non-scrolling copy capsule, and copies HAST markdown", async () => {
    const md = [
      "| Name | Score | Note |",
      "| :--- | :---: | ---: |",
      "| **Alice** | 42 | See [docs](https://example.com/docs) |",
      "| Bob | 7 | `cmd` |",
    ].join("\n");
    const { container } = render(<Markdown>{md}</Markdown>);

    const table = container.querySelector("table");
    expect(table).not.toBeNull();
    expect(table?.className).toContain("w-max");
    expect(table?.className).toContain("min-w-full");
    expect(table?.className).toContain("border-collapse");

    const wrap = container.querySelector(".zjs-md-table");
    expect(wrap?.className).toContain("overflow-x-auto");
    expect(wrap?.parentElement?.className).toContain("group");
    expect(wrap?.parentElement?.className).toContain("relative");

    const ths = container.querySelectorAll("th");
    expect(ths[0]?.className).toContain("min-w-28");
    expect(ths[0]?.className).toContain("font-semibold");
    expect(ths[2]?.className).toContain("last:pe-10");
    expect(container.querySelector("td")?.className).toContain("min-w-28");
    expect(container.querySelector("td")?.className).toContain("break-words");

    const button = screen.getByRole("button", { name: "Copy as Markdown" });
    expect(button.closest(".zjs-md-table")).toBeNull();
    expect(button.className).toContain("bg-surface");
    expect(button.className).not.toContain("backdrop-blur");
    expect(button.className).toContain("transition-opacity");
    expect(button.className).toContain("dur-base");
    expect(button.className).toContain("opacity-0");
    expect(button.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");

    fireEvent.click(button);
    await waitFor(() =>
      expect(writeTextSpy).toHaveBeenCalledWith(
        "| Name | Score | Note |\n| :--- | :---: | ---: |\n| **Alice** | 42 | See [docs](https://example.com/docs) |\n| Bob | 7 | `cmd` |",
      ),
    );
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy();
    expect(button.textContent).toContain("Copied");
  });

  it("computes markdown lazily at click time via HAST node", async () => {
    let reads = 0;
    const hast = tableOf([cell("th", [text("Lazy")])], [[cell("td", [text("42")])]]);
    const proxyNode = new Proxy(hast, {
      get(target, prop, receiver) {
        reads += 1;
        return Reflect.get(target, prop, receiver) as unknown;
      },
    });
    render(
      <MarkdownTable node={proxyNode}>
        <thead>
          <tr>
            <th>Lazy</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>42</td>
          </tr>
        </tbody>
      </MarkdownTable>,
    );
    expect(reads).toBe(0);
    fireEvent.click(screen.getByRole("button", { name: "Copy as Markdown" }));
    await waitFor(() => expect(writeTextSpy).toHaveBeenCalledWith("| Lazy |\n| --- |\n| 42 |"));
    expect(reads).toBeGreaterThan(0);
  });

  it("falls back to DOM table serialization when node is missing or non-HAST", async () => {
    render(
      <MarkdownTable node={{ notHast: true }} labels={{ copyTable: "Copy table", copied: "Done" }}>
        <thead>
          <tr>
            <th style={{ textAlign: "right" }}>Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ textAlign: "right" }}>
              <strong>10</strong> <a href="https://example.com">src</a>
            </td>
          </tr>
        </tbody>
      </MarkdownTable>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Copy table" }));
    await waitFor(() =>
      expect(writeTextSpy).toHaveBeenCalledWith("| Amount |\n| ---: |\n| **10** [src](https://example.com) |"),
    );
    expect(await screen.findByRole("button", { name: "Done" })).toBeTruthy();
  });

  it("uses built-in zh-CN i18n labels by default and custom labels when provided", async () => {
    render(
      <LocaleProvider locale="zh-CN" storageKey={false} syncDocumentLang={false}>
        <MarkdownTable labels={{ copyTable: "导出表格", copied: "已导出" }}>
          <thead>
            <tr>
              <th>A</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
            </tr>
          </tbody>
        </MarkdownTable>
      </LocaleProvider>,
    );
    expect(screen.getByRole("button", { name: "导出表格" })).toBeTruthy();

    cleanup();
    render(
      <LocaleProvider locale="zh-CN" storageKey={false} syncDocumentLang={false}>
        <MarkdownTable>
          <thead>
            <tr>
              <th>A</th>
            </tr>
          </thead>
        </MarkdownTable>
      </LocaleProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "复制为 Markdown" }));
    expect(await screen.findByRole("button", { name: "已复制" })).toBeTruthy();
  });

  it("keeps the rendered <table> DOM node mounted across stream ticks and inline labels objects", () => {
    const { container, rerender } = render(
      <Markdown labels={{ copyTable: "Copy T", copied: "Copied T" }}>
        {"| Col |\n| --- |\n| 1 |\n\nParagraph."}
      </Markdown>,
    );
    const before = container.querySelector("table");
    expect(before).not.toBeNull();
    act(() => {
      rerender(
        <Markdown labels={{ copyTable: "Copy T", copied: "Copied T" }}>
          {"| Col |\n| --- |\n| 12 |\n\nParagraph."}
        </Markdown>,
      );
    });
    expect(container.querySelector("table")).toBe(before);
    expect(container.querySelector("tbody")?.textContent).toContain("12");
  });
});
