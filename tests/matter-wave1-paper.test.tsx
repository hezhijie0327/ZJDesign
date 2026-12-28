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
import { createServer, type Server as HttpServer } from "node:http";
import { createRequire } from "node:module";
import { homedir, tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import * as React from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { compile } from "tailwindcss";
import { transformWithOxc } from "vite";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import {
  PAPER_NOTE_DEFAULTS,
  PaperNoteDemo,
  type PaperNoteModel,
  type PaperNoteTapePreset,
  paperNoteSnippet,
  toPaperNoteProps,
} from "../playground/src/demos/paper.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { GROUPS } from "../playground/src/lib/demos.ts";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { cardTilt, seedHash, Tape, tapePhysics } from "../src/atoms/Tape/Tape.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { PaperSheet } from "../src/elements/PaperSheet/PaperSheet.tsx";
import * as mainBarrel from "../src/index.ts";
import * as matterBarrel from "../src/matter/index.ts";
import { PolaroidCard } from "../src/matter/PolaroidCard/PolaroidCard.tsx";
import { ReceiptCard } from "../src/matter/ReceiptCard/ReceiptCard.tsx";
import * as paperBarrel from "../src/paper/index.ts";
import { type BrowserDisplay, startBrowserDisplay } from "./browserDisplay.ts";
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";
import { spawnTsc } from "./spawnTsc.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const TOKENS_DIR = join(ROOT, "src", "tokens");
const readCss = (name: string) => readFileSync(join(TOKENS_DIR, name), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

function ruleBody(css: string, selector: string, from = 0): string {
  const start = css.indexOf(selector, from);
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

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("zj-design-lang", "en");
});

afterEach(() => {
  cleanup();
  document.documentElement.className = "";
  document.documentElement.removeAttribute("data-motion");
  vi.restoreAllMocks();
});

function hasTiltClass(cls: string): boolean {
  return /(?:^|\s)-?rotate-\[/.test(cls);
}

describe("matter wave 1A: deterministic torque, support physics and paper structure", () => {
  it("tilt='auto' micro-tilts ONLY single-corner support (explicit or seed-implied side), never center/pair/bare", () => {
    const seed = "corner-slip-1";
    const expected = cardTilt(seed);

    for (const corner of ["start", "end", undefined] as const) {
      const { container } = render(<PaperSheet tape={{ corner, seed }} tilt="auto" />);
      const root = container.firstElementChild as HTMLElement;
      expect(root.className).toContain(expected);
      cleanup();

      const pol = render(<PolaroidCard alt="A" seed="fallback" src="/p.webp" tape={{ corner, seed }} tilt="auto" />);
      const proot = pol.container.firstElementChild as HTMLElement;
      expect(proot.className).toContain(expected);
      cleanup();
    }

    const straightCases: React.ReactElement[] = [
      <PaperSheet key="p-bare" tilt="auto" />,
      <PaperSheet key="p-center" tape={{ corner: "center", seed }} tilt="auto" />,
      <PaperSheet
        key="p-pair"
        tapes={[
          { corner: "start", seed: "a" },
          { corner: "end", seed: "b" },
        ]}
        tilt="auto"
      />,
      <PolaroidCard key="c-bare" alt="B" seed="bare-seed" src="/p.webp" tilt="auto" />,
      <PolaroidCard key="c-center" alt="C" src="/p.webp" tape={{ corner: "center", seed }} tilt="auto" />,
      <PolaroidCard
        key="c-pair"
        alt="P"
        src="/p.webp"
        tapes={[
          { corner: "start", seed: "a" },
          { corner: "end", seed: "b" },
        ]}
        tilt="auto"
      />,
    ];
    for (const el of straightCases) {
      const { container } = render(el);
      const root = container.firstElementChild as HTMLElement;
      expect(hasTiltClass(root.className), root.className).toBe(false);
      cleanup();
    }
  });

  it("keeps explicit ccw/cw tilts, tapes-over-tape precedence and static no-lift on PaperSheet", () => {
    const { container, rerender } = render(
      <PaperSheet tilt="ccw" tapes={[{ corner: "center", seed: "t1" }]} tape={{ corner: "start", seed: "ignored" }} />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.classList.contains("-rotate-[0.35deg]")).toBe(true);
    expect(root.className).not.toContain("group-lift");
    expect(root.className).not.toContain("card-lift");
    rerender(
      <PaperSheet
        tilt="auto"
        tapes={[{ corner: "start", seed: "winner" }]}
        tape={{ corner: "center", seed: "loser" }}
      />,
    );
    expect(root.className).toContain(cardTilt("winner"));
    expect(root.querySelectorAll(".paper-tape")).toHaveLength(1);
  });

  it("keeps PaperSheet contour/tape/face separation and blank-over-ruled honesty", () => {
    const { container } = render(
      <PaperSheet blank className="p-5" list ruled tape={{ corner: "start", seed: "s-blank" }} tilt="auto">
        <p>row</p>
      </PaperSheet>,
    );
    const root = container.firstElementChild as HTMLElement;
    const contour = root.querySelector(".paper-contour") as HTMLElement;
    const face = root.querySelector(".paper-note") as HTMLElement;
    const tape = root.querySelector(".paper-tape") as HTMLElement;
    expect(contour).not.toBeNull();
    expect(face.parentElement).toBe(contour);
    expect(tape.parentElement).toBe(root);
    expect(contour.contains(tape)).toBe(false);
    expect(face.classList.contains("paper-note--blank")).toBe(true);
    expect(face.classList.contains("paper-note--ruled")).toBe(false);
    expect(face.className).toContain("divide-y");
    expect(face.className).not.toContain("group-lift");
    expect(root.className).not.toContain("shadow-");
    expect(contour.className).not.toContain("shadow-");
  });

  it("PolaroidCard separates unshaped group-lift wrapper from shaped group-lift-face and leaves card-lift untouched", () => {
    const { container } = render(
      <PolaroidCard alt="Hug" badge={<b>B</b>} src="/hug.webp" tape={{ corner: "start", seed: "pol-1" }}>
        body
      </PolaroidCard>,
    );
    const root = container.firstElementChild as HTMLElement;
    const face = root.querySelector(".group-lift-face") as HTMLElement;
    const tape = root.querySelector(".paper-tape") as HTMLElement;
    expect(root.classList.contains("group-lift")).toBe(true);
    expect(root.className).not.toContain("shadow-");
    expect(root.className).not.toContain("bg-paper");
    expect(face.parentElement).toBe(root);
    expect(tape.parentElement).toBe(root);
    expect(face.classList.contains("shadow-card")).toBe(true);
    expect(face.classList.contains("paper-optics")).toBe(true);
    expect(face.classList.contains("bg-paper")).toBe(true);
    expect(face.className).not.toContain("card-lift");
    expect(face.textContent).toContain("B");

    const paperCss = readCss("paper.css");
    const cardLift = ruleBody(paperCss, "@utility card-lift {");
    expect(cardLift).toContain("transform: translateY(-2px)");
    expect(cardLift).toContain("box-shadow: var(--shadow-pop)");
    expect(cardLift).not.toContain("group-lift");
    const groupLift = ruleBody(paperCss, "@utility group-lift {");
    expect(groupLift).toContain("translate: 0 -2px");
    expect(groupLift).not.toContain("box-shadow");
    expect(groupLift).toContain(":focus-within");
    expect(groupLift).toContain("prefers-reduced-motion: no-preference");
    expect(groupLift).toContain('html:not([data-motion="off"])');
  });

  it("keeps ReceiptCard static on outer .paper-contour + inner sawtooth .paper-receipt with Tape outside mask", () => {
    const bare = render(<ReceiptCard lines={[{ label: "Tea", value: "3" }]} title="Cafe" total="3" />);
    const bareRoot = bare.container.firstElementChild as HTMLElement;
    expect(bareRoot.classList.contains("paper-contour")).toBe(true);
    expect(bareRoot.querySelector(".paper-receipt")?.parentElement).toBe(bareRoot);
    cleanup();

    const taped = render(
      <ReceiptCard
        lines={[{ label: "Tea", value: "3" }]}
        tape={{ corner: "center", seed: "rc-tape" }}
        title="Cafe"
        total="3"
      />,
    );
    const outer = taped.container.firstElementChild as HTMLElement;
    const contour = outer.querySelector(".paper-contour") as HTMLElement;
    const face = outer.querySelector(".paper-receipt") as HTMLElement;
    const tape = outer.querySelector(".paper-tape") as HTMLElement;
    expect(tape.parentElement).toBe(outer);
    expect(contour.contains(tape)).toBe(false);
    expect(face.parentElement).toBe(contour);
    expect(outer.className).not.toContain("group-lift");
    expect(face.className).not.toContain("card-lift");
    expect(outer.className).not.toContain("shadow-");
    expect(contour.className).not.toContain("shadow-");
  });

  it("tapePhysics constants, logical >>> ranges and seed determinism survive SSR renderToString verbatim", async () => {
    const wideSeed = Array.from({ length: 500 }, (_, i) => `hash-${i}`).find((s) => seedHash(s) >= 2 ** 31)!;
    expect(seedHash(wideSeed)).toBeGreaterThanOrEqual(2 ** 31);
    for (const corner of [undefined, "start", "end", "center"] as const) {
      const physics = tapePhysics(wideSeed, corner);
      expect(physics.top).toMatch(/^-[6-9]px$/);
      if (corner !== "center") {
        const sideVal = Number.parseInt(String(physics.insetInlineStart ?? physics.insetInlineEnd), 10);
        expect(sideVal).toBeGreaterThanOrEqual(24);
        expect(sideVal).toBeLessThanOrEqual(40);
      }
      const angle = Number(/rotate\((-?\d+)deg\)/.exec(physics.transform ?? "")?.[1]);
      expect(Math.abs(angle)).toBeGreaterThanOrEqual(4);
      expect(Math.abs(angle)).toBeLessThanOrEqual(7);
    }
    const jsx = (
      <div>
        <PaperSheet tape={{ seed: wideSeed, corner: "start" }} tilt="auto">
          <Tape seed={wideSeed} />
          note
        </PaperSheet>
        <PolaroidCard alt="SSR" src="/p.webp" tape={{ seed: wideSeed }} tilt="auto">
          body
        </PolaroidCard>
      </div>
    );
    const ssr1 = renderToString(jsx);
    const ssr2 = renderToString(jsx);
    expect(ssr1).toBe(ssr2);
    expect(ssr1).toContain(tapePhysics(wideSeed, "start").transform as string);

    const host = document.createElement("div");
    host.innerHTML = ssr1;
    document.body.appendChild(host);
    const tapeBefore = host.querySelector(".paper-tape") as HTMLElement;
    const imgBefore = host.querySelector("img") as HTMLImageElement;
    const cssTextBefore = tapeBefore.style.cssText;
    const recoverable: unknown[] = [];
    let root: ReturnType<typeof hydrateRoot> | undefined;
    await act(async () => {
      root = hydrateRoot(host, jsx, { onRecoverableError: (e) => recoverable.push(e) });
      await new Promise((r) => setTimeout(r, 30));
    });
    expect(recoverable).toEqual([]);
    expect(host.querySelector(".paper-tape")).toBe(tapeBefore);
    expect(host.querySelector("img")).toBe(imgBefore);
    expect(tapeBefore.style.cssText).toBe(cssTextBefore);
    await act(async () => {
      root?.unmount();
    });
    host.remove();
  });

  it("preserves runtime export surface, PaperSheet reference identity and 267/390 inventory", () => {
    expect(mainBarrel.PaperSheet).toBe(paperBarrel.PaperSheet);
    expect(mainBarrel.PolaroidCard).toBe(matterBarrel.PolaroidCard);
    expect(mainBarrel.ReceiptCard).toBe(matterBarrel.ReceiptCard);
    expect(getPublicComponents()).toHaveLength(390);
    expect(getRegistryRoutes()).toHaveLength(267);
    expect(GROUPS.reduce((n, g) => n + g.demos.length, 0)).toBe(267);
    expect(DEMO_COMPONENTS["paper/paper-note"]).toEqual(["PaperSheet"]);
  });
});

function snippetContext(props: ReturnType<typeof toPaperNoteProps>, model = PAPER_NOTE_DEFAULTS) {
  return { model, props, patch: () => {}, reset: () => {}, invalid: false };
}

async function evaluatePaperNoteSnippet(snippet: string): Promise<React.ReactElement> {
  const lines = snippet.split("\n");
  const importLines = lines.filter((l) => l.startsWith("import "));
  const lastImport = lines.reduce((acc, l, i) => (l.startsWith("import ") ? i : acc), -1);
  const body = lines
    .slice(lastImport + 1)
    .join("\n")
    .replace(/^\n+/, "");
  const moduleMap: Record<string, Record<string, unknown>> = {
    "@hezhijie0327/zjdesign": { PaperSheet },
  };
  const bindings: Record<string, unknown> = {};
  for (const line of importLines) {
    const m = /^import \{([^}]+)\} from "([^"]+)";$/.exec(line.trim());
    if (!m) throw new Error(`Unexpected import: ${line}`);
    for (const name of m[1]!
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)) {
      bindings[name] = moduleMap[m[2]!]![name];
    }
  }
  const wrapped = `function __paperExample__() {\n  return (\n${body}\n  );\n}\n`;
  const transformed = await transformWithOxc(wrapped, "paper-note-snippet.tsx", {
    lang: "tsx",
    jsx: { runtime: "classic", pragma: "React.createElement", pragmaFrag: "React.Fragment" },
  });
  const names = Object.keys(bindings);
  const fn = new Function("React", ...names, `"use strict";\n${transformed.code}\nreturn __paperExample__();`);
  return fn(React, ...names.map((n) => bindings[n])) as React.ReactElement;
}

