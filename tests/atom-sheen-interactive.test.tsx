import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { homedir, tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import * as lucide from "lucide-react";
import * as React from "react";
import { compile } from "tailwindcss";
import { transformWithOxc } from "vite";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import {
  BUTTON_DEFAULTS,
  ICON_BUTTON_DEFAULTS,
  ICON_BUTTON_DEMO_ICONS,
  IconButtonDemo,
  type IconButtonModel,
  iconButtonSnippet,
  toIconButtonProps,
} from "../playground/src/demos/actions.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { GROUPS } from "../playground/src/lib/demos.ts";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { Button } from "../src/atoms/Button/Button.tsx";
import { IconButton } from "../src/atoms/IconButton/IconButton.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { cn } from "../src/styles/cn.ts";
import { BTN_PRIMARY, GLASS_ICON_BTN } from "../src/styles/fragments.ts";
import { type BrowserDisplay, startBrowserDisplay } from "./browserDisplay.ts";
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const TOKENS_DIR = join(ROOT, "src", "tokens");
const readCss = (name: string) => readFileSync(join(TOKENS_DIR, name), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

function ruleBody(css: string, selector: string): string {
  const start = css.indexOf(selector);
  if (start < 0) throw new Error(`selector not found: ${selector}`);
  const open = css.indexOf("{", start);
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}") {
      depth--;
      if (depth === 0) return css.slice(open + 1, i);
    }
  }
  throw new Error(`unclosed rule: ${selector}`);
}

const originalMatchMedia = window.matchMedia;

function mockMedia({ fine = true, reducedMotion = false }: { fine?: boolean; reducedMotion?: boolean }) {
  const mqlFor = (query: string) => {
    const isFineQuery = query.includes("(hover: hover)") || query.includes("(pointer: fine)");
    const matches = isFineQuery ? fine : query.includes("prefers-reduced-motion") ? reducedMotion : false;
    return {
      matches,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    };
  };
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: vi.fn(mqlFor),
  });
}

function installRafSpy() {
  let nextId = 1;
  const pending = new Map<number, FrameRequestCallback>();
  const rafSpy = vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
    const id = nextId++;
    pending.set(id, cb);
    return id;
  });
  const cafSpy = vi.spyOn(window, "cancelAnimationFrame").mockImplementation((id) => {
    pending.delete(id);
  });
  return {
    pending,
    rafSpy,
    cafSpy,
    flushAll() {
      for (let round = 0; round < 8 && pending.size > 0; round++) {
        const batch = [...pending.values()];
        pending.clear();
        for (const cb of batch) cb(performance.now() + (round + 1) * 250);
      }
    },
  };
}

function pointerMove(el: Element, opts: { clientX?: number; clientY?: number; pointerType?: string } = {}) {
  fireEvent.pointerMove(el, {
    clientX: opts.clientX ?? 20,
    clientY: opts.clientY ?? 10,
    pointerType: opts.pointerType ?? "mouse",
  });
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: originalMatchMedia,
  });
  document.documentElement.removeAttribute("data-motion");
  localStorage.clear();
  window.location.hash = "";
});

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("zj-design-lang", "en");
});

let sheenProbeRenders = 0;
function SheenRenderProbe() {
  sheenProbeRenders++;
  return <Button variant="primary">Save</Button>;
}

