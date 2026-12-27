import "katex/dist/katex.min.css";
import {
  Accordion,
  AgentAvatar,
  AnimatedNumber,
  BARCODE_BAR_STYLES,
  BARCODE_FORMATS,
  Barcode,
  type BarcodeBarStyle,
  type BarcodeFormat,
  Button,
  Citation,
  CodeDiff,
  ColorPicker,
  ComparisonTable,
  CopyButton,
  Descriptions,
  DiffStat,
  DownloadButton,
  dotStylePath,
  ElapsedTime,
  EmojiPicker,
  EmptyState,
  encodeBarcode,
  Favicon,
  FaviconMark,
  Field,
  FileTypeIcon,
  FollowUp,
  finderPathD,
  GroupAvatar,
  HtmlPreview,
  IconButton,
  Input,
  LightboxRoot,
  List,
  MathFormula,
  Meta,
  ProTable,
  QRCODE_CORNER_POSITIONS,
  QRCODE_DOT_STYLES,
  QRCODE_EYE_STYLES,
  QRCode,
  type QRCodeCornerPosition,
  type QRCodeDotStyle,
  type QRCodeEyeStyle,
  Segmented,
  Select,
  SortableList,
  Statistic,
  Switch,
  Tag,
  type WifiQrEncryption,
  wifiQrValue,
} from "@hezhijie0327/zjdesign";
import { CodeCard } from "@hezhijie0327/zjdesign/markdown";
import {
  CARD_FLAT,
  CARD_TITLE,
  CARD_TITLE_SM,
  CHIP_OUTLINE,
  CHIP_OUTLINE_ACTIVE,
  CHIP_OUTLINE_IDLE,
  cn,
  GRID_PHI,
  GRID_PHI_INV,
  META,
  PAPER_CARD,
} from "@hezhijie0327/zjdesign/styles";
import { SiAlipay, SiWechat } from "@icons-pack/react-simple-icons";
import { Coffee, Download, Eye, EyeOff, Heart, Link2, Star, Wifi } from "lucide-react";
import { type ComponentType, type ReactNode, useRef, useState } from "react";
import { encode } from "uqr";
import type { StringKey } from "../lib/i18n/en.ts";
import { useT } from "../lib/i18n.tsx";
import { DemoCard } from "./shared.tsx";

export function AccordionDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <Accordion
        items={[
          { content: t("demo.data.accA"), id: "a", title: t("demo.data.accATitle") },
          { content: t("demo.data.accB"), id: "b", title: t("demo.data.accBTitle") },
          { content: t("demo.data.accC"), id: "c", title: t("demo.data.accCTitle") },
        ]}
      />
    </DemoCard>
  );
}

export function AnimatedNumberDemo() {
  const [value, setValue] = useState(1280);
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-8">
        <Statistic label={t("demo.data.anLabel")} value={<AnimatedNumber value={value} />} />
        <Statistic
          label={t("demo.data.anLabelPct")}
          value={<AnimatedNumber decimals={1} suffix="%" value={value / 24} />}
        />
        <button
          className="text-[13px] text-accent underline"
          onClick={() => setValue(Math.round(200 + Math.random() * 4000))}
          type="button"
        >
          {t("demo.data.anShuffle")}
        </button>
      </div>
    </DemoCard>
  );
}

export function StatisticDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        <Statistic label={t("demo.data.statRuns")} tone="accent" value="12,845" />
        <Statistic delta={<span className="text-ok">+3.2%</span>} label={t("demo.data.statTokens")} value="4.2M" />
        <Statistic label={t("demo.data.statModels")} unit="models" value="18" />
        <Statistic label={t("demo.data.statUptime")} unit="ms" value="213" />
      </div>
    </DemoCard>
  );
}

export function ListDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <List
        items={[
          {
            description: t("demo.data.listADesc"),
            id: "1",
            title: t("demo.data.listA"),
            trailing: <Meta items={[{ value: "2h ago" }]} />,
          },
          { description: t("demo.data.listBDesc"), id: "2", title: t("demo.data.listB") },
          {
            description: t("demo.data.listCDesc"),
            id: "3",
            leading: <AgentAvatar size="sm" />,
            title: t("demo.data.listC"),
          },
        ]}
      />
    </DemoCard>
  );
}

export function MetaDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <Meta
        items={[
          { label: t("demo.data.metaDate"), value: "2026-12-05" },
          { label: t("demo.data.metaRead"), value: "6 min" },
          { label: t("demo.data.metaLang"), value: "zh-CN" },
          { value: "#paper" },
        ]}
      />
    </DemoCard>
  );
}

export function DescriptionsDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <Descriptions
        bordered
        columns={2}
        items={[
          { label: t("demo.data.descVersion"), value: "0.4.0" },
          { label: t("demo.data.descLicense"), value: "Apache-2.0 + Commons Clause" },
          { label: t("demo.data.descRuntime"), value: "React 19" },
          { label: t("demo.data.descStyles"), value: "Tailwind v4" },
        ]}
      />
    </DemoCard>
  );
}

export function ComparisonTableDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <ComparisonTable
        columns={[t("demo.data.colFree"), t("demo.data.colPro")]}
        highlightColumn={1}
        rows={[
          { feature: t("demo.data.featRuns"), values: [true, true] },
          { feature: t("demo.data.featDeep"), values: [false, true] },
          { feature: t("demo.data.featApi"), values: [null, "∞"] },
          { feature: t("demo.data.featSeats"), values: [1, 12] },
        ]}
      />
    </DemoCard>
  );
}

export function ProTableDemo() {
  const { t } = useT();
  const rows = [
    { engine: "bocha", latency: 412, tier: "paid", calls: 128 },
    { engine: "bing", latency: 302, tier: "free", calls: 890 },
    { engine: "brave", latency: 355, tier: "free", calls: 431 },
    { engine: "tavily", latency: 488, tier: "paid", calls: 77 },
    { engine: "wikipedia", latency: 190, tier: "free", calls: 1024 },
  ];
  return (
    <DemoCard>
      <ProTable
        columns={[
          {
            key: "engine",
            render: (r) => r.engine,
            sortValue: (r) => r.engine,
            sortable: true,
            title: t("demo.data.tblEngine"),
          },
          {
            key: "tier",
            render: (r) => r.tier,
            sortValue: (r) => r.tier,
            sortable: true,
            title: t("demo.data.tblTier"),
          },
          {
            align: "end",
            key: "calls",
            render: (r) => r.calls,
            sortValue: (r) => r.calls,
            sortable: true,
            title: t("demo.data.tblCalls"),
          },
          {
            align: "end",
            key: "latency",
            render: (r) => `${r.latency} ms`,
            sortValue: (r) => r.latency,
            sortable: true,
            title: t("demo.data.tblLatency"),
          },
        ]}
        pageSize={3}
        rows={rows}
      />
    </DemoCard>
  );
}

export function TagDemo() {
  const [tags, setTags] = useState(["react", "tailwind", "paper"]);
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-2">
        {tags.map((tag) => (
          <Tag accent={tag === "paper"} key={tag} onClose={() => setTags((prev) => prev.filter((x) => x !== tag))}>
            {tag}
          </Tag>
        ))}
        {tags.length === 0 ? <span className="text-sm text-ink-3">{t("demo.data.tagsCleared")}</span> : null}
      </div>
    </DemoCard>
  );
}

const BARCODE_DEMO_VALUES: Record<BarcodeFormat, string> = {
  code128: "ZJDesign-2026",
  code39: "ZJ-DESIGN-2026",
  ean13: "5901234123457",
  ean8: "96385074",
  upca: "036000291452",
};

const BARCODE_DEMO_LABELS: Record<BarcodeFormat, string> = {
  code128: "Code 128",
  code39: "Code 39",
  ean13: "EAN-13",
  ean8: "EAN-8",
  upca: "UPC-A",
};

