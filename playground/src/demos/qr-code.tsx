import {
  Button,
  dotStylePath,
  finderPathD,
  IconButton,
  Input,
  LightboxRoot,
  QRCODE_CORNER_POSITIONS,
  QRCODE_DOT_STYLES,
  QRCODE_EYE_STYLES,
  QRCode,
  type QRCodeCornerPosition,
  type QRCodeDotStyle,
  type QRCodeEyeStyle,
  type QRCodeProps,
  Segmented,
  type WifiQrEncryption,
  wifiQrValue,
} from "@hezhijie0327/zjdesign";
import { CARD_TITLE, CHIP_OUTLINE, CHIP_OUTLINE_ACTIVE, CHIP_OUTLINE_IDLE, cn } from "@hezhijie0327/zjdesign/styles";
import { SiAlipay, SiWechat } from "@icons-pack/react-simple-icons";
import { Coffee, Download, Eye, EyeOff, Heart, Link2, Star, Wifi } from "lucide-react";
import { type ComponentType, isValidElement, type ReactNode, useRef, useState } from "react";
import { encode } from "uqr";
import type { StringKey } from "../lib/i18n/en.ts";
import { useT } from "../lib/i18n.tsx";
import { createFields, type FieldDef, VisualChoice } from "../workbench/controls.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { rasterizeSvgToPngBlob, serializeSvgForExport, triggerBlobDownload } from "../workbench/exportSvg.ts";
import { formatJsxProps, jsxExpr } from "../workbench/jsxCode.ts";
import { BG_SWATCHES, INK_SWATCHES, tokenSwatches } from "../workbench/swatches.ts";
import { Workbench, type WorkbenchRenderContext } from "../workbench/Workbench.tsx";
import { qrCodeDocData } from "./docs/qrCodeDocData.ts";
import { qrCodeExamples } from "./docs/qrCodeExamples.tsx";

type QrDemoIconKey = "wechat" | "alipay" | "wifi" | "coffee" | "link" | "heart" | "star";
type QrPlacement = "none" | "center" | "corners";
type QrEccSetting = "auto" | "L" | "M" | "Q" | "H";
type QrEffectiveEcc = "L" | "M" | "Q" | "H";
type QrEapMethod = "PEAP" | "TTLS" | "TLS";
type QrPhase2Method = "MSCHAPV2" | "GTC" | "TLS";

interface QrDemoIconSpec {
  Comp: ComponentType<{ color?: string; className?: string; strokeWidth?: number | string }>;
  /** Explicit source component name — never Function.name (minifies in production bundles). */
  componentName: string;
  /** Package import specifier the icon comes from (used by snippet imports in fidelity pass). */
  importFrom: "lucide-react" | "@icons-pack/react-simple-icons";
  /** Lucide stroke glyphs get a heavier stroke inside tiny 2.3-module corner cores. */
  stroke?: boolean;
  labelKey: StringKey;
}

export const QR_DEMO_ICONS: Record<QrDemoIconKey, QrDemoIconSpec> = {
  wechat: {
    Comp: SiWechat,
    componentName: "SiWechat",
    importFrom: "@icons-pack/react-simple-icons",
    labelKey: "demo.data.qrCodeIconWechat",
  },
  alipay: {
    Comp: SiAlipay,
    componentName: "SiAlipay",
    importFrom: "@icons-pack/react-simple-icons",
    labelKey: "demo.data.qrCodeIconAlipay",
  },
  wifi: {
    Comp: Wifi,
    componentName: "Wifi",
    importFrom: "lucide-react",
    labelKey: "demo.data.qrCodeIconWifi",
    stroke: true,
  },
  coffee: {
    Comp: Coffee,
    componentName: "Coffee",
    importFrom: "lucide-react",
    labelKey: "demo.data.qrCodeIconCoffee",
    stroke: true,
  },
  link: {
    Comp: Link2,
    componentName: "Link2",
    importFrom: "lucide-react",
    labelKey: "demo.data.qrCodeIconLink",
    stroke: true,
  },
  heart: {
    Comp: Heart,
    componentName: "Heart",
    importFrom: "lucide-react",
    labelKey: "demo.data.qrCodeIconHeart",
    stroke: true,
  },
  star: {
    Comp: Star,
    componentName: "Star",
    importFrom: "lucide-react",
    labelKey: "demo.data.qrCodeIconStar",
    stroke: true,
  },
};

const QR_DEMO_ICON_KEYS: readonly QrDemoIconKey[] = ["wechat", "alipay", "wifi", "coffee", "link", "heart", "star"];

export interface QRModel {
  mode: "text" | "wifi";
  textValue: string;
  ssid: string;
  password: string;
  encryption: WifiQrEncryption;
  hidden: boolean;
  saeIdentifier: string;
  saePkPublicKey: string;
  identity: string;
  anonymousIdentity: string;
  eapMethod: QrEapMethod;
  phase2Method: QrPhase2Method;
  domain: string;
  placement: QrPlacement;
  iconKey: QrDemoIconKey;
  cornerSelection: QRCodeCornerPosition[];
  color: string;
  bg: string;
  iconColor: string;
  iconBadgeBg: string | undefined;
  iconShape: "circle" | "roundedSquare";
  ecc: QrEccSetting;
  dotStyle: QRCodeDotStyle;
  eyeStyle: QRCodeEyeStyle;
  dotAuto: boolean;
  dotFusion: boolean;
  eyeColor: string;
  alignmentColor: string | undefined;
  margin: string;
  version: string;
}

