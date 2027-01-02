import fs from "node:fs";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { loadOptionalCuratedDocs, serializeCuratedSections } from "../playground/agent-docs/curated.ts";
import { generateAgentDocs, parseDemoRegistry } from "../playground/agent-docs/generate.ts";
import { dossierSheetViewDocData } from "../playground/src/demos/docs/docsDDossierDocData.ts";
import { checkboxDocData } from "../playground/src/demos/docs/docsDFormsDocData.ts";
import { postmarkDocData, tooltipDocData } from "../playground/src/demos/docs/docsDGapsDocData.ts";
import { streamingEngineDocData } from "../playground/src/demos/docs/docsDMarkdownExtraDocData.ts";
import { modelViewerDocData } from "../playground/src/demos/docs/docsDMediaDocData.ts";
import { enDocsD } from "../playground/src/lib/i18n/en/docsD.ts";
import { EN, type StringKey } from "../playground/src/lib/i18n/en.ts";
import { zhDocsD } from "../playground/src/lib/i18n/zh/docsD.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import type { DemoDocData } from "../playground/src/workbench/demoDocTypes.ts";
import { Checkbox } from "../src/elements/Checkbox/Checkbox.tsx";
import { Tooltip } from "../src/elements/Tooltip/Tooltip.tsx";
import { createStreamBlockCache } from "../src/markdown/blockCache.ts";
import { DossierSheetView } from "../src/matter/DossierSheet/DossierSheetView.tsx";
import type { DossierSheet } from "../src/matter/DossierSheet/dossier.ts";
import { Postmark } from "../src/matter/Postmark/Postmark.tsx";
import { renderWithDocProviders } from "./docsDTestUtils.tsx";

const ROOT = process.cwd();
const read = (rel: string) => fs.readFileSync(rel, "utf8");
const enOf = (key: string) => EN[key as StringKey] as string;
const zhOf = (key: string) => ZH[key as StringKey] as string;

/** Extract a CSS rule block `{ ... }` body for an exact selector at line start. */
function cssRuleBody(css: string, selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const m = new RegExp(`(^|\\n)\\s*${escaped}\\s*\\{([^}]*)\\}`, "m").exec(css);
  if (!m) throw new Error(`CSS rule not found: ${selector}`);
  return m[2]!;
}

const K = {
  postDecorative: "demo.docsD.postmark.propDecorative",
  postVar: "demo.docsD.postmark.varDecorative",
  dossierIcons: "demo.docsD.dossier.propIcons",
  tipIntent: "demo.docsD.tooltip.behIntent",
  engineFreeze: "demo.docsD.engine.behMathFreeze",
  checkboxVisual: "demo.docsD.checkbox.behVisual",
  modelInView: "demo.docsD.model.behInView",
  modelAuto: "demo.docsD.model.behAutoRotateMotion",
} as const;

const ALL_EIGHT: readonly string[] = Object.values(K);

function CustomGh(props: { className?: string; "aria-hidden"?: "true" }) {
  return (
    <span className={props.className} data-testid="custom-gh">
      GH
    </span>
  );
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("zj-design-lang", "en");
  localStorage.setItem("zj-theme", "light");
  window.location.hash = "";
  document.documentElement.removeAttribute("data-motion");
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  document.documentElement.removeAttribute("data-motion");
  window.location.hash = "";
});

