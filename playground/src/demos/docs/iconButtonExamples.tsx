// JSX scenario examples for IconButton documentation — imported ONLY by the lazy
// actions demo chunk (never by pure doc metadata modules or App/HomePage).

import { IconButton, type IconButtonProps } from "@hezhijie0327/zjdesign";
import {
  Bell,
  Check,
  CircleAlert,
  CircleCheck,
  type LucideProps,
  Maximize2,
  Minus,
  Pin,
  Play,
  Plus,
  RefreshCw,
  Send,
  Settings,
  Share2,
} from "lucide-react";
import type { ComponentType } from "react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";
import { formatJsxProps } from "../../workbench/jsxCode.ts";

interface IconGlyphSpec {
  Comp: ComponentType<LucideProps>;
  componentName: string;
  importFrom: "lucide-react";
}

const glyph = (Comp: ComponentType<LucideProps>, componentName: string): IconGlyphSpec => ({
  Comp,
  componentName,
  importFrom: "lucide-react",
});

const ICONS = {
  settings: glyph(Settings, "Settings"),
  send: glyph(Send, "Send"),
  play: glyph(Play, "Play"),
  pin: glyph(Pin, "Pin"),
  share: glyph(Share2, "Share2"),
  bell: glyph(Bell, "Bell"),
  checkCircle: glyph(CircleCheck, "CircleCheck"),
  refresh: glyph(RefreshCw, "RefreshCw"),
  alert: glyph(CircleAlert, "CircleAlert"),
  minus: glyph(Minus, "Minus"),
  plus: glyph(Plus, "Plus"),
  maximize: glyph(Maximize2, "Maximize2"),
  check: glyph(Check, "Check"),
} satisfies Record<string, IconGlyphSpec>;

const PROP_ORDER = ["label", "variant", "size", "shape", "active", "expanded", "dot", "dotPulse", "disabled"] as const;

interface ExampleItem {
  props: Omit<IconButtonProps, "children">;
  icon: IconGlyphSpec;
}

function iconTagLines(item: ExampleItem): string[] {
  const attrs = formatJsxProps(item.props, { order: PROP_ORDER });
  const attrLines = attrs ? attrs.split("\n") : [];
  return [
    "<IconButton",
    ...attrLines.map((line) => `  ${line}`),
    ">",
    `  <${item.icon.componentName} aria-hidden="true" className="size-4" />`,
    "</IconButton>",
  ];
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
    const list = byPackage.get(item.icon.importFrom) ?? [];
    if (!list.includes(item.icon.componentName)) list.push(item.icon.componentName);
    byPackage.set(item.icon.importFrom, list);
  }
  const iconImports = [...byPackage.entries()].map(([pkg, names]) => `import { ${names.join(", ")} } from "${pkg}";`);

  const codeLines: string[] = [];
  config.items.forEach((item, index) => {
    if (index > 0) codeLines.push("");
    const lines = iconTagLines(item).map((line) => `      ${line}`);
    codeLines.push(...lines);
  });

  const code = [
    'import { IconButton } from "@hezhijie0327/zjdesign";',
    ...iconImports,
    "",
    `export function ${config.exportName}() {`,
    "  return (",
    `    <div className="${config.groupClass}">`,
    ...codeLines,
    "    </div>",
    "  );",
    "}",
    "",
  ].join("\n");

  const specimen = (
    <div className={config.groupClass}>
      {config.items.map((item) => {
        const key = `${item.props.label}|${item.props.variant ?? ""}|${item.props.size ?? ""}|${item.props.shape ?? ""}|${String(item.props.active ?? "")}|${String(item.props.expanded ?? "")}|${item.props.dot ?? ""}`;
        return (
          <IconButton key={key} {...item.props}>
            <item.icon.Comp aria-hidden="true" className="size-4" />
          </IconButton>
        );
      })}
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

const MATERIAL_ROLES_GROUP = "flex flex-wrap items-center gap-3";

/** Four scenario examples — unique filenames, none named IconButton.tsx. */
export const iconButtonExamples: readonly DemoDocExample[] = [
  defineExample({
    id: "material-roles",
    filename: "IconButtonMaterials.tsx",
    exportName: "IconButtonMaterials",
    titleKey: "demo.actions.iconButtonDocExampleMaterialsTitle",
    rationaleKey: "demo.actions.iconButtonDocExampleMaterialsWhy",
    groupClass: MATERIAL_ROLES_GROUP,
    items: [
      { props: { label: "Panel settings", variant: "ghost" }, icon: ICONS.settings },
      { props: { label: "Send message", variant: "primary" }, icon: ICONS.send },
      { props: { label: "Play preview", variant: "glass" }, icon: ICONS.play },
    ],
  }),
  defineExample({
    id: "toggle-vs-trigger",
    filename: "IconButtonToggleTrigger.tsx",
    exportName: "IconButtonToggleTrigger",
    titleKey: "demo.actions.iconButtonDocExampleToggleTitle",
    rationaleKey: "demo.actions.iconButtonDocExampleToggleWhy",
    groupClass: "flex flex-wrap items-center gap-3",
    items: [
      { props: { label: "Pin panel", active: false }, icon: ICONS.pin },
      { props: { label: "Pin panel", active: true }, icon: ICONS.pin },
      // expanded defined suppresses aria-pressed even when active is also passed
      { props: { label: "Share menu", expanded: true, active: true }, icon: ICONS.share },
    ],
  }),
  defineExample({
    id: "status-dot-pulse",
    filename: "IconButtonStatusDot.tsx",
    exportName: "IconButtonStatusDot",
    titleKey: "demo.actions.iconButtonDocExampleDotTitle",
    rationaleKey: "demo.actions.iconButtonDocExampleDotWhy",
    groupClass: "flex flex-wrap items-center gap-3",
    items: [
      { props: { label: "Inbox (2 unread)", dot: "accent" }, icon: ICONS.bell },
      { props: { label: "Build passed", dot: "ok" }, icon: ICONS.checkCircle },
      { props: { label: "Indexing (running)", dot: "accent", dotPulse: true }, icon: ICONS.refresh },
      { props: { label: "Connection issue", dot: "danger" }, icon: ICONS.alert },
    ],
  }),
  defineExample({
    id: "sizes-shapes-toolbar",
    filename: "IconButtonToolbarSizes.tsx",
    exportName: "IconButtonToolbarSizes",
    titleKey: "demo.actions.iconButtonDocExampleToolbarTitle",
    rationaleKey: "demo.actions.iconButtonDocExampleToolbarWhy",
    groupClass: "flex flex-wrap items-center gap-2",
    items: [
      { props: { label: "Zoom out", variant: "ghost", size: "sm", shape: "square" }, icon: ICONS.minus },
      { props: { label: "Add layer", variant: "ghost", size: "xs", shape: "square" }, icon: ICONS.plus },
      { props: { label: "Fit to screen", variant: "glass", size: "sm", shape: "square" }, icon: ICONS.maximize },
      { props: { label: "Confirm", variant: "primary", size: "sm", shape: "square" }, icon: ICONS.check },
    ],
  }),
];
