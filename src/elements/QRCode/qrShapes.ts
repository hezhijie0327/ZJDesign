/** Geometric path builders for QRCode's dot (data module) and eye (finder) styles.
 *  Pure string helpers — no React, no DOM — so the component stays a thin SVG renderer. */

export const QRCODE_DOT_STYLES = [
  "square",
  "liquify",
  "rounded",
  "stripes",
  "horizontalStripes",
  "verticalStripes",
  "grid",
  "tile",
  "dots",
  "smallDots",
  "boldStar",
  "thinStar",
  "diamond",
  "smallSquares",
] as const;

export type QRCodeDotStyle = (typeof QRCODE_DOT_STYLES)[number];

export const QRCODE_EYE_STYLES = [
  "square",
  "rounded",
  "roundedBold",
  "roundedMedium",
  "roundedThin",
  "circleBold",
  "circleThin",
  "diamond",
  "star",
  "bubble",
  "eye",
  "singleRound",
  "fourEye",
] as const;

export type QRCodeEyeStyle = (typeof QRCODE_EYE_STYLES)[number];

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

function circleD(cx: number, cy: number, r: number): string {
  const d = fmt(r * 2);
  return `M${fmt(cx - r)} ${fmt(cy)}a${fmt(r)} ${fmt(r)} 0 1 0 ${d} 0a${fmt(r)} ${fmt(r)} 0 1 0 ${fmt(-r * 2)} 0Z`;
}

function diamondD(cx: number, cy: number, rx: number, ry: number): string {
  return `M${fmt(cx)} ${fmt(cy - ry)}L${fmt(cx + rx)} ${fmt(cy)}L${fmt(cx)} ${fmt(cy + ry)}L${fmt(cx - rx)} ${fmt(cy)}Z`;
}

function starD(cx: number, cy: number, outer: number, inner: number): string {
  const k = inner * Math.SQRT1_2;
  const pts: Array<[number, number]> = [
    [cx, cy - outer],
    [cx + k, cy - k],
    [cx + outer, cy],
    [cx + k, cy + k],
    [cx, cy + outer],
    [cx - k, cy + k],
    [cx - outer, cy],
    [cx - k, cy - k],
  ];
  return `${pts.map(([px, py], i) => `${i === 0 ? "M" : "L"}${fmt(px)} ${fmt(py)}`).join("")}Z`;
}

function rectD(x: number, y: number, w: number, h: number): string {
  return `M${fmt(x)} ${fmt(y)}h${fmt(w)}v${fmt(h)}h${fmt(-w)}Z`;
}

/** Finder pattern in its local 0..7 unit box. Outer ring, inner 5x5 hole and 3x3 (or smaller) core
 *  are nested subpaths filled with even-odd parity so one <path> draws the whole eye. */
