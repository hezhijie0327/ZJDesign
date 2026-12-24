// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * Interactive OSM map for map results.  OpenLayers is lazy-loaded only when
 * the user asks for the map (mirrors the upstream MapView client plugin).
 * Imperative OL colors read tokens via tokenValue (never non-family hexes
 * or theme-frozen light hexes) and restyle in place on palette flips.
 */

import { Crosshair, MapPin } from "lucide-react";
import type Feature from "ol/Feature.js";
import type BaseLayer from "ol/layer/Base.js";
import type { default as OlMap } from "ol/Map.js";
import type VectorSource from "ol/source/Vector.js";
import type OlFill from "ol/style/Fill.js";
import type OlStroke from "ol/style/Stroke.js";
import { useEffect, useRef, useState } from "react";
import { CopyButton } from "../../elements/CopyButton/index.ts";
import { reducedMotion } from "../../hooks/motion.ts";
import { tokenValue } from "../../hooks/tokenValue.ts";
import { useZjT } from "../../i18n/index.ts";
import { cn, GLASS, ICON_BTN, PILL } from "../../styles/index.ts";

interface MapResultProps {
  longitude?: string;
  latitude?: string;
  boundingbox?: number[];
  geojson?: unknown;
  label: string;
  /** render the map expanded from the start (map-intent searches) */
  autoOpen?: boolean;
}

function isDarkPalette(): boolean {
  if (typeof document === "undefined") {
    return false;
  }
  const root = document.documentElement;
  return root.classList.contains("dark") || root.classList.contains("black");
}