describe("matter wave 1A: PaperNote Workbench model, snippets and live truthfulness", () => {
  const PRESETS: PaperNoteTapePreset[] = ["none", "start", "center", "end", "pair"];

  it("toPaperNoteProps normalizes blank>ruled, derives deterministic tape/tapes and is total on empty seed", () => {
    for (const tapePreset of PRESETS) {
      const props = toPaperNoteProps({ ...PAPER_NOTE_DEFAULTS, tapePreset, seed: "  keep exact  " });
      expect(props.tilt).toBe(PAPER_NOTE_DEFAULTS.tilt);
      if (tapePreset === "none") {
        expect(props.tape).toBeUndefined();
        expect(props.tapes).toBeUndefined();
      } else if (tapePreset === "pair") {
        expect(props.tape).toBeUndefined();
        expect(props.tapes).toEqual([
          { corner: "start", className: "w-20", seed: "  keep exact  -start" },
          { corner: "end", className: "w-20", seed: "  keep exact  -end" },
        ]);
      } else {
        expect(props.tape).toEqual({ corner: tapePreset, className: "w-20", seed: "  keep exact  " });
        expect(props.tapes).toBeUndefined();
      }
    }
    expect(toPaperNoteProps({ ...PAPER_NOTE_DEFAULTS, ruled: true, blank: true })).toMatchObject({
      ruled: false,
      blank: true,
    });
    expect(toPaperNoteProps({ ...PAPER_NOTE_DEFAULTS, seed: "" }).tape?.seed).toBe("demo-note");
  });

  it("paperNoteSnippet depends only on resolved props, omits component defaults, escapes content and is deterministic", () => {
    const defSnippet = paperNoteSnippet(snippetContext(toPaperNoteProps(PAPER_NOTE_DEFAULTS)));
    expect(defSnippet).toBe(paperNoteSnippet(snippetContext(toPaperNoteProps(PAPER_NOTE_DEFAULTS))));
    expect(defSnippet).not.toContain("tilt=");
    expect(defSnippet).not.toMatch(/\n\s+ruled\b/);
    expect(defSnippet).not.toContain("blank");
    expect(defSnippet).not.toContain("list");
    expect(defSnippet).toContain('className="p-5"');

    const tricky = '  Note "A" & <b>{raw}</b>  ';
    const model: PaperNoteModel = {
      tilt: "auto",
      tapePreset: "pair",
      seed: 'seed "q" & \\slash',
      ruled: true,
      blank: true,
      list: true,
      title: tricky,
      meta: "<em>meta</em>",
    };
    const props = toPaperNoteProps(model);
    const snippet = paperNoteSnippet(snippetContext(props, model));
    const otherModel: PaperNoteModel = { ...model, title: "different model ignored by snippet" };
    expect(paperNoteSnippet(snippetContext(props, otherModel))).toBe(snippet);
    expect(snippet).not.toMatch(/\n\s+ruled\b/);
    expect(snippet).toContain("\n  blank\n");
    expect(snippet).toContain("\n  list\n");
    expect(snippet).toContain("tapes={[");

    const repeat = paperNoteSnippet(snippetContext(toPaperNoteProps(model), model));
    expect(repeat).toBe(snippet);
  });

  it("renders evaluated snippets with exact DOM innerHTML parity across the support/tilt/content matrix", async () => {
    const tilts: PaperNoteModel["tilt"][] = ["none", "ccw", "cw", "auto"];
    let idx = 0;
    for (const tapePreset of PRESETS) {
      for (const tilt of tilts) {
        const blank = idx % 3 === 0;
        const model: PaperNoteModel = {
          tilt,
          tapePreset,
          seed: idx % 7 === 0 ? "" : `seed-${tapePreset}-${tilt}-${idx}`,
          ruled: idx % 2 === 0,
          blank,
          list: idx % 2 === 1,
          title: idx % 5 === 0 ? 'A "quote" & {brace} <tag>' : `Note ${idx}`,
          meta: idx % 4 === 0 ? "" : `meta & ${idx}`,
        };
        const props = toPaperNoteProps(model);
        const snippet = paperNoteSnippet(snippetContext(props, model));
        const fromSnippet = render(await evaluatePaperNoteSnippet(snippet));
        const reference = render(<PaperSheet {...props} />);
        expect(fromSnippet.container.innerHTML, `snippet parity #${idx}`).toBe(reference.container.innerHTML);
        fromSnippet.unmount();
        reference.unmount();
        idx++;
      }
    }
    const bareModel: PaperNoteModel = {
      ...PAPER_NOTE_DEFAULTS,
      tapePreset: "none",
      title: "",
      meta: "",
      list: false,
    };
    const bareProps = toPaperNoteProps(bareModel);
    const fromBare = render(await evaluatePaperNoteSnippet(paperNoteSnippet(snippetContext(bareProps, bareModel))));
    const bareRef = render(<PaperSheet {...bareProps} />);
    expect(fromBare.container.innerHTML).toBe(bareRef.container.innerHTML);
  });

  it("TypeScript-checks generated PaperNote snippets across the full model matrix", () => {
    const cases: string[] = [];
    for (const tapePreset of PRESETS) {
      for (const tilt of ["none", "ccw", "cw", "auto"] as const) {
        for (const [blank, list] of [
          [false, false],
          [true, false],
          [false, true],
          [true, true],
        ] as const) {
          const model: PaperNoteModel = {
            ...PAPER_NOTE_DEFAULTS,
            tilt,
            tapePreset,
            blank,
            list,
            ruled: true,
            seed: `tsc-${tapePreset}-${tilt}`,
            title: `T & {${tapePreset}} "q"`,
            meta: "",
          };
          const snippet = paperNoteSnippet(snippetContext(toPaperNoteProps(model), model));
          const lines = snippet.split("\n");
          const lastImport = lines.reduce((acc, l, i) => (l.startsWith("import ") ? i : acc), -1);
          cases.push(
            lines
              .slice(lastImport + 1)
              .join("\n")
              .replace(/^\n+/, ""),
          );
        }
      }
    }
    const dir = mkdtempSync(join(tmpdir(), "zj-paper-snippets-"));
    try {
      symlinkSync(join(ROOT, "node_modules"), join(dir, "node_modules"), "junction");
      writeFileSync(
        join(dir, "shim.ts"),
        `export { PaperSheet } from "${join(ROOT, "src/elements/PaperSheet/PaperSheet.tsx").replaceAll("\\", "/")}";\n`,
      );
      mkdirSync(join(dir, "cases"), { recursive: true });
      cases.forEach((jsx, i) => {
        writeFileSync(
          join(dir, "cases", `case-${i}.tsx`),
          `import { PaperSheet } from "@hezhijie0327/zjdesign";\n\nexport function Case${i}() {\n  return (\n${jsx}\n  );\n}\n`,
        );
      });
      writeFileSync(
        join(dir, "tsconfig.json"),
        JSON.stringify({
          extends: join(ROOT, "tsconfig.json"),
          compilerOptions: { paths: { "@hezhijie0327/zjdesign": ["./shim.ts"] }, noEmit: true },
          include: ["./cases/*.tsx"],
        }),
      );
      const r = spawnTsc(["-p", join(dir, "tsconfig.json"), "--pretty", "false"], {
        encoding: "utf8",
      });
      expect(`${r.stdout ?? ""}${r.stderr ?? ""}`).toBe("");
      expect(r.status).toBe(0);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }, 60_000);

  it("mounts PaperNote Workbench live outside chrome with honest blank/ruled coupling, torque, seed and Reset", () => {
    const { container } = render(
      <I18nProvider>
        <MotionProvider enabled>
          <PaperNoteDemo />
        </MotionProvider>
      </I18nProvider>,
    );
    expect(container.querySelector("[data-workbench]")).not.toBeNull();
    const stage = container.querySelector("[data-workbench-stage]") as HTMLElement;
    const stageNote = () => stage.querySelector("[data-paper-note-stage]") as HTMLElement;
    const face = () => stage.querySelector(".paper-note") as HTMLElement;
    const faceRoot = () => stageNote().firstElementChild as HTMLElement;
    const codeBox = screen.getByText("PaperSheet.tsx").closest("[data-workbench-chrome]") as HTMLElement;
    const code = () => codeBox.querySelector("pre")?.textContent ?? "";

    expect(face()).not.toBeNull();
    expect(stageNote().closest("[data-workbench-chrome]")).toBeNull();
    expect(faceRoot().querySelectorAll(".paper-tape")).toHaveLength(1);

    const ruledSwitch = screen.getByRole("switch", { name: EN["demo.paper.noteRuledField"] });
    const blankSwitch = screen.getByRole("switch", { name: EN["demo.paper.noteBlankField"] });
    fireEvent.click(ruledSwitch);
    expect(face().classList.contains("paper-note--ruled")).toBe(true);
    expect(code()).toContain("\n  ruled\n");

    fireEvent.click(blankSwitch);
    expect((screen.getByRole("switch", { name: EN["demo.paper.noteRuledField"] }) as HTMLButtonElement).disabled).toBe(
      true,
    );
    expect(screen.getByRole("switch", { name: EN["demo.paper.noteRuledField"] }).getAttribute("aria-checked")).toBe(
      "false",
    );
    expect(face().classList.contains("paper-note--blank")).toBe(true);
    expect(face().classList.contains("paper-note--ruled")).toBe(false);
    expect(code()).not.toMatch(/\n\s+ruled\b/);

    fireEvent.click(blankSwitch);
    expect((screen.getByRole("switch", { name: EN["demo.paper.noteRuledField"] }) as HTMLButtonElement).disabled).toBe(
      false,
    );

    const tiltGroup = screen.getByRole("radiogroup", { name: EN["demo.paper.noteTiltField"] });
    fireEvent.click(within(tiltGroup).getByRole("radio", { name: "auto" }));
    const tapeGroup = screen.getByRole("radiogroup", { name: EN["demo.paper.noteTapeField"] });

    fireEvent.click(within(tapeGroup).getByRole("radio", { name: EN["demo.paper.noteTapeCenter"] }));
    expect(hasTiltClass(faceRoot().className)).toBe(false);
    expect(faceRoot().querySelectorAll(".paper-tape")).toHaveLength(1);

    fireEvent.click(within(tapeGroup).getByRole("radio", { name: EN["demo.paper.noteTapeStart"] }));
    expect(faceRoot().className).toContain(cardTilt(PAPER_NOTE_DEFAULTS.seed));

    fireEvent.click(within(tapeGroup).getByRole("radio", { name: EN["demo.paper.noteTapePair"] }));
    expect(faceRoot().querySelectorAll(".paper-tape")).toHaveLength(2);
    expect(hasTiltClass(faceRoot().className)).toBe(false);

    fireEvent.click(within(tapeGroup).getByRole("radio", { name: EN["demo.paper.noteTapeNone"] }));
    expect(faceRoot().querySelectorAll(".paper-tape")).toHaveLength(0);
    expect(hasTiltClass(faceRoot().className)).toBe(false);

    fireEvent.click(within(tapeGroup).getByRole("radio", { name: EN["demo.paper.noteTapeStart"] }));
    const seedInput = screen.getByRole("textbox", { name: EN["demo.paper.noteSeedField"] });
    fireEvent.change(seedInput, { target: { value: "typed-seed-42" } });
    const tape = faceRoot().querySelector(".paper-tape") as HTMLElement;
    expect(tape.style.transform).toBe(tapePhysics("typed-seed-42", "start").transform);
    expect(code()).toContain('seed: "typed-seed-42"');

    fireEvent.change(seedInput, { target: { value: "" } });
    expect(container.querySelector('[data-workbench-stage-error="validation"]')).not.toBeNull();
    expect(stage.querySelector(".paper-note")).toBeNull();
    expect(code()).toContain('seed: "demo-note"');

    fireEvent.click(screen.getByRole("button", { name: EN["workbench.reset"] }));
    expect(container.querySelector('[data-workbench-stage-error="validation"]')).toBeNull();
    expect(code()).toBe(paperNoteSnippet(snippetContext(toPaperNoteProps(PAPER_NOTE_DEFAULTS), PAPER_NOTE_DEFAULTS)));
  });

  it("static PaperSheet gallery cases mount under data-workbench-gallery and live coverage route stays unique", () => {
    const { container } = render(
      <I18nProvider>
        <PaperNoteDemo />
      </I18nProvider>,
    );
    const gallery = container.querySelector("[data-workbench-gallery]") as HTMLElement;
    expect(gallery).not.toBeNull();
    expect(gallery.querySelectorAll("[data-paper-support]")).toHaveLength(4);
    expect(gallery.querySelectorAll(".paper-note")).toHaveLength(4);
    const getComponentRoutes = (token: string) =>
      Object.entries(DEMO_COMPONENTS)
        .filter(([, tokens]) => tokens.includes(token))
        .map(([route]) => route);
    expect(getComponentRoutes("PaperSheet")).toEqual(["paper/paper-note"]);
  });
});

/* ── Real-browser verification in Chrome (React 19 IIFE harness, real CSS & pixels) ── */

interface CdpLike {
  send(method: string, params?: Record<string, unknown>): Promise<unknown>;
  detach(): Promise<void>;
}

interface PageLike {
  setViewport(opts: {
    width: number;
    height: number;
    deviceScaleFactor?: number;
    isMobile?: boolean;
    hasTouch?: boolean;
  }): Promise<void>;
  emulateMediaFeatures(features: Array<{ name: string; value: string }>): Promise<void>;
  emulateMediaType(type: string): Promise<void>;
  goto(url: string, opts?: { waitUntil?: string }): Promise<unknown>;
  close(): Promise<void>;
  evaluate<R, A extends unknown[]>(fn: string | ((...args: A) => R | Promise<R>), ...args: A): Promise<R>;
  screenshot(opts?: {
    encoding?: string;
    path?: string;
    clip?: { x: number; y: number; width: number; height: number };
  }): Promise<unknown>;
  focus(selector: string): Promise<void>;
  mouse: { move(x: number, y: number, opts?: { steps?: number }): Promise<void> };
  waitForFunction(
    fn: string | ((...args: never[]) => unknown),
    opts?: { timeout?: number },
    ...args: unknown[]
  ): Promise<unknown>;
  touchscreen: { tap(x: number, y: number): Promise<void> };
  createCDPSession(): Promise<CdpLike>;
  on(event: string, cb: (...args: unknown[]) => void): void;
}

interface BrowserLike {
  newPage(): Promise<PageLike>;
  close(): Promise<void>;
}

function findBrowserExecutable(): string | null {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;

  const cacheRoot = join(homedir(), "Library", "Caches", "ms-playwright");
  if (existsSync(cacheRoot)) {
    for (const entry of readdirSync(cacheRoot)
      .filter((n) => n.startsWith("chromium_headless_shell-"))
      .sort()
      .reverse()) {
      const base = join(cacheRoot, entry);
      if (!existsSync(base)) continue;
      for (const sub of readdirSync(base)) {
        for (const rel of [
          "chrome-headless-shell",
          `chrome-headless-shell-mac-arm64/chrome-headless-shell`,
          "chrome-linux/headless_shell",
        ]) {
          const p = join(base, sub, rel);
          if (existsSync(p)) return p;
        }
      }
    }
  }

  const candidates = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ];
  for (const p of candidates) if (existsSync(p)) return p;

  if (existsSync(cacheRoot)) {
    for (const entry of readdirSync(cacheRoot)
      .filter((n) => n.startsWith("chromium-"))
      .sort()
      .reverse()) {
      const base = join(cacheRoot, entry);
      if (!existsSync(base)) continue;
      for (const sub of readdirSync(base)) {
        for (const rel of [
          "Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing",
          "Chromium.app/Contents/MacOS/Chromium",
          "chrome-linux/chrome",
          "chrome-linux64/chrome",
        ]) {
          const p = join(base, sub, rel);
          if (existsSync(p)) return p;
        }
      }
    }
  }
  return null;
}

