import { useMemo } from "react";
import { encode } from "uqr";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";

export interface QRCodeProps {
  value: string;
  /** Pixel size (default 128) */
  size?: number;
  /** Quiet-zone modules (default 2) */
  margin?: number;
  /** Ink color (default var(--ink)) */
  color?: string;
  /** Ground color (default var(--surface)) */
  bg?: string;
  /** Mark the code for a surrounding LightboxRoot gallery: clicks delegate into the zoomable SVG viewer */
  lightbox?: boolean;
  className?: string;
}

/** QRCode: the ink-on-paper square code, token-colored so it stays coherent
 *  with the palette (scan reliability: dark-on-light — in dark tiers the
 *  caller should pass explicit light colors). */
export function QRCode({
  value,
  size = 128,
  margin = 2,
  color = "var(--ink)",
  bg = "var(--surface)",
  lightbox = false,
  className,
}: QRCodeProps) {
  const t = useZjT();
  const { cells, size: modules } = useMemo(() => {
    const r = encode(value, { ecc: "M" });
    return { cells: r.data, size: r.size };
  }, [value]);
  const total = modules + margin * 2;
  const code = (
    <svg
      aria-label={t("qrcode.label")}
      className={cn("shrink-0", className)}
      height={size}
      role="img"
      shapeRendering="crispEdges"
      viewBox={`0 0 ${total} ${total}`}
      width={size}
    >
      <rect fill={bg} height={total} width={total} />
      {cells.map((row, y) =>
        row.map((on, x) =>
          on ? <rect fill={color} height={1.02} key={`${x}-${y}`} width={1.02} x={x + margin} y={y + margin} /> : null,
        ),
      )}
    </svg>
  );
  if (!lightbox) return code;
  // LightboxRoot delegates [data-zjs-figure] and reads its descendant <svg>
  return (
    <span aria-label={value} className="inline-flex shrink-0 cursor-zoom-in" data-zjs-figure="" role="group">
      {code}
    </span>
  );
}