const BARCODE_THUMB_VALUES: Record<BarcodeFormat, string> = {
  code128: "ZJ",
  code39: "ZJ",
  ean13: "5901234123457",
  ean8: "96385074",
  upca: "036000291452",
};

const BARCODE_BAR_STYLE_LABELS: Record<BarcodeBarStyle, StringKey> = {
  rounded: "demo.data.barcodeBarStyleRounded",
  square: "demo.data.barcodeBarStyleSquare",
};

function BarcodeThumb({
  barStyle = "square",
  format = "code128",
}: {
  barStyle?: BarcodeBarStyle;
  format?: BarcodeFormat;
}) {
  return (
    <Barcode
      barStyle={barStyle}
      bg="transparent"
      className="h-auto w-24 max-w-full"
      color="currentColor"
      format={format}
      guardColor="currentColor"
      height={18}
      margin={2}
      moduleWidth={1}
      showText={false}
      value={BARCODE_THUMB_VALUES[format]}
    />
  );
}

export function BarcodeDemo() {
  const { t } = useT();
  const [format, setFormat] = useState<BarcodeFormat>("code128");
  const [value, setValue] = useState(BARCODE_DEMO_VALUES.code128);
  const [barStyle, setBarStyle] = useState<BarcodeBarStyle>("square");
  const [showText, setShowText] = useState(true);
  const [color, setColor] = useState("var(--ink)");
  const [bg, setBg] = useState("var(--paper)");
  const [guardColor, setGuardColor] = useState("var(--accent)");
  const [textColor, setTextColor] = useState("var(--ink)");
  const [moduleWidth, setModuleWidth] = useState("2");
  const [height, setHeight] = useState("64");
  const [extraMargin, setExtraMargin] = useState("0");
  const [downloading, setDownloading] = useState<"png" | "svg" | null>(null);
  const stageBoxRef = useRef<HTMLDivElement>(null);
  const selectFormat = (next: BarcodeFormat) => {
    setFormat(next);
    setValue(BARCODE_DEMO_VALUES[next]);
  };
  const hasGuards = format === "ean13" || format === "ean8" || format === "upca";
  let baseQuietZone = 10;
  let humanText = value;
  let exportable = true;
  try {
    const symbol = encodeBarcode(format, value);
    baseQuietZone = symbol.quietZone;
    humanText = symbol.text;
  } catch {
    exportable = false;
  }
  const quietZone = baseQuietZone + Number(extraMargin);
  const marginOptions = Array.from({ length: 11 }, (_, index) => ({
    label: index === 0 ? "0 (ISO)" : String(index),
    value: String(index),
  }));
  const moduleWidthOptions = [1, 2, 3, 4].map((n) => ({ label: `${n}px`, value: String(n) }));
  const heightOptions = [40, 56, 64, 80, 96, 112].map((n) => ({ label: `${n}px`, value: String(n) }));
  const specimen: ReactNode = exportable ? (
    <Barcode
      barStyle={barStyle}
      bg={bg}
      className="w-full"
      color={color}
      format={format}
      guardColor={hasGuards ? guardColor : undefined}
      height={Number(height)}
      lightbox
      margin={quietZone}
      moduleWidth={Number(moduleWidth)}
      showText={showText}
      textColor={textColor}
      value={value}
    />
  ) : (
    <p className="text-sm text-danger">{t("demo.data.barcodeInvalid")}</p>
  );
  const handleDownload = async (exportFormat: "png" | "svg") => {
    const svg = stageBoxRef.current?.querySelector("svg");
    if (!svg) return;
    setDownloading(exportFormat);
    try {
      const viewBox = svg.viewBox.baseVal;
      const sourceWidth = viewBox?.width || Number(svg.getAttribute("width")) || 1;
      const sourceHeight = viewBox?.height || Number(svg.getAttribute("height")) || 1;
      const exportWidth = 1024;
      const exportHeight = Math.max(1, Math.round(exportWidth * (sourceHeight / sourceWidth)));
      const markup = serializeSvgForExport(svg, exportWidth, exportHeight);
      const svgBlob = new Blob([markup], { type: "image/svg+xml;charset=utf-8" });
      if (exportFormat === "svg") {
        triggerBlobDownload(svgBlob, "zj-barcode.svg");
        return;
      }
      const url = URL.createObjectURL(svgBlob);
      try {
        const img = new Image();
        img.src = url;
        await img.decode();
        const canvas = document.createElement("canvas");
        canvas.width = exportWidth;
        canvas.height = exportHeight;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, exportWidth, exportHeight);
        const pngBlob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
        if (pngBlob) triggerBlobDownload(pngBlob, "zj-barcode.png");
      } finally {
        URL.revokeObjectURL(url);
      }
    } finally {
      setDownloading(null);
    }
  };

  const specimens = [
    {
      bg: "var(--paper)",
      node: <Barcode className="w-full" format="code128" lightbox showText value="ZJDesign-2026" />,
      spec: "Code 128 · square · text",
      title: t("demo.data.barcodeSpecimenTokenTitle"),
    },
    {
      bg: "var(--paper)",
      node: (
        <Barcode
          barStyle="rounded"
          className="w-full"
          format="ean13"
          guardColor="var(--accent)"
          lightbox
          showText
          value="5901234123457"
        />
      ),
      spec: "EAN-13 · rounded · guards",
      title: t("demo.data.barcodeSpecimenAmberTitle"),
    },
    {
      bg: "var(--paper)",
      node: <Barcode className="w-full" format="code39" lightbox showText value="ZJ-DESIGN-2026" />,
      spec: "Code 39 · square · mono",
      title: t("demo.data.barcodeSpecimenMonoTitle"),
    },
    {
      bg: "var(--paper)",
      node: (
        <Barcode
          barStyle="rounded"
          className="w-full"
          format="upca"
          guardColor="var(--accent)"
          lightbox
          showText
          value="036000291452"
        />
      ),
      spec: "UPC-A · rounded · guards",
      title: t("demo.data.barcodeSpecimenRetailTitle"),
    },
  ];

  const jsxLines = [`  value={${JSON.stringify(value)}}`];
  if (format !== "code128") jsxLines.push(`  format="${format}"`);
  if (moduleWidth !== "2") jsxLines.push(`  moduleWidth={${moduleWidth}}`);
  if (height !== "64") jsxLines.push(`  height={${height}}`);
  if (extraMargin !== "0") jsxLines.push(`  margin={${quietZone}}`);
  if (barStyle !== "square") jsxLines.push(`  barStyle="${barStyle}"`);
  if (color !== "var(--ink)") jsxLines.push(`  color="${color}"`);
  if (bg !== "var(--paper)") jsxLines.push(`  bg="${bg}"`);
  if (hasGuards && guardColor !== "var(--accent)") jsxLines.push(`  guardColor="${guardColor}"`);
  if (showText) jsxLines.push("  showText");
  if (showText && textColor !== "var(--ink)") jsxLines.push(`  textColor="${textColor}"`);
  jsxLines.push("  lightbox");
  const jsxSnippet = `<Barcode\n${jsxLines.join("\n")}\n/>`;

  return (
    <DemoCard>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h3 className={CARD_TITLE}>{t("demo.data.barcodeSpecimenTitle")}</h3>
        <p className="max-w-xl text-xs leading-relaxed text-ink-3">{t("demo.data.barcodeLightboxNote")}</p>
      </div>
      <LightboxRoot>
        <div className="mt-4 grid grid-cols-2 gap-4 xl:grid-cols-4">
          {specimens.map((item) => (
            <figure className="m-0 min-w-0" key={item.title}>
              <div
                className="flex aspect-[16/9] w-full items-center justify-center rounded-card border border-line p-3 shadow-card transition-shadow dur-base hover:shadow-pop"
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

        <div className="mt-10 border-t border-line pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className={CARD_TITLE}>{t("demo.data.barcodeCustomTitle")}</h3>
            <span className={META}>encoder · SVG · φ</span>
          </div>

          <div className={cn(GRID_PHI_INV, "mt-5 items-start")}>
            <aside className="min-w-0 lg:sticky lg:top-32">
              <div className={cn(PAPER_CARD, "overflow-hidden border border-line")}>
                <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-3">
                  <span className={META}>{t("demo.data.barcodeStageLabel")}</span>
                  <span className="truncate text-xs font-medium text-ink">
                    {BARCODE_DEMO_LABELS[format]} · {t(BARCODE_BAR_STYLE_LABELS[barStyle])}
                  </span>
                </div>
                <div className="bg-bg p-5 sm:p-7">
                  <div
                    className="mx-auto flex min-h-28 w-full items-center justify-center rounded-card border border-line p-4 shadow-card"
                    ref={stageBoxRef}
                    style={{ backgroundColor: bg }}
                  >
                    {specimen}
                  </div>
                </div>
                <div className="border-t border-line px-4 py-3 text-center">
                  <p className="font-mono text-xs text-ink-3">
                    {`${BARCODE_DEMO_LABELS[format]} · QZ ${quietZone} · ${moduleWidth}px`}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-3">{t("demo.data.barcodeLightboxHint")}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-3">{t("demo.data.barcodeExportNote")}</p>
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                    <Button
                      disabled={downloading !== null || !exportable}
                      onClick={() => void handleDownload("png")}
                      size="sm"
                      type="button"
                      variant="primary"
                    >
                      <Download aria-hidden="true" className="size-3.5" />
                      {t("demo.data.barcodeDownloadPng")}
                    </Button>
                    <Button
                      disabled={downloading !== null || !exportable}
                      onClick={() => void handleDownload("svg")}
                      size="sm"
                      type="button"
                      variant="outline"
                    >
                      <Download aria-hidden="true" className="size-3.5" />
                      {t("demo.data.barcodeDownloadSvg")}
                    </Button>
                  </div>
                </div>
              </div>
            </aside>

            <div className={cn(CARD_FLAT, "min-w-0 divide-y divide-line")}>
              <WorkbenchGroup index="01" title={t("demo.data.barcodeSectionContent")}>
                <Field label={t("demo.data.barcodeFormatLabel")}>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {BARCODE_FORMATS.map((item) => (
                      <StyleTile
                        active={format === item}
                        key={item}
                        label={BARCODE_DEMO_LABELS[item]}
                        onClick={() => selectFormat(item)}
                      >
                        <BarcodeThumb format={item} />
                      </StyleTile>
                    ))}
                  </div>
                </Field>
                <Field label={t("demo.data.barcodeValueLabel")}>
                  <Input
                    inputClassName="font-mono"
                    invalid={!exportable}
                    onChange={(event) => setValue(event.target.value)}
                    value={value}
                  />
                </Field>
              </WorkbenchGroup>

              <WorkbenchGroup index="02" title={t("demo.data.barcodeSectionShapes")}>
                <Field label={t("demo.data.barcodeBarStyleLabel")}>
                  <div className="grid grid-cols-2 gap-2.5">
                    {BARCODE_BAR_STYLES.map((style) => (
                      <StyleTile
                        active={barStyle === style}
                        key={style}
                        label={t(BARCODE_BAR_STYLE_LABELS[style])}
                        onClick={() => setBarStyle(style)}
                      >
                        <BarcodeThumb barStyle={style} />
                      </StyleTile>
                    ))}
                  </div>
                </Field>
                <div className="flex min-h-10 items-center justify-between gap-3 rounded-field border border-line px-3 text-sm text-ink">
                  <span>{t("demo.data.barcodeShowText")}</span>
                  <Switch checked={showText} label={t("demo.data.barcodeShowText")} onChange={setShowText} />
                </div>
              </WorkbenchGroup>

              <WorkbenchGroup
                hint={t("demo.data.qrCodeColorHint")}
                index="03"
                title={t("demo.data.barcodeSectionColor")}
              >
                <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                  <Field label={t("demo.data.barcodeInkLabel")}>
                    <ColorPicker
                      colors={QR_INK_SWATCHES}
                      label={t("demo.data.barcodeInkLabel")}
                      onValueChange={setColor}
                      value={color}
                    />
                  </Field>
                  <Field label={t("demo.data.barcodeBgLabel")}>
                    <ColorPicker
                      colors={QR_BG_SWATCHES}
                      label={t("demo.data.barcodeBgLabel")}
                      onValueChange={setBg}
                      value={bg}
                    />
                  </Field>
                  {hasGuards ? (
                    <Field hint={t("demo.data.barcodeGuardColorHint")} label={t("demo.data.barcodeGuardColorLabel")}>
                      <ColorPicker
                        colors={QR_INK_SWATCHES}
                        label={t("demo.data.barcodeGuardColorLabel")}
                        onValueChange={setGuardColor}
                        value={guardColor}
                      />
                    </Field>
                  ) : null}
                  {showText ? (
                    <Field label={t("demo.data.barcodeTextColorLabel")}>
                      <ColorPicker
                        colors={QR_INK_SWATCHES}
                        label={t("demo.data.barcodeTextColorLabel")}
                        onValueChange={setTextColor}
                        value={textColor}
                      />
                    </Field>
                  ) : null}
                </div>
              </WorkbenchGroup>

              <WorkbenchGroup index="04" title={t("demo.data.barcodeSectionParams")}>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <Field label={t("demo.data.barcodeModuleWidthLabel")}>
                    <Select
                      label={t("demo.data.barcodeModuleWidthLabel")}
                      onValueChange={setModuleWidth}
                      options={moduleWidthOptions}
                      value={moduleWidth}
                    />
                  </Field>
                  <Field label={t("demo.data.barcodeHeightLabel")}>
                    <Select
                      label={t("demo.data.barcodeHeightLabel")}
                      onValueChange={setHeight}
                      options={heightOptions}
                      value={height}
                    />
                  </Field>
                  <Field className="col-span-2 sm:col-span-1" label={t("demo.data.barcodeMarginLabel")}>
                    <Select
                      label={t("demo.data.barcodeMarginLabel")}
                      onValueChange={setExtraMargin}
                      options={marginOptions}
                      value={extraMargin}
                    />
                  </Field>
                </div>
              </WorkbenchGroup>
            </div>
          </div>

          <div className={cn(GRID_PHI, "mt-5 items-start")}>
            <CodeCard className="my-0" code={jsxSnippet} filename="Barcode.tsx" lang="typescript" />
            <div className="flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-code-bg">
              <div className="flex h-9 shrink-0 items-center justify-between gap-2 border-b border-line/60 px-3 font-mono text-xs">
                <span className="truncate text-ink-3">{t("demo.data.barcodePayloadLabel")}</span>
                <CopyButton size="sm" value={humanText} />
              </div>
              <pre className="m-0 max-h-64 min-h-24 overflow-auto p-3 font-mono text-sm leading-relaxed break-all whitespace-pre-wrap text-ink">
                {humanText}
              </pre>
            </div>
          </div>
        </div>
      </LightboxRoot>
    </DemoCard>
  );
}

type QrDemoIconKey = "wechat" | "alipay" | "wifi" | "coffee" | "link" | "heart" | "star";

interface QrDemoIconSpec {
  Comp: ComponentType<{ color?: string; className?: string; strokeWidth?: number | string }>;
  componentName: string;
  /** Lucide stroke glyphs get a heavier stroke inside tiny 2.3-module corner cores. */
  stroke?: boolean;
  labelKey: StringKey;
}

const QR_DEMO_ICONS: Record<QrDemoIconKey, QrDemoIconSpec> = {
  wechat: { Comp: SiWechat, componentName: "SiWechat", labelKey: "demo.data.qrCodeIconWechat" },
  alipay: { Comp: SiAlipay, componentName: "SiAlipay", labelKey: "demo.data.qrCodeIconAlipay" },
  wifi: { Comp: Wifi, componentName: "Wifi", labelKey: "demo.data.qrCodeIconWifi", stroke: true },
  coffee: { Comp: Coffee, componentName: "Coffee", labelKey: "demo.data.qrCodeIconCoffee", stroke: true },
  link: { Comp: Link2, componentName: "Link2", labelKey: "demo.data.qrCodeIconLink", stroke: true },
  heart: { Comp: Heart, componentName: "Heart", labelKey: "demo.data.qrCodeIconHeart", stroke: true },
  star: { Comp: Star, componentName: "Star", labelKey: "demo.data.qrCodeIconStar", stroke: true },
};

const QR_DEMO_ICON_KEYS: readonly QrDemoIconKey[] = ["wechat", "alipay", "wifi", "coffee", "link", "heart", "star"];

function tokenSwatches(tokens: readonly string[]): { color: string; name: string }[] {
  return tokens.map((token) => ({ color: `var(${token})`, name: token }));
}

/** Token-first preset pads: every default swatch is a family token (var(--*)),
 *  while ColorPicker's spectrum / hex field remains available for custom values. */
const QR_INK_SWATCHES = tokenSwatches(["--ink", "--accent", "--accent-hover", "--ok", "--danger", "--ink-2"]);
const QR_BG_SWATCHES = tokenSwatches(["--paper", "--surface", "--bg", "--accent-soft", "--surface-2"]);
/** Alignment bullseye token swatches: hues deliberately distinct from ink and amber
 *  so dot / eye / alignment layers separate (all >=4.4:1 contrast across paper tiers). */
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

const QR_WIFI_EAP_OPTIONS = [
  { label: "PEAP", value: "PEAP" },
  { label: "TTLS", value: "TTLS" },
  { label: "TLS", value: "TLS" },
] as const;

const QR_WIFI_PHASE2_OPTIONS = [
  { label: "MSCHAPV2", value: "MSCHAPV2" },
  { label: "GTC", value: "GTC" },
  { label: "TLS", value: "TLS" },
] as const;

/** Representative 5×5 module specimen: singletons, pairs, L bends and a straight run,
 *  rendered by the exact dotStylePath geometry with a 1-module quiet margin. */
const DOT_SWATCH_GRID: readonly (readonly boolean[])[] = [
  [true, true, false, true, false],
  [false, true, false, false, true],
  [true, false, true, true, true],
  [false, false, true, false, false],
  [true, true, true, false, true],
];

function isEnterpriseEncryption(value: WifiQrEncryption): boolean {
  return value.endsWith("-EAP");
}

function samePositions(a: readonly QRCodeCornerPosition[], b: readonly QRCodeCornerPosition[]): boolean {
  return a.length === b.length && b.every((pos) => a.includes(pos));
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

function StyleTile({
  active,
  children,
  label,
  onClick,
}: {
  active: boolean;
  children: ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <Button
      aria-pressed={active}
      className={cn(
        "flex h-auto w-full min-w-0 flex-col items-center gap-1.5 rounded-field border p-2.5 transition-colors dur-fast ease-standard",
        active
          ? "border-accent-strong bg-accent-soft text-accent"
          : "border-line bg-surface text-ink-2 hover:border-accent/40 hover:bg-surface-2 hover:text-ink",
      )}
      onClick={onClick}
      variant="bare"
    >
      <span className="grid place-items-center py-0.5">{children}</span>
      <span className="w-full text-center text-control font-medium leading-tight">{label}</span>
    </Button>
  );
}

/** Serialize a live stage <svg> with computed fills/strokes/fonts inlined so exported
 *  SVG/PNG files render identically outside the page (CSS vars don't reach files). */
function serializeSvgForExport(svg: SVGSVGElement, width: number, height: number): string {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  const sources = [svg, ...Array.from(svg.querySelectorAll("*"))];
  const targets = [clone, ...Array.from(clone.querySelectorAll("*"))];
  for (let i = 0; i < sources.length; i++) {
    const source = sources[i];
    const target = targets[i];
    if (!source || !(target instanceof Element)) continue;
    const tag = source.tagName.toLowerCase();
    const cs = window.getComputedStyle(source);
    if (
      source.hasAttribute("fill") ||
      ["path", "rect", "circle", "ellipse", "polygon", "polyline", "svg", "text"].includes(tag)
    ) {
      target.setAttribute("fill", cs.fill);
    }
    if (source.hasAttribute("stroke") || ["path", "circle", "line", "polyline", "svg"].includes(tag)) {
      target.setAttribute("stroke", cs.stroke);
      target.setAttribute("stroke-width", cs.strokeWidth);
    }
    if (source.hasAttribute("color")) target.setAttribute("color", cs.color);
    if (tag === "text") {
      target.setAttribute("font-family", cs.fontFamily);
      target.setAttribute("font-size", cs.fontSize);
      target.setAttribute("font-weight", cs.fontWeight);
    }
  }
  clone.removeAttribute("class");
  clone.setAttribute("width", String(width));
  clone.setAttribute("height", String(height));
  return new XMLSerializer().serializeToString(clone);
}

function triggerBlobDownload(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function WorkbenchGroup({
  children,
  hint,
  index,
  title,
}: {
  children: ReactNode;
  hint?: string;
  index: string;
  title: string;
}) {
  return (
    <section className="p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h4 className={cn(CARD_TITLE_SM, "flex items-baseline gap-2.5")}>
          <span aria-hidden="true" className="font-mono text-xs font-normal text-accent">
            {index}
          </span>
          <span>{title}</span>
        </h4>
        {hint ? <span className="text-xs text-ink-3">{hint}</span> : null}
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export function QRCodeDemo() {
  const { t } = useT();
  const [mode, setMode] = useState<"text" | "wifi">("text");
  const [textValue, setTextValue] = useState("https://www.zhijie.online");
  const [ssid, setSsid] = useState("ZJDesign");
  const [password, setPassword] = useState("ZJDesign");
  const [showPassword, setShowPassword] = useState(true);
  const [encryption, setEncryption] = useState<WifiQrEncryption>("WPA2/WPA3");
  const [hidden, setHidden] = useState(false);
  const [saeIdentifier, setSaeIdentifier] = useState("");
  const [saePkPublicKey, setSaePkPublicKey] = useState("");
  const [identity, setIdentity] = useState("alice");
  const [anonymousIdentity, setAnonymousIdentity] = useState("anon");
  const [eapMethod, setEapMethod] = useState<"PEAP" | "TTLS" | "TLS">("PEAP");
  const [phase2Method, setPhase2Method] = useState<"MSCHAPV2" | "GTC" | "TLS">("MSCHAPV2");
  const [domain, setDomain] = useState("corp.example");
  const [placement, setPlacement] = useState<"corners" | "center" | "none">("center");
  const [iconKey, setIconKey] = useState<QrDemoIconKey>("link");
  const [cornerSelection, setCornerSelection] = useState<QRCodeCornerPosition[]>([...QRCODE_CORNER_POSITIONS]);
  const [color, setColor] = useState("var(--ink)");
  const [bg, setBg] = useState("var(--paper)");
  const [iconColor, setIconColor] = useState("var(--accent)");
  const [iconBadgeBg, setIconBadgeBg] = useState("var(--paper)");
  const [iconShape, setIconShape] = useState<"circle" | "roundedSquare">("roundedSquare");
  const [ecc, setEcc] = useState<"auto" | "L" | "M" | "Q" | "H">("auto");
  const [dotStyle, setDotStyle] = useState<QRCodeDotStyle>("rounded");
  const [eyeStyle, setEyeStyle] = useState<QRCodeEyeStyle>("rounded");
  const [dotAuto, setDotAuto] = useState(true);
  const [dotFusion, setDotFusion] = useState(true);
  const [eyeColor, setEyeColor] = useState("var(--accent)");
  const [alignmentColor, setAlignmentColor] = useState<string | undefined>("var(--ok)");
  const [margin, setMargin] = useState("3");
  const [version, setVersion] = useState("auto");
  const stageBoxRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState<"png" | "svg" | null>(null);

  const enterprise = isEnterpriseEncryption(encryption);
  const personalWpa = !enterprise && encryption !== "nopass" && encryption !== "WEP";
  const qrValue =
    mode === "wifi"
      ? wifiQrValue({
          anonymousIdentity: enterprise ? anonymousIdentity : undefined,
          domain: enterprise ? domain : undefined,
          eapMethod: enterprise ? eapMethod : undefined,
          encryption,
          hidden,
          identity: enterprise ? identity : undefined,
          password: encryption === "nopass" ? "" : password,
          phase2Method: enterprise && eapMethod !== "TLS" ? phase2Method : undefined,
          saePasswordIdentifier: personalWpa ? saeIdentifier : undefined,
          saePkPublicKey: personalWpa ? saePkPublicKey : undefined,
          ssid,
          transitionDisable: personalWpa && saePkPublicKey !== "" ? 2 : undefined,
        })
      : textValue;
  const iconSpec = QR_DEMO_ICONS[iconKey];
  const IconComp = iconSpec.Comp;
  const hasCorners = placement === "corners" && cornerSelection.length > 0;
  const hasCenterIcon = placement === "center";
  const eccEffective = ecc === "auto" ? (hasCorners || hasCenterIcon ? "H" : "M") : ecc;
  let exportable = true;
  try {
    encode(qrValue, { ecc: eccEffective });
  } catch {
    exportable = false;
  }

  const handleDownload = async (format: "png" | "svg") => {
    const svg = stageBoxRef.current?.querySelector("svg");
    if (!svg) return;
    setDownloading(format);
    try {
      const markup = serializeSvgForExport(svg as SVGSVGElement, 1024, 1024);
      const svgBlob = new Blob([markup], { type: "image/svg+xml;charset=utf-8" });
      if (format === "svg") {
        triggerBlobDownload(svgBlob, "zj-qrcode.svg");
        return;
      }
      const url = URL.createObjectURL(svgBlob);
      try {
        const img = new Image();
        img.src = url;
        await img.decode();
        const canvas = document.createElement("canvas");
        canvas.width = 1024;
        canvas.height = 1024;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, 1024, 1024);
        const pngBlob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
        if (pngBlob) triggerBlobDownload(pngBlob, "zj-qrcode.png");
      } finally {
        URL.revokeObjectURL(url);
      }
    } finally {
      setDownloading(null);
    }
  };

  const handlePlacementChange = (next: "corners" | "center" | "none") => {
    setPlacement(next);
    if (next === "corners") setIconColor("var(--paper)");
    else if (next === "center") setIconColor("var(--accent)");
  };

  const toggleCorner = (pos: QRCodeCornerPosition) => {
    setCornerSelection((prev) =>
      prev.includes(pos)
        ? prev.filter((p) => p !== pos)
        : QRCODE_CORNER_POSITIONS.filter((p) => [...prev, pos].includes(p)),
    );
  };

  const qrLines = [`  value={${JSON.stringify(qrValue)}}`];
  if (bg !== "var(--paper)") qrLines.push(`  bg="${bg}"`);
  if (color !== "var(--ink)") qrLines.push(`  color="${color}"`);
  if (margin !== "3") qrLines.push(`  margin={${margin}}`);
  if (dotStyle !== "square") qrLines.push(`  dotStyle="${dotStyle}"`);
  if (!dotFusion) qrLines.push("  dotFusion={false}");
  if (eyeStyle !== "square") qrLines.push(`  eyeStyle="${eyeStyle}"`);
  if (eyeColor !== "var(--accent)") qrLines.push(`  eyeColor="${eyeColor}"`);
  if (alignmentColor !== undefined && alignmentColor !== "var(--ok)")
    qrLines.push(`  alignmentColor="${alignmentColor}"`);
  if (version !== "auto") qrLines.push(`  version={${version}}`);
  if (ecc !== "auto") qrLines.push(`  ecc="${ecc}"`);
  if (hasCorners) {
    const cornerIconAttrs = iconSpec.stroke ? `color="${iconColor}" strokeWidth={3}` : `color="${iconColor}"`;
    qrLines.push(`  cornerIcon={<${iconSpec.componentName} ${cornerIconAttrs} />}`);
    if (!samePositions(cornerSelection, QRCODE_CORNER_POSITIONS)) {
      qrLines.push(`  cornerPositions={[${cornerSelection.map((p) => JSON.stringify(p)).join(", ")}]}`);
    }
  } else if (hasCenterIcon) {
    qrLines.push(`  icon={<${iconSpec.componentName} color="${iconColor}" />}`);
    if (iconBadgeBg !== bg) qrLines.push(`  iconBadgeBg="${iconBadgeBg}"`);
    if (iconShape !== "circle") qrLines.push(`  iconShape="${iconShape}"`);
  }
  qrLines.push("  lightbox");
  const jsxSnippet = `<QRCode\n${qrLines.join("\n")}\n/>`;

  const versionOptions = [
    { label: t("demo.data.qrCodeAuto"), value: "auto" },
    ...Array.from({ length: 10 }, (_, index) => {
      const v = index + 1;
      const side = 17 + v * 4;
      return { label: `${v} (${side}×${side})`, value: String(v) };
    }),
  ];
  const marginOptions = Array.from({ length: 6 }, (_, index) => ({ label: String(index), value: String(index) }));
  const wifiEncryptionOptions = QR_WIFI_ENCRYPTION_OPTIONS.map((option) =>
    option.value === "nopass" ? { ...option, label: t("demo.data.qrCodeWifiOpen") } : option,
  );

  const specimens = [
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

  return (
    <DemoCard>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h3 className={CARD_TITLE}>{t("demo.data.qrCodeSpecimenTitle")}</h3>
        <p className="max-w-xl text-xs leading-relaxed text-ink-3">{t("demo.data.qrCodeLightboxNote")}</p>
      </div>
      <LightboxRoot>
        <div className="mt-4 grid grid-cols-2 gap-4 xl:grid-cols-4">
          {specimens.map((item) => (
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

        <div className="mt-10 border-t border-line pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className={CARD_TITLE}>{t("demo.data.qrCodeCustomTitle")}</h3>
            <span className={META}>uqr · SVG · φ</span>
          </div>

          <div className={cn(GRID_PHI_INV, "mt-5 items-start")}>
            <aside className="min-w-0 lg:sticky lg:top-32">
              <div className={cn(PAPER_CARD, "overflow-hidden border border-line")}>
                <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-3">
                  <span className={META}>{t("demo.data.qrCodeStageLabel")}</span>
                  <span className="truncate text-xs font-medium text-ink">
                    {t(QR_EYE_LABELS[eyeStyle])} · {t(QR_DOT_LABELS[dotStyle])} ·{" "}
                    {dotFusion ? t("demo.data.qrCodeFusionMerged") : t("demo.data.qrCodeFusionSeparate")}
                  </span>
                </div>
                <div className="bg-bg p-5 sm:p-7">
                  <div
                    className="mx-auto aspect-square w-full max-w-72 rounded-card border border-line p-4 shadow-card"
                    ref={stageBoxRef}
                    style={{ backgroundColor: bg }}
                  >
                    {exportable ? (
                      <QRCode
                        bg={bg}
                        className="size-full"
                        color={color}
                        alignmentColor={alignmentColor}
                        cornerIcon={
                          hasCorners ? (
                            <IconComp color={iconColor} strokeWidth={iconSpec.stroke ? 3 : undefined} />
                          ) : undefined
                        }
                        cornerPositions={hasCorners ? cornerSelection : undefined}
                        dotFusion={dotFusion}
                        dotStyle={dotStyle}
                        ecc={ecc === "auto" ? undefined : ecc}
                        eyeColor={eyeColor}
                        eyeStyle={eyeStyle}
                        icon={hasCenterIcon ? <IconComp color={iconColor} /> : undefined}
                        iconBadgeBg={iconBadgeBg}
                        iconShape={iconShape}
                        lightbox
                        margin={Number(margin)}
                        size={256}
                        value={qrValue}
                        version={version === "auto" ? undefined : Number(version)}
                      />
                    ) : (
                      <p className="grid size-full place-items-center text-center text-sm text-danger">
                        {t("demo.data.qrCodeInvalid")}
                      </p>
                    )}
                  </div>
                </div>
                <div className="border-t border-line px-4 py-3 text-center">
                  <p className="font-mono text-xs text-ink-3">
                    {`ECC ${eccEffective} · QZ ${Number(margin) + 1} · V${version === "auto" ? "auto" : version}`}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-3">{t("demo.data.qrCodeScanHint")}</p>
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                    <Button
                      disabled={downloading !== null || !exportable}
                      onClick={() => void handleDownload("png")}
                      size="sm"
                      type="button"
                      variant="primary"
                    >
                      <Download aria-hidden="true" className="size-3.5" />
                      {t("demo.data.qrCodeDownloadPng")}
                    </Button>
                    <Button
                      disabled={downloading !== null || !exportable}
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
              </div>
            </aside>

            <div className={cn(CARD_FLAT, "min-w-0 divide-y divide-line")}>
              <WorkbenchGroup index="01" title={t("demo.data.qrCodeSectionContent")}>
                <Segmented
                  label={t("demo.data.qrCodeModeLabel")}
                  onChange={setMode}
                  options={[
                    { label: t("demo.data.qrCodeModeText"), value: "text" },
                    { label: t("demo.data.qrCodeModeWifi"), value: "wifi" },
                  ]}
                  value={mode}
                />
                {mode === "wifi" ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                      <Field label={t("demo.data.qrCodeWifiSsid")}>
                        <Input onChange={(event) => setSsid(event.target.value)} placeholder="ZJDesign" value={ssid} />
                      </Field>
                      <Field label={t("demo.data.qrCodeWifiEncryption")}>
                        <Select
                          label={t("demo.data.qrCodeWifiEncryption")}
                          onValueChange={(value) => setEncryption(value as WifiQrEncryption)}
                          options={wifiEncryptionOptions}
                          value={encryption}
                        />
                      </Field>
                      <Field label={t("demo.data.qrCodeWifiPassword")}>
                        <Input
                          autoComplete="off"
                          disabled={encryption === "nopass"}
                          onChange={(event) => setPassword(event.target.value)}
                          suffix={
                            <IconButton
                              active={showPassword}
                              className="size-6"
                              disabled={encryption === "nopass"}
                              label={
                                showPassword
                                  ? t("demo.data.qrCodeWifiHidePassword")
                                  : t("demo.data.qrCodeWifiShowPassword")
                              }
                              onClick={() => setShowPassword((current) => !current)}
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
                          value={password}
                        />
                      </Field>
                      <div className="flex min-h-10 items-center justify-between gap-3 self-end rounded-field border border-line px-3 text-sm text-ink">
                        <span>{t("demo.data.qrCodeWifiHidden")}</span>
                        <Switch checked={hidden} label={t("demo.data.qrCodeWifiHidden")} onChange={setHidden} />
                      </div>
                      {personalWpa ? (
                        <>
                          <Field label={t("demo.data.qrCodeWifiSaeIdentifier")}>
                            <Input
                              onChange={(event) => setSaeIdentifier(event.target.value)}
                              placeholder="my-id"
                              value={saeIdentifier}
                            />
                          </Field>
                          <Field label={t("demo.data.qrCodeWifiSaePkKey")}>
                            <Input
                              onChange={(event) => setSaePkPublicKey(event.target.value)}
                              placeholder="MDkwEwYH..."
                              value={saePkPublicKey}
                            />
                          </Field>
                        </>
                      ) : null}
                      {enterprise ? (
                        <>
                          <Field label={t("demo.data.qrCodeWifiIdentity")}>
                            <Input onChange={(event) => setIdentity(event.target.value)} value={identity} />
                          </Field>
                          <Field label={t("demo.data.qrCodeWifiAnonymousIdentity")}>
                            <Input
                              onChange={(event) => setAnonymousIdentity(event.target.value)}
                              value={anonymousIdentity}
                            />
                          </Field>
                          <Field label={t("demo.data.qrCodeWifiEapMethod")}>
                            <Select
                              label={t("demo.data.qrCodeWifiEapMethod")}
                              onValueChange={(value) => setEapMethod(value as "PEAP" | "TTLS" | "TLS")}
                              options={QR_WIFI_EAP_OPTIONS}
                              value={eapMethod}
                            />
                          </Field>
                          <Field label={t("demo.data.qrCodeWifiPhase2Method")}>
                            <Select
                              disabled={eapMethod === "TLS"}
                              label={t("demo.data.qrCodeWifiPhase2Method")}
                              onValueChange={(value) => setPhase2Method(value as "MSCHAPV2" | "GTC" | "TLS")}
                              options={QR_WIFI_PHASE2_OPTIONS}
                              value={phase2Method}
                            />
                          </Field>
                          <Field className="sm:col-span-2" label={t("demo.data.qrCodeWifiDomain")}>
                            <Input onChange={(event) => setDomain(event.target.value)} value={domain} />
                          </Field>
                        </>
                      ) : null}
                    </div>
                    {enterprise ? (
                      <p className="rounded-field bg-surface-2 p-3 text-xs leading-relaxed text-ink-3">
                        {t("demo.data.qrCodeWifiEnterpriseNote")}
                      </p>
                    ) : null}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Field label={t("demo.data.qrCodeTextLabel")}>
                      <Input onChange={(event) => setTextValue(event.target.value)} value={textValue} />
                    </Field>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        className={cn(CHIP_OUTLINE, CHIP_OUTLINE_IDLE)}
                        onClick={() => setTextValue("https://www.zhijie.online")}
                        variant="bare"
                      >
                        zhijie.online
                      </Button>
                      <Button
                        className={cn(CHIP_OUTLINE, CHIP_OUTLINE_IDLE)}
                        onClick={() => setTextValue("wxp://f2f0TEvZy4xqQLu0w9-rNxAk0JtYbf5IEG4a")}
                        variant="bare"
                      >
                        {t("demo.data.qrCodePresetWechat")}
                      </Button>
                      <Button
                        className={cn(CHIP_OUTLINE, CHIP_OUTLINE_IDLE)}
                        onClick={() => setTextValue("https://qr.alipay.com/fkx19124qzdcw5pj0ee0h8a")}
                        variant="bare"
                      >
                        {t("demo.data.qrCodePresetAlipay")}
                      </Button>
                    </div>
                  </div>
                )}
              </WorkbenchGroup>

              <WorkbenchGroup index="02" title={t("demo.data.qrCodeSectionShapes")}>
                <Field label={t("demo.data.qrCodeEyeLabel")}>
                  <div className="grid grid-cols-3 gap-2.5">
                    {QRCODE_EYE_STYLES.map((style) => (
                      <StyleTile
                        active={eyeStyle === style}
                        key={style}
                        label={t(QR_EYE_LABELS[style])}
                        onClick={() => {
                          setEyeStyle(style);
                          if (dotAuto) setDotStyle(style);
                        }}
                      >
                        <EyeStylePreview eyeStyle={style} />
                      </StyleTile>
                    ))}
                  </div>
                </Field>
                <Field label={t("demo.data.qrCodeDotLabel")}>
                  <div className="grid grid-cols-3 gap-2.5">
                    {QRCODE_DOT_STYLES.map((style) => (
                      <StyleTile
                        active={dotStyle === style}
                        key={style}
                        label={t(QR_DOT_LABELS[style])}
                        onClick={() => {
                          setDotStyle(style);
                          setDotAuto(false);
                        }}
                      >
                        <DotStylePreview dotFusion={dotFusion} dotStyle={style} />
                      </StyleTile>
                    ))}
                  </div>
                  {dotAuto ? null : (
                    <div className="mt-2 flex justify-end">
                      <Button
                        onClick={() => {
                          setDotStyle(eyeStyle);
                          setDotAuto(true);
                        }}
                        size="xs"
                        variant="ghost"
                      >
                        {t("demo.data.qrCodeDotAutoReset")}
                      </Button>
                    </div>
                  )}
                </Field>
                <Field hint={t("demo.data.qrCodeFusionHint")} label={t("demo.data.qrCodeFusionLabel")}>
                  <Segmented
                    label={t("demo.data.qrCodeFusionLabel")}
                    onChange={(value) => setDotFusion(value === "fused")}
                    options={[
                      { label: t("demo.data.qrCodeFusionMerged"), value: "fused" },
                      { label: t("demo.data.qrCodeFusionSeparate"), value: "separate" },
                    ]}
                    value={dotFusion ? "fused" : "separate"}
                  />
                </Field>
              </WorkbenchGroup>

              <WorkbenchGroup index="03" title={t("demo.data.qrCodeSectionBranding")}>
                <Segmented
                  label={t("demo.data.qrCodeBadgePlacement")}
                  onChange={handlePlacementChange}
                  options={[
                    { label: t("demo.data.qrCodePlaceNone"), value: "none" },
                    { label: t("demo.data.qrCodePlaceCenter"), value: "center" },
                    { label: t("demo.data.qrCodePlaceCorners"), value: "corners" },
                  ]}
                  value={placement}
                />
                {placement !== "none" ? (
                  <Field label={t("demo.data.qrCodeIconLabel")}>
                    <div className="flex flex-wrap gap-2">
                      {QR_DEMO_ICON_KEYS.map((key) => {
                        const spec = QR_DEMO_ICONS[key];
                        const SpecIcon = spec.Comp;
                        const active = iconKey === key;
                        return (
                          <Button
                            aria-pressed={active}
                            className={cn(CHIP_OUTLINE, active ? CHIP_OUTLINE_ACTIVE : CHIP_OUTLINE_IDLE)}
                            key={key}
                            onClick={() => setIconKey(key)}
                            variant="bare"
                          >
                            <SpecIcon aria-hidden="true" className="size-3.5" />
                            {t(spec.labelKey)}
                          </Button>
                        );
                      })}
                    </div>
                  </Field>
                ) : null}

                {placement === "corners" ? (
                  <Field label={t("demo.data.qrCodeCornerWhereLabel")}>
                    <div className="space-y-3">
                      <div className="grid w-full max-w-56 grid-cols-2 gap-2">
                        {cornerTiles.map(({ label, pos }) => {
                          const active = cornerSelection.includes(pos);
                          return (
                            <Button
                              aria-pressed={active}
                              className={cn(
                                "flex min-h-11 items-center gap-2 rounded-field border px-2.5 text-left transition-colors dur-fast ease-standard",
                                active
                                  ? "border-accent-strong bg-accent-soft text-accent"
                                  : "border-line bg-surface text-ink-2 hover:bg-surface-2 hover:text-ink",
                              )}
                              key={pos}
                              onClick={() => toggleCorner(pos)}
                              variant="bare"
                            >
                              <EyeStylePreview eyeStyle={eyeStyle} small />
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
                            aria-pressed={samePositions(cornerSelection, preset.value)}
                            className={cn(
                              CHIP_OUTLINE,
                              samePositions(cornerSelection, preset.value) ? CHIP_OUTLINE_ACTIVE : CHIP_OUTLINE_IDLE,
                            )}
                            key={preset.label}
                            onClick={() => setCornerSelection([...preset.value])}
                            variant="bare"
                          >
                            {preset.label}
                          </Button>
                        ))}
                        <span className="ms-auto font-mono text-xs tabular-nums text-ink-3">
                          {cornerSelection.length}/3
                        </span>
                      </div>
                    </div>
                  </Field>
                ) : null}

                {placement === "center" ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label={t("demo.data.qrCodeShapeLabel")}>
                      <Segmented
                        label={t("demo.data.qrCodeShapeLabel")}
                        onChange={(value) => setIconShape(value as "circle" | "roundedSquare")}
                        options={[
                          { label: t("demo.data.qrCodeShapeCircle"), value: "circle" },
                          { label: t("demo.data.qrCodeShapeRoundedSquare"), value: "roundedSquare" },
                        ]}
                        value={iconShape}
                      />
                    </Field>
                    <Field hint={t("demo.data.qrCodeBadgeBgHint")} label={t("demo.data.qrCodeBadgeBgLabel")}>
                      <ColorPicker
                        colors={QR_BG_SWATCHES}
                        label={t("demo.data.qrCodeBadgeBgLabel")}
                        onValueChange={setIconBadgeBg}
                        value={iconBadgeBg}
                      />
                    </Field>
                  </div>
                ) : null}
              </WorkbenchGroup>

              <WorkbenchGroup
                hint={t("demo.data.qrCodeColorHint")}
                index="04"
                title={t("demo.data.qrCodeSectionColor")}
              >
                <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-3">
                  <Field label={t("demo.data.qrCodeInkLabel")}>
                    <ColorPicker
                      colors={QR_INK_SWATCHES}
                      label={t("demo.data.qrCodeInkLabel")}
                      onValueChange={setColor}
                      value={color}
                    />
                  </Field>
                  <Field label={t("demo.data.qrCodeEyeColorLabel")}>
                    <ColorPicker
                      colors={QR_INK_SWATCHES}
                      label={t("demo.data.qrCodeEyeColorLabel")}
                      onValueChange={setEyeColor}
                      value={eyeColor}
                    />
                  </Field>
                  <Field hint={t("demo.data.qrCodeAlignColorHint")} label={t("demo.data.qrCodeAlignColorLabel")}>
                    <ColorPicker
                      colors={QR_ALIGN_SWATCHES}
                      label={t("demo.data.qrCodeAlignColorLabel")}
                      onValueChange={setAlignmentColor}
                      value={alignmentColor ?? color}
                    />
                  </Field>
                  <Field label={t("demo.data.qrCodeBgLabel")}>
                    <ColorPicker
                      colors={QR_BG_SWATCHES}
                      label={t("demo.data.qrCodeBgLabel")}
                      onValueChange={setBg}
                      value={bg}
                    />
                  </Field>
                  {placement !== "none" ? (
                    <Field label={t("demo.data.qrCodeIconColorLabel")}>
                      <ColorPicker
                        colors={QR_ICON_SWATCHES}
                        label={t("demo.data.qrCodeIconColorLabel")}
                        onValueChange={setIconColor}
                        value={iconColor}
                      />
                    </Field>
                  ) : null}
                </div>
              </WorkbenchGroup>

              <WorkbenchGroup index="05" title={t("demo.data.qrCodeSectionParams")}>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <Field label={t("demo.data.qrCodeMarginLabel")}>
                    <Select
                      label={t("demo.data.qrCodeMarginLabel")}
                      onValueChange={setMargin}
                      options={marginOptions}
                      value={margin}
                    />
                  </Field>
                  <Field label={t("demo.data.qrCodeVersionLabel")}>
                    <Select
                      label={t("demo.data.qrCodeVersionLabel")}
                      onValueChange={setVersion}
                      options={versionOptions}
                      value={version}
                    />
                  </Field>
                  <Field className="col-span-2 sm:col-span-1" label={t("demo.data.qrCodeEccLabel")}>
                    <Select
                      label={t("demo.data.qrCodeEccLabel")}
                      onValueChange={(value) => setEcc(value as "auto" | "L" | "M" | "Q" | "H")}
                      options={[
                        { label: t("demo.data.qrCodeAuto"), value: "auto" },
                        { label: "L (7%)", value: "L" },
                        { label: "M (15%)", value: "M" },
                        { label: "Q (25%)", value: "Q" },
                        { label: "H (30%)", value: "H" },
                      ]}
                      value={ecc}
                    />
                  </Field>
                </div>
              </WorkbenchGroup>
            </div>
          </div>

          <div className={cn(GRID_PHI, "mt-5 items-start")}>
            <CodeCard className="my-0" code={jsxSnippet} filename="QRCode.tsx" lang="typescript" />
            <div className="flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-code-bg">
              <div className="flex h-9 shrink-0 items-center justify-between gap-2 border-b border-line/60 px-3 font-mono text-xs">
                <span className="truncate text-ink-3">{t("demo.data.qrCodePayloadLabel")}</span>
                <CopyButton size="sm" value={qrValue} />
              </div>
              <pre className="m-0 max-h-64 min-h-24 overflow-auto p-3 font-mono text-sm leading-relaxed break-all whitespace-pre-wrap text-ink">
                {qrValue}
              </pre>
            </div>
          </div>
        </div>
      </LightboxRoot>
    </DemoCard>
  );
}

export function GroupAvatarDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-8">
        <GroupAvatar
          items={[
            { fallback: "A" },
            { fallback: "B" },
            { fallback: "C" },
            { fallback: "D" },
            { fallback: "E" },
            { fallback: "F" },
          ]}
        />
        <span className="flex items-center gap-2 text-sm text-ink-2">
          <AgentAvatar /> {t("demo.data.withAgent")}
        </span>
      </div>
    </DemoCard>
  );
}

/** The demonstration the component tier no longer carries: the SOURCE
    belongs to the caller (a public favicon service here), the component
    only renders — and a failed load lands on FaviconMark, the Tor glyph
    for .onion addresses. */

export function FaviconDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-4 sm:gap-5">
        {[
          "github.com",
          "developer.mozilla.org",
          "lobehub.com",
          "not-a-real-domain.invalid",
          "2gzyxa5ihm7nsggfxnu52rck2vv4rvmdlkiu3zzui5du4xyclen53wid.onion",
        ].map((site) => (
          <span className="flex min-w-0 max-w-full items-center gap-2 font-mono text-xs text-ink-2" key={site}>
            <span className="shrink-0">
              <Favicon
                address={site}
                className="size-4 shrink-0 rounded"
                src={`https://icons.duckduckgo.com/ip3/${site}.ico`}
              />
            </span>
            <span className="min-w-0 break-all">{site}</span>
          </span>
        ))}
        <span
          className="flex items-center gap-2 rounded-field border border-line bg-surface px-2.5 py-1.5"
          title="Favicon fallback marks"
        >
          <Favicon address="github.com" className="size-4" fallbackClassName="size-4" />
          <FaviconMark address="github.com" className="size-4" />
          <Favicon
            address="2gzyxa5ihm7nsggfxnu52rck2vv4rvmdlkiu3zzui5du4xyclen53wid.onion"
            className="size-4"
            fallbackClassName="size-4"
          />
          <Favicon
            address="custom.lane"
            fallbackIcon={<Star aria-hidden="true" className="size-3.5 text-accent" />}
            fallbackClassName="size-4 rounded-full bg-accent-soft"
          />
        </span>
        <span className="flex min-w-0 max-w-full flex-wrap items-center gap-2 font-mono text-xs text-ink-2">
          <FileTypeIcon name="report.pdf" /> {t("demo.data.filePdf")}
          <FileTypeIcon name="budget.xlsx" /> {t("demo.data.fileSheet")}
          <FileTypeIcon name="scene.mp4" /> {t("demo.data.fileVideo")}
        </span>
      </div>
    </DemoCard>
  );
}

export function ElapsedTimeDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-8 text-sm text-ink-2">
        <span>
          {t("demo.data.elapsedLive")}: <ElapsedTime from={Date.now() - 83_000} /> ({t("demo.data.elapsedRunning")})
        </span>
        <span>
          {t("demo.data.elapsedFixed")}: <ElapsedTime from={Date.now() - 3600_000} to={Date.now()} />
        </span>
      </div>
    </DemoCard>
  );
}

export function EmojiPickerDemo() {
  const [emoji, setEmoji] = useState("😀");
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex items-center gap-4">
        <span className="text-3xl">{emoji}</span>
        <EmojiPicker label={t("demoTitle.data.emojiPicker")} onValueChange={setEmoji} value={emoji} />
      </div>
    </DemoCard>
  );
}

export function HighlighterDemo() {
  return (
    <DemoCard>
      <CodeCard
        code={["function greet(name: string) {", "  return 'hello ' + name;", "}"].join("\n")}
        filename="greet.ts"
        lang="typescript"
      />
    </DemoCard>
  );
}

export function CodeDiffDemo() {
  return (
    <DemoCard>
      <CodeDiff
        after={"function greet(name: string) {\n  return 'hello ' + name;\n}"}
        before={"function greet(name) {\n  return 'hi ' + name;\n}"}
        filename="greet.ts"
      />
      <p className="mt-3">
        <DiffStat adds={2} dels={3} />
      </p>
    </DemoCard>
  );
}

export function HtmlPreviewDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <HtmlPreview
        html="<h1 style='font-family:serif'>Paper HTML</h1><p style='color:#6b675c'>Sandboxed fragment — no scripts.</p>"
        title={t("demoTitle.data.htmlPreview")}
      />
    </DemoCard>
  );
}

