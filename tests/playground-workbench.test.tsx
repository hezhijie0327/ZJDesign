import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { CodePreview } from "../playground/src/workbench/CodePreview.tsx";
import { createFields, VisualChoice } from "../playground/src/workbench/controls.tsx";
import {
  formatJsxComponent,
  formatJsxProp,
  formatJsxProps,
  formatJsxTextChild,
  jsxExpr,
} from "../playground/src/workbench/jsxCode.ts";
import {
  applyFieldPatch,
  applyModelPatch,
  applyPresetModel,
  sameModel,
  sameModelValue,
} from "../playground/src/workbench/model.ts";
import { Workbench, type WorkbenchProps } from "../playground/src/workbench/Workbench.tsx";
import { Button } from "../src/atoms/Button/Button.tsx";
import { Switch } from "../src/elements/Switch/Switch.tsx";

interface DemoModel {
  label: string;
  notes: string;
  tone: "accent" | "ok" | "neutral";
  size: "sm" | "xs";
  enabled: boolean;
  advanced: boolean;
  count: number;
  color: string | undefined;
  extra: string;
  secret: string;
}

interface ProbeProps {
  tone: string;
  size: string;
  count: number;
  enabled: boolean;
  color: string;
}

const DEFAULTS: DemoModel = {
  label: "Active",
  notes: "",
  tone: "accent",
  size: "sm",
  enabled: true,
  advanced: false,
  count: 4,
  color: undefined,
  extra: "x",
  secret: "hidden",
};

const DEFAULT_PROPS: ProbeProps = { tone: "accent", size: "sm", count: 4, enabled: true, color: "var(--ink)" };

const f = createFields<DemoModel>();

const SWATCHES = [
  { color: "#112233", name: "deep" },
  { color: "#445566", name: "slate" },
];

function toProps(m: DemoModel): ProbeProps {
  return { tone: m.tone, size: m.size, count: m.count, enabled: m.enabled, color: m.color ?? "var(--ink)" };
}

function fixtureFields() {
  return [
    f.text("label", { label: "Label", group: "Content", mono: true }),
    f.text("notes", { label: "Notes", group: "Content", multiline: true, rows: 2 }),
    f.segmented("tone", {
      label: "Tone",
      group: "Style",
      groupHint: "coupled",
      span: 2,
      options: [
        { value: "accent", label: "Accent" },
        { value: "ok", label: "OK" },
        { value: "neutral", label: "Neutral" },
      ],
      toPatch: (tone, m) => ({ tone, color: tone === "neutral" ? undefined : m.color }),
    }),
    f.select("size", {
      label: "Size",
      group: "Style",
      options: [
        { value: "sm", label: "Small" },
        { value: "xs", label: "Extra small" },
      ],
    }),
    f.color("color", {
      label: "Ink",
      group: "Style",
      swatches: SWATCHES,
      allowInherit: true,
      allowTransparent: true,
    }),
    f.slider("count", {
      label: "Count",
      group: "Style",
      min: 0,
      max: 10,
      step: 1,
      format: (n) => `${n}x`,
    }),
    f.boolean("enabled", { label: "Enabled", group: "Advanced" }),
    f.boolean("advanced", { label: "Advanced", group: "Advanced" }),
    f.text("extra", { label: "Extra", group: "Advanced", disabled: (m) => !m.advanced }),
    f.custom({
      id: "boost",
      group: "Advanced",
      span: 2,
      render: ({ model, patch }) => (
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() => patch((prev) => ({ label: prev.label.toUpperCase(), count: prev.count + 1 }))}
            type="button"
            variant="outline"
          >
            Boost label
          </Button>
          <VisualChoice active={model.tone === "ok"} label="Visual OK" onClick={() => patch({ tone: "ok" })}>
            <span>swatch</span>
          </VisualChoice>
        </div>
      ),
    }),
    f.text("secret", { label: "Secret", group: "Secret Group", visible: (m) => m.advanced }),
  ];
}

function renderWb(ui: ReactElement) {
  return render(<I18nProvider>{ui}</I18nProvider>);
}

