// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * Interactive OSM map for map results (`MapResult` — file rename to MapResult.tsx
 * is handled by the parent integration pass together with barrel curation).
 * OpenLayers is lazy-loaded only when the map opens. Imperative OL colors read
 * theme tokens by three-tier palette tier (`.black` → `.dark` → `:root`) and
 * restyle in place on palette flips via ONE shared `watchThemeTier` observer.
 */

import { Crosshair, MapPin } from "lucide-react";
import type Feature from "ol/Feature.js";
import type BaseLayer from "ol/layer/Base.js";
import type { default as OlMap } from "ol/Map.js";
import type VectorSource from "ol/source/Vector.js";
import type OlFill from "ol/style/Fill.js";
import type OlStroke from "ol/style/Stroke.js";
import { type ReactNode, useEffect, useRef, useState, useSyncExternalStore } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { Skeleton } from "../../atoms/Skeleton/Skeleton.tsx";
import { Alert } from "../../elements/Alert/Alert.tsx";
import { Collapse } from "../../elements/Collapse/Collapse.tsx";
import { CopyButton } from "../../elements/CopyButton/CopyButton.tsx";
import { reducedMotion } from "../../hooks/motion.ts";
import type { ThemeTier } from "../../hooks/theme.ts";
import { resolveThemeTier, watchThemeTier } from "../../hooks/theme.ts";
import { tokenValue } from "../../hooks/tokenValue.ts";
import { useZjT } from "../../i18n/context.tsx";
import { DUR } from "../../motion.ts";
import { cn } from "../../styles/cn.ts";
import { CHIP_META_OUTLINE, GLASS } from "../../styles/fragments.ts";

export interface MapResultProps {
  longitude?: string;
  latitude?: string;
  boundingbox?: number[];
  geojson?: unknown;
  label: string;
  /** render the map expanded from the start (map-intent searches) */
  autoOpen?: boolean;
  /** Extra chips/links rendered inline after the show/hide map toggle on the same row */
  actions?: ReactNode;
}

// ONE shared theme-tier subscription across all mounted maps (instead of a
// MutationObserver per map card).
const tierSubscribers = new Set<() => void>();
let stopWatchingTier: (() => void) | null = null;

function subscribeThemeTier(listener: () => void): () => void {
  if (tierSubscribers.size === 0 && typeof document !== "undefined") {
    stopWatchingTier = watchThemeTier(() => {
      for (const notify of tierSubscribers) notify();
    });
  }
  tierSubscribers.add(listener);
  return () => {
    tierSubscribers.delete(listener);
    if (tierSubscribers.size === 0) {
      stopWatchingTier?.();
      stopWatchingTier = null;
    }
  };
}

