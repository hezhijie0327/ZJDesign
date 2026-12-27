import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { mdTableCell } from "../playground/agent-docs/curated.ts";
import { generateAgentDocs } from "../playground/agent-docs/generate.ts";
import {
  authorCardDocData,
  commandPaletteDocData,
  failedImageDocData,
  giscusCommentsDocData,
  lockScreenDocData,
  notFoundDocData,
  postListDocData,
  proseDocData,
  siteNavDocData,
  storyBarDocData,
} from "../playground/src/demos/docs/editorialDocData.ts";
import {
  authorCardExamples,
  failedImageExamples,
  lockScreenExamples,
  postListExamples,
  siteNavExamples,
  storyBarExamples,
} from "../playground/src/demos/docs/editorialExamples.tsx";
import {
  AuthorCardDemo,
  CommandPaletteDemo,
  FailedImageDemo,
  GiscusCommentsDemo,
  LockScreenDemo,
  NotFoundDemo,
  PostListDemo,
  ProseDemo,
  SiteNavDemo,
  StoryBarDemo,
} from "../playground/src/demos/editorial.tsx";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { FailedImage } from "../src/atoms/FailedImage/FailedImage.tsx";
import { StoryBar } from "../src/layout/StoryBar.tsx";
import { Prose } from "../src/markdown/Prose.tsx";
import { LockScreen } from "../src/matter/LockScreen/LockScreen.tsx";
import { NotFound } from "../src/matter/NotFound/NotFound.tsx";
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

const DOCS = [
  postListDocData,
  authorCardDocData,
  notFoundDocData,
  giscusCommentsDocData,
  commandPaletteDocData,
  lockScreenDocData,
  siteNavDocData,
  storyBarDocData,
  proseDocData,
  failedImageDocData,
];

const EX_FILE = "playground/src/demos/docs/editorialExamples.tsx";
const OWNER = "playground/src/demos/editorial.tsx";
const GROUPS = [
  { examples: postListExamples, exportName: "postListExamples", sourceFile: EX_FILE, ownerDemoFile: OWNER },
  { examples: authorCardExamples, exportName: "authorCardExamples", sourceFile: EX_FILE, ownerDemoFile: OWNER },
  { examples: lockScreenExamples, exportName: "lockScreenExamples", sourceFile: EX_FILE, ownerDemoFile: OWNER },
  { examples: siteNavExamples, exportName: "siteNavExamples", sourceFile: EX_FILE, ownerDemoFile: OWNER },
  { examples: storyBarExamples, exportName: "storyBarExamples", sourceFile: EX_FILE, ownerDemoFile: OWNER },
  { examples: failedImageExamples, exportName: "failedImageExamples", sourceFile: EX_FILE, ownerDemoFile: OWNER },
];
const ALL_EXAMPLES = GROUPS.flatMap((g) => g.examples);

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

