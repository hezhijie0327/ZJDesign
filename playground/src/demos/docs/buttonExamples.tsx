// JSX scenario examples for Button documentation — imported ONLY by the lazy
// actions demo chunk (never by pure metadata files, App or HomePage).

import { Button, type ButtonProps } from "@hezhijie0327/zjdesign";
import { Download, type LucideProps, Save, Trash2 } from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";
import { formatJsxProps, formatJsxTextChild } from "../../workbench/jsxCode.ts";

interface ButtonIconSpec {
  Comp: ComponentType<LucideProps>;
  componentName: string;
  importFrom: "lucide-react";
}

const ICONS = {
  save: { Comp: Save, componentName: "Save", importFrom: "lucide-react" },
  download: { Comp: Download, componentName: "Download", importFrom: "lucide-react" },
  trash: { Comp: Trash2, componentName: "Trash2", importFrom: "lucide-react" },
} satisfies Record<string, ButtonIconSpec>;

const PROP_ORDER = ["variant", "size", "disabled"] as const;

interface ExampleItem {
  props: Omit<ButtonProps, "children">;
  label?: string;
  icon?: ButtonIconSpec;
}

function itemChildren(item: ExampleItem): ReactNode {
  if (!item.icon) return item.label ?? null;
  const iconEl = <item.icon.Comp aria-hidden="true" className="size-4" />;
  return item.label !== undefined ? (
    <>
      {iconEl}
      {` ${item.label}`}
    </>
  ) : (
    iconEl
  );
}

function itemCodeChild(item: ExampleItem): string {
  const iconCode = item.icon ? `<${item.icon.componentName} aria-hidden="true" className="size-4" />` : "";
  if (item.icon && item.label !== undefined) return `${iconCode}${formatJsxTextChild(` ${item.label}`)}`;
  if (item.icon) return iconCode;
  return formatJsxTextChild(item.label ?? "");
}

function itemTagLines(item: ExampleItem): string[] {
  const attrs = formatJsxProps(item.props, { order: PROP_ORDER });
  const attrLines = attrs ? attrs.split("\n") : [];
  const childCode = itemCodeChild(item);
  return ["<Button", ...attrLines.map((line) => `  ${line}`), ">", `  ${childCode}`, "</Button>"];
}

function defineExample(config: {
  id: string;
  filename: string;
  exportName: string;
  titleKey: DemoDocExample["titleKey"];
  rationaleKey: DemoDocExample["rationaleKey"];
  groupClass: string;
  items: readonly ExampleItem[];
}): DemoDocExample {
  const byPackage = new Map<string, string[]>();
  for (const item of config.items) {
    if (!item.icon) continue;
    const list = byPackage.get(item.icon.importFrom) ?? [];
    if (!list.includes(item.icon.componentName)) list.push(item.icon.componentName);
    byPackage.set(item.icon.importFrom, list);
  }
  const iconImports = [...byPackage.entries()].map(([pkg, names]) => `import { ${names.join(", ")} } from "${pkg}";`);

  const itemBlocks = config.items.map((item) =>
    itemTagLines(item)
      .map((line) => `      ${line}`)
      .join("\n"),
  );

  const code = [
    'import { Button } from "@hezhijie0327/zjdesign";',
    ...iconImports,
    "",
    `export function ${config.exportName}() {`,
    "  return (",
    `    <div className="${config.groupClass}">`,
    itemBlocks.join("\n\n"),
    "    </div>",
    "  );",
    "}",
    "",
  ].join("\n");

  const specimen = (
    <div className={config.groupClass}>
      {config.items.map((item) => (
        <Button key={`${item.props.variant}-${item.props.size ?? "md"}-${item.label ?? "icon"}`} {...item.props}>
          {itemChildren(item)}
        </Button>
      ))}
    </div>
  );

  return {
    id: config.id,
    titleKey: config.titleKey,
    rationaleKey: config.rationaleKey,
    filename: config.filename,
    code,
    specimen,
  };
}

export const buttonExamples: readonly DemoDocExample[] = [
  defineExample({
    id: "material-action-roles",
    filename: "ButtonActionRoles.tsx",
    exportName: "ButtonActionRoles",
    titleKey: "demo.actions.buttonDocExRolesTitle",
    rationaleKey: "demo.actions.buttonDocExRolesWhy",
    groupClass: "flex flex-wrap items-center gap-2.5",
    items: [
      { props: { variant: "primary" }, label: "Publish update" },
      { props: { variant: "outline" }, label: "Preview" },
      { props: { variant: "ghost" }, label: "Dismiss" },
      { props: { variant: "danger" }, label: "Delete workspace" },
      { props: { variant: "field" }, label: "Choose date" },
      { props: { variant: "bare" }, label: "Bare action" },
    ],
  }),
  defineExample({
    id: "icon-label-disabled",
    filename: "ButtonIconLabelStates.tsx",
    exportName: "ButtonIconLabelStates",
    titleKey: "demo.actions.buttonDocExIconTitle",
    rationaleKey: "demo.actions.buttonDocExIconWhy",
    groupClass: "flex flex-wrap items-center gap-3",
    items: [
      { props: { variant: "primary" }, label: "Save draft", icon: ICONS.save },
      { props: { variant: "outline", disabled: true }, label: "Export report", icon: ICONS.download },
      { props: { variant: "danger" }, label: "Delete draft", icon: ICONS.trash },
    ],
  }),
  defineExample({
    id: "size-tiers",
    filename: "ButtonSizeTiers.tsx",
    exportName: "ButtonSizeTiers",
    titleKey: "demo.actions.buttonDocExSizeTitle",
    rationaleKey: "demo.actions.buttonDocExSizeWhy",
    groupClass: "flex flex-wrap items-center gap-3",
    items: [
      { props: { variant: "outline", size: "md" }, label: "Medium md" },
      { props: { variant: "outline", size: "sm" }, label: "Small sm" },
      { props: { variant: "outline", size: "xs" }, label: "Extra small xs" },
    ],
  }),
  defineExample({
    id: "press-vs-hover",
    filename: "ButtonPressHoverFeedback.tsx",
    exportName: "ButtonPressHoverFeedback",
    titleKey: "demo.actions.buttonDocExMotionTitle",
    rationaleKey: "demo.actions.buttonDocExMotionWhy",
    groupClass: "flex flex-wrap items-center gap-3",
    items: [
      { props: { variant: "primary" }, label: "Send update" },
      { props: { variant: "outline" }, label: "Open preview" },
      { props: { variant: "field" }, label: "Pick color" },
    ],
  }),
];
