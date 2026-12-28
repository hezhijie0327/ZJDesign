import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { Image } from "@hezhijie0327/zjdesign";
import { MonitorFrame } from "@hezhijie0327/zjdesign/media";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  audioPlayerDocData,
  cameraPreviewDocData,
  fallbackImageDocData,
  mediaEmbedDocData,
  mediaTileDocData,
  modelViewerDocData,
  monitorFrameDocData,
  progressiveImageDocData,
  videoPlayerDocData,
} from "../playground/src/demos/docs/docsDMediaDocData.ts";
import * as mediaExamplesModule from "../playground/src/demos/docs/docsDMediaExamples.tsx";
import {
  audioPlayerDocExamples,
  cameraPreviewDocExamples,
  fallbackImageDocExamples,
  mediaEmbedDocExamples,
  mediaTileDocExamples,
  modelViewerDocExamples,
  monitorFrameDocExamples,
  progressiveImageDocExamples,
  videoPlayerDocExamples,
} from "../playground/src/demos/docs/docsDMediaExamples.tsx";
import {
  AudioPlayerDemo,
  CameraPreviewDemo,
  FallbackImageDemo,
  ImageRevealDemo,
  MediaEmbedDemo,
  MediaTileDemo,
  ModelViewerDemo,
  MonitorFrameDemo,
  ProgressiveImageDemo,
  VideoPlayerDemo,
} from "../playground/src/demos/media.tsx";
import { resolveRoute } from "../playground/src/lib/demos.ts";
import { enDocsD } from "../playground/src/lib/i18n/en/docsD.ts";
import { EN, type StringKey } from "../playground/src/lib/i18n/en.ts";
import { zhDocsD } from "../playground/src/lib/i18n/zh/docsD.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { getRouteNavRole } from "../playground/src/lib/taxonomy.ts";
import { demoDocSectionHref, sectionParamFromHash } from "../playground/src/workbench/demoDocSection.ts";
import { DEMO_DOC_SECTION_ORDER } from "../playground/src/workbench/demoDocTypes.ts";
import * as mainBarrel from "../src/index.ts";
import * as mediaBarrel from "../src/media/index.ts";
import {
  assertDocI18nResolved,
  canonicalHtml,
  evaluateExampleModule,
  extractInterfacePropMap,
  ROOT,
  renderWithDocProviders,
  runExamplesTsc,
  withDocProviders,
} from "./docsDTestUtils.tsx";

const MEDIA_DOCS = [
  audioPlayerDocData,
  videoPlayerDocData,
  monitorFrameDocData,
  cameraPreviewDocData,
  mediaEmbedDocData,
  fallbackImageDocData,
  progressiveImageDocData,
  mediaTileDocData,
  modelViewerDocData,
] as const;

const EXAMPLES_BY_ROUTE: Record<string, readonly (typeof audioPlayerDocExamples)[number][]> = {
  "media/audio": audioPlayerDocExamples,
  "media/video": videoPlayerDocExamples,
  "media/monitor-frame": monitorFrameDocExamples,
  "media/camera": cameraPreviewDocExamples,
  "media/embed": mediaEmbedDocExamples,
  "media/fallback-image": fallbackImageDocExamples,
  "media/progressive-image": progressiveImageDocExamples,
  "media/media-tile": mediaTileDocExamples,
  "media/model-viewer": modelViewerDocExamples,
};

const ALL_EXAMPLES = Object.values(EXAMPLES_BY_ROUTE).flat();

const INTERFACE_NAMES: Record<string, string> = {
  "media/audio": "AudioPlayerProps",
  "media/video": "VideoPlayerProps",
  "media/monitor-frame": "MonitorFrameProps",
  "media/camera": "CameraPreviewProps",
  "media/embed": "MediaEmbedProps",
  "media/fallback-image": "ImageProps",
  "media/progressive-image": "ProgressiveImageProps",
  "media/media-tile": "MediaTileProps",
  "media/model-viewer": "ModelViewerProps",
};

const OMITTED_PROPS: Record<string, string[]> = {
  "media/monitor-frame": [
    "className",
    "mediaClassName",
    "children",
    "status",
    "statusActions",
    "tabs",
    "controls",
    "controlActions",
    "dock",
  ],
  "media/fallback-image": ["className", "onLoad", "onError"],
};

