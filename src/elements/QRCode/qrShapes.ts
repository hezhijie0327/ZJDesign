/** Curated geometric path builders for QRCode — three base dot primitives crossed
 *  with two connection modes (separate vs fused) and three matching eye archetypes
 *  in the ZJ warm-paper / carbon-ink / amber-gold language. A dot's own silhouette
 *  and size NEVER depend on fusion: dotFusion only adds connectors between adjacent
 *  dots. Radii and module partitions derive from φ (mirrors `--phi` in tokens.css)
 *  in QR module units. All data/bridge subpaths wind clockwise-positive so `nonzero`
 *  fill unions them cleanly. Pure string helpers — no React, no DOM. */

export const QRCODE_DOT_STYLES = ["square", "rounded", "circle"] as const;

export type QRCodeDotStyle = (typeof QRCODE_DOT_STYLES)[number];

export const QRCODE_EYE_STYLES = ["square", "rounded", "circle"] as const;

export type QRCodeEyeStyle = (typeof QRCODE_EYE_STYLES)[number];

/** Golden ratio φ = 1.61803398875 and its negative powers. */
const PHI = 1.61803398875;
const INV_PHI = 1 / PHI;
const INV_PHI_SQ = 1 / (PHI * PHI);

/** Shared geometry constants — dotModuleD, finderPathD and alignmentPathD reference
 *  these values so dot, eye and alignment families derive from one source. */
/** Master dot scale DOT_SCALE = 1/√φ ≈ 0.786 — square side whose module area ratio is
 *  DOT_SCALE² = 1/φ ≈ 61.8% (golden area partition inside the 52%–78% robust ink sweet spot). */
const DOT_SCALE = 1 / Math.sqrt(PHI);
/** Centering inset of a dot inside its 1×1 cell = half the 1 − 1/√φ gutter (~0.107). */
const DOT_SCALE_INSET = (1 - DOT_SCALE) / 2;
/** `rounded` dot corner radius = DOT_SCALE / (2φ) (golden corner-to-side ratio 1/(2φ) ≈ 0.243). */
const DOT_CORNER_RADIUS = DOT_SCALE / (2 * PHI);
/** `circle` dot radius = 1/φ² ≈ 0.382 (diameter 0.764 ≈ 97% of DOT_SCALE square side). */
const DOT_RADIUS = INV_PHI_SQ;
/** Capsule radius r = 0.5 shared by the `rounded` eye (outer 3r, hole r, core r) and
 *  the `rounded` alignment bullseye (outer 3r, hole r, center module radius r). */
const CAPSULE_RADIUS = 0.5;
/** Liquid bridge half-width = 1/(2φ) (waist width = 1/φ ≈ 0.618) and concave fillet
 *  radius = 1/(2φ²) (~0.191) for G1-tangent droplet necks on 1/φ²-radius circles. */
const BRIDGE_HALF_WIDTH = INV_PHI / 2;
const BRIDGE_FILLET = 1 / (2 * PHI * PHI);
/** `circle` eye pupil radius = φ^(2/3) modules (golden power scale, decode-verified). */
const CIRCLE_PUPIL_RADIUS = Math.cbrt(PHI * PHI);

type Radii = readonly [number, number, number, number];

function fmt(n: number): string {
  return Number(n.toFixed(3)).toString();
}

function roundedRectD(x: number, y: number, w: number, h: number, r: number | Radii): string {
  const limit = Math.min(w, h) / 2;
  const raw: Radii = typeof r === "number" ? [r, r, r, r] : r;
  const clamp = (v: number) => Math.min(Math.max(v, 0), limit);
  const tl = clamp(raw[0]);
  const tr = clamp(raw[1]);
  const br = clamp(raw[2]);
  const bl = clamp(raw[3]);
  let d = `M${fmt(x + tl)} ${fmt(y)}H${fmt(x + w - tr)}`;
  if (tr > 0) d += `A${fmt(tr)} ${fmt(tr)} 0 0 1 ${fmt(x + w)} ${fmt(y + tr)}`;
  d += `V${fmt(y + h - br)}`;
  if (br > 0) d += `A${fmt(br)} ${fmt(br)} 0 0 1 ${fmt(x + w - br)} ${fmt(y + h)}`;
  d += `H${fmt(x + bl)}`;
  if (bl > 0) d += `A${fmt(bl)} ${fmt(bl)} 0 0 1 ${fmt(x)} ${fmt(y + h - bl)}`;
  d += `V${fmt(y + tl)}`;
  if (tl > 0) d += `A${fmt(tl)} ${fmt(tl)} 0 0 1 ${fmt(x + tl)} ${fmt(y)}`;
  return `${d}Z`;
}

