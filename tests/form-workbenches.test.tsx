import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import * as React from "react";
import { transformWithOxc } from "vite";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  CHECKBOX_DEFAULTS,
  CheckboxDemo,
  type CheckboxModel,
  checkboxSnippet,
  INPUT_DEFAULTS,
  InputDemo,
  type InputModel,
  inputSnippet,
  RADIO_DEFAULTS,
  RadioDemo,
  type RadioModel,
  radioSnippet,
  SELECT_DEFAULTS,
  SELECT_OPTION_SETS,
  SelectDemo,
  type SelectModel,
  selectSnippet,
  TEXTAREA_DEFAULTS,
  TextareaDemo,
  type TextareaModel,
  TOGGLE_GROUP_DEFAULTS,
  ToggleGroupDemo,
  type ToggleGroupModel,
  textareaSnippet,
  toCheckboxProps,
  toggleGroupSnippet,
  toInputProps,
  toRadioGroupProps,
  toSelectProps,
  toTextareaProps,
  toToggleGroupProps,
} from "../playground/src/demos/forms.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { GROUPS, resolveRoute } from "../playground/src/lib/demos.ts";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { formatJsxTextChild } from "../playground/src/workbench/jsxCode.ts";
import { Checkbox } from "../src/elements/Checkbox/Checkbox.tsx";
import { Input } from "../src/elements/Input/Input.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { Radio } from "../src/elements/Radio/Radio.tsx";
import { RadioGroup } from "../src/elements/Radio/RadioGroup.tsx";
import { Select } from "../src/elements/Select/Select.tsx";
import { Textarea } from "../src/elements/Textarea/Textarea.tsx";
import { ToggleGroup } from "../src/elements/ToggleGroup/ToggleGroup.tsx";
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";
import { spawnTsc } from "./spawnTsc.ts";

const REPO = process.cwd();
const SNIPPET_COMPONENTS: Record<string, unknown> = {
  Checkbox,
  Input,
  Radio,
  RadioGroup,
  Select,
  Textarea,
  ToggleGroup,
};

function renderDemo(ui: React.ReactElement) {
  return render(
    <I18nProvider>
      <MotionProvider enabled>{ui}</MotionProvider>
    </I18nProvider>,
  );
}

function stageEl(): HTMLElement {
  return document.querySelector("[data-workbench-stage]") as HTMLElement;
}

function codeText(filename: string): string {
  const box = screen.getByText(filename).closest("[data-workbench-chrome]") as HTMLElement;
  return box.querySelector("pre")?.textContent ?? "";
}

function inspectorInput(label: string): HTMLInputElement | HTMLTextAreaElement {
  return screen.getByRole("textbox", { name: label }) as HTMLInputElement | HTMLTextAreaElement;
}

function switchEl(label: string): HTMLButtonElement {
  return screen.getByRole("switch", { name: label }) as HTMLButtonElement;
}

function selectOption(comboLabel: string, optionLabel: string) {
  fireEvent.click(screen.getByRole("combobox", { name: comboLabel }));
  const opts = screen.getAllByRole("option", { name: optionLabel }).filter((el) => !el.closest("[inert]"));
  expect(opts).toHaveLength(1);
  fireEvent.click(opts[0]!);
}

function presetRadio(label: string) {
  return within(screen.getByRole("radiogroup", { name: EN["workbench.presetsLabel"] })).getByRole("radio", {
    name: label,
  });
}

function localResetBtn(): HTMLButtonElement {
  return screen.getByRole("button", { name: EN["workbench.reset"] }) as HTMLButtonElement;
}

function setNativeInput(input: HTMLInputElement | HTMLTextAreaElement, value: string) {
  const proto = input instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, "value")?.set?.call(input, value);
  fireEvent.input(input);
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("zj-design-lang", "en");
  localStorage.setItem("zj-theme", "light");
  window.location.hash = "";
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  window.location.hash = "";
});

/* ── Real snippet module evaluator & real tsc checker ── */

async function loadSnippetExample(snippet: string): Promise<React.ComponentType> {
  const lines = snippet.split("\n");
  const importLines = lines.filter((l) => l.startsWith("import "));
  const body = lines
    .filter((l) => !l.startsWith("import "))
    .join("\n")
    .replace(/\bexport\s+function\s+Example\b/, "function Example");

  const bindings: Record<string, unknown> = { ...SNIPPET_COMPONENTS, useState: React.useState };
  for (const line of importLines) {
    const m = /^import \{([^}]+)\} from "([^"]+)";$/.exec(line.trim());
    if (!m) throw new Error(`Unexpected import in snippet: ${line}`);
    if (m[2] === "react") continue; // useState already bound
    if (m[2] !== "@hezhijie0327/zjdesign") throw new Error(`Unexpected package: ${m[2]}`);
    for (const name of m[1]!
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)) {
      if (!(name in SNIPPET_COMPONENTS)) throw new Error(`Missing component binding for ${name}`);
      bindings[name] = SNIPPET_COMPONENTS[name];
    }
  }

  const transformed = await transformWithOxc(body, "snippet.tsx", {
    lang: "tsx",
    jsx: { runtime: "classic", pragma: "React.createElement", pragmaFrag: "React.Fragment" },
  });
  const names = Object.keys(bindings);
  const fn = new Function("React", ...names, `"use strict";\n${transformed.code}\nreturn Example;`);
  return fn(React, ...names.map((n) => bindings[n])) as React.ComponentType;
}

