// ZJDesign aesthetic & optical finishing for mermaid's raw SVG output — the
// structural counterpart to mermaidThemeVariablesForTier's palette. Goes beyond
// color tokens into the diagram's visual language: open-chevron arrowheads and
// source origin dots (lobe-inspired craft), stadium chip edge labels on the 4px
// grid, role-tinted decision diamonds and data cylinders (paper Tag grammar),
// concentric φ-radius node corners (--radius-md 6.5px, --radius-lg 10.5px),
// editorial semibold titles (600, never oversized 700 poster text), warm gold
// mindmap root stamps and subtle series washes.
//
// Everything is written as plain SVG presentation ATTRIBUTES on a pure string
// transform: no CSS specificity fights, user `style`/`classDef` inline styles
// still override presentation attributes, and the SVG stays self-contained for
// lightbox clones (`svg.outerHTML`) and print swaps. Pure & idempotent.

import type { ThemeTier } from "../hooks/theme.ts";
import { bestInkOn, mermaidPaletteForTier, mixHex } from "./mermaidPalette.ts";

// Sankey's hardcoded Tableau 10 ramp (mermaid renders node fills + gradient stops
// from this fixed list unless per-node `nodeColors` config matches exact ids).
const SANKEY_TABLEAU = [
  "#4e79a7",
  "#f28e2c",
  "#e15759",
  "#76b7b2",
  "#59a14f",
  "#edc949",
  "#af7aa1",
  "#ff9da7",
  "#9c755f",
  "#bab0ab",
];

const SOLID_TRIANGLE_D =
  /^M\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*L\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*L\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*Z\s*$/;

function fmt(n: number): string {
  return String(Math.round(n * 100) / 100);
}

function attrNum(tag: string, name: string): number | null {
  const m = new RegExp(`\\s${name}="(-?[\\d.]+)"`).exec(tag);
  return m ? Number(m[1]) : null;
}

function setAttr(tag: string, name: string, value: string): string {
  const re = new RegExp(`\\s${name}="[^"]*"`);
  if (re.test(tag)) return tag.replace(re, ` ${name}="${value}"`);
  return tag.includes("/>")
    ? tag.replace(/\s*\/>$/, ` ${name}="${value}"/>`)
    : tag.replace(/>$/, ` ${name}="${value}">`);
}

/** Convert a solid 3-vertex closed triangle arrowhead into an open round-capped
 *  chevron, keeping the exact tip and wing coordinates (so shaft endpoints stay
 *  aligned inside the open V) and the marker's own color as its stroke. */
function chevronTag(tag: string, stroke: string): string {
  if (tag.includes("marker-chevron") || tag.includes('fill="none"')) return tag;
  const dMatch = /\sd="([^"]+)"/.exec(tag);
  if (!dMatch) return tag;
  const m = SOLID_TRIANGLE_D.exec(dMatch[1]!);
  if (!m) return tag;
  const [, tx, ty, ax, ay, bx, by] = m as unknown as [string, string, string, string, string, string, string];
  const clsMatch = /\sclass="([^"]*)"/.exec(tag);
  const cls = `${clsMatch?.[1] ?? "marker"} marker-chevron`;
  return `<path class="${cls}" d="M${fmt(Number(ax))},${fmt(Number(ay))}L${fmt(Number(tx))},${fmt(Number(ty))}L${fmt(Number(bx))},${fmt(Number(by))}" fill="none" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`;
}

/** Convert sequence `<polygon class="arrowhead">` (3-vertex solid or 4-vertex
 *  concave async head) into an open round-capped chevron. Triangle tip is
 *  opposite the shortest side (sharpest apex); 4-vertex wings span the longest
 *  diagonal and the outer remaining vertex is the tip. */