describe("1. Postmark decorative: ARIA-only toggle, root stays hit-testable, click-through via className", () => {
  it("matches Postmark.tsx and paper.css rules and proves runtime ARIA + class contract", () => {
    const tsx = read("src/matter/Postmark/Postmark.tsx");
    const css = read("src/tokens/paper.css");
    expect(tsx).toContain("aria-hidden={decorative || undefined}");
    const rootCss = cssRuleBody(css, ".paper-postmark");
    const beforeCss = cssRuleBody(css, ".paper-postmark::before");
    expect(rootCss).not.toContain("pointer-events"); // root still hit-tests
    expect(beforeCss).toContain("pointer-events: none"); // only inner ring pseudo-element is click-through

    const a = render(<Postmark label="SEAL" />);
    const elA = a.container.querySelector(".paper-postmark") as HTMLElement;
    expect(elA.getAttribute("aria-hidden")).toBe("true");
    expect(elA.className).not.toContain("pointer-events-none");
    cleanup();

    const b = render(<Postmark label="SEAL" decorative={false} />);
    const elB = b.container.querySelector(".paper-postmark") as HTMLElement;
    expect(elB.hasAttribute("aria-hidden")).toBe(false);
    expect(elB.className).not.toContain("pointer-events-none");
    cleanup();

    const c = render(<Postmark label="SEAL" className="pointer-events-none" decorative={false} />);
    const elC = c.container.querySelector(".paper-postmark") as HTMLElement;
    expect(elC.className.split(/\s+/)).toContain("pointer-events-none");
    cleanup();
  });

  it("states the exact contract in EN/ZH and omits stale non-interactive prose", () => {
    for (const key of [K.postDecorative, K.postVar]) {
      const en = enOf(key);
      const zh = zhOf(key);
      expect(en).toContain("pointer-events: none");
      expect(en).toContain("::before");
      expect(en).toContain("pointer-events-none");
      expect(en).toContain("className");
      expect(en).toContain("aria-hidden={decorative || undefined}");
      expect(en).toContain("hit-test");
      expect(zh).toContain("pointer-events: none");
      expect(zh).toContain("::before");
      expect(zh).toContain("pointer-events-none");
      expect(zh).toContain("aria-hidden={decorative || undefined}");
      // No claim that root or CSS turns off pointer events
      for (const bad of [
        "keeps stamp non-interactive",
        "decorative stamp non-interactive",
        "stamp non-interactive",
        ".paper-postmark rule)",
      ]) {
        expect(en).not.toContain(bad);
      }
      expect(zh).not.toContain("不响应指针");
      expect(zh).not.toContain("使装饰印章不响应");
    }
  });
});

describe("2. Dossier icons: optional override map over DEFAULT_ICONS (SiGithub/SiWechat + lucide)", () => {
  const baseSheet: DossierSheet = {
    letterhead: {
      name: "Ada Lovelace",
      facts: [
        { icon: "github", text: "octo" },
        { icon: "wechat", text: "weixin" },
      ],
      contacts: [],
      stats: [],
    },
    bands: [],
  };

  it("matches DossierSheetView.tsx DEFAULT_ICONS and renders github/wechat WITHOUT icons prop", () => {
    const src = read("src/matter/DossierSheet/DossierSheetView.tsx");
    expect(src).toContain('import { SiGithub, SiWechat } from "@icons-pack/react-simple-icons";');
    expect(src).toContain("github: SiGithub");
    expect(src).toContain("wechat: SiWechat");
    expect(src).toContain("icons?.[name] ?? DEFAULT_ICONS[name]");
    for (const lucideName of ["Cake", "Briefcase", "MapPin", "Mail", "MessageCircle"]) {
      expect(src).toContain(lucideName);
    }

    // No icons prop supplied: github and wechat brand SVGs render out of the box
    const v = render(<DossierSheetView sheet={baseSheet} fallbackName="Fallback" />);
    const root = v.container.querySelector("[data-dossier-sheet]") as HTMLElement;
    expect(root.querySelectorAll("svg")).toHaveLength(2);
    v.unmount();

    // Partial override replaces only github; wechat falls back to SiWechat default
    const v2 = render(<DossierSheetView icons={{ github: CustomGh }} sheet={baseSheet} fallbackName="Fallback" />);
    expect(screen.getByTestId("custom-gh")).toBeTruthy();
    expect(v2.container.querySelectorAll("[data-dossier-sheet] svg")).toHaveLength(1);
    v2.unmount();
  });

  it("states optional override and built-in SiGithub/SiWechat in EN/ZH, never requiring host github icon", () => {
    const en = enOf(K.dossierIcons);
    const zh = zhOf(K.dossierIcons);
    for (const token of ["DEFAULT_ICONS", "SiGithub", "SiWechat", "simple-icons", "lucide-react", "??"]) {
      expect(en).toContain(token);
      expect(zh).toContain(token);
    }
    expect(en).toContain("simple-icons brand package");
    expect(zh).toContain("simple-icons 品牌图标包");
    for (const text of [en, zh]) {
      expect(text).not.toContain("@icons-pack");
      expect(text).not.toContain("react-simple-icons");
    }
    expect(en).toContain("do NOT need to supply github or wechat");
    expect(zh).toContain("无需传入 github 或 wechat 图标");
    expect(en).not.toContain("Pass custom icon for 'github'");
    expect(en).not.toContain("lucide-react no longer ships brand icons");
    expect(zh).not.toContain("github 品牌标记需宿主");
    expect(zh).not.toContain("需宿主通过 icons");
  });
});