function baseProps(
  overrides: Partial<WorkbenchProps<DemoModel, ProbeProps>> = {},
): WorkbenchProps<DemoModel, ProbeProps> {
  return {
    defaults: DEFAULTS,
    fields: fixtureFields(),
    toProps,
    code: ({ model, props }) =>
      formatJsxComponent("Probe", props, {
        children: model.label,
        defaults: DEFAULT_PROPS,
        order: ["tone", "size", "count", "enabled", "color"],
      }),
    renderStage: ({ model, props }) => (
      <div
        data-count={props.count}
        data-enabled={String(props.enabled)}
        data-probe-root=""
        data-size={props.size}
        data-tone={props.tone}
      >
        <span data-probe-color={props.color}>{model.label}</span>
      </div>
    ),
    presets: [
      { id: "p1", label: "Preset One", state: { tone: "ok", count: 2 } },
      { id: "p2", label: "Preset Two", state: { label: "Preset label", tone: "neutral" } },
      { id: "p3", label: "Preset Three", state: { enabled: false, size: "xs" } },
    ],
    ...overrides,
  };
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("zj-design-lang", "en");
  window.location.hash = "";
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("workbench model helpers", () => {
  it("applies object/functional patches and typed field patches immutably", () => {
    const next1 = applyModelPatch(DEFAULTS, { count: 8 });
    const next2 = applyModelPatch(next1, (m) => ({ label: `${m.label}!` }));
    expect(next1).not.toBe(DEFAULTS);
    expect(DEFAULTS.count).toBe(4);
    expect(next2.count).toBe(8);
    expect(next2.label).toBe("Active!");
    const next3 = applyFieldPatch(next2, "enabled", false);
    expect(next3.enabled).toBe(false);
    expect(applyFieldPatch(next3, "label", "Typed")).toMatchObject({ label: "Typed", enabled: false });
  });

  it("merges presets over defaults deterministically and compares models including arrays", () => {
    const preset = applyPresetModel(DEFAULTS, { tone: "ok", count: 2 });
    expect(preset.label).toBe(DEFAULTS.label);
    expect(preset.count).toBe(2);
    const dirty = { ...DEFAULTS, label: "dirty", count: 2, tone: "ok" as const };
    expect(sameModel(dirty, preset)).toBe(false);
    expect(sameModel(applyPresetModel(DEFAULTS, { tone: "ok", count: 2 }), preset)).toBe(true);
    expect(sameModelValue(["topLeft", "topRight"], ["topLeft", "topRight"])).toBe(true);
    expect(sameModelValue(["topLeft", "topRight"], ["topRight", "topLeft"])).toBe(false);
    expect(sameModelValue(1, "1")).toBe(false);
  });
});

describe("workbench JSX formatting", () => {
  it("omits defaults/omit entries, orders keys, and emits numbers/booleans faithfully (including 0 and false)", () => {
    const out = formatJsxProps(
      { value: "ZJ", size: 128, count: 0, show: false, disabled: true, skip: "x" },
      {
        defaults: { value: "ZJ", size: 64, count: 2, show: true },
        omit: ["skip"],
        order: ["count", "value", "size"],
      },
    );
    expect(out).toBe("  count={0}\n  size={128}\n  show={false}\n  disabled");
    expect(formatJsxProp("value", undefined)).toBeNull();
    expect(formatJsxProp("value", null)).toBeNull();
  });

  it("escapes string attributes and JSX children without changing literal meaning", () => {
    const tricky = 'a "quote" & \\ slash\nline <tag> {brace}';
    expect(formatJsxProp("value", tricky)).toBe(`value={${JSON.stringify(tricky)}}`);
    expect(formatJsxProp("value", "hello world")).toBe('value="hello world"');
    expect(formatJsxProp("value", "")).toBe('value=""');

    expect(formatJsxTextChild("Active")).toBe("Active");
    for (const text of ["a & b", "<em>x</em>", "{n}", " padded ", "two  spaces", "line\nbreak"]) {
      expect(formatJsxTextChild(text)).toBe(`{${JSON.stringify(text)}}`);
    }

    const snippet = formatJsxComponent(
      "Button",
      { variant: "primary", disabled: false },
      {
        children: tricky,
      },
    );
    expect(snippet).toBe(`<Button\n  variant="primary"\n  disabled={false}>{${JSON.stringify(tricky)}}</Button>`);
    expect(formatJsxComponent("Badge", { tone: "neutral" }, { defaults: { tone: "neutral" } })).toBe("<Badge />");
  });

  it("supports explicit icon/handler expressions and primitive arrays, and rejects raw functions", () => {
    expect(formatJsxProp("cornerIcon", jsxExpr('<Link2 color="var(--accent)" />'))).toBe(
      'cornerIcon={<Link2 color="var(--accent)" />}',
    );
    expect(formatJsxProp("value", "<Link2 />")).toBe('value={"<Link2 />"}');
    expect(formatJsxProp("cornerPositions", ["topLeft", "topRight"])).toBe('cornerPositions={["topLeft", "topRight"]}');
    expect(formatJsxProp("onClose", jsxExpr("() => setOpen(false)"))).toBe("onClose={() => setOpen(false)}");
    expect(() => formatJsxProp("onClick", () => {})).toThrow(/jsxExpr/);
    expect(() => formatJsxProp("value", Number.NaN)).toThrow(/non-finite/);
  });
});

describe("Workbench field adapters and coupled model flow", () => {
  it("renders every field kind with real ZJDesign controls, label/id wiring and coupled patches", () => {
    renderWb(<Workbench {...baseProps()} />);
    const probe = () => containerProbe();

    function containerProbe() {
      return document.querySelector("[data-probe-root]") as HTMLElement;
    }

    const codePre = () => document.querySelector("pre") as HTMLPreElement;
    expect(probe().getAttribute("data-tone")).toBe("accent");
    expect(codePre().textContent).toBe("<Probe>Active</Probe>");

    // text -> Input with htmlFor + id association
    const labelInput = screen.getByLabelText("Label") as HTMLInputElement;
    expect(labelInput.id).toBeTruthy();
    const labels = [...document.querySelectorAll("label")].filter((l) => l.htmlFor === labelInput.id);
    expect(labels).toHaveLength(1);
    const trickyLabel = 'Hi "there" & <ok> \\';
    fireEvent.change(labelInput, { target: { value: trickyLabel } });
    expect(probe().querySelector("span")?.textContent).toBe(trickyLabel);
    expect(codePre().textContent).toBe(`<Probe>{${JSON.stringify(trickyLabel)}}</Probe>`);

    // multiline text -> Textarea
    const notesArea = screen.getByLabelText("Notes") as HTMLTextAreaElement;
    expect(notesArea.tagName).toBe("TEXTAREA");
    fireEvent.change(notesArea, { target: { value: "note body" } });
    expect((screen.getByLabelText("Notes") as HTMLTextAreaElement).value).toBe("note body");

    // select -> Select onValueChange string adapter
    fireEvent.click(screen.getByRole("combobox", { name: "Size" }));
    fireEvent.click(screen.getByRole("option", { name: "Extra small" }));
    expect(probe().getAttribute("data-size")).toBe("xs");
    expect(codePre().textContent).toContain('size="xs"');

    // slider -> Slider numeric onChange adapter + display
    fireEvent.change(screen.getByRole("slider", { name: "Count" }), { target: { value: "7" } });
    expect(probe().getAttribute("data-count")).toBe("7");
    expect(screen.getByText("7x")).toBeTruthy();
    expect(codePre().textContent).toContain("count={7}");

    // color -> ColorPicker swatch, transparent preset and inherit button
    fireEvent.click(screen.getByRole("button", { name: "Ink" }));
    fireEvent.click(screen.getByRole("radio", { name: "deep" }));
    expect(
      probe().getAttribute("data-probe-color") ?? probe().querySelector("span")?.getAttribute("data-probe-color"),
    ).toBe("#112233");
    expect(codePre().textContent).toContain('color="#112233"');
    fireEvent.click(screen.getByRole("radio", { name: "transparent" }));
    expect(probe().querySelector("span")?.getAttribute("data-probe-color")).toBe("transparent");

    // coupled toPatch: Neutral tone also clears color back to inherit in one commit
    fireEvent.click(screen.getByRole("radio", { name: "Neutral" }));
    expect(probe().getAttribute("data-tone")).toBe("neutral");
    expect(probe().querySelector("span")?.getAttribute("data-probe-color")).toBe("var(--ink)");
    expect(codePre().textContent).toContain('tone="neutral"');
    expect(codePre().textContent).not.toContain("color=");
    expect(screen.getByRole("button", { name: EN["workbench.inheritColor"] })).toHaveProperty("disabled", true);

    // boolean -> Switch
    fireEvent.click(screen.getByRole("switch", { name: "Enabled" }));
    expect(probe().getAttribute("data-enabled")).toBe("false");
    expect(codePre().textContent).toContain("enabled={false}");

    // custom field functional patch + VisualChoice
    fireEvent.click(screen.getByRole("button", { name: "Boost label" }));
    expect(probe().querySelector("span")?.textContent).toBe(`${trickyLabel.toUpperCase()}`);
    fireEvent.click(screen.getByRole("button", { name: "Visual OK" }));
    expect(probe().getAttribute("data-tone")).toBe("ok");
  });

  it("supports Stage-to-Inspector two-way binding through patch", () => {
    renderWb(
      <Workbench
        {...baseProps({
          renderStage: ({ props, patch }) => (
            <Switch checked={props.enabled} label="Stage switch" onChange={(next) => patch({ enabled: next })} />
          ),
        })}
      />,
    );
    const stageSwitch = screen.getByRole("switch", { name: "Stage switch" });
    expect(screen.getByRole("switch", { name: "Enabled" }).getAttribute("aria-checked")).toBe("true");
    fireEvent.click(stageSwitch);
    expect(screen.getByRole("switch", { name: "Enabled" }).getAttribute("aria-checked")).toBe("false");
    expect(document.querySelector("pre")?.textContent).toContain("enabled={false}");
  });

  it("uses fieldset-disabled fallback for composites and disabled props for native controls", () => {
    const fields = [
      f.boolean("advanced", { label: "Advanced", group: "S" }),
      f.segmented("tone", {
        label: "Tone",
        group: "S",
        disabled: (m) => !m.advanced,
        options: [
          { value: "accent", label: "Accent" },
          { value: "ok", label: "OK" },
        ],
      }),
      f.text("extra", { label: "Extra", group: "S", disabled: (m) => !m.advanced }),
    ];
    renderWb(<Workbench {...baseProps({ fields })} />);
    const okRadio = screen.getByRole("radio", { name: "OK" }) as HTMLButtonElement;
    const extraInput = screen.getByLabelText("Extra") as HTMLInputElement;
    expect(okRadio.matches(":disabled")).toBe(true);
    expect(extraInput.disabled).toBe(true);
    fireEvent.click(okRadio);
    expect(okRadio.getAttribute("aria-checked")).toBe("false");

    fireEvent.click(screen.getByRole("switch", { name: "Advanced" }));
    expect(okRadio.matches(":disabled")).toBe(false);
    expect(extraInput.disabled).toBe(false);
    fireEvent.click(okRadio);
    expect(okRadio.getAttribute("aria-checked")).toBe("true");
  });

  it("handles conditional visible fields without hook-order errors or numbering gaps", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    renderWb(<Workbench {...baseProps()} />);
    expect(screen.queryByText("Secret Group")).toBeNull();
    expect(screen.queryByText("04")).toBeNull();
    expect(screen.getByText("01")).toBeTruthy();
    expect(screen.getByText("03")).toBeTruthy();
    expect((screen.getByLabelText("Extra") as HTMLInputElement).disabled).toBe(true);

    fireEvent.click(screen.getByRole("switch", { name: "Advanced" }));
    expect(screen.getByText("Secret Group")).toBeTruthy();
    expect((screen.getByLabelText("Extra") as HTMLInputElement).disabled).toBe(false);
    const secretHeader = screen.getByText("Secret Group").closest("p");
    expect(secretHeader?.textContent).toContain("04");

    fireEvent.click(screen.getByRole("switch", { name: "Advanced" }));
    expect(screen.queryByText("Secret Group")).toBeNull();
    expect(screen.queryByText("04")).toBeNull();
    expect(errorSpy).not.toHaveBeenCalled();
  });
});