function runSnippetTsc(files: Record<string, string>): { status: number | null; output: string } {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "zj-form-snippets-"));
  try {
    fs.symlinkSync(path.join(REPO, "node_modules"), path.join(dir, "node_modules"), "junction");
    fs.writeFileSync(
      path.join(dir, "shim.ts"),
      [
        `export { Checkbox } from "${path.join(REPO, "src/elements/Checkbox/Checkbox.tsx").replaceAll("\\", "/")}";`,
        `export { Input } from "${path.join(REPO, "src/elements/Input/Input.tsx").replaceAll("\\", "/")}";`,
        `export { Radio } from "${path.join(REPO, "src/elements/Radio/Radio.tsx").replaceAll("\\", "/")}";`,
        `export { RadioGroup } from "${path.join(REPO, "src/elements/Radio/RadioGroup.tsx").replaceAll("\\", "/")}";`,
        `export { Select } from "${path.join(REPO, "src/elements/Select/Select.tsx").replaceAll("\\", "/")}";`,
        `export { Textarea } from "${path.join(REPO, "src/elements/Textarea/Textarea.tsx").replaceAll("\\", "/")}";`,
        `export { ToggleGroup } from "${path.join(REPO, "src/elements/ToggleGroup/ToggleGroup.tsx").replaceAll("\\", "/")}";`,
        "",
      ].join("\n"),
    );
    fs.mkdirSync(path.join(dir, "cases"), { recursive: true });
    for (const [name, snippet] of Object.entries(files)) {
      // Every snippet is a complete runnable module — write verbatim, no wrapper edits.
      fs.writeFileSync(path.join(dir, "cases", `${name}.tsx`), snippet);
    }
    fs.writeFileSync(
      path.join(dir, "tsconfig.json"),
      JSON.stringify(
        {
          extends: path.join(REPO, "tsconfig.json"),
          compilerOptions: {
            paths: { "@hezhijie0327/zjdesign": ["./shim.ts"] },
            noEmit: true,
          },
          include: ["./cases/*.tsx"],
        },
        null,
        2,
      ),
    );
    const r = spawnTsc(["-p", path.join(dir, "tsconfig.json"), "--pretty", "false"], { encoding: "utf8" });
    return { status: r.status, output: `${r.stdout ?? ""}${r.stderr ?? ""}` };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

function canonicalDomHtml(root: Element): string {
  const serialize = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) return node.nodeValue ?? "";
    if (node.nodeType !== Node.ELEMENT_NODE) return "";
    const el = node as Element;
    const attrs = [...el.attributes]
      .map((a) => ({ name: a.name, value: a.value }))
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((a) => ` ${a.name}=${JSON.stringify(a.value)}`)
      .join("");
    const kids = [...el.childNodes].map(serialize).join("");
    return `<${el.tagName.toLowerCase()}${attrs}>${kids}</${el.tagName.toLowerCase()}>`;
  };
  return serialize(root);
}

function ctxFor<M extends object, P extends object>(model: M, props: P) {
  return { model, props, patch: () => {}, reset: () => {}, invalid: false };
}

function isComponentDomNode(el: Element, component: unknown): boolean {
  const key = Object.keys(el).find((k) => k.startsWith("__reactFiber$"));
  let f = key ? ((el as unknown as Record<string, unknown>)[key] as Record<string, unknown> | null) : null;
  while (f) {
    if (f.type === component || f.elementType === component) return true;
    f = (f.return as Record<string, unknown> | null) ?? null;
  }
  return false;
}

describe("Form workbench registry, inventory and canonical Stage/gallery coverage", () => {
  it("keeps 267 routes, 390 components and canonical form route mappings/tokens unchanged", () => {
    expect(GROUPS.reduce((n, g) => n + g.demos.length, 0)).toBe(267);
    expect(getRegistryRoutes()).toHaveLength(267);
    expect(getPublicComponents()).toHaveLength(390);
    expect(DEMO_COMPONENTS["controls/input"]).toEqual(["Input"]);
    expect(DEMO_COMPONENTS["controls/textarea"]).toEqual(["Textarea"]);
    expect(DEMO_COMPONENTS["controls/select"]).toEqual(["Select"]);
    expect(DEMO_COMPONENTS["controls/checkbox"]).toEqual(["Checkbox"]);
    expect(DEMO_COMPONENTS["controls/radio"]).toEqual(["Radio", "RadioGroup"]);
    expect(DEMO_COMPONENTS["controls/toggle-group"]).toEqual(["ToggleGroup"]);
    const routes = getRegistryRoutes();
    for (const [routeKey, exportName] of [
      ["controls/input", "InputDemo"],
      ["controls/textarea", "TextareaDemo"],
      ["controls/select", "SelectDemo"],
      ["controls/checkbox", "CheckboxDemo"],
      ["controls/radio", "RadioDemo"],
      ["controls/toggle-group", "ToggleGroupDemo"],
    ] as const) {
      expect(routes.find((r) => r.routeKey === routeKey)).toMatchObject({ file: "forms", exportName });
      expect(resolveRoute(routeKey)).not.toBeNull();
    }
  });

  it("mounts canonical components on Stage and gallery outside data-workbench-chrome (never only Inspector)", () => {
    const cases = [
      { ui: <InputDemo />, comp: Input, selector: "input", minGallery: 4 },
      { ui: <TextareaDemo />, comp: Textarea, selector: "textarea", minGallery: 4 },
      { ui: <SelectDemo />, comp: Select, selector: '[role="combobox"]', minGallery: 4 },
      { ui: <CheckboxDemo />, comp: Checkbox, selector: 'input[type="checkbox"]', minGallery: 6 },
      { ui: <ToggleGroupDemo />, comp: ToggleGroup, selector: '[role="group"]', minGallery: 2 },
    ];
    for (const c of cases) {
      const { container } = renderDemo(c.ui);
      const stage = container.querySelector("[data-workbench-stage]") as HTMLElement;
      const gallery = container.querySelector("[data-workbench-gallery]") as HTMLElement;
      expect(gallery.closest("[data-workbench-chrome]")).toBeNull();
      const stageNodes = [...stage.querySelectorAll(c.selector)].filter((el) => isComponentDomNode(el, c.comp));
      const galleryNodes = [...gallery.querySelectorAll(c.selector)].filter((el) => isComponentDomNode(el, c.comp));
      expect(stageNodes.length, `stage canonical count for ${c.selector}`).toBeGreaterThanOrEqual(1);
      expect(galleryNodes.length, `gallery canonical count for ${c.selector}`).toBeGreaterThanOrEqual(c.minGallery);
      for (const el of [...stageNodes, ...galleryNodes]) expect(el.closest("[data-workbench-chrome]")).toBeNull();
      cleanup();
    }

    // Radio route must mount BOTH Radio and RadioGroup outside chrome on Stage and gallery
    const { container } = renderDemo(<RadioDemo />);
    const stage = container.querySelector("[data-workbench-stage]") as HTMLElement;
    const gallery = container.querySelector("[data-workbench-gallery]") as HTMLElement;
    expect([...stage.querySelectorAll("input")].some((el) => isComponentDomNode(el, Radio))).toBe(true);
    expect(isComponentDomNode(stage.querySelector('[role="radiogroup"]')!, RadioGroup)).toBe(true);
    expect([...gallery.querySelectorAll("input")].filter((el) => isComponentDomNode(el, Radio)).length).toBe(6);
    expect(gallery.querySelectorAll('[role="radiogroup"]').length).toBe(2);
  });
});