function getThemeTierSnapshot(): ThemeTier {
  return typeof document === "undefined" ? "light" : resolveThemeTier();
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
    --ink rim, resolved for the exact tier (incl. `.black` OLED `--ink`) with
    hex fallbacks matching tokens.css when stylesheets are not loaded. */
function mapPalette(tier: ThemeTier) {
  const dark = tier !== "light";
  // Registered map imperative-canvas fallback hexes mirror tokens.css values.
  const route = tokenValue("--accent", tier) || (dark ? "#ebc264" : "#875b06");
  const marker = tokenValue("--accent-strong", tier) || (dark ? "#e6b94a" : "#e2b13c");
  const rim = tokenValue("--ink", tier) || (tier === "black" ? "#eeeae1" : dark ? "#eee9de" : "#1e1b16");
  return { route, routeFill: withAlpha(route, 0.15), marker, rim };
}

export function MapResult({
  longitude,
  latitude,
  boundingbox,
  geojson,
  label,
  autoOpen = false,
  actions,
}: MapResultProps) {
  const [open, setOpen] = useState(autoOpen);
  const tier = useSyncExternalStore(subscribeThemeTier, getThemeTierSnapshot, getThemeTierSnapshot);
  const tierRef = useRef(tier);
  tierRef.current = tier;
  const t = useZjT();
  // Map mount node comes from a state ref callback so OpenLayers attaches
  // exactly when Collapse mounts its children and detaches on unmount.
  const [mapEl, setMapEl] = useState<HTMLDivElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const restoreRef = useRef<(() => void) | null>(null);
  const routeStrokeRef = useRef<OlStroke | null>(null);
  const routeFillRef = useRef<OlFill | null>(null);
  const markerFillRef = useRef<OlFill | null>(null);
  const markerStrokeRef = useRef<OlStroke | null>(null);
  const hasMap = Boolean(longitude && latitude) || Boolean(boundingbox?.length) || Boolean(geojson);

  useEffect(() => {
    const palette = mapPalette(tier);
    routeStrokeRef.current?.setColor(palette.route);
    routeFillRef.current?.setColor(palette.routeFill);
    markerFillRef.current?.setColor(palette.marker);
    markerStrokeRef.current?.setColor(palette.rim);
  }, [tier]);

  useEffect(() => {
    if (!mapEl) {
      return;
    }
    void attempt; // explicit retry trigger: bumping attempt re-runs map init after loadError
    let instance: OlMap | null = null;
    let cancelled = false;
    setLoading(true);
    setLoadError(false);

    void (async () => {
      try {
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

        const palette = mapPalette(tierRef.current);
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

        // resolve the point location once — view, marker and restore share it
        let pointLonLat: number[] | null = null;
        if (longitude && latitude) {
          const lon = Number(longitude);
          const lat = Number(latitude);
          if (Number.isFinite(lon) && Number.isFinite(lat)) {
            pointLonLat = fromLonLat([lon, lat]);
            center = pointLonLat;
          }
        }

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
          target: mapEl,
          layers,
          view: new View({ center, zoom: 16, maxZoom: 16 }),
        });
        if (cancelled) {
          map.setTarget(undefined);
          return;
        }
        instance = map;
        setLoading(false);

        const { default: ScaleLine } = await import("ol/control/ScaleLine.js");
        if (!cancelled) {
          map.addControl(new ScaleLine({ units: "metric" }));
        }

        restoreRef.current = () => {
          const view = map.getView();
          const duration = reducedMotion() ? 0 : DUR.slow;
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
      } catch {
        if (!cancelled) {
          setLoading(false);
          setLoadError(true);
        }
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
  }, [mapEl, longitude, latitude, boundingbox, geojson, attempt]);

  if (!hasMap) {
    return actions ? <div className="mt-2 flex flex-wrap items-center gap-2">{actions}</div> : null;
  }

  return (
    <div className="mt-2">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          aria-expanded={open}
          className={cn(CHIP_META_OUTLINE, "px-2.5 text-accent")}
          onClick={() => {
            setOpen((prev) => !prev);
          }}
          variant="bare"
        >
          <MapPin aria-hidden="true" className="size-3.5" />
          {open ? t("hide_map") : label}
        </Button>
        {actions}
      </div>
      <Collapse className={open ? "mt-2" : ""} open={open} unmountAfterHide>
        <div className="relative">
          {loadError ? (
            <Alert
              actions={
                <Button
                  onClick={() => {
                    setLoadError(false);
                    setAttempt((n) => n + 1);
                  }}
                  size="sm"
                  variant="outline"
                >
                  {t("chat.retry")}
                </Button>
              }
              tone="danger"
            >
              {t("media_source_unavailable")}
            </Alert>
          ) : (
            <>
              <div
                className="zjs-map h-72 w-full overflow-hidden rounded-card border border-line bg-surface"
                ref={setMapEl}
              />
              {loading ? <Skeleton className="pointer-events-none absolute inset-0 rounded-card" /> : null}
              {longitude && latitude ? (
                <>
                  <IconButton
                    className="absolute start-3 top-18 z-30 size-9"
                    label={t("recenter")}
                    onClick={() => {
                      restoreRef.current?.();
                    }}
                    variant="glass"
                  >
                    <Crosshair aria-hidden="true" className="size-4.5" />
                  </IconButton>
                  <CopyButton
                    className={cn(GLASS, "absolute end-2 top-2 z-30 h-8 rounded-full px-2.5 font-mono text-control")}
                    feedback="toast"
                    icon={<MapPin aria-hidden="true" className="size-3 shrink-0" />}
                    label={t("copy")}
                    toastText={t("copied")}
                    value={`${latitude}, ${longitude}`}
                    variant="pill"
                  />
                </>
              ) : null}
            </>
          )}
        </div>
      </Collapse>
    </div>
  );
}