/** Clockwise-positive circle (sweep=1) so nonzero fill unions it with bridge subpaths. */
function circleD(cx: number, cy: number, r: number): string {
  const d = fmt(r * 2);
  return `M${fmt(cx - r)} ${fmt(cy)}a${fmt(r)} ${fmt(r)} 0 1 1 ${d} 0a${fmt(r)} ${fmt(r)} 0 1 1 ${fmt(-r * 2)} 0Z`;
}

function rectD(x: number, y: number, w: number, h: number): string {
  return `M${fmt(x)} ${fmt(y)}h${fmt(w)}v${fmt(h)}h${fmt(-w)}Z`;
}

/** Single intrinsic dot primitive at pure module (x, y). Size and silhouette never
 *  depend on fusion — fusion only adds bridges on top of these exact subpaths. */
function dotModuleD(style: QRCodeDotStyle, offsetX: number, offsetY: number, x: number, y: number): string {
  const px = offsetX + x;
  const py = offsetY + y;
  if (style === "square") {
    return rectD(px + DOT_SCALE_INSET, py + DOT_SCALE_INSET, DOT_SCALE, DOT_SCALE);
  }
  if (style === "rounded") {
    return roundedRectD(px + DOT_SCALE_INSET, py + DOT_SCALE_INSET, DOT_SCALE, DOT_SCALE, DOT_CORNER_RADIUS);
  }
  return circleD(px + 0.5, py + 0.5, DOT_RADIUS);
}

/** Liquid bridge between two adjacent circle dots of radius DOT_RADIUS centered 1 module
 *  apart around midpoint (mx, my). Each concave neck fillet arc of radius f is externally
 *  tangent to its circle and tangent to the bridge edge at distance b — exact G1 continuity,
 *  no sharp cusps. Emitted as one closed clockwise-positive subpath. */
function circleBridgeD(mx: number, my: number, vertical: boolean): string {
  const R = DOT_RADIUS;
  const b = BRIDGE_HALF_WIDTH;
  const f = BRIDGE_FILLET;
  const dxF = Math.sqrt((R + f) * (R + f) - (b + f) * (b + f));
  const sh = Math.max(0, 0.5 - dxF);
  const tOffX = (R / (R + f)) * dxF;
  const tOffY = (R / (R + f)) * (b + f);
  const pt = (dx: number, dy: number): string =>
    vertical ? `${fmt(mx - dy)} ${fmt(my + dx)}` : `${fmt(mx + dx)} ${fmt(my + dy)}`;
  const rr = fmt(R);
  const rf = fmt(f);
  return (
    `M${pt(-0.5 + tOffX, tOffY)}` +
    `A${rr} ${rr} 0 1 1 ${pt(-0.5 + tOffX, -tOffY)}` +
    `A${rf} ${rf} 0 0 0 ${pt(-sh, -b)}` +
    `L${pt(sh, -b)}` +
    `A${rf} ${rf} 0 0 0 ${pt(0.5 - tOffX, -tOffY)}` +
    `A${rr} ${rr} 0 1 1 ${pt(0.5 - tOffX, tOffY)}` +
    `A${rf} ${rf} 0 0 0 ${pt(sh, b)}` +
    `L${pt(-sh, b)}` +
    `A${rf} ${rf} 0 0 0 ${pt(-0.5 + tOffX, tOffY)}Z`
  );
}

/** Finder pattern in its local 0..7 unit box — three archetypes matching the three base
 *  dot primitives (continuous rings keep crosshair run ratios stable; nested subpaths
 *  filled with even-odd parity on one <path>). */
export function finderPathD(style: QRCodeEyeStyle): string {
  const ring = (outer: string, hole: string, core: string) => outer + hole + core;
  switch (style) {
    case "square":
      return ring(roundedRectD(0, 0, 7, 7, 0), roundedRectD(1, 1, 5, 5, 0), roundedRectD(2, 2, 3, 3, 0));
    case "rounded": {
      const r = CAPSULE_RADIUS;
      return ring(roundedRectD(0, 0, 7, 7, 3 * r), roundedRectD(1, 1, 5, 5, r), roundedRectD(2, 2, 3, 3, r));
    }
    case "circle":
      return ring(circleD(3.5, 3.5, 3.5), circleD(3.5, 3.5, 2.5), circleD(3.5, 3.5, CIRCLE_PUPIL_RADIUS));
  }
}

/** Build one SVG path string for every true module in `grid` shifted by (offsetX, offsetY).
 *  Intrinsic dot size is identical for fusion=true and fusion=false:
 *  - square: side DOT_SCALE = 1/√φ (area 1/φ); fused appends flush rect bridges of
 *    thickness DOT_SCALE between adjacent dot centers.
 *  - rounded: side DOT_SCALE with golden corner DOT_CORNER_RADIUS; fused appends the
 *    same flush rect bridges (end caps stay rounded by the end dots themselves).
 *  - circle: radius DOT_RADIUS = 1/φ²; fused appends G1-tangent liquid circle bridges.
 *  - For square/rounded, every all-dark 2×2 block also fills its inner 1×1 crossroads
 *    square so orthogonal bridges never leave tiny enclosed pinholes (strictly inside
 *    the outer bar frame — outer silhouette unchanged).
 *  Dot module subpaths are always emitted first in the same order, so the separate
 *  output is an exact string prefix of the fused output for any grid. */