describe("Button observer satin integration", () => {
  it("activates data-sheen on primary fine-pointer hover, writes view/spot vars without re-rendering and stops cleanly on leave", () => {
    mockMedia({ fine: true });
    const raf = installRafSpy();
    sheenProbeRenders = 0;
    const { container } = render(<SheenRenderProbe />);
    const btn = container.querySelector("button") as HTMLButtonElement;
    const rendersAfterMount = sheenProbeRenders;
    btn.getBoundingClientRect = () => new DOMRect(100, 50, 120, 40);

    pointerMove(btn, { clientX: 112, clientY: 60 });
    expect(btn.getAttribute("data-sheen")).toBe("active");
    expect(btn.style.getPropertyValue("--spot-x")).toBe("12.0px");
    expect(btn.style.getPropertyValue("--spot-y")).toBe("10.0px");
    expect(Number(btn.style.getPropertyValue("--view-x"))).toBeCloseTo(-0.8, 2);

    pointerMove(btn, { clientX: 208, clientY: 70 });
    expect(raf.pending.size).toBeGreaterThan(0);
    act(() => {
      raf.flushAll();
    });
    expect(Number(btn.style.getPropertyValue("--view-x"))).toBeCloseTo(0.8, 2);
    expect(sheenProbeRenders).toBe(rendersAfterMount); // zero React re-render per pointer frame

    fireEvent.pointerLeave(btn);
    expect(btn.hasAttribute("data-sheen")).toBe(false);
    expect(raf.pending.size).toBe(0);
    expect(btn.style.getPropertyValue("--spot-x")).toBe("108.0px"); // resting locus kept for CSS fade-out
  });

  it("never tracks pointer on outline/ghost/danger/field/bare (bare keeps semantic-only root + passes host handlers)", () => {
    mockMedia({ fine: true });
    const raf = installRafSpy();
    const onMove = vi.fn();
    const onLeave = vi.fn();
    const { container } = render(
      <>
        <Button variant="outline" onPointerMove={onMove} onPointerLeave={onLeave}>
          o
        </Button>
        <Button variant="ghost" onPointerMove={onMove} onPointerLeave={onLeave}>
          g
        </Button>
        <Button variant="danger" onPointerMove={onMove} onPointerLeave={onLeave}>
          d
        </Button>
        <Button variant="field" onPointerMove={onMove} onPointerLeave={onLeave}>
          f
        </Button>
        <Button variant="bare" onPointerMove={onMove} onPointerLeave={onLeave}>
          b
        </Button>
      </>,
    );
    const buttons = [...container.querySelectorAll("button")];
    for (const btn of buttons) {
      btn.getBoundingClientRect = () => new DOMRect(0, 0, 100, 40);
      pointerMove(btn);
      expect(btn.hasAttribute("data-sheen")).toBe(false);
      expect(btn.style.getPropertyValue("--spot-x")).toBe("");
      fireEvent.pointerLeave(btn);
    }
    expect(onMove).toHaveBeenCalledTimes(5);
    expect(onLeave).toHaveBeenCalledTimes(5);
    expect(raf.rafSpy).not.toHaveBeenCalled();
    expect(buttons[4]?.className).toBe("disabled:pointer-events-none disabled:opacity-50");
  });

  it("chains consumer pointer handlers on primary without overwriting and forwards object + callback refs", () => {
    mockMedia({ fine: true });
    installRafSpy();
    const seenTargets: Array<EventTarget | null> = [];
    const onMove = vi.fn((e: React.PointerEvent<HTMLButtonElement>) => {
      seenTargets.push(e.currentTarget);
    });
    const onLeave = vi.fn((e: React.PointerEvent<HTMLButtonElement>) => {
      seenTargets.push(e.currentTarget);
    });
    const objRef = React.createRef<HTMLButtonElement>();
    const cbRef = vi.fn();
    const { rerender } = render(
      <Button ref={objRef} variant="primary" onPointerMove={onMove} onPointerLeave={onLeave}>
        a
      </Button>,
    );
    const btn = objRef.current as HTMLButtonElement;
    btn.getBoundingClientRect = () => new DOMRect(0, 0, 80, 40);
    pointerMove(btn, { clientX: 30, clientY: 20 });
    fireEvent.pointerLeave(btn);
    expect(onMove).toHaveBeenCalledTimes(1);
    expect(onLeave).toHaveBeenCalledTimes(1);
    expect(seenTargets).toEqual([btn, btn]);
    expect(btn.getAttribute("data-sheen")).toBeNull();

    rerender(
      <Button ref={cbRef} variant="primary">
        b
      </Button>,
    );
    expect(cbRef).toHaveBeenCalledWith(expect.any(HTMLButtonElement));
  });

  it("disabled primary never starts pointer/rAF work and disables/flips mid-hover cancel active sessions", () => {
    mockMedia({ fine: true });
    const raf = installRafSpy();
    const { rerender } = render(<Button variant="primary">a</Button>);
    const btn = document.querySelector("button") as HTMLButtonElement;
    btn.getBoundingClientRect = () => new DOMRect(0, 0, 100, 40);

    pointerMove(btn, { clientX: 10, clientY: 10 });
    pointerMove(btn, { clientX: 40, clientY: 10 });
    expect(btn.getAttribute("data-sheen")).toBe("active");
    expect(raf.pending.size).toBeGreaterThan(0);
    const callsBeforeDisable = raf.rafSpy.mock.calls.length;

    rerender(
      <Button variant="primary" disabled>
        a
      </Button>,
    );
    expect(btn.disabled).toBe(true);
    expect(btn.hasAttribute("data-sheen")).toBe(false);
    expect(raf.pending.size).toBe(0);
    expect(raf.cafSpy).toHaveBeenCalled();

    pointerMove(btn, { clientX: 50, clientY: 20 });
    expect(btn.hasAttribute("data-sheen")).toBe(false);
    expect(raf.rafSpy.mock.calls.length).toBe(callsBeforeDisable); // zero new rAF after disable

    const r2 = render(<Button variant="primary">x</Button>);
    const btn2 = r2.container.querySelector("button") as HTMLButtonElement;
    btn2.getBoundingClientRect = () => new DOMRect(0, 0, 100, 40);
    pointerMove(btn2, { clientX: 20, clientY: 10 });
    expect(btn2.getAttribute("data-sheen")).toBe("active");
    r2.rerender(<Button variant="outline">x</Button>);
    expect(btn2.hasAttribute("data-sheen")).toBe(false);
  });

  it("respects touch pointers, coarse (hover:none/pointer:coarse), prefers-reduced-motion and MotionProvider off", () => {
    const raf = installRafSpy();

    mockMedia({ fine: true });
    const t = render(<Button variant="primary">t</Button>);
    let btn = t.container.querySelector("button") as HTMLButtonElement;
    btn.getBoundingClientRect = () => new DOMRect(0, 0, 100, 40);
    pointerMove(btn, { pointerType: "touch" });
    expect(btn.hasAttribute("data-sheen")).toBe(false);
    t.unmount();

    mockMedia({ fine: false });
    const c = render(<Button variant="primary">c</Button>);
    btn = c.container.querySelector("button") as HTMLButtonElement;
    btn.getBoundingClientRect = () => new DOMRect(0, 0, 100, 40);
    pointerMove(btn);
    expect(btn.hasAttribute("data-sheen")).toBe(false);
    c.unmount();

    mockMedia({ fine: true, reducedMotion: true });
    const r = render(<Button variant="primary">r</Button>);
    btn = r.container.querySelector("button") as HTMLButtonElement;
    btn.getBoundingClientRect = () => new DOMRect(0, 0, 100, 40);
    pointerMove(btn);
    expect(btn.hasAttribute("data-sheen")).toBe(false);
    r.unmount();

    mockMedia({ fine: true });
    const m = render(
      <MotionProvider enabled={false}>
        <Button variant="primary">m</Button>
      </MotionProvider>,
    );
    btn = m.container.querySelector("button") as HTMLButtonElement;
    btn.getBoundingClientRect = () => new DOMRect(0, 0, 100, 40);
    pointerMove(btn);
    expect(btn.hasAttribute("data-sheen")).toBe(false);
    expect(raf.pending.size).toBe(0);
  });

  it("does not fake sheen on keyboard focus (focus stays independent of data-sheen)", () => {
    mockMedia({ fine: true });
    installRafSpy();
    const { container } = render(<Button variant="primary">Focus me</Button>);
    const btn = container.querySelector("button") as HTMLButtonElement;
    fireEvent.focus(btn);
    expect(btn.hasAttribute("data-sheen")).toBe(false);
    expect(btn.style.getPropertyValue("--spot-x")).toBe("");
  });
});