describe("3. Tooltip: immediate aria-describedby unlink on close; useExitPresence only delays bubble unmount", () => {
  it("proves ARIA unlinks synchronously while closing bubble stays mounted with inert + animate-glass-out", () => {
    vi.useFakeTimers();
    const src = read("src/elements/Tooltip/Tooltip.tsx");
    expect(src).toContain("const show = Boolean(always || open)");
    expect(src).toContain("useExitPresence(show)");
    expect(src).toContain("inert={closing || undefined}");

    renderWithDocProviders(
      <Tooltip content="Tip body" side="bottom">
        <button aria-describedby="orig-note" type="button">
          Anchor
        </button>
      </Tooltip>,
    );
    const btn = screen.getByRole("button", { name: "Anchor" });
    expect(btn.getAttribute("aria-describedby")).toBe("orig-note");

    fireEvent.focus(btn);
    act(() => {
      vi.advanceTimersByTime(200);
    });
    const openTip = document.querySelector('[role="tooltip"]') as HTMLElement;
    expect(openTip).toBeTruthy();
    const tipId = openTip.id;
    expect(btn.getAttribute("aria-describedby")).toBe(`orig-note ${tipId}`);

    fireEvent.keyDown(btn, { key: "Escape" });
    // ZERO timer advance: aria link already unlinked, bubble still mounted for exit animation
    expect(btn.getAttribute("aria-describedby")).toBe("orig-note");
    const closingTip = document.querySelector('[role="tooltip"]') as HTMLElement;
    expect(closingTip).toBeTruthy();
    expect(closingTip.id).toBe(tipId);
    expect(closingTip.hasAttribute("inert")).toBe(true);
    expect(closingTip.className).toContain("animate-glass-out");

    act(() => {
      vi.advanceTimersByTime(160); // DUR.fast = 150ms exit window elapses
    });
    expect(document.querySelector('[role="tooltip"]')).toBeNull();
  });

  it("describes immediate unlink vs delayed unmount in EN/ZH and never says ARIA stays until removal", () => {
    const en = enOf(K.tipIntent);
    const zh = zhOf(K.tipIntent);
    expect(en).toContain("IMMEDIATELY");
    expect(en).toContain("aria-describedby unlinks");
    expect(en).toContain("only delays bubble unmount");
    expect(en).toContain("inert");
    expect(en).toContain("animate-glass-out");
    expect(en).not.toContain("stays aria-linked until removed");
    expect(en).not.toContain("until removed");
    expect(zh).toContain("立即解除关联");
    expect(zh).toContain("只推迟气泡 DOM 卸载");
    expect(zh).toContain("inert");
    expect(zh).toContain("animate-glass-out");
    expect(zh).not.toContain("直到移除");
    expect(zh).not.toContain("暂时保留 aria");
  });
});