describe("Input Workbench studio", () => {
  it("mounts clean real defaults, omits equivalent props in snippet and round-trips Stage ↔ Inspector ↔ code", () => {
    renderDemo(<InputDemo />);
    const stageInput = stageEl().querySelector("input") as HTMLInputElement;
    expect(stageInput.value).toBe("");
    expect(stageInput.placeholder).toBe("you@example.com");
    expect(stageInput.getAttribute("type")).toBeNull(); // text default omitted on component
    expect(stageInput.getAttribute("aria-label")).toBe("Email");
    expect(stageInput.disabled).toBe(false);
    expect(stageInput.readOnly).toBe(false);
    expect(stageInput.getAttribute("aria-invalid")).toBeNull();

    const snippet = codeText("Input.tsx");
    expect(snippet).toContain('import { Input } from "@hezhijie0327/zjdesign";');
    expect(snippet).toContain('import { useState } from "react";');
    expect(snippet).toContain("export function Example() {");
    expect(snippet).toContain('const [value, setValue] = useState("");');
    expect(snippet).toContain("value={value}");
    expect(snippet).toContain("onChange={(event) => setValue(event.target.value)}");
    expect(snippet).not.toContain("type=");
    expect(snippet).not.toContain("disabled");
    expect(snippet).not.toContain("readOnly");
    expect(snippet).not.toContain("invalid");

    // Stage typing -> Inspector value input and snippet useState all update
    setNativeInput(stageInput, "typed@paper.dev");
    expect(stageInput.value).toBe("typed@paper.dev");
    expect(inspectorInput(EN["demo.forms.wbValue"]).value).toBe("typed@paper.dev");
    expect(codeText("Input.tsx")).toContain('const [value, setValue] = useState("typed@paper.dev");');

    // Inspector value edit -> Stage and snippet update back
    fireEvent.change(inspectorInput(EN["demo.forms.wbValue"]), { target: { value: "from-inspector@x.io" } });
    expect(stageInput.value).toBe("from-inspector@x.io");
    expect(codeText("Input.tsx")).toContain('useState("from-inspector@x.io")');

    // Placeholder + aria-label edits
    fireEvent.change(inspectorInput(EN["demo.forms.wbPlaceholder"]), { target: { value: "Type {here} <ok>" } });
    expect(stageInput.placeholder).toBe("Type {here} <ok>");
    expect(codeText("Input.tsx")).toContain('placeholder={"Type {here} <ok>"}');
    fireEvent.change(inspectorInput(EN["demo.forms.wbAriaLabel"]), { target: { value: "Work email" } });
    expect(stageInput.getAttribute("aria-label")).toBe("Work email");
    expect(codeText("Input.tsx")).toContain('aria-label="Work email"');
  });

  it("supports type, prefix/suffix slots, disabled/readOnly/invalid and presets/reset", () => {
    renderDemo(<InputDemo />);
    const stageInput = stageEl().querySelector("input") as HTMLInputElement;

    for (const type of ["email", "password", "search", "text"] as const) {
      selectOption(EN["demo.forms.wbType"], type);
      expect(stageInput.type).toBe(type);
      expect(codeText("Input.tsx").includes(`type="${type}"`)).toBe(type !== "text");
    }

    fireEvent.change(inspectorInput(EN["demo.forms.wbPrefix"]), { target: { value: "@" } });
    fireEvent.change(inspectorInput(EN["demo.forms.wbSuffix"]), { target: { value: ".com" } });
    expect(stageInput.parentElement?.textContent).toBe("@.com");
    expect(codeText("Input.tsx")).toContain('prefix="@"');
    expect(codeText("Input.tsx")).toContain('suffix=".com"');
    fireEvent.change(inspectorInput(EN["demo.forms.wbPrefix"]), { target: { value: "" } });
    expect(stageInput.parentElement?.textContent).toBe(".com");
    expect(codeText("Input.tsx")).not.toContain("prefix=");

    fireEvent.click(switchEl(EN["demo.forms.disabled"]));
    expect(stageInput.disabled).toBe(true);
    fireEvent.click(switchEl(EN["demo.forms.wbReadOnly"]));
    expect(stageInput.readOnly).toBe(true);
    fireEvent.click(switchEl(EN["demo.forms.stateInvalid"]));
    expect(stageInput.getAttribute("aria-invalid")).toBe("true");
    const s = codeText("Input.tsx");
    expect(s).toContain("\n        disabled\n");
    expect(s).toContain("\n        readOnly\n");
    expect(s).toContain("\n        invalid\n");

    // Presets reset non-preset leftovers over defaults
    fireEvent.click(presetRadio(EN["demo.forms.wbInputPresetBasic"]));
    expect(presetRadio(EN["demo.forms.wbInputPresetBasic"]).getAttribute("aria-checked")).toBe("true");
    expect(stageInput.type).toBe("email");
    expect(stageInput.value).toBe("hello@example.com");
    expect(stageInput.disabled).toBe(false);
    expect(stageInput.readOnly).toBe(false);
    expect(stageInput.getAttribute("aria-invalid")).toBeNull();

    fireEvent.click(presetRadio(EN["demo.forms.wbInputPresetSlots"]));
    expect(stageInput.parentElement?.textContent).toBe("@.com");
    expect(stageInput.value).toBe("zhijie");

    fireEvent.click(presetRadio(EN["demo.forms.wbInputPresetInvalidRo"]));
    expect(stageInput.readOnly).toBe(true);
    expect(stageInput.getAttribute("aria-invalid")).toBe("true");
    expect(stageInput.value).toBe("not-an-email");

    fireEvent.click(presetRadio(EN["demo.forms.wbInputPresetDisabled"]));
    expect(stageInput.disabled).toBe(true);

    fireEvent.click(localResetBtn());
    expect(stageInput.disabled).toBe(false);
    expect(stageInput.readOnly).toBe(false);
    expect(stageInput.getAttribute("aria-invalid")).toBeNull();
    expect(stageInput.value).toBe(INPUT_DEFAULTS.value);
    expect(localResetBtn().disabled).toBe(true);
  });

  it("handles IME composition sequences and special characters without losing or breaking text", () => {
    renderDemo(<InputDemo />);
    const stageInput = stageEl().querySelector("input") as HTMLInputElement;
    fireEvent.compositionStart(stageInput);
    setNativeInput(stageInput, "n");
    setNativeInput(stageInput, "ni");
    fireEvent.compositionEnd(stageInput, { data: "你" });
    setNativeInput(stageInput, "你好");
    expect(stageInput.value).toBe("你好");
    expect(inspectorInput(EN["demo.forms.wbValue"]).value).toBe("你好");
    expect(codeText("Input.tsx")).toContain(`useState(${JSON.stringify("你好")})`);

    const tricky = 'A {B} <C> "q" \\ & tab\tend';
    setNativeInput(stageInput, tricky);
    expect(stageInput.value).toBe(tricky);
    expect(codeText("Input.tsx")).toContain(`useState(${JSON.stringify(tricky)})`);
    expect("dot" in toInputProps(INPUT_DEFAULTS)).toBe(false);
  });
});