function withAlpha(color: string, alpha: number): string {
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color.trim());
  if (!hex) {
    return color;
  }
  let body = hex[1] ?? "";
  if (body.length === 3) {
    body = body
      .split("")
      .map((ch) => ch + ch)
      .join("");
  }
  const r = Number.parseInt(body.slice(0, 2), 16);
  const g = Number.parseInt(body.slice(2, 4), 16);
  const b = Number.parseInt(body.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/** Token-driven OL palette: --accent stroke / --accent-strong marker fill /
    --ink rim, with light/dark fallbacks matching tokens.css byte-for-byte. */
function mapPalette(dark = isDarkPalette()) {
  const route = tokenValue("--accent", dark) || (dark ? "#ebc264" : "#875b06");
  const marker = tokenValue("--accent-strong", dark) || (dark ? "#e6b94a" : "#e2b13c");
  const rim = tokenValue("--ink", dark) || (dark ? "#eee9de" : "#1e1b16");
  return { route, routeFill: withAlpha(route, 0.15), marker, rim };
}

export function MapResult({ longitude, latitude, boundingbox, geojson, label, autoOpen = false }: MapResultProps) {
  const [open, setOpen] = useState(autoOpen);
  const [darkTier, setDarkTier] = useState(isDarkPalette);
  const t = useZjT();
  const containerRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<(() => void) | null>(null);
  const routeStrokeRef = useRef<OlStroke | null>(null);
  const routeFillRef = useRef<OlFill | null>(null);
  const markerFillRef = useRef<OlFill | null>(null);
  const markerStrokeRef = useRef<OlStroke | null>(null);
  const hasMap = Boolean(longitude && latitude) || Boolean(boundingbox?.length) || Boolean(geojson);

  // Follow html.dark / html.black palette flips without rebuilding the map
  // (preserving pan/zoom and avoiding an OSM tile reload).
  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() => {
      setDarkTier(isDarkPalette());
    });
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const palette = mapPalette(darkTier);
    routeStrokeRef.current?.setColor(palette.route);
    routeFillRef.current?.setColor(palette.routeFill);
    markerFillRef.current?.setColor(palette.marker);
    markerStrokeRef.current?.setColor(palette.rim);
  }, [darkTier]);

  useEffect(() => {
    if (!open || !containerRef.current) {
      return;
    }
    let instance: OlMap | null = null;
    let cancelled = false;

    void (async () => {
      const container = containerRef.current;
      if (!container) {
        return;
      }
      // controls (zoom, attribution) render unstyled garbage without it
      await import("ol/ol.css");
      if (cancelled) {
        return;
      }
      const { default: OlMap } = await import("ol/Map.js");
      const { default: View } = await import("ol/View.js");
      const { default: TileLayer } = await import("ol/layer/Tile.js");
      const { default: OSM } = await import("ol/source/OSM.js");
      const { fromLonLat } = await import("ol/proj.js");
      if (cancelled) {
        return;
      }

      const palette = mapPalette(isDarkPalette());
      const layers: BaseLayer[] = [new TileLayer({ source: new OSM() })];
      let center = fromLonLat([0, 0]);
      let vectorSource: VectorSource<Feature> | null = null;

      if (geojson) {
        const { default: VectorLayer } = await import("ol/layer/Vector.js");
        const { default: VectorSource } = await import("ol/source/Vector.js");
        const { default: GeoJSON } = await import("ol/format/GeoJSON.js");
        const { default: StrokeStyle } = await import("ol/style/Stroke.js");
        const { default: FillStyle } = await import("ol/style/Fill.js");
        const { default: Style } = await import("ol/style/Style.js");
        if (cancelled) {
          return;
        }
        const routeStroke = new StrokeStyle({ color: palette.route, width: 2 });
        const routeFill = new FillStyle({ color: palette.routeFill });
        routeStrokeRef.current = routeStroke;
        routeFillRef.current = routeFill;
        const format = new GeoJSON();
        vectorSource = new VectorSource({
          features: format.readFeatures(geojson, {
            dataProjection: "EPSG:4326",
            featureProjection: "EPSG:3857",
          }) as Feature[],
        });
        layers.push(
          new VectorLayer({
            source: vectorSource,
            style: new Style({ stroke: routeStroke, fill: routeFill }),
          }),
        );
      }

      // resolve the point location once - view, marker and restore share it
      let pointLonLat: number[] | null = null;
      if (longitude && latitude) {
        const lon = Number(longitude);
        const lat = Number(latitude);
        if (Number.isFinite(lon) && Number.isFinite(lat)) {
          pointLonLat = fromLonLat([lon, lat]);
          center = pointLonLat;
        }
      }

      // point results get a location marker (accent-strong fill, ink rim)
      if (pointLonLat) {
        const [
          { default: Feature },
          { default: Point },
          { default: Style },
          { default: Fill },
          { default: Stroke },
          { default: CircleStyle },
          { default: VectorLayer },
          { default: VectorSource },
        ] = await Promise.all([
          import("ol/Feature.js"),
          import("ol/geom/Point.js"),
          import("ol/style/Style.js"),
          import("ol/style/Fill.js"),
          import("ol/style/Stroke.js"),
          import("ol/style/Circle.js"),
          import("ol/layer/Vector.js"),
          import("ol/source/Vector.js"),
        ]);
        if (cancelled) {
          return;
        }
        const markerFill = new Fill({ color: palette.marker });
        const markerStroke = new Stroke({ color: palette.rim, width: 2 });
        markerFillRef.current = markerFill;
        markerStrokeRef.current = markerStroke;
        const marker = new Feature({ geometry: new Point(pointLonLat) });
        marker.setStyle(
          new Style({
            image: new CircleStyle({
              radius: 7,
              fill: markerFill,
              stroke: markerStroke,
            }),
          }),
        );
        layers.push(new VectorLayer({ source: new VectorSource({ features: [marker] }) }));
      }

      const map = new OlMap({
        target: container,
        layers,
        view: new View({ center, zoom: 16, maxZoom: 16 }),
      });
      if (cancelled) {
        map.setTarget(undefined);
        return;
      }
      instance = map;

      // metric scale bar, bottom-left
      const { default: ScaleLine } = await import("ol/control/ScaleLine.js");
      if (!cancelled) {
        map.addControl(new ScaleLine({ units: "metric" }));
      }

      // restore-to-location for the recenter button (animated unless the
      // user prefers reduced motion)
      restoreRef.current = () => {
        const view = map.getView();
        const duration = reducedMotion() ? 0 : 400;
        if (pointLonLat) {
          view.animate({ center: pointLonLat, zoom: 16, duration });
        } else if (Array.isArray(boundingbox) && boundingbox.length === 4) {
          const [minLon, minLat, maxLon, maxLat] = boundingbox as [number, number, number, number];
          const min = fromLonLat([minLon, minLat]);
          const max = fromLonLat([maxLon, maxLat]);
          view.fit([min[0] ?? 0, min[1] ?? 0, max[0] ?? 0, max[1] ?? 0], {
            size: map.getSize(),
            padding: [24, 24, 24, 24],
            maxZoom: 16,
            duration,
          });
        }
      };

      const fitExtent = (extent: number[]) => {
        if (extent.length === 4 && extent.every((value) => Number.isFinite(value))) {
          map.getView().fit(extent, { size: map.getSize(), padding: [24, 24, 24, 24], maxZoom: 16 });
        }
      };

      if (boundingbox && boundingbox.length === 4) {
        const [minLon, minLat, maxLon, maxLat] = boundingbox as [number, number, number, number];
        const min = fromLonLat([minLon, minLat]);
        const max = fromLonLat([maxLon, maxLat]);
        fitExtent([Number(min[0]), Number(min[1]), Number(max[0]), Number(max[1])]);
      } else if (vectorSource) {
        const applyFit = () => {
          fitExtent(vectorSource?.getExtent() ?? []);
        };
        vectorSource.on("change", applyFit);
      }
    })();

    return () => {
      cancelled = true;
      restoreRef.current = null;
      routeStrokeRef.current = null;
      routeFillRef.current = null;
      markerFillRef.current = null;
      markerStrokeRef.current = null;
      instance?.setTarget(undefined);
    };
  }, [open, longitude, latitude, boundingbox, geojson]);

  if (!hasMap) {
    return null;
  }

  return (
    <div className="mt-2">
      <button
        aria-expanded={open}
        className={cn(PILL, "gap-1.5 hover:text-ink")}
        onClick={() => {
          setOpen((prev) => !prev);
        }}
        type="button"
      >
        <MapPin aria-hidden="true" className="size-3.5" />
        {open ? t("hide_map") : label}
      </button>
      {open ? (
        <div className="relative mt-2">
          <div
            className="zjs-map h-72 w-full overflow-hidden rounded-card border border-line bg-surface animate-fade-in"
            ref={containerRef}
          />
          {longitude && latitude ? (
            <CopyButton
              className={cn(GLASS, "absolute end-2 top-2 z-30 h-8 rounded-full px-2.5 font-mono text-xs")}
              feedback="toast"
              icon={<MapPin aria-hidden="true" className="size-3 shrink-0" />}
              label={t("copy")}
              toastText={t("copied")}
              value={`${latitude}, ${longitude}`}
              variant="pill"
            />
          ) : null}
          {longitude && latitude ? (
            <button
              aria-label={t("recenter")}
              className={cn(GLASS, ICON_BTN, "absolute left-3 top-18 z-30 bg-glass hover:bg-glass-strong")}
              onClick={() => {
                restoreRef.current?.();
              }}
              title={t("recenter")}
              type="button"
            >
              <Crosshair aria-hidden="true" className="size-4.5" />
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