export const QR_DEFAULTS: QRModel = {
  mode: "text",
  textValue: "https://www.zhijie.online",
  ssid: "ZJDesign",
  password: "ZJDesign",
  encryption: "WPA2/WPA3",
  hidden: false,
  saeIdentifier: "",
  saePkPublicKey: "",
  identity: "alice",
  anonymousIdentity: "anon",
  eapMethod: "PEAP",
  phase2Method: "MSCHAPV2",
  domain: "corp.example",
  placement: "center",
  iconKey: "link",
  cornerSelection: [...QRCODE_CORNER_POSITIONS],
  color: "var(--ink)",
  bg: "var(--paper)",
  iconColor: "var(--accent)",
  iconBadgeBg: undefined,
  iconShape: "roundedSquare",
  ecc: "auto",
  dotStyle: "rounded",
  eyeStyle: "rounded",
  dotAuto: true,
  dotFusion: true,
  eyeColor: "var(--accent)",
  alignmentColor: "var(--ok)",
  margin: "3",
  version: "auto",
};

const QR_ALIGN_SWATCHES = tokenSwatches([
  "--ink",
  "--accent",
  "--ok",
  "--chart-iris",
  "--chart-plum",
  "--danger",
  "--ink-2",
]);
const QR_ICON_SWATCHES = tokenSwatches([
  "--accent",
  "--accent-strong",
  "--accent-contrast",
  "--ink",
  "--paper",
  "--ok",
  "--danger",
]);

const QR_DOT_LABELS: Record<QRCodeDotStyle, StringKey> = {
  circle: "demo.data.qrCodeDotCircle",
  rounded: "demo.data.qrCodeDotRounded",
  square: "demo.data.qrCodeDotSquare",
};

const QR_EYE_LABELS: Record<QRCodeEyeStyle, StringKey> = {
  circle: "demo.data.qrCodeEyeCircle",
  rounded: "demo.data.qrCodeEyeRounded",
  square: "demo.data.qrCodeEyeSquare",
};

const QR_WIFI_ENCRYPTION_OPTIONS: readonly { value: WifiQrEncryption; label: string }[] = [
  { label: "WPA/WPA2/WPA3-Personal", value: "WPA2/WPA3" },
  { label: "WPA3-Personal only", value: "WPA3" },
  { label: "WPA2/WPA3-Enterprise", value: "WPA2-EAP" },
  { label: "WPA3-Enterprise", value: "WPA3-EAP" },
  { label: "WEP", value: "WEP" },
  { label: "Open (nopass)", value: "nopass" },
];

const QR_WIFI_EAP_OPTIONS: readonly { value: QrEapMethod; label: string }[] = [
  { label: "PEAP", value: "PEAP" },
  { label: "TTLS", value: "TTLS" },
  { label: "TLS", value: "TLS" },
];

const QR_WIFI_PHASE2_OPTIONS: readonly { value: QrPhase2Method; label: string }[] = [
  { label: "MSCHAPV2", value: "MSCHAPV2" },
  { label: "GTC", value: "GTC" },
  { label: "TLS", value: "TLS" },
];

const DOT_SWATCH_GRID: readonly (readonly boolean[])[] = [
  [true, true, false, true, false],
  [false, true, false, false, true],
  [true, false, true, true, true],
  [false, false, true, false, false],
  [true, true, true, false, true],
];

const MARGIN_OPTIONS = Array.from({ length: 6 }, (_, index) => ({ label: String(index), value: String(index) }));

function isEnterpriseEncryption(value: WifiQrEncryption): boolean {
  return value.endsWith("-EAP");
}

function isPersonalWpa(value: WifiQrEncryption): boolean {
  return !isEnterpriseEncryption(value) && value !== "nopass" && value !== "WEP";
}

function samePositions(a: readonly QRCodeCornerPosition[], b: readonly QRCodeCornerPosition[]): boolean {
  return a.length === b.length && b.every((pos) => a.includes(pos));
}

function finiteNumber(raw: string, fallback: number): number {
  const n = Number(raw);
  return raw.trim() !== "" && Number.isFinite(n) ? n : fallback;
}

/** Pure Wi-Fi or text payload builder — exact field subset and transitionDisable rules of QR studio. */
export function qrValueFor(model: QRModel): string {
  if (model.mode !== "wifi") return model.textValue;
  const enterprise = isEnterpriseEncryption(model.encryption);
  const personalWpa = isPersonalWpa(model.encryption);
  return wifiQrValue({
    anonymousIdentity: enterprise ? model.anonymousIdentity : undefined,
    domain: enterprise ? model.domain : undefined,
    eapMethod: enterprise ? model.eapMethod : undefined,
    encryption: model.encryption,
    hidden: model.hidden,
    identity: enterprise ? model.identity : undefined,
    password: model.encryption === "nopass" ? "" : model.password,
    phase2Method: enterprise && model.eapMethod !== "TLS" ? model.phase2Method : undefined,
    saePasswordIdentifier: personalWpa ? model.saeIdentifier : undefined,
    saePkPublicKey: personalWpa ? model.saePkPublicKey : undefined,
    ssid: model.ssid,
    transitionDisable: personalWpa && model.saePkPublicKey !== "" ? 2 : undefined,
  });
}

function hasCornersFor(model: QRModel): boolean {
  return model.placement === "corners" && model.cornerSelection.length > 0;
}

function hasCenterIconFor(model: QRModel): boolean {
  return model.placement === "center";
}

