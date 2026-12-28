import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import * as lucide from "lucide-react";
import { Camera, Save } from "lucide-react";
import * as React from "react";
import { transformWithOxc } from "vite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  BUTTON_DEFAULTS,
  BUTTON_DEMO_ICONS,
  ButtonDemo,
  type ButtonModel,
  buttonSnippet,
  toButtonProps,
} from "../playground/src/demos/actions.tsx";
import {
  BADGE_DEFAULTS,
  BadgeDemo,
  type BadgeModel,
  badgeSnippet,
  toBadgeProps,
} from "../playground/src/demos/atoms.tsx";
import { CodeSnippet, DemoCard, DemoRow, VariantGrid } from "../playground/src/demos/shared.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { GROUPS, resolveRoute } from "../playground/src/lib/demos.ts";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { formatJsxTextChild } from "../playground/src/workbench/jsxCode.ts";
import { Badge } from "../src/atoms/Badge/Badge.tsx";
import { Button } from "../src/atoms/Button/Button.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";

const REPO = process.cwd();

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <I18nProvider>
      <MotionProvider enabled>{ui}</MotionProvider>
    </I18nProvider>,
  );
}

function renderBadgeDemo() {
  return renderWithProviders(<BadgeDemo />);
}

function renderButtonDemo() {
  return renderWithProviders(<ButtonDemo />);
}

function selectOption(comboLabel: string, optionLabel: string) {
  fireEvent.click(screen.getByRole("combobox", { name: comboLabel }));
  const opts = screen.getAllByRole("option", { name: optionLabel }).filter((el) => !el.closest("[inert]"));
  expect(opts).toHaveLength(1);
  fireEvent.click(opts[0]!);
}

function segmentedRadio(groupLabel: string, optionLabel: string) {
  const rg = screen.getByRole("radiogroup", { name: groupLabel });
  return within(rg).getByRole("radio", { name: optionLabel }) as HTMLButtonElement;
}

function presetRadio(label: string) {
  return within(screen.getByRole("radiogroup", { name: EN["workbench.presetsLabel"] })).getByRole("radio", {
    name: label,
  });
}

function codeText(filename: string): string {
  const box = screen.getByText(filename).closest("[data-workbench-chrome]") as HTMLElement;
  return box.querySelector("pre")?.textContent ?? "";
}

function badgeStage(): HTMLElement {
  return document.querySelector("[data-workbench-stage] > div > span") as HTMLElement;
}

function buttonStage(): HTMLButtonElement {
  return document.querySelector("[data-workbench-stage] button") as HTMLButtonElement;
}

function clickReadout(): HTMLElement {
  return document.querySelector("[data-click-count]") as HTMLElement;
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("zj-design-lang", "en");
  localStorage.setItem("zj-theme", "light");
  window.location.hash = "";
});

afterEach(() => {
  cleanup();
  window.location.hash = "";
});

/* ── Snippet runtime evaluator (executes the real snippet imports + JSX body) ── */

async function evaluateSnippet(snippet: string): Promise<React.ReactElement> {
  const lines = snippet.split("\n");
  const importLines = lines.filter((l) => l.startsWith("import "));
  let lastImportIdx = -1;
  for (let i = 0; i < lines.length; i++) if (lines[i]!.startsWith("import ")) lastImportIdx = i;
  const body = lines
    .slice(lastImportIdx + 1)
    .join("\n")
    .replace(/^\n+/, "");

  const bindings: Record<string, unknown> = { Badge, Button };
  const moduleMap: Record<string, Record<string, unknown>> = {
    "@hezhijie0327/zjdesign": { Badge, Button },
    "lucide-react": lucide as unknown as Record<string, unknown>,
  };
  for (const line of importLines) {
    const m = /^import \{([^}]+)\} from "([^"]+)";$/.exec(line.trim());
    if (!m) throw new Error(`Unrecognized import line in snippet: ${line}`);
    const names = m[1]!
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const pkg = moduleMap[m[2]!];
    if (!pkg) throw new Error(`Unexpected snippet import package: ${m[2]}`);
    for (const name of names) bindings[name] = pkg[name];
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

/* ── Real tsc CLI checker on isolated temp projects (TS7 native binary) ── */

interface TscRunResult {
  status: number | null;
  output: string;
}

