import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import * as React from "react";
import { transformWithOxc } from "vite";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SwitchDemo } from "../playground/src/demos/actions.tsx";
import { switchDocData } from "../playground/src/demos/docs/switchDocData.ts";
import { switchExamples } from "../playground/src/demos/docs/switchExamples.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { GROUPS, resolveRoute } from "../playground/src/lib/demos.ts";
import { EN, type StringKey } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { demoDocSectionHref, sectionParamFromHash } from "../playground/src/workbench/demoDocSection.ts";
import { DEMO_DOC_SECTION_ORDER } from "../playground/src/workbench/demoDocTypes.ts";
import { Button } from "../src/atoms/Button/Button.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { Switch } from "../src/elements/Switch/Switch.tsx";
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";

import { spawnTsc } from "./spawnTsc.ts";

const ROOT = process.cwd();

function renderDemo() {
  return render(
    <I18nProvider>
      <MotionProvider enabled>
        <SwitchDemo />
      </MotionProvider>
    </I18nProvider>,
  );
}

function canonicalHtml(root: Element): string {
  const ser = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) return node.nodeValue ?? "";
    if (node.nodeType !== Node.ELEMENT_NODE) return "";
    const el = node as Element;
    const attrs = [...el.attributes]
      .map((a) => ({ name: a.name, value: a.value }))
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((a) => ` ${a.name}=${JSON.stringify(a.value)}`)
      .join("");
    return `<${el.tagName.toLowerCase()}${attrs}>${[...el.childNodes].map(ser).join("")}</${el.tagName.toLowerCase()}>`;
  };
  return ser(root);
}

async function evaluateModule(code: string): Promise<React.ComponentType> {
  const lines = code.split("\n");
  const importLines = lines.filter((l) => l.startsWith("import "));
  const body = lines
    .filter((l) => !l.startsWith("import "))
    .join("\n")
    .replace(/\bexport\s+function\s+\w+/, "function Example");
  const bindings: Record<string, unknown> = { Switch, Button, useState: React.useState };
  const modules: Record<string, Record<string, unknown>> = {
    "@hezhijie0327/zjdesign": { Switch, Button } as unknown as Record<string, unknown>,
  };
  for (const line of importLines) {
    const m = /^import \{([^}]+)\} from "([^"]+)";$/.exec(line.trim());
    expect(m, `import line ${line}`).toBeTruthy();
    for (const name of m![1]!
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)) {
      if (m![2] === "react") {
        expect(name).toBe("useState");
        bindings[name] = React.useState;
      } else {
        const pkg = modules[m![2]!];
        expect(pkg).toBeTruthy();
        expect(pkg![name], `export ${name}`).toBeTruthy();
        bindings[name] = pkg![name];
      }
    }
  }
  const transformed = await transformWithOxc(body, "switch-example.tsx", {
    lang: "tsx",
    jsx: { runtime: "classic", pragma: "React.createElement", pragmaFrag: "React.Fragment" },
  });
  const names = Object.keys(bindings);
  const fn = new Function("React", ...names, `"use strict";\n${transformed.code}\nreturn Example;`);
  return fn(React, ...names.map((n) => bindings[n])) as React.ComponentType;
}

