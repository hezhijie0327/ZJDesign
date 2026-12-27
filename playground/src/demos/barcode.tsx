import {
  BARCODE_BAR_STYLES,
  BARCODE_FORMATS,
  Barcode,
  type BarcodeBarStyle,
  type BarcodeFormat,
  type BarcodeProps,
  Button,
  encodeBarcode,
  LightboxRoot,
} from "@hezhijie0327/zjdesign";
import { CARD_TITLE } from "@hezhijie0327/zjdesign/styles";
import { Download } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import type { StringKey } from "../lib/i18n/en.ts";
import { useT } from "../lib/i18n.tsx";
import { createFields, type FieldDef, VisualChoice } from "../workbench/controls.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import {
  proportionalExportSize,
  rasterizeSvgToPngBlob,
  serializeSvgForExport,
  triggerBlobDownload,
} from "../workbench/exportSvg.ts";
import { formatJsxProps } from "../workbench/jsxCode.ts";
import { BG_SWATCHES, INK_SWATCHES } from "../workbench/swatches.ts";
import { Workbench, type WorkbenchRenderContext } from "../workbench/Workbench.tsx";

export interface BarcodeModel {
  format: BarcodeFormat;
  value: string;
  barStyle: BarcodeBarStyle;
  showText: boolean;
  color: string;
  bg: string;
  guardColor: string;
  textColor: string | undefined;
  moduleWidth: string;
  height: string;
  extraMargin: string;
}

export const BARCODE_DEFAULTS: BarcodeModel = {
  format: "code128",
  value: "ZJDesign-2026",
  barStyle: "square",
  showText: true,
  color: "var(--ink)",
  bg: "var(--paper)",
  guardColor: "var(--accent)",
  textColor: undefined,
  moduleWidth: "2",
  height: "64",
  extraMargin: "0",
};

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

/** ISO quiet zones used only as non-throwing fallback geometry while a value fails encoding. */
const FALLBACK_QUIET_ZONES: Record<BarcodeFormat, number> = {
  code128: 10,
  code39: 10,
  ean13: 11,
  ean8: 7,
  upca: 9,
};

const MODULE_WIDTH_OPTIONS = [1, 2, 3, 4].map((n) => ({ label: `${n}px`, value: String(n) }));
const HEIGHT_OPTIONS = [40, 56, 64, 80, 96, 112].map((n) => ({ label: `${n}px`, value: String(n) }));
const MARGIN_OPTIONS = Array.from({ length: 11 }, (_, index) => ({
  label: index === 0 ? "0 (ISO)" : String(index),
  value: String(index),
}));

function formatHasGuards(format: BarcodeFormat): boolean {
  return format === "ean13" || format === "ean8" || format === "upca";
}

interface BarcodeInspection {
  valid: boolean;
  baseQuietZone: number;
  humanText: string;
  reason?: string;
}

/** Sanitize encoder message into one line (never a stack trace) for inline diagnostics. */
function singleLineEncoderReason(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  return raw
    .replace("Barcode: ", "")
    .replace(/[\r\n]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 140);
}

/** Guarded encoder probe shared by validate/toProps/code/payload — never throws. */
function inspectBarcode(format: BarcodeFormat, value: string): BarcodeInspection {
  try {
    const symbol = encodeBarcode(format, value);
    return { valid: true, baseQuietZone: symbol.quietZone, humanText: symbol.text };
  } catch (err) {
    return {
      valid: false,
      baseQuietZone: FALLBACK_QUIET_ZONES[format] ?? 10,
      humanText: typeof value === "string" ? value : "",
      reason: singleLineEncoderReason(err),
    };
  }
}

function finiteNumber(raw: string, fallback: number): number {
  const n = Number(raw);
  return raw.trim() !== "" && Number.isFinite(n) ? n : fallback;
}

/** Single pure model -> Barcode props mapper feeding both Stage <Barcode {...props}/> and code. */
export function toBarcodeProps(model: BarcodeModel): BarcodeProps {
  const info = inspectBarcode(model.format, model.value);
  return {
    barStyle: model.barStyle,
    bg: model.bg,
    className: "w-full",
    color: model.color,
    format: model.format,
    guardColor: formatHasGuards(model.format) ? model.guardColor : undefined,
    height: finiteNumber(model.height, 64),
    lightbox: true,
    margin: info.baseQuietZone + finiteNumber(model.extraMargin, 0),
    moduleWidth: finiteNumber(model.moduleWidth, 2),
    showText: model.showText,
    ...(model.textColor !== undefined ? { textColor: model.textColor } : {}),
    value: model.value,
  };
}

const BARCODE_SNIPPET_ORDER = [
  "value",
  "format",
  "className",
  "moduleWidth",
  "height",
  "margin",
  "barStyle",
  "color",
  "bg",
  "guardColor",
  "showText",
  "textColor",
  "lightbox",
] as const;