describe("Workbench presets, local reset, Stage/code contract and recovery", () => {
  it("applies deterministic presets, enables local Reset only when modified, and resets cleanly", () => {
    renderWb(<Workbench {...baseProps()} />);
    const resetBtn = () => screen.getByRole("button", { name: EN["workbench.reset"] }) as HTMLButtonElement;
    expect(resetBtn().disabled).toBe(true);
    expect(screen.getByText(EN["workbench.defaultsLabel"])).toBeTruthy();

    // Dirty non-preset field first so order-dependence would show up
    fireEvent.change(screen.getByLabelText("Label"), { target: { value: "dirty" } });
    expect(resetBtn().disabled).toBe(false);
    expect(screen.getByText(EN["workbench.modified"])).toBeTruthy();

    const presetOne = screen.getByRole("radio", { name: "Preset One" });
    fireEvent.click(presetOne);
    // Preset merged over defaults: dirty label dropped, preset values applied
    expect((screen.getByLabelText("Label") as HTMLInputElement).value).toBe("Active");
    expect(document.querySelector("[data-probe-root]")?.getAttribute("data-tone")).toBe("ok");
    expect(presetOne.getAttribute("aria-checked")).toBe("true");
    const presetOneCode = document.querySelector("pre")?.textContent;

    // Order independence: P1 -> P2 -> P1 yields identical code
    fireEvent.click(screen.getByRole("radio", { name: "Preset Two" }));
    expect(presetOne.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(presetOne);
    expect(document.querySelector("pre")?.textContent).toBe(presetOneCode);

    fireEvent.click(resetBtn());
    expect(resetBtn().disabled).toBe(true);
    expect(screen.getByText(EN["workbench.defaultsLabel"])).toBeTruthy();
    expect(document.querySelector("pre")?.textContent).toBe("<Probe>Active</Probe>");
    expect(presetOne.getAttribute("aria-checked")).toBe("false");
  });

  it("resets via external demoNonce-style key remount just like App's global Reset", () => {
    const base = baseProps();
    const { rerender } = renderWb(<Workbench key={0} {...base} />);
    fireEvent.change(screen.getByLabelText("Label"), { target: { value: "changed" } });
    expect(document.querySelector("pre")?.textContent).not.toBe("<Probe>Active</Probe>");
    rerender(
      <I18nProvider>
        <Workbench key={1} {...base} />
      </I18nProvider>,
    );
    expect((screen.getByLabelText("Label") as HTMLInputElement).value).toBe("Active");
    expect(document.querySelector("pre")?.textContent).toBe("<Probe>Active</Probe>");
  });

  it("passes the exact same resolved props object to Stage and code on every model state", () => {
    let stageProps: ProbeProps | undefined;
    let codeProps: ProbeProps | undefined;
    const toPropsSpy = vi.fn(toProps);
    renderWb(
      <Workbench
        {...baseProps({
          toProps: toPropsSpy,
          renderStage: (ctx) => {
            stageProps = ctx.props;
            return <output data-probe-out="">{ctx.props.count}</output>;
          },
          code: (ctx) => {
            codeProps = ctx.props;
            return `count=${ctx.props.count}`;
          },
        })}
      />,
    );
    const initialProps = stageProps;
    expect(stageProps).toBe(codeProps);
    expect(stageProps).toEqual(DEFAULT_PROPS);
    expect(document.querySelector("[data-probe-out]")?.textContent).toBe("4");

    fireEvent.change(screen.getByRole("slider", { name: "Count" }), { target: { value: "6" } });
    expect(stageProps).toBeDefined();
    expect(stageProps).toBe(codeProps);
    expect(stageProps).not.toBe(initialProps);
    expect(stageProps?.count).toBe(6);
    expect(document.querySelector("[data-probe-out]")?.textContent).toBe("6");
    expect(document.querySelector("pre")?.textContent).toBe("count=6");
    expect(toPropsSpy).toHaveBeenCalled();
  });

  it("shows demo-owned validation errors inside Stage without unmounting Inspector or calling renderStage", () => {
    const stageSpy = vi.fn(({ model }: { model: DemoModel }) => <div data-valid-probe="">{model.label}</div>);
    renderWb(
      <Workbench
        {...baseProps({
          validate: (m) => (m.label.trim() === "" ? "Label must not be empty" : undefined),
          renderStage: stageSpy,
        })}
      />,
    );
    expect(stageSpy).toHaveBeenCalledTimes(1);
    fireEvent.change(screen.getByLabelText("Label"), { target: { value: "   " } });
    expect(stageSpy).toHaveBeenCalledTimes(1);
    const err = document.querySelector('[data-workbench-stage-error="validation"]');
    expect(err?.textContent).toContain("Label must not be empty");
    expect(document.querySelector("[data-workbench-stage]")).toBeTruthy();
    expect(document.querySelector("[data-specimen-error]")).toBeNull();

    // Inspector stays mounted and editable to recover
    const input = screen.getByLabelText("Label") as HTMLInputElement;
    expect(input.isConnected).toBe(true);
    fireEvent.change(input, { target: { value: "Recovered" } });
    expect(document.querySelector('[data-workbench-stage-error="validation"]')).toBeNull();
    expect(screen.getByText("Recovered")).toBeTruthy();
  });

  it("supports optional payload copyDisabled without hiding raw payload or disabling code CopyButton", () => {
    renderWb(
      <Workbench
        {...baseProps({
          validate: (m) => (m.label === "BAD" ? "Invalid label" : undefined),
          payload: {
            label: "Payload",
            text: ({ model }) => `raw:${model.label}`,
            copyDisabled: ({ invalid }) => invalid,
          },
        })}
      />,
    );
    const payloadCard = () => screen.getByText(/^raw:/).parentElement as HTMLElement;
    const payloadCopy = () => within(payloadCard()).getByRole("button") as HTMLButtonElement;
    const codeCopy = () => {
      const pre = document.querySelector("pre") as HTMLElement;
      return within(pre.closest("[data-workbench-chrome]") as HTMLElement).getByRole("button") as HTMLButtonElement;
    };

    expect(screen.getByText("raw:Active")).toBeTruthy();
    expect(payloadCopy().disabled).toBe(false);
    expect(codeCopy().disabled).toBe(false);

    fireEvent.change(screen.getByLabelText("Label"), { target: { value: "BAD" } });
    expect(document.querySelector('[data-workbench-stage-error="validation"]')?.textContent).toContain("Invalid label");
    // Raw invalid payload text stays visible for diagnosis, but its copy button is disabled
    expect(screen.getByText("raw:BAD")).toBeTruthy();
    expect(payloadCopy().disabled).toBe(true);
    // Generated code copy stays enabled
    expect(codeCopy().disabled).toBe(false);

    fireEvent.change(screen.getByLabelText("Label"), { target: { value: "Recovered" } });
    expect(payloadCopy().disabled).toBe(false);
    expect(screen.getByText("raw:Recovered")).toBeTruthy();
  });

  it("defaults payload CopyButton to enabled when payload.copyDisabled is omitted", () => {
    renderWb(
      <Workbench
        {...baseProps({
          validate: (m) => (m.label === "BAD" ? "Invalid label" : undefined),
          payload: { label: "Payload", text: ({ model }) => `raw:${model.label}` },
        })}
      />,
    );
    fireEvent.change(screen.getByLabelText("Label"), { target: { value: "BAD" } });
    const payloadCard = screen.getByText("raw:BAD").parentElement as HTMLElement;
    expect((within(payloadCard).getByRole("button") as HTMLButtonElement).disabled).toBe(false);
  });

  it("catches unexpected Stage render errors in an inner boundary and recovers on edit or Reset", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const wideFields = fixtureFields().map((fd) =>
      fd.kind === "slider" ? f.slider("count", { label: "Count", group: "Style", min: 0, max: 100 }) : fd,
    );
    renderWb(
      <Workbench
        {...baseProps({
          fields: wideFields,
          renderStage: ({ model, props }) => {
            if (model.count === 99) throw new Error(`boom at ${model.count}`);
            return <div data-count={props.count} data-probe-root="" />;
          },
        })}
      />,
    );
    const slider = screen.getByRole("slider", { name: "Count" }) as HTMLInputElement;
    fireEvent.change(slider, { target: { value: "99" } });
    const stageErr = document.querySelector('[data-workbench-stage-error="render"]') as HTMLElement;
    expect(stageErr).toBeTruthy();
    expect(stageErr.textContent).toContain("boom at 99");
    expect(document.querySelector("[data-specimen-error]")).toBeNull();
    expect(slider.isConnected).toBe(true);

    // Recover by editing Inspector without clicking Reset
    fireEvent.change(slider, { target: { value: "5" } });
    expect(document.querySelector('[data-workbench-stage-error="render"]')).toBeNull();
    expect(document.querySelector("[data-probe-root]")?.getAttribute("data-count")).toBe("5");

    // Recover via boundary's own Reset button
    fireEvent.change(slider, { target: { value: "99" } });
    const errAgain = document.querySelector('[data-workbench-stage-error="render"]') as HTMLElement;
    fireEvent.click(within(errAgain).getByRole("button", { name: EN["workbench.reset"] }));
    expect(document.querySelector('[data-workbench-stage-error="render"]')).toBeNull();
    expect(document.querySelector("[data-probe-root]")?.getAttribute("data-count")).toBe("4");
  });
});