function effectiveEcc(model: QRModel): QrEffectiveEcc {
  if (model.ecc !== "auto") return model.ecc;
  return hasCornersFor(model) || hasCenterIconFor(model) ? "H" : "M";
}

export interface QrEncodingInspection {
  valid: boolean;
  ecc: QrEffectiveEcc;
  requestedVersion?: number;
  actualVersion?: number;
  matrixSize?: number;
}

/**
 * Guarded pure helper mirroring QRCode's encode behavior: try forced version (min=max)
 * when specified, fall back to auto on overflow, and derive actual version from uqr's
 * returned matrix size (uqr includes a 1-module border per side: size = (17 + 4v) + 2 = 19 + 4v).
 * Never throws on capacity overflow or invalid input.
 */
export function inspectQrEncoding(model: QRModel): QrEncodingInspection {
  const ecc = effectiveEcc(model);
  const value = qrValueFor(model);
  let requestedVersion: number | undefined;
  if (model.version !== "auto") {
    const n = Number(model.version);
    if (Number.isFinite(n) && n >= 1 && n <= 40) requestedVersion = Math.floor(n);
  }
  try {
    let result: ReturnType<typeof encode>;
    if (requestedVersion !== undefined) {
      try {
        result = encode(value, { ecc, minVersion: requestedVersion, maxVersion: requestedVersion });
      } catch {
        result = encode(value, { ecc });
      }
    } else {
      result = encode(value, { ecc });
    }
    return {
      valid: true,
      ecc,
      requestedVersion,
      actualVersion: (result.size - 19) / 4,
      matrixSize: result.size,
    };
  } catch {
    return { valid: false, ecc, requestedVersion };
  }
}

/** Single pure model -> QRCodeProps mapper feeding both Stage <QRCode {...props}/> and code. */
export function toQrProps(model: QRModel): QRCodeProps {
  const iconSpec = QR_DEMO_ICONS[model.iconKey] ?? QR_DEMO_ICONS.link;
  const IconComp = iconSpec.Comp;
  const hasCorners = hasCornersFor(model);
  const hasCenterIcon = hasCenterIconFor(model);
  return {
    alignmentColor: model.alignmentColor,
    bg: model.bg,
    className: "size-full",
    color: model.color,
    cornerIcon: hasCorners ? (
      <IconComp color={model.iconColor} strokeWidth={iconSpec.stroke ? 3 : undefined} />
    ) : undefined,
    cornerPositions: hasCorners ? model.cornerSelection : undefined,
    dotFusion: model.dotFusion,
    dotStyle: model.dotStyle,
    ecc: model.ecc === "auto" ? undefined : model.ecc,
    eyeColor: model.eyeColor,
    eyeStyle: model.eyeStyle,
    icon: hasCenterIcon ? <IconComp color={model.iconColor} /> : undefined,
    ...(model.iconBadgeBg !== undefined ? { iconBadgeBg: model.iconBadgeBg } : {}),
    iconShape: model.iconShape,
    lightbox: true,
    margin: finiteNumber(model.margin, 3),
    size: 256,
    value: qrValueFor(model),
    version: model.version === "auto" ? undefined : finiteNumber(model.version, 1),
  };
}

const QR_SNIPPET_ORDER = [
  "value",
  "size",
  "className",
  "margin",
  "bg",
  "color",
  "dotStyle",
  "dotFusion",
  "eyeStyle",
  "eyeColor",
  "alignmentColor",
  "version",
  "ecc",
  "icon",
  "iconBadgeBg",
  "iconShape",
  "cornerIcon",
  "cornerPositions",
  "lightbox",
] as const;

/** Import lines for used icons only, deduplicated by package using explicit metadata names. */
export function qrIconImportLines(icons: readonly { componentName: string; importFrom: string }[]): string[] {
  const byPackage = new Map<string, Set<string>>();
  for (const icon of icons) {
    let names = byPackage.get(icon.importFrom);
    if (!names) {
      names = new Set<string>();
      byPackage.set(icon.importFrom, names);
    }
    names.add(icon.componentName);
  }
  return [...byPackage.entries()].map(([pkg, names]) => `import { ${[...names].join(", ")} } from "${pkg}";`);
}

/** Serialize the exact icon ReactElement props (color, strokeWidth) as JSX with explicit metadata tag name. */
function iconPropJsxExpr(icon: ReactNode, componentName: string) {
  const iconProps = isValidElement<{ color?: string; strokeWidth?: number | string }>(icon) ? icon.props : {};
  const color = iconProps.color ?? "currentColor";
  const strokeAttr = iconProps.strokeWidth !== undefined ? ` strokeWidth={${iconProps.strokeWidth}}` : "";
  return jsxExpr(`<${componentName} color="${color}"${strokeAttr} />`);
}