const browserPath = findBrowserExecutable();
const EVIDENCE_DIR = process.env.MATTER_EVIDENCE_DIR;

let sharedBrowser: BrowserLike | null = null;
let browserDisplay: BrowserDisplay | null = null;
let httpServer: HttpServer | null = null;
let harnessUrl = "";
let jsBundle = "";

beforeAll(async () => {
  if (!browserPath) return;
  const rootRequire = createRequire(join(ROOT, "package.json"));
  const compiler = await compile('@import "tailwindcss";\n@import "./src/tokens/index.css";\n', {
    base: ROOT,
    loadStylesheet: async (id, base) => {
      let p: string;
      if (id === "tailwindcss") p = rootRequire.resolve("tailwindcss/index.css");
      else if (id.startsWith("tailwindcss/")) p = rootRequire.resolve(id);
      else p = resolve(base, id);
      return { path: p, content: readFileSync(p, "utf8"), base: dirname(p) };
    },
  });
  const fromVite = createRequire(rootRequire.resolve("@tailwindcss/vite"));
  const { Scanner } = fromVite("@tailwindcss/oxide") as {
    Scanner: new (opts: {
      sources: Array<{ base: string; pattern: string; negated: boolean }>;
    }) => { scan(): string[] };
  };
  const scanner = new Scanner({
    sources: [
      { base: ROOT, pattern: "src", negated: false },
      { base: ROOT, pattern: "playground/src", negated: false },
    ],
  });
  const cssBundle = compiler.build(scanner.scan());

  const cacheDir = join(ROOT, "node_modules/.cache/zj-matter-a-bundle");
  mkdirSync(cacheDir, { recursive: true });
  const entryPath = join(cacheDir, "entry.tsx");
  writeFileSync(
    entryPath,
    `
import React from "react";
import { createRoot, type Root } from "react-dom/client";
import { PaperSheet } from "${join(ROOT, "src/elements/PaperSheet/PaperSheet.tsx").replaceAll("\\", "/")}";
import { PolaroidCard } from "${join(ROOT, "src/matter/PolaroidCard/PolaroidCard.tsx").replaceAll("\\", "/")}";
import { ReceiptCard } from "${join(ROOT, "src/matter/ReceiptCard/ReceiptCard.tsx").replaceAll("\\", "/")}";

let root: Root | null = null;

function App() {
  const lines = [
    ["Alpha stock", "12.00"],
    ["Matte wash", "4.00"],
    ["Tape roll", "2.00"],
  ];
  return (
    <div style={{ width: "100%", padding: "40px 0", boxSizing: "border-box" }}>
      <section id="paper-section" style={{ width: 300, margin: "0 auto", display: "grid", gap: 44 }}>
        <div data-case="note-plain">
          <PaperSheet className="p-5" tape={{ corner: "start", seed: "note-plain" }} tilt="none">
            <p style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>Plain static note</p>
            <p style={{ fontSize: 12, marginTop: 6 }}>Straight cotton, start tape, no hover lift.</p>
          </PaperSheet>
        </div>
        <div data-case="note-ruled">
          <PaperSheet className="p-5" list ruled tape={{ corner: "start", seed: "note-ruled" }} tilt="auto">
            <p style={{ padding: "4px 8px", fontSize: 15, margin: 0 }}>Ruled list</p>
            <p style={{ padding: "4px 8px", fontSize: 13, margin: 0 }}>First ruled row on cotton paper</p>
            <p style={{ padding: "4px 8px", fontSize: 13, margin: 0 }}>Second ruled row on cotton paper</p>
          </PaperSheet>
        </div>
        <div data-case="note-center">
          <PaperSheet className="p-5" tape={{ corner: "center", seed: "note-center" }} tilt="auto">
            <p style={{ fontSize: 15, margin: 0 }}>Top-center tape auto stays straight</p>
          </PaperSheet>
        </div>
        <div data-case="note-blank">
          <PaperSheet blank className="p-5" ruled tape={{ corner: "end", seed: "note-blank" }} tilt="auto">
            <p style={{ fontSize: 15, margin: 0 }}>Blank cotton wins over ruled</p>
          </PaperSheet>
        </div>
        <figure id="photo-probe-wrap" style={{ margin: 0 }}>
          <div className="photo-frame">
            <img alt="Photo mat" src="/media/paper-photo.webp" style={{ height: 150 }} />
            <figcaption style={{ textAlign: "center", fontSize: 11 }}>photo-frame · matte</figcaption>
          </div>
        </figure>
        <div data-case="receipt-bare">
          <ReceiptCard
            className="w-full"
            lines={lines.map(([label, value]) => ({ label, value }))}
            title="PAPER MILL"
            total="18.00"
            totalLabel="TOTAL"
          />
        </div>
        <div data-case="receipt-taped">
          <ReceiptCard
            className="w-full"
            lines={lines.map(([label, value]) => ({ label, value }))}
            meta="2026-12-27 · NO. 027"
            tape={{ corner: "center", seed: "receipt-top" }}
            title="TAPE RECEIPT"
            total="24.00"
            totalLabel="TOTAL"
          />
        </div>
      </section>

      <section id="clean-probes" style={{ margin: "56px auto", width: 280, display: "grid", gap: 40 }}>
        <div id="probe-plain" className="paper-note" style={{ width: 280, height: 180 }} />
        <div id="probe-blank" className="paper-note paper-note--blank" style={{ width: 280, height: 180 }} />
        <div id="probe-ruled" className="paper-note paper-note--ruled" style={{ width: 280, height: 180 }} />
        <div style={{ position: "relative", width: 280, height: 180 }}>
          <div id="probe-receipt" className="paper-receipt" style={{ width: 280, height: 180 }} />
        </div>
        <div id="probe-photo" className="photo-frame" style={{ width: 280, height: 180 }} />
        <div id="probe-card" className="paper-optics bg-paper" style={{ width: 280, height: 180 }} />
      </section>

      <section id="polaroid-section" style={{ width: 300, margin: "0 auto", display: "grid", gap: 48 }}>
        <div data-case="pol-corner">
          <PolaroidCard
            alt="Corner polaroid"
            badge={<span style={{ display: "block", background: "var(--paper)", padding: "2px 6px", fontSize: 11 }}>Fresh</span>}
            badgeEnd={<span style={{ display: "block", background: "var(--paper)", padding: "2px 6px", fontSize: 11 }}>×3</span>}
            src="/media/paper-photo.webp"
            tape={{ corner: "start", seed: "pol-corner-seed" }}
            tilt="auto"
          >
            <div id="pol-body-text" style={{ fontSize: 13, fontWeight: 600 }}>Corner print body</div>
            <label style={{ display: "block", fontSize: 12, marginTop: 8 }}>
              Caption
              <input id="pol-input" placeholder="Type caption" style={{ display: "block", width: "100%", marginTop: 4, fontSize: 12 }} type="text" />
            </label>
          </PolaroidCard>
        </div>
        <div data-case="pol-center">
          <PolaroidCard alt="Center polaroid" src="/media/paper-photo.webp" tape={{ corner: "center", seed: "pol-center-seed" }} tilt="auto">
            <div style={{ fontSize: 13 }}>Center support stays straight</div>
          </PolaroidCard>
        </div>
        <div data-case="pol-pair">
          <PolaroidCard
            alt="Pair polaroid"
            src="/media/paper-photo.webp"
            tapes={[
              { corner: "start", seed: "pol-pair-a" },
              { corner: "end", seed: "pol-pair-b" },
            ]}
            tilt="auto"
          >
            <div style={{ fontSize: 13 }}>Pair support balances torque</div>
          </PolaroidCard>
        </div>
        <div data-case="pol-bare">
          <PolaroidCard alt="Bare polaroid" seed="pol-bare-seed" src="/media/paper-photo.webp" tilt="auto">
            <div style={{ fontSize: 13 }}>Bare print under auto stays straight</div>
          </PolaroidCard>
        </div>
      </section>
      <div style={{ height: 160 }} />
    </div>
  );
}

(window as unknown as Record<string, unknown>).__mountPaperHarness = async (el: HTMLElement) => {
  if (root) root.unmount();
  root = createRoot(el);
  root.render(<App />);
};
`,
  );

  const { build } = await import(pathToFileURL(rootRequire.resolve("vite")).href);
  let out: Array<{ output: Array<{ type: string; code?: string }> }>;
  try {
    out = (await build({
      configFile: false,
      logLevel: "silent",
      root: ROOT,
      define: { "process.env.NODE_ENV": JSON.stringify("development") },
      build: { write: false, lib: { entry: entryPath, formats: ["iife"], name: "PaperHarness" } },
    })) as Array<{ output: Array<{ type: string; code?: string }> }>;
  } finally {
    rmSync(cacheDir, { recursive: true, force: true });
  }
  jsBundle = out[0]!.output.find((o) => o.type === "chunk")?.code ?? "";
  if (!jsBundle) throw new Error("empty paper harness bundle");

  const photoBytes = readFileSync(join(ROOT, "playground/public/media/paper-photo.webp"));
  httpServer = createServer((req, res) => {
    if (req.url?.startsWith("/media/paper-photo.webp")) {
      res.writeHead(200, {
        "Content-Type": "image/webp",
        "Content-Length": photoBytes.byteLength,
        "Cache-Control": "public, max-age=3600",
      });
      res.end(photoBytes);
      return;
    }
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(
      `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${cssBundle}\nhtml{transition:none!important}</style></head><body style="margin:0;background:var(--bg);color:var(--ink)"><div id="root"></div></body></html>`,
    );
  });
  await new Promise<void>((r) => httpServer!.listen(0, "127.0.0.1", () => r()));
  const addr = httpServer.address();
  harnessUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}/`;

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
}, 120_000);

afterAll(async () => {
  if (sharedBrowser) await sharedBrowser.close();
  if (browserDisplay) await browserDisplay.stop();
  if (httpServer) await new Promise<void>((r) => httpServer!.close(() => r()));
}, 30_000);

type Tier = "light" | "dark" | "black";

async function mountPaperPage(opts: {
  width: number;
  height?: number;
  tier?: Tier;
  reducedMotion?: "reduce" | "no-preference";
  touch?: boolean;
}): Promise<{ page: PageLike; errors: string[] }> {
  const page = await sharedBrowser!.newPage();
  const errors: string[] = [];
  page.on("pageerror", (err: unknown) => errors.push(String(err)));
  await page.setViewport({
    width: opts.width,
    height: opts.height ?? (opts.width < 500 ? 844 : 960),
    deviceScaleFactor: 1,
    isMobile: Boolean(opts.touch),
    hasTouch: Boolean(opts.touch),
  });
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: opts.reducedMotion ?? "no-preference" }]);
  await page.goto(harnessUrl, { waitUntil: "load" });
  if (opts.tier === "dark") {
    await page.evaluate(() => {
      document.documentElement.classList.add("dark");
    });
  } else if (opts.tier === "black") {
    await page.evaluate(() => {
      document.documentElement.classList.add("dark", "black");
    });
  }
  if (opts.touch) {
    const cdp = await page.createCDPSession();
    await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
    await page.setViewport({
      width: opts.width,
      height: opts.height ?? 844,
      deviceScaleFactor: 1,
      isMobile: true,
      hasTouch: true,
    });
    // Keep cdp session attached: detaching clears session-scoped emulation overrides.
    const coarse = await page.evaluate(() => ({
      fine: matchMedia("(hover: hover) and (pointer: fine)").matches,
      coarse: matchMedia("(pointer: coarse)").matches,
    }));
    if (coarse.fine || !coarse.coarse)
      throw new Error(`Touch coarse media emulation failed: ${JSON.stringify(coarse)}`);
  }
  await page.evaluate((code) => {
    const s = document.createElement("script");
    s.textContent = code as string;
    document.head.appendChild(s);
  }, jsBundle);
  await page.evaluate(async () => {
    await (window as unknown as { __mountPaperHarness(el: HTMLElement): Promise<void> }).__mountPaperHarness(
      document.getElementById("root") as HTMLElement,
    );
  });
  await page.evaluate(async () => {
    // Lazy offscreen images decode on scroll; never block mount on them (and bound slow decodes).
    await Promise.race([
      Promise.all(
        Array.from(document.images).map((img) =>
          img.loading === "lazy" || img.complete ? null : img.decode().catch(() => null),
        ),
      ),
      new Promise<void>((r) => setTimeout(r, 3000)),
    ]);
    await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
  });
  return { page, errors };
}

async function scrollCaseCentered(page: PageLike, selector: string): Promise<{ x: number; y: number }> {
  return page.evaluate((sel) => {
    const el = document.querySelector(sel as string) as HTMLElement;
    const initial = el.getBoundingClientRect();
    const targetTop = window.scrollY + initial.top - Math.max(24, (window.innerHeight - initial.height) / 2);
    window.scrollTo({ top: Math.max(0, targetTop), left: 0, behavior: "instant" });
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + Math.min(r.height / 2, 60) };
  }, selector);
}

describe("matter wave 1A: real-browser matte field, whole-assembly lift and support gates", () => {
  it.skipIf(!browserPath)(
    "matte --paper-optical-layers reach note/ruled/blank/receipt/photo-frame with clean dark/black RGB and static silhouettes (1440/390 × light/dark/black)",
    async () => {
      const expectedPaper: Record<Tier, string> = {
        light: "rgb(255, 254, 251)",
        dark: "rgb(39, 35, 27)",
        black: "rgb(22, 19, 14)",
      };
      const metrics: Record<string, unknown> = {};

      for (const width of [1440, 390]) {
        for (const tier of ["light", "dark", "black"] as const) {
          const { page, errors } = await mountPaperPage({ width, tier });
          try {
            const key = `${tier}@${width}`;
            const probe = await page.evaluate(() => {
              const cs = (sel: string) => getComputedStyle(document.querySelector(sel) as HTMLElement);
              const bgPlain = cs("#probe-plain").backgroundImage;
              const bgBlank = cs("#probe-blank").backgroundImage;
              const bgReceipt = cs("#probe-receipt").backgroundImage;
              const bgPhoto = cs("#probe-photo").backgroundImage;
              const bgCard = cs("#probe-card").backgroundImage;
              const bgRuled = cs("#probe-ruled").backgroundImage;
              const noteFace = document.querySelector('[data-case="note-plain"] .paper-note') as HTMLElement;
              const noteContour = document.querySelector('[data-case="note-plain"] .paper-contour') as HTMLElement;
              const receiptFace = document.querySelector('[data-case="receipt-taped"] .paper-receipt') as HTMLElement;
              const receiptContour = document.querySelector(
                '[data-case="receipt-taped"] .paper-contour',
              ) as HTMLElement;
              const receiptTape = document.querySelector('[data-case="receipt-taped"] .paper-tape') as HTMLElement;
              const noteBlankFace = document.querySelector('[data-case="note-blank"] .paper-note') as HTMLElement;
              const noteCenterRoot = (document.querySelector('[data-case="note-center"] .paper-note') as HTMLElement)
                .parentElement!.parentElement as HTMLElement;
              const noteRuledRoot = (document.querySelector('[data-case="note-ruled"] .paper-note') as HTMLElement)
                .parentElement!.parentElement as HTMLElement;

              return {
                bgPlain,
                bgMatches: {
                  blank: bgBlank === bgPlain,
                  receipt: bgReceipt === bgPlain,
                  photo: bgPhoto === bgPlain,
                  card: bgCard === bgPlain,
                  ruledTail: bgRuled.includes(bgPlain) && bgRuled.startsWith("repeating-linear-gradient"),
                },
                bgColor: getComputedStyle(noteFace).backgroundColor,
                plainBgColor: getComputedStyle(document.querySelector("#probe-plain")!).backgroundColor,
                clipPath: cs(".paper-note").clipPath || getComputedStyle(noteFace).clipPath,
                noteFilter: getComputedStyle(noteFace).filter,
                noteContourFilter: getComputedStyle(noteContour).filter,
                noteContourShadowClass: noteContour.className.includes("shadow-"),
                noteRootClasses: noteFace.parentElement!.parentElement!.className,
                receiptMask:
                  getComputedStyle(receiptFace).getPropertyValue("mask-image") ||
                  getComputedStyle(receiptFace).getPropertyValue("-webkit-mask-image"),
                receiptFilter: getComputedStyle(receiptFace).filter,
                receiptContourFilter: getComputedStyle(receiptContour).filter,
                receiptTapeOutsideContour: !receiptContour.contains(receiptTape),
                noteBlankRuledClass: noteBlankFace.classList.contains("paper-note--ruled"),
                noteBlankClass: noteBlankFace.classList.contains("paper-note--blank"),
                noteCenterRotate: getComputedStyle(noteCenterRoot).rotate,
                noteRuledRotate: getComputedStyle(noteRuledRoot).rotate,
                overflowX: document.documentElement.scrollWidth > window.innerWidth,
              };
            });

            expect(probe.bgMatches, `${key} optical field identity`).toEqual({
              blank: true,
              receipt: true,
              photo: true,
              card: true,
              ruledTail: true,
            });
            expect(probe.plainBgColor).toBe(expectedPaper[tier]);
            expect(probe.bgColor).toBe(expectedPaper[tier]);
            expect(probe.clipPath).toContain("polygon(");
            expect(probe.noteFilter).toBe("none");
            expect(probe.noteContourFilter).toContain("drop-shadow(");
            expect(probe.noteContourShadowClass).toBe(false);
            expect(probe.noteRootClasses).not.toContain("group-lift");
            expect(probe.noteRootClasses).not.toContain("card-lift");
            expect(probe.receiptMask).toContain("conic-gradient");
            expect(probe.receiptFilter).toBe("none");
            expect(probe.receiptContourFilter).toContain("drop-shadow(");
            expect(probe.receiptTapeOutsideContour).toBe(true);
            expect(probe.noteBlankRuledClass).toBe(false);
            expect(probe.noteBlankClass).toBe(true);
            expect(probe.noteCenterRotate).toBe("none");
            expect(["-0.35deg", "0.45deg"]).toContain(probe.noteRuledRotate);
            expect(probe.overflowX).toBe(false);

            // Static PaperSheet and ReceiptCard never lift on hover (fine pointer).
            const notePt = await scrollCaseCentered(page, '[data-case="note-plain"] .paper-note');
            const noteBefore = await page.evaluate(() => {
              const el = document.querySelector('[data-case="note-plain"] .paper-note')!;
              return { y: el.getBoundingClientRect().y, bg: getComputedStyle(el).backgroundImage };
            });
            await page.mouse.move(notePt.x, notePt.y);
            await new Promise((r) => setTimeout(r, 300));
            const noteAfter = await page.evaluate(() => {
              const el = document.querySelector('[data-case="note-plain"] .paper-note')!;
              const root = el.parentElement!.parentElement as HTMLElement;
              return {
                y: el.getBoundingClientRect().y,
                bg: getComputedStyle(el).backgroundImage,
                translate: getComputedStyle(root).translate,
              };
            });
            expect(noteAfter.y).toBeCloseTo(noteBefore.y, 2);
            expect(noteAfter.translate).toBe("none");
            expect(noteAfter.bg).toBe(noteBefore.bg);

            const rcPt = await scrollCaseCentered(page, '[data-case="receipt-taped"] .paper-receipt');
            const rcBefore = await page.evaluate(() => {
              const el = document.querySelector('[data-case="receipt-taped"] .paper-contour') as HTMLElement;
              const face = el.querySelector(".paper-receipt") as HTMLElement;
              return {
                y: el.getBoundingClientRect().y,
                filter: getComputedStyle(el).filter,
                bg: getComputedStyle(face).backgroundImage,
              };
            });
            await page.mouse.move(rcPt.x, rcPt.y);
            await new Promise((r) => setTimeout(r, 300));
            const rcAfter = await page.evaluate(() => {
              const el = document.querySelector('[data-case="receipt-taped"] .paper-contour') as HTMLElement;
              const face = el.querySelector(".paper-receipt") as HTMLElement;
              return {
                y: el.getBoundingClientRect().y,
                filter: getComputedStyle(el).filter,
                bg: getComputedStyle(face).backgroundImage,
              };
            });
            expect(rcAfter).toEqual(rcBefore);

            // Pixel-level matte field inspection on clean probes (full-viewport PNG + viewport rect, no clip coord ambiguity).
            const sampleMatte = async (selector: string) => {
              const geom = await page.evaluate((sel) => {
                const el = document.querySelector(sel as string)!;
                const initial = el.getBoundingClientRect();
                const top = window.scrollY + initial.top - (window.innerHeight - initial.height) / 2;
                window.scrollTo({ top: Math.max(0, top), left: 0, behavior: "instant" });
                const b = el.getBoundingClientRect();
                return {
                  x: b.left,
                  y: b.top,
                  width: b.width,
                  height: b.height,
                  innerW: window.innerWidth,
                  innerH: window.innerHeight,
                };
              }, selector);
              expect(geom.y).toBeGreaterThanOrEqual(0);
              expect(geom.y + geom.height).toBeLessThanOrEqual(geom.innerH);
              const shot = (await page.screenshot({ encoding: "base64" })) as string;
              return page.evaluate(
                async (b64, g) => {
                  const blob = await (await fetch(`data:image/png;base64,${b64}`)).blob();
                  const bmp = await createImageBitmap(blob);
                  const cv = document.createElement("canvas");
                  cv.width = bmp.width;
                  cv.height = bmp.height;
                  const ctx = cv.getContext("2d")!;
                  ctx.drawImage(bmp, 0, 0);
                  const sx = bmp.width / g.innerW;
                  const sy = bmp.height / g.innerH;
                  const px = (vx: number, vy: number) => {
                    const d = ctx.getImageData(Math.round(vx * sx), Math.round(vy * sy), 1, 1).data;
                    return [d[0]!, d[1]!, d[2]!];
                  };
                  const avg = (cx: number, cy: number, rad = 4) => {
                    let r = 0,
                      g2 = 0,
                      b = 0,
                      n = 0;
                    for (let yy = cy - rad; yy <= cy + rad; yy++) {
                      for (let xx = cx - rad; xx <= cx + rad; xx++) {
                        const p = px(g.x + xx, g.y + yy);
                        r += p[0]!;
                        g2 += p[1]!;
                        b += p[2]!;
                        n++;
                      }
                    }
                    return [r / n, g2 / n, b / n];
                  };
                  let maxSpread = 0;
                  let maxAdjStep = 0;
                  const grid: number[][][] = [];
                  for (let gy = 0; gy < 6; gy++) {
                    grid[gy] = [];
                    for (let gx = 0; gx < 6; gx++) {
                      grid[gy]![gx] = avg(22 + ((g.width - 44) * gx) / 5, 22 + ((g.height - 44) * gy) / 5);
                    }
                  }
                  for (let gy = 0; gy < 6; gy++) {
                    for (let gx = 0; gx < 6; gx++) {
                      const cur = grid[gy]![gx]!;
                      if (gx + 1 < 6) {
                        const nx = grid[gy]![gx + 1]!;
                        maxAdjStep = Math.max(maxAdjStep, ...[0, 1, 2].map((c) => Math.abs(cur[c]! - nx[c]!)));
                      }
                      if (gy + 1 < 6) {
                        const ny = grid[gy + 1]![gx]!;
                        maxAdjStep = Math.max(maxAdjStep, ...[0, 1, 2].map((c) => Math.abs(cur[c]! - ny[c]!)));
                      }
                    }
                  }
                  const tl = grid[0]![0]!;
                  for (const row of grid) {
                    for (const p of row) {
                      maxSpread = Math.max(maxSpread, ...[0, 1, 2].map((c) => Math.abs(p[c]! - tl[c]!)));
                    }
                  }
                  const flat = grid.flat();
                  const channelSpan = Math.max(
                    ...[0, 1, 2].map((c) => Math.max(...flat.map((p) => p[c]!)) - Math.min(...flat.map((p) => p[c]!))),
                  );
                  const body = avg(g.width * 0.62, g.height * 0.55, 5);
                  const corner = avg(g.width * 0.18, g.height * 0.2, 4);
                  return {
                    tl: tl.map((v) => Number(v.toFixed(2))),
                    body: body.map((v) => Number(v.toFixed(2))),
                    corner: corner.map((v) => Number(v.toFixed(2))),
                    maxCornerDelta: Number(Math.max(...[0, 1, 2].map((c) => Math.abs(tl[c]! - body[c]!))).toFixed(2)),
                    maxSpread: Number(maxSpread.toFixed(2)),
                    maxAdjStep: Number(maxAdjStep.toFixed(2)),
                    channelSpan: Number(channelSpan.toFixed(2)),
                  };
                },
                shot,
                geom,
              );
            };

            const plainMatte = await sampleMatte("#probe-plain");
            const receiptMatte = await sampleMatte("#probe-receipt");
            metrics[`${key}:plain`] = plainMatte;
            metrics[`${key}:receipt`] = receiptMatte;

            if (tier === "dark" || tier === "black") {
              expect(plainMatte.maxCornerDelta).toBeLessThanOrEqual(8);
              expect(plainMatte.maxSpread).toBeLessThanOrEqual(8);
              expect(plainMatte.maxAdjStep).toBeLessThanOrEqual(3);
              expect(plainMatte.channelSpan).toBeLessThanOrEqual(8);
              expect(receiptMatte.maxSpread).toBeLessThanOrEqual(8);
            } else {
              expect(plainMatte.maxCornerDelta).toBeLessThanOrEqual(18);
              expect(plainMatte.maxAdjStep).toBeLessThanOrEqual(3);
              expect(plainMatte.channelSpan).toBeLessThanOrEqual(20);
              // Warm cream cotton structure (R >= G >= B), never a cold white specular dot
              expect(plainMatte.tl[0]!).toBeGreaterThanOrEqual(plainMatte.tl[1]! - 0.5);
              expect(plainMatte.tl[1]!).toBeGreaterThanOrEqual(plainMatte.tl[2]! - 0.5);
            }

            // Ruled probe keeps physical rules over the matte field at 28px pitch.
            const ruledGeom = await page.evaluate(() => {
              const el = document.querySelector("#probe-ruled")!;
              const initial = el.getBoundingClientRect();
              window.scrollTo({
                top: Math.max(0, window.scrollY + initial.top - (window.innerHeight - initial.height) / 2),
                left: 0,
                behavior: "instant",
              });
              const b = el.getBoundingClientRect();
              return { x: b.left, y: b.top, width: b.width, height: b.height, innerW: window.innerWidth };
            });
            const ruledShot = (await page.screenshot({ encoding: "base64" })) as string;
            const pitchInfo = await page.evaluate(
              async (b64, g) => {
                const blob = await (await fetch(`data:image/png;base64,${b64}`)).blob();
                const bmp = await createImageBitmap(blob);
                const cv = document.createElement("canvas");
                cv.width = bmp.width;
                cv.height = bmp.height;
                const ctx = cv.getContext("2d")!;
                ctx.drawImage(bmp, 0, 0);
                const sx = bmp.width / g.innerW;
                const lum: number[] = [];
                for (let y = 14; y < g.height - 14; y++) {
                  // Average a 3px-wide horizontal strip at two columns to avoid single-pixel alias skips
                  let sum = 0;
                  for (const fx of [0.35, 0.65]) {
                    for (const dx of [-1, 0, 1]) {
                      const d = ctx.getImageData(
                        Math.round((g.x + g.width * fx) * sx + dx),
                        Math.round((g.y + y) * sx),
                        1,
                        1,
                      ).data;
                      sum += d[0]! + d[1]! + d[2]!;
                    }
                  }
                  lum.push(sum / 6);
                }
                const sorted = [...lum].sort((a, b) => a - b);
                const med = sorted[Math.floor(sorted.length / 2)]!;
                const absDev = lum.map((v) => Math.abs(v - med));
                const maxDev = Math.max(...absDev);
                const thresh = Math.max(5, maxDev * 0.6);
                const clusters: number[][] = [];
                for (let i = 0; i < absDev.length; i++) {
                  if (absDev[i]! >= thresh) {
                    const last = clusters[clusters.length - 1];
                    if (last && i - last[last.length - 1]! <= 3) last.push(i);
                    else clusters.push([i]);
                  }
                }
                const dips = clusters.map((c) => Math.round(c.reduce((s, v) => s + v, 0) / c.length) + 14);
                return { dips, baseline: Number(med.toFixed(1)), maxDev: Number(maxDev.toFixed(1)) };
              },
              ruledShot,
              ruledGeom,
            );
            expect(pitchInfo.dips.length).toBeGreaterThanOrEqual(4);
            const spacings = pitchInfo.dips.slice(1).map((d, i) => d - pitchInfo.dips[i]!);
            for (const s of spacings) expect(Math.abs(s - 28)).toBeLessThanOrEqual(2);

            if (EVIDENCE_DIR && width === 1440 && tier !== "light") {
              mkdirSync(EVIDENCE_DIR, { recursive: true });
              await page.evaluate(() => window.scrollTo(0, 0));
              await page.screenshot({
                path: join(EVIDENCE_DIR, `paper-section-${tier}-1440.png`),
                clip: { x: 0, y: 0, width: 1440, height: 960 },
              });
            }

            expect(errors, `${key} page errors`).toEqual([]);
          } finally {
            await page.close();
          }
        }
      }
      if (process.env.MATTER_PRINT_METRICS) {
        console.log("MATTE_METRICS", JSON.stringify(metrics));
      }
    },
    120_000,
  );

  it.skipIf(!browserPath)(
    "Polaroid group-lift translates face + Tape + badges + body identically, keeps rotate & face-only shadow, obeys torque/focus/touch/reduced-motion/motion-off (1440/390 × 3 tiers)",
    async () => {
      for (const width of [1440, 390]) {
        for (const tier of ["light", "dark", "black"] as const) {
          const { page, errors } = await mountPaperPage({ width, tier });
          try {
            const torque = await page.evaluate(() => {
              const rotateOf = (c: string) => {
                const face = document.querySelector(
                  `[data-case="${c}"] .group-lift-face, [data-case="${c}"] .bg-paper`,
                ) as HTMLElement;
                const root = face.parentElement as HTMLElement;
                return { rotate: getComputedStyle(root).rotate, rootClasses: root.className };
              };
              return {
                corner: rotateOf("pol-corner"),
                center: rotateOf("pol-center"),
                pair: rotateOf("pol-pair"),
                bare: rotateOf("pol-bare"),
              };
            });
            expect(["-0.35deg", "0.45deg"]).toContain(torque.corner.rotate);
            expect(torque.center.rotate).toBe("none");
            expect(torque.pair.rotate).toBe("none");
            expect(torque.bare.rotate).toBe("none");

            const measurePolaroid = () =>
              page.evaluate(() => {
                const wrap = document.querySelector('[data-case="pol-corner"]') as HTMLElement;
                const root = wrap.querySelector(".group-lift") as HTMLElement;
                const face = wrap.querySelector(".group-lift-face") as HTMLElement;
                const tapes = Array.from(wrap.querySelectorAll(".paper-tape")) as HTMLElement[];
                const tape = tapes[0]!;
                const body = wrap.querySelector("#pol-body-text") as HTMLElement;
                const badge = face.querySelector(".absolute.start-2\\.5") as HTMLElement;
                const badgeEnd = face.querySelector(".absolute.end-2\\.5") as HTMLElement;
                const r = (el: Element) => {
                  const b = el.getBoundingClientRect();
                  return { x: b.x, y: b.y, w: b.width, h: b.height };
                };
                const csRoot = getComputedStyle(root);
                const csFace = getComputedStyle(face);
                const tapeBox = tape.getBoundingClientRect();
                const faceBox = face.getBoundingClientRect();
                // Check no clipping ancestor between root and tape / face
                let cur: HTMLElement | null = tape.parentElement;
                let clipOnPath = false;
                while (cur && cur !== root.parentElement) {
                  const s = getComputedStyle(cur);
                  if (
                    s.overflow !== "visible" ||
                    s.clipPath !== "none" ||
                    s.getPropertyValue("mask-image") !== "none"
                  ) {
                    clipOnPath = true;
                  }
                  cur = cur.parentElement;
                }
                return {
                  rootRect: r(root),
                  faceRect: r(face),
                  tapeRect: r(tape),
                  bodyRect: r(body),
                  badgeRect: badge ? r(badge) : null,
                  badgeEndRect: badgeEnd ? r(badgeEnd) : null,
                  tapeOffsetInFace: { top: tapeBox.top - faceBox.top, left: tapeBox.left - faceBox.left },
                  tapeOverhangsFace: tapeBox.top < faceBox.top,
                  tapeDirectChild: tape.parentElement === root,
                  faceDirectChild: face.parentElement === root,
                  tapeInsideFace: face.contains(tape),
                  clipOnPath,
                  rootTranslate: csRoot.translate,
                  rootRotate: csRoot.rotate,
                  rootBoxShadow: csRoot.boxShadow,
                  rootBgImage: csRoot.backgroundImage,
                  faceBoxShadow: csFace.boxShadow,
                  faceBgImage: csFace.backgroundImage,
                  hoverFine: matchMedia("(hover: hover) and (pointer: fine)").matches,
                  focusWithin: root.matches(":focus-within"),
                };
              });

            await scrollCaseCentered(page, '[data-case="pol-corner"]');
            await page.mouse.move(4, 4);
            await new Promise((r) => setTimeout(r, 320));
            const rest = await measurePolaroid();
            expect(rest.tapeDirectChild).toBe(true);
            expect(rest.faceDirectChild).toBe(true);
            expect(rest.tapeInsideFace).toBe(false);
            expect(rest.clipOnPath).toBe(false);
            expect(rest.tapeOverhangsFace).toBe(true);
            expect(rest.rootBoxShadow).toBe("none");
            expect(rest.rootTranslate).toBe("none");
            expect(rest.faceBoxShadow).not.toBe("none");
            expect(rest.hoverFine).toBe(true);

            // Hover non-input body area of Polaroid face
            const hoverTarget = await page.evaluate(() => {
              const b = document.querySelector("#pol-body-text")!.getBoundingClientRect();
              return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
            });
            await page.mouse.move(hoverTarget.x, hoverTarget.y, { steps: 4 });
            await page.waitForFunction(
              () =>
                getComputedStyle(document.querySelector('[data-case="pol-corner"] .group-lift')!).translate ===
                "0px -2px",
              { timeout: 3000 },
            );
            const lifted = await measurePolaroid();
            for (const part of ["faceRect", "tapeRect", "bodyRect", "badgeRect", "badgeEndRect"] as const) {
              const a = lifted[part];
              const b = rest[part];
              expect(a, part).not.toBeNull();
              expect(b, part).not.toBeNull();
              expect(a!.x - b!.x, `${tier}@${width} ${part} dx`).toBeCloseTo(0, 1);
              expect(a!.y - b!.y, `${tier}@${width} ${part} dy`).toBeCloseTo(-2, 1);
            }
            // Tape-to-face relative offset never separates by the old 2px seam
            expect(lifted.tapeOffsetInFace.top - rest.tapeOffsetInFace.top).toBeCloseTo(0, 2);
            expect(lifted.tapeOffsetInFace.left - rest.tapeOffsetInFace.left).toBeCloseTo(0, 2);
            expect(lifted.rootRotate).toBe(rest.rootRotate);
            expect(lifted.rootBoxShadow).toBe("none");
            expect(lifted.faceBoxShadow).not.toBe(rest.faceBoxShadow);
            expect(lifted.faceBgImage).toBe(rest.faceBgImage);
            expect(lifted.rootBgImage).toBe("none");

            // Focus within form content must suppress lift even while pointer hovers card
            await page.focus("#pol-input");
            await page.mouse.move(4, 4);
            await new Promise((r) => setTimeout(r, 320));
            await page.mouse.move(hoverTarget.x, hoverTarget.y, { steps: 3 });
            await new Promise((r) => setTimeout(r, 350));
            const focused = await measurePolaroid();
            expect(focused.focusWithin).toBe(true);
            expect(focused.rootTranslate).toBe("none");
            expect(focused.faceBoxShadow).toBe(rest.faceBoxShadow);

            // Blur input while still hovering -> lift resumes; center/pair hover never rotate
            await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
            await page.waitForFunction(
              () =>
                getComputedStyle(document.querySelector('[data-case="pol-corner"] .group-lift')!).translate ===
                "0px -2px",
              { timeout: 3000 },
            );
            for (const c of ["pol-center", "pol-pair", "pol-bare"]) {
              const pt = await scrollCaseCentered(page, `[data-case="${c}"] .group-lift-face`);
              await page.mouse.move(pt.x, pt.y);
              // The lift transition settles over frames — wait for the resting
              // value instead of a fixed sleep that races loaded machines.
              await page.waitForFunction(
                (sel) => getComputedStyle(document.querySelector(sel)!).translate === "0px -2px",
                { timeout: 3000 },
                `[data-case="${c}"] .group-lift`,
              );
              const st = await page.evaluate((sel) => {
                const root = document.querySelector(sel)!.parentElement as HTMLElement;
                return {
                  rotate: getComputedStyle(root).rotate,
                  translate: getComputedStyle(root).translate,
                };
              }, `[data-case="${c}"] .group-lift-face`);
              expect(st.rotate, `${c} hover rotate`).toBe("none");
              expect(st.translate, `${c} whole-assembly lift`).toBe("0px -2px");
            }

            // Leave and check clean settle back
            await page.mouse.move(4, 4);
            await page.waitForFunction(
              () =>
                getComputedStyle(document.querySelector('[data-case="pol-corner"] .group-lift')!).translate === "none",
              { timeout: 3000 },
            );

            if (EVIDENCE_DIR) {
              mkdirSync(EVIDENCE_DIR, { recursive: true });
              await scrollCaseCentered(page, '[data-case="pol-corner"]');
              await page.screenshot({
                path: join(EVIDENCE_DIR, `polaroid-rest-${tier}-${width}.png`),
              });
              const pt = await scrollCaseCentered(page, "#pol-body-text");
              await page.mouse.move(pt.x, pt.y, { steps: 3 });
              await page.waitForFunction(
                () =>
                  getComputedStyle(document.querySelector('[data-case="pol-corner"] .group-lift')!).translate ===
                  "0px -2px",
                { timeout: 3000 },
              );
              await page.screenshot({
                path: join(EVIDENCE_DIR, `polaroid-lift-${tier}-${width}.png`),
              });
            }
            expect(errors).toEqual([]);
          } finally {
            await page.close();
          }
        }
      }

      // Reduced motion (OS) and MotionProvider master switch keep matte field + zero translation
      for (const mode of ["reduced-motion", "data-motion-off"] as const) {
        const { page } = await mountPaperPage({
          width: 1440,
          tier: "dark",
          reducedMotion: mode === "reduced-motion" ? "reduce" : "no-preference",
        });
        try {
          await scrollCaseCentered(page, '[data-case="pol-corner"]');
          const before = await page.evaluate(() => {
            const root = document.querySelector('[data-case="pol-corner"] .group-lift') as HTMLElement;
            const face = root.querySelector(".group-lift-face") as HTMLElement;
            return {
              box: getComputedStyle(face).boxShadow,
              bg: getComputedStyle(face).backgroundImage,
            };
          });
          if (mode === "data-motion-off") {
            await page.evaluate(() => document.documentElement.setAttribute("data-motion", "off"));
          }
          const pt = await scrollCaseCentered(page, "#pol-body-text");
          await page.mouse.move(pt.x, pt.y, { steps: 3 });
          await new Promise((r) => setTimeout(r, 350));
          const after = await page.evaluate(() => {
            const root = document.querySelector('[data-case="pol-corner"] .group-lift') as HTMLElement;
            const face = root.querySelector(".group-lift-face") as HTMLElement;
            return {
              translate: getComputedStyle(root).translate,
              box: getComputedStyle(face).boxShadow,
              bg: getComputedStyle(face).backgroundImage,
              rotate: getComputedStyle(root).rotate,
            };
          });
          expect(after.translate, mode).toBe("none");
          expect(after.box, mode).toBe(before.box);
          expect(after.bg, mode).toBe(before.bg);
          expect(["-0.35deg", "0.45deg"]).toContain(after.rotate);
        } finally {
          await page.close();
        }
      }

      // Touch/coarse pointer never leaves a sticky hover lift
      {
        const { page } = await mountPaperPage({ width: 390, tier: "light", touch: true });
        try {
          await scrollCaseCentered(page, '[data-case="pol-corner"]');
          const pt = await scrollCaseCentered(page, "#pol-body-text");
          await page.touchscreen.tap(pt.x, pt.y);
          await new Promise((r) => setTimeout(r, 350));
          const st = await page.evaluate(() => {
            const root = document.querySelector('[data-case="pol-corner"] .group-lift') as HTMLElement;
            return {
              fine: matchMedia("(hover: hover) and (pointer: fine)").matches,
              coarse: matchMedia("(pointer: coarse)").matches,
              translate: getComputedStyle(root).translate,
            };
          });
          expect(st.fine).toBe(false);
          expect(st.coarse).toBe(true);
          expect(st.translate).toBe("none");
        } finally {
          await page.close();
        }
      }
    },
    120_000,
  );
});
