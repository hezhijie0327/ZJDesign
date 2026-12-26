import { type ReactNode, useMemo } from "react";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { type BarcodeFormat, encodeBarcode } from "./barcodeEncoders.ts";

export type { BarcodeFormat, BarcodeSymbol } from "./barcodeEncoders.ts";
export { BARCODE_FORMATS } from "./barcodeEncoders.ts";

export const BARCODE_BAR_STYLES = ["square", "rounded"] as const;

export type BarcodeBarStyle = (typeof BARCODE_BAR_STYLES)[number];

/** Golden ratio φ (mirrors --phi in tokens.css) driving the bar-end corner radius. */
const PHI = 1.61803398875;
/** Rounded bar corner radius = moduleWidth / (2φ) — shared golden corner language with QRCode. */
const BAR_CORNER_RATIO = 1 / (2 * PHI);
/** Retail guard bars descend 5 narrow modules below the data bars (ISO EAN/UPC guard extension). */
const GUARD_EXTEND_MODULES = 5;

export interface BarcodeProps {
  value: string;
  /** Symbology (default "code128") */
  format?: BarcodeFormat;
  /** Pixel width of one narrow module (default 2) */
  moduleWidth?: number;
  /** Bar height in pixels (default 64) */
  height?: number;
  /** Quiet zone in narrow modules on every side (default: the symbology's ISO quiet zone — 10 for Code128/Code39, 11/7/9 for EAN-13/EAN-8/UPC-A) */
  margin?: number;
  /** Bar ink color (default var(--ink)) */
  color?: string;
  /** Guard-bar ink color for EAN/UPC retail symbols (default var(--accent) amber like QRCode eyes; pass color for monochrome) */
  guardColor?: string;
  /** Ground color (default var(--paper)) */
  bg?: string;
  /** Curated bar terminal shape (default "square") */
  barStyle?: BarcodeBarStyle;
  /** Render human-readable text under the bars (default false) */
  showText?: boolean;
  /** Human-readable text ink (defaults to color) */
  textColor?: string;
  /** Mark the code for a surrounding LightboxRoot gallery: clicks delegate into the zoomable SVG viewer */
  lightbox?: boolean;
  className?: string;
}

interface BarRun {
  x: number;
  width: number;
  guard: boolean;
}

/** Barcode: token-colored linear bars on cotton paper (default var(--ink) on var(--paper)),
 *  ISO quiet zone per symbology and φ-derived rounded terminals. EAN/UPC guard bars default
 *  to amber var(--accent) and extend 5 modules below the data bars, mirroring QRCode's amber
 *  finder eyes; every format renders pure vector <rect> bars (+ optional <text>) in one SVG
 *  so LightboxRoot cloning keeps the full symbol. */
export function Barcode({
  value,
  format = "code128",
  moduleWidth = 2,
  height = 64,
  margin,
  color = "var(--ink)",
  guardColor = "var(--accent)",
  bg = "var(--paper)",
  barStyle = "square",
  showText = false,
  textColor,
  lightbox = false,
  className,
}: BarcodeProps) {
  const t = useZjT();
  const symbol = useMemo(() => encodeBarcode(format, value), [format, value]);
  const quietZone = margin ?? symbol.quietZone;
  const totalModules = symbol.pattern.length + quietZone * 2;
  const svgWidth = totalModules * moduleWidth;
  const verticalQuiet = quietZone * moduleWidth;
  const hasGuards = useMemo(() => symbol.guards.some(Boolean), [symbol]);
  const guardExtend = hasGuards ? GUARD_EXTEND_MODULES * moduleWidth : 0;
  const fontSize = Math.max(10, Math.round(moduleWidth * 6));
  const textGap = showText ? Math.max(4, Math.round(moduleWidth * 2)) : 0;
  const textHeight = showText && symbol.text ? Math.round(fontSize * 1.35) : 0;
  const barTop = verticalQuiet;
  const svgHeight = barTop + height + guardExtend + textGap + textHeight + verticalQuiet;
  const cornerRadius = barStyle === "rounded" ? Math.min(moduleWidth / 2, moduleWidth * BAR_CORNER_RATIO) : 0;
  const bars = useMemo(() => {
    const runs: BarRun[] = [];
    let i = 0;
    while (i < symbol.pattern.length) {
      if (symbol.pattern[i] !== "1") {
        i++;
        continue;
      }
      let end = i;
      while (end < symbol.pattern.length && symbol.pattern[end] === "1") end++;
      runs.push({ x: quietZone + i, width: end - i, guard: symbol.guards[i] === true });
      i = end;
    }
    return runs;
  }, [symbol, quietZone]);
  const ink = textColor ?? color;
  const barNodes: ReactNode[] = bars.map((bar) => (
    <rect
      fill={bar.guard ? guardColor : color}
      height={bar.guard ? height + guardExtend : height}
      key={`bar-${bar.x}`}
      rx={cornerRadius > 0 ? cornerRadius : undefined}
      width={bar.width * moduleWidth}
      x={bar.x * moduleWidth}
      y={barTop}
    />
  ));

  const code = (
    <svg
      aria-label={t("barcode.label")}
      className={lightbox ? "block h-auto w-full" : cn("shrink-0", className)}
      height={svgHeight}
      role="img"
      viewBox={`0 0 ${svgWidth} ${svgHeight}`}
      width={svgWidth}
    >
      <rect fill={bg} height={svgHeight} width={svgWidth} />
      <g shapeRendering={barStyle === "square" ? "crispEdges" : undefined}>{barNodes}</g>
      {showText && symbol.text ? (
        <text
          fill={ink}
          fontFamily="var(--font-mono)"
          fontSize={fontSize}
          textAnchor="middle"
          x={svgWidth / 2}
          y={barTop + height + guardExtend + textGap + fontSize}
        >
          {symbol.text}
        </text>
      ) : null}
    </svg>
  );
  if (!lightbox) return code;
  return (
    <span
      aria-label={value}
      className={cn("inline-flex max-w-full cursor-zoom-in", className)}
      data-zjs-figure=""
      role="group"
    >
      {code}
    </span>
  );
}