/** Runnable QR snippet from the same resolved QRCodeProps as Stage, omitting only real component defaults. */
function qrSnippet({ model, props }: WorkbenchRenderContext<QRModel, QRCodeProps>): string {
  const iconSpec = QR_DEMO_ICONS[model.iconKey] ?? QR_DEMO_ICONS.link;
  const defaults = {
    bg: "var(--paper)",
    color: "var(--ink)",
    margin: 3,
    dotStyle: "square",
    dotFusion: true,
    eyeStyle: "square",
    eyeColor: "var(--accent)",
    alignmentColor: "var(--ok)",
    iconShape: "circle",
    lightbox: false,
  };
  const serializable: Record<string, unknown> = {
    ...props,
    icon: props.icon !== undefined ? iconPropJsxExpr(props.icon, iconSpec.componentName) : undefined,
    cornerIcon: props.cornerIcon !== undefined ? iconPropJsxExpr(props.cornerIcon, iconSpec.componentName) : undefined,
  };
  const omit: string[] = [];
  if (!props.cornerPositions || samePositions(props.cornerPositions, QRCODE_CORNER_POSITIONS)) {
    omit.push("cornerPositions");
  }
  const attrs = formatJsxProps(serializable, { defaults, order: QR_SNIPPET_ORDER, omit });
  const indented = attrs
    .split("\n")
    .filter(Boolean)
    .map((line) => `  ${line}`)
    .join("\n");
  const usesIcon = props.icon !== undefined || props.cornerIcon !== undefined;
  const imports = [
    'import { QRCode } from "@hezhijie0327/zjdesign";',
    ...qrIconImportLines(usesIcon ? [iconSpec] : []),
  ];
  return [
    ...imports,
    "",
    '<div className="aspect-square w-full max-w-72">',
    `  <QRCode\n${indented}\n  />`,
    "</div>",
  ].join("\n");
}

function DotStylePreview({ dotFusion, dotStyle }: { dotFusion: boolean; dotStyle: QRCodeDotStyle }) {
  return (
    <svg aria-hidden="true" className="size-14 shrink-0" viewBox="0 0 7 7">
      <path d={dotStylePath(dotStyle, DOT_SWATCH_GRID, 1, 1, dotFusion)} fill="currentColor" />
    </svg>
  );
}

function EyeStylePreview({ eyeStyle, small = false }: { eyeStyle: QRCodeEyeStyle; small?: boolean }) {
  return (
    <svg aria-hidden="true" className={small ? "size-5 shrink-0" : "size-14 shrink-0"} viewBox="0 0 8 8">
      <path d={finderPathD(eyeStyle)} fill="currentColor" fillRule="evenodd" transform="translate(0.5 0.5)" />
    </svg>
  );
}

const f = createFields<QRModel>();