const MEDIA_PREFIXES = [
  "demo.docsD.audio.",
  "demo.docsD.video.",
  "demo.docsD.monitor.",
  "demo.docsD.camera.",
  "demo.docsD.embed.",
  "demo.docsD.imgFail.",
  "demo.docsD.prog.",
  "demo.docsD.tile.",
  "demo.docsD.model.",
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

describe("Media DocData scope, source-truth props, pure data and i18n", () => {
  it("documents the 9 component-role media routes and leaves skill route media/image-reveal editorial", () => {
    expect(MEDIA_DOCS.map((d) => d.routeKey).sort()).toEqual(
      [
        "media/audio",
        "media/camera",
        "media/embed",
        "media/fallback-image",
        "media/media-tile",
        "media/model-viewer",
        "media/monitor-frame",
        "media/progressive-image",
        "media/video",
      ].sort(),
    );
    for (const doc of MEDIA_DOCS) {
      expect(getRouteNavRole(doc.routeKey)).toBe("component");
      expect(resolveRoute(doc.routeKey)).not.toBeNull();
    }

    const src = fs.readFileSync("playground/src/demos/media.tsx", "utf8");
    const start = src.indexOf("export function ImageRevealDemo() {");
    const body = src.slice(start, src.indexOf("\n}\n", start));
    expect(body).not.toContain("DemoDoc");
    const view = renderWithDocProviders(<ImageRevealDemo />);
    expect(view.container.querySelector("[data-demo-doc]")).toBeNull();
  });

  it("matches curated props to real Props interfaces and exact source defaults", () => {
    for (const doc of MEDIA_DOCS) {
      expect(fs.existsSync(path.join(ROOT, doc.sourcePath!))).toBe(true);
      const declared = extractInterfacePropMap(doc.sourcePath!, INTERFACE_NAMES[doc.routeKey]!);
      const omitted = OMITTED_PROPS[doc.routeKey] ?? ["className"];
      const expected = [...declared.keys()].filter((n) => !omitted.includes(n)).sort();
      expect(doc.api!.props.map((p) => p.name).sort(), `${doc.routeKey} prop names`).toEqual(expected);
      const inhText = (doc.api!.inheritanceKeys ?? []).map((k) => EN[k]).join(" ");
      for (const name of omitted) {
        expect(inhText.toLowerCase(), `${doc.routeKey} inheritance mentions ${name}`).toContain(name.toLowerCase());
      }
      for (const prop of doc.api!.props) {
        expect(prop.required ?? false, `${doc.routeKey}.${prop.name} required`).toBe(
          !declared.get(prop.name)!.optional,
        );
        if (prop.required) expect(prop.defaultValue).toBe("—");
      }

      const barrel =
        doc.importFrom === "@hezhijie0327/zjdesign"
          ? (mainBarrel as unknown as Record<string, unknown>)
          : (mediaBarrel as unknown as Record<string, unknown>);
      expect(barrel[doc.componentName], `${doc.componentName} in ${doc.importFrom}`).toBeTruthy();
    }

    expect(mainBarrel).not.toHaveProperty("FallbackImage");
    expect(fallbackImageDocData.componentName).toBe("Image");
    expect(fallbackImageDocData.sourcePath).toBe("src/atoms/Image/Image.tsx");
    expect(fallbackImageDocData.api!.props.find((p) => p.name === "src")?.required ?? false).toBe(false); // src?: string

    expect(audioPlayerDocData.api!.props.find((p) => p.name === "compact")?.defaultValue).toBe("false");
    expect(mediaEmbedDocData.api!.props.find((p) => p.name === "lazy")?.defaultValue).toBe("true");
    expect(progressiveImageDocData.api!.props.find((p) => p.name === "delayMs")?.defaultValue).toBe("600");
    expect(modelViewerDocData.api!.props.find((p) => p.name === "autoLoad")?.defaultValue).toBe("undefined");
    expect(modelViewerDocData.api!.props.find((p) => p.name === "lightbox")?.defaultValue).toBe("true");
    expect(monitorFrameDocData.api!.props.find((p) => p.name === "density")?.defaultValue).toBe('"default"');
  });

  it("validates fragments, types in barrels, related component routes and zero retired-name imports", () => {
    const fragmentsSrc = fs.readFileSync("src/styles/fragments.ts", "utf8");
    const barrelTexts = ["src/media/index.ts", "src/elements/index.ts", "src/index.ts"]
      .map((f) => fs.readFileSync(f, "utf8"))
      .join("\n");
    for (const doc of MEDIA_DOCS) {
      for (const frag of doc.materials?.fragments ?? []) {
        expect(fragmentsSrc).toContain(`export const ${frag} =`);
      }
      for (const t of doc.api!.types ?? []) {
        expect(barrelTexts, `type ${t.name} exported`).toContain(t.name);
      }
      const rels = doc.related!.map((r) => r.route);
      expect(new Set(rels).size).toBe(rels.length);
      expect(rels).not.toContain(doc.routeKey);
      for (const rel of doc.related!) {
        const resolved = resolveRoute(rel.route);
        expect(resolved, rel.route).not.toBeNull();
        expect(getRouteNavRole(rel.route)).toBe("component");
        expect(resolved!.entry.title).toBe(rel.label);
      }
      for (const ex of EXAMPLES_BY_ROUTE[doc.routeKey]!) {
        expect(ex.code).not.toMatch(/import\s*\{[^}]*\bFallbackImage\b/);
        expect(ex.code).not.toContain("<FallbackImage");
      }
    }
  });

  it("is pure Node-importable data, keeps examples in media.tsx only and has parity without media-key orphans", () => {
    const dataSrc = fs.readFileSync("playground/src/demos/docs/docsDMediaDocData.ts", "utf8");
    for (const m of dataSrc.matchAll(/^\s*import\s+(?!type\b)/gm)) {
      throw new Error(`runtime import in media data: ${m[0]}`);
    }
    expect(dataSrc).not.toContain("Examples");
    for (const doc of MEDIA_DOCS) expect(JSON.parse(JSON.stringify(doc))).toEqual(doc);

    const r = spawnSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        `import("./playground/src/demos/docs/docsDMediaDocData.ts").then(m => { const docs = Object.values(m).filter(v => v && typeof v === "object" && "routeKey" in v); process.stdout.write(String(docs.length)); })`,
      ],
      { cwd: ROOT, encoding: "utf8" },
    );
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toBe("9");

    expect(fs.existsSync("playground/src/demos/docs/index.ts")).toBe(false);
    expect(Object.keys(zhDocsD).sort()).toEqual(Object.keys(enDocsD).sort());
    const walk = (dir: string): string[] =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const p = path.join(dir, entry.name);
        return entry.isDirectory() ? walk(p) : /\.tsx?$/.test(entry.name) ? [p.replaceAll("\\", "/")] : [];
      });
    const importers = walk("playground/src")
      .filter((f) => f !== "playground/src/demos/docs/docsDMediaExamples.tsx")
      .filter((f) => fs.readFileSync(f, "utf8").includes("docsDMediaExamples"));
    expect(importers).toEqual(["playground/src/demos/media.tsx"]);
    const ownerSrc = fs.readFileSync("playground/src/demos/media.tsx", "utf8");
    for (const exportName of Object.keys(mediaExamplesModule)) {
      expect(ownerSrc.includes(exportName)).toBe(true);
    }

    const used = new Set<string>();
    for (const doc of MEDIA_DOCS)
      for (const k of assertDocI18nResolved(doc, EXAMPLES_BY_ROUTE[doc.routeKey]!)) used.add(k);
    for (const k of Object.keys(enDocsD)) {
      if (MEDIA_PREFIXES.some((p) => k.startsWith(p))) {
        expect(used.has(k), `orphan media key ${k}`).toBe(true);
        expect(ZH[k as StringKey]).toMatch(/[\u3400-\u9fff]/);
      }
    }

    // Cross-check all docExample(...) filename literals across every docsD*Examples.tsx file on disk so parallel categories never collide.
    const docsDir = "playground/src/demos/docs";
    const allDocExampleFilenames: string[] = [];
    for (const f of fs.readdirSync(docsDir)) {
      if (/^docsD.*Examples\.tsx$/.test(f)) {
        const s = fs.readFileSync(path.join(docsDir, f), "utf8");
        for (const m of s.matchAll(/\bd\w*Example\(\s*\n?\s*"[^"]+",\s*\n?\s*"([^"]+\.tsx)"/g)) {
          allDocExampleFilenames.push(m[1]!);
        }
      }
    }
    expect(new Set(allDocExampleFilenames).size, "global filename uniqueness across docsD*Examples.tsx").toBe(
      allDocExampleFilenames.length,
    );
    for (const ex of ALL_EXAMPLES) {
      expect(ex.filename).not.toBe("AudioPlayer.tsx");
      expect(ex.filename).not.toBe("VideoPlayer.tsx");
      expect(ex.filename).not.toBe("MonitorFrame.tsx");
      expect(ex.filename).not.toBe("Image.tsx");
      expect(ex.filename).not.toBe("ModelViewer.tsx");
    }
  });
});

