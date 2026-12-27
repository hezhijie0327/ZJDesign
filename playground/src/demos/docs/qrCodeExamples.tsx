// JSX scenario examples for QRCode documentation — imported ONLY by the lazy
// QR demo chunk (never by pure doc metadata modules or App/HomePage).
// Examples intentionally leave `lightbox` unset so they never add data-zjs-figure
// items to the Workbench's 5-item shared Lightbox gallery (see behavior/api notes
// for the LightboxRoot + lightbox composition contract).

import { QRCode, type QRCodeProps, type WifiQrOptions, wifiQrValue } from "@hezhijie0327/zjdesign";
import { Coffee, Link2, type LucideProps, Star, Wifi } from "lucide-react";
import type { ComponentType } from "react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";
import { formatJsxProps, formatJsxTextChild, jsxExpr } from "../../workbench/jsxCode.ts";

interface QrIconSpec {
  Comp: ComponentType<LucideProps>;
  /** Explicit source component identifier for code strings — never Function.name. */
  componentName: string;
  importFrom: "lucide-react";
}

const iconSpec = (Comp: ComponentType<LucideProps>, componentName: string): QrIconSpec => ({
  Comp,
  componentName,
  importFrom: "lucide-react",
});

const ICONS = {
  link: iconSpec(Link2, "Link2"),
  coffee: iconSpec(Coffee, "Coffee"),
  wifi: iconSpec(Wifi, "Wifi"),
  star: iconSpec(Star, "Star"),
} satisfies Record<string, QrIconSpec>;

interface QrGlyphNode {
  spec: QrIconSpec;
  color?: string;
  strokeWidth?: number;
}

interface QrExampleItem {
  value?: string;
  wifi?: WifiQrOptions;
  props: Omit<QRCodeProps, "value" | "icon" | "cornerIcon">;
  icon?: QrGlyphNode;
  cornerIcon?: QrGlyphNode;
  caption: string;
}

const PROP_ORDER = [
  "value",
  "size",
  "margin",
  "bg",
  "color",
  "dotStyle",
  "dotFusion",
  "eyeStyle",
  "eyeColor",
  "alignmentColor",
  "ecc",
  "version",
  "icon",
  "iconBadgeBg",
  "iconShape",
  "cornerIcon",
  "cornerPositions",
] as const;

const ITEM_BOX_CLASS = "flex flex-col items-center gap-2";

function glyphProps(node: QrGlyphNode): { color?: string; strokeWidth?: number } {
  return {
    ...(node.color !== undefined ? { color: node.color } : {}),
    ...(node.strokeWidth !== undefined ? { strokeWidth: node.strokeWidth } : {}),
  };
}

function glyphJsxExpr(node: QrGlyphNode) {
  const colorAttr = node.color !== undefined ? ` color="${node.color}"` : "";
  const strokeAttr = node.strokeWidth !== undefined ? ` strokeWidth={${node.strokeWidth}}` : "";
  return jsxExpr(`<${node.spec.componentName}${colorAttr}${strokeAttr} />`);
}

function wifiCallCode(options: WifiQrOptions): string {
  const entries = Object.entries(options)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => `${k}: ${JSON.stringify(v)}`);
  return `wifiQrValue({ ${entries.join(", ")} })`;
}

function itemProps(item: QrExampleItem): Record<string, unknown> {
  return {
    value: item.wifi ? jsxExpr(wifiCallCode(item.wifi)) : item.value,
    ...item.props,
    icon: item.icon ? glyphJsxExpr(item.icon) : undefined,
    cornerIcon: item.cornerIcon ? glyphJsxExpr(item.cornerIcon) : undefined,
  };
}