function buildQrFields(
  t: ReturnType<typeof useT>["t"],
  showPassword: boolean,
  togglePasswordVisibility: () => void,
): FieldDef<QRModel>[] {
  const contentGroup = t("demo.data.qrCodeSectionContent");
  const shapesGroup = t("demo.data.qrCodeSectionShapes");
  const brandingGroup = t("demo.data.qrCodeSectionBranding");
  const colorGroup = t("demo.data.qrCodeSectionColor");
  const paramsGroup = t("demo.data.qrCodeSectionParams");
  const passwordLabel = t("demo.data.qrCodeWifiPassword");
  const wifiEncryptionOptions = QR_WIFI_ENCRYPTION_OPTIONS.map((option) =>
    option.value === "nopass"
      ? { value: option.value, label: t("demo.data.qrCodeWifiOpen") }
      : { value: option.value, label: option.label },
  );
  const versionOptions = [
    { label: t("demo.data.qrCodeAuto"), value: "auto" },
    ...Array.from({ length: 10 }, (_, index) => {
      const v = index + 1;
      const side = 17 + v * 4;
      return { label: `${v} (${side}×${side})`, value: String(v) };
    }),
  ];
  const eccOptions: readonly { value: QrEccSetting; label: string }[] = [
    { label: t("demo.data.qrCodeAuto"), value: "auto" },
    { label: "L (7%)", value: "L" },
    { label: "M (15%)", value: "M" },
    { label: "Q (25%)", value: "Q" },
    { label: "H (30%)", value: "H" },
  ];

  const cornerPresets: readonly { label: string; value: QRCodeCornerPosition[] }[] = [
    { label: t("demo.data.qrCodeCornerPresetAll"), value: [...QRCODE_CORNER_POSITIONS] },
    { label: t("demo.data.qrCodeCornerPresetTopPair"), value: ["topLeft", "topRight"] },
    { label: t("demo.data.qrCodeCornerPresetOne"), value: ["topLeft"] },
  ];
  const cornerTiles: readonly { label: string; pos: QRCodeCornerPosition }[] = [
    { label: t("demo.data.qrCodeCornerTL"), pos: "topLeft" },
    { label: t("demo.data.qrCodeCornerTR"), pos: "topRight" },
    { label: t("demo.data.qrCodeCornerBL"), pos: "bottomLeft" },
  ];

  return [
    f.segmented("mode", {
      label: t("demo.data.qrCodeModeLabel"),
      group: contentGroup,
      size: "md",
      span: 2,
      options: [
        { value: "text", label: t("demo.data.qrCodeModeText") },
        { value: "wifi", label: t("demo.data.qrCodeModeWifi") },
      ],
    }),
    f.text("textValue", {
      label: t("demo.data.qrCodeTextLabel"),
      group: contentGroup,
      span: 2,
      visible: (m) => m.mode === "text",
    }),
    f.custom({
      id: "textPresets",
      group: contentGroup,
      span: 2,
      visible: (m) => m.mode === "text",
      render: ({ patch }) => (
        <div className="flex flex-wrap gap-2">
          <Button
            className={cn(CHIP_OUTLINE, CHIP_OUTLINE_IDLE)}
            onClick={() => patch({ textValue: "https://www.zhijie.online" })}
            variant="bare"
          >
            zhijie.online
          </Button>
          <Button
            className={cn(CHIP_OUTLINE, CHIP_OUTLINE_IDLE)}
            onClick={() => patch({ textValue: "wxp://f2f0TEvZy4xqQLu0w9-rNxAk0JtYbf5IEG4a" })}
            variant="bare"
          >
            {t("demo.data.qrCodePresetWechat")}
          </Button>
          <Button
            className={cn(CHIP_OUTLINE, CHIP_OUTLINE_IDLE)}
            onClick={() => patch({ textValue: "https://qr.alipay.com/fkx19124qzdcw5pj0ee0h8a" })}
            variant="bare"
          >
            {t("demo.data.qrCodePresetAlipay")}
          </Button>
        </div>
      ),
    }),
    f.text("ssid", {
      label: t("demo.data.qrCodeWifiSsid"),
      group: contentGroup,
      placeholder: "ZJDesign",
      visible: (m) => m.mode === "wifi",
    }),
    f.select("encryption", {
      label: t("demo.data.qrCodeWifiEncryption"),
      group: contentGroup,
      options: wifiEncryptionOptions,
      visible: (m) => m.mode === "wifi",
    }),
    f.custom({
      id: "wifiPassword",
      group: contentGroup,
      label: passwordLabel,
      visible: (m) => m.mode === "wifi",
      render: ({ model, patch }) => {
        const pwDisabled = model.encryption === "nopass";
        return (
          <Input
            aria-label={passwordLabel}
            autoComplete="off"
            className="w-full"
            disabled={pwDisabled}
            onChange={(event) => patch({ password: event.target.value })}
            suffix={
              <IconButton
                active={showPassword}
                className="size-6"
                disabled={pwDisabled}
                label={showPassword ? t("demo.data.qrCodeWifiHidePassword") : t("demo.data.qrCodeWifiShowPassword")}
                onClick={togglePasswordVisibility}
                size="xs"
                variant="bare"
              >
                {showPassword ? (
                  <EyeOff aria-hidden="true" className="size-4" />
                ) : (
                  <Eye aria-hidden="true" className="size-4" />
                )}
              </IconButton>
            }
            type={showPassword ? "text" : "password"}
            value={model.password}
          />
        );
      },
    }),
    f.boolean("hidden", {
      label: t("demo.data.qrCodeWifiHidden"),
      group: contentGroup,
      visible: (m) => m.mode === "wifi",
    }),
    f.text("saeIdentifier", {
      label: t("demo.data.qrCodeWifiSaeIdentifier"),
      group: contentGroup,
      placeholder: "my-id",
      visible: (m) => m.mode === "wifi" && isPersonalWpa(m.encryption),
    }),
    f.text("saePkPublicKey", {
      label: t("demo.data.qrCodeWifiSaePkKey"),
      group: contentGroup,
      placeholder: "MDkwEwYH...",
      visible: (m) => m.mode === "wifi" && isPersonalWpa(m.encryption),
    }),
    f.text("identity", {
      label: t("demo.data.qrCodeWifiIdentity"),
      group: contentGroup,
      visible: (m) => m.mode === "wifi" && isEnterpriseEncryption(m.encryption),
    }),
    f.text("anonymousIdentity", {
      label: t("demo.data.qrCodeWifiAnonymousIdentity"),
      group: contentGroup,
      visible: (m) => m.mode === "wifi" && isEnterpriseEncryption(m.encryption),
    }),
    f.select("eapMethod", {
      label: t("demo.data.qrCodeWifiEapMethod"),
      group: contentGroup,
      options: QR_WIFI_EAP_OPTIONS.map((o) => ({ value: o.value, label: o.label })),
      visible: (m) => m.mode === "wifi" && isEnterpriseEncryption(m.encryption),
    }),
    f.select("phase2Method", {
      label: t("demo.data.qrCodeWifiPhase2Method"),
      group: contentGroup,
      disabled: (m) => m.eapMethod === "TLS",
      options: QR_WIFI_PHASE2_OPTIONS.map((o) => ({ value: o.value, label: o.label })),
      visible: (m) => m.mode === "wifi" && isEnterpriseEncryption(m.encryption),
    }),
    f.text("domain", {
      label: t("demo.data.qrCodeWifiDomain"),
      group: contentGroup,
      span: 2,
      visible: (m) => m.mode === "wifi" && isEnterpriseEncryption(m.encryption),
    }),
    f.custom({
      id: "enterpriseNote",
      group: contentGroup,
      span: 2,
      visible: (m) => m.mode === "wifi" && isEnterpriseEncryption(m.encryption),
      render: () => (
        <p className="rounded-field bg-surface-2 p-3 text-xs leading-relaxed text-ink-3">
          {t("demo.data.qrCodeWifiEnterpriseNote")}
        </p>
      ),
    }),
    f.custom({
      id: "eyeStyle",
      group: shapesGroup,
      label: t("demo.data.qrCodeEyeLabel"),
      span: 2,
      render: ({ model, patch }) => (
        <div className="grid grid-cols-3 gap-2.5">
          {QRCODE_EYE_STYLES.map((style) => (
            <VisualChoice
              active={model.eyeStyle === style}
              key={style}
              label={t(QR_EYE_LABELS[style])}
              onClick={() =>
                patch({
                  eyeStyle: style,
                  ...(model.dotAuto ? { dotStyle: style } : {}),
                })
              }
            >
              <EyeStylePreview eyeStyle={style} />
            </VisualChoice>
          ))}
        </div>
      ),
    }),
    f.custom({
      id: "dotStyle",
      group: shapesGroup,
      label: t("demo.data.qrCodeDotLabel"),
      span: 2,
      render: ({ model, patch }) => (
        <div>
          <div className="grid grid-cols-3 gap-2.5">
            {QRCODE_DOT_STYLES.map((style) => (
              <VisualChoice
                active={model.dotStyle === style}
                key={style}
                label={t(QR_DOT_LABELS[style])}
                onClick={() => patch({ dotStyle: style, dotAuto: false })}
              >
                <DotStylePreview dotFusion={model.dotFusion} dotStyle={style} />
              </VisualChoice>
            ))}
          </div>
          {model.dotAuto ? null : (
            <div className="mt-2 flex justify-end">
              <Button
                onClick={() => patch({ dotStyle: model.eyeStyle, dotAuto: true })}
                size="xs"
                type="button"
                variant="ghost"
              >
                {t("demo.data.qrCodeDotAutoReset")}
              </Button>
            </div>
          )}
        </div>
      ),
    }),
    f.custom({
      id: "dotFusion",
      group: shapesGroup,
      hint: t("demo.data.qrCodeFusionHint"),
      label: t("demo.data.qrCodeFusionLabel"),
      span: 2,
      render: ({ model, patch }) => (
        <Segmented
          label={t("demo.data.qrCodeFusionLabel")}
          onChange={(value) => patch({ dotFusion: value === "fused" })}
          options={[
            { label: t("demo.data.qrCodeFusionMerged"), value: "fused" },
            { label: t("demo.data.qrCodeFusionSeparate"), value: "separate" },
          ]}
          value={model.dotFusion ? "fused" : "separate"}
        />
      ),
    }),
    f.segmented("placement", {
      label: t("demo.data.qrCodeBadgePlacement"),
      group: brandingGroup,
      size: "md",
      span: 2,
      options: [
        { value: "none", label: t("demo.data.qrCodePlaceNone") },
        { value: "center", label: t("demo.data.qrCodePlaceCenter") },
        { value: "corners", label: t("demo.data.qrCodePlaceCorners") },
      ],
      toPatch: (placement) =>
        placement === "corners"
          ? { placement, iconColor: "var(--paper)" }
          : placement === "center"
            ? { placement, iconColor: "var(--accent)" }
            : { placement },
    }),
    f.custom({
      id: "iconKey",
      group: brandingGroup,
      label: t("demo.data.qrCodeIconLabel"),
      span: 2,
      visible: (m) => m.placement !== "none",
      render: ({ model, patch }) => (
        <div className="flex flex-wrap gap-2">
          {QR_DEMO_ICON_KEYS.map((key) => {
            const spec = QR_DEMO_ICONS[key];
            const SpecIcon = spec.Comp;
            const active = model.iconKey === key;
            return (
              <Button
                aria-pressed={active}
                className={cn(CHIP_OUTLINE, active ? CHIP_OUTLINE_ACTIVE : CHIP_OUTLINE_IDLE)}
                key={key}
                onClick={() => patch({ iconKey: key })}
                type="button"
                variant="bare"
              >
                <SpecIcon aria-hidden="true" className="size-3.5" />
                {t(spec.labelKey)}
              </Button>
            );
          })}
        </div>
      ),
    }),
    f.custom({
      id: "cornerSelection",
      group: brandingGroup,
      label: t("demo.data.qrCodeCornerWhereLabel"),
      span: 2,
      visible: (m) => m.placement === "corners",
      render: ({ model, patch }) => (
        <div className="space-y-3">
          <div className="grid w-full max-w-56 grid-cols-2 gap-2">
            {cornerTiles.map(({ label, pos }) => {
              const active = model.cornerSelection.includes(pos);
              const lastActive = active && model.cornerSelection.length <= 1;
              return (
                <Button
                  aria-pressed={active}
                  disabled={lastActive}
                  className={cn(
                    "flex min-h-11 items-center gap-2 rounded-field border px-2.5 text-left transition-colors dur-fast ease-standard",
                    active
                      ? "border-accent-strong bg-accent-soft text-accent"
                      : "border-line bg-surface text-ink-2 hover:bg-surface-2 hover:text-ink",
                  )}
                  key={pos}
                  onClick={() => {
                    if (lastActive) return;
                    patch((prev) => {
                      if (prev.cornerSelection.includes(pos) && prev.cornerSelection.length <= 1) return {};
                      return {
                        cornerSelection: prev.cornerSelection.includes(pos)
                          ? prev.cornerSelection.filter((p) => p !== pos)
                          : QRCODE_CORNER_POSITIONS.filter((p) => [...prev.cornerSelection, pos].includes(p)),
                      };
                    });
                  }}
                  type="button"
                  variant="bare"
                >
                  <EyeStylePreview eyeStyle={model.eyeStyle} small />
                  <span className="text-control font-medium">{label}</span>
                </Button>
              );
            })}
            <span
              aria-hidden="true"
              className="grid min-h-11 place-items-center rounded-field border border-dashed border-line"
            >
              <span className="grid grid-cols-2 gap-0.5">
                <span className="size-1 rounded-xs bg-line" />
                <span className="size-1 rounded-xs bg-line" />
                <span className="size-1 rounded-xs bg-line" />
                <span className="size-1 rounded-xs bg-line" />
              </span>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {cornerPresets.map((preset) => (
              <Button
                aria-pressed={samePositions(model.cornerSelection, preset.value)}
                className={cn(
                  CHIP_OUTLINE,
                  samePositions(model.cornerSelection, preset.value) ? CHIP_OUTLINE_ACTIVE : CHIP_OUTLINE_IDLE,
                )}
                key={preset.label}
                onClick={() => patch({ cornerSelection: [...preset.value] })}
                type="button"
                variant="bare"
              >
                {preset.label}
              </Button>
            ))}
            <span className="ms-auto font-mono text-xs tabular-nums text-ink-3">{model.cornerSelection.length}/3</span>
          </div>
        </div>
      ),
    }),
    f.segmented("iconShape", {
      label: t("demo.data.qrCodeShapeLabel"),
      group: brandingGroup,
      size: "md",
      options: [
        { value: "circle", label: t("demo.data.qrCodeShapeCircle") },
        { value: "roundedSquare", label: t("demo.data.qrCodeShapeRoundedSquare") },
      ],
      visible: (m) => m.placement === "center",
    }),
    f.color("iconBadgeBg", {
      label: t("demo.data.qrCodeBadgeBgLabel"),
      group: brandingGroup,
      hint: t("demo.data.qrCodeBadgeBgHint"),
      swatches: BG_SWATCHES,
      allowInherit: true,
      inheritValue: (m) => m.bg,
      visible: (m) => m.placement === "center",
    }),
    f.color("color", {
      label: t("demo.data.qrCodeInkLabel"),
      group: colorGroup,
      groupHint: t("demo.data.qrCodeColorHint"),
      swatches: INK_SWATCHES,
    }),
    f.color("eyeColor", {
      label: t("demo.data.qrCodeEyeColorLabel"),
      group: colorGroup,
      swatches: INK_SWATCHES,
    }),
    f.color("alignmentColor", {
      label: t("demo.data.qrCodeAlignColorLabel"),
      group: colorGroup,
      hint: t("demo.data.qrCodeAlignColorHint"),
      swatches: QR_ALIGN_SWATCHES,
      inheritValue: (m) => m.color,
    }),
    f.color("bg", {
      label: t("demo.data.qrCodeBgLabel"),
      group: colorGroup,
      swatches: BG_SWATCHES,
    }),
    f.color("iconColor", {
      label: t("demo.data.qrCodeIconColorLabel"),
      group: colorGroup,
      swatches: QR_ICON_SWATCHES,
      visible: (m) => m.placement !== "none",
    }),
    f.select("margin", {
      label: t("demo.data.qrCodeMarginLabel"),
      group: paramsGroup,
      options: MARGIN_OPTIONS,
    }),
    f.select("version", {
      label: t("demo.data.qrCodeVersionLabel"),
      group: paramsGroup,
      options: versionOptions,
    }),
    f.select("ecc", {
      label: t("demo.data.qrCodeEccLabel"),
      group: paramsGroup,
      options: eccOptions,
    }),
  ];
}