describe("Workbench structural markers, layout contract and localization", () => {
  it("marks chrome/stage/gallery, uses xl-only phi and sticky layout, forbids header/footer/figure/toolbar, keeps in-flow order", () => {
    renderWb(
      <Workbench
        {...baseProps({
          gallery: <div>Gallery specimen</div>,
          wrapStage: (children) => <div data-testid="stage-scope">{children}</div>,
          payload: { label: "Payload", text: ({ model }) => `payload:${model.label}` },
        })}
      />,
    );
    const wb = document.querySelector("[data-workbench]") as HTMLElement;
    const grid = document.querySelector("[data-workbench-grid]") as HTMLElement;
    expect(wb).toBeTruthy();
    expect(grid.classList.contains("grid-cols-1")).toBe(true);
    expect(grid.classList.contains("xl:grid-cols-[1fr_var(--phi-fr)]")).toBe(true);
    expect(grid.classList.contains("lg:grid-cols-[1fr_var(--phi-fr)]")).toBe(false);

    const stage = document.querySelector("[data-workbench-stage]") as HTMLElement;
    const gallery = document.querySelector("[data-workbench-gallery]") as HTMLElement;
    expect(stage.contains(document.querySelector("[data-probe-root]"))).toBe(true);
    expect(gallery.textContent).toBe("Gallery specimen");
    expect(gallery.closest("[data-workbench-chrome]")).toBeNull();

    const stageScope = screen.getByTestId("stage-scope");
    expect(stageScope.contains(stage)).toBe(true);
    expect(stageScope.contains(gallery)).toBe(true);

    const inspectorChrome = screen.getByText(EN["workbench.inspectorLabel"]).closest("[data-workbench-chrome]");
    const codePre = screen.getByText("payload:Active").closest("[data-workbench-chrome]");
    expect(inspectorChrome).toBeTruthy();
    expect(codePre).toBeTruthy();
    expect(stageScope.contains(inspectorChrome)).toBe(false);

    // Sticky wrapper only at xl and safe offset — never bare sticky below xl
    const stickyWrapper = wb.querySelector(".xl\\:sticky") as HTMLElement;
    expect(stickyWrapper).toBeTruthy();
    expect(stickyWrapper.classList.contains("sticky")).toBe(false);
    expect(stickyWrapper.classList.contains("xl:top-32")).toBe(true);
    expect(stickyWrapper.contains(stage)).toBe(true);

    // DOM order below xl matches single-column visual order: Stage -> Inspector -> code
    expect(stage.compareDocumentPosition(inspectorChrome!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(inspectorChrome!.compareDocumentPosition(codePre!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    // All non-stage controls (presets, Reset, Switch, CopyButtons) live inside chrome markers
    for (const btn of Array.from(wb.querySelectorAll("button"))) {
      if (!stage.contains(btn)) expect(btn.closest("[data-workbench-chrome]")).not.toBeNull();
    }
    expect(wb.querySelector("header, footer, figure")).toBeNull();
    expect(screen.queryAllByRole("toolbar")).toHaveLength(0);
  });

  it("CodePreview renders plain Shiki-free code with CopyButton isolated in chrome", () => {
    const code = 'const x = "<tag>";\n<Badge tone="accent">Hi</Badge>';
    const { container } = render(<CodePreview code={code} filename="Badge.tsx" />);
    expect(container.querySelector("pre")?.textContent).toBe(code);
    expect(container.querySelector("pre")?.children).toHaveLength(1);
    expect(container.querySelector("pre")?.firstElementChild?.tagName).toBe("CODE");
    expect(container.querySelector("[data-workbench-chrome] button")).not.toBeNull();
  });

  it("localizes all visible Workbench chrome labels in EN and ZH", () => {
    const first = renderWb(<Workbench {...baseProps()} />);
    expect(screen.getByText("Live stage")).toBeTruthy();
    expect(screen.getByText("Inspector")).toBeTruthy();
    expect(screen.getByText("Presets")).toBeTruthy();
    expect(screen.getByText("Defaults")).toBeTruthy();
    expect(screen.getByText("Ink")).toBeTruthy();
    first.unmount();

    localStorage.setItem("zj-design-lang", "zh");
    renderWb(<Workbench {...baseProps()} />);
    expect(screen.getByText(ZH["workbench.stageLabel"])).toBeTruthy();
    expect(screen.getByText(ZH["workbench.inspectorLabel"])).toBeTruthy();
    expect(screen.getByText(ZH["workbench.presetsLabel"])).toBeTruthy();
    expect(screen.getByText(ZH["workbench.defaultsLabel"])).toBeTruthy();
    expect(screen.getByText(ZH["workbench.reset"])).toBeTruthy();
    expect(screen.queryByText("Live stage")).toBeNull();
  });
});