function itemSpecimenProps(item: QrExampleItem): QRCodeProps {
  return {
    value: item.wifi ? wifiQrValue(item.wifi) : (item.value ?? ""),
    ...item.props,
    icon: item.icon ? <item.icon.spec.Comp {...glyphProps(item.icon)} /> : undefined,
    cornerIcon: item.cornerIcon ? <item.cornerIcon.spec.Comp {...glyphProps(item.cornerIcon)} /> : undefined,
  };
}

function itemCodeLines(item: QrExampleItem): string[] {
  const indent = "        ";
  const attrs = formatJsxProps(itemProps(item), { order: PROP_ORDER });
  const attrLines = attrs ? attrs.split("\n").map((line) => `${indent}${line}`) : [];
  return [
    `      <div className="${ITEM_BOX_CLASS}">`,
    `${indent}<QRCode`,
    ...attrLines,
    `${indent}/>`,
    `${indent}<span className="font-mono text-xs text-ink-3">${formatJsxTextChild(item.caption)}</span>`,
    "      </div>",
  ];
}

function defineExample(config: {
  id: string;
  filename: string;
  exportName: string;
  titleKey: DemoDocExample["titleKey"];
  rationaleKey: DemoDocExample["rationaleKey"];
  items: readonly QrExampleItem[];
}): DemoDocExample {
  const byPackage = new Map<string, string[]>();
  for (const item of config.items) {
    for (const glyph of [item.icon, item.cornerIcon]) {
      if (!glyph) continue;
      const list = byPackage.get(glyph.spec.importFrom) ?? [];
      if (!list.includes(glyph.spec.componentName)) list.push(glyph.spec.componentName);
      byPackage.set(glyph.spec.importFrom, list);
    }
  }
  const iconImports = [...byPackage.entries()]
    .sort(([a], [b]) => a.localeCompare(b, "en"))
    .map(([pkg, names]) => `import { ${names.sort().join(", ")} } from "${pkg}";`);

  const usesWifi = config.items.some((item) => item.wifi !== undefined);
  const packageImport = usesWifi
    ? 'import { QRCode, wifiQrValue } from "@hezhijie0327/zjdesign";'
    : 'import { QRCode } from "@hezhijie0327/zjdesign";';

  const groupClass = "flex flex-wrap items-center justify-center gap-5";
  const bodyLines: string[] = [];
  config.items.forEach((item, index) => {
    if (index > 0) bodyLines.push("");
    bodyLines.push(...itemCodeLines(item));
  });

  const code = [
    packageImport,
    ...iconImports,
    "",
    `export function ${config.exportName}() {`,
    "  return (",
    `    <div className="${groupClass}">`,
    ...bodyLines,
    "    </div>",
    "  );",
    "}",
    "",
  ].join("\n");

  const specimen = (
    <div className={groupClass}>
      {config.items.map((item) => (
        <div className={ITEM_BOX_CLASS} key={item.caption}>
          <QRCode {...itemSpecimenProps(item)} />
          <span className="font-mono text-xs text-ink-3">{item.caption}</span>
        </div>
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

/** Five scenario examples — unique filenames, none named QRCode.tsx, zero data-zjs-figure items. */
export const qrCodeExamples: readonly DemoDocExample[] = [
  defineExample({
    id: "token-shapes",
    filename: "QRToneAndShapes.tsx",
    exportName: "QRToneAndShapes",
    titleKey: "demo.data.qrCodeDocExampleShapesTitle",
    rationaleKey: "demo.data.qrCodeDocExampleShapesWhy",
    items: [
      { value: "https://www.zhijie.online", props: {}, caption: "Default · square fused" },
      {
        value: "https://www.zhijie.online",
        props: { alignmentColor: "var(--accent)", dotStyle: "rounded", eyeStyle: "rounded" },
        caption: "Amber · rounded fused",
      },
      {
        value: "https://www.zhijie.online",
        props: { dotFusion: false, dotStyle: "circle", eyeStyle: "circle" },
        caption: "Circle · separate dots",
      },
    ],
  }),
  defineExample({
    id: "print-monochrome",
    filename: "QRMonochromePrint.tsx",
    exportName: "QRMonochromePrint",
    titleKey: "demo.data.qrCodeDocExampleMonoTitle",
    rationaleKey: "demo.data.qrCodeDocExampleMonoWhy",
    items: [
      {
        value: "https://www.zhijie.online",
        props: {
          alignmentColor: "var(--ink)",
          bg: "var(--paper)",
          color: "var(--ink)",
          eyeColor: "var(--ink)",
          size: 144,
        },
        caption: "Monochrome · ISO QZ 4",
      },
      {
        value: "https://www.zhijie.online",
        props: {
          alignmentColor: "var(--ink)",
          bg: "var(--paper)",
          color: "var(--ink)",
          dotFusion: false,
          dotStyle: "square",
          eyeColor: "var(--ink)",
          margin: 4,
          size: 144,
        },
        caption: "Crisp separated · QZ 5",
      },
    ],
  }),
  defineExample({
    id: "center-brand-icon",
    filename: "QRCenterBrandIcon.tsx",
    exportName: "QRCenterBrandIcon",
    titleKey: "demo.data.qrCodeDocExampleCenterIconTitle",
    rationaleKey: "demo.data.qrCodeDocExampleCenterIconWhy",
    items: [
      {
        value: "https://www.zhijie.online",
        props: {
          dotStyle: "rounded",
          eyeStyle: "rounded",
          iconBadgeBg: "var(--paper)",
          iconShape: "roundedSquare",
          size: 136,
        },
        icon: { spec: ICONS.link, color: "var(--accent)" },
        caption: "Rounded square · paper badge",
      },
      {
        value: "https://www.zhijie.online",
        props: {
          dotStyle: "rounded",
          eyeStyle: "rounded",
          iconBadgeBg: "transparent",
          iconShape: "circle",
          size: 136,
        },
        icon: { spec: ICONS.coffee },
        caption: "Transparent · inherited accent",
      },
    ],
  }),
  defineExample({
    id: "corner-icons",
    filename: "QRCornerEyeIcons.tsx",
    exportName: "QRCornerEyeIcons",
    titleKey: "demo.data.qrCodeDocExampleCornerIconsTitle",
    rationaleKey: "demo.data.qrCodeDocExampleCornerIconsWhy",
    items: [
      {
        value: "https://www.zhijie.online",
        props: { dotStyle: "rounded", eyeColor: "var(--ink)", size: 136 },
        cornerIcon: { spec: ICONS.wifi, color: "var(--paper)", strokeWidth: 3 },
        caption: "All 3 eyes · default positions",
      },
      {
        value: "https://www.zhijie.online",
        props: { cornerPositions: ["topLeft"], dotStyle: "rounded", eyeColor: "var(--ink)", size: 136 },
        cornerIcon: { spec: ICONS.star, color: "var(--paper)", strokeWidth: 3 },
        caption: "Top-left only · 1 of 3 eyes",
      },
    ],
  }),
  defineExample({
    id: "wifi-payload",
    filename: "QRWifiJoinPayload.tsx",
    exportName: "QRWifiJoinPayload",
    titleKey: "demo.data.qrCodeDocExampleWifiTitle",
    rationaleKey: "demo.data.qrCodeDocExampleWifiWhy",
    items: [
      {
        wifi: { ssid: "ZJDesign", password: "ZJDesign", encryption: "WPA2/WPA3" },
        props: { dotStyle: "rounded", eyeStyle: "rounded", iconShape: "roundedSquare", size: 144 },
        icon: { spec: ICONS.wifi, color: "var(--accent)" },
        caption: "WPA2/WPA3 personal",
      },
      {
        wifi: { ssid: "ZJGuest", encryption: "nopass" },
        props: { dotStyle: "rounded", eyeStyle: "rounded", size: 128 },
        caption: "Open network · nopass",
      },
    ],
  }),
];