describe("Media examples real tsc, DOM parity and source-truth behaviors", () => {
  it("compiles all 15 media example modules with real strict tsc and catches missing import negatively", () => {
    const files: Record<string, string> = {};
    for (const ex of ALL_EXAMPLES) files[ex.filename] = ex.code;
    const ok = runExamplesTsc(files);
    expect(ok.status, ok.output).toBe(0);
    expect(ok.output).toBe("");

    const broken = monitorFrameDocExamples[0]!.code
      .split("\n")
      .filter((l) => !l.includes('from "@hezhijie0327/zjdesign/media"'))
      .join("\n");
    const bad = runExamplesTsc({ "missing-media-import": broken });
    expect(bad.status).not.toBe(0);
    expect(bad.output).toContain("TS2304");
  }, 180_000);

  it("renders all 15 media specimens and evaluated code modules to identical canonical DOM", async () => {
    for (const ex of ALL_EXAMPLES) {
      const Comp = await evaluateExampleModule(ex.code);
      const a = renderWithDocProviders(ex.specimen);
      const b = renderWithDocProviders(<Comp />);
      expect(canonicalHtml(b.container.firstElementChild), `DOM parity for ${ex.id}`).toBe(
        canonicalHtml(a.container.firstElementChild),
      );
      a.unmount();
      b.unmount();
    }
  }, 60_000);

  it("proves AudioPlayer compact, VideoPlayer label/sandbox/poster and Image failure/hideOnError behavior", async () => {
    const AudioComp = await evaluateExampleModule(audioPlayerDocExamples[1]!.code);
    const a = renderWithDocProviders(<AudioComp />);
    expect(a.queryByText("Compact voice note")).toBeNull();
    expect(a.container.querySelector("audio")?.getAttribute("preload")).toBe("metadata");
    cleanup();

    const VideoComp = await evaluateExampleModule(videoPlayerDocExamples[0]!.code);
    const v = renderWithDocProviders(<VideoComp />);
    const btn = v.getByRole("button", { name: "Flower timelapse video" });
    expect(btn.getAttribute("aria-pressed")).toBe("false");
    const vid = v.container.querySelector("video")!;
    expect(vid.hasAttribute("controls")).toBe(false);
    expect(vid.getAttribute("poster")).toBe("/media/paper-photo.webp");
    cleanup();

    const HideComp = await evaluateExampleModule(fallbackImageDocExamples[1]!.code);
    const h = renderWithDocProviders(<HideComp />);
    expect(h.container.querySelectorAll("[data-media-failed]")).toHaveLength(1);
    const tile = h.container.querySelector("[data-media-failed]") as HTMLElement;
    expect(tile.getAttribute("role")).toBe("img");
    expect(tile.getAttribute("aria-label")).toBe("Missing cover artwork");
    expect(h.getByText("Missing cover artwork")).toBeTruthy();
    cleanup();

    const EmbedComp = await evaluateExampleModule(mediaEmbedDocExamples[0]!.code);
    const e = renderWithDocProviders(<EmbedComp />);
    const iframe = e.container.querySelector("iframe") as HTMLIFrameElement;
    expect(iframe.getAttribute("loading")).toBe("eager");
    expect(iframe.getAttribute("sandbox")).toBe("allow-scripts allow-same-origin allow-presentation allow-popups");
    expect(iframe.getAttribute("referrerpolicy") ?? iframe.referrerPolicy).toContain("strict-origin");
    cleanup();
  });

  it("proves Image graceMs arms only after loadstart and fires failure after timeout", () => {
    vi.useFakeTimers();
    const { container } = renderWithDocProviders(
      <Image src="/media/pending-never-settles.webp" graceMs={120} alt="Slow" />,
    );
    expect(container.querySelector("[data-media-failed]")).toBeNull();
    act(() => {
      vi.advanceTimersByTime(500);
    });
    // Not started loading yet -> grace clock never armed -> no failure even after 500ms
    expect(container.querySelector("[data-media-failed]")).toBeNull();

    const img = container.querySelector("img") as HTMLImageElement;
    act(() => {
      img.dispatchEvent(new Event("loadstart"));
    });
    act(() => {
      vi.advanceTimersByTime(119);
    });
    expect(container.querySelector("[data-media-failed]")).toBeNull();
    act(() => {
      vi.advanceTimersByTime(2);
    });
    expect(container.querySelector("[data-media-failed]")).not.toBeNull();
  });

  it("proves MonitorFrame immersive hides bars and fullscreen sets data attribute without native requestFullscreen", () => {
    const r = render(
      withDocProviders(
        <MonitorFrame immersive status={<span>STATUS_ONLY</span>} controls={<span>CONTROLS_ONLY</span>}>
          <div>media</div>
        </MonitorFrame>,
      ),
    );
    expect(r.queryByText("STATUS_ONLY")).toBeNull();
    expect(r.queryByText("CONTROLS_ONLY")).toBeNull();
    cleanup();

    const fsView = render(
      withDocProviders(
        <MonitorFrame fullscreen aspectRatio={16 / 9}>
          <div>media</div>
        </MonitorFrame>,
      ),
    );
    const root = fsView.container.firstElementChild as HTMLElement;
    expect(root.getAttribute("data-fullscreen")).toBe("true");
    expect(root.hasAttribute("data-aspect-box")).toBe(false); // fit disabled under fullscreen
  });

  it("proves ModelViewer examples allocate ZERO canvas/WebGL on poster-gated mount and CameraPreview cleanup stops tracks on unmount", async () => {
    for (const ex of modelViewerDocExamples) {
      const Comp = await evaluateExampleModule(ex.code);
      const v = renderWithDocProviders(<Comp />);
      expect(v.container.querySelectorAll("[data-model-viewer] canvas")).toHaveLength(0);
      expect(v.container.querySelectorAll("[data-model-viewer] button").length).toBeGreaterThanOrEqual(1);
      expect(v.container.querySelector("[data-model-viewer] img")?.getAttribute("src")).toBeTruthy();
      v.unmount();
    }

    // CameraPreview cleanup stops every track of stream on unmount (verified against real component lifecycle)
    const trackStop = vi.fn();
    const fakeStream = { getTracks: () => [{ stop: trackStop }] } as unknown as MediaStream;
    const getUserMedia = vi.fn().mockResolvedValue(fakeStream);
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: { getUserMedia },
    });
    const { CameraPreview } = await import("../src/media/CameraPreview.tsx");
    const cam = render(withDocProviders(<CameraPreview />));
    await act(async () => {
      await Promise.resolve();
    });
    expect(getUserMedia).toHaveBeenCalledTimes(1);
    expect(getUserMedia.mock.calls[0]![0]).toEqual({ video: { facingMode: "user" }, audio: false });
    expect(trackStop).not.toHaveBeenCalled();
    cam.unmount();
    expect(trackStop).toHaveBeenCalledTimes(1);
  });

  it("proves CameraConsentGate example and CameraPreviewDemo probe button[0] gating never request camera on initial view", async () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(() => Promise.resolve());
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => undefined);
    const trackStop = vi.fn();
    const fakeStream = { getTracks: () => [{ stop: trackStop }] } as unknown as MediaStream;
    const getUserMedia = vi.fn().mockResolvedValue(fakeStream);
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: { getUserMedia },
    });

    // Full route CameraPreviewDemo wrapped in DemoDoc: initial mount does NOT call getUserMedia; non-chrome button[0] is Playground Start
    const page = renderWithDocProviders(<CameraPreviewDemo />);
    expect(getUserMedia).not.toHaveBeenCalled();
    expect(page.container.querySelectorAll("video")).toHaveLength(0);
    const nonChromeButtons = [...page.container.querySelectorAll("button")].filter(
      (b) => !b.closest("[data-workbench-chrome]"),
    ) as HTMLButtonElement[];
    fireEvent.click(nonChromeButtons[0]!);
    await act(async () => {
      await Promise.resolve();
    });
    expect(getUserMedia).toHaveBeenCalledTimes(1);
    expect(page.container.querySelectorAll("video").length).toBeGreaterThanOrEqual(1);
    page.unmount();
    expect(trackStop).toHaveBeenCalled();

    getUserMedia.mockClear();
    trackStop.mockClear();
    const GateComp = await evaluateExampleModule(cameraPreviewDocExamples[0]!.code);
    const g = renderWithDocProviders(<GateComp />);
    expect(getUserMedia).not.toHaveBeenCalled();
    fireEvent.click(g.getByRole("button", { name: "Enable camera preview" }));
    await act(async () => {
      await Promise.resolve();
    });
    expect(getUserMedia).toHaveBeenCalledTimes(1);
    fireEvent.click(g.getByRole("button", { name: "Turn off camera" }));
    expect(trackStop).toHaveBeenCalledTimes(1);
  });

  it("proves MediaTile selected={false} emits aria-pressed='false' while omitted omits aria-pressed", async () => {
    const Comp = await evaluateExampleModule(mediaTileDocExamples[1]!.code);
    renderWithDocProviders(<Comp />);
    const explicitFalse = screen.getByRole("button", { name: "Explicit false tile" });
    const omitted = screen.getByRole("button", { name: "No pressed state tile" });
    expect(explicitFalse.getAttribute("aria-pressed")).toBe("false");
    expect(omitted.hasAttribute("aria-pressed")).toBe(false);
  });
});