/** Demo-owned runnable snippet derived from the resolved BarcodeProps (omits only true component defaults). */
function barcodeSnippet({ props }: WorkbenchRenderContext<BarcodeModel, BarcodeProps>): string {
  const format = props.format ?? "code128";
  const info = inspectBarcode(format, props.value);
  const defaults = {
    format: "code128",
    moduleWidth: 2,
    height: 64,
    margin: info.baseQuietZone,
    barStyle: "square",
    color: "var(--ink)",
    bg: "var(--paper)",
    guardColor: "var(--accent)",
    showText: false,
  };
  const attrs = formatJsxProps(props, {
    defaults,
    order: BARCODE_SNIPPET_ORDER,
    omit: formatHasGuards(format) ? [] : ["guardColor"],
  });
  const indented = attrs
    .split("\n")
    .filter(Boolean)
    .map((line) => `  ${line}`)
    .join("\n");
  return [
    'import { Barcode } from "@hezhijie0327/zjdesign";',
    "",
    '<div className="w-full">',
    `  <Barcode\n${indented}\n  />`,
    "</div>",
  ].join("\n");
}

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

const f = createFields<BarcodeModel>();

function buildBarcodeFields(t: ReturnType<typeof useT>["t"]): FieldDef<BarcodeModel>[] {
  return [
    f.custom({
      id: "format",
      group: t("demo.data.barcodeSectionContent"),
      label: t("demo.data.barcodeFormatLabel"),
      span: 2,
      render: ({ model, patch }) => (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {BARCODE_FORMATS.map((item) => (
            <VisualChoice
              active={model.format === item}
              key={item}
              label={BARCODE_DEMO_LABELS[item]}
              onClick={() => patch({ format: item, value: BARCODE_DEMO_VALUES[item] })}
            >
              <BarcodeThumb format={item} />
            </VisualChoice>
          ))}
        </div>
      ),
    }),
    f.text("value", {
      label: t("demo.data.barcodeValueLabel"),
      group: t("demo.data.barcodeSectionContent"),
      mono: true,
      span: 2,
      invalid: (m) => !inspectBarcode(m.format, m.value).valid,
    }),
    f.custom({
      id: "barStyle",
      group: t("demo.data.barcodeSectionShapes"),
      label: t("demo.data.barcodeBarStyleLabel"),
      span: 2,
      render: ({ model, patch }) => (
        <div className="grid grid-cols-2 gap-2.5">
          {BARCODE_BAR_STYLES.map((style) => (
            <VisualChoice
              active={model.barStyle === style}
              key={style}
              label={t(BARCODE_BAR_STYLE_LABELS[style])}
              onClick={() => patch({ barStyle: style })}
            >
              <BarcodeThumb barStyle={style} />
            </VisualChoice>
          ))}
        </div>
      ),
    }),
    f.boolean("showText", {
      label: t("demo.data.barcodeShowText"),
      group: t("demo.data.barcodeSectionShapes"),
      span: 2,
    }),
    f.color("color", {
      label: t("demo.data.barcodeInkLabel"),
      group: t("demo.data.barcodeSectionColor"),
      groupHint: t("demo.data.qrCodeColorHint"),
      swatches: INK_SWATCHES,
    }),
    f.color("bg", {
      label: t("demo.data.barcodeBgLabel"),
      group: t("demo.data.barcodeSectionColor"),
      swatches: BG_SWATCHES,
    }),
    f.color("guardColor", {
      label: t("demo.data.barcodeGuardColorLabel"),
      group: t("demo.data.barcodeSectionColor"),
      hint: t("demo.data.barcodeGuardColorHint"),
      swatches: INK_SWATCHES,
      visible: (m) => formatHasGuards(m.format),
    }),
    f.color("textColor", {
      label: t("demo.data.barcodeTextColorLabel"),
      group: t("demo.data.barcodeSectionColor"),
      swatches: INK_SWATCHES,
      allowInherit: true,
      inheritValue: (m) => m.color,
      visible: (m) => m.showText,
    }),
    f.select("moduleWidth", {
      label: t("demo.data.barcodeModuleWidthLabel"),
      group: t("demo.data.barcodeSectionParams"),
      options: MODULE_WIDTH_OPTIONS,
    }),
    f.select("height", {
      label: t("demo.data.barcodeHeightLabel"),
      group: t("demo.data.barcodeSectionParams"),
      options: HEIGHT_OPTIONS,
    }),
    f.select("extraMargin", {
      label: t("demo.data.barcodeMarginLabel"),
      group: t("demo.data.barcodeSectionParams"),
      options: MARGIN_OPTIONS,
    }),
  ];
}