describe("4. Streaming engine: per-instance segmentation cache ({raw, startOffset}) + React memo, no module parse cache / no useMemo in block", () => {
  it("matches StreamingMarkdown.tsx and blockCache.ts sources and proves per-instance frozen {raw,startOffset} state", () => {
    const smSrc = read("src/markdown/StreamingMarkdown.tsx");
    const bcSrc = read("src/markdown/blockCache.ts");

    // MemoMarkdownBlock: memo() around plain render returning <Markdown>, NO useMemo anywhere in file
    expect(smSrc).toContain('import { memo, type ReactNode, useRef } from "react"');
    expect(smSrc).not.toContain("useMemo");
    const memoBlockStart = smSrc.indexOf("const MemoMarkdownBlock = memo(function MemoMarkdownBlock(");
    expect(memoBlockStart).toBeGreaterThan(-1);
    const memoBlockBody = smSrc.slice(memoBlockStart, smSrc.indexOf("\n});", memoBlockStart));
    expect(memoBlockBody).toContain("<Markdown");
    expect(memoBlockBody).not.toContain("useMemo");
    expect(smSrc).toContain("key={block.startOffset}");
    expect(smSrc).toContain("useIncrementalBlocks(content, settled)");

    // blockCache.ts: per-instance useRef cache of line segmentation, NO remarkParse, NO element caching
    expect(bcSrc).toContain("const cacheRef = useRef<StreamBlockCache | null>(null);");
    expect(bcSrc).toContain("cacheRef.current = createStreamBlockCache();");
    expect(bcSrc).toContain("{ raw, startOffset: openStart }");
    expect(bcSrc).toContain("{ raw, startOffset: tailStart }");
    const bcCode = bcSrc.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
    expect(bcCode).not.toContain("remarkParse"); // docblock mentions what it replaces; code never calls it
    expect(bcSrc).not.toContain("ReactNode");
    expect(bcSrc).not.toContain("createElement");

    // Runtime: two cache instances are independent; frozen block {raw, startOffset} never changes as stream appends
    const c1 = createStreamBlockCache();
    const c2 = createStreamBlockCache();
    const s1 = c1.update("Alpha block text\n\nBeta", false);
    const firstFrozen = s1[0]!;
    expect(firstFrozen.startOffset).toBe(0);
    expect(firstFrozen.raw).toContain("Alpha block text");
    const s2 = c1.update("Alpha block text\n\nBeta continued with more words\n\nGamma block", false);
    expect(s2[0]!.raw).toBe(firstFrozen.raw);
    expect(s2[0]!.startOffset).toBe(firstFrozen.startOffset);
    // Separate cache instance saw nothing of c1's content (no module-level singleton)
    const other = c2.update("Standalone Zeta block", false);
    expect(other).toHaveLength(1);
    expect(other[0]!.raw).toBe("Standalone Zeta block");
    expect(other[0]!.startOffset).toBe(0);
  });

  it("describes per-instance segmentation + memo render skip in EN/ZH without module-level parse/element-tree claims", () => {
    const en = enOf(K.engineFreeze);
    const zh = zhOf(K.engineFreeze);
    for (const token of [
      "useRef",
      "startOffset",
      "raw",
      "MemoMarkdownBlock",
      "memo",
      "components",
      "normalize",
      "useIncrementalBlocks",
    ]) {
      expect(en).toContain(token);
      expect(zh).toContain(token);
    }
    expect(en).toContain("no module-level parse-tree cache");
    expect(en).toContain("NO useMemo inside");
    expect(zh).toContain("内部没有 useMemo");
    expect(zh).toContain("没有模块级语法树缓存");
    for (const bad of [
      "module-level block parse results",
      "returns the cached element tree",
      "复用缓存的元素树",
      "在 MemoMarkdownBlock 内经 memo 缓存",
    ]) {
      expect(en).not.toContain(bad);
      expect(zh).not.toContain(bad);
    }
  });
});

describe("5. Checkbox visual: SVG transition-opacity; strokeDashoffset switches immediately (no draw animation)", () => {
  it("matches Checkbox.tsx SVG classes and path attributes and switches dashoffset synchronously on toggle", () => {
    const src = read("src/elements/Checkbox/Checkbox.tsx");
    expect(src).toContain("text-accent-contrast transition-opacity dur-base ease-spring");
    expect(src).toContain('strokeDasharray="20"');
    expect(src).toContain("strokeDashoffset={on || indeterminate ? 0 : 20}");

    render(<Checkbox aria-label="Agree" />);
    const input = screen.getByRole("checkbox", { name: "Agree" }) as HTMLInputElement;
    const svg = input.parentElement?.querySelector("svg") as SVGSVGElement;
    const path = svg.querySelector("path") as SVGPathElement;
    const svgCls = svg.getAttribute("class") ?? "";
    expect(svgCls).toContain("transition-opacity");
    expect(svgCls).toContain("dur-base");
    expect(svgCls).toContain("ease-spring");
    expect(svgCls).toContain("opacity-0");
    expect(path.getAttribute("stroke-dashoffset")).toBe("20");
    expect(path.getAttribute("class") ?? "").not.toContain("transition");

    fireEvent.click(input);
    // Immediate switch on next render — no timer advance needed for strokeDashoffset
    expect(path.getAttribute("stroke-dashoffset")).toBe("0");
    expect(svg.getAttribute("class")).toContain("opacity-100");
    cleanup();

    const ind = render(<Checkbox checked={false} indeterminate readOnly />);
    const indPath = ind.container.querySelector("path") as SVGPathElement;
    expect(indPath.getAttribute("d")).toBe("M3.5 8 L12.5 8");
    expect(indPath.getAttribute("stroke-dashoffset")).toBe("0");
  });

  it("states transition-opacity and immediate dashoffset in EN/ZH, never dashoffset draw animation", () => {
    const en = enOf(K.checkboxVisual);
    const zh = zhOf(K.checkboxVisual);
    expect(en).toContain("transition-opacity dur-base ease-spring");
    expect(en).toContain("switch IMMEDIATELY");
    expect(en).toContain("there is no stroke-dashoffset draw animation");
    expect(zh).toContain("transition-opacity dur-base ease-spring");
    expect(zh).toContain("立即切换");
    expect(zh).toContain("不存在 stroke-dashoffset 描边绘制动画");
    expect(en).not.toContain("stroke dashoffset animates");
    expect(en).not.toContain("animates the tick");
    expect(zh).not.toContain("dashoffset 以 dur-base");
    expect(zh).not.toContain("绘制对勾或横线");
  });
});

