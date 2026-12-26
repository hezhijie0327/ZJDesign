import { cloneElement, isValidElement, type ReactNode, useMemo } from "react";
import { encode } from "uqr";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";

export interface QRCodeProps {
  value: string;
  /** Pixel size (default 128) */
  size?: number;
  /** Extra quiet-zone modules on top of uqr's 1-module border (default 2, i.e. 3 modules total) */
  margin?: number;
  /** Ink color (default var(--ink)) */
  color?: string;
  /** Ground color (default var(--surface)) */
  bg?: string;
  /** Error correction level (default "M", or "H" when icon / cornerIcon is set) */
  ecc?: "L" | "M" | "Q" | "H";
  /** Center logo icon rendered in a padded badge over the symbol center (lucide / brand ReactNode) */
  icon?: ReactNode;
  /** Brand-colored icon (2.3-module box) drawn centered inside each of the three 3x3 black finder
   *  cores with dark margin around it (pass a color that contrasts on the dark ink core). */
  cornerIcon?: ReactNode;
  /** Badge shape for the center icon badge (default "circle") */
  iconShape?: "circle" | "rounded";
  /** Badge backing fill for the center icon badge (default bg) */
  iconBadgeBg?: string;
  /** Mark the code for a surrounding LightboxRoot gallery: clicks delegate into the zoomable SVG viewer */
  lightbox?: boolean;
  className?: string;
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

/** QRCode: the ink-on-paper square code, token-colored so it stays coherent
 *  with the palette (scan reliability: dark-on-light — in dark tiers the
 *  caller should pass explicit light colors). Optional center icon / finder
 *  corner icons ride inside the same SVG so lightbox cloning keeps them. */
export function QRCode({
  value,
  size = 128,
  margin = 2,
  color = "var(--ink)",
  bg = "var(--surface)",
  ecc,
  icon,
  cornerIcon,
  iconShape = "circle",
  iconBadgeBg,
  lightbox = false,
  className,
}: QRCodeProps) {
  const t = useZjT();
  const eccLevel = ecc ?? (icon !== undefined || cornerIcon !== undefined ? "H" : "M");
  const badgeBg = iconBadgeBg ?? bg;
  const { cells, size: matrixSize } = useMemo(() => {
    // uqr's default border: 1 sits inside r.data / r.size — pure QR modules = matrixSize - 2
    const r = encode(value, { ecc: eccLevel });
    return { cells: r.data, size: r.size };
  }, [value, eccLevel]);
  const total = matrixSize + margin * 2;
  const pureModules = matrixSize - 2;
  // uqr's 1-module border sits at index 0 of cells, so pure module (0,0) (the top-left
  // of the 7x7 finder ring) lands at viewBox coordinate (margin + 1, margin + 1).
  const finderOrigin = margin + 1;
  const finderCenters: Array<[string, number, number]> = [
    ["tl", finderOrigin + 3.5, finderOrigin + 3.5],
    ["tr", total - finderOrigin - 3.5, finderOrigin + 3.5],
    ["bl", finderOrigin + 3.5, total - finderOrigin - 3.5],
  ];
  const centerBadgeSize = Math.round(pureModules * 0.24 * 10) / 10;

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
      <g shapeRendering="crispEdges">
        {cells.map((row, y) =>
          row.map((on, x) =>
            on ? (
              <rect fill={color} height={1.02} key={`${x}-${y}`} width={1.02} x={x + margin} y={y + margin} />
            ) : null,
          ),
        )}
      </g>
      {cornerIcon !== undefined
        ? finderCenters.map(([pos, cx, cy]) => svgIconGroup(cornerIcon, `finder-${pos}`, cx, cy, 2.3))
        : null}
      {icon !== undefined ? (
        <g key="center-icon">
          {iconShape === "circle" ? (
            <circle cx={total / 2} cy={total / 2} fill={badgeBg} r={centerBadgeSize / 2} />
          ) : (
            <rect
              fill={badgeBg}
              height={centerBadgeSize}
              rx={centerBadgeSize * 0.28}
              width={centerBadgeSize}
              x={total / 2 - centerBadgeSize / 2}
              y={total / 2 - centerBadgeSize / 2}
            />
          )}
          {svgIconGroup(icon, "center-icon-glyph", total / 2, total / 2, centerBadgeSize * 0.62)}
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