describe("Editorial DemoDoc metadata and source truth", () => {
  it("curates exact source interfaces and Node-importable pure data for all 10 component routes", () => {
    assertPureDocDataSource("playground/src/demos/docs/editorialDocData.ts");
    assertDocsBDocDataBatch(DOCS, [
      "feedback/post-list",
      "scenes/author-card",
      "feedback/not-found",
      "feedback/giscus-comments",
      "navigation/command-palette",
      "crypto/lock-screen",
      "navigation/site-nav",
      "layout/story-bar",
      "markdown/prose",
      "media/failed-image",
    ]);

    assertPropsMatchInterface(postListDocData, "src/matter/PostList/PostList.tsx", "PostListProps", [
      "items",
      "hrefBase",
      "hrefFor",
      "linkComponent",
      "labels",
    ]);
    assertPropsMatchInterface(authorCardDocData, "src/matter/AuthorCard/AuthorCard.tsx", "AuthorCardProps", [
      "name",
      "title",
      "subtitle",
      "avatar",
      "postmark",
      "seed",
    ]);
    assertPropsMatchInterface(notFoundDocData, "src/matter/NotFound/NotFound.tsx", "NotFoundProps", [
      "title",
      "description",
      "actionLabel",
      "href",
      "onAction",
      "linkComponent",
      "icon",
    ]);
    assertPropsMatchInterface(
      giscusCommentsDocData,
      "src/comments/GiscusComments.tsx",
      "GiscusCommentsProps",
      ["repo", "repoId", "category", "categoryId", "routeKey", "lang", "mapping", "themeFor", "labels"],
      [{ relFile: "src/comments/GiscusComments.tsx", interfaceName: "GiscusConfig" }],
    );
    assertPropsMatchInterface(
      commandPaletteDocData,
      "src/matter/CommandPalette/CommandPalette.tsx",
      "CommandPaletteProps",
      [
        "onSelect",
        "items",
        "loadItems",
        "open",
        "onOpenChange",
        "hotkey",
        "openEvent",
        "emptyLimit",
        "resultLimit",
        "labels",
      ],
    );
    assertPropsMatchInterface(lockScreenDocData, "src/matter/LockScreen/LockScreen.tsx", "LockScreenProps", [
      "seed",
      "onSubmit",
      "labels",
    ]);
    assertPropsMatchInterface(siteNavDocData, "src/matter/SiteNav/SiteNav.tsx", "SiteNavProps", [
      "brand",
      "items",
      "actions",
      "linkComponent",
      "labels",
      "menuId",
      "collapseKey",
    ]);
    assertPropsMatchInterface(storyBarDocData, "src/layout/StoryBar.tsx", "StoryBarProps", [
      "sections",
      "label",
      "trailing",
      "onJump",
    ]);
    assertPropsMatchInterface(proseDocData, "src/markdown/Prose.tsx", "ProseProps", [
      "html",
      "needsKatex",
      "onNeedsKatex",
      "labels",
      "deckPrint",
    ]);
    assertPropsMatchInterface(failedImageDocData, "src/atoms/FailedImage/FailedImage.tsx", "FailedImageProps", [
      "alt",
      "caption",
      "children",
    ]);

    assertNodeImportsDocData({
      "playground/src/demos/docs/editorialDocData.ts": {
        postListDocData: "feedback/post-list",
        authorCardDocData: "scenes/author-card",
        notFoundDocData: "feedback/not-found",
        giscusCommentsDocData: "feedback/giscus-comments",
        commandPaletteDocData: "navigation/command-palette",
        lockScreenDocData: "crypto/lock-screen",
        siteNavDocData: "navigation/site-nav",
        storyBarDocData: "layout/story-bar",
        proseDocData: "markdown/prose",
        failedImageDocData: "media/failed-image",
      },
    });
  });

  it("NotFound: default link vs onAction button mode and hardcoded h1 heading", () => {
    const linkMode = render(<NotFound />);
    expect(linkMode.container.querySelector("h1")!.textContent).toBe("404");
    expect(linkMode.container.querySelector('a[href="/"]')).not.toBeNull();
    expect(linkMode.container.querySelector("button")).toBeNull();
    linkMode.unmount();

    const onAction = vi.fn();
    const actionMode = render(<NotFound onAction={onAction} actionLabel="Back home" />);
    expect(actionMode.container.querySelector('a[href="/"]')).toBeNull();
    const btn = actionMode.container.querySelector("button")!;
    fireEvent.click(btn);
    expect(onAction).toHaveBeenCalledTimes(1);
    actionMode.unmount();
  });

  it("LockScreen: native password input, false keeps value + role=alert, true leaves form to host", async () => {
    const onSubmit = vi.fn(async (pw: string) => pw === "paper");
    const v = renderInDocProviders(<LockScreen onSubmit={onSubmit} seed="t1" />);
    const input = v.container.querySelector('input[type="password"]') as HTMLInputElement;
    expect(input).not.toBeNull();
    expect(input.getAttribute("autocomplete")).toBe("off");
    fireEvent.change(input, { target: { value: "wrong-pass" } });
    const form = v.container.querySelector("form")!;
    fireEvent.submit(form);
    await waitFor(() => expect(v.container.querySelector('[role="alert"]')).not.toBeNull());
    expect(onSubmit).toHaveBeenCalledWith("wrong-pass");
    expect((v.container.querySelector('input[type="password"]') as HTMLInputElement).value).toBe("wrong-pass");

    // Correct password resolves true -> LockScreen itself keeps rendering the form (host owns swap)
    fireEvent.change(input, { target: { value: "paper" } });
    fireEvent.submit(form);
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith("paper"));
    await waitFor(() => expect(v.container.querySelector("form")).not.toBeNull());
    expect(v.container.querySelector('[role="alert"]')).toBeNull();
    v.unmount();
  });

  it("StoryBar custom onJump keeps hash safe and FailedImage alt/role contract", () => {
    window.location.hash = "#/layout/story-bar";
    const onJump = vi.fn((e: { preventDefault: () => void }) => e.preventDefault());
    const sb = renderInDocProviders(
      <StoryBar
        className="static block"
        label="Test chapters"
        onJump={onJump}
        sections={[{ id: "sec-a", no: "01", label: "Alpha" }]}
      />,
    );
    const link = sb.container.querySelector('a[href="#sec-a"]') as HTMLAnchorElement;
    fireEvent.click(link, { button: 0 });
    expect(onJump).toHaveBeenCalledTimes(1);
    expect(window.location.hash).toBe("#/layout/story-bar");
    sb.unmount();

    const fi = render(<FailedImage alt="Missing cover" caption />);
    const span = fi.container.querySelector("span")!;
    expect(span.getAttribute("data-media-failed")).not.toBeNull();
    expect(span.getAttribute("role")).toBe("img");
    expect(span.getAttribute("aria-label")).toBe("Missing cover");
    expect(span.textContent).toContain("Missing cover");
    fi.unmount();

    const deco = render(<FailedImage alt="" caption />).container.querySelector("span")!;
    expect(deco.getAttribute("aria-hidden")).toBe("true");
    expect(deco.getAttribute("role")).toBeNull();
  });

  it("Prose syncs copy-code labels, copies via delegated click and ProseDemo first .prose stays in playground", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    const html = `<div class="code-card"><button class="copy-code" type="button">Static Copy</button><pre><code>const x = 1;</code></pre></div>`;
    const v = renderInDocProviders(<Prose html={html} labels={{ copyCode: "Copy snippet", copied: "Copied OK" }} />);
    const btn = v.container.querySelector(".copy-code") as HTMLButtonElement;
    expect(btn.textContent).toBe("Copy snippet");
    fireEvent.click(btn);
    await waitFor(() => expect(btn.dataset.copied).toBe("true"));
    expect(writeText).toHaveBeenCalledWith("const x = 1;");
    expect(btn.textContent).toBe("Copied OK");
    v.unmount();

    const demo = renderInDocProviders(<ProseDemo />);
    const firstProse = demo.container.querySelector(".prose")!;
    expect(firstProse.closest('[data-doc-section="playground"]')).not.toBeNull();
    expect(demo.container.querySelectorAll(".prose")).toHaveLength(1);
    demo.unmount();
  });

  it("CommandPaletteDemo mounts closed overlay initially and opens via playground trigger only", () => {
    const v = renderInDocProviders(<CommandPaletteDemo />);
    expect(document.querySelector('[role="dialog"][aria-modal="true"]')).toBeNull();
    const playground = v.container.querySelector('[data-doc-section="playground"]') as HTMLElement;
    const openBtn = playground.querySelector("button")!;
    fireEvent.click(openBtn);
    expect(document.querySelector('[role="dialog"][aria-modal="true"]')).not.toBeNull();
    // Close via Escape through useDialogFocus or unmount
    v.unmount();
  });
});

