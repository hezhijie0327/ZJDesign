import fs from "node:fs";
import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { tipTapEditorDocData } from "../playground/src/demos/docs/editorDocData.ts";
import { tipTapEditorExamples } from "../playground/src/demos/docs/editorExamples.tsx";
import { TipTapEditorDemo } from "../playground/src/demos/editor2.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { TipTapEditor } from "../src/editor/tiptap/TipTapEditor.tsx";
import {
  assertColdSectionAlignment,
  assertDocShellRendered,
  assertDocsBDocDataBatch,
  assertDocsBExamplesBatch,
  assertExamplesRenderParity,
  assertNodeImportsDocData,
  assertPropsMatchInterface,
  assertPureDocDataSource,
  assertTocNavigationNoRemount,
  renderInDocProviders,
  runTscExamples,
} from "./docsBDocTestUtils.tsx";

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("zj-design-lang", "en");
  localStorage.setItem("zj-theme", "light");
  window.location.hash = "";
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  window.location.hash = "";
});

describe("TipTapEditor DemoDoc metadata and physical editor truth", () => {
  it("curates exact TipTapEditorProps with real defaults and Node-importable pure data", () => {
    assertPureDocDataSource("playground/src/demos/docs/editorDocData.ts");
    assertDocsBDocDataBatch([tipTapEditorDocData], ["markdown/tiptap-editor"]);
    assertPropsMatchInterface(tipTapEditorDocData, "src/editor/tiptap/TipTapEditor.tsx", "TipTapEditorProps", [
      "value",
      "onChange",
      "label",
      "format",
      "singleLine",
      "toolbar",
      "placeholder",
      "mentionPeople",
      "disabled",
      "autoFocus",
      "minHeight",
      "maxHeight",
      "ghostText",
      "compact",
      "toolbarClassName",
      "editableRef",
    ]);
    assertNodeImportsDocData({
      "playground/src/demos/docs/editorDocData.ts": { tipTapEditorDocData: "markdown/tiptap-editor" },
    });
    expect(DEMO_COMPONENTS["markdown/tiptap-editor"]).toEqual(["editor:CodeLanguageSelect", "editor:TipTapEditor"]);
  });

  it("verifies plainTextDoc literal insertion vs markdown parse, toolbar suppression, ghost non-document and disabled emitUpdate", async () => {
    const plain = render(
      <TipTapEditor format="text" label="Plain t" value={"# literal\n*bold*"} onChange={() => {}} />,
    );
    await waitFor(() => expect(plain.container.querySelector(".zjs-editor")).not.toBeNull());
    const plainEd = plain.container.querySelector(".zjs-editor")!;
    expect(plainEd.textContent).toContain("# literal");
    expect(plainEd.querySelector("h1")).toBeNull();
    plain.unmount();

    const md = render(<TipTapEditor format="markdown" label="Md t" value="# Real heading" onChange={() => {}} />);
    await waitFor(() => expect(md.container.querySelector(".zjs-editor h1")).not.toBeNull());
    expect(md.container.querySelector(".zjs-editor h1")!.textContent).toBe("Real heading");
    md.unmount();

    // Toolbar suppressed in plainMode (format="text") even with toolbar=true (default)
    const toolbarSrc = fs.readFileSync("src/editor/tiptap/TipTapEditor.tsx", "utf8");
    expect(toolbarSrc).toContain("{toolbar && !plainMode && editor ? <TipTapToolbar");
    expect(toolbarSrc).toContain('const plainMode = singleLine || format === "text";');
    expect(toolbarSrc).toContain("[plainMode, singleLine, placeholder, autoFocus]");

    // ghostText never enters document value or onChange
    const onChange = vi.fn();
    const ghost = render(<TipTapEditor label="Ghost t" ghostText="Try typing" onChange={onChange} value="" />);
    await waitFor(() => expect(ghost.container.querySelector(".zjs-editor")).not.toBeNull());
    expect(onChange).not.toHaveBeenCalledWith("Try typing");
    expect(toolbarSrc).toContain('if (tr.docChanged) return "";');
    expect(toolbarSrc).toContain("zjs-editor-ghost");
    ghost.unmount();

    // disabled toggle does not fire onChange and sets aria-disabled
    const onChangeDisabled = vi.fn();
    const dis = render(<TipTapEditor disabled={false} label="D t" onChange={onChangeDisabled} value="hello" />);
    await waitFor(() => expect(dis.container.querySelector(".zjs-editor")).not.toBeNull());
    dis.rerender(<TipTapEditor disabled label="D t" onChange={onChangeDisabled} value="hello" />);
    expect(dis.container.querySelector(".zjs-editor")!.getAttribute("aria-disabled")).toBe("true");
    expect(onChangeDisabled).not.toHaveBeenCalled();
    dis.unmount();
  });
});

describe("TipTapEditor examples and live route", () => {
  it("tsc-checks both examples and render-compares with specimens", async () => {
    assertDocsBExamplesBatch(
      [
        {
          examples: tipTapEditorExamples,
          exportName: "tipTapEditorExamples",
          sourceFile: "playground/src/demos/docs/editorExamples.tsx",
          ownerDemoFile: "playground/src/demos/editor2.tsx",
        },
      ],
      ["TipTapEditor.tsx", "CodeLanguageSelect.tsx", "Button.tsx", "SearchBox.tsx"],
    );
    const files = Object.fromEntries(tipTapEditorExamples.map((e) => [e.filename.replace(".tsx", ""), e.code]));
    const ok = runTscExamples(files);
    expect(ok.output).toBe("");
    expect(ok.status).toBe(0);
    await assertExamplesRenderParity(tipTapEditorExamples);
  }, 60_000);

  it("mounts TipTapEditorDemo with playground intact, EN/ZH docs and hash-safe TOC/cold deep link", async () => {
    const v = renderInDocProviders(<TipTapEditorDemo />);
    await waitFor(() => expect(v.container.querySelectorAll(".zjs-editor").length).toBeGreaterThanOrEqual(1));
    const nav = assertDocShellRendered(tipTapEditorDocData, tipTapEditorExamples);
    expect(v.container.querySelector("[data-workbench]")).toBeNull();
    assertTocNavigationNoRemount(nav, "markdown/tiptap-editor");
    expect(v.container.querySelectorAll("[data-doc-section]")).toHaveLength(7);
    v.unmount();

    localStorage.setItem("zj-design-lang", "zh");
    const zh = renderInDocProviders(<TipTapEditorDemo />);
    await waitFor(() => expect(zh.container.textContent).toContain(ZH[tipTapEditorDocData.overview!.whenToUseKey]));
    expect(zh.container.textContent).toContain(ZH["workbench.docSectionApi"]);
    zh.unmount();
    localStorage.setItem("zj-design-lang", "en");

    assertColdSectionAlignment(<TipTapEditorDemo />, "markdown/tiptap-editor", "api");
  }, 60_000);
});