function polygonArrowChevron(tag: string, stroke: string): string {
  if (tag.includes("marker-chevron")) return tag;
  const pm = /\spoints="([^"]+)"/.exec(tag);
  if (!pm) return tag;
  const pts = pm[1]!
    .trim()
    .split(/\s+/)
    .map((pair) => pair.split(",").map(Number));
  if (pts.length !== 3 && pts.length !== 4) return tag;
  if (pts.some((p) => p.length !== 2 || p.some((n) => !Number.isFinite(n)))) return tag;

  let bi = 0;
  let bj = 1;
  let best = -1;
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i]![0]! - pts[j]![0]!;
      const dy = pts[i]![1]! - pts[j]![1]!;
      const d2 = dx * dx + dy * dy;
      const better = pts.length === 3 ? best === -1 || d2 < best : d2 > best;
      if (better) {
        best = d2;
        bi = i;
        bj = j;
      }
    }
  }
  const rest = [0, 1, 2, 3].filter((i) => i < pts.length && i !== bi && i !== bj);
  let tipIdx = rest[0]!;
  if (rest.length === 2) {
    const mx = (pts[bi]![0]! + pts[bj]![0]!) / 2;
    const my = (pts[bi]![1]! + pts[bj]![1]!) / 2;
    const d0 = (pts[rest[0]!]![0]! - mx) ** 2 + (pts[rest[0]!]![1]! - my) ** 2;
    const d1 = (pts[rest[1]!]![0]! - mx) ** 2 + (pts[rest[1]!]![1]! - my) ** 2;
    tipIdx = d1 > d0 ? rest[1]! : rest[0]!;
  }
  const ax = pts[bi]![0]!;
  const ay = pts[bi]![1]!;
  const bx = pts[bj]![0]!;
  const by = pts[bj]![1]!;
  const tx = pts[tipIdx]![0]!;
  const ty = pts[tipIdx]![1]!;
  return `<path class="arrowhead marker-chevron" d="M${fmt(ax)},${fmt(ay)}L${fmt(tx)},${fmt(ty)}L${fmt(bx)},${fmt(by)}" fill="none" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`;
}