export function finderPathD(style: QRCodeEyeStyle): string {
  const ring = (outer: string, hole: string, core: string) => outer + hole + core;
  switch (style) {
    case "square":
      return ring(roundedRectD(0, 0, 7, 7, 0), roundedRectD(1, 1, 5, 5, 0), roundedRectD(2, 2, 3, 3, 0));
    case "rounded":
      return ring(roundedRectD(0, 0, 7, 7, 1.65), roundedRectD(1, 1, 5, 5, 1.05), circleD(3.5, 3.5, 1.35));
    case "roundedBold":
      return ring(
        roundedRectD(0, 0, 7, 7, 1.65),
        roundedRectD(1.25, 1.25, 4.5, 4.5, 0.95),
        roundedRectD(2.05, 2.05, 2.9, 2.9, 0.85),
      );
    case "roundedMedium":
      return ring(roundedRectD(0, 0, 7, 7, 1.1), roundedRectD(1, 1, 5, 5, 0.6), roundedRectD(2, 2, 3, 3, 0.8));
    case "roundedThin":
      return ring(
        roundedRectD(0, 0, 7, 7, 0.95),
        roundedRectD(0.68, 0.68, 5.64, 5.64, 0.36),
        roundedRectD(2, 2, 3, 3, 0.75),
      );
    case "circleBold":
      return ring(circleD(3.5, 3.5, 3.5), circleD(3.5, 3.5, 2.25), circleD(3.5, 3.5, 1.4));
    case "circleThin":
      return ring(circleD(3.5, 3.5, 3.5), circleD(3.5, 3.5, 2.8), circleD(3.5, 3.5, 1.35));
    case "diamond":
      return ring(circleD(3.5, 3.5, 3.5), circleD(3.5, 3.5, 2.5), diamondD(3.5, 3.5, 1.8, 1.8));
    case "star":
      return ring(circleD(3.5, 3.5, 3.5), circleD(3.5, 3.5, 2.5), starD(3.5, 3.5, 1.9, 0.55));
    case "bubble":
      return ring(
        roundedRectD(0, 0, 7, 7, [1.6, 1.6, 0.15, 1.6]),
        roundedRectD(1, 1, 5, 5, [1.05, 1.05, 0.1, 1.05]),
        roundedRectD(2, 2, 3, 3, [0.8, 0.8, 0.15, 0.8]),
      );
    case "eye":
      return ring(
        roundedRectD(0, 0, 7, 7, [0.15, 3, 0.15, 3]),
        roundedRectD(1, 1, 5, 5, [0.1, 2.1, 0.1, 2.1]),
        roundedRectD(2, 2, 3, 3, [0.1, 1.1, 0.1, 1.1]),
      );
    case "singleRound":
      return ring(
        roundedRectD(0, 0, 7, 7, [2.9, 0.15, 0.15, 0.15]),
        roundedRectD(1, 1, 5, 5, [2, 0.1, 0.1, 0.1]),
        roundedRectD(2, 2, 3, 3, [1.1, 0.1, 0.1, 0.1]),
      );
    case "fourEye":
      return ring(roundedRectD(0, 0, 7, 7, 0), roundedRectD(1, 1, 5, 5, 0), roundedRectD(2.9, 2.9, 1.2, 1.2, 0));
  }
}

function neighborAt(grid: readonly (readonly boolean[])[], x: number, y: number): boolean {
  return grid[y]?.[x] === true;
}

interface Run {
  start: number;
  length: number;
}

function runsOf(get: (i: number) => boolean, length: number): Run[] {
  const runs: Run[] = [];
  let start = -1;
  for (let i = 0; i <= length; i++) {
    const on = i < length && get(i);
    if (on && start < 0) start = i;
    else if (!on && start >= 0) {
      runs.push({ length: i - start, start });
      start = -1;
    }
  }
  return runs;
}

/** Build one SVG path string for every dark data module in `grid` (pure QR modules, finders already
 *  removed). Coordinates are shifted by (offsetX, offsetY) into the QR viewBox. */