// Dynamic import keeps barcode.tsx's static specifier allowlist (barcode-studio contract)
// untouched while resolving doc data + examples before first synchronous DemoDoc render.
const [{ barcodeDocData }, { barcodeExamples }] = await Promise.all([
  import("./docs/barcodeDocData.ts"),
  import("./docs/barcodeExamples.tsx"),
]);

export function BarcodeDemo() {
  const { t } = useT();
  const fields = useMemo(() => buildBarcodeFields(t), [t]);
  const stageBoxRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState<"png" | "svg" | null>(null);

  const handleDownload = async (exportFormat: "png" | "svg") => {
    const svg = stageBoxRef.current?.querySelector("svg");
    if (!svg) return;
    setDownloading(exportFormat);
    try {
      const { width, height } = proportionalExportSize(svg, 1024);
      const markup = serializeSvgForExport(svg, width, height);
      if (exportFormat === "svg") {
        const svgBlob = new Blob([markup], { type: "image/svg+xml;charset=utf-8" });
        triggerBlobDownload(svgBlob, "zj-barcode.svg");
        return;
      }
      const pngBlob = await rasterizeSvgToPngBlob(markup, width, height);
      if (pngBlob) triggerBlobDownload(pngBlob, "zj-barcode.png");
    } finally {
      setDownloading(null);
    }
  };

  const gallerySpecimens = [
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

  const presets = [
    { id: "token", label: t("demo.data.barcodeSpecimenTokenTitle"), state: {} },
    {
      id: "amber",
      label: t("demo.data.barcodeSpecimenAmberTitle"),
      state: { format: "ean13", value: BARCODE_DEMO_VALUES.ean13, barStyle: "rounded", guardColor: "var(--accent)" },
    },
    {
      id: "mono",
      label: t("demo.data.barcodeSpecimenMonoTitle"),
      state: { format: "code39", value: BARCODE_DEMO_VALUES.code39, barStyle: "square" },
    },
    {
      id: "retail",
      label: t("demo.data.barcodeSpecimenRetailTitle"),
      state: { format: "upca", value: BARCODE_DEMO_VALUES.upca, barStyle: "rounded", guardColor: "var(--accent)" },
    },
  ] satisfies readonly { id: string; label: string; state: Partial<BarcodeModel> }[];

  const gallery = (
    <div className="space-y-3">
      <div className="space-y-1">
        <p className={CARD_TITLE}>{t("demo.data.barcodeSpecimenTitle")}</p>
        <p className="text-xs leading-relaxed text-ink-3">{t("demo.data.barcodeLightboxNote")}</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {gallerySpecimens.map((item) => (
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
    </div>
  );

  return (
    <DemoDoc
      data={barcodeDocData}
      examples={barcodeExamples}
      playground={
        <Workbench
          code={barcodeSnippet}
          codeFilename="Barcode.tsx"
          codeLang="typescript"
          defaults={BARCODE_DEFAULTS}
          fields={fields}
          gallery={gallery}
          payload={{
            label: t("demo.data.barcodePayloadLabel"),
            text: ({ model }) => inspectBarcode(model.format, model.value).humanText,
            copyDisabled: ({ invalid }) => invalid,
          }}
          presets={presets}
          renderStage={({ props }) => (
            <div
              className="mx-auto flex min-h-28 w-full items-center justify-center rounded-card border border-line p-4 shadow-card"
              ref={stageBoxRef}
              style={{ backgroundColor: props.bg }}
            >
              <Barcode {...props} />
            </div>
          )}
          stageFooter={({ props, invalid }) => (
            <div className="text-center">
              <p className="font-mono text-xs text-ink-3">
                {`${BARCODE_DEMO_LABELS[props.format ?? "code128"]} · QZ ${props.margin ?? 0} · ${props.moduleWidth ?? 2}px`}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-3">{t("demo.data.barcodeLightboxHint")}</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-3">{t("demo.data.barcodeExportNote")}</p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                <Button
                  disabled={downloading !== null || invalid}
                  onClick={() => void handleDownload("png")}
                  size="sm"
                  type="button"
                  variant="primary"
                >
                  <Download aria-hidden="true" className="size-3.5" />
                  {t("demo.data.barcodeDownloadPng")}
                </Button>
                <Button
                  disabled={downloading !== null || invalid}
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
          )}
          stageMeta={({ model }) =>
            `${BARCODE_DEMO_LABELS[model.format]} · ${t(BARCODE_BAR_STYLE_LABELS[model.barStyle])}`
          }
          toProps={toBarcodeProps}
          validate={(m) => {
            const info = inspectBarcode(m.format, m.value);
            return info.valid ? undefined : `${t("demo.data.barcodeInvalid")} ${info.reason ?? ""}`.trim();
          }}
          wrapStage={(children) => <LightboxRoot className="h-full">{children}</LightboxRoot>}
        />
      }
    />
  );
}