export function finishMermaidSvg(svg: string, tier: ThemeTier): string {
  const p = mermaidPaletteForTier(tier);
  let out = svg;

  // Strip previously inserted origin dots (idempotency on repeated calls).
  out = out.replace(/<circle class="zjs-mmd-origin"[^>]*\/>/g, "");

  // ── Sankey: family series nodes + destination-tinted translucent ribbons ──
  if (out.includes("mermaid-sankey")) {
    out = out.replace(/#[0-9a-fA-F]{6}\b/g, (hex) => {
      const idx = SANKEY_TABLEAU.indexOf(hex.toLowerCase());
      return idx >= 0 ? p.series[idx]! : hex;
    });
    if (tier !== "light") out = out.replaceAll("mix-blend-mode:multiply", "mix-blend-mode:normal");
    const linkOpacity = tier === "light" ? "0.24" : "0.32";
    out = out.replace(/<g class="links"[^>]*>/, (tag) => setAttr(tag, "stroke-opacity", linkOpacity));
  }

  // ── Pie: solid slices (contrast precomputed for full fills) ──
  out = out.replace(/<path\b[^>]*class="pieCircle"[^>]*>/g, (tag) => tag.replace(/\sopacity="[^"]*"/, ""));

  // ── Radar: open concentric rings (no stacked 30% discs) + series washes ──
  if (out.includes("radarGraticule")) {
    const ringStroke = mixHex(p.surface, p.ink3, 0.38);
    out = out.replace(/<circle\b[^>]*class="radarGraticule"[^>]*>/g, (tag) => {
      let t = setAttr(tag, "fill", "none");
      t = t.replace(/\sfill-opacity="[^"]*"/, "");
      return setAttr(t, "stroke", ringStroke);
    });
    out = out.replace(
      /<(path|rect)\b[^>]*class="(?:radarCurve|radarLegendBox)-(\d+)"[^>]*>/g,
      (tag, _kind, idxStr: string) => {
        const col = p.series[Number(idxStr) % p.series.length]!;
        const isLegend = tag.includes("radarLegendBox");
        let t = setAttr(tag, "fill", col);
        t = setAttr(t, "fill-opacity", isLegend ? "0.85" : "0.16");
        return setAttr(t, "stroke", col);
      },
    );
  }

  // ── Journey: amber main axis, muted dashed lifelines, token face strokes ──
  if (out.includes('class="journey-title"') || out.includes('class="activity-line"')) {
    out = out.replace(/<line\b[^>]*class="activity-line"[^>]*>/g, (tag) => setAttr(tag, "stroke", p.accent));
    out = out.replace(/<path\b[^>]*class="arrowhead"[^>]*>/g, (tag) => setAttr(tag, "fill", p.accent));
    out = out.replace(/<line\b[^>]*class="task-line"[^>]*>/g, (tag) => {
      let t = setAttr(tag, "stroke", p.ink3);
      t = setAttr(t, "stroke-opacity", "0.5");
      return t;
    });
    out = out.replace(/#666(?![0-9a-f])/gi, p.ink2).replace(/#999(?![0-9a-f])/gi, p.ink3);
  }

  // ── Timeline: warm stone dashed connectors, amber main axis & arrow ──
  if (out.includes('class="timeline-title"')) {
    out = out.replace(/<g class="lineWrapper"[^>]*>[\s\S]*?<\/g>/g, (block) => {
      const col = block.includes('stroke-width="4"') ? p.accent : p.ink3;
      return block.replace(/<(line|path)\b[^>]*>/g, (tag) =>
        tag.includes('class="arrowhead"') || tag.includes("<line")
          ? setAttr(tag, tag.startsWith("<line") ? "stroke" : "fill", col)
          : tag,
      );
    });
  }

  // ── Architecture: soft amber paper icon chips with burnished amber glyphs ──
  if (out.includes('class="architecture-services"')) {
    out = out
      .replace(/#087ebf(?![0-9a-f])/gi, p.accentSoft)
      .replace(/#fff(?![0-9a-f])/gi, p.accent)
      .replace(/#ffffff(?![0-9a-f])/gi, p.accent);
  }

  // ── Role-tinted default nodes & φ concentric corner radii ──
  // Only mermaid's default var fills (`var(--_mb)` = mainBkg) are re-skinned;
  // explicit user `style`/`classDef` colors never use that marker.
  const decisionFill = mixHex(p.surface, p.accentStrong, 0.24);
  const dataFill = mixHex(p.surface, p.series[1]!, 0.14);
  const dataStroke = mixHex(p.surface, p.series[1]!, 0.6);
  out = out.replace(/<polygon\b[^>]*>/g, (tag) => {
    if (!tag.includes('fill="var(--_mb)"')) return tag;
    let t = setAttr(tag, "fill", decisionFill);
    t = setAttr(t, "stroke", p.accent);
    return t;
  });
  out = out.replace(/<path\b[^>]*>/g, (tag) => {
    if (tag.includes('fill="var(--_mb)"') && /\sd="[^"]*A[^"]*"/.test(tag)) {
      let t = setAttr(tag, "fill", dataFill);
      t = setAttr(t, "stroke", dataStroke);
      return t;
    }
    if (tag.includes('stroke="var(--_nb)"') && tag.includes('fill="none"') && /\sd="[^"]*A[^"]*"/.test(tag)) {
      return setAttr(tag, "stroke", dataStroke);
    }
    return tag;
  });
  // Default flowchart rects have no class and no rx; state rects carry rx="5".
  // Give them the φ --radius-md (6.5px) node corner inside the --radius-card shell.
  out = out.replace(/<rect\b[^>]*>/g, (tag) => {
    if (tag.includes('fill="var(--_mb)"') && !tag.includes("class=") && !tag.includes('rx="')) {
      let t = setAttr(tag, "rx", "6.5");
      t = setAttr(t, "ry", "6.5");
      return t;
    }
    if (tag.includes('fill="var(--_sbg)"') && tag.includes('rx="5"')) {
      let t = setAttr(tag, "rx", "6.5");
      t = setAttr(t, "ry", "6.5");
      return t;
    }
    return tag;
  });

  // Sequence actor cards (--radius-lg 10.5px) and warm sticky notes (--radius-md).
  out = out.replace(/<rect\b[^>]*class="actor"[^>]*>/g, (tag) => {
    let t = setAttr(tag, "rx", "10.5");
    t = setAttr(t, "ry", "10.5");
    return t;
  });
  out = out.replace(/<rect\b[^>]*class="note"[^>]*>/g, (tag) => {
    let t = setAttr(tag, "rx", "6.5");
    t = setAttr(t, "ry", "6.5");
    return t;
  });

  // Subgraph cluster frames: rounded paper recesses with semibold labels.
  out = out.replace(/<g class="cluster"[^>]*>\s*<rect\b[^>]*>/g, (match) =>
    match.replace(/<rect\b[^>]*>/, (tag) => {
      let t = setAttr(tag, "rx", "10.5");
      t = setAttr(t, "ry", "10.5");
      return t;
    }),
  );
  out = out.replace(/<text\b[^>]*class="cluster-label"[^>]*>/g, (tag) => setAttr(tag, "font-weight", "600"));
  out = out.replace(/font-weight="bold"/g, 'font-weight="600"');

  // ── Edge labels -> family chip pills (stadium radius, hairline, breathing room) ──
  const chipFill = mixHex(p.surface, p.accentSoft, 0.6);
  out = out.replace(/(<g class="edgeLabel"[^>]*>[\s\S]*?<\/g>)/g, (block) => {
    let b = block.replace(/<rect\b[^>]*>/, (tag) => {
      if (tag.includes("data-zjs-pill")) {
        let t = setAttr(tag, "fill", chipFill);
        t = setAttr(t, "stroke", p.line);
        return t;
      }
      const x = attrNum(tag, "x");
      const y = attrNum(tag, "y");
      const w = attrNum(tag, "width");
      const h = attrNum(tag, "height");
      let t = tag;
      if (x !== null && y !== null && w !== null && h !== null) {
        t = setAttr(t, "x", fmt(x - 5));
        t = setAttr(t, "y", fmt(y - 2));
        t = setAttr(t, "width", fmt(w + 10));
        t = setAttr(t, "height", fmt(h + 4));
        t = setAttr(t, "rx", fmt((h + 4) / 2));
        t = setAttr(t, "ry", fmt((h + 4) / 2));
      }
      t = setAttr(t, "fill", chipFill);
      t = setAttr(t, "stroke", p.line);
      t = setAttr(t, "data-zjs-pill", "1");
      return t;
    });
    b = b.replace(/<text\b[^>]*>/, (tag) => {
      let t = setAttr(tag, "fill", p.ink);
      t = setAttr(t, "font-size", "12");
      return t;
    });
    return b;
  });

  // ── Open chevron arrowheads + warm source origin dots ──
  // Sequence draws `<polygon class="arrowhead">` (solid or async concave);
  // flowchart/state draw inline `<path class="marker">` triangles.
  out = out.replace(/<polygon\b[^>]*class="arrowhead"[^>]*>/g, (tag) => polygonArrowChevron(tag, p.chevronStroke));
  out = out.replace(/<circle\b[^>]*class="sequenceNumberCircle"[^>]*\/>\s*<text\b[^>]*>/g, (pair) =>
    pair
      .replace(/<circle\b[^>]*>/, (tag) => setAttr(tag, "fill", p.accentStrong))
      .replace(/<text\b[^>]*>/, (tag) => setAttr(tag, "fill", p.accentContrast)),
  );
  out = out.replace(/<path\b[^>]*class="marker[^"]*"[^>]*>/g, (tag) => chevronTag(tag, p.chevronStroke));
  out = out.replace(
    /(<g class="(?:edge flowchart-link|transition)\b[^"]*"[^>]*>\s*)(<path\b[^>]*?\bd="M)(-?[\d.]+),(-?[\d.]+)/g,
    (_m, openG: string, pathHead: string, x: string, y: string) =>
      `${openG}<circle class="zjs-mmd-origin" cx="${x}" cy="${y}" r="2.2" fill="${p.ink3}"/>${pathHead}${x},${y}`,
  );

  // ── Mindmap: signature amber stamp root + per-node label contrast guard ──
  out = out.replace(/<g class="mindmap-node section-root\b[^"]*"[^>]*>[\s\S]*?<\/g>/g, (block) =>
    block.replace(/<(circle|path)\b[^>]*class="node-bkg[^"]*"[^>]*>/, (tag) => setAttr(tag, "fill", p.accentStrong)),
  );
  out = out.replace(/<g class="(?:mindmap-node|timeline-node)\b[^"]*"[^>]*>[\s\S]*?<\/g>/g, (block) => {
    const fillMatch =
      block.match(/class="node-bkg[^"]*"[^>]*?fill="(#[0-9a-fA-F]{6})"/) || block.match(/fill="(#[0-9a-fA-F]{6})"/);
    if (!fillMatch) return block;
    const fg = bestInkOn(fillMatch[1]!, [p.ink, p.accentContrast, p.paper]);
    return block.replace(/<text\b[^>]*>/, (tag) => setAttr(tag, "fill", fg));
  });

  // ── Editorial title scale: 20px/18px semibold (600), never stock 32px/25px 700 ──
  out = out.replace(/<text\b[^>]*class="(?:timeline-title|journey-title)"[^>]*>/g, (tag) => {
    let t = setAttr(tag, "font-size", "20");
    t = setAttr(t, "font-weight", "600");
    return t;
  });
  out = out.replace(/<text\b[^>]*class="pieTitleText"[^>]*>/g, (tag) => {
    let t = setAttr(tag, "font-size", "18");
    t = setAttr(t, "font-weight", "600");
    return t;
  });

  return out;
}
