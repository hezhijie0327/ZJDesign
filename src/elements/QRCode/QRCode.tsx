import { cloneElement, isValidElement, type ReactNode, useMemo } from "react";
import { encode, QrCodeDataType } from "uqr";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import {
  alignmentPathD,
  bullseyeOrigins,
  dotStylePath,
  finderPathD,
  type QRCodeDotStyle,
  type QRCodeEyeStyle,
} from "./qrShapes.ts";

export { QRCODE_DOT_STYLES, QRCODE_EYE_STYLES } from "./qrShapes.ts";
export type { QRCodeDotStyle, QRCodeEyeStyle };

export const QRCODE_CORNER_POSITIONS = ["topLeft", "topRight", "bottomLeft"] as const;

export type QRCodeCornerPosition = (typeof QRCODE_CORNER_POSITIONS)[number];

export interface QRCodeProps {
  value: string;
  /** Pixel size (default 128) */
  size?: number;
  /** Extra quiet-zone modules on top of uqr's 1-module border (default 3 → 4-module ISO quiet zone) */
  margin?: number;
  /** Module ink color (default var(--ink)) */
  color?: string;
  /** Ground color (default var(--paper)) */
  bg?: string;
  /** Error correction level (default "M", or "H" when icon / cornerIcon is set) */
  ecc?: "L" | "M" | "Q" | "H";
  /** Force a QR symbol version 1–40 (falls back to auto when the payload doesn't fit) */
  version?: number;
  /** Data-module shape (default "square"; curated "square" | "rounded" | "dots" | "grid") */
  dotStyle?: QRCodeDotStyle;
  /** Finder-pattern shape (default "square"; curated "square" | "rounded" | "circle") */
  eyeStyle?: QRCodeEyeStyle;
  /** Finder-pattern ink color (defaults to color) */
  eyeColor?: string;
  /** Alignment bullseye ink color (defaults to module color; set a token like var(--accent) for custom tint) */
  alignmentColor?: string;
  /** Center logo icon rendered with a backing badge over the symbol center (lucide / brand ReactNode) */
  icon?: ReactNode;
  /** Brand-colored icon drawn centered over the dark inner core of the selected finder eyes
   *  (the full finder ring + core stay intact; the icon uses one uniform module size). */
  cornerIcon?: ReactNode;
  /** Which finder eyes receive `cornerIcon` — any 1, 2 or all 3 positions (default all three) */
  cornerPositions?: readonly QRCodeCornerPosition[];
  /** Center badge backing shape (default "circle"; `"roundedSquare"` is a 1:1 φ-rounded square) */
  iconShape?: "circle" | "roundedSquare";
  /** Backing fill behind the center icon (default bg; pass "transparent" to skip the badge fill over the reserved pocket) */
  iconBadgeBg?: string;
  /** Mark the code for a surrounding LightboxRoot gallery: clicks delegate into the zoomable SVG viewer */
  lightbox?: boolean;
  className?: string;
}

/** Corner-icon box in QR modules — uniform across every eye style. */
const CORNER_ICON_BOX = 2.3;

/** Golden ratio φ (mirrors --phi in tokens.css); drives center-badge proportions. */
const PHI = 1.61803398875;
/** Center badge side = pureModules / (2φ²) (~19.1% of symbol — compact emblem proportion). */
const BADGE_SIDE_RATIO = 1 / (2 * PHI * PHI);
/** Rounded-square badge corner radius = badge side / (2φ) (golden squircle). */
const BADGE_CORNER_RATIO = 1 / (2 * PHI);
/** Clear halo around the center badge = 1/φ² module (~0.382) — clean paper ring without a wide white blob. */
const BADGE_HALO = 1 / (PHI * PHI);
/** Icon glyph box inside the badge = badge side / √φ (~78.6% fill so the mark reads boldly). */
const ICON_GLYPH_RATIO = 1 / Math.sqrt(PHI);

/** Exact whole-module avoidance for the center badge pocket: a module is omitted iff
 *  its 1×1 square intersects the clearance shape (badge expanded by BADGE_HALO).
 *  Removing whole modules avoids half-cut stubs around non-rectangular badges and
 *  leaves a clean breathing halo for both opaque and transparent badge fills. */
function inBadgePocket(
  px: number,
  py: number,
  pureModules: number,
  clearHalf: number,
  shape: "circle" | "roundedSquare",
): boolean {
  const dx = Math.abs(px + 0.5 - pureModules / 2);
  const dy = Math.abs(py + 0.5 - pureModules / 2);
  if (shape === "circle") {
    // Exact distance from badge center to the nearest point of the module square.
    return Math.hypot(Math.max(0, dx - 0.5), Math.max(0, dy - 0.5)) < clearHalf;
  }
  // Exact AABB overlap between the module square and the clearance square.
  return dx <= clearHalf + 0.5 && dy <= clearHalf + 0.5;
}