describe("IconButton variant-scoped observer sheen", () => {
  it("only primary and glass track the observer; glass merges glass-disc-sheen over glass-optics and keeps press + glass skin", () => {
    mockMedia({ fine: true });
    installRafSpy();
    const { container } = render(
      <>
        <IconButton variant="primary" label="p">
          <svg />
        </IconButton>
        <IconButton variant="glass" label="g" shape="square" active>
          <svg />
        </IconButton>
        <IconButton variant="glass" label="g-plain" />
        <IconButton variant="ghost" label="gh">
          <svg />
        </IconButton>
        <IconButton variant="bare" label="b">
          <svg />
        </IconButton>
      </>,
    );
    const [p, gActive, g, gh, b] = [...container.querySelectorAll("button")] as [
      HTMLButtonElement,
      HTMLButtonElement,
      HTMLButtonElement,
      HTMLButtonElement,
      HTMLButtonElement,
    ];
    for (const btn of [p, gActive, g, gh, b]) btn.getBoundingClientRect = () => new DOMRect(0, 0, 36, 36);

    expect(g.className).toContain("glass-disc-sheen");
    expect(g.className.split(" ")).not.toContain("glass-optics");
    expect(g.className).toContain("bg-glass-strong");
    expect(gActive.className).toContain("bg-accent-soft");
    expect(g.className).toContain("press-motion");
    expect(g.className).toContain("backdrop-blur-glass");
    expect(gActive.className).toContain("rounded-field");
    expect(gActive.getAttribute("aria-pressed")).toBe("true");

    pointerMove(p);
    expect(p.getAttribute("data-sheen")).toBe("active");
    fireEvent.pointerLeave(p);

    pointerMove(g);
    expect(g.getAttribute("data-sheen")).toBe("active");
    fireEvent.pointerLeave(g);

    pointerMove(gh);
    pointerMove(b);
    expect(gh.hasAttribute("data-sheen")).toBe(false);
    expect(b.hasAttribute("data-sheen")).toBe(false);
  });

  it("disabled glass/primary never start sheen; chains host handlers and refs; static tiers never track", () => {
    mockMedia({ fine: true });
    const raf = installRafSpy();
    const onMove = vi.fn();
    const onLeave = vi.fn();
    const ref = React.createRef<HTMLButtonElement>();
    const { rerender } = render(
      <IconButton ref={ref} variant="glass" label="g" onPointerMove={onMove} onPointerLeave={onLeave} />,
    );
    const btn = ref.current as HTMLButtonElement;
    btn.getBoundingClientRect = () => new DOMRect(0, 0, 36, 36);

    pointerMove(btn, { clientX: 5, clientY: 5 });
    fireEvent.pointerLeave(btn);
    expect(onMove).toHaveBeenCalledTimes(1);
    expect(onLeave).toHaveBeenCalledTimes(1);
    expect(btn.hasAttribute("data-sheen")).toBe(false);

    rerender(<IconButton variant="glass" label="g" disabled />);
    pointerMove(btn);
    expect(btn.hasAttribute("data-sheen")).toBe(false);
    expect(raf.rafSpy).not.toHaveBeenCalled();

    rerender(<IconButton variant="primary" label="p" disabled />);
    pointerMove(btn);
    expect(btn.hasAttribute("data-sheen")).toBe(false);

    mockMedia({ fine: false });
    rerender(<IconButton variant="primary" label="p2" />);
    pointerMove(btn);
    expect(btn.hasAttribute("data-sheen")).toBe(false);
  });

  it("merges glass-disc-sheen in optical-paint group without losing static glass layer list locally", () => {
    expect(cn("glass-optics", "glass-disc-sheen")).toBe("glass-disc-sheen");
    expect(cn("glass-disc-sheen", "glass-optics")).toBe("glass-optics");
    expect(cn("glass-disc-sheen", "glass-sheen")).toBe("glass-sheen");
  });
});