export function MathFormulaDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <MathFormula tex="E = mc^2" />
      <MathFormula tex={String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`} />
      <p className="mt-2 text-xs text-ink-3">{t("demo.data.mathNote")}</p>
    </DemoCard>
  );
}

export function SortableListDemo() {
  const [order, setOrder] = useState<readonly string[]>(["alpha", "beta", "gamma", "delta"]);
  return (
    <DemoCard>
      <div className="max-w-md">
        <SortableList items={order.map((id) => ({ content: id, id }))} onOrderChange={setOrder} />
        <p className="mt-2 font-mono text-xs text-ink-3">[{order.join(" → ")}]</p>
      </div>
    </DemoCard>
  );
}

export function CitationDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <p className="text-sm leading-loose text-ink-2">
        {t("demo.data.citeLead")} <Citation n={1} onClick={() => {}} /> {t("demo.data.citeMid")}{" "}
        <Citation n={7} onClick={() => {}} /> {t("demo.data.citePhantom")} <Citation n={3} />
      </p>
    </DemoCard>
  );
}

export function FollowUpDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <FollowUp
        onPick={() => {}}
        questions={[t("demo.data.follow1"), t("demo.data.follow2"), t("demo.data.follow3")]}
      />
    </DemoCard>
  );
}

export function ResultDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <EmptyState
        action={
          <Button size="sm" variant="primary">
            {t("demo.data.resultAction")}
          </Button>
        }
        bare
        icon={<span className="font-mono text-lg">⟲</span>}
        line={t("demo.data.resultSub")}
        title={t("demo.data.resultTitle")}
      />
    </DemoCard>
  );
}

export function DownloadButtonDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap gap-3">
        <DownloadButton href="data:text/plain,hello" size="solid">
          {t("demo.data.downloadSolid")}
        </DownloadButton>
        <DownloadButton href="data:text/plain,hello">{t("demo.data.downloadOutline")}</DownloadButton>
      </div>
    </DemoCard>
  );
}