/** Embed an SVG icon component (lucide / simple-icons, 24x24 viewBox) as pure vector
 *  <svg> inside the QR <svg> — never <foreignObject>, which rasterizes its HTML subtree
 *  at tiny CSS-pixel sizes (2.3px!) and then upscales into blocky artifacts. */
function svgIconGroup(icon: ReactNode, key: string, cx: number, cy: number, box: number) {
  const child = isValidElement<{ width?: number | string; height?: number | string }>(icon)
    ? cloneElement(icon, { height: 24, width: 24 })
    : icon;
  return (
    <g key={key} transform={`translate(${cx - box / 2} ${cy - box / 2}) scale(${box / 24})`}>
      {child}
    </g>
  );
}

/** QRCode: token-colored ink on cotton paper (default var(--ink) on var(--paper)),
 *  4-module ISO quiet zone and φ-derived radii. Style geometry is curated to four
 *  dot styles and four shared-geometry eye styles; data, format, timing and
 *  alignment modules all derive from the selected dotStyle's shape family.
 *  Icons ride
 *  inside the same SVG so LightboxRoot cloning keeps them. */
export function QRCode({
  value,
  size = 128,
  margin = 3,
  color = "var(--ink)",
  bg = "var(--paper)",
  ecc,
  version,
  dotStyle = "square",
  eyeStyle = "square",
  eyeColor,
  alignmentColor,
  icon,
  cornerIcon,
  cornerPositions,
  iconShape = "circle",
  iconBadgeBg,
  lightbox = false,
  className,
}: QRCodeProps) {
  const t = useZjT();
  const eccLevel = ecc ?? (icon !== undefined || cornerIcon !== undefined ? "H" : "M");
  const badgeBg = iconBadgeBg ?? bg;
  const {
    cells,
    types,
    size: matrixSize,
  } = useMemo(() => {
    // uqr's default border: 1 sits inside r.data / r.size — pure QR modules = matrixSize - 2
    const opts = { ecc: eccLevel };
    let r: ReturnType<typeof encode>;
    if (version !== undefined) {
      try {
        r = encode(value, { ...opts, maxVersion: version, minVersion: version });
      } catch {
        r = encode(value, opts);
      }
    } else {
      r = encode(value, opts);
    }
    return { cells: r.data, size: r.size, types: r.types };
  }, [value, eccLevel, version]);
  const total = matrixSize + margin * 2;
  const pureModules = matrixSize - 2;
  // uqr's 1-module border sits at index 0 of cells, so pure module (0,0) (the top-left
  // of the 7x7 finder ring) lands at viewBox coordinate (margin + 1, margin + 1).
  const finderOrigin = margin + 1;
  const finderCenters: Array<[QRCodeCornerPosition, number, number]> = [
    ["topLeft", finderOrigin + 3.5, finderOrigin + 3.5],
    ["topRight", total - finderOrigin - 3.5, finderOrigin + 3.5],
    ["bottomLeft", finderOrigin + 3.5, total - finderOrigin - 3.5],
  ];
  const activeCornerPositions = cornerPositions === undefined ? null : new Set<string>(cornerPositions);
  const visibleCorners = activeCornerPositions
    ? finderCenters.filter(([pos]) => activeCornerPositions.has(pos))
    : finderCenters;
  const centerBadgeSize = pureModules * BADGE_SIDE_RATIO;
  const centerBadgeRadius = centerBadgeSize * BADGE_CORNER_RATIO;
  // Center icon always reserves a quiet pocket when building modules — whole
  // modules are omitted with a 1/φ² halo, never merely painted over by a sticker.
  const hasCenterIcon = icon !== undefined;
  const badgeClearHalf = centerBadgeSize / 2 + BADGE_HALO;
  const legacyMatrix = dotStyle === "square" && eyeStyle === "square" && eyeColor === undefined;
  const { dataPath, alignD, alignOrigins, finderD } = useMemo(() => {
    if (legacyMatrix) return { dataPath: "", alignD: "", alignOrigins: [] as Array<[number, number]>, finderD: "" };
    const n = pureModules;
    const inClearing = (x: number, y: number) =>
      hasCenterIcon && inBadgePocket(x, y, pureModules, badgeClearHalf, iconShape);
    // Data, format/version bits, timing lines and alignment bullseyes all derive
    // from the selected dotStyle's module language (skipped where center pocket clears them).
    const moduleGrid = Array.from({ length: n }, (_, y) =>
      Array.from({ length: n }, (_, x) => {
        if (inClearing(x, y)) return false;
        const cy = y + 1;
        const cx = x + 1;
        const type = types[cy]?.[cx];
        return (
          cells[cy]?.[cx] === true &&
          (type === QrCodeDataType.Data || type === QrCodeDataType.Function || type === QrCodeDataType.Timing)
        );
      }),
    );
    const alignFootprint = Array.from({ length: n }, (_, y) =>
      Array.from({ length: n }, (_, x) => types[y + 1]?.[x + 1] === QrCodeDataType.Alignment),
    );
    const alignOrigins = bullseyeOrigins(alignFootprint)
      .filter(([x, y]) => !inClearing(x + 2, y + 2))
      .map(([x, y]) => [finderOrigin + x, finderOrigin + y] as [number, number]);
    return {
      dataPath: dotStylePath(dotStyle, moduleGrid, finderOrigin, finderOrigin),
      alignD: alignmentPathD(dotStyle),
      alignOrigins,
      finderD: finderPathD(eyeStyle),
    };
  }, [
    cells,
    types,
    pureModules,
    dotStyle,
    eyeStyle,
    finderOrigin,
    legacyMatrix,
    hasCenterIcon,
    badgeClearHalf,
    iconShape,
  ]);
  const finderFill = eyeColor ?? color;
  const alignFill = alignmentColor ?? color;

  const code = (
    <svg
      aria-label={t("qrcode.label")}
      className={lightbox ? "block size-full" : cn("shrink-0", className)}
      height={size}
      role="img"
      viewBox={`0 0 ${total} ${total}`}
      width={size}
    >
      <rect fill={bg} height={total} width={total} />
      {legacyMatrix ? (
        <g shapeRendering="crispEdges">
          {cells.map((row, y) =>
            row.map((on, x) =>
              on &&
              !(
                hasCenterIcon &&
                x >= 1 &&
                y >= 1 &&
                inBadgePocket(x - 1, y - 1, pureModules, badgeClearHalf, iconShape)
              ) ? (
                <rect fill={color} height={1.02} key={`${x}-${y}`} width={1.02} x={x + margin} y={y + margin} />
              ) : null,
            ),
          )}
        </g>
      ) : (
        <g>
          {dataPath ? (
            <path d={dataPath} fill={color} shapeRendering={dotStyle === "square" ? "crispEdges" : undefined} />
          ) : null}
          {alignOrigins.length > 0 ? (
            <g data-alignment="" fillRule={dotStyle === "dots" ? "evenodd" : "nonzero"}>
              {alignOrigins.map(([x, y]) => (
                <path
                  d={alignD}
                  fill={alignFill}
                  key={`align-${x}-${y}`}
                  shapeRendering={dotStyle === "square" ? "crispEdges" : undefined}
                  transform={`translate(${x} ${y})`}
                />
              ))}
            </g>
          ) : null}
          {finderCenters.map(([pos, cx, cy]) => (
            <path
              d={finderD}
              fill={finderFill}
              fillRule="evenodd"
              key={`finder-${pos}`}
              shapeRendering={eyeStyle === "square" ? "crispEdges" : undefined}
              transform={`translate(${cx - 3.5} ${cy - 3.5})`}
            />
          ))}
        </g>
      )}
      {cornerIcon !== undefined
        ? visibleCorners.map(([pos, cx, cy]) => svgIconGroup(cornerIcon, `finder-${pos}`, cx, cy, CORNER_ICON_BOX))
        : null}
      {icon !== undefined ? (
        <g key="center-icon">
          {iconShape === "circle" ? (
            <circle cx={total / 2} cy={total / 2} fill={badgeBg} r={centerBadgeSize / 2} />
          ) : (
            <rect
              fill={badgeBg}
              height={centerBadgeSize}
              rx={centerBadgeRadius}
              width={centerBadgeSize}
              x={total / 2 - centerBadgeSize / 2}
              y={total / 2 - centerBadgeSize / 2}
            />
          )}
          {svgIconGroup(icon, "center-icon-glyph", total / 2, total / 2, centerBadgeSize * ICON_GLYPH_RATIO)}
        </g>
      ) : null}
    </svg>
  );
  if (!lightbox) return code;
  // LightboxRoot delegates [data-zjs-figure] and reads its descendant <svg>.
  // className goes on the wrapper span (layout sizing like size-full); the svg
  // fills it (default no-class case sizes from the intrinsic size attr).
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