describe("Media DemoDoc integration, ZH parity and hash TOC deep links", () => {
  function expectedSections(doc: (typeof MEDIA_DOCS)[number]) {
    const has: Record<string, boolean> = {
      overview: Boolean(doc.overview),
      playground: true,
      examples: Boolean(EXAMPLES_BY_ROUTE[doc.routeKey]?.length),
      api: Boolean(doc.api),
      behavior: Boolean(doc.behavior?.length),
      materials: Boolean(doc.materials),
      related: Boolean(doc.related?.length || doc.sourcePath),
    };
    return DEMO_DOC_SECTION_ORDER.filter((id) => has[id]);
  }

  it("renders all 9 media demo components with DemoDoc and varied section sets", () => {
    const comps: Array<[React.ComponentType, (typeof MEDIA_DOCS)[number]]> = [
      [AudioPlayerDemo, audioPlayerDocData],
      [VideoPlayerDemo, videoPlayerDocData],
      [MonitorFrameDemo, monitorFrameDocData],
      [CameraPreviewDemo, cameraPreviewDocData],
      [MediaEmbedDemo, mediaEmbedDocData],
      [FallbackImageDemo, fallbackImageDocData],
      [ProgressiveImageDemo, progressiveImageDocData],
      [MediaTileDemo, mediaTileDocData],
      [ModelViewerDemo, modelViewerDocData],
    ];
    for (const [Comp, doc] of comps) {
      const v = renderWithDocProviders(<Comp />);
      expect(v.container.querySelectorAll("[data-demo-doc]")).toHaveLength(1);
      expect(
        [...v.container.querySelectorAll("[data-doc-section]")].map((e) => e.getAttribute("data-doc-section")),
      ).toEqual(expectedSections(doc));
      v.unmount();
    }
  }, 60_000);

  it("renders ZH MonitorFrame notes and cold-loads #/media/monitor-frame?section=api with bounded alignment", async () => {
    localStorage.setItem("zj-design-lang", "zh");
    const zhView = renderWithDocProviders(<MonitorFrameDemo />);
    await waitFor(() => {
      for (const prop of monitorFrameDocData.api!.props) {
        expect(zhView.container.querySelector(`[data-doc-prop="${prop.name}"]`)?.textContent).toContain(
          ZH[prop.noteKey],
        );
      }
    });
    zhView.unmount();

    localStorage.setItem("zj-design-lang", "en");
    vi.useFakeTimers();
    window.location.hash = "#/media/monitor-frame?section=api";
    const calls: Array<{ id: string; behavior?: ScrollBehavior }> = [];
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(function (
      this: Element,
      opts?: boolean | ScrollIntoViewOptions,
    ) {
      calls.push({ id: this.id, behavior: typeof opts === "object" ? opts.behavior : undefined });
    });
    const view = renderWithDocProviders(<MonitorFrameDemo />);
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(calls.length).toBeGreaterThanOrEqual(3);
    expect(calls.every((c) => c.id === "api" && c.behavior === "instant")).toBe(true);
    expect(window.location.hash).toBe("#/media/monitor-frame?section=api");
    expect(demoDocSectionHref("media/monitor-frame", "api")).toBe("#/media/monitor-frame?section=api");
    expect(sectionParamFromHash("#/media/monitor-frame?section=api")).toBe("api");
    view.unmount();

    expect(EN["demo.docsD.model.propAutoLoad"]).toContain("autoLoad={false}");
  });
});