export function dotStylePath(
  style: QRCodeDotStyle,
  grid: readonly (readonly boolean[])[],
  offsetX: number,
  offsetY: number,
  fusion = true,
): string {
  let d = "";
  for (let y = 0; y < grid.length; y++) {
    const row = grid[y]!;
    for (let x = 0; x < row.length; x++) {
      if (row[x]) d += dotModuleD(style, offsetX, offsetY, x, y);
    }
  }
  if (!fusion) return d;

  const inset = DOT_SCALE_INSET;
  const side = DOT_SCALE;
  for (let y = 0; y < grid.length; y++) {
    const row = grid[y]!;
    for (let x = 0; x < row.length; x++) {
      if (!row[x]) continue;
      const right = grid[y]?.[x + 1] === true;
      const down = grid[y + 1]?.[x] === true;
      if (style === "circle") {
        if (right) d += circleBridgeD(offsetX + x + 1, offsetY + y + 0.5, false);
        if (down) d += circleBridgeD(offsetX + x + 0.5, offsetY + y + 1, true);
      } else {
        if (right) d += rectD(offsetX + x + 0.5, offsetY + y + inset, 1, side);
        if (down) d += rectD(offsetX + x + inset, offsetY + y + 0.5, side, 1);
        if (right && down && grid[y + 1]?.[x + 1] === true) {
          d += rectD(offsetX + x + 0.5, offsetY + y + 0.5, 1, 1);
        }
      }
    }
  }
  return d;
}

/** 5×5 alignment bullseye path in its local 0..5 unit box, styled in the selected base
 *  dot primitive's corner/radius language while preserving the exact ISO `1:1:1:1:1`
 *  crosshair run ratio (ring stroke = 1 module, white gap = 1 module, center = 1 module)
 *  so decoders anchor reliably even on dense symbols:
 *  - square: exact ISO 5×5 / 3×3 / 1×1.
 *  - rounded: rounded-square bullseye — outer 5×5 corner r = 1, inner 3×3 square hole
 *    (ring stroke uniformly 1 module), center 1×1 rounded square with the shared dot
 *    corner radius DOT_CORNER_RADIUS (crosshair width still exactly 1 module, never a circle).
 *  - circle: concentric circles outer 2.5 / inner hole 1.5 (1-module ring) / center dot 0.5.
 *  Each string nests center inside hole inside outer — ALWAYS render on a wrapper
 *  `<g data-alignment="" fillRule="evenodd">` (parities 1 / 2 / 3 → ring, hole, core). */
export function alignmentPathD(style: QRCodeDotStyle): string {
  switch (style) {
    case "square":
      return roundedRectD(0, 0, 5, 5, 0) + roundedRectD(1, 1, 3, 3, 0) + roundedRectD(2, 2, 1, 1, 0);
    case "rounded":
      return roundedRectD(0, 0, 5, 5, 1) + roundedRectD(1, 1, 3, 3, 0) + roundedRectD(2, 2, 1, 1, DOT_CORNER_RADIUS);
    case "circle": {
      const outerR = 2.5;
      const holeR = outerR - 1;
      return circleD(outerR, outerR, outerR) + circleD(outerR, outerR, holeR) + circleD(outerR, outerR, CAPSULE_RADIUS);
    }
  }
}

/** Locate the top-left pure-module [x, y] of every 5×5 alignment block marked true
 *  in `bullseyeGrid` (uqr marks all 25 modules — dark and light — of a bullseye with
 *  QrCodeDataType.Alignment). Top-left = true cell whose left and upper neighbors
 *  are not part of an alignment block, verified over the full 5×5 extent. */
export function bullseyeOrigins(bullseyeGrid: readonly (readonly boolean[])[]): Array<[number, number]> {
  const n = bullseyeGrid.length;
  const on = (x: number, y: number) => bullseyeGrid[y]?.[x] === true;
  const origins: Array<[number, number]> = [];
  for (let y = 0; y <= n - 5; y++) {
    for (let x = 0; x <= n - 5; x++) {
      if (!on(x, y) || on(x - 1, y) || on(x, y - 1)) continue;
      let complete = true;
      for (let j = 0; j < 5 && complete; j++) {
        for (let i = 0; i < 5; i++) {
          if (!on(x + i, y + j)) {
            complete = false;
            break;
          }
        }
      }
      if (complete) origins.push([x, y]);
    }
  }
  return origins;
}