export function dotStylePath(
  style: QRCodeDotStyle,
  grid: readonly (readonly boolean[])[],
  offsetX: number,
  offsetY: number,
): string {
  const n = grid.length;
  let d = "";

  if (style === "square") {
    for (let y = 0; y < n; y++) {
      const row = grid[y]!;
      for (let x = 0; x < n; x++) {
        if (row[x]) d += rectD(offsetX + x, offsetY + y, 1.02, 1.02);
      }
    }
    return d;
  }

  if (style === "liquify" || style === "rounded") {
    const radius = style === "liquify" ? 0.3 : 0.5;
    for (let y = 0; y < n; y++) {
      const row = grid[y]!;
      for (let x = 0; x < n; x++) {
        if (!row[x]) continue;
        const up = neighborAt(grid, x, y - 1);
        const down = neighborAt(grid, x, y + 1);
        const left = neighborAt(grid, x - 1, y);
        const right = neighborAt(grid, x + 1, y);
        const rx = offsetX + x - (left ? 0.01 : 0);
        const ry = offsetY + y - (up ? 0.01 : 0);
        const rw = 1 + (left ? 0.01 : 0) + (right ? 0.01 : 0);
        const rh = 1 + (up ? 0.01 : 0) + (down ? 0.01 : 0);
        d += roundedRectD(rx, ry, rw, rh, [
          !up && !left ? radius : 0,
          !up && !right ? radius : 0,
          !down && !right ? radius : 0,
          !down && !left ? radius : 0,
        ]);
      }
    }
    return d;
  }

  if (style === "horizontalStripes" || style === "verticalStripes") {
    if (style === "horizontalStripes") {
      for (let y = 0; y < n; y++) {
        for (const run of runsOf((x) => grid[y]![x] === true, n)) {
          d += roundedRectD(offsetX + run.start, offsetY + y + 0.15, run.length, 0.7, 0.35);
        }
      }
    } else {
      for (let x = 0; x < n; x++) {
        for (const run of runsOf((y) => grid[y]?.[x] === true, n)) {
          d += roundedRectD(offsetX + x + 0.15, offsetY + run.start, 0.7, run.length, 0.35);
        }
      }
    }
    return d;
  }

  if (style === "stripes") {
    const covered = Array.from({ length: n }, () => Array<boolean>(n).fill(false));
    for (let y = 0; y < n; y++) {
      for (const run of runsOf((x) => grid[y]![x] === true, n)) {
        if (run.length >= 2) {
          d += roundedRectD(offsetX + run.start, offsetY + y + 0.15, run.length, 0.7, 0.35);
          for (let x = run.start; x < run.start + run.length; x++) covered[y]![x] = true;
        }
      }
    }
    for (let x = 0; x < n; x++) {
      for (const run of runsOf((y) => grid[y]![x] === true && !covered[y]![x], n)) {
        if (run.length >= 2) {
          d += roundedRectD(offsetX + x + 0.15, offsetY + run.start, 0.7, run.length, 0.35);
          for (let y = run.start; y < run.start + run.length; y++) covered[y]![x] = true;
        }
      }
    }
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        if (grid[y]![x] && !covered[y]![x]) {
          d += circleD(offsetX + x + 0.5, offsetY + y + 0.5, 0.33);
        }
      }
    }
    return d;
  }

  if (style === "dots" || style === "smallDots") {
    const radius = style === "dots" ? 0.46 : 0.3;
    for (let y = 0; y < n; y++) {
      const row = grid[y]!;
      for (let x = 0; x < n; x++) {
        if (row[x]) d += circleD(offsetX + x + 0.5, offsetY + y + 0.5, radius);
      }
    }
    return d;
  }

  if (style === "boldStar" || style === "thinStar") {
    const inner = style === "boldStar" ? 0.34 : 0.12;
    const outer = style === "boldStar" ? 0.52 : 0.5;
    for (let y = 0; y < n; y++) {
      const row = grid[y]!;
      for (let x = 0; x < n; x++) {
        if (row[x]) d += starD(offsetX + x + 0.5, offsetY + y + 0.5, outer, inner);
      }
    }
    return d;
  }

  if (style === "diamond") {
    for (let y = 0; y < n; y++) {
      const row = grid[y]!;
      for (let x = 0; x < n; x++) {
        if (row[x]) d += diamondD(offsetX + x + 0.5, offsetY + y + 0.5, 0.5, 0.5);
      }
    }
    return d;
  }

  // Remaining square-ish styles keep a small gutter between modules: grid, tile, smallSquares.
  const [inset, corner] = style === "grid" ? [0.05, 0.02] : style === "tile" ? [0.14, 0.06] : [0.24, 0.04];
  const side = 1 - inset * 2;
  for (let y = 0; y < n; y++) {
    const row = grid[y]!;
    for (let x = 0; x < n; x++) {
      if (row[x]) d += roundedRectD(offsetX + x + inset, offsetY + y + inset, side, side, corner);
    }
  }
  return d;
}