describe("6. ModelViewer: inViewStateRef.current loop gating and OrbitControls internal state gating during drag", () => {
  it("matches ModelViewer.tsx refs/loop source and installed OrbitControls internal state check", () => {
    const src = read("src/media/ModelViewer.tsx");
    expect(src).toContain("const inViewStateRef = useRef(inView);");
    expect(src).toContain("inViewStateRef.current = inView");
    expect(src).not.toContain("visibleRef");
    expect(src).toContain("if (disposed || !inViewStateRef.current) return;");
    expect(src).toContain("if (rafId === 0 && !disposed && inViewStateRef.current) {");
    expect(src).toContain("controls.autoRotate = autoRotateRef.current;");
    expect(src).toContain("controls.autoRotate = motionAllowedRef.current && autoRotateRef.current;");
    // No start/end drag listeners toggling controls.autoRotate in ModelViewer
    expect(src).not.toContain('controls.addEventListener("start"');
    expect(src).not.toContain('controls.addEventListener("end"');
    expect(src).toContain('controls.addEventListener("change", onControlChange)');

    const oc = read("node_modules/three/examples/jsm/controls/OrbitControls.js");
    expect(oc).toContain("if ( this.autoRotate && this.state === _STATE.NONE )");
  });

  it("runs real three OrbitControls.update() to prove internal _STATE.NONE gating keeps autoRotate=true during drag", async () => {
    const THREE = await import("three");
    const { OrbitControls } = await import("three/addons/controls/OrbitControls.js");
    const dom = document.createElement("div");
    document.body.appendChild(dom);
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.set(0, 0, 5);
    const controls = new OrbitControls(camera, dom);
    controls.enableDamping = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.2;
    controls.update(0);

    const st = controls as unknown as { state: number };
    expect(st.state).toBe(-1); // _STATE.NONE

    // Idle (state NONE): update() rotates camera azimuth via _rotateLeft
    controls.update(0.05);
    expect(camera.position.x).not.toBeCloseTo(0, 6);
    expect(controls.autoRotate).toBe(true);

    // Simulate active drag state (_STATE.ROTATE = 0) without touching controls.autoRotate
    camera.position.set(0, 0, 5);
    st.state = 0;
    controls.update(0.05);
    expect(camera.position.x).toBeCloseTo(0, 8); // no auto-rotation applied during non-NONE state
    expect(controls.autoRotate).toBe(true); // property itself was never toggled off

    // Back to NONE: auto-rotation resumes with autoRotate still true
    st.state = -1;
    controls.update(0.05);
    expect(camera.position.x).not.toBeCloseTo(0, 6);
    expect(controls.autoRotate).toBe(true);

    controls.dispose();
    dom.remove();
  });

  it("documents inViewStateRef.current and OrbitControls internal state gating in EN/ZH without stale names/toggles", () => {
    const inViewEn = enOf(K.modelInView);
    const inViewZh = zhOf(K.modelInView);
    expect(inViewEn).toContain("inViewStateRef.current");
    expect(inViewEn).toContain("NOT visibleRef");
    expect(inViewEn).toContain("inViewStateRef.current = inView");
    expect(inViewZh).toContain("inViewStateRef.current");
    expect(inViewZh).toContain("不是 visibleRef");
    expect(inViewZh).toContain("inViewStateRef.current = inView");
    expect(inViewEn).not.toContain("if (!visibleRef.current)");
    expect(inViewZh).not.toContain("visibleRef.current");

    const autoEn = enOf(K.modelAuto);
    const autoZh = zhOf(K.modelAuto);
    expect(autoEn).toContain("this.autoRotate && this.state === _STATE.NONE");
    expect(autoEn).toContain("OrbitControls.update()");
    expect(autoEn).toContain("autoRotate stays true");
    expect(autoZh).toContain("this.autoRotate && this.state === _STATE.NONE");
    expect(autoZh).toContain("OrbitControls.update()");
    expect(autoZh).toContain("controls.autoRotate 仍为 true");
    expect(autoEn).not.toContain("toggled off during drag");
    expect(autoEn).not.toContain("restored on release");
    expect(autoZh).not.toContain("松手且 motionAllowed 时恢复");
    // Never phrases ModelViewer drag pause as toggling the property off/back on
    expect(autoEn).toContain("NOT implemented by toggling");
    expect(autoZh).toContain("不是靠把 autoRotate 属性在拖动中关掉");
  });
});

