import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  AvatarDemo,
  BADGE_DEFAULTS,
  BadgeDemo,
  ImageAtomDemo,
  ReadoutsDemo,
  SpinnerSkeletonDemo,
  toBadgeProps,
} from "../playground/src/demos/atoms.tsx";
import {
  avatarDocData,
  badgeDocData,
  imageAtomDocData,
  readoutsDocData,
  spinnerSkeletonDocData,
} from "../playground/src/demos/docs/atomsDocData.ts";
import { avatarExamples, badgeExamples, imageAtomExamples } from "../playground/src/demos/docs/atomsExamples.tsx";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { Avatar } from "../src/atoms/Avatar/Avatar.tsx";
import { Badge } from "../src/atoms/Badge/Badge.tsx";
import { Image } from "../src/atoms/Image/Image.tsx";
import { Spinner } from "../src/atoms/Spinner/Spinner.tsx";
import { ImageGrid } from "../src/elements/ImageGrid/ImageGrid.tsx";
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
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";

const ALL_DOCS = [badgeDocData, avatarDocData, spinnerSkeletonDocData, imageAtomDocData, readoutsDocData];

const ALL_GROUPS = [
  {
    examples: badgeExamples,
    exportName: "badgeExamples",
    sourceFile: "playground/src/demos/docs/atomsExamples.tsx",
    ownerDemoFile: "playground/src/demos/atoms.tsx",
  },
  {
    examples: avatarExamples,
    exportName: "avatarExamples",
    sourceFile: "playground/src/demos/docs/atomsExamples.tsx",
    ownerDemoFile: "playground/src/demos/atoms.tsx",
  },
  {
    examples: imageAtomExamples,
    exportName: "imageAtomExamples",
    sourceFile: "playground/src/demos/docs/atomsExamples.tsx",
    ownerDemoFile: "playground/src/demos/atoms.tsx",
  },
];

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