describe("interactive optical CSS & press-motion contracts", () => {
  it("keeps press-motion mechanical/chromatic split while adding --sheen-alpha standard fade track (no transition-all)", () => {
    const body = ruleBody(readCss("paper.css"), "@utility press-motion {");
    expect(body).not.toContain("transition-all");
    expect(body).toContain("--sheen-alpha var(--dur-base) var(--ease-standard)");
    for (const prop of ["background-color", "border-color", "color"]) {
      const line = body.split(",").find((part) => part.trim().startsWith(prop));
      expect(line).toContain("var(--dur-fast)");
      expect(line).toContain("var(--ease-standard)");
      expect(line).not.toContain("var(--ease-spring)");
    }
  });

  it("ink-stamp keeps local crest layers first, adds narrow --specular-k satin band gated on fine data-sheen only", () => {
    const optics = readCss("optics.css");
    const body = ruleBody(optics, "@utility ink-stamp {");
    expect(body).not.toContain("background-color:");
    expect(body.indexOf("var(--ink-stamp-layers)")).toBeLessThan(body.indexOf("linear-gradient("));
    expect(body).toContain("--sheen-alpha: 0 !important");
    expect(body).toContain("--stamp-sheen: 0 !important");
    expect(body).not.toContain("--accent-soft");
    expect(body).toContain("@media (hover: hover) and (pointer: fine)");
    expect(body).toContain('&[data-sheen="active"]:not(:disabled):not([aria-disabled="true"])');
    expect(readCss("paper.css")).toContain('html[data-motion="off"] .ink-stamp');
  });

  it("glass-disc-sheen is a colorless thin rim/reflection over locally declared --glass-optical-layers with print & motion-off hygiene", () => {
    const paper = readCss("paper.css");
    const optics = readCss("optics.css");
    const body = ruleBody(paper, "@utility glass-disc-sheen {");
    expect(body).toContain("var(--glass-optical-layers)");
    expect(body).not.toContain("--accent-soft");
    expect(body).not.toContain("background-color");
    expect(body).toContain("@media (hover: hover) and (pointer: fine)");
    expect(body).toContain("prefers-reduced-motion: reduce");
    expect(body).toContain("--sheen-alpha: 0 !important");
    const layerBlock = ruleBody(optics, "@layer utilities {");
    expect(layerBlock).toContain(".glass-disc-sheen");
    expect(ruleBody(optics, ":root {")).not.toContain("--glass-optical-layers:");
    expect(paper).toContain("background-image: none !important;");
    expect(paper).toContain("#zjs-print-view-root .glass-disc-sheen");
  });
});

/* ── IconButton Workbench truthfulness & snippet parity ───────────────────── */

function renderIconButtonDemo() {
  return render(
    <I18nProvider>
      <MotionProvider enabled>
        <IconButtonDemo />
      </MotionProvider>
    </I18nProvider>,
  );
}

function ibStage(): HTMLButtonElement {
  return document.querySelector("[data-workbench-stage] button") as HTMLButtonElement;
}

function codeText(filename: string): string {
  const box = screen.getByText(filename).closest("[data-workbench-chrome]") as HTMLElement;
  return box.querySelector("pre")?.textContent ?? "";
}

async function evaluateSnippet(snippet: string): Promise<React.ReactElement> {
  const lines = snippet.split("\n");
  const importLines = lines.filter((l) => l.startsWith("import "));
  let lastImportIdx = -1;
  for (let i = 0; i < lines.length; i++) if (lines[i]!.startsWith("import ")) lastImportIdx = i;
  const body = lines
    .slice(lastImportIdx + 1)
    .join("\n")
    .replace(/^\n+/, "");
  const bindings: Record<string, unknown> = { Button, IconButton };
  const moduleMap: Record<string, Record<string, unknown>> = {
    "@hezhijie0327/zjdesign": { Button, IconButton },
    "lucide-react": lucide as unknown as Record<string, unknown>,
  };
  for (const line of importLines) {
    const m = /^import \{([^}]+)\} from "([^"]+)";$/.exec(line.trim());
    if (!m) throw new Error(`Unrecognized import line: ${line}`);
    const pkg = moduleMap[m[2]!];
    for (const name of m[1]!
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean))
      bindings[name] = pkg![name];
  }
  const wrapped = `function __zjSnippet__() {\n  return (\n${body}\n  );\n}\n`;
  const transformed = await transformWithOxc(wrapped, "snippet.tsx", {
    lang: "tsx",
    jsx: { runtime: "classic", pragma: "React.createElement", pragmaFrag: "React.Fragment" },
  });
  const names = Object.keys(bindings);
  const fn = new Function("React", ...names, `"use strict";\n${transformed.code}\nreturn __zjSnippet__();`);
  return fn(React, ...names.map((n) => bindings[n])) as React.ReactElement;
}