function runTsc(files: Record<string, string>): { status: number | null; output: string } {
  const dir = fs.mkdtempSync(join(tmpdir(), "zj-switch-doc-ex-"));
  try {
    fs.symlinkSync(join(ROOT, "node_modules"), join(dir, "node_modules"), "junction");
    fs.writeFileSync(
      join(dir, "shim.ts"),
      [
        `export { Switch } from "${join(ROOT, "src/elements/Switch/Switch.tsx").replaceAll("\\", "/")}";`,
        `export { Button } from "${join(ROOT, "src/atoms/Button/Button.tsx").replaceAll("\\", "/")}";`,
        "",
      ].join("\n"),
    );
    fs.mkdirSync(join(dir, "cases"), { recursive: true });
    for (const [name, code] of Object.entries(files)) fs.writeFileSync(join(dir, "cases", `${name}.tsx`), code);
    fs.writeFileSync(
      join(dir, "tsconfig.json"),
      JSON.stringify(
        {
          extends: join(ROOT, "tsconfig.json"),
          compilerOptions: { paths: { "@hezhijie0327/zjdesign": ["./shim.ts"] }, noEmit: true },
          include: ["./cases/*.tsx"],
        },
        null,
        2,
      ),
    );
    const r = spawnTsc(["-p", join(dir, "tsconfig.json"), "--pretty", "false"], {
      encoding: "utf8",
    });
    return { status: r.status, output: `${r.stdout ?? ""}${r.stderr ?? ""}` };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function collectKeys(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") {
    if (value.startsWith("demo.") || value.startsWith("workbench.")) out.push(value);
    return out;
  }
  if (Array.isArray(value)) {
    for (const v of value) collectKeys(v, out);
    return out;
  }
  if (value && typeof value === "object") {
    for (const v of Object.values(value)) collectKeys(v, out);
  }
  return out;
}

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

describe("Switch doc metadata, props and physical behavior truth", () => {
  it("curates checked/onChange/label plus disabled and documents native button inheritance without dumping DOM props", () => {
    const src = fs.readFileSync("src/elements/Switch/Switch.tsx", "utf8");
    const iface = /export interface SwitchProps[^{]*\{([\s\S]*?)\n\}/.exec(src);
    expect(iface).toBeTruthy();
    const declared = [...iface![1]!.matchAll(/^\s*(\w+)\??:/gm)].map((m) => m[1]!);
    expect(declared).toEqual(["checked", "onChange", "label"]);

    const props = switchDocData.api!.props;
    expect(props.map((p) => p.name)).toEqual(["checked", "onChange", "label", "disabled"]);
    expect(props.slice(0, 3).every((p) => p.required)).toBe(true);
    expect(props[3]!.required).toBe(false);
    expect(props[3]!.defaultValue).toBe("undefined");
    expect(props[1]!.type).toBe("(checked: boolean) => void");

    for (const nativeProp of ["type", "style", "className", "onClick", "ref", "id", "aria-label", "tabIndex"]) {
      expect(props.map((p) => p.name)).not.toContain(nativeProp);
    }
    const inheritanceText = switchDocData.api!.inheritanceKeys!.map((k) => EN[k]).join(" ");
    for (const token of ["ButtonHTMLAttributes", "onChange", "ref", "--stamp-sheen", "className", "onClick"]) {
      expect(inheritanceText).toContain(token);
    }
    expect(switchDocData.routeKey).toBe("controls/switch");
    expect(switchDocData.sourcePath).toBe("src/elements/Switch/Switch.tsx");
    expect(fs.existsSync(switchDocData.sourcePath!)).toBe(true);
    for (const fragment of switchDocData.materials!.fragments) {
      expect(fs.readFileSync("src/styles/fragments.ts", "utf8")).toContain(`export const ${fragment} =`);
    }
  });

  it("verifies role=switch, aria-checked, boolean onChange callback, label/title, disabled, ref, RTL and static track on real Switch", () => {
    const onChange = vi.fn();
    const view = render(
      <Switch
        id="switch-dom-id"
        data-probe="yes"
        aria-describedby="switch-hint"
        checked={false}
        label="Auto-sync"
        onChange={onChange}
      />,
    );
    const track = view.container.querySelector("button") as HTMLButtonElement;
    expect(track.getAttribute("role")).toBe("switch");
    expect(track.getAttribute("type")).toBe("button");
    expect(track.getAttribute("aria-checked")).toBe("false");
    expect(track.getAttribute("aria-label")).toBe("Auto-sync");
    expect(track.getAttribute("title")).toBe("Auto-sync");
    expect(track.disabled).toBe(false); // default disabled undefined
    expect(track.style.getPropertyValue("--stamp-sheen")).toBe("0");
    expect(track.className).toContain("switch-track");
    expect(track.className).toContain("bg-surface-2");
    expect(track.className).not.toContain("ink-stamp");
    expect(track.className).not.toContain("dark:");

    // Children of track = single aria-hidden thumb span (no text slot)
    expect(track.children).toHaveLength(1);
    const thumb = track.querySelector("[data-switch-thumb]") as HTMLElement;
    expect(thumb.getAttribute("aria-hidden")).toBe("true");
    expect(thumb.className).toContain("bg-switch-thumb");
    expect(thumb.className).toContain("shadow-switch-thumb");
    expect(thumb.className).toContain("switch-knob");
    expect(thumb.className).toContain("translate-x-0");
    expect(thumb.textContent).toBe("");

    // Native button attributes pass through onto track <button>; Switch.tsx itself is not forwardRef
    expect(track.id).toBe("switch-dom-id");
    expect(track.getAttribute("data-probe")).toBe("yes");
    expect(track.getAttribute("aria-describedby")).toBe("switch-hint");

    // Boolean onChange callback receives next boolean (!checked), never DOM event
    fireEvent.click(track);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0]![0]).toBe(true);
    expect(typeof onChange.mock.calls[0]![0]).toBe("boolean");

    view.rerender(<Switch checked={true} label="Auto-sync" onChange={onChange} />);
    const onThumb = track.querySelector("[data-switch-thumb]") as HTMLElement;
    expect(track.getAttribute("aria-checked")).toBe("true");
    expect(track.className).toContain("bg-accent-strong");
    expect(track.className).toContain("ink-stamp");
    expect(onThumb.className).toContain("translate-x-5");
    expect(onThumb.className).toContain("rtl:-translate-x-5");

    view.rerender(
      <Switch checked={true} disabled label="Auto-sync" onChange={onChange} style={{ marginTop: "4px" }} />,
    );
    expect(track.disabled).toBe(true);
    expect(track.className).toContain("disabled:opacity-70");
    expect(track.className).not.toContain("disabled:opacity-50"); // cn merge overrides bare opacity-50
    expect(track.style.marginTop).toBe("4px");
    expect(track.style.getPropertyValue("--stamp-sheen")).toBe("0");
    onChange.mockClear();
    fireEvent.click(track);
    expect(onChange).not.toHaveBeenCalled();

    // Source contract: no custom onKeyDown and no pointer sheen tracking
    const src = fs.readFileSync("src/elements/Switch/Switch.tsx", "utf8");
    expect(src).not.toContain("onKeyDown");
    expect(src).not.toContain("usePointerSheen");
    expect(src).not.toContain("forwardRef");
    expect(src).toContain('Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange">');

    // Warm stone token literals and scale-only hover + reduced motion gates in tokens/base.css
    const tokensCss = fs.readFileSync("src/tokens/tokens.css", "utf8");
    expect(tokensCss).toContain("#857d6e");
    expect(tokensCss.toLowerCase()).toContain("#fffefb");
    const baseCss = fs.readFileSync("src/tokens/base.css", "utf8");
    expect(baseCss).toContain('[role="switch"]:hover:not(:disabled):not([aria-disabled="true"]) .switch-knob');
    expect(baseCss).toContain("scale: 1.06");
    expect(baseCss).toContain("scale: 1 !important");

    // Doc prose explicitly covers <=0.6px end-stop, Space, RTL and warm stone
    const behaviorText = switchDocData.behavior!.map((k) => EN[k]).join(" ");
    for (const token of ["0.6px", "Space", "rtl:-translate-x-5", "#857d6e", "scale: 1.06", 'role="switch"']) {
      expect(behaviorText).toContain(token);
    }
  });

  it("is pure JSON serializable, Node-importable with EN/ZH parity and valid related routes", () => {
    expect(JSON.parse(JSON.stringify(switchDocData))).toEqual(switchDocData);
    const src = fs.readFileSync("playground/src/demos/docs/switchDocData.ts", "utf8");
    expect(src).not.toContain("<Switch");
    expect(src).not.toContain("switchExamples");
    for (const m of src.matchAll(/^\s*import\s+(?!type\b)/gm)) {
      throw new Error(`Unexpected runtime import: ${m[0]}`);
    }
    for (const key of collectKeys(switchDocData)) {
      expect(EN[key as StringKey], `EN ${key}`).toBeTruthy();
      expect(ZH[key as StringKey], `ZH ${key}`).toBeTruthy();
    }
    const r = spawnSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        `import("./playground/src/demos/docs/switchDocData.ts").then(m => process.stdout.write(String(m.switchDocData.api.props.length) + ":" + m.switchDocData.routeKey))`,
      ],
      { cwd: ROOT, encoding: "utf8" },
    );
    expect(r.status, r.stderr).toBe(0);
    expect(r.stdout).toBe("4:controls/switch");

    expect(switchDocData.related!.map((x) => x.route)).toEqual([
      "controls/checkbox",
      "controls/segmented",
      "controls/select",
      "controls/button",
    ]);
    for (const item of switchDocData.related!) {
      const resolved = resolveRoute(item.route);
      expect(resolved).not.toBeNull();
      expect(resolved!.entry.title).toBe(item.label);
    }
    expect(GROUPS.reduce((n, g) => n + g.demos.length, 0)).toBe(268);
    expect(getRegistryRoutes()).toHaveLength(268);
    expect(getPublicComponents()).toHaveLength(390);
    expect(DEMO_COMPONENTS["controls/switch"]).toEqual(["Switch"]);
  });
});