describe("Textarea Workbench studio", () => {
  it("syncs Stage ↔ Inspector ↔ code for value, rows, placeholder and flags", () => {
    renderDemo(<TextareaDemo />);
    const ta = stageEl().querySelector("textarea") as HTMLTextAreaElement;
    expect(ta.rows).toBe(4);
    expect(codeText("Textarea.tsx")).not.toContain("rows="); // default 4 omitted -> Textarea default rows=4 applies

    setNativeInput(ta, "line one\nline two {x} <ok>");
    expect(ta.value).toBe("line one\nline two {x} <ok>");
    expect(inspectorInput(EN["demo.forms.wbValue"]).value).toBe("line one\nline two {x} <ok>");
    expect(codeText("Textarea.tsx")).toContain(`useState(${JSON.stringify("line one\nline two {x} <ok>")})`);

    selectOption(EN["demo.forms.wbRows"], "6");
    expect(ta.rows).toBe(6);
    expect(codeText("Textarea.tsx")).toContain("rows={6}");
    selectOption(EN["demo.forms.wbRows"], "4");
    expect(ta.rows).toBe(4);
    expect(codeText("Textarea.tsx")).not.toContain("rows=");

    fireEvent.click(switchEl(EN["demo.forms.wbReadOnly"]));
    expect(ta.readOnly).toBe(true);
    fireEvent.click(switchEl(EN["demo.forms.stateInvalid"]));
    expect(ta.getAttribute("aria-invalid")).toBe("true");
    expect(codeText("Textarea.tsx")).toContain("readOnly");
    expect(codeText("Textarea.tsx")).toContain("invalid");

    fireEvent.click(presetRadio(EN["demo.forms.wbTextareaPresetTall"]));
    expect(ta.rows).toBe(8);
    expect(ta.value).toBe("Long-form draft on warm paper.");
    expect(ta.readOnly).toBe(false); // preset merge over defaults drops dirty readOnly
    expect(codeText("Textarea.tsx")).toContain("rows={8}");

    fireEvent.click(presetRadio(EN["demo.forms.wbInputPresetInvalidRo"]));
    expect(ta.readOnly).toBe(true);
    expect(ta.getAttribute("aria-invalid")).toBe("true");
    fireEvent.click(localResetBtn());
    expect(ta.rows).toBe(4);
    expect(ta.value).toBe("");
    expect(ta.getAttribute("aria-invalid")).toBeNull();
    expect(localResetBtn().disabled).toBe(true);
  });
});

describe("Checkbox Workbench studio", () => {
  it("toggles checked bidirectionally between Stage checkbox, Inspector switch and snippet", () => {
    renderDemo(<CheckboxDemo />);
    const cb = stageEl().querySelector('input[type="checkbox"]') as HTMLInputElement;
    expect(cb.checked).toBe(true);
    expect(codeText("Checkbox.tsx")).toContain("useState(true)");
    expect(codeText("Checkbox.tsx")).toContain("checked={checked}");
    expect(codeText("Checkbox.tsx")).toContain("onCheckedChange={setChecked}");

    act(() => cb.click());
    expect(cb.checked).toBe(false);
    expect(switchEl(EN["demo.forms.wbChecked"]).getAttribute("aria-checked")).toBe("false");
    expect(codeText("Checkbox.tsx")).toContain("useState(false)");

    fireEvent.click(switchEl(EN["demo.forms.wbChecked"]));
    expect(cb.checked).toBe(true);
    expect(codeText("Checkbox.tsx")).toContain("useState(true)");
  });

  it("handles indeterminate DOM state, clearing on toggle, label escaping, disabled and presets", () => {
    renderDemo(<CheckboxDemo />);
    const cb = stageEl().querySelector('input[type="checkbox"]') as HTMLInputElement;

    fireEvent.click(switchEl(EN["demo.forms.wbIndeterminate"]));
    expect(cb.indeterminate).toBe(true);
    expect(cb.checked).toBe(true);
    expect(codeText("Checkbox.tsx")).toContain("indeterminate={indeterminate}");
    expect(codeText("Checkbox.tsx")).toContain("setIndeterminate(false)");

    // Clicking indeterminate checkbox resolves indeterminate to false and toggles checked
    act(() => cb.click());
    expect(cb.indeterminate).toBe(false);
    expect(switchEl(EN["demo.forms.wbIndeterminate"]).getAttribute("aria-checked")).toBe("false");
    expect(switchEl(EN["demo.forms.wbChecked"]).getAttribute("aria-checked")).toBe("false");

    fireEvent.change(inspectorInput(EN["demo.forms.wbLabelText"]), { target: { value: "A {B} <C>" } });
    const labelEl = stageEl().querySelector("label") as HTMLElement;
    expect(labelEl.children).toHaveLength(3); // input + box span + text span
    const labelTextSpan = labelEl.lastElementChild as HTMLElement;
    expect(labelTextSpan.textContent).toBe("A {B} <C>");
    expect(labelTextSpan.children).toHaveLength(0);
    expect(codeText("Checkbox.tsx")).toContain(formatJsxTextChild("A {B} <C>"));

    // Empty label drops label span on Stage and renders self-closing Checkbox in snippet
    fireEvent.change(inspectorInput(EN["demo.forms.wbLabelText"]), { target: { value: "" } });
    expect((stageEl().querySelector("label") as HTMLElement).children).toHaveLength(2);
    expect(
      codeText("Checkbox.tsx")
        .split("\n")
        .map((l) => l.trim()),
    ).toContain("/>");

    fireEvent.click(switchEl(EN["demo.forms.disabled"]));
    expect(cb.disabled).toBe(true);
    const before = cb.checked;
    act(() => cb.click());
    expect(cb.checked).toBe(before); // native .click() respects disabled
    expect(switchEl(EN["demo.forms.wbChecked"]).getAttribute("aria-checked")).toBe(String(before));
    expect(codeText("Checkbox.tsx")).toContain("disabled");

    fireEvent.click(presetRadio(EN["demo.forms.wbPresetIndeterminate"]));
    expect(cb.indeterminate).toBe(true);
    expect(cb.checked).toBe(false);
    expect(cb.disabled).toBe(false); // preset over defaults resets disabled

    fireEvent.click(presetRadio(EN["demo.forms.wbPresetDisabledChecked"]));
    expect(cb.checked).toBe(true);
    expect(cb.disabled).toBe(true);

    fireEvent.click(localResetBtn());
    expect(cb.checked).toBe(true);
    expect(cb.disabled).toBe(false);
    expect(cb.indeterminate).toBe(false);
    expect(localResetBtn().disabled).toBe(true);
  });
});