export function QRCodeDemo() {
  const { t } = useT();
  const [showPassword, setShowPassword] = useState(true);
  const [downloading, setDownloading] = useState<"png" | "svg" | null>(null);
  const stageBoxRef = useRef<HTMLDivElement>(null);

  const fields = buildQrFields(t, showPassword, () => setShowPassword((c) => !c));

  const handleDownload = async (format: "png" | "svg") => {
    const svg = stageBoxRef.current?.querySelector("svg");
    if (!svg) return;
    setDownloading(format);
    try {
      const markup = serializeSvgForExport(svg, 1024, 1024);
      if (format === "svg") {
        const svgBlob = new Blob([markup], { type: "image/svg+xml;charset=utf-8" });
        triggerBlobDownload(svgBlob, "zj-qrcode.svg");
        return;
      }
      const pngBlob = await rasterizeSvgToPngBlob(markup, 1024, 1024);
      if (pngBlob) triggerBlobDownload(pngBlob, "zj-qrcode.png");
    } finally {
      setDownloading(null);
    }
  };

  const gallerySpecimens = [
    {
      bg: "var(--paper)",
      node: <QRCode className="size-full" lightbox size={160} value="https://www.zhijie.online" />,
      spec: `square · ${t("demo.data.qrCodeFusionMerged")}`,
      title: t("demo.data.qrCodeSpecimenTokenTitle"),
    },
    {
      bg: "var(--paper)",
      node: (
        <QRCode
          alignmentColor="var(--accent)"
          className="size-full"
          dotStyle="rounded"
          eyeColor="var(--accent)"
          eyeStyle="rounded"
          lightbox
          size={160}
          value="https://www.zhijie.online"
        />
      ),
      spec: `rounded · ${t("demo.data.qrCodeFusionMerged")}`,
      title: t("demo.data.qrCodeSpecimenAmberTitle"),
    },
    {
      bg: "var(--paper)",
      node: (
        <QRCode
          alignmentColor="var(--ok)"
          className="size-full"
          dotFusion={false}
          dotStyle="circle"
          eyeColor="var(--accent)"
          eyeStyle="circle"
          lightbox
          margin={3}
          size={160}
          value="https://www.zhijie.online"
        />
      ),
      spec: `circle · ${t("demo.data.qrCodeFusionSeparate")}`,
      title: t("demo.data.qrCodeSpecimenDotTitle"),
    },
    {
      bg: "var(--paper)",
      node: (
        <QRCode
          className="size-full"
          dotStyle="rounded"
          eyeColor="var(--accent)"
          eyeStyle="rounded"
          icon={<Link2 color="var(--accent)" />}
          iconBadgeBg="var(--paper)"
          iconShape="roundedSquare"
          lightbox
          size={160}
          value="https://www.zhijie.online"
        />
      ),
      spec: "iconShape=roundedSquare",
      title: t("demo.data.qrCodeSpecimenBadgeTitle"),
    },
  ];

  const presets = [
    {
      id: "token-square",
      label: t("demo.data.qrCodeSpecimenTokenTitle"),
      state: {
        placement: "none",
        dotStyle: "square",
        eyeStyle: "square",
        dotAuto: true,
        dotFusion: true,
        eyeColor: "var(--accent)",
        alignmentColor: "var(--ok)",
        margin: "3",
      },
    },
    {
      id: "amber-rounded",
      label: t("demo.data.qrCodeSpecimenAmberTitle"),
      state: {
        placement: "none",
        dotStyle: "rounded",
        eyeStyle: "rounded",
        dotAuto: true,
        dotFusion: true,
        eyeColor: "var(--accent)",
        alignmentColor: "var(--accent)",
      },
    },
    {
      id: "dot-circle",
      label: t("demo.data.qrCodeSpecimenDotTitle"),
      state: {
        placement: "none",
        dotStyle: "circle",
        eyeStyle: "circle",
        dotAuto: true,
        dotFusion: false,
        eyeColor: "var(--accent)",
        alignmentColor: "var(--ok)",
      },
    },
    {
      id: "center-emblem",
      label: t("demo.data.qrCodeSpecimenBadgeTitle"),
      state: {
        placement: "center",
        iconKey: "link",
        iconColor: "var(--accent)",
        iconBadgeBg: "var(--paper)",
        iconShape: "roundedSquare",
        dotStyle: "rounded",
        eyeStyle: "rounded",
        dotAuto: true,
        dotFusion: true,
        eyeColor: "var(--accent)",
      },
    },
    {
      id: "wifi-join",
      label: t("demo.data.qrCodeModeWifi"),
      state: {
        mode: "wifi",
        placement: "none",
        ssid: "ZJDesign",
        password: "ZJDesign",
        encryption: "WPA2/WPA3",
        hidden: false,
      },
    },
  ] satisfies readonly { id: string; label: string; state: Partial<QRModel> }[];

  const gallery = (
    <div className="space-y-3">
      <div className="space-y-1">
        <p className={CARD_TITLE}>{t("demo.data.qrCodeSpecimenTitle")}</p>
        <p className="text-xs leading-relaxed text-ink-3">{t("demo.data.qrCodeLightboxNote")}</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {gallerySpecimens.map((item) => (
          <figure className="m-0 min-w-0" key={item.title}>
            <div
              className="aspect-square w-full rounded-card border border-line p-3 shadow-card transition-shadow dur-base hover:shadow-pop"
              style={{ backgroundColor: item.bg }}
            >
              {item.node}
            </div>
            <figcaption className="mt-2.5 flex min-w-0 flex-col gap-0.5">
              <span className="text-control font-medium text-ink">{item.title}</span>
              <span className="truncate font-mono text-xs text-ink-3" title={item.spec}>
                {item.spec}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );

  return (
    <DemoDoc
      data={qrCodeDocData}
      examples={qrCodeExamples}
      playground={
        <Workbench
          code={qrSnippet}
          codeFilename="QRCode.tsx"
          codeLang="typescript"
          defaults={QR_DEFAULTS}
          fields={fields}
          gallery={gallery}
          payload={{
            label: t("demo.data.qrCodePayloadLabel"),
            text: ({ model }) => qrValueFor(model),
            copyDisabled: ({ invalid }) => invalid,
          }}
          presets={presets}
          renderStage={({ props }) => (
            <div
              className="mx-auto aspect-square w-full max-w-72 rounded-card border border-line p-4 shadow-card"
              ref={stageBoxRef}
              style={{ backgroundColor: props.bg }}
            >
              <QRCode {...props} />
            </div>
          )}
          stageFooter={({ model, props, invalid }) => {
            const inspection = inspectQrEncoding(model);
            return (
              <div className="text-center">
                <p className="font-mono text-xs text-ink-3">
                  {`ECC ${inspection.ecc} · QZ ${(props.margin ?? 3) + 1} · V${inspection.actualVersion !== undefined ? inspection.actualVersion : "—"}`}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-3">{t("demo.data.qrCodeScanHint")}</p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                  <Button
                    disabled={downloading !== null || invalid}
                    onClick={() => void handleDownload("png")}
                    size="sm"
                    type="button"
                    variant="primary"
                  >
                    <Download aria-hidden="true" className="size-3.5" />
                    {t("demo.data.qrCodeDownloadPng")}
                  </Button>
                  <Button
                    disabled={downloading !== null || invalid}
                    onClick={() => void handleDownload("svg")}
                    size="sm"
                    type="button"
                    variant="outline"
                  >
                    <Download aria-hidden="true" className="size-3.5" />
                    {t("demo.data.qrCodeDownloadSvg")}
                  </Button>
                </div>
              </div>
            );
          }}
          stageMeta={({ model }) =>
            `${t(QR_EYE_LABELS[model.eyeStyle])} · ${t(QR_DOT_LABELS[model.dotStyle])} · ${
              model.dotFusion ? t("demo.data.qrCodeFusionMerged") : t("demo.data.qrCodeFusionSeparate")
            }`
          }
          toProps={toQrProps}
          validate={(m) => (inspectQrEncoding(m).valid ? undefined : t("demo.data.qrCodeInvalid"))}
          wrapStage={(children) => <LightboxRoot className="h-full">{children}</LightboxRoot>}
        />
      }
    />
  );
}