describe("Atoms DemoDoc metadata and source truth", () => {
  it("matches real interfaces, defaults and physical behavior notes", () => {
    assertPureDocDataSource("playground/src/demos/docs/atomsDocData.ts");
    assertDocsBDocDataBatch(ALL_DOCS, [
      "atoms/badge",
      "atoms/avatar",
      "atoms/spinner-skeleton",
      "atoms/image-atom",
      "atoms/readouts",
    ]);
    assertPropsMatchInterface(badgeDocData, "src/atoms/Badge/Badge.tsx", "BadgeProps", [
      "tone",
      "variant",
      "size",
      "mono",
      "children",
    ]);
    assertPropsMatchInterface(avatarDocData, "src/atoms/Avatar/Avatar.tsx", "AvatarProps", [
      "name",
      "src",
      "size",
      "tone",
      "fallback",
      "decorative",
    ]);
    assertPropsMatchInterface(spinnerSkeletonDocData, "src/atoms/Spinner/Spinner.tsx", "SpinnerProps", [
      "size",
      "label",
    ]);
    assertPropsMatchInterface(imageAtomDocData, "src/atoms/Image/Image.tsx", "ImageProps", [
      "src",
      "fit",
      "caption",
      "fallback",
      "fallbackClassName",
      "hideOnError",
      "graceMs",
      "eager",
      "loading",
      "fade",
    ]);
    expect(readoutsDocData.api).toBeUndefined();
    expect(readoutsDocData.behavior).toBeUndefined();

    expect(BADGE_DEFAULTS).toEqual({ text: "Active", tone: "accent", variant: "soft", size: "sm", mono: false });
    expect("dot" in toBadgeProps(BADGE_DEFAULTS)).toBe(false);
    expect(getRegistryRoutes()).toHaveLength(267);
    expect(getPublicComponents()).toHaveLength(390);
  });

  it("verifies Badge, Avatar, Spinner, Image and ImageGrid real DOM contracts documented in prose", () => {
    const bDef = render(<Badge>Label</Badge>);
    const bExplicit = render(
      <Badge mono={false} size="sm" tone="neutral" variant="soft">
        Label
      </Badge>,
    );
    expect(bDef.container.innerHTML).toBe(bExplicit.container.innerHTML);
    const bSpan = bDef.container.querySelector("span")!;
    expect(bSpan.tagName).toBe("SPAN");
    expect(bSpan.className).toContain("min-h-6");
    bDef.unmount();
    bExplicit.unmount();

    const xs = render(
      <Badge size="xs" mono>
        7
      </Badge>,
    ).container.querySelector("span")!;
    expect(xs.className).toContain("min-h-5");
    expect(xs.className).not.toContain("min-h-6");
    expect(xs.className).toContain("px-1.5");
    expect(xs.className).toContain("leading-4");
    expect(xs.className).toContain("font-mono");

    // Avatar grapheme + fallback !== undefined + aria rules
    const av = render(<Avatar name="🧑‍💻 Ada" />);
    expect(av.container.textContent).toBe("🧑‍💻");
    expect(av.container.querySelector("span[role='img']")!.getAttribute("aria-label")).toBe("🧑‍💻 Ada");
    expect(av.container.querySelector("img")).toBeNull();
    av.unmount();
    const avNull = render(<Avatar fallback={null} name="Test" />);
    expect(avNull.container.textContent).toBe("");
    avNull.unmount();
    const avDeco = render(<Avatar decorative name="Deco" />).container.querySelector("span")!;
    expect(avDeco.getAttribute("aria-hidden")).toBe("true");
    expect(avDeco.getAttribute("role")).toBeNull();

    // Spinner label switches role
    expect(render(<Spinner label="Busy" />).container.querySelector('[role="status"]')).not.toBeNull();
    expect(
      render(<Spinner />)
        .container.querySelector("span")!
        .getAttribute("aria-hidden"),
    ).toBe("true");

    // Image failure tile immediate on src="" with alt role and caption, hideOnError null, chained onError
    const im = render(<Image alt="Broken pic" caption src="" />);
    const tile = im.container.querySelector("[data-media-failed]")!;
    expect(tile.getAttribute("role")).toBe("img");
    expect(tile.getAttribute("aria-label")).toBe("Broken pic");
    expect(tile.textContent).toContain("Broken pic");
    expect(im.container.querySelector("img")).toBeNull();
    im.unmount();

    expect(render(<Image hideOnError src="" />).container.firstChild).toBeNull();
    const spy = vi.fn();
    const liveImg = render(<Image alt="Live" onError={spy} src="https://example.invalid/x.png" />);
    fireEvent.error(liveImg.container.querySelector("img")!);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(liveImg.container.querySelector("[data-media-failed]")).not.toBeNull();
    liveImg.unmount();

    // ImageGrid passive vs button tiles
    const passive = render(
      <ImageGrid
        items={[
          { src: "a.png", alt: "A" },
          { src: "b.png", alt: "B" },
        ]}
      />,
    );
    expect(passive.container.querySelectorAll("button")).toHaveLength(0);
    passive.unmount();
    const onClick = vi.fn();
    const interactive = render(
      <ImageGrid
        items={[
          { src: "a.png", alt: "A" },
          { src: "b.png", alt: "B" },
        ]}
        onImageClick={onClick}
      />,
    );
    const btns = interactive.container.querySelectorAll("button");
    expect(btns).toHaveLength(2);
    fireEvent.click(btns[1]!);
    expect(onClick).toHaveBeenCalledWith(1);
  });

  it("is pure Node-importable and preserves SpinnerSkeleton aria-busy switch hook", () => {
    assertNodeImportsDocData({
      "playground/src/demos/docs/atomsDocData.ts": {
        badgeDocData: "atoms/badge",
        avatarDocData: "atoms/avatar",
        spinnerSkeletonDocData: "atoms/spinner-skeleton",
        imageAtomDocData: "atoms/image-atom",
        readoutsDocData: "atoms/readouts",
      },
    });
    const v = renderInDocProviders(<SpinnerSkeletonDemo />);
    const region = document.querySelector("[data-skeleton-region]")!;
    expect(region.getAttribute("aria-busy")).toBe("true");
    const sw = screen.getByRole("switch", { name: EN["demo.atoms.skeletonActivityLabel"] });
    fireEvent.click(sw);
    expect(region.getAttribute("aria-busy")).toBe("false");
    expect(document.querySelectorAll("[data-skeleton-region]")).toHaveLength(1);
    expect(v.container.querySelector("[data-demo-doc]")).not.toBeNull();
  });
});