describe("Radio Workbench studio (RadioGroup + Radio)", () => {
  it("keeps native radio group name/checked invariants and syncs Stage ↔ Inspector ↔ snippet", () => {
    renderDemo(<RadioDemo />);
    const group = within(stageEl()).getByRole("radiogroup");
    expect(group.getAttribute("aria-label")).toBe("Plan");
    const radios = [...group.querySelectorAll('input[type="radio"]')] as HTMLInputElement[];
    expect(radios).toHaveLength(3);
    expect(radios.map((r) => r.name)).toEqual(["plan", "plan", "plan"]);
    expect(radios.map((r) => r.value)).toEqual(["free", "pro", "enterprise"]);
    expect(radios.map((r) => r.checked)).toEqual([false, true, false]);

    // Stage radio click -> group value -> Inspector Value Select + snippet
    act(() => radios[0]!.click());
    expect(radios.map((r) => r.checked)).toEqual([true, false, false]);
    expect(codeText("RadioGroup.tsx")).toContain('useState("free")');
    const inspectorValueTrigger = screen.getByRole("combobox", { name: EN["demo.forms.wbValue"] });
    expect(inspectorValueTrigger.textContent).toContain("Free");

    // Inspector Value Select -> Stage radios + snippet
    selectOption(EN["demo.forms.wbValue"], "Enterprise");
    expect(radios.map((r) => r.checked)).toEqual([false, false, true]);
    expect(codeText("RadioGroup.tsx")).toContain('useState("enterprise")');

    // vertical layout + group label + name edits
    fireEvent.click(switchEl(EN["demo.forms.wbVertical"]));
    expect(group.className).toContain("flex-col");
    expect(group.className).not.toContain("flex-wrap");
    expect(
      codeText("RadioGroup.tsx")
        .split("\n")
        .map((l) => l.trim()),
    ).toContain("vertical");
    fireEvent.change(inspectorInput(EN["demo.forms.wbGroupLabel"]), { target: { value: "Tier" } });
    expect(group.getAttribute("aria-label")).toBe("Tier");
    expect(codeText("RadioGroup.tsx")).toContain('label="Tier"');
    fireEvent.change(inspectorInput(EN["demo.forms.wbName"]), { target: { value: "tier-field" } });
    expect(radios.map((r) => r.name)).toEqual(["tier-field", "tier-field", "tier-field"]);
    expect(codeText("RadioGroup.tsx")).toContain('name="tier-field"');

    // disable all options -> native disabled + snippet <Radio disabled> lines
    fireEvent.click(switchEl(EN["demo.forms.disabled"]));
    expect(radios.every((r) => r.disabled)).toBe(true);
    const radioSnippetLines = codeText("RadioGroup.tsx")
      .split("\n")
      .filter((l) => l.trim().startsWith("<Radio "));
    expect(radioSnippetLines).toHaveLength(3);
    expect(radioSnippetLines.every((l) => l.includes(" disabled"))).toBe(true);
    act(() => radios[0]!.click());
    expect(radios.map((r) => r.checked)).toEqual([false, false, true]); // disabled click cannot change selection

    fireEvent.click(presetRadio(EN["demo.forms.wbRadioPresetRow"]));
    expect(radios.every((r) => !r.disabled)).toBe(true);
    expect(group.className).not.toContain("flex-col");
    expect(radios.map((r) => r.checked)).toEqual([false, true, false]);

    fireEvent.click(presetRadio(EN["demo.forms.wbRadioPresetColumn"]));
    expect(group.className).toContain("flex-col");
    expect(radios.map((r) => r.checked)).toEqual([true, false, false]);

    fireEvent.click(localResetBtn());
    expect(group.className).toContain("flex-wrap");
    expect(group.getAttribute("aria-label")).toBe(RADIO_DEFAULTS.label);
    expect(localResetBtn().disabled).toBe(true);
  });
});

function openStageListbox(): HTMLElement {
  const open = [...document.querySelectorAll('[role="listbox"]')].filter(
    (el) => !el.hasAttribute("inert") && !el.closest("[inert]"),
  );
  expect(open, "exactly one non-inert open listbox").toHaveLength(1);
  return open[0] as HTMLElement;
}

