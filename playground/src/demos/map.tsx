import { useMapZoom } from "@hezhijie0327/zjdesign";
import worldGeo from "@hezhijie0327/zjdesign/markdown/geo/world-110m.json";
import { cn, ICON_BTN } from "@hezhijie0327/zjdesign/styles";
import { Map as MapIcon, Maximize, ZoomIn, ZoomOut } from "lucide-react";
import { useRef, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard } from "./shared.tsx";

/* The demo bakes the same travel-map SVG the host generators emit (the
   ZJBlog tools/travelMap.ts contract): a .travel-map container, a
   .map-world group carrying the adopted `translate() scale()` transform,
   token-driven ocean/graticule/land layers and per-stop pins with --seq
   ordinals. The basemap is the package's own world-atlas 110m (Natural
   Earth) projected plate carrée; the controller only needs the DOM
   contract. */
const MAP_W = 640;
const MAP_H = 360;

type Coord = [number, number];
type Json = Record<string, unknown>;

/** Plate carrée: the whole globe fits the viewBox exactly. */
const project = (c: Coord): Coord => [
  Math.round(((c[0] + 180) / 360) * MAP_W * 10) / 10,
  Math.round(((90 - c[1]) / 180) * MAP_H * 10) / 10,
];

/** Polygons of a geometry as [ring][point] (lon/lat). */
function ringsOf(geometry: Json | null): Coord[][][] {
  if (!geometry || typeof geometry !== "object") {
    return [];
  }
  const geo = geometry as { type?: string; coordinates?: unknown };
  if (geo.type === "Polygon") {
    return [geo.coordinates as Coord[][]];
  }
  if (geo.type === "MultiPolygon") {
    return geo.coordinates as Coord[][][];
  }
  return [];
}

function ringToPath(ring: Coord[]): string {
  if (ring.length === 0) {
    return "";
  }
  return `${ring.map((c, i) => `${i === 0 ? "M" : "L"}${project(c).join(" ")}`).join(" ")}Z`;
}

const FEATURES = ((worldGeo as unknown as { features?: Json[] }).features ?? []) as Json[];

const LAND_PATHS = FEATURES.map((feature) => {
  const geometry = feature.geometry as Json | null;
  return ringsOf(geometry)
    .map((rings) => rings.map(ringToPath).join(" "))
    .filter(Boolean)
    .join(" ");
}).filter(Boolean);

const grat = (() => {
  const lines: string[] = [];
  for (let lon = -150; lon <= 180; lon += 30) {
    const x = (((lon + 180) / 360) * MAP_W).toFixed(1);
    lines.push(`M${x} 0V${MAP_H}`);
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const y = (((90 - lat) / 180) * MAP_H).toFixed(1);
    lines.push(`M0 ${y}H${MAP_W}`);
  }
  return lines.join(" ");
})();

/** The replay route: three real stops (San Francisco → Shanghai → Tokyo). */
const STOPS: { name: string; at: Coord }[] = [
  { name: "San Francisco", at: [-122.42, 37.77] },
  { name: "Shanghai", at: [121.47, 31.23] },
  { name: "Tokyo", at: [139.69, 35.68] },
];

const PINS = STOPS.flatMap((stop, i) => {
  const [x, y] = project(stop.at);
  const next = STOPS[i + 1];
  const line = next
    ? (() => {
        const [x2, y2] = project(next.at);
        // the great-circle-ish hop lifts off the straight line
        const mx = (x + x2) / 2;
        const my = (y + y2) / 2 - Math.abs(x2 - x) * 0.12 - 12;
        return `<path class="trip-line" data-play="${i}" d="M${x} ${y} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2} ${y2}" style="--seq:${i}"/>`;
      })()
    : "";
  const pin = `<g class="trip-anchor" data-play="${i}">
      <g class="trip-pos" style="--x:${x};--y:${y}">
        <circle class="trip-pin-ring" cx="0" cy="0" fill="none" r="7" stroke-width="2"/>
        <circle class="trip-pin-heart" cx="0" cy="0" r="3.2" stroke-width="1.4"/>
        <text class="trip-label" dx="9" dy="-8" style="--seq:${i}">${stop.name}</text>
      </g>
    </g>`;
  return [line, pin];
});

const DEMO_MAP_SVG = `<svg class="travel-map-svg" viewBox="0 0 ${MAP_W} ${MAP_H}" xmlns="http://www.w3.org/2000/svg">
  <rect class="map-ocean" height="${MAP_H}" width="${MAP_W}" x="0" y="0"/>
  <path class="map-graticule" d="${grat}"/>
  <g class="map-world" transform="translate(0 0) scale(1)">
${LAND_PATHS.map((d) => `    <path class="map-land" d="${d}"/>`).join("\n")}
${PINS.filter(Boolean)
  .map((p) => `    ${p}`)
  .join("\n")}
  </g>
</svg>`;

function MapShowcaseDemo() {
  const { t } = useT();
  const mapRef = useRef<HTMLDivElement>(null);
  const [replaying, setReplaying] = useState(false);
  const { resetWorld, zoomBy, flyTo, light } = useMapZoom(mapRef, { width: MAP_W, height: MAP_H });

  const replay = () => {
    if (replaying) {
      return;
    }
    setReplaying(true);
    const run = async () => {
      const k = 2.2;
      for (const [idx, stop] of STOPS.entries()) {
        const [x, y] = project(stop.at);
        await flyTo(mapRef.current, [MAP_W / 2 - k * x, MAP_H / 2 - k * y, k], 900);
        light(mapRef.current, idx);
      }
      await flyTo(mapRef.current, [0, 0, 1], 900);
      setReplaying(false);
    };
    void run();
  };

  return (
    <DemoCard>
      <div className="flex items-center justify-between gap-2 pb-3">
        <div className="flex items-center gap-1">
          <button
            aria-label={t("map.zoomIn")}
            className={cn(ICON_BTN, "size-8")}
            onClick={() => zoomBy(mapRef.current, 1.4)}
            title={t("map.zoomIn")}
            type="button"
          >
            <ZoomIn aria-hidden="true" className="size-4" />
          </button>
          <button
            aria-label={t("map.zoomOut")}
            className={cn(ICON_BTN, "size-8")}
            onClick={() => zoomBy(mapRef.current, 1 / 1.4)}
            title={t("map.zoomOut")}
            type="button"
          >
            <ZoomOut aria-hidden="true" className="size-4" />
          </button>
          <button
            aria-label={t("map.zoomWorld")}
            className={cn(ICON_BTN, "size-8")}
            onClick={() => resetWorld(mapRef.current)}
            title={t("map.zoomWorld")}
            type="button"
          >
            <Maximize aria-hidden="true" className="size-4" />
          </button>
        </div>
        <button
          aria-label={t("map.fly")}
          className={cn(ICON_BTN, "size-8 border border-line bg-surface")}
          onClick={replay}
          title={t("map.fly")}
          type="button"
        >
          <MapIcon aria-hidden="true" className="size-4" />
        </button>
      </div>
      <div
        className="travel-map lit overflow-hidden rounded-xl border border-line"
        dangerouslySetInnerHTML={{ __html: DEMO_MAP_SVG }}
        ref={mapRef}
      />
      <p className="pt-3 text-xs text-ink-3">{t("map.note")}</p>
    </DemoCard>
  );
}

export { MapShowcaseDemo };