describe("Switch examples, tsc, render parity and interactive state boundaries", () => {
  it("uses unique filenames, complete imports, no docs barrel and lazy-only example imports", () => {
    expect(fs.existsSync("playground/src/demos/docs/index.ts")).toBe(false);
    expect(switchExamples.length).toBe(3);
    const filenames = switchExamples.map((e) => e.filename);
    expect(new Set(filenames).size).toBe(3);
    for (const f of filenames) {
      expect(f).not.toBe("Switch.tsx");
      expect(f).not.toBe("Button.tsx");
      expect(f).not.toBe("IconButton.tsx");
      expect(f.endsWith(".tsx")).toBe(true);
    }
    for (const ex of switchExamples) {
      expect(ex.code).toMatch(/import \{[^}]*\bSwitch\b[^}]*\} from "@hezhijie0327\/zjdesign";/);
      expect(ex.code).toContain('import { useState } from "react";');
      expect(ex.code).not.toContain("data-switch-state");
      expect(ex.code).not.toContain("e.target.checked");
      const jsxTags = new Set([...ex.code.matchAll(/<([A-Z][A-Za-z0-9]*)/g)].map((m) => m[1]!));
      const imported = new Set<string>();
      for (const m of ex.code.matchAll(/^import \{([^}]+)\} from "[^"]+";$/gm)) {
        for (const n of m[1]!
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean))
          imported.add(n);
      }
      for (const tag of jsxTags) expect(imported.has(tag), `${ex.filename} imports ${tag}`).toBe(true);
    }
    const walk = (dir: string): string[] =>
      fs
        .readdirSync(dir, { withFileTypes: true })
        .flatMap((e) =>
          e.isDirectory() ? walk(`${dir}/${e.name}`) : /\.tsx?$/.test(e.name) ? [`${dir}/${e.name}`] : [],
        );
    for (const file of walk("playground/src")) {
      if (file.endsWith("playground/src/demos/docs/switchExamples.tsx")) continue;
      if (fs.readFileSync(file, "utf8").includes("switchExamples")) {
        expect(file).toBe("playground/src/demos/actions.tsx");
      }
    }
  });

  it("TypeScript-checks all 3 Switch example modules and rejects DOM-event onChange or missing Switch import", () => {
    const files: Record<string, string> = {};
    for (const ex of switchExamples) files[ex.filename.replace(".tsx", "")] = ex.code;
    const ok = runTsc(files);
    expect(ok.output).toBe("");
    expect(ok.status).toBe(0);

    const domEventOnChange = switchExamples[0]!.code.replace(
      "onChange={setWifi}",
      "onChange={(e) => e.target.checked}",
    );
    const missingImport = switchExamples[1]!.code
      .split("\n")
      .filter((l) => !l.includes('from "@hezhijie0327/zjdesign"'))
      .join("\n");
    const refOnSwitch = [
      'import { Switch } from "@hezhijie0327/zjdesign";',
      "",
      "export function RefCase() {",
      '  return <Switch ref={null} checked={false} label="Ref prop" onChange={(next) => console.log(next)} />;',
      "}",
      "",
    ].join("\n");
    const bad = runTsc({
      "dom-event-onchange": domEventOnChange,
      "missing-switch-import": missingImport,
      "ref-on-switch": refOnSwitch,
    });
    expect(bad.status).not.toBe(0);
    expect(bad.output).toMatch(/dom-event-onchange\.tsx.*TS2339.*Property 'target' does not exist/);
    expect(bad.output).toMatch(/missing-switch-import\.tsx.*TS2304.*Cannot find name 'Switch'/);
    expect(bad.output).toMatch(/ref-on-switch\.tsx.*TS2322.*ref/);
  }, 60_000);

  it("render-compares examples with specimens and proves snippet interactivity (instant vs draft submit)", async () => {
    for (const ex of switchExamples) {
      const Comp = await evaluateModule(ex.code);
      const a = render(ex.specimen);
      const b = render(<Comp />);
      expect(canonicalHtml(b.container.firstElementChild!), `initial parity ${ex.id}`).toBe(
        canonicalHtml(a.container.firstElementChild!),
      );

      // Interact with evaluated snippet's switches — non-disabled switches toggle independently
      const enabledSwitches = [...b.container.querySelectorAll('[role="switch"]')].filter(
        (el) => !(el as HTMLButtonElement).disabled,
      ) as HTMLButtonElement[];
      expect(enabledSwitches.length).toBeGreaterThan(0);
      for (const sw of enabledSwitches) {
        const before = sw.getAttribute("aria-checked");
        fireEvent.click(sw);
        expect(sw.getAttribute("aria-checked")).not.toBe(before);
      }
      a.unmount();
      b.unmount();
    }

    // Specific form-submit boundary proof on the third example's evaluated module
    const ApplyComp = await evaluateModule(switchExamples[2]!.code);
    const mounted = render(<ApplyComp />);
    const draftSw = screen.getByRole("switch", { name: "Form digest draft" }) as HTMLButtonElement;
    expect(draftSw.getAttribute("aria-checked")).toBe("false");
    expect(mounted.container.textContent).toContain("Applied state: off");
    fireEvent.click(draftSw);
    expect(draftSw.getAttribute("aria-checked")).toBe("true");
    expect(mounted.container.textContent).toContain("Applied state: off"); // still draft until submit!
    const form = mounted.container.querySelector("form")!;
    fireEvent.submit(form);
    expect(mounted.container.textContent).toContain("Applied state: on"); // committed on form submit
    mounted.unmount();

    // Live SwitchDemo content checks: non-Workbench, four hooks + 5 Playground switches intact, examples outside
    renderDemo();
    expect(document.querySelectorAll("[data-workbench]")).toHaveLength(0);
    expect(screen.queryByText("Switch.tsx")).toBeNull();
    const states = ["off", "on", "disabled-off", "disabled-on"].map(
      (s) => document.querySelector(`[data-switch-state="${s}"]`) as HTMLButtonElement,
    );
    expect(states.map((s) => s.getAttribute("aria-checked"))).toEqual(["false", "true", "false", "true"]);
    expect(states.map((s) => s.disabled)).toEqual([false, false, true, true]);
    fireEvent.click(states[0]!);
    expect(states[0]!.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(states[2]!);
    expect(states[2]!.getAttribute("aria-checked")).toBe("false");

    const playground = document.querySelector('[data-doc-section="playground"]') as HTMLElement;
    expect(playground.querySelectorAll('[role="switch"]')).toHaveLength(5); // 1 demo switch + 4 state matrix switches
    expect(playground.querySelectorAll("[data-switch-state]")).toHaveLength(4);
    const examplesSection = document.querySelector('[data-doc-section="examples"]') as HTMLElement;
    expect(examplesSection.querySelectorAll("[data-switch-state]")).toHaveLength(0);
    for (const ex of switchExamples) {
      const card = document.querySelector(`[data-doc-example="${ex.id}"]`) as HTMLElement;
      expect(card.closest('[data-doc-section="playground"]')).toBeNull();
      expect(screen.getByText(ex.filename)).toBeTruthy();
      expect(card.querySelector("pre")?.textContent).toBe(ex.code);
    }
    const rel = document.querySelector('[data-doc-section="related"]') as HTMLElement;
    expect(rel.querySelector("[data-doc-source-path]")?.textContent).toBe("src/elements/Switch/Switch.tsx");
  });
});