describe("Atoms examples and live DemoDoc integration", () => {
  it("TypeScript-checks all 5 examples and render-compares specimens", async () => {
    assertDocsBExamplesBatch(ALL_GROUPS, [
      "Badge.tsx",
      "Avatar.tsx",
      "Spinner.tsx",
      "Skeleton.tsx",
      "Image.tsx",
      "ImageGrid.tsx",
      "Button.tsx",
      "Badge.tsx",
    ]);
    const files = Object.fromEntries(
      ALL_GROUPS.flatMap((g) => g.examples).map((e) => [e.filename.replace(".tsx", ""), e.code]),
    );
    const ok = runTscExamples(files);
    expect(ok.output).toBe("");
    expect(ok.status).toBe(0);
    await assertExamplesRenderParity(ALL_GROUPS.flatMap((g) => g.examples));
  }, 60_000);

  it("keeps Badge Workbench hooks and gallery intact inside DemoDoc and renders all 5 routes EN/ZH", async () => {
    const b = renderInDocProviders(<BadgeDemo />);
    const nav = assertDocShellRendered(badgeDocData, badgeExamples);
    expect(document.querySelectorAll("[data-workbench]")).toHaveLength(1);
    expect(screen.getByText("Badge.tsx")).toBeTruthy();
    const gallery = document.querySelector("[data-workbench-gallery]")!;
    const toneBadges = [...gallery.querySelectorAll("span")].filter((s) =>
      ["neutral", "accent", "ok", "danger", "warning"].includes(s.textContent ?? ""),
    );
    expect(toneBadges).toHaveLength(15);
    // Dirty stage label via inspector textbox -> survives TOC click without remount
    const textbox = screen.getByRole("textbox", { name: EN["demo.atoms.badgeTextLabel"] }) as HTMLInputElement;
    fireEvent.change(textbox, { target: { value: "Doc kept state" } });
    assertTocNavigationNoRemount(nav, "atoms/badge");
    expect((screen.getByRole("textbox", { name: EN["demo.atoms.badgeTextLabel"] }) as HTMLInputElement).value).toBe(
      "Doc kept state",
    );
    b.unmount();

    const others: Array<[(typeof ALL_DOCS)[number], unknown, () => React.JSX.Element]> = [
      [avatarDocData, avatarExamples, AvatarDemo],
      [spinnerSkeletonDocData, undefined, SpinnerSkeletonDemo],
      [imageAtomDocData, imageAtomExamples, ImageAtomDemo],
      [readoutsDocData, undefined, ReadoutsDemo],
    ];
    for (const [doc, examples, Comp] of others) {
      const v = renderInDocProviders(<Comp />);
      assertDocShellRendered(doc, examples as never);
      v.unmount();
      localStorage.setItem("zj-design-lang", "zh");
      const zh = renderInDocProviders(<Comp />);
      await waitFor(() => expect(zh.container.textContent).toContain(ZH[doc.overview!.whenToUseKey]));
      zh.unmount();
      localStorage.setItem("zj-design-lang", "en");
    }
  }, 60_000);

  it("aligns cold ?section=api and overview/related deep links without hash loss", () => {
    assertColdSectionAlignment(<BadgeDemo />, "atoms/badge", "api");
    assertColdSectionAlignment(<ReadoutsDemo />, "atoms/readouts", "related");
    assertColdSectionAlignment(<AvatarDemo />, "atoms/avatar", "overview");
  });
});