describe("Editorial examples and live routes", () => {
  it("tsc-checks all 6 examples and render-compares with specimens", async () => {
    assertDocsBExamplesBatch(GROUPS, [
      "PostList.tsx",
      "AuthorCard.tsx",
      "LockScreen.tsx",
      "SiteNav.tsx",
      "StoryBar.tsx",
      "FailedImage.tsx",
      "Prose.tsx",
      "NotFound.tsx",
    ]);
    const files = Object.fromEntries(ALL_EXAMPLES.map((e) => [e.filename.replace(".tsx", ""), e.code]));
    const ok = runTscExamples(files);
    expect(ok.output).toBe("");
    expect(ok.status).toBe(0);
    await assertExamplesRenderParity(ALL_EXAMPLES);
  }, 60_000);

  it("preserves Giscus heading count 2 in ZH (playground-shell contract) inside DemoDoc", async () => {
    localStorage.setItem("zj-design-lang", "zh");
    renderInDocProviders(<GiscusCommentsDemo />);
    await waitFor(() => {
      expect(document.querySelectorAll("h2").length).toBeGreaterThanOrEqual(2);
    });
    const headings = Array.from(document.querySelectorAll("h2")).filter((h) => h.textContent === "评论与讨论");
    expect(headings).toHaveLength(2);
    const texts = headings.map((h) => h.closest("section")?.textContent ?? "");
    expect(texts.some((t) => t.includes("评论区准备中"))).toBe(true);
    expect(texts.some((t) => !t.includes("评论区准备中"))).toBe(true);
  }, 30_000);

  it("mounts all 10 editorial routes in EN and ZH with canonical sections, TOC and cold links", () => {
    const cases: Array<[() => React.JSX.Element, (typeof DOCS)[number], unknown]> = [
      [PostListDemo, postListDocData, postListExamples],
      [AuthorCardDemo, authorCardDocData, authorCardExamples],
      [NotFoundDemo, notFoundDocData, undefined],
      [GiscusCommentsDemo, giscusCommentsDocData, undefined],
      [CommandPaletteDemo, commandPaletteDocData, undefined],
      [LockScreenDemo, lockScreenDocData, lockScreenExamples],
      [SiteNavDemo, siteNavDocData, siteNavExamples],
      [StoryBarDemo, storyBarDocData, storyBarExamples],
      [ProseDemo, proseDocData, undefined],
      [FailedImageDemo, failedImageDocData, failedImageExamples],
    ];
    for (const [Comp, doc, ex] of cases) {
      const v = renderInDocProviders(<Comp />);
      const nav = assertDocShellRendered(doc, ex as never);
      assertTocNavigationNoRemount(nav, doc.routeKey);
      expect(v.container.textContent).toContain(EN[doc.overview!.whenToUseKey]);
      v.unmount();

      localStorage.setItem("zj-design-lang", "zh");
      const zh = renderInDocProviders(<Comp />);
      expect(zh.container.textContent).toContain(ZH[doc.overview!.whenToUseKey]);
      zh.unmount();
      localStorage.setItem("zj-design-lang", "en");
    }
    assertColdSectionAlignment(<ProseDemo />, "markdown/prose", "api");
    assertColdSectionAlignment(<PostListDemo />, "feedback/post-list", "api");
    assertColdSectionAlignment(<SiteNavDemo />, "navigation/site-nav", "behavior");
  }, 60_000);
});