describe("Catalog parity, i18n hygiene and generated Markdown checks for all six fixes", () => {
  const TARGET_DOCS: readonly DemoDocData[] = [
    postmarkDocData,
    dossierSheetViewDocData,
    tooltipDocData,
    streamingEngineDocData,
    checkboxDocData,
    modelViewerDocData,
  ];

  it("keeps exact EN/ZH catalog parity, StringKey resolution, no ${ interpolation or CJK in EN values", () => {
    expect(Object.keys(zhDocsD).sort()).toEqual(Object.keys(enDocsD).sort());
    expect(Object.keys(enDocsD)).toHaveLength(1231);
    for (const key of ALL_EIGHT) {
      expect(enOf(key)).toBe(enDocsD[key as keyof typeof enDocsD]);
      expect(zhOf(key)).toBe(zhDocsD[key as keyof typeof zhDocsD]);
      expect(enOf(key)).not.toContain("${");
      expect(enOf(key)).not.toMatch(/[\u3400-\u9fff]/);
      expect(zhOf(key)).toMatch(/[\u3400-\u9fff]/);
      expect(enOf(key).length).toBeGreaterThan(180);
    }
  });

  it("serializes corrected facts through serializeCuratedSections with GFM-safe tables and no stale claims", () => {
    const forbiddenInMd = [
      "stays aria-linked until removed",
      "Pass custom icon for 'github'",
      "lucide-react no longer ships brand icons",
      "module-level block parse results",
      "stroke dashoffset animates",
      "visibleRef.current) return",
      "toggled off during drag",
      "不响应指针",
      "需宿主通过 icons",
      "直到移除",
      "缓存的元素树",
      "dashoffset 以 dur-base",
      "visibleRef.current",
      "松手且 motionAllowed 时恢复",
      "demo.docsD.",
    ];

    for (const doc of TARGET_DOCS) {
      const md = serializeCuratedSections(doc);
      expect(md, doc.routeKey).toBeTruthy();
      for (const bad of forbiddenInMd) {
        // visibleRef.current is allowed ONLY inside explicit negation "NOT visibleRef" (prose says NOT visibleRef without .current)
        expect(md, `${doc.routeKey} leaked stale claim ${bad}`).not.toContain(bad);
      }
      for (const row of md.split("\n").filter((l) => l.startsWith("| "))) {
        expect([4, 6], `pipe count in ${doc.routeKey}`).toContain(row.split(/(?<!\\)\|/).length);
      }
    }

    const postMd = serializeCuratedSections(postmarkDocData);
    expect(postMd).toContain("pointer-events: none");
    expect(postMd).toContain("pointer-events-none");
    expect(postMd).toContain("click-through");

    const dossierMd = serializeCuratedSections(dossierSheetViewDocData);
    expect(dossierMd).toContain("SiGithub");
    expect(dossierMd).toContain("SiWechat");
    expect(dossierMd).toContain("simple-icons brand package");
    expect(dossierMd).not.toContain("@icons-pack");
    expect(dossierMd).not.toContain("react-simple-icons");

    const tipMd = serializeCuratedSections(tooltipDocData);
    expect(tipMd).toContain("only delays bubble unmount");

    const engineMd = serializeCuratedSections(streamingEngineDocData);
    expect(engineMd).toContain("startOffset");
    expect(engineMd).toContain("NO useMemo inside");

    const checkboxMd = serializeCuratedSections(checkboxDocData);
    expect(checkboxMd).toContain("transition-opacity dur-base ease-spring");

    const modelMd = serializeCuratedSections(modelViewerDocData);
    expect(modelMd).toContain("inViewStateRef.current");
    expect(modelMd).toContain("_STATE.NONE");
  });

  it("emits corrected prose into real generateAgentDocs Markdown files for all six routes", async () => {
    const registry = parseDemoRegistry(read("playground/src/lib/demos.ts"));
    const validRoutes = new Set(registry.routes.map((r) => r.route));
    const dDataFiles = [
      "playground/src/demos/docs/docsDFormsDocData.ts",
      "playground/src/demos/docs/docsDMarkdownDocData.ts",
      "playground/src/demos/docs/docsDMarkdownExtraDocData.ts",
      "playground/src/demos/docs/docsDScenesDocData.ts",
      "playground/src/demos/docs/docsDPaperShowcaseDocData.ts",
      "playground/src/demos/docs/docsDMediaDocData.ts",
      "playground/src/demos/docs/docsDGapsDocData.ts",
      "playground/src/demos/docs/docsDPrintDocData.ts",
      "playground/src/demos/docs/docsDDossierDocData.ts",
      "playground/src/demos/docs/docsDResultsEmptyDocData.ts",
    ];
    const curatedDocs = await loadOptionalCuratedDocs(ROOT, validRoutes, { curatedPaths: dDataFiles });
    for (const doc of TARGET_DOCS) expect(curatedDocs[doc.routeKey]).toBeDefined();

    const files = generateAgentDocs({ repoRoot: ROOT, curatedDocs });
    const byRoute = (route: string) => {
      const f = files.find((file) => file.fileName === `skills/${route}.md`);
      expect(f, `generated file skills/${route}.md`).toBeTruthy();
      expect(f!.contentType).toContain("text/markdown");
      return f!.content;
    };

    const post = byRoute("paper/postmark-component");
    expect(post).toContain("## Props and API");
    expect(post).toContain("hit-test");
    expect(post).toContain("pointer-events: none");
    expect(post).toContain("pointer-events-none");

    const dossier = byRoute("feedback/dossier");
    expect(dossier).toContain("SiGithub");
    expect(dossier).toContain("SiWechat");
    expect(dossier).toContain("simple-icons brand package");
    expect(dossier).not.toContain("@icons-pack");
    expect(dossier).not.toContain("react-simple-icons");
    expect(dossier).toContain("do NOT need to supply github or wechat");

    const tip = byRoute("controls/tooltip");
    expect(tip).toContain("## Accessibility and behavior");
    expect(tip).toContain("only delays bubble unmount");
    expect(tip).toContain("IMMEDIATELY");

    const engine = byRoute("markdown/streaming-engine");
    expect(engine).toContain("useIncrementalBlocks");
    expect(engine).toContain("startOffset");
    expect(engine).toContain("no module-level parse-tree cache");

    const checkbox = byRoute("controls/checkbox");
    expect(checkbox).toContain("transition-opacity dur-base ease-spring");
    expect(checkbox).toContain("there is no stroke-dashoffset draw animation");

    const model = byRoute("media/model-viewer");
    expect(model).toContain("inViewStateRef.current");
    expect(model).toContain("_STATE.NONE");

    const allSix = [post, dossier, tip, engine, checkbox, model].join("\n");
    for (const stale of [
      "keeps stamp non-interactive",
      "decorative stamp non-interactive",
      "stays aria-linked until removed",
      "Pass custom icon for 'github'",
      "module-level block parse results",
      "cached element tree without re-parsing",
      "stroke dashoffset animates the tick",
      "if (!visibleRef.current) return",
      "controls autoRotate toggled off during drag",
      "@icons-pack",
      "react-simple-icons",
      "demo.docsD.",
    ]) {
      expect(allSix, `generated Markdown contains stale claim: ${stale}`).not.toContain(stale);
    }
  }, 120_000);
});
