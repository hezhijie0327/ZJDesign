import {
  Button,
  type ButtonProps,
  type ButtonSize,
  type ButtonVariant,
  CopyButton,
  Dropdown,
  IconButton,
  type IconButtonDotTone,
  type IconButtonProps,
  type IconButtonSize,
  type IconButtonVariant,
  Kbd,
  SearchBox,
  Segmented,
  Slider,
  Switch,
  toast,
} from "@hezhijie0327/zjdesign";
import { CARD_TITLE, cn, MONO_CHIP } from "@hezhijie0327/zjdesign/styles";
import { Camera, Save, Search, Settings } from "lucide-react";
import { Children, type ComponentType, Fragment, isValidElement, type ReactNode, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { createFields, type FieldDef } from "../workbench/controls.tsx";
import { formatJsxProps, formatJsxTextChild, jsxExpr } from "../workbench/jsxCode.ts";
import { Workbench, type WorkbenchRenderContext } from "../workbench/Workbench.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

const BUTTON_VARIANTS: readonly ButtonVariant[] = ["primary", "outline", "ghost", "danger", "bare", "field"];
const BUTTON_SIZES: readonly ButtonSize[] = ["md", "sm", "xs"];

export type ButtonDemoIconKey = "none" | "save" | "camera";

export interface ButtonDemoIconSpec {
  Comp: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
  /** Explicit component identifier for snippet JSX and imports — never Function.name. */
  componentName: string;
  importFrom: "lucide-react";
}

export const BUTTON_DEMO_ICONS: Record<Exclude<ButtonDemoIconKey, "none">, ButtonDemoIconSpec> = {
  save: { Comp: Save, componentName: "Save", importFrom: "lucide-react" },
  camera: { Comp: Camera, componentName: "Camera", importFrom: "lucide-react" },
};

export interface ButtonModel {
  label: string;
  variant: ButtonVariant;
  size: ButtonSize;
  disabled: boolean;
  iconKey: ButtonDemoIconKey;
}

export const BUTTON_DEFAULTS: ButtonModel = {
  label: "Save changes",
  variant: "outline",
  size: "md",
  disabled: false,
  iconKey: "save",
};

/** Single pure model -> ButtonProps mapper feeding both Stage <Button {...props}/> and code. */
export function toButtonProps(model: ButtonModel, onAction?: (label: string) => void): ButtonProps {
  const iconSpec =
    model.iconKey === "none"
      ? undefined
      : (BUTTON_DEMO_ICONS[model.iconKey as Exclude<ButtonDemoIconKey, "none">] ?? BUTTON_DEMO_ICONS.save);
  const IconComp = iconSpec?.Comp;
  const iconNode = IconComp ? <IconComp aria-hidden="true" className="size-4" /> : undefined;
  const children: ReactNode =
    iconNode !== undefined ? (
      <>
        {iconNode}
        {model.label === "" ? null : ` ${model.label}`}
      </>
    ) : (
      model.label
    );
  return {
    variant: model.variant,
    size: model.size,
    disabled: model.disabled,
    onClick: () => {
      if (model.disabled) return;
      onAction?.(model.label);
    },
    children,
  };
}

/** Serialize resolved Button children (icon element + label string) as JSX lines and used icon metadata. */
function buttonChildrenInfo(children: ReactNode): { code: string; icons: ButtonDemoIconSpec[] } {
  const allIconSpecs = [...Object.values(BUTTON_DEMO_ICONS), ...Object.values(ICON_BUTTON_DEMO_ICONS)];
  const parts: string[] = [];
  const icons: ButtonDemoIconSpec[] = [];
  const visit = (node: ReactNode) => {
    if (node === null || node === undefined || typeof node === "boolean") return;
    if (typeof node === "string" || typeof node === "number") {
      const text = String(node);
      if (text.length > 0) parts.push(formatJsxTextChild(text));
      return;
    }
    if (isValidElement(node)) {
      if (node.type === Fragment) {
        Children.forEach((node.props as { children?: ReactNode }).children, visit);
        return;
      }
      const spec = allIconSpecs.find((s) => s.Comp === node.type);
      if (spec) {
        if (!icons.some((s) => s.componentName === spec.componentName)) icons.push(spec);
        const cls = (node.props as { className?: string }).className;
        parts.push(`<${spec.componentName} aria-hidden="true"${cls ? ` className="${cls}"` : ""} />`);
      }
    }
  };
  visit(children);
  return { code: parts.join(""), icons };
}

/** Runnable Button snippet from the same resolved ButtonProps as Stage (children + onClick + props). */
export function buttonSnippet({ props }: WorkbenchRenderContext<ButtonModel, ButtonProps>): string {
  const { code: childCode, icons } = buttonChildrenInfo(props.children);
  const serializable: Record<string, unknown> = {
    variant: props.variant,
    size: props.size,
    disabled: props.disabled,
    onClick: jsxExpr('() => console.log("Button clicked")'),
  };
  const attrs = formatJsxProps(serializable, {
    defaults: { variant: "outline", size: "md", disabled: false },
    order: ["variant", "size", "disabled", "onClick"],
  });
  const openTag = `<Button\n${attrs}\n>`;
  const body = childCode ? `${openTag}\n  ${childCode}\n</Button>` : `${openTag}\n</Button>`;
  const byPackage = new Map<string, string[]>();
  for (const icon of icons) {
    const list = byPackage.get(icon.importFrom) ?? [];
    if (!list.includes(icon.componentName)) list.push(icon.componentName);
    byPackage.set(icon.importFrom, list);
  }
  const iconImports = [...byPackage.entries()].map(([pkg, names]) => `import { ${names.join(", ")} } from "${pkg}";`);
  return ['import { Button } from "@hezhijie0327/zjdesign";', ...iconImports, "", body].join("\n");
}

const btnF = createFields<ButtonModel>();

function buildButtonFields(t: ReturnType<typeof useT>["t"]): FieldDef<ButtonModel>[] {
  const contentGroup = t("demo.actions.buttonSectionContent");
  const styleGroup = t("demo.actions.buttonSectionStyle");
  return [
    btnF.text("label", {
      label: t("demo.actions.buttonTextLabel"),
      group: contentGroup,
      span: 2,
    }),
    btnF.segmented("iconKey", {
      label: t("demo.actions.buttonIconLabel"),
      group: contentGroup,
      span: 2,
      options: [
        { value: "none", label: t("demo.actions.buttonIconNone") },
        { value: "save", label: t("demo.actions.buttonIconSave") },
        { value: "camera", label: t("demo.actions.buttonIconCamera") },
      ],
    }),
    btnF.select("variant", {
      label: t("demo.actions.buttonVariantLabel"),
      group: styleGroup,
      hint: t("demo.actions.buttonVariantHint"),
      options: BUTTON_VARIANTS.map((variant) => ({ value: variant, label: variant })),
    }),
    btnF.segmented("size", {
      label: t("demo.actions.buttonSizeLabel"),
      group: styleGroup,
      options: BUTTON_SIZES.map((size) => ({ value: size, label: size })),
    }),
    btnF.boolean("disabled", {
      label: t("button.disabled"),
      group: styleGroup,
    }),
  ];
}

export function ButtonDemo() {
  const { t } = useT();
  const [clickCount, setClickCount] = useState(0);
  const [lastClickLabel, setLastClickLabel] = useState<string | null>(null);
  const fields = buildButtonFields(t);

  const gallery = (
    <div className="space-y-3">
      <p className={CARD_TITLE}>{t("demo.actions.buttonGalleryTitle")}</p>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {BUTTON_VARIANTS.flatMap((variant) =>
          [false, true].map((isDisabled) => (
            <div
              className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-field border border-line p-3"
              key={`${variant}-${String(isDisabled)}`}
            >
              <Button disabled={isDisabled} size="sm" variant={variant}>
                {variant}
              </Button>
              <span className="font-mono text-xs text-ink-3">
                {isDisabled ? `${variant} · ${t("button.disabled")}` : variant}
              </span>
            </div>
          )),
        )}
      </div>
    </div>
  );

  return (
    <Workbench<ButtonModel, ButtonProps>
      code={buttonSnippet}
      codeFilename="Button.tsx"
      codeLang="typescript"
      defaults={BUTTON_DEFAULTS}
      fields={fields}
      gallery={gallery}
      renderStage={({ props }) => (
        <div className="flex min-h-32 items-center justify-center rounded-card border border-line p-6">
          <Button {...props} />
        </div>
      )}
      stageFooter={() => (
        <p
          className="text-center text-xs text-ink-3"
          data-click-count={clickCount}
          data-last-click={lastClickLabel ?? ""}
        >
          {t("demo.actions.buttonClickReadout", {
            count: clickCount,
            label: lastClickLabel ?? t("demo.actions.buttonNeverClicked"),
          })}
        </p>
      )}
      toProps={(m) =>
        toButtonProps(m, (label) => {
          setClickCount((n) => n + 1);
          setLastClickLabel(label);
        })
      }
    />
  );
}

const ICON_BUTTON_VARIANTS: readonly IconButtonVariant[] = ["ghost", "primary", "glass", "bare"];
const ICON_BUTTON_SIZES: readonly IconButtonSize[] = ["md", "sm", "xs"];
const ICON_BUTTON_SHAPES = ["round", "square"] as const;
const ICON_BUTTON_DOTS: readonly ("none" | IconButtonDotTone)[] = ["none", "accent", "ok", "danger"];

export type IconButtonDemoIconKey = "camera" | "settings" | "search";

export const ICON_BUTTON_DEMO_ICONS: Record<IconButtonDemoIconKey, ButtonDemoIconSpec> = {
  camera: { Comp: Camera, componentName: "Camera", importFrom: "lucide-react" },
  settings: { Comp: Settings, componentName: "Settings", importFrom: "lucide-react" },
  search: { Comp: Search, componentName: "Search", importFrom: "lucide-react" },
};

export interface IconButtonModel {
  label: string;
  iconKey: IconButtonDemoIconKey;
  variant: IconButtonVariant;
  size: IconButtonSize;
  shape: "round" | "square";
  active: boolean;
  disabled: boolean;
  dot: "none" | IconButtonDotTone;
}

export const ICON_BUTTON_DEFAULTS: IconButtonModel = {
  label: "Camera",
  iconKey: "camera",
  variant: "ghost",
  size: "md",
  shape: "round",
  active: false,
  disabled: false,
  dot: "none",
};

/** Single pure model -> IconButtonProps mapper feeding both Stage and code. */
export function toIconButtonProps(model: IconButtonModel, onAction?: () => void): IconButtonProps {
  const iconSpec = ICON_BUTTON_DEMO_ICONS[model.iconKey] ?? ICON_BUTTON_DEMO_ICONS.camera;
  const IconComp = iconSpec.Comp;
  return {
    label: model.label,
    variant: model.variant,
    size: model.size,
    shape: model.shape,
    active: model.active,
    disabled: model.disabled,
    dot: model.dot === "none" ? undefined : model.dot,
    onClick: () => {
      if (model.disabled) return;
      onAction?.();
    },
    children: <IconComp aria-hidden="true" className="size-4" />,
  };
}

const ICON_BUTTON_COMPONENT_DEFAULTS: Pick<
  IconButtonProps,
  "variant" | "size" | "shape" | "active" | "disabled" | "dot"
> = {
  variant: "ghost",
  size: "md",
  shape: "round",
  // IconButton active defaults to undefined (non-toggle); explicit false emits aria-pressed="false" and stays in code.
  active: undefined,
  disabled: false,
  dot: undefined,
};

const ICON_BUTTON_SNIPPET_ORDER = [
  "label",
  "variant",
  "size",
  "shape",
  "active",
  "disabled",
  "dot",
  "onClick",
] as const;

/** Runnable IconButton snippet from the same resolved IconButtonProps as Stage. */
export function iconButtonSnippet({ props }: WorkbenchRenderContext<IconButtonModel, IconButtonProps>): string {
  const { code: childCode, icons } = buttonChildrenInfo(props.children);
  const serializable: Record<string, unknown> = {
    label: props.label,
    variant: props.variant,
    size: props.size,
    shape: props.shape,
    active: props.active,
    disabled: props.disabled,
    dot: props.dot,
    onClick: jsxExpr('() => console.log("IconButton clicked")'),
  };
  const attrs = formatJsxProps(serializable, {
    defaults: ICON_BUTTON_COMPONENT_DEFAULTS,
    order: ICON_BUTTON_SNIPPET_ORDER,
  });
  const iconImports = icons.map((s) => `import { ${s.componentName} } from "${s.importFrom}";`);
  const body = childCode ? `<IconButton\n${attrs}\n>\n  ${childCode}\n</IconButton>` : `<IconButton\n${attrs}\n/>`;
  return ['import { IconButton } from "@hezhijie0327/zjdesign";', ...iconImports, "", body].join("\n");
}

const ibF = createFields<IconButtonModel>();

function buildIconButtonFields(t: ReturnType<typeof useT>["t"]): FieldDef<IconButtonModel>[] {
  const contentGroup = t("demo.actions.buttonSectionContent");
  const styleGroup = t("demo.actions.buttonSectionStyle");
  return [
    ibF.text("label", {
      label: t("demo.actions.iconButtonLabelLabel"),
      group: contentGroup,
      span: 2,
    }),
    ibF.segmented("iconKey", {
      label: t("demo.actions.buttonIconLabel"),
      group: contentGroup,
      span: 2,
      options: [
        { value: "camera", label: t("demo.actions.camera") },
        { value: "settings", label: t("demo.actions.settings") },
        { value: "search", label: t("demo.actions.searchLabel") },
      ],
    }),
    ibF.select("variant", {
      label: t("demo.actions.buttonVariantLabel"),
      group: styleGroup,
      options: ICON_BUTTON_VARIANTS.map((variant) => ({ value: variant, label: variant })),
    }),
    ibF.segmented("size", {
      label: t("demo.actions.buttonSizeLabel"),
      group: styleGroup,
      options: ICON_BUTTON_SIZES.map((size) => ({ value: size, label: size })),
    }),
    ibF.segmented("shape", {
      label: t("demo.actions.iconButtonShapeLabel"),
      group: styleGroup,
      span: 2,
      options: ICON_BUTTON_SHAPES.map((shape) => ({ value: shape, label: shape })),
    }),
    ibF.select("dot", {
      label: t("demo.actions.iconButtonDotLabel"),
      group: styleGroup,
      options: ICON_BUTTON_DOTS.map((dot) => ({
        value: dot,
        label: dot === "none" ? t("demo.actions.iconButtonNone") : dot,
      })),
    }),
    ibF.boolean("active", {
      label: t("demo.actions.iconButtonActiveLabel"),
      group: styleGroup,
    }),
    ibF.boolean("disabled", {
      label: t("button.disabled"),
      group: styleGroup,
    }),
  ];
}

export function IconButtonDemo() {
  const { t } = useT();
  const [clickCount, setClickCount] = useState(0);
  const fields = buildIconButtonFields(t);

  const gallery = (
    <div className="space-y-3">
      <p className={CARD_TITLE}>{t("demo.actions.iconButtonGalleryTitle")}</p>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {ICON_BUTTON_VARIANTS.flatMap((variant) =>
          (
            [
              { state: "default", active: false, disabled: false },
              { state: "active", active: true, disabled: false },
              { state: "disabled", active: false, disabled: true },
            ] as const
          ).map(({ state, active, disabled }) => (
            <div
              className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-field border border-line bg-paper paper-optics p-3"
              key={`${variant}-${state}`}
            >
              <IconButton active={active} disabled={disabled} label={`${variant} ${state}`} variant={variant}>
                <Camera aria-hidden="true" className="size-4" />
              </IconButton>
              <span className="font-mono text-xs text-ink-3">
                {state === "disabled"
                  ? `${variant} · ${t("button.disabled")}`
                  : state === "active"
                    ? `${variant} · ${t("demo.actions.iconButtonActiveLabel")}`
                    : variant}
              </span>
            </div>
          )),
        )}
      </div>
    </div>
  );

  return (
    <Workbench<IconButtonModel, IconButtonProps>
      code={iconButtonSnippet}
      codeFilename="IconButton.tsx"
      codeLang="typescript"
      defaults={ICON_BUTTON_DEFAULTS}
      fields={fields}
      gallery={gallery}
      renderStage={({ props }) => (
        <div className="flex min-h-32 items-center justify-center rounded-card border border-line bg-paper paper-optics p-6">
          <IconButton {...props} />
        </div>
      )}
      stageFooter={() => (
        <p className="text-center text-xs text-ink-3" data-icon-click-count={clickCount}>
          {t("demo.actions.iconButtonClickReadout", { count: clickCount })}
        </p>
      )}
      toProps={(m) =>
        toIconButtonProps(m, () => {
          setClickCount((n) => n + 1);
        })
      }
      validate={(m) => (m.label.trim() === "" ? t("demo.actions.iconButtonLabelRequired") : undefined)}
    />
  );
}

export function SegmentedDemo() {
  const { t } = useT();
  const [segment, setSegment] = useState<"quick" | "pro">("quick");
  return (
    <DemoCard>
      <Segmented
        label={t("control.mode")}
        onChange={setSegment}
        options={[
          { value: "quick", label: t("control.quick") },
          { value: "pro", label: t("control.pro") },
        ]}
        value={segment}
      />
    </DemoCard>
  );
}

export function SwitchDemo() {
  const { t } = useT();
  const [on, setOn] = useState(true);
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow>
          <Switch checked={on} label={t("demo.actions.switchLabel")} onChange={setOn} />
        </DemoRow>
        <DemoRow label={t("demo.actions.stateDisabled")}>
          <div className="flex flex-wrap items-center gap-6">
            <Switch checked={false} disabled label={t("demo.actions.switchOff")} onChange={() => {}} />
            <Switch checked disabled label={t("demo.actions.switchOn")} onChange={() => {}} />
          </div>
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function SliderDemo() {
  const { t } = useT();
  const [value, setValue] = useState(72);
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow>
          <Slider
            display={`${value}%`}
            label={t("control.volume")}
            max={100}
            min={0}
            onChange={setValue}
            value={value}
          />
        </DemoRow>
        <DemoRow label={t("demo.actions.stateDisabled")}>
          <Slider disabled display="40%" label={t("control.volume")} max={100} min={0} onChange={() => {}} value={40} />
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function DropdownDemo() {
  const { t } = useT();
  const [device, setDevice] = useState("a");
  return (
    <DemoCard>
      <Dropdown
        label={t("control.device")}
        onChange={setDevice}
        options={[
          { value: "a", label: t("device.macbook") },
          { value: "b", label: t("device.display") },
        ]}
        value={device}
      />
    </DemoCard>
  );
}

export function SearchBoxDemo() {
  const { t } = useT();
  const [query, setQuery] = useState("");
  return (
    <DemoCard>
      <div className="space-y-4">
        <SearchBox
          label={t("demo.actions.searchLabel")}
          onChange={setQuery}
          onSubmit={(q) => {
            toast(t("demo.actions.searchedToast").replace("{q}", q));
          }}
          placeholder={t("control.device")}
          suggestions={[
            { value: "macbook", label: t("device.macbook") },
            { value: "display", label: t("device.display") },
          ]}
          value={query}
        />
        <DemoRow label={t("demo.actions.searchPanel")}>
          <SearchBox
            label={t("demo.actions.searchLabel")}
            onChange={setQuery}
            onClear={() => setQuery("")}
            value={query}
            variant="panel"
          />
        </DemoRow>
      </div>
    </DemoCard>
  );
}

export function KbdDemo() {
  const { t } = useT();
  return (
    <DemoCard className="space-y-5">
      <DemoRow label={t("demo.actions.kbdStandalone")}>
        <div className="flex flex-wrap items-center gap-2.5" data-kbd-standalone="">
          <Kbd as="kbd">Esc</Kbd>
          <Kbd as="kbd">⌘</Kbd>
          <Kbd>K</Kbd>
          <Kbd>Enter</Kbd>
          <Kbd as="kbd">←</Kbd>
          <Kbd as="kbd">→</Kbd>
        </div>
      </DemoRow>
      <DemoRow label={t("demo.actions.kbdCombos")}>
        <div className="flex flex-wrap items-center gap-3">
          <span className={cn(MONO_CHIP, "gap-1.5")}>
            <Kbd bare>Ctrl</Kbd>
            <span aria-hidden="true" className="text-ink-3/60">
              +
            </span>
            <Kbd bare>K</Kbd>
          </span>
          <span className={cn(MONO_CHIP, "gap-1.5")}>
            <Kbd bare>⌘</Kbd>
            <span aria-hidden="true" className="text-ink-3/60">
              +
            </span>
            <Kbd bare>⇧</Kbd>
            <span aria-hidden="true" className="text-ink-3/60">
              +
            </span>
            <Kbd bare>P</Kbd>
          </span>
          <span className="text-sm text-ink-2">{t("label.keybinds")}</span>
        </div>
      </DemoRow>
    </DemoCard>
  );
}

export function CopyButtonDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-3">
        <CopyButton label={t("label.copy")} value="hello zjdesign" />
        <CopyButton
          icon={<Save aria-hidden="true" className="size-3.5" />}
          label={t("label.copy")}
          text={t("label.copy")}
          value="npm install @hezhijie0327/zjdesign"
          variant="pill"
        />
      </div>
    </DemoCard>
  );
}
