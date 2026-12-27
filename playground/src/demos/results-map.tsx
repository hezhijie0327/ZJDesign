/** Map-intent result cards and the standalone OpenLayers viewport from the
 *  isolated ./results/map entry (lazy optional peer, local coordinates). */

import { Switch } from "@hezhijie0327/zjdesign";
import { MapCard, MapResult } from "@hezhijie0327/zjdesign/results/map";
import { cn, META } from "@hezhijie0327/zjdesign/styles";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { mapCardDocData } from "./docs/resultsMapDocData.ts";
import { mapResultDocExamples } from "./docs/resultsMapExamples.tsx";
import { GLOBALS, LOCAL_FAVICON, mkResult } from "./resultsFixtures.ts";
import { DemoCard, DemoRow } from "./shared.tsx";

const useDemoT = () => useT().t as unknown as (key: string) => string;

const HANGZHOU_MAP = mkResult({
  template: "map",
  category: "map",
  url: "https://www.openstreetmap.org/?mlat=30.2741&mlon=120.1551#map=16/30.2741/120.1551",
  title_text: "West Lake Cultural Landscape of Hangzhou",
  title_html: "West Lake Cultural Landscape of <b>Hangzhou</b>",
  pretty_url: ["www.openstreetmap.org"],
  favicon: LOCAL_FAVICON,
  latitude: "30.2741",
  longitude: "120.1551",
  address: {
    name: "West Lake",
    road: "Hubin Road",
    house_number: "1",
    postcode: "310006",
    locality: "Hangzhou",
    country: "China",
    country_code: "cn",
  },
  content_html:
    "<p>A freshwater lake framed by causeways, pagodas and tea hills on the west side of Hangzhou, inscribed on the UNESCO World Heritage List.</p>",
  map_links: [
    {
      label: "OpenStreetMap",
      url: "https://www.openstreetmap.org/?mlat=30.2741&mlon=120.1551#map=16/30.2741/120.1551",
    },
    { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/West_Lake" },
  ],
  data: [
    { label: "Surface area", value: "6.39 km2" },
    { label: "Elevation", value: "10 m" },
    { label: "Coordinates", value: "30.2741 N, 120.1551 E" },
  ],
  engines: ["nominatim", "openstreetmap"],
  score: 15.8,
});

const SHANGHAI_MAP = mkResult({
  template: "map",
  category: "map",
  url: "https://www.openstreetmap.org/?mlat=31.2304&mlon=121.4737#map=16/31.2304/121.4737",
  title_text: "People's Square, Shanghai",
  title_html: "People's Square, <b>Shanghai</b>",
  pretty_url: ["www.openstreetmap.org"],
  favicon: LOCAL_FAVICON,
  latitude: "31.2304",
  longitude: "121.4737",
  boundingbox: [121.468, 31.227, 121.479, 31.234],
  address: {
    name: "People's Square",
    road: "People's Avenue",
    house_number: "200",
    postcode: "200003",
    locality: "Shanghai",
    country: "China",
    country_code: "cn",
  },
  content_html:
    "<p>Central civic square and transport hub bordered by museums, theatres and the former racecourse park.</p>",
  map_links: [
    {
      label: "OpenStreetMap",
      url: "https://www.openstreetmap.org/?mlat=31.2304&mlon=121.4737#map=16/31.2304/121.4737",
    },
  ],
  data: [
    { label: "District", value: "Huangpu" },
    { label: "Bounding box", value: "4 vertices (minLon, minLat, maxLon, maxLat)" },
  ],
  engines: ["nominatim"],
  score: 12.4,
});

export function ResultsMapShowcaseDemo() {
  const t = useDemoT();
  const [cardAutoOpen, setCardAutoOpen] = useState(true);
  const [standaloneAutoOpen, setStandaloneAutoOpen] = useState(true);

  return (
    <DemoDoc
      data={mapCardDocData}
      examples={mapResultDocExamples}
      playground={
        <div className="space-y-6">
          <DemoCard>
            <DemoRow label={t("demo.results.mapCards.collapsedCardLabel")}>
              <MapCard autoOpenMap={false} globals={GLOBALS} result={HANGZHOU_MAP} />
              <p className="mt-2 text-xs text-ink-3">{t("demo.results.mapCards.collapsedNote")}</p>
            </DemoRow>
          </DemoCard>

          <DemoCard>
            <DemoRow label={t("demo.results.mapCards.autoOpenCardLabel")}>
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Switch
                    checked={cardAutoOpen}
                    label={t("demo.results.mapCards.autoOpenToggleLabel")}
                    onChange={setCardAutoOpen}
                  />
                  <span className="text-sm text-ink-2">{t("demo.results.mapCards.autoOpenToggleLabel")}</span>
                  <span className={cn(META, "ms-2")}>autoOpenMap = {String(cardAutoOpen)}</span>
                </div>
                <MapCard
                  autoOpenMap={cardAutoOpen}
                  globals={GLOBALS}
                  key={cardAutoOpen ? "auto-open" : "manual-open"}
                  result={SHANGHAI_MAP}
                />
                <p className="text-xs text-ink-3">{t("demo.results.mapCards.autoOpenNote")}</p>
              </div>
            </DemoRow>
          </DemoCard>

          <DemoCard>
            <DemoRow label={t("demo.results.mapCards.standaloneLabel")}>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div>
                  <MapResult
                    autoOpen={false}
                    label={t("demo.results.mapCards.mapResultLabel")}
                    latitude="30.2741"
                    longitude="120.1551"
                  />
                  <p className={cn(META, "mt-2")}>autoOpen = false</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={standaloneAutoOpen}
                      label={t("demo.results.mapCards.mapResultAutoOpenLabel")}
                      onChange={setStandaloneAutoOpen}
                    />
                    <span className={META}>autoOpen = {String(standaloneAutoOpen)}</span>
                  </div>
                  <MapResult
                    autoOpen={standaloneAutoOpen}
                    key={standaloneAutoOpen ? "ol-auto" : "ol-manual"}
                    label={t("demo.results.mapCards.mapResultLabel")}
                    latitude="31.2304"
                    longitude="121.4737"
                  />
                </div>
              </div>
              <p className="mt-4 text-xs text-ink-3">{t("demo.results.mapCards.peerNote")}</p>
            </DemoRow>
          </DemoCard>
        </div>
      }
    />
  );
}