function runSnippetTsc(files: Record<string, string>): TscRunResult {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "zj-atom-snippets-"));
  try {
    fs.symlinkSync(path.join(REPO, "node_modules"), path.join(dir, "node_modules"));
    fs.writeFileSync(
      path.join(dir, "shim.ts"),
      [
        `export { Badge } from "${path.join(REPO, "src/atoms/Badge/Badge.tsx")}";`,
        `export { Button } from "${path.join(REPO, "src/atoms/Button/Button.tsx")}";`,
        "",
      ].join("\n"),
    );
    fs.mkdirSync(path.join(dir, "cases"), { recursive: true });
    for (const [name, snippet] of Object.entries(files)) {
      const lines = snippet.split("\n");
      const importLines = lines.filter((l) => l.startsWith("import "));
      let lastImportIdx = -1;
      for (let i = 0; i < lines.length; i++) if (lines[i]!.startsWith("import ")) lastImportIdx = i;
      const body = lines
        .slice(lastImportIdx + 1)
        .join("\n")
        .replace(/^\n+/, "");
      const src = [...importLines, "", "export function GeneratedCase() {", "  return (", body, "  );", "}", ""].join(
        "\n",
      );
      fs.writeFileSync(path.join(dir, "cases", `${name}.tsx`), src);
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
    const r = spawnSync(
      path.join(REPO, "node_modules/.bin/tsc"),
      ["-p", path.join(dir, "tsconfig.json"), "--pretty", "false"],
      { encoding: "utf8" },
    );
    return { status: r.status, output: `${r.stdout ?? ""}${r.stderr ?? ""}` };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

describe("Badge/Button pilot routing, inventory and legacy knob retirement", () => {
  it("keeps 267 routes, 390 public components and canonical Badge/Button mappings unchanged", () => {
    expect(GROUPS.reduce((n, g) => n + g.demos.length, 0)).toBe(267);
    expect(getRegistryRoutes()).toHaveLength(267);
    expect(getPublicComponents()).toHaveLength(390);
    expect(DEMO_COMPONENTS["atoms/badge"]).toEqual(["Badge"]);
    expect(DEMO_COMPONENTS["controls/button"]).toEqual(["Button"]);
    expect(resolveRoute("atoms/badge")?.entry.id).toBe("badge");
    expect(resolveRoute("controls/button")?.entry.id).toBe("button");
    const routes = getRegistryRoutes();
    expect(routes.find((r) => r.routeKey === "atoms/badge")).toMatchObject({
      file: "atoms",
      exportName: "BadgeDemo",
    });
    expect(routes.find((r) => r.routeKey === "controls/button")).toMatchObject({
      file: "actions",
      exportName: "ButtonDemo",
    });
  });

  it("deletes KnobPanel/useKnobs/KnobSpec/KnobConfig from shared.tsx and everywhere in src/playground/tests", () => {
    const sharedSrc = fs.readFileSync("playground/src/demos/shared.tsx", "utf8");
    const atomsSrc = fs.readFileSync("playground/src/demos/atoms.tsx", "utf8");
    const actionsSrc = fs.readFileSync("playground/src/demos/actions.tsx", "utf8");
    for (const sym of ["KnobPanel", "useKnobs", "KnobSpec", "KnobConfig"]) {
      expect(sharedSrc.includes(sym), `shared.tsx must not contain ${sym}`).toBe(false);
      expect(atomsSrc.includes(sym), `atoms.tsx must not contain ${sym}`).toBe(false);
    }
    for (const forbidden of ["KnobPanel", "useKnobs", "EventLog", "Event Bus"]) {
      expect(actionsSrc.includes(forbidden), `actions.tsx must not contain ${forbidden}`).toBe(false);
    }

    const walk = (dir: string): string[] =>
      fs
        .readdirSync(dir, { withFileTypes: true })
        .flatMap((e) =>
          e.isDirectory() ? walk(`${dir}/${e.name}`) : /\.tsx?$/.test(e.name) ? [`${dir}/${e.name}`] : [],
        );
    for (const file of walk("playground/src")) {
      const src = fs.readFileSync(file, "utf8");
      for (const sym of ["KnobPanel", "useKnobs", "KnobSpec", "KnobConfig"]) {
        expect(src.includes(sym), `${file} must not reference ${sym}`).toBe(false);
      }
    }
  });

  it("keeps DemoCard/DemoRow/VariantGrid/CodeSnippet working for other routes", () => {
    const { container } = renderWithProviders(
      <DemoCard className="demo-card-probe">
        <DemoRow label="Row label">
          <VariantGrid items={[{ caption: "cap-a", node: <span>specimen</span> }]} />
        </DemoRow>
        <CodeSnippet code={"<div>code</div>"} lang="tsx" />
      </DemoCard>,
    );
    expect(container.querySelector("section.demo-card-probe")).not.toBeNull();
    expect(screen.getByText("Row label")).toBeTruthy();
    expect(screen.getByText("cap-a")).toBeTruthy();
    expect(screen.getByText("specimen")).toBeTruthy();
    expect(container.querySelector("pre")?.textContent).toBe("<div>code</div>");
  });

  function isComponentDomNode(el: Element, component: unknown): boolean {
    const key = Object.keys(el).find((k) => k.startsWith("__reactFiber$"));
    let f = key ? ((el as unknown as Record<string, unknown>)[key] as Record<string, unknown> | null) : null;
    while (f) {
      if (f.type === component || f.elementType === component) return true;
      f = (f.return as Record<string, unknown> | null) ?? null;
    }
    return false;
  }

  it("canonical Badge/Button tokens mount in Stage/gallery outside chrome (never only Inspector)", () => {
    const b = renderBadgeDemo();
    const gallery = b.container.querySelector("[data-workbench-gallery]") as HTMLElement;
    const stage = b.container.querySelector("[data-workbench-stage]") as HTMLElement;
    const galleryBadges = [...gallery.querySelectorAll("span")].filter((s) => isComponentDomNode(s, Badge));
    const stageBadges = [...stage.querySelectorAll("span")].filter((s) => isComponentDomNode(s, Badge));
    expect(galleryBadges).toHaveLength(15);
    expect(stageBadges).toHaveLength(1);
    for (const el of [...stageBadges, ...galleryBadges]) {
      expect(el.closest("[data-workbench-chrome]")).toBeNull();
    }
    b.unmount();

    const btn = renderButtonDemo();
    const btnGallery = btn.container.querySelector("[data-workbench-gallery]") as HTMLElement;
    const btnStageEl = btn.container.querySelector("[data-workbench-stage]") as HTMLElement;
    const galleryButtons = [...btnGallery.querySelectorAll("button")].filter((el) => isComponentDomNode(el, Button));
    const stageButtons = [...btnStageEl.querySelectorAll("button")].filter((el) => isComponentDomNode(el, Button));
    expect(galleryButtons).toHaveLength(12); // 6 variants × (default / disabled)
    expect(stageButtons).toHaveLength(1);
    for (const el of [...stageButtons, ...galleryButtons]) {
      expect(el.closest("[data-workbench-chrome]")).toBeNull();
    }
    // Inspector Reset/Button controls ARE real Buttons, but live strictly inside data-workbench-chrome
    const chromeButtons = [...btn.container.querySelectorAll("[data-workbench-chrome] button")].filter((el) =>
      isComponentDomNode(el, Button),
    );
    expect(chromeButtons.length).toBeGreaterThan(0);
    btn.unmount();
  });
});

describe("Badge Workbench pilot", () => {
  it("mounts clean default without fake dot and serializes matching snippet from shared props", () => {
    renderBadgeDemo();
    expect(BADGE_DEFAULTS).toEqual({ text: "Active", tone: "accent", variant: "soft", size: "sm", mono: false });
    expect(badgeStage().textContent).toBe("Active");
    expect(badgeStage().textContent).not.toContain("●");
    expect("dot" in toBadgeProps(BADGE_DEFAULTS)).toBe(false);
    expect(screen.queryByRole("button", { name: "dot" })).toBeNull();
    expect(screen.queryByRole("switch", { name: "dot" })).toBeNull();

    expect(codeText("Badge.tsx")).toBe(
      [
        'import { Badge } from "@hezhijie0327/zjdesign";',
        "",
        "<Badge",
        '  tone="accent"',
        ">",
        "  Active",
        "</Badge>",
      ].join("\n"),
    );
    expect((screen.getByRole("button", { name: EN["workbench.reset"] }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("covers all 5 tones, 3 variants, sm/xs sizes and mono with exact default omissions and class parity", () => {
    renderBadgeDemo();

    for (const tone of ["neutral", "accent", "ok", "danger", "warning"] as const) {
      selectOption(EN["demo.atoms.badgeToneLabel"], tone);
      expect(codeText("Badge.tsx").includes(`tone="${tone}"`)).toBe(tone !== "neutral");
      for (const variant of ["soft", "solid", "outline"] as const) {
        fireEvent.click(segmentedRadio(EN["demo.atoms.badgeVariantLabel"], variant));
        const expected = render(
          <Badge tone={tone} variant={variant} size="sm" mono={false}>
            Active
          </Badge>,
        );
        expect(badgeStage().className).toBe(expected.container.firstElementChild?.className);
        expect(badgeStage().textContent).toBe("Active");
        expected.unmount();
        expect(codeText("Badge.tsx").includes(`variant="${variant}"`)).toBe(variant !== "soft");
      }
    }
    selectOption(EN["demo.atoms.badgeToneLabel"], "neutral");

    for (const size of ["sm", "xs"] as const) {
      fireEvent.click(segmentedRadio(EN["demo.atoms.badgeSizeLabel"], size));
      expect(codeText("Badge.tsx").includes(`size="${size}"`)).toBe(size !== "sm");
    }
    expect(badgeStage().className).toContain("min-h-5"); // xs size class active

    const monoSwitch = screen.getByRole("switch", { name: EN["demo.atoms.badgeMonoLabel"] });
    fireEvent.click(monoSwitch);
    expect(badgeStage().className).toContain("font-mono");
    expect(codeText("Badge.tsx")).toContain("\n  mono\n");
    fireEvent.click(screen.getByRole("switch", { name: EN["demo.atoms.badgeMonoLabel"] }));
    expect(badgeStage().className).not.toContain("font-mono");
    expect(codeText("Badge.tsx")).not.toContain("mono");

    // Pure mapper + snippet default omissions: all Badge component defaults omitted -> <Badge> block
    const allDefaultsSnippet = badgeSnippet({
      model: { ...BADGE_DEFAULTS, tone: "neutral" },
      props: toBadgeProps({ ...BADGE_DEFAULTS, tone: "neutral" }),
      patch: () => {},
      reset: () => {},
      invalid: false,
    });
    expect(allDefaultsSnippet).toBe(
      ['import { Badge } from "@hezhijie0327/zjdesign";', "", "<Badge>", "  Active", "</Badge>"].join("\n"),
    );
  });

  it("safely renders and serializes text like A {B} <C>, quotes, ampersands and whitespace", () => {
    renderBadgeDemo();
    const input = screen.getByRole("textbox", { name: EN["demo.atoms.badgeTextLabel"] }) as HTMLInputElement;
    for (const tricky of [
      "A {B} <C>",
      '"quoted" & \\slash',
      "<script>alert(1)</script>",
      "  spaced  ",
      "two  spaces",
      "",
    ]) {
      fireEvent.change(input, { target: { value: tricky } });
      expect(badgeStage().textContent).toBe(tricky);
      expect(badgeStage().children).toHaveLength(0); // never parsed as HTML elements
      const snippet = codeText("Badge.tsx");
      const expectedChild = formatJsxTextChild(tricky);
      expect(snippet).toContain(expectedChild);
      expect(snippet).not.toContain(`\n  ${tricky}\n`); // raw unsafe literal never injected unbraced
      expect(snippet.startsWith('import { Badge } from "@hezhijie0327/zjdesign";\n\n<Badge')).toBe(true);
    }
  });

  it("keeps full 5 tones × 3 variants matrix in data-workbench-gallery below Stage", () => {
    const { container } = renderBadgeDemo();
    const gallery = container.querySelector("[data-workbench-gallery]") as HTMLElement;
    const badges = [...gallery.querySelectorAll("span")].filter((s) =>
      BADGE_TONES_FOR_TEST.includes(s.textContent as never),
    );
    expect(badges).toHaveLength(15);
    expect(gallery.closest("[data-workbench-chrome]")).toBeNull();
    for (const tone of ["neutral", "accent", "ok", "danger", "warning"]) {
      expect(badges.filter((b) => b.textContent === tone)).toHaveLength(3);
    }
    expect(gallery.textContent).toContain(EN["demo.atoms.badge.matrix"]);
  });

  it("applies 4 deterministic presets over defaults and local Reset cleanly", () => {
    renderBadgeDemo();
    const input = screen.getByRole("textbox", { name: EN["demo.atoms.badgeTextLabel"] }) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "DIRTY TEXT" } });

    const cases = [
      { key: "demo.atoms.badgePresetAccentSoft", tone: "accent", variant: "soft", size: "sm", mono: false },
      { key: "demo.atoms.badgePresetOkSolidMono", tone: "ok", variant: "solid", size: "sm", mono: true },
      { key: "demo.atoms.badgePresetDangerOutline", tone: "danger", variant: "outline", size: "sm", mono: false },
      { key: "demo.atoms.badgePresetXsNeutralMono", tone: "neutral", variant: "soft", size: "xs", mono: true },
    ] as const;
    for (const c of cases) {
      fireEvent.click(presetRadio(EN[c.key]));
      expect(presetRadio(EN[c.key]).getAttribute("aria-checked")).toBe("true");
      expect(input.value).toBe("Active"); // preset merges over defaults, not dirty leftovers
      if (c.mono) expect(badgeStage().className).toContain("font-mono");
      else expect(badgeStage().className).not.toContain("font-mono");
      if (c.size === "xs") expect(badgeStage().className).toContain("min-h-5");
      else expect(badgeStage().className).not.toContain("min-h-5");
      const snippet = codeText("Badge.tsx");
      expect(snippet.includes(`tone="${c.tone}"`)).toBe(c.tone !== "neutral");
      expect(snippet.includes(`variant="${c.variant}"`)).toBe(c.variant !== "soft");
      expect(snippet.includes("mono")).toBe(c.mono);
    }

    fireEvent.click(screen.getByRole("button", { name: EN["workbench.reset"] }));
    expect(input.value).toBe("Active");
    expect(badgeStage().textContent).toBe("Active");
    expect(badgeStage().className).not.toContain("font-mono");
    expect((screen.getByRole("button", { name: EN["workbench.reset"] }) as HTMLButtonElement).disabled).toBe(true);
  });
});

const BADGE_TONES_FOR_TEST = ["neutral", "accent", "ok", "danger", "warning"];

describe("Button Workbench pilot", () => {
  it("exposes all 6 variants honestly with default outline/md omissions", () => {
    renderButtonDemo();
    expect(BUTTON_DEFAULTS.variant).toBe("outline");
    expect(BUTTON_DEFAULTS.size).toBe("md");
    expect(BUTTON_DEFAULTS.disabled).toBe(false);

    for (const variant of ["primary", "outline", "ghost", "danger", "bare", "field"] as const) {
      selectOption(EN["demo.actions.buttonVariantLabel"], variant);
      expect(buttonStage().getAttribute("type")).toBe("button");
      expect(codeText("Button.tsx").includes(`variant="${variant}"`)).toBe(variant !== "outline");
      if (variant === "bare") {
        // bare contract: no stamp/input geometry or skin classes
        expect(buttonStage().className).toBe("disabled:pointer-events-none disabled:opacity-50");
      } else if (variant === "field") {
        expect(buttonStage().className).toContain("field-optics");
        expect(buttonStage().className).toContain("h-10");
      }
    }

    // Reset restores default outline/md -> snippet omits both variant and size
    fireEvent.click(screen.getByRole("button", { name: EN["workbench.reset"] }));
    const snippet = codeText("Button.tsx");
    expect(snippet).not.toContain("variant=");
    expect(snippet).not.toContain("size=");
    expect(snippet).toContain('import { Button } from "@hezhijie0327/zjdesign";');
    expect(snippet).toContain('onClick={() => console.log("Button clicked")}');
    expect(snippet).not.toContain('onClick="');
  });

  it("covers sm/xs/md sizes with real geometry and snippet parity", () => {
    renderButtonDemo();
    for (const size of ["md", "sm", "xs"] as const) {
      fireEvent.click(segmentedRadio(EN["demo.actions.buttonSizeLabel"], size));
      expect(codeText("Button.tsx").includes(`size="${size}"`)).toBe(size !== "md");
      if (size === "sm") expect(buttonStage().className).toContain("h-9");
      else if (size === "xs") expect(buttonStage().className).toContain("h-8");
      else expect(buttonStage().className).toContain("h-10");
    }
  });

  it('supports icon registry none/save/camera with real icon children JSX and imports (never icon="key")', () => {
    renderButtonDemo();
    expect(Object.keys(BUTTON_DEMO_ICONS).sort()).toEqual(["camera", "save"]);
    expect(BUTTON_DEMO_ICONS.save.componentName).toBe("Save");
    expect(BUTTON_DEMO_ICONS.camera.componentName).toBe("Camera");
    expect(BUTTON_DEMO_ICONS.save.importFrom).toBe("lucide-react");

    fireEvent.click(segmentedRadio(EN["demo.actions.buttonIconLabel"], EN["demo.actions.buttonIconNone"]));
    expect(buttonStage().querySelector("svg")).toBeNull();
    expect(codeText("Button.tsx")).not.toContain("lucide-react");
    expect(codeText("Button.tsx")).not.toContain("<Save");
    expect(codeText("Button.tsx")).not.toContain("<Camera");

    fireEvent.click(segmentedRadio(EN["demo.actions.buttonIconLabel"], EN["demo.actions.buttonIconCamera"]));
    expect(buttonStage().querySelector("svg")).not.toBeNull();
    expect(codeText("Button.tsx")).toContain('import { Camera } from "lucide-react";');
    expect(codeText("Button.tsx")).toContain('<Camera aria-hidden="true" className="size-4" />');
    expect(codeText("Button.tsx")).not.toContain('icon="camera"');

    fireEvent.click(segmentedRadio(EN["demo.actions.buttonIconLabel"], EN["demo.actions.buttonIconSave"]));
    expect(codeText("Button.tsx")).toContain('import { Save } from "lucide-react";');
    expect(codeText("Button.tsx")).toContain('<Save aria-hidden="true" className="size-4" />');
    expect(codeText("Button.tsx")).not.toContain('icon="save"');
    expect(codeText("Button.tsx")).not.toContain("icon=");

    // Verify rendered SVG path matches real lucide Camera vs Save icons (not a wrong icon)
    fireEvent.click(segmentedRadio(EN["demo.actions.buttonIconLabel"], EN["demo.actions.buttonIconCamera"]));
    const camRef = render(<Camera aria-hidden="true" className="size-4" />);
    expect(buttonStage().querySelector("svg")?.innerHTML).toBe(camRef.container.querySelector("svg")?.innerHTML);
    camRef.unmount();
    fireEvent.click(segmentedRadio(EN["demo.actions.buttonIconLabel"], EN["demo.actions.buttonIconSave"]));
    const saveRef = render(<Save aria-hidden="true" className="size-4" />);
    expect(buttonStage().querySelector("svg")?.innerHTML).toBe(saveRef.container.querySelector("svg")?.innerHTML);
    saveRef.unmount();
  });

  it("wires genuine Stage onClick with demo-local ephemeral click count and no feedback when disabled", () => {
    renderButtonDemo();
    const localReset = () => screen.getByRole("button", { name: EN["workbench.reset"] }) as HTMLButtonElement;
    expect(clickReadout().getAttribute("data-click-count")).toBe("0");
    expect(localReset().disabled).toBe(true);

    // Clicking Stage button does NOT dirty model (ephemeral UI state only)
    fireEvent.click(buttonStage());
    expect(clickReadout().getAttribute("data-click-count")).toBe("1");
    expect(localReset().disabled).toBe(true);
    expect(buttonStage().textContent?.trim()).toBe("Save changes");

    // Label edits update last-click label reported
    const labelInput = screen.getByRole("textbox", { name: EN["demo.actions.buttonTextLabel"] }) as HTMLInputElement;
    fireEvent.change(labelInput, { target: { value: "Publish now" } });
    fireEvent.click(buttonStage());
    fireEvent.click(buttonStage());
    expect(clickReadout().getAttribute("data-click-count")).toBe("3");
    expect(clickReadout().getAttribute("data-last-click")).toBe("Publish now");
    expect(clickReadout().textContent).toContain("3");
    expect(clickReadout().textContent).toContain("Publish now");
    expect(localReset().disabled).toBe(false); // label edit DID dirty model

    // Disabled prevents click feedback and emits disabled in snippet
    fireEvent.click(screen.getByRole("switch", { name: EN["button.disabled"] }));
    expect(buttonStage().disabled).toBe(true);
    expect(codeText("Button.tsx")).toContain("\n  disabled\n");
    fireEvent.click(buttonStage());
    fireEvent.click(buttonStage());
    expect(clickReadout().getAttribute("data-click-count")).toBe("3");
    expect(clickReadout().getAttribute("data-last-click")).toBe("Publish now");

    // Re-enable -> clicks work again; local Reset restores model defaults while keeping readout ephemeral
    fireEvent.click(screen.getByRole("switch", { name: EN["button.disabled"] }));
    expect(buttonStage().disabled).toBe(false);
    expect(codeText("Button.tsx")).not.toContain("\n  disabled\n");
    fireEvent.click(buttonStage());
    expect(clickReadout().getAttribute("data-click-count")).toBe("4");

    fireEvent.click(localReset());
    expect(labelInput.value).toBe("Save changes");
    expect(clickReadout().getAttribute("data-click-count")).toBe("4"); // ephemeral readout not model state
    expect(localReset().disabled).toBe(true);

    // Pure mapper callback + disabled guard
    let hits = 0;
    const propsEnabled = toButtonProps({ ...BUTTON_DEFAULTS, disabled: false }, () => {
      hits += 1;
    });
    propsEnabled.onClick?.({} as never);
    expect(hits).toBe(1);
    const propsDisabled = toButtonProps({ ...BUTTON_DEFAULTS, disabled: true }, () => {
      hits += 1;
    });
    propsDisabled.onClick?.({} as never);
    expect(hits).toBe(1); // guard inside onClick also blocks direct invocation when disabled
  });

  it("safely escapes tricky Button labels with and without icons in snippet", () => {
    renderButtonDemo();
    const labelInput = screen.getByRole("textbox", { name: EN["demo.actions.buttonTextLabel"] }) as HTMLInputElement;
    for (const iconLabel of [EN["demo.actions.buttonIconSave"], EN["demo.actions.buttonIconNone"]]) {
      fireEvent.click(segmentedRadio(EN["demo.actions.buttonIconLabel"], iconLabel));
      for (const tricky of ["A {B} <C>", '"save" & more', "  leading and trailing  ", ""]) {
        fireEvent.change(labelInput, { target: { value: tricky } });
        expect(buttonStage().textContent).toBe(
          iconLabel === EN["demo.actions.buttonIconSave"] && tricky !== "" ? ` ${tricky}` : tricky,
        );
        const snippet = codeText("Button.tsx");
        expect(snippet).not.toContain(`onClick="`);
        expect(snippet).toContain("<Button");
      }
    }
  });

  it("keeps concise variant × disabled matrix in gallery covering all 6 variants", () => {
    const { container } = renderButtonDemo();
    const gallery = container.querySelector("[data-workbench-gallery]") as HTMLElement;
    const buttons = [...gallery.querySelectorAll("button")] as HTMLButtonElement[];
    expect(buttons).toHaveLength(12);
    for (const v of ["primary", "outline", "ghost", "danger", "bare", "field"]) {
      expect(buttons.filter((b) => b.textContent === v)).toHaveLength(2);
    }
    expect(buttons.filter((b) => b.disabled)).toHaveLength(6);
  });
});

describe("Badge/Button snippet TypeScript + render parity + negative controls", () => {
  it("TypeScript-checks all representative generated Badge and Button snippets via real tsc", () => {
    const files: Record<string, string> = {};

    // Badge: every 5 tones × 3 variants × sizes/mono samples + tricky text
    let idx = 0;
    for (const tone of ["neutral", "accent", "ok", "danger", "warning"] as const) {
      for (const variant of ["soft", "solid", "outline"] as const) {
        for (const size of ["sm", "xs"] as const) {
          const model: BadgeModel = { text: "Active", tone, variant, size, mono: (idx & 1) === 0 };
          files[`badge-${idx}`] = badgeSnippet({
            model,
            props: toBadgeProps(model),
            patch: () => {},
            reset: () => {},
            invalid: false,
          });
          idx += 1;
        }
      }
    }
    for (const text of ["A {B} <C>", '"q" & \\slash', "  padded  ", "two  spaces", "", "中文内容"]) {
      const model: BadgeModel = { ...BADGE_DEFAULTS, text };
      files[`badge-text-${idx++}`] = badgeSnippet({
        model,
        props: toBadgeProps(model),
        patch: () => {},
        reset: () => {},
        invalid: false,
      });
    }

    // Button: all 6 variants × 3 sizes × 3 icons × disabled both ways (108 representative combinations)
    for (const variant of ["primary", "outline", "ghost", "danger", "bare", "field"] as const) {
      for (const size of ["md", "sm", "xs"] as const) {
        for (const iconKey of ["none", "save", "camera"] as const) {
          for (const disabled of [false, true]) {
            const model: ButtonModel = { label: "Save changes", variant, size, disabled, iconKey };
            files[`button-${idx}`] = buttonSnippet({
              model,
              props: toButtonProps(model),
              patch: () => {},
              reset: () => {},
              invalid: false,
            });
            idx += 1;
          }
        }
      }
    }
    for (const label of ["A {B} <C>", '"quote" & \\', "  padded  ", "", "中文 {标签}"]) {
      for (const iconKey of ["none", "save", "camera"] as const) {
        const model: ButtonModel = { ...BUTTON_DEFAULTS, label, iconKey };
        files[`button-label-${idx}`] = buttonSnippet({
          model,
          props: toButtonProps(model),
          patch: () => {},
          reset: () => {},
          invalid: false,
        });
        idx += 1;
      }
    }

    expect(idx).toBe(5 * 3 * 2 + 6 + 6 * 3 * 3 * 2 + 15); // 45 + 6 + 108 + 15 = 174 files
    const res = runSnippetTsc(files);
    expect(res.output, `tsc must pass on all ${idx} generated snippets`).toBe("");
    expect(res.status).toBe(0);
  }, 60_000);

  it("tsc checker negative controls fail for missing icon import, nonexistent dot prop and invalid callback string", () => {
    const iconModel: ButtonModel = { ...BUTTON_DEFAULTS, iconKey: "save", variant: "primary" };
    const fullButton = buttonSnippet({
      model: iconModel,
      props: toButtonProps(iconModel),
      patch: () => {},
      reset: () => {},
      invalid: false,
    });
    // Strip ONLY the lucide-react import line — JSX still references <Save ... />
    const missingIconImport = fullButton
      .split("\n")
      .filter((l) => !l.includes("lucide-react"))
      .join("\n");
    expect(missingIconImport).toContain("<Save");
    expect(missingIconImport).not.toContain("import { Save }");

    const badDotBadge = [
      'import { Badge } from "@hezhijie0327/zjdesign";',
      "",
      "<Badge",
      '  tone="accent"',
      "  dot",
      ">",
      "  Active",
      "</Badge>",
    ].join("\n");

    const stringOnClick = [
      'import { Button } from "@hezhijie0327/zjdesign";',
      "",
      "<Button",
      '  onClick="not-a-function"',
      ">",
      "  Click",
      "</Button>",
    ].join("\n");

    const res = runSnippetTsc({
      "missing-icon-import": missingIconImport,
      "badge-dot-prop": badDotBadge,
      "string-onclick": stringOnClick,
    });
    expect(res.status).not.toBe(0);
    expect(res.output).toMatch(/missing-icon-import\.tsx.*TS2304.*Cannot find name 'Save'/);
    expect(res.output).toMatch(/badge-dot-prop\.tsx.*TS2322/);
    expect(res.output).toMatch(/Property 'dot' does not exist/);
    expect(res.output).toMatch(/string-onclick\.tsx.*TS2322/);
  }, 60_000);

  it("render-compares evaluated snippets with live Stage DOM byte-for-byte across representative models", async () => {
    // Badge live Stage parity
    for (const model of [
      BADGE_DEFAULTS,
      { text: "A {B} <C>", tone: "neutral", variant: "soft", size: "sm", mono: false } as BadgeModel,
      { text: '"q" & \\slash', tone: "ok", variant: "solid", size: "xs", mono: true } as BadgeModel,
      { text: "  padded  ", tone: "danger", variant: "outline", size: "xs", mono: true } as BadgeModel,
      { text: "", tone: "warning", variant: "outline", size: "sm", mono: false } as BadgeModel,
    ]) {
      const props = toBadgeProps(model);
      const snippet = badgeSnippet({ model, props, patch: () => {}, reset: () => {}, invalid: false });
      const { container } = render(<Badge {...props} />);
      const el = await evaluateSnippet(snippet);
      const out = render(el);
      expect(out.container.innerHTML).toBe(container.innerHTML);
      out.unmount();
    }

    // Button live Stage parity across all variants, sizes, icons, disabled and escaping labels
    for (const variant of ["primary", "outline", "ghost", "danger", "bare", "field"] as const) {
      for (const iconKey of ["none", "save", "camera"] as const) {
        const model: ButtonModel = {
          label: variant === "bare" ? "A {B} <C>" : "Save changes",
          variant,
          size: iconKey === "none" ? "md" : iconKey === "save" ? "sm" : "xs",
          disabled: iconKey === "camera" && variant === "primary",
          iconKey,
        };
        const props = toButtonProps(model);
        const snippet = buttonSnippet({ model, props, patch: () => {}, reset: () => {}, invalid: false });
        const { container } = render(<Button {...props} />);
        const el = await evaluateSnippet(snippet);
        const out = render(el);
        expect(out.container.innerHTML, `parity for ${variant}/${iconKey}`).toBe(container.innerHTML);
        out.unmount();
      }
    }

    // Negative runtime control: missing lucide import in snippet throws ReferenceError on evaluation
    const missing = buttonSnippet({
      model: { ...BUTTON_DEFAULTS, iconKey: "save" },
      props: toButtonProps({ ...BUTTON_DEFAULTS, iconKey: "save" }),
      patch: () => {},
      reset: () => {},
      invalid: false,
    })
      .split("\n")
      .filter((l) => !l.includes("lucide-react"))
      .join("\n");
    await expect(evaluateSnippet(missing)).rejects.toThrow(/Save is not defined/);
  });

  it("negative snippet render test leaves document clean", () => {
    expect(document.querySelectorAll("[data-workbench]")).toHaveLength(0);
  });
});
