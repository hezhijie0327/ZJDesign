/** Direct lightbox showcase: the media domain's controlled <Lightbox> shell and
 *  mount-driven <LightboxViewer> gallery, plus the results domain's own
 *  ImageLightbox (aliased so all three are unambiguous). */

import { Button, Switch } from "@hezhijie0327/zjdesign";
import { Lightbox, type LightboxItem, type LightboxLabels, LightboxViewer } from "@hezhijie0327/zjdesign/media";
import { ImageLightbox as ResultsLightbox, ResultsSettingsProvider } from "@hezhijie0327/zjdesign/results";
import { cn, META } from "@hezhijie0327/zjdesign/styles";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { lightboxDirectDocData } from "./docs/mediaLightboxDocData.ts";
import { lightboxDirectExamples } from "./docs/mediaLightboxExamples.tsx";
import { imageResults } from "./resultsFixtures.ts";
import { DemoCard, DemoRow } from "./shared.tsx";

const useDemoT = () => useT().t as unknown as (key: string) => string;

const RESULTS_VIEWER_HASH = "#image-viewer";
const LOCAL_PHOTO = "/media/paper-photo.webp";
const LOCAL_VIDEO = "/media/flower.mp4";

function DirectLightboxShowcaseDemoContent() {
  const t = useDemoT();

  const labels: LightboxLabels = {
    close: t("demo.media.lightboxDirect.labelClose"),
    zoomIn: t("demo.media.lightboxDirect.labelZoomIn"),
    zoomOut: t("demo.media.lightboxDirect.labelZoomOut"),
    prev: t("demo.media.lightboxDirect.labelPrev"),
    next: t("demo.media.lightboxDirect.labelNext"),
    zoomReset: t("demo.media.lightboxDirect.labelZoomReset"),
    fullscreen: t("demo.media.lightboxDirect.labelFullscreen"),
    exitFullscreen: t("demo.media.lightboxDirect.labelExitFullscreen"),
  };

  const viewerItems: Array<Extract<LightboxItem, { kind: "img" }>> = [
    { kind: "img", src: LOCAL_PHOTO, alt: t("demo.media.lightboxDirect.itemAltPaper") },
    { kind: "img", src: "/icons/icon-192.png", alt: t("demo.media.lightboxDirect.itemAltIconSmall") },
    { kind: "img", src: "/icons/icon-512.png", alt: t("demo.media.lightboxDirect.itemAltIconLarge") },
  ];

  // 1. Media Lightbox: controlled `open` prop + caller-supplied children
  const [shellOpen, setShellOpen] = useState(false);
  const [shellMode, setShellMode] = useState<"image" | "video">("image");
  const [shellIndex, setShellIndex] = useState(0);

  const openShell = (mode: "image" | "video") => {
    setShellMode(mode);
    if (mode === "image") {
      setShellIndex(0);
    }
    setShellOpen(true);
  };

  // 2. Media LightboxViewer: mount-driven (initialIndex at mount, onClose after exit)
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  // 3. Results-domain Lightbox: results + index + onClose + onNavigate
  const [resultsIndex, setResultsIndex] = useState<number | null>(null);
  const [resultsNewTab, setResultsNewTab] = useState(false);

  const openResultsViewer = (nextIndex: number) => {
    // Results Lightbox uses useHashDismiss(#image-viewer): pre-push the entry with
    // pushState (no hashchange event) so useHashDismiss adopts it instead of
    // assigning location.hash, which would trigger the playground hash router.
    if (window.location.hash !== RESULTS_VIEWER_HASH) {
      window.history.pushState(null, "", RESULTS_VIEWER_HASH);
    }
    setResultsIndex(nextIndex);
  };

  const closeResultsViewer = useCallback(() => {
    setResultsIndex(null);
  }, []);

  return (
    <div className="space-y-6">
      <DemoCard>
        <DemoRow label={t("demo.media.lightboxDirect.shellLabel")}>
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Button onClick={() => openShell("image")} variant="primary">
                {t("demo.media.lightboxDirect.openShellImage")}
              </Button>
              <Button onClick={() => openShell("video")} variant="outline">
                {t("demo.media.lightboxDirect.openShellVideo")}
              </Button>
              <Button disabled={!shellOpen} onClick={() => setShellOpen(false)} variant="outline">
                {t("demo.media.lightboxDirect.closeShellExternal")}
              </Button>
              <span className={cn(META, "ms-2")}>open = {String(shellOpen)}</span>
            </div>
            <p className="text-xs text-ink-3">{t("demo.media.lightboxDirect.shellNote")}</p>
          </div>

          <Lightbox
            label={t("demo.media.lightboxDirect.shellDialogLabel")}
            labels={{
              exitFullscreen: labels.exitFullscreen ?? "",
              fullscreen: labels.fullscreen ?? "",
            }}
            onClose={() => setShellOpen(false)}
            open={shellOpen}
          >
            <div className="w-[min(88vw,48rem)] rounded-card border border-line bg-surface p-4 text-ink shadow-pop">
              <div className="mb-3 flex items-center justify-between gap-3 pe-12">
                <p className="truncate text-sm font-medium">
                  {shellMode === "image" ? viewerItems[shellIndex]?.alt : t("demo.media.lightboxDirect.videoCaption")}
                </p>
                <Button
                  aria-label={t("demo.media.lightboxDirect.labelClose")}
                  className="size-8 shrink-0 p-0"
                  onClick={() => setShellOpen(false)}
                  title={t("demo.media.lightboxDirect.labelClose")}
                  variant="outline"
                >
                  <X aria-hidden="true" className="size-4" />
                </Button>
              </div>
              <div className="flex items-center justify-center">
                {shellMode === "video" ? (
                  <div className="overflow-hidden rounded-field bg-black">
                    {/* biome-ignore lint/a11y/useMediaCaption: silent local flower clip with no dialogue */}
                    <video className="block max-h-[65dvh] w-full object-contain" controls src={LOCAL_VIDEO} />
                  </div>
                ) : (
                  <img
                    alt={viewerItems[shellIndex]?.alt ?? ""}
                    className="max-h-[65dvh] rounded-field bg-bg object-contain shadow-card"
                    src={viewerItems[shellIndex]?.src ?? LOCAL_PHOTO}
                  />
                )}
              </div>
              {shellMode === "image" ? (
                <div className="mt-3 flex items-center justify-between gap-2">
                  <Button
                    onClick={() => setShellIndex((i) => (i - 1 + viewerItems.length) % viewerItems.length)}
                    variant="outline"
                  >
                    <ChevronLeft aria-hidden="true" className="size-4" />
                    {t("demo.media.lightboxDirect.labelPrev")}
                  </Button>
                  <span className="font-mono text-xs text-ink-2">
                    {shellIndex + 1} / {viewerItems.length}
                  </span>
                  <Button onClick={() => setShellIndex((i) => (i + 1) % viewerItems.length)} variant="outline">
                    {t("demo.media.lightboxDirect.labelNext")}
                    <ChevronRight aria-hidden="true" className="size-4" />
                  </Button>
                </div>
              ) : null}
            </div>
          </Lightbox>
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.media.lightboxDirect.viewerLabel")}>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Button onClick={() => setViewerIndex(0)} variant="primary">
                {t("demo.media.lightboxDirect.openViewerFirst")}
              </Button>
              <Button onClick={() => setViewerIndex(viewerItems.length - 1)} variant="outline">
                {t("demo.media.lightboxDirect.openViewerLast")}
              </Button>
              <span className={cn(META, "ms-2")}>
                {viewerIndex !== null
                  ? t("demo.media.lightboxDirect.viewerMounted")
                  : t("demo.media.lightboxDirect.viewerUnmounted")}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {viewerItems.map((item, index) => (
                <Button
                  className="h-auto flex-col items-stretch gap-1.5 rounded-card p-2 text-left"
                  key={item.src}
                  onClick={() => setViewerIndex(index)}
                  variant="outline"
                >
                  <img
                    alt={item.alt}
                    className="aspect-[7/5] w-full rounded-field bg-surface-2 object-cover"
                    src={item.src}
                  />
                  <span className="truncate text-xs font-normal text-ink-2">{item.alt}</span>
                </Button>
              ))}
            </div>
            <p className="text-xs text-ink-3">{t("demo.media.lightboxDirect.viewerNote")}</p>
          </div>

          {viewerIndex !== null ? (
            <LightboxViewer
              initialIndex={viewerIndex}
              items={viewerItems}
              labels={labels}
              onClose={() => setViewerIndex(null)}
            />
          ) : null}
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <DemoRow label={t("demo.media.lightboxDirect.resultsLightboxLabel")}>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Button onClick={() => openResultsViewer(0)} variant="primary">
                {t("demo.media.lightboxDirect.openResultsLightbox")}
              </Button>
              <div className="ms-2 flex items-center gap-2">
                <Switch
                  checked={resultsNewTab}
                  label={t("demo.media.lightboxDirect.resultsNewTabLabel")}
                  onChange={setResultsNewTab}
                />
                <span className="text-xs text-ink-3">{t("demo.media.lightboxDirect.resultsNewTabLabel")}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {imageResults.map((result, index) => (
                <Button
                  className="h-auto flex-col items-stretch gap-1 rounded-card p-1.5"
                  key={result.url}
                  onClick={() => openResultsViewer(index)}
                  variant="outline"
                >
                  <img
                    alt={result.title_text}
                    className="aspect-[7/5] w-full rounded-field bg-surface-2 object-cover"
                    src={result.thumbnail_src ?? LOCAL_PHOTO}
                  />
                </Button>
              ))}
            </div>
            <p className="text-xs text-ink-3">{t("demo.media.lightboxDirect.resultsLightboxNote")}</p>
          </div>

          {resultsIndex !== null
            ? createPortal(
                <ResultsSettingsProvider settings={{ resultsOnNewTab: resultsNewTab }}>
                  <ResultsLightbox
                    index={resultsIndex}
                    onClose={closeResultsViewer}
                    onNavigate={setResultsIndex}
                    results={imageResults}
                  />
                </ResultsSettingsProvider>,
                document.body,
              )
            : null}
        </DemoRow>
      </DemoCard>
    </div>
  );
}

export function DirectLightboxShowcaseDemo() {
  return (
    <DemoDoc
      data={lightboxDirectDocData}
      examples={lightboxDirectExamples}
      playground={<DirectLightboxShowcaseDemoContent />}
    />
  );
}