describe("Select Workbench studio", () => {
  it("renders Inspector groups as one contiguous Content (01), Options (02), State (03) with no duplicate Content", () => {
    renderDemo(<SelectDemo />);
    const inspector = screen
      .getByText(EN["workbench.inspectorLabel"])
      .closest("[data-workbench-chrome]") as HTMLElement;
    const groupList = inspector.querySelector(".divide-y.divide-line") as HTMLElement;
    const headers = [...groupList.children].map((groupEl) => {
      const spans = groupEl.querySelector("p")!.querySelectorAll("span");
      return [spans[0]?.textContent ?? "", spans[1]?.textContent ?? ""] as const;
    });
    expect(headers).toEqual([
      ["01", EN["demo.forms.wbGroupContent"]],
      ["02", EN["demo.forms.wbGroupOptions"]],
      ["03", EN["demo.forms.state"]],
    ]);
    expect(headers.filter(([, title]) => title === EN["demo.forms.wbGroupContent"])).toHaveLength(1);
  });

  it("opens Stage menu, navigates with keyboard and Escape, and syncs picks to Inspector and code", () => {
    renderDemo(<SelectDemo />);
    const trigger = stageEl().querySelector('[role="combobox"]') as HTMLButtonElement;
    expect(trigger.getAttribute("aria-label")).toBe("Language");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(trigger.textContent).toContain("TypeScript");
    expect(codeText("Select.tsx")).toContain('label="Language"');
    expect(codeText("Select.tsx")).toContain("value={value}");
    expect(codeText("Select.tsx")).toContain("onValueChange={setValue}");
    expect(codeText("Select.tsx")).not.toContain("readOnly");

    // Open via click
    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    const listbox = openStageListbox();
    expect(listbox.getAttribute("aria-label")).toBe("Language");
    const opts = within(listbox).getAllByRole("option");
    expect(opts).toHaveLength(5);
    expect(opts[0]!.getAttribute("aria-selected")).toBe("true");

    // Keyboard ArrowDown + Enter picks active option and closes
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(trigger.getAttribute("aria-activedescendant")).toBeTruthy();
    fireEvent.keyDown(trigger, { key: "Enter" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(trigger.textContent).toContain("Python");
    expect(screen.getByRole("combobox", { name: EN["demo.forms.wbValue"] }).textContent).toContain("Python");
    expect(codeText("Select.tsx")).toContain('useState("py")');

    // Reopen -> pick Rust by click -> model syncs
    fireEvent.click(trigger);
    const rustOpt = within(openStageListbox()).getByRole("option", { name: "Rust" });
    fireEvent.click(rustOpt);
    expect(trigger.textContent).toContain("Rust");
    expect(screen.getByRole("combobox", { name: EN["demo.forms.wbValue"] }).textContent).toContain("Rust");
    expect(codeText("Select.tsx")).toContain('useState("rs")');

    // Reopen -> Escape closes without changing value and restores focus to trigger
    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(
      [...document.querySelectorAll('[role="listbox"]')].filter(
        (el) => !el.hasAttribute("inert") && !el.closest("[inert]"),
      ),
    ).toHaveLength(0);
    expect(document.activeElement).toBe(trigger);
    expect(trigger.textContent).toContain("Rust");
    expect(codeText("Select.tsx")).toContain('useState("rs")');
  });

  it("supports option sets (disabled option skip, scrollable long list), Inspector pick and flags/presets", () => {
    renderDemo(<SelectDemo />);
    const trigger = stageEl().querySelector('[role="combobox"]') as HTMLButtonElement;

    // Switch to frameworks option set via Inspector -> value resets to first enabled (react)
    selectOption(EN["demo.forms.wbOptionSet"], EN["demo.forms.wbOptFrameworks"]);
    expect(codeText("Select.tsx")).toContain('useState("react")');
    expect(trigger.textContent).toContain("React");

    fireEvent.click(trigger);
    const fwListbox = openStageListbox();
    const legacyOpt = within(fwListbox).getByRole("option", { name: /Ember \(legacy\)/ });
    expect(legacyOpt.getAttribute("aria-disabled")).toBe("true");
    expect((legacyOpt as HTMLButtonElement).disabled).toBe(true);
    // Keyboard Home + ArrowDown walks enabled options and never lands on disabled option id
    fireEvent.keyDown(trigger, { key: "Home" });
    const activeId1 = trigger.getAttribute("aria-activedescendant");
    expect(legacyOpt.id).not.toBe(activeId1);
    for (let i = 0; i < 8; i++) {
      fireEvent.keyDown(trigger, { key: "ArrowDown" });
      expect(trigger.getAttribute("aria-activedescendant")).not.toBe(legacyOpt.id);
    }
    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    // Long scrollable list option set -> 18 options in overflow-auto scroll container, End jumps to last
    selectOption(EN["demo.forms.wbOptionSet"], EN["demo.forms.wbOptLong"]);
    expect(codeText("Select.tsx")).toContain('useState("item-1")');
    fireEvent.click(trigger);
    const longListbox = openStageListbox();
    expect(longListbox.className).toContain("overflow-auto");
    expect(longListbox.className).toContain("max-h-80");
    expect(within(longListbox).getAllByRole("option")).toHaveLength(18);
    fireEvent.keyDown(trigger, { key: "End" });
    const lastOpt = within(longListbox).getAllByRole("option").at(-1)!;
    expect(lastOpt.id).toBe(trigger.getAttribute("aria-activedescendant"));
    fireEvent.keyDown(trigger, { key: "Enter" });
    expect(trigger.textContent).toContain("Option 18");
    expect(codeText("Select.tsx")).toContain('useState("item-18")');
    expect(screen.getByRole("combobox", { name: EN["demo.forms.wbValue"] }).textContent).toContain("Option 18");

    // Disabled and invalid component flags on Stage trigger
    fireEvent.click(switchEl(EN["demo.forms.disabled"]));
    expect(trigger.disabled).toBe(true);
    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("false"); // disabled trigger never opens menu
    fireEvent.click(switchEl(EN["demo.forms.stateInvalid"]));
    const ref = render(<Select disabled invalid label="Language" options={SELECT_OPTION_SETS.long} value="item-1" />);
    expect(trigger.className).toBe(ref.container.querySelector('[role="combobox"]')?.className);
    ref.unmount();
    expect(codeText("Select.tsx")).toContain("disabled");
    expect(codeText("Select.tsx")).toContain("invalid");

    // Presets and Reset
    fireEvent.click(presetRadio(EN["demo.forms.wbSelectPresetLanguage"]));
    expect(trigger.disabled).toBe(false);
    expect(trigger.textContent).toContain("TypeScript");
    fireEvent.click(presetRadio(EN["demo.forms.wbSelectPresetDisabledInvalid"]));
    expect(trigger.disabled).toBe(true);
    expect(codeText("Select.tsx")).toContain('useState("py")');
    expect(codeText("Select.tsx")).toContain("invalid");
    fireEvent.click(localResetBtn());
    expect(trigger.disabled).toBe(false);
    expect(trigger.textContent).toContain("TypeScript");
    expect(localResetBtn().disabled).toBe(true);
    expect(toSelectProps({ ...SELECT_DEFAULTS, label: "" }).label).toBe("Select");
  });
});

describe("ToggleGroup Workbench studio", () => {
  it("syncs multi/single selection between Stage chips, Inspector chips and snippet", () => {
    renderDemo(<ToggleGroupDemo />);
    const stageGroup = within(stageEl()).getByRole("group");
    expect(stageGroup.getAttribute("aria-label")).toBe("Text style");
    const stageChips = [...stageGroup.querySelectorAll("button")];
    expect(stageChips.map((b) => b.getAttribute("aria-pressed"))).toEqual(["true", "false", "false"]);
    expect(codeText("ToggleGroup.tsx")).toContain("multiple");
    expect(codeText("ToggleGroup.tsx")).toContain('useState<string | readonly string[]>(["bold"])');

    // Stage chip click toggles multi selection -> Inspector chips and snippet update
    fireEvent.click(stageChips[1]!);
    expect(stageChips.map((b) => b.getAttribute("aria-pressed"))).toEqual(["true", "true", "false"]);
    const inspectorSelectionGroup = screen.getByRole("group", { name: EN["demo.forms.wbSelection"] });
    const inspectorChips = [...inspectorSelectionGroup.querySelectorAll("button")];
    expect(inspectorChips.map((b) => b.getAttribute("aria-pressed"))).toEqual(["true", "true", "false"]);
    expect(codeText("ToggleGroup.tsx")).toContain('useState<string | readonly string[]>(["bold","italic"])');

    // Inspector chip click -> Stage chips and snippet update
    fireEvent.click(inspectorChips[0]!);
    expect(stageChips.map((b) => b.getAttribute("aria-pressed"))).toEqual(["false", "true", "false"]);
    expect(codeText("ToggleGroup.tsx")).toContain('useState<string | readonly string[]>(["italic"])');

    // Switch to single mode -> value normalized to scalar string, multiple omitted in snippet
    fireEvent.click(switchEl(EN["demo.forms.wbMultiple"]));
    expect(
      codeText("ToggleGroup.tsx")
        .split("\n")
        .map((l) => l.trim()),
    ).not.toContain("multiple");
    expect(codeText("ToggleGroup.tsx")).toContain('useState<string | readonly string[]>("italic")');
    fireEvent.click(stageChips[2]!);
    expect(stageChips.map((b) => b.getAttribute("aria-pressed"))).toEqual(["false", "false", "true"]);
    expect(codeText("ToggleGroup.tsx")).toContain('useState<string | readonly string[]>("underline")');
    // Single mode clicking already-selected chip does not deselect
    fireEvent.click(stageChips[2]!);
    expect(stageChips.map((b) => b.getAttribute("aria-pressed"))).toEqual(["false", "false", "true"]);

    // Switch back to multiple -> array value
    fireEvent.click(switchEl(EN["demo.forms.wbMultiple"]));
    expect(
      codeText("ToggleGroup.tsx")
        .split("\n")
        .map((l) => l.trim()),
    ).toContain("multiple");
    expect(codeText("ToggleGroup.tsx")).toContain('useState<string | readonly string[]>(["underline"])');

    // Presets & Reset (array value never mutates defaults)
    fireEvent.click(presetRadio(EN["demo.forms.wbTogglePresetMultiPair"]));
    expect(stageChips.map((b) => b.getAttribute("aria-pressed"))).toEqual(["true", "false", "true"]);
    fireEvent.click(presetRadio(EN["demo.forms.wbTogglePresetSingleItalic"]));
    expect(stageChips.map((b) => b.getAttribute("aria-pressed"))).toEqual(["false", "true", "false"]);
    expect(switchEl(EN["demo.forms.wbMultiple"]).getAttribute("aria-checked")).toBe("false");

    fireEvent.click(localResetBtn());
    expect(stageChips.map((b) => b.getAttribute("aria-pressed"))).toEqual(["true", "false", "false"]);
    expect(switchEl(EN["demo.forms.wbMultiple"]).getAttribute("aria-checked")).toBe("true");
    expect(localResetBtn().disabled).toBe(true);
  });
});

describe("Form snippets: real tsc, render parity and read-only negative controls", () => {
  it("passes real tsc across all six studios' representative generated modules", () => {
    const files: Record<string, string> = {};

    const inputVariants: InputModel[] = [
      INPUT_DEFAULTS,
      {
        ...INPUT_DEFAULTS,
        value: 'A {B} <C> "q" \\ \n 你好',
        type: "password",
        prefix: "@",
        suffix: ".io",
        disabled: true,
      },
      { ...INPUT_DEFAULTS, type: "search", placeholder: "", label: "", readOnly: true, invalid: true, value: "x" },
    ];
    inputVariants.forEach((m, i) => {
      files[`input-${i}`] = inputSnippet(ctxFor(m, toInputProps(m)));
    });

    const textareaVariants: TextareaModel[] = [
      TEXTAREA_DEFAULTS,
      { ...TEXTAREA_DEFAULTS, value: "l1\nl2 {a} <b>", rows: "6", invalid: true, readOnly: true, disabled: true },
      { ...TEXTAREA_DEFAULTS, rows: "2", placeholder: "", label: "" },
    ];
    textareaVariants.forEach((m, i) => {
      files[`textarea-${i}`] = textareaSnippet(ctxFor(m, toTextareaProps(m)));
    });

    const checkboxVariants: CheckboxModel[] = [
      CHECKBOX_DEFAULTS,
      { ...CHECKBOX_DEFAULTS, checked: false, indeterminate: true, disabled: true },
      { ...CHECKBOX_DEFAULTS, label: "A {B} <C>", indeterminate: true, checked: false },
      { ...CHECKBOX_DEFAULTS, label: "", checked: false },
    ];
    checkboxVariants.forEach((m, i) => {
      files[`checkbox-${i}`] = checkboxSnippet(ctxFor(m, toCheckboxProps(m)));
    });

    const radioVariants: RadioModel[] = [
      RADIO_DEFAULTS,
      { ...RADIO_DEFAULTS, vertical: true, value: "free", disabled: true },
      { ...RADIO_DEFAULTS, name: "", label: "", value: "enterprise" },
    ];
    radioVariants.forEach((m, i) => {
      files[`radio-${i}`] = radioSnippet(ctxFor(m, toRadioGroupProps(m)));
    });

    const selectVariants: SelectModel[] = [
      SELECT_DEFAULTS,
      {
        ...SELECT_DEFAULTS,
        optionsSet: "frameworks",
        value: "vue",
        label: "框架 {选择}",
        disabled: true,
        invalid: true,
      },
      { ...SELECT_DEFAULTS, optionsSet: "long", value: "item-12", placeholder: "" },
    ];
    selectVariants.forEach((m, i) => {
      files[`select-${i}`] = selectSnippet(ctxFor(m, toSelectProps(m)));
    });

    const toggleVariants: ToggleGroupModel[] = [
      TOGGLE_GROUP_DEFAULTS,
      { ...TOGGLE_GROUP_DEFAULTS, multiple: false, value: "italic" },
      { ...TOGGLE_GROUP_DEFAULTS, multiple: true, value: [] },
    ];
    toggleVariants.forEach((m, i) => {
      files[`toggle-${i}`] = toggleGroupSnippet(ctxFor(m, toToggleGroupProps(m)));
    });

    expect(Object.keys(files).length).toBe(19);
    const res = runSnippetTsc(files);
    expect(res.output).toBe("");
    expect(res.status).toBe(0);
  }, 60_000);

  it("tsc negative controls catch invalid handler types, missing imports, Select readOnly and missing label", () => {
    const goodInput = inputSnippet(ctxFor(INPUT_DEFAULTS, toInputProps(INPUT_DEFAULTS)));
    const badHandler = goodInput.replace("onChange={(event) => setValue(event.target.value)}", "onChange={123}");
    expect(badHandler).not.toBe(goodInput);

    const goodCheckbox = checkboxSnippet(ctxFor(CHECKBOX_DEFAULTS, toCheckboxProps(CHECKBOX_DEFAULTS)));
    const missingCheckboxImport = goodCheckbox
      .split("\n")
      .filter((l) => !l.includes('from "@hezhijie0327/zjdesign"'))
      .join("\n");

    const goodSelect = selectSnippet(ctxFor(SELECT_DEFAULTS, toSelectProps(SELECT_DEFAULTS)));
    const fakeSelectReadOnly = goodSelect.replace("value={value}", "readOnly\n        value={value}");
    expect(fakeSelectReadOnly).toContain("readOnly");

    const goodToggle = toggleGroupSnippet(ctxFor(TOGGLE_GROUP_DEFAULTS, toToggleGroupProps(TOGGLE_GROUP_DEFAULTS)));
    const missingLabel = goodToggle
      .split("\n")
      .filter((l) => !l.trim().startsWith('label="'))
      .join("\n");
    expect(missingLabel).not.toBe(goodToggle);

    const res = runSnippetTsc({
      "input-bad-handler": badHandler,
      "checkbox-missing-import": missingCheckboxImport,
      "select-fake-readonly": fakeSelectReadOnly,
      "toggle-missing-label": missingLabel,
    });
    expect(res.status).not.toBe(0);
    expect(res.output).toMatch(/input-bad-handler\.tsx.*TS2322/);
    expect(res.output).toMatch(/checkbox-missing-import\.tsx.*TS2304.*Cannot find name 'Checkbox'/);
    expect(res.output).toMatch(/select-fake-readonly\.tsx.*TS2322/);
    expect(res.output).toMatch(/Property 'readOnly' does not exist/);
    expect(res.output).toMatch(/toggle-missing-label\.tsx.*TS2741.*Property 'label' is missing/);
  }, 60_000);

  it("render-compares evaluated stateful snippets with live Stage DOM and proves snippets stay interactive", async () => {
    // Input live Stage initial parity + snippet interactivity
    {
      renderDemo(<InputDemo />);
      const stageInner = stageEl().firstElementChild?.firstElementChild as HTMLElement; // wrapper div inside Stage shell
      expect(stageInner.className).toBe("w-full max-w-md");
      const snippet = inputSnippet(ctxFor(INPUT_DEFAULTS, toInputProps(INPUT_DEFAULTS)));
      const Example = await loadSnippetExample(snippet);
      const out = render(<Example />);
      expect(canonicalDomHtml(out.container.firstElementChild!)).toBe(canonicalDomHtml(stageInner));
      const snippetInput = out.container.querySelector("input") as HTMLInputElement;
      fireEvent.change(snippetInput, { target: { value: "edited-inside-snippet" } });
      expect(snippetInput.value).toBe("edited-inside-snippet"); // real onChange -> useState, not read-only
      out.unmount();
      cleanup();
    }

    // Textarea live Stage initial parity
    {
      renderDemo(<TextareaDemo />);
      const stageInner = stageEl().firstElementChild?.firstElementChild as HTMLElement;
      const Example = await loadSnippetExample(
        textareaSnippet(ctxFor(TEXTAREA_DEFAULTS, toTextareaProps(TEXTAREA_DEFAULTS))),
      );
      const out = render(<Example />);
      expect(canonicalDomHtml(out.container.firstElementChild!)).toBe(canonicalDomHtml(stageInner));
      out.unmount();
      cleanup();
    }

    // Checkbox live Stage initial parity (checked true)
    {
      renderDemo(<CheckboxDemo />);
      const stageInner = stageEl().firstElementChild?.firstElementChild as HTMLElement;
      const Example = await loadSnippetExample(
        checkboxSnippet(ctxFor(CHECKBOX_DEFAULTS, toCheckboxProps(CHECKBOX_DEFAULTS))),
      );
      const out = render(<Example />);
      expect(canonicalDomHtml(out.container.firstElementChild!)).toBe(canonicalDomHtml(stageInner));
      const cb = out.container.querySelector('input[type="checkbox"]') as HTMLInputElement;
      act(() => cb.click());
      expect(cb.checked).toBe(false); // interactive snippet toggles
      out.unmount();
      cleanup();
    }

    // RadioGroup live Stage initial parity (explicit name keeps radio name attrs identical)
    {
      renderDemo(<RadioDemo />);
      const stageInner = stageEl().firstElementChild?.firstElementChild as HTMLElement;
      const Example = await loadSnippetExample(radioSnippet(ctxFor(RADIO_DEFAULTS, toRadioGroupProps(RADIO_DEFAULTS))));
      const out = render(<Example />);
      expect(canonicalDomHtml(out.container.firstElementChild!)).toBe(canonicalDomHtml(stageInner));
      out.unmount();
      cleanup();
    }

    // Select live Stage closed initial parity (closed trigger has no useId-dependent attrs)
    {
      renderDemo(<SelectDemo />);
      const stageInner = stageEl().firstElementChild?.firstElementChild as HTMLElement;
      const Example = await loadSnippetExample(selectSnippet(ctxFor(SELECT_DEFAULTS, toSelectProps(SELECT_DEFAULTS))));
      const out = render(<Example />);
      expect(canonicalDomHtml(out.container.firstElementChild!)).toBe(canonicalDomHtml(stageInner));
      out.unmount();
      cleanup();
    }

    // ToggleGroup live Stage initial parity
    {
      renderDemo(<ToggleGroupDemo />);
      const stageInner = stageEl().firstElementChild?.firstElementChild as HTMLElement;
      const Example = await loadSnippetExample(
        toggleGroupSnippet(ctxFor(TOGGLE_GROUP_DEFAULTS, toToggleGroupProps(TOGGLE_GROUP_DEFAULTS))),
      );
      const out = render(<Example />);
      expect(canonicalDomHtml(out.container.firstElementChild!)).toBe(canonicalDomHtml(stageInner));
      out.unmount();
      cleanup();
    }
  });

  it("negative read-only control: stripping onChange from snippet makes input read-only and triggers React warning", async () => {
    const snippet = inputSnippet(ctxFor(INPUT_DEFAULTS, toInputProps(INPUT_DEFAULTS)));
    const stripped = snippet
      .split("\n")
      .filter((l) => !l.includes("onChange="))
      .join("\n");
    expect(stripped).not.toContain("onChange=");

    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const Example = await loadSnippetExample(stripped);
    const out = render(<Example />);
    const input = out.container.querySelector("input") as HTMLInputElement;
    expect(input.value).toBe("");
    fireEvent.change(input, { target: { value: "try-to-type" } });
    expect(input.value).toBe(""); // read-only-by-accident input refuses edit!
    expect(errorSpy).toHaveBeenCalled(); // React warns about value without onChange
    out.unmount();
  });
});
