import { useMapZoom } from "@hezhijie0327/zjdesign";
import { cn, ICON_BTN } from "@hezhijie0327/zjdesign/styles";
import { Map as MapIcon, Maximize, ZoomIn, ZoomOut } from "lucide-react";
import { useRef, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard } from "./shared.tsx";

/* The demo map mirrors the build-time baked SVG the host generators emit
   (ZJBlog tools/travelMap.ts): a .travel-map container, a .map-world group
   carrying the adopted `translate() scale()` transform, token-driven
   land/graticule layers and per-stop pins with --seq ordinals. The
   controller only needs this DOM contract — the demo bakes a tiny
   stand-in world instead of the full atlas. */
const MAP_W = 640;
const MAP_H = 360;

/** The replay route: fly to each stop in turn, lighting it on arrival. */
const STOPS: [number, number][] = [
  [64, 300],
  [320, 180],
  [520, 90],
];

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
      for (const [idx, [x, y]] of STOPS.entries()) {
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

const DEMO_MAP_SVG = `<svg class="travel-map-svg" viewBox="0 0 ${MAP_W} ${MAP_H}" xmlns="http://www.w3.org/2000/svg">
  <rect class="map-ocean" height="${MAP_H}" width="${MAP_W}" x="0" y="0"/>
  <path class="map-graticule" d="M80 0V360 M160 0V360 M240 0V360 M320 0V360 M400 0V360 M480 0V360 M560 0V360 M0 90H640 M0 180H640 M0 270H640"/>
  <g class="map-world" transform="translate(0 0) scale(1)">
    <path class="map-land" d="M40 80 L200 60 L320 90 L300 170 L180 190 L60 160 Z"/>
    <path class="map-land" d="M380 200 L560 170 L600 260 L460 300 L390 260 Z"/>
    <path class="map-land" d="M420 60 L580 50 L610 120 L450 140 Z"/>
    <path class="trip-line" data-play="0" d="M64 300 Q200 220 320 180" style="--seq:0"/>
    <path class="trip-line" data-play="1" d="M320 180 T520 90" style="--seq:1"/>
    <g class="trip-anchor" data-play="0">
      <g class="trip-pos" style="--x:64;--y:300">
        <circle class="trip-pin-ring" cx="0" cy="0" fill="none" r="7" stroke-width="2"/>
        <circle class="trip-pin-heart" cx="0" cy="0" r="3.2" stroke-width="1.4"/>
        <text class="trip-label" dx="9" dy="-8" style="--seq:0">Alpha</text>
      </g>
    </g>
    <g class="trip-anchor" data-play="1">
      <g class="trip-pos" style="--x:320;--y:180">
        <circle class="trip-pin-ring" cx="0" cy="0" fill="none" r="7" stroke-width="2"/>
        <circle class="trip-pin-heart" cx="0" cy="0" r="3.2" stroke-width="1.4"/>
        <text class="trip-label" dx="9" dy="-8" style="--seq:1">Beta</text>
      </g>
    </g>
    <g class="trip-anchor" data-play="2">
      <g class="trip-pos" style="--x:520;--y:90">
        <circle class="trip-pin-ring" cx="0" cy="0" fill="none" r="7" stroke-width="2"/>
        <circle class="trip-pin-heart" cx="0" cy="0" r="3.2" stroke-width="1.4"/>
        <text class="trip-label" dx="9" dy="-8" style="--seq:2">Gamma</text>
      </g>
    </g>
  </g>
</svg>`;

export { MapShowcaseDemo };
