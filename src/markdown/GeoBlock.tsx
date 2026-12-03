import { useMemo } from "react";
import { useZjT } from "../i18n/index.ts";
import worldGeo from "./geo/world-110m.json";

import { MD } from "./md.ts";

type Json = Record<string, unknown>;
type Coord = [number, number];

const GEO_W = 640;
const GEO_H = 360;
const GEO_PAD = 28;

/** The world-atlas 110m countries (Natural Earth, public domain) decoded
 *  once — the build pipeline's basemap source, shipped with the package so
 *  a runtime renderer can draw the real earth without a build step. */
const WORLD_FEATURES: Json[] = ((worldGeo as unknown as { features?: Json[] }).features ?? []) as Json[];

/** Nesting depth of the coordinate array per Geometry type (a coordinate =
 *  an array whose elements are numbers directly) */
const GEO_DEPTH: Record<string, number> = {
  Point: 0,
  MultiPoint: 1,
  LineString: 1,
  MultiLineString: 2,
  Polygon: 2,
  MultiPolygon: 3,
};

function collectGeometries(
  node: Json,
  out: Json[],
  labels: { coords: Coord; name: string; dx: number; dy: number }[],
): void {
  if (node.type === "FeatureCollection") {
    for (const f of (node.features as Json[] | undefined) ?? []) {
      collectGeometries(f, out, labels);
    }
  } else if (node.type === "Feature") {
    const geometry = node.geometry as Json | null;
    const props = node.properties as Record<string, unknown> | null;
    if (geometry?.type === "Point" && typeof props?.name === "string") {
      labels.push({
        coords: geometry.coordinates as Coord,
        name: props.name,
        dx: typeof props["label-dx"] === "number" ? props["label-dx"] : 7,
        dy: typeof props["label-dy"] === "number" ? props["label-dy"] : -7,
      });
    }
    if (geometry) {
      collectGeometries(geometry, out, labels);
    }
  } else if (node.type === "GeometryCollection") {
    for (const g of (node.geometries as Json[] | undefined) ?? []) {
      collectGeometries(g, out, labels);
    }
  } else {
    out.push(node);
  }
}

function collectCoords(geo: Json): Coord[] {
  const coords: Coord[] = [];
  const walk = (value: unknown, depth: number): void => {
    if (!Array.isArray(value)) {
      return;
    }
    const first = value[0];
    if (typeof first === "number" && typeof value[1] === "number") {
      coords.push([first, value[1] as number]);
      return;
    }
    if (depth <= 0) {
      return;
    }
    for (const v of value) {
      walk(v, depth - 1);
    }
  };
  walk(geo.coordinates, GEO_DEPTH[String(geo.type)] ?? 0);
  return coords;
}

function ringToPath(ring: unknown, depth: number, project: (c: Coord) => Coord, close: boolean): string {
  const pts: Coord[] = [];
  const walk = (value: unknown, d: number): void => {
    if (!Array.isArray(value)) {
      return;
    }
    const first = value[0];
    if (typeof first === "number" && typeof value[1] === "number") {
      pts.push([first, value[1] as number]);
      return;
    }
    if (d <= 0) {
      return;
    }
    for (const v of value) {
      walk(v, d - 1);
    }
  };
  walk(ring, depth);
  if (pts.length === 0) {
    return "";
  }
  const d = pts.map((c, i) => `${i === 0 ? "M" : "L"}${project(c).join(" ")}`);
  return close ? `${d.join(" ")}Z` : d.join(" ");
}

const escapeXml = (value: string): string =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

/** All polygons of a geometry (Polygon/MultiPolygon; others ignored):
 *  returns [polygon][ring][point]. */
function ringsOf(geometry: Json | null): [number, number][][][] {
  if (!geometry || typeof geometry !== "object") {
    return [];
  }
  const geo = geometry as { type?: string; coordinates?: unknown };
  if (geo.type === "Polygon" && Array.isArray(geo.coordinates)) {
    return [geo.coordinates as [number, number][][]];
  }
  if (geo.type === "MultiPolygon" && Array.isArray(geo.coordinates)) {
    return geo.coordinates as [number, number][][][];
  }
  return [];
}

export interface GeoBlockProps {
  /** The raw GeoJSON / TopoJSON fence body */
  code: string;
  /** The fence language: geojson | topojson | geojson-nobasemap |
   *  topojson-nobasemap */
  lang: string;
}