describe("Switch doc EN/ZH render and hash-safe TOC", () => {
  it("renders EN and ZH catalogs with language-neutral props and defaults unchanged", () => {
    const { unmount } = renderDemo();
    expect(
      [...document.querySelectorAll("[data-doc-section]")].map((el) => el.getAttribute("data-doc-section")),
    ).toEqual(DEMO_DOC_SECTION_ORDER);
    const enH2 = [...document.querySelectorAll("[data-doc-section] > h2")].map((h) => h.textContent);
    expect(enH2).toHaveLength(7);
    unmount();

    localStorage.setItem("zj-design-lang", "zh");
    renderDemo();
    const zhH2 = [...document.querySelectorAll("[data-doc-section] > h2")].map((h) => h.textContent);
    expect(zhH2).toEqual([
      ZH["workbench.docSectionOverview"],
      ZH["workbench.docSectionPlayground"],
      ZH["workbench.docSectionExamples"],
      ZH["workbench.docSectionApi"],
      ZH["workbench.docSectionBehavior"],
      ZH["workbench.docSectionMaterials"],
      ZH["workbench.docSectionRelated"],
    ]);
    for (const h of zhH2) expect(/[\u3400-\u9fff]/.test(h ?? "")).toBe(true);
    for (const prop of switchDocData.api!.props) {
      const row = document.querySelector(`[data-doc-prop="${prop.name}"]`) as HTMLElement;
      expect(row.querySelector("code")?.textContent).toBe(prop.name);
      expect(row.textContent).toContain(prop.defaultValue);
    }
    expect(screen.getByText(ZH["demo.actions.switchDocExRowTitle"]!)).toBeTruthy();
  });

  it("builds #/controls/switch?section=<id> links, preserves hash on click, ignores modified clicks and cold-scrolls to api", () => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    const replaceSpy = vi.spyOn(window.history, "replaceState");
    renderDemo();
    const nav = screen.getByRole("navigation", { name: EN["workbench.docTocLabel"] });
    const links = [...nav.querySelectorAll("a")];
    expect(links.map((l) => l.getAttribute("href"))).toEqual(
      DEMO_DOC_SECTION_ORDER.map((id) => `#/controls/switch?section=${id}`),
    );
    expect(demoDocSectionHref(switchDocData.routeKey, "api")).toBe("#/controls/switch?section=api");
    expect(sectionParamFromHash("#/controls/switch?section=api")).toBe("api");

    const apiLink = links.find((l) => l.getAttribute("href") === "#/controls/switch?section=api")!;
    expect(fireEvent.click(apiLink, { button: 0 })).toBe(false);
    expect(window.location.hash).toBe("#/controls/switch?section=api");
    expect(replaceSpy).toHaveBeenCalledWith(null, "", "#/controls/switch?section=api");

    replaceSpy.mockClear();
    window.location.hash = "#/controls/switch";
    expect(fireEvent.click(apiLink, { ctrlKey: true })).toBe(true);
    expect(window.location.hash).toBe("#/controls/switch");
    expect(replaceSpy).not.toHaveBeenCalled();
    cleanup();

    // Cold load on ?section=api
    vi.useFakeTimers();
    window.location.hash = "#/controls/switch?section=api";
    const ids: string[] = [];
    vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(function (this: Element) {
      ids.push(this.id);
    });
    renderDemo();
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(ids.length).toBeGreaterThan(0);
    expect(ids.every((id) => id === "api")).toBe(true);
    expect(window.location.hash).toBe("#/controls/switch?section=api");
  });
});