describe("GiscusConfig source-truth regression", () => {
  const EXPECTED_GISCUS_ALIAS = `{ repo: \`\${string}/\${string}\` | ""; repoId: string; category: string; categoryId: string }`;

  it("declares exact GiscusConfig alias text and accurate gcPropRepo prose in EN/ZH and rendered DOM", () => {
    const giscusType = (giscusCommentsDocData.api?.types ?? []).find((t) => t.name === "GiscusConfig");
    expect(giscusType?.definition).toBe(EXPECTED_GISCUS_ALIAS);

    expect(EN["demo.docsB.gcPropRepo"]).toContain(`\${string}/\${string} | ""`);
    expect(ZH["demo.docsB.gcPropRepo"]).toContain(`\${string}/\${string} | ""`);
    expect(EN["demo.docsB.gcPropRepo"]).not.toContain("{owner}");
    expect(ZH["demo.docsB.gcPropRepo"]).not.toContain("{owner}");
    expect(EN["demo.docsB.gcPropRepo"]).not.toContain("typed {string}/{string}");
    expect(ZH["demo.docsB.gcPropRepo"]).not.toContain("类型为 {string}/{string}");

    const v = renderInDocProviders(<GiscusCommentsDemo />);
    assertDocShellRendered(giscusCommentsDocData, undefined);
    const typeItem = document.querySelector('[data-doc-type="GiscusConfig"]') as HTMLElement;
    expect(typeItem).not.toBeNull();
    const codes = typeItem.querySelectorAll("code");
    expect(codes[1]?.textContent).toBe(EXPECTED_GISCUS_ALIAS);
    expect(document.getElementById("api")?.textContent).toContain(EN["demo.docsB.gcPropRepo"]);
    v.unmount();
  });

  it("emits clean GiscusConfig type row and gcPropRepo cell in generated agent Markdown", () => {
    const files = generateAgentDocs({
      repoRoot: process.cwd(),
      curatedDocs: { "feedback/giscus-comments": giscusCommentsDocData },
    });
    const md = files.find((f) => f.fileName === "skills/feedback/giscus-comments.md")?.content ?? "";
    expect(md).not.toBe("");
    expect(md).not.toContain("{owner}");
    expect(md).toContain(`\${string}/\${string}`);
    expect(md).toContain(mdTableCell(EN["demo.docsB.gcPropRepo"]));

    const propRepoRow = md.split("\n").find((l) => l.startsWith("| `repo`")) ?? "";
    expect(propRepoRow).not.toBe("");
    // Four-column GFM props row: escaped `\|` inside gcPropRepo keeps the row at exactly 4 columns.
    expect(propRepoRow.split(/(?<!\\)\|/).length).toBe(6);

    const typeRow = md.split("\n").find((l) => l.startsWith("| `GiscusConfig` |")) ?? "";
    expect(typeRow).not.toBe("");
    // Two-column GFM type row: leading + 2 cells + trailing = 4 unescaped-pipe segments.
    expect(typeRow.split(/(?<!\\)\|/).length).toBe(4);
    // codeSpan converts inner template-literal backticks to apostrophes so only the 4 wrapper backticks remain.
    expect(typeRow.match(/`/g)).toHaveLength(4);
    expect(typeRow).toContain("repoId: string; category: string; categoryId: string");
  });
});