export interface GeoFailureProps {
  code: string;
}

export function GeoFailure({ code }: GeoFailureProps) {
  return (
    <div className="mt-2">
      <pre className={MD.pre}>
        <code>{code}</code>
      </pre>
    </div>
  );
}

/** The geojson / topojson fence: the data projects straight to inline SVG
 *  (equirectangular, self-fitting bbox, token colors — the ZJBlog build
 *  pipeline's recipe). Real-earth basemap rides only when every
 *  coordinate is an actual lng/lat (abstract numeric data gets the pure
 *  vector figure — the nobasemap fence forces it either way). Runs in a
 *  memo; an unparsable fence degrades to the plain code block. */
export function GeoBlock({ code, lang }: GeoBlockProps) {
  const t = useZjT();
  const svg = useMemo<string | null>(() => {
    try {
      const nobasemap = lang.includes("nobasemap");
      let geo: Json;
      if (lang.startsWith("topojson")) {
        // topojson in user content: decode with the quantized transform
        const topo = JSON.parse(code) as Json;
        const objects = topo.objects as Record<string, Json> | undefined;
        const transform = topo.transform as { scale?: [number, number]; translate?: [number, number] } | undefined;
        const scale = transform?.scale;
        const translate = transform?.translate;
        const key = objects ? Object.keys(objects)[0] : undefined;
        if (!objects || !key || !scale || !translate) {
          return null;
        }
        // a minimal arc decoder: delta-decode each arc, apply the quantized
        // scale/translate, then stitch the geometry — the same math
        // topojson-client runs, inlined to keep the runtime dependency-free
        const arcs = (topo.arcs as number[][][]).map((arc) => {
          let x = 0;
          let y = 0;
          return arc.map((pair) => {
            x += pair[0] ?? 0;
            y += pair[1] ?? 0;
            return [x * scale[0] + translate[0], y * scale[1] + translate[1]] as Coord;
          });
        });
        const deref = (indexList: number[]): Coord[] => {
          const out: Coord[] = [];
          for (const i of indexList) {
            const ring = i >= 0 ? arcs[i] : arcs[~i]?.slice().reverse();
            if (!ring) {
              continue;
            }
            out.push(...(i === 0 || out.length === 0 ? ring : ring.slice(1)));
          }
          return out;
        };
        const obj = objects[key] as Json;
        const geoms: Json[] = obj.type === "GeometryCollection" ? (obj.geometries as Json[]) : [obj];
        geo = {
          type: "FeatureCollection",
          features: geoms.map((g) => {
            const t = String(g.type);
            if (t === "Point") return { type: "Feature", properties: g.properties ?? {}, geometry: g };
            if (t === "LineString")
              return {
                type: "Feature",
                properties: g.properties ?? {},
                geometry: { type: "LineString", coordinates: deref(g.arcs as number[]) },
              };
            if (t === "MultiLineString")
              return {
                type: "Feature",
                properties: g.properties ?? {},
                geometry: { type: "MultiLineString", coordinates: (g.arcs as number[][]).map(deref) },
              };
            if (t === "Polygon")
              return {
                type: "Feature",
                properties: g.properties ?? {},
                geometry: { type: "Polygon", coordinates: (g.arcs as number[][]).map(deref) },
              };
            if (t === "MultiPolygon")
              return {
                type: "Feature",
                properties: g.properties ?? {},
                geometry: {
                  type: "MultiPolygon",
                  coordinates: (g.arcs as number[][][]).map((rings) => rings.map(deref)),
                },
              };
            return { type: "Feature", properties: {}, geometry: null };
          }),
        } as Json;
      } else {
        geo = JSON.parse(code) as Json;
      }
      const geometries: Json[] = [];
      const labels: { coords: Coord; name: string; dx: number; dy: number }[] = [];
      collectGeometries(geo, geometries, labels);
      const coords: Coord[] = [];
      for (const g of geometries) {
        coords.push(...collectCoords(g));
      }
      if (coords.length === 0) {
        return null;
      }
      const xs = coords.map((c) => c[0]);
      const ys = coords.map((c) => c[1]);
      const minX = Math.min(...xs);
      const maxX = Math.max(...xs);
      const minY = Math.min(...ys);
      const maxY = Math.max(...ys);
      const dx = Math.max(maxX - minX, 1e-9);
      const dy = Math.max(maxY - minY, 1e-9);
      const scale = Math.min((GEO_W - 2 * GEO_PAD) / dx, (GEO_H - 2 * GEO_PAD) / dy);
      const offX = (GEO_W - dx * scale) / 2;
      const offY = (GEO_H - dy * scale) / 2;
      const project = (c: Coord): Coord => [
        Math.round((offX + (c[0] - minX) * scale) * 10) / 10,
        Math.round((offY + (maxY - c[1]) * scale) * 10) / 10,
      ];

      const parts: string[] = [];
      for (const g of geometries) {
        const type = String(g.type);
        const coordsValue = g.coordinates;
        if (type === "Point") {
          const [x, y] = project(coordsValue as Coord);
          parts.push(`<circle class="geo-point" cx="${x}" cy="${y}" r="4"/>`);
        } else if (type === "MultiPoint") {
          for (const c of (coordsValue as Coord[]) ?? []) {
            const [x, y] = project(c);
            parts.push(`<circle class="geo-point" cx="${x}" cy="${y}" r="4"/>`);
          }
        } else if (type === "LineString") {
          parts.push(`<path class="geo-line" d="${ringToPath(coordsValue, 1, project, false)}"/>`);
        } else if (type === "MultiLineString") {
          for (const line of (coordsValue as unknown[]) ?? []) {
            parts.push(`<path class="geo-line" d="${ringToPath(line, 1, project, false)}"/>`);
          }
        } else if (type === "Polygon") {
          const d = ((coordsValue as unknown[]) ?? []).map((ring) => ringToPath(ring, 1, project, true)).join(" ");
          parts.push(`<path class="geo-polygon" fill-rule="evenodd" d="${d}"/>`);
        } else if (type === "MultiPolygon") {
          for (const polygon of (coordsValue as unknown[]) ?? []) {
            const d = ((polygon as unknown[]) ?? []).map((ring) => ringToPath(ring, 1, project, true)).join(" ");
            parts.push(`<path class="geo-polygon" fill-rule="evenodd" d="${d}"/>`);
          }
        }
      }
      const labelEls = labels
        .map(({ coords, name, dx, dy }) => {
          const [px, py] = project(coords);
          let anchor = "";
          let x = px + dx;
          const width = [...name].reduce((w, ch) => w + ((ch.codePointAt(0) ?? 0) > 0x2e80 ? 13 : 8), 0);
          if (x + width > GEO_W - 2) {
            anchor = ' text-anchor="end"';
            x = px - dx;
          }
          return `<text class="geo-label"${anchor} x="${Math.round(x * 10) / 10}" y="${Math.round((py + dy) * 10) / 10}">${escapeXml(name)}</text>`;
        })
        .join("");
      const geographic = !nobasemap && coords.every((c) => c[0] >= -180 && c[0] <= 180 && c[1] >= -85 && c[1] <= 85);
      let basemap = "";
      if (geographic) {
        const projectLonLat = (lon: number, lat: number): Coord => project([lon, lat]);
        // the 110m land fill: every country polygon cropped by the svg's own
        // viewBox (no per-point cropping — the build pipeline's KB-trimming
        // belongs to build time; runtime renders clip for free)
        const land = WORLD_FEATURES.map((f) => {
          const geometry = f.geometry as Json | null;
          if (!geometry) {
            return "";
          }
          const rings = ringsOf(geometry);
          return rings
            .map((polygon) =>
              polygon.map((ring) => ringToPath(ring, 1, (c) => projectLonLat(c[0], c[1]), true)).join(" "),
            )
            .filter(Boolean)
            .map((d) => `<path class="geo-land" d="${d}"/>`)
            .join("");
        }).join("");
        basemap = `<g class="geo-basemap" aria-hidden="true">${land}</g>`;
      }
      return `<svg class="geo-map" viewBox="0 0 ${GEO_W} ${GEO_H}" role="img" aria-label="${t("geo.figure")}"><rect class="geo-map-bg" width="${GEO_W}" height="${GEO_H}"/>${basemap}${parts.join("")}${labelEls}</svg>`;
    } catch {
      return null;
    }
  }, [code, lang, t]);

  if (!svg) {
    return <GeoFailure code={code} />;
  }
  return (
    <div className="mt-3 overflow-hidden rounded-xl border border-line" dangerouslySetInnerHTML={{ __html: svg }} />
  );
}