describe("IconButton Workbench & snippet truthfulness", () => {
  it("keeps routes/components inventory and canonical mapping intact", () => {
    expect(GROUPS.reduce((n, g) => n + g.demos.length, 0)).toBe(267);
    expect(getRegistryRoutes()).toHaveLength(267);
    expect(getPublicComponents()).toHaveLength(390);
    expect(DEMO_COMPONENTS["controls/icon-button"]).toEqual(["IconButton"]);
    expect(DEMO_COMPONENTS["controls/button"]).toEqual(["Button"]);
  });

  it("maps models to pure IconButtonProps with defaults omitted in snippet, real icon JSX and safe label escaping", () => {
    expect(toIconButtonProps(ICON_BUTTON_DEFAULTS)).toMatchObject({
      label: "Camera",
      variant: "ghost",
      size: "md",
      shape: "round",
      active: false,
      disabled: false,
      dot: undefined,
    });
    const defaultSnippet = iconButtonSnippet({
      model: ICON_BUTTON_DEFAULTS,
      props: toIconButtonProps(ICON_BUTTON_DEFAULTS),
      patch: () => {},
      reset: () => {},
      invalid: false,
    });
    expect(defaultSnippet).not.toContain("variant=");
    expect(defaultSnippet).not.toContain("size=");
    expect(defaultSnippet).not.toContain("shape=");
    expect(defaultSnippet).toContain("\n  active={false}\n");
    expect(defaultSnippet).not.toContain("disabled");
    expect(defaultSnippet).not.toContain("dot=");
    expect(defaultSnippet).toContain('label="Camera"');
    expect(defaultSnippet).toContain('import { Camera } from "lucide-react";');
    expect(defaultSnippet).toContain('<Camera aria-hidden="true" className="size-4" />');
    expect(defaultSnippet).not.toContain("icon=");

    let hits = 0;
    const dis = toIconButtonProps({ ...ICON_BUTTON_DEFAULTS, disabled: true }, () => hits++);
    dis.onClick?.({} as never);
    expect(hits).toBe(0);

    for (const label of ["A {B} <C>", '"q" & \\slash', ""]) {
      const m: IconButtonModel = { ...ICON_BUTTON_DEFAULTS, label, variant: "glass", dot: "ok", active: true };
      const s = iconButtonSnippet({
        model: m,
        props: toIconButtonProps(m),
        patch: () => {},
        reset: () => {},
        invalid: false,
      });
      expect(s).toContain('variant="glass"');
      expect(s).toContain('dot="ok"');
      expect(s).toContain("\n  active\n");
    }
  });

  it("mounts Stage + 12-variant/state gallery outside chrome and reflects variant/label edits and Reset honestly", () => {
    const { container } = renderIconButtonDemo();
    const stage = container.querySelector("[data-workbench-stage]") as HTMLElement;
    const gallery = container.querySelector("[data-workbench-gallery]") as HTMLElement;
    expect(stage.querySelectorAll("button")).toHaveLength(1);
    expect(gallery.querySelectorAll("button")).toHaveLength(12);
    expect(gallery.querySelectorAll("button:disabled")).toHaveLength(4);
    for (const b of [...stage.querySelectorAll("button"), ...gallery.querySelectorAll("button")]) {
      expect(b.closest("[data-workbench-chrome]")).toBeNull();
    }

    fireEvent.click(screen.getByRole("combobox", { name: EN["demo.actions.buttonVariantLabel"] }));
    const opts = screen.getAllByRole("option", { name: "glass" }).filter((el) => !el.closest("[inert]"));
    fireEvent.click(opts[0]!);
    expect(ibStage().className).toContain("glass-disc-sheen");
    expect(codeText("IconButton.tsx")).toContain('variant="glass"');

    const labelInput = screen.getByRole("textbox", { name: EN["demo.actions.iconButtonLabelLabel"] });
    fireEvent.change(labelInput, { target: { value: "" } });
    expect(container.querySelector('[data-workbench-stage-error="validation"]')).not.toBeNull();
    expect(codeText("IconButton.tsx")).toContain("label=");

    fireEvent.click(screen.getByRole("button", { name: EN["workbench.reset"] }));
    expect(ibStage().getAttribute("aria-label")).toBe("Camera");
    expect(ibStage().className).not.toContain("glass-disc-sheen");
    expect(container.querySelector('[data-workbench-stage-error="validation"]')).toBeNull();

    const iconGroup = screen.getByRole("radiogroup", { name: EN["demo.actions.buttonIconLabel"] });
    fireEvent.click(within(iconGroup).getByRole("radio", { name: EN["demo.actions.settings"] }));
    expect(codeText("IconButton.tsx")).toContain('import { Settings } from "lucide-react";');
    expect(codeText("IconButton.tsx")).not.toContain("<Camera");
    expect(codeText("IconButton.tsx")).not.toContain("import { Camera }");
    expect(BUTTON_DEFAULTS.variant).toBe("outline");
    expect(ICON_BUTTON_DEMO_ICONS.search.componentName).toBe("Search");
  });

  it("renders evaluated snippets identical to Stage components and TypeScript-checks the full matrix", async () => {
    const variants = ["ghost", "primary", "glass", "bare"] as const;
    const sizes = ["md", "sm", "xs"] as const;
    const icons = ["camera", "settings", "search"] as const;
    let idx = 0;
    const files: Record<string, string> = {};
    const propsByFile: Record<string, ReturnType<typeof toIconButtonProps>> = {};
    for (const variant of variants) {
      for (const size of sizes) {
        for (const iconKey of icons) {
          const model: IconButtonModel = {
            ...ICON_BUTTON_DEFAULTS,
            label: idx % 7 === 0 ? 'A {B} "q" & \\' : `Action ${idx}`,
            variant,
            size,
            iconKey,
            shape: idx % 2 === 0 ? "square" : "round",
            active: idx % 3 === 0,
            disabled: idx % 5 === 0,
            dot: idx % 4 === 0 ? "ok" : "none",
          };
          const props = toIconButtonProps(model);
          const key = `ib-${idx}`;
          files[key] = iconButtonSnippet({
            model,
            props,
            patch: () => {},
            reset: () => {},
            invalid: false,
          });
          propsByFile[key] = props;
          idx++;
        }
      }
    }
    expect(Object.keys(files)).toHaveLength(36);

    for (const [key, snippet] of Object.entries(files).filter((_, i) => i % 5 === 0 || i === 1 || i === 35)) {
      const el = await evaluateSnippet(snippet);
      const out = render(el);
      const refOut = render(<IconButton {...propsByFile[key]!} />);
      expect(out.container.innerHTML, `render parity ${key}`).toBe(refOut.container.innerHTML);
      out.unmount();
      refOut.unmount();
    }

    const dir = mkdtempSync(join(tmpdir(), "zj-ib-snippets-"));
    try {
      symlinkSync(join(ROOT, "node_modules"), join(dir, "node_modules"));
      writeFileSync(
        join(dir, "shim.ts"),
        `export { IconButton } from "${join(ROOT, "src/atoms/IconButton/IconButton.tsx")}";\n`,
      );
      mkdirSync(join(dir, "cases"), { recursive: true });
      for (const [name, snippet] of Object.entries(files)) {
        const lines = snippet.split("\n");
        const importLines = lines.filter((l) => l.startsWith("import "));
        const lastImport = lines.reduce((acc, l, i) => (l.startsWith("import ") ? i : acc), -1);
        const body = lines
          .slice(lastImport + 1)
          .join("\n")
          .replace(/^\n+/, "");
        writeFileSync(
          join(dir, "cases", `${name}.tsx`),
          [...importLines, "", "export function GeneratedCase() {", "  return (", body, "  );", "}", ""].join("\n"),
        );
      }
      writeFileSync(
        join(dir, "tsconfig.json"),
        JSON.stringify({
          extends: join(ROOT, "tsconfig.json"),
          compilerOptions: { paths: { "@hezhijie0327/zjdesign": ["./shim.ts"] }, noEmit: true },
          include: ["./cases/*.tsx"],
        }),
      );
      const r = spawnSync(
        join(ROOT, "node_modules/.bin/tsc"),
        ["-p", join(dir, "tsconfig.json"), "--pretty", "false"],
        {
          encoding: "utf8",
        },
      );
      expect(`${r.stdout ?? ""}${r.stderr ?? ""}`).toBe("");
      expect(r.status).toBe(0);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }, 60_000);
});

/* ── Real-browser optical proof (painted pixels + computed styles) ─────────── */

interface BrowserLike {
  newPage(): Promise<PageLike>;
  close(): Promise<void>;
}
interface PageLike {
  setViewport(opts: { width: number; height: number; deviceScaleFactor?: number }): Promise<void>;
  emulateMediaFeatures(features: Array<{ name: string; value: string }>): Promise<void>;
  setContent(html: string, opts?: { waitUntil?: string }): Promise<void>;
  close(): Promise<void>;
  evaluate<R, A extends unknown[]>(fn: string | ((...args: A) => R | Promise<R>), ...args: A): Promise<R>;
  screenshot(opts?: {
    encoding?: string;
    clip?: { x: number; y: number; width: number; height: number };
  }): Promise<string>;
  createCDPSession(): Promise<{
    send(method: string, params?: Record<string, unknown>): Promise<unknown>;
    detach(): Promise<void>;
  }>;
}

function findBrowserExecutable(): string | null {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  for (const p of [
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ]) {
    if (existsSync(p)) return p;
  }
  const cacheRoot = join(homedir(), "Library", "Caches", "ms-playwright");
  if (existsSync(cacheRoot)) {
    for (const kind of ["chromium-", "chromium_headless_shell-"]) {
      for (const entry of readdirSync(cacheRoot)
        .filter((n) => n.startsWith(kind))
        .sort()
        .reverse()) {
        for (const sub of readdirSync(join(cacheRoot, entry))) {
          for (const bin of ["Chromium", "chrome-headless-shell", "chrome"]) {
            const p1 = join(cacheRoot, entry, sub, bin);
            if (existsSync(p1)) return p1;
            const p2 = join(cacheRoot, entry, sub, `${bin}.app`, "Contents", "MacOS", bin);
            if (existsSync(p2)) return p2;
          }
        }
      }
    }
  }
  return null;
}

const browserPath = findBrowserExecutable();
let sharedBrowser: BrowserLike | null = null;
let browserDisplay: BrowserDisplay | null = null;
let cssCache = "";

beforeAll(async () => {
  if (!browserPath) return;
  const compiler = await compile('@import "tailwindcss";\n@import "./src/tokens/index.css";\n', {
    base: ROOT,
    loadStylesheet: async (id, base) => {
      let p: string;
      const rootReq = createRequire(join(ROOT, "package.json"));
      if (id === "tailwindcss") p = rootReq.resolve("tailwindcss/index.css");
      else if (id.startsWith("tailwindcss/")) p = rootReq.resolve(id);
      else p = resolve(base, id);
      return { path: p, content: readFileSync(p, "utf8"), base: dirname(p) };
    },
  });
  const tokens = new Set(["glass-disc-sheen", "glass-optics", "glass-sheen", "press-motion", "ink-stamp"]);
  for (const f of [BTN_PRIMARY, GLASS_ICON_BTN]) for (const t of f.split(/\s+/)) tokens.add(t);
  cssCache = compiler.build([...tokens]);

  const rootRequire = createRequire(join(ROOT, "package.json"));
  const fromLighthouse = createRequire(rootRequire.resolve("lighthouse"));
  const mod = fromLighthouse("puppeteer-core") as {
    default?: { launch(o: Record<string, unknown>): Promise<BrowserLike> };
    launch?: (o: Record<string, unknown>) => Promise<BrowserLike>;
  };
  const launcher = mod.default ?? (mod as { launch(o: Record<string, unknown>): Promise<BrowserLike> });
  browserDisplay = await startBrowserDisplay();
  sharedBrowser = await launcher.launch({
    executablePath: browserPath,
    headless: !browserDisplay.display,
    ...(browserDisplay.display ? { env: { ...process.env, DISPLAY: browserDisplay.display } } : {}),
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}, 60_000);

afterAll(async () => {
  if (sharedBrowser) await sharedBrowser.close();
  if (browserDisplay) await browserDisplay.stop();
}, 30_000);

describe("real-browser interactive optical rendering (satin band, glass rim, reduced/coarse static)", () => {
  it.skipIf(!browserPath)(
    "primary ink-stamp narrow satin band shifts painted highlight left/right with view while text contrast stays >= 4.5, and inactive material keeps static pixels",
    async () => {
      const page = await sharedBrowser!.newPage();
      try {
        await page.setViewport({ width: 900, height: 500, deviceScaleFactor: 1 });
        await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
        const mk = (extra: string) => `
          <button id="pb" type="button" class="ink-stamp bg-accent-strong text-accent-contrast rounded-full px-5" ${extra}
            style="position:fixed;left:100px;top:80px;width:180px;height:44px;font:600 14px sans-serif;transition:none">Label</button>`;

        for (const [tier, cls] of [
          ["light", ""],
          ["dark", "dark"],
          ["black", "dark black"],
        ] as const) {
          await page.setContent(
            `<!doctype html><html class="${cls}"><head><style>${cssCache}</style></head><body style="margin:0;background:var(--bg)">${mk('data-sheen="active"')}</body></html>`,
            { waitUntil: "load" },
          );
          const sampleAtView = async (vx: number) => {
            await page.evaluate((v) => {
              const el = document.getElementById("pb")!;
              el.style.setProperty("--view-x", String(v));
            }, vx);
            const b64 = await page.screenshot({
              encoding: "base64",
              clip: { x: 100, y: 80, width: 180, height: 44 },
            });
            return page.evaluate(async (img) => {
              const im = new Image();
              im.src = `data:image/png;base64,${img}`;
              await im.decode();
              const cv = document.createElement("canvas");
              cv.width = im.width;
              cv.height = im.height;
              const ctx = cv.getContext("2d")!;
              ctx.drawImage(im, 0, 0);
              const lum = (r: number, g: number, b: number) => {
                const f = (v: number) => {
                  const c = v / 255;
                  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
                };
                return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
              };
              const cols: number[] = [];
              for (let x = 16; x < im.width - 16; x += 12) {
                const d = ctx.getImageData(x, 9, 1, 1).data;
                cols.push(lum(d[0]!, d[1]!, d[2]!));
              }
              return cols;
            }, b64);
          };

          const leftLum = await sampleAtView(-0.75);
          const rightLum = await sampleAtView(0.75);
          const argmax = (arr: number[]) => arr.indexOf(Math.max(...arr));
          expect(argmax(rightLum), `${tier} satin band peak must move right with +view-x`).toBeGreaterThan(
            argmax(leftLum),
          );

          // Contrast of accent-contrast text over face brightened by worst-case 24% band + crest overlap
          const faceContrast = await page.evaluate(() => {
            const cs = getComputedStyle(document.getElementById("pb")!);
            const cv = document.createElement("canvas");
            cv.width = 1;
            cv.height = 1;
            const ctx = cv.getContext("2d", { willReadFrequently: true })!;
            const parse = (col: string) => {
              ctx.fillStyle = col;
              ctx.fillRect(0, 0, 1, 1);
              return [...ctx.getImageData(0, 0, 1, 1).data.slice(0, 3)];
            };
            const fg = parse(cs.color);
            const bg = parse(cs.backgroundColor);
            const lum = (rgb: number[]) =>
              rgb.reduce((acc, v, i) => {
                const c = v / 255;
                const l = c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
                return acc + l * [0.2126, 0.7152, 0.0722][i]!;
              }, 0);
            const brightBg = bg.map((c) => Math.min(255, c + (255 - c) * 0.3));
            return (lum(brightBg) + 0.05) / (lum(fg) + 0.05);
          });
          expect(faceContrast, `${tier} brightened face vs accent-contrast ink`).toBeGreaterThanOrEqual(4.5);

          // Inactive (no data-sheen): changing --view-x never changes painted pixels
          await page.setContent(
            `<!doctype html><html class="${cls}"><head><style>${cssCache}</style></head><body style="margin:0;background:var(--bg)">${mk("")}</body></html>`,
            { waitUntil: "load" },
          );
          const capture = async () =>
            page.screenshot({ encoding: "base64", clip: { x: 100, y: 80, width: 180, height: 44 } });
          await page.evaluate(() => document.getElementById("pb")!.style.setProperty("--view-x", "0.8"));
          const p1 = await capture();
          await page.evaluate(() => document.getElementById("pb")!.style.setProperty("--view-x", "-0.9"));
          const p2 = await capture();
          expect(p1).toBe(p2);
          const alpha = await page.evaluate(() =>
            getComputedStyle(document.getElementById("pb")!).getPropertyValue("--sheen-alpha").trim(),
          );
          expect(alpha).toBe("0");
        }

        await page.setContent(
          `<!doctype html><html><head><style>${cssCache}</style></head><body style="margin:0;background:var(--bg)">${mk('data-sheen="active"')}</body></html>`,
          { waitUntil: "load" },
        );
        await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
        expect(
          await page.evaluate(() =>
            getComputedStyle(document.getElementById("pb")!).getPropertyValue("--sheen-alpha").trim(),
          ),
        ).toBe("0");

        const cdp = await page.createCDPSession();
        await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
        expect(
          await page.evaluate(() =>
            getComputedStyle(document.getElementById("pb")!).getPropertyValue("--sheen-alpha").trim(),
          ),
        ).toBe("0");
        await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: false });
        await cdp.detach();
      } finally {
        await page.close();
      }
    },
    60_000,
  );

  it.skipIf(!browserPath)(
    "glass-disc-sheen paints a thin rim reflection with local dark/light scope and data-motion=off gate",
    async () => {
      const page = await sharedBrowser!.newPage();
      try {
        await page.setViewport({ width: 600, height: 400, deviceScaleFactor: 2 });
        await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
        const html = `<button id="gd" type="button" class="${cn(GLASS_ICON_BTN, "glass-disc-sheen")}" data-sheen="active" style="position:fixed;left:60px;top:60px;transition:none">X</button>`;
        await page.setContent(
          `<!doctype html><html><head><style>${cssCache}</style></head><body style="margin:0;background:var(--bg)">${html}</body></html>`,
          { waitUntil: "load" },
        );
        await page.evaluate(() => document.getElementById("gd")!.style.setProperty("--view-x", "0.8"));
        const readBg = () =>
          page.evaluate(() => {
            const cs = getComputedStyle(document.getElementById("gd")!);
            return { bg: cs.backgroundImage, alpha: cs.getPropertyValue("--sheen-alpha").trim() };
          });
        const l1 = await readBg();
        await page.evaluate(() => document.getElementById("gd")!.style.setProperty("--view-x", "-0.8"));
        const l2 = await readBg();
        expect(l1.alpha).toBe("1");
        expect(l1.bg).toContain("radial-gradient");
        expect(l1.bg).not.toBe(l2.bg);

        await page.setContent(
          `<!doctype html><html><head><style>${cssCache}</style></head><body style="margin:0;background:var(--bg)"><div class="dark" style="padding:20px">${html}</div></body></html>`,
          { waitUntil: "load" },
        );
        const nestedDark = await readBg();
        await page.setContent(
          `<!doctype html><html class="dark"><head><style>${cssCache}</style></head><body style="margin:0;background:var(--bg)">${html}</body></html>`,
          { waitUntil: "load" },
        );
        const globalDark = await readBg();
        expect(nestedDark.bg).toBe(globalDark.bg);
        expect(nestedDark.bg).not.toBe(l1.bg);

        // html[data-motion="off"] overrides active sheen back to 0
        await page.setContent(
          `<!doctype html><html data-motion="off"><head><style>${cssCache}</style></head><body style="margin:0;background:var(--bg)">${html}</body></html>`,
          { waitUntil: "load" },
        );
        expect(
          await page.evaluate(() =>
            getComputedStyle(document.getElementById("gd")!).getPropertyValue("--sheen-alpha").trim(),
          ),
        ).toBe("0");
      } finally {
        await page.close();
      }
    },
    60_000,
  );
});
