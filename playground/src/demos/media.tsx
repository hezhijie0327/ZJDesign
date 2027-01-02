import {
  ActionDock,
  Button,
  IconButton,
  Image,
  MobileSheet,
  Popover,
  StatusChip,
  Switch,
} from "@hezhijie0327/zjdesign";
import {
  AudioPlayer,
  CameraPreview,
  MediaEmbed,
  MediaTile,
  ModelViewer,
  MonitorFrame,
  mountImageReveal,
  ProgressiveImage,
  VideoPlayer,
} from "@hezhijie0327/zjdesign/media";
import { cn, DIVIDE_LIST, MEDIA_FAILED, META, PANEL_ROW } from "@hezhijie0327/zjdesign/styles";
import { Camera, Grid3X3, ImageOff, Keyboard, Maximize2, Monitor, SlidersHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import {
  audioPlayerDocData,
  cameraPreviewDocData,
  fallbackImageDocData,
  mediaEmbedDocData,
  mediaTileDocData,
  modelViewerDocData,
  monitorFrameDocData,
  progressiveImageDocData,
  videoPlayerDocData,
} from "./docs/docsDMediaDocData.ts";
import {
  audioPlayerDocExamples,
  cameraPreviewDocExamples,
  fallbackImageDocExamples,
  mediaEmbedDocExamples,
  mediaTileDocExamples,
  modelViewerDocExamples,
  monitorFrameDocExamples,
  progressiveImageDocExamples,
  videoPlayerDocExamples,
} from "./docs/docsDMediaExamples.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

export function AudioPlayerDemo() {
  const playground = (
    <DemoCard>
      <AudioPlayer src="/media/t-rex-roar.opus" title="T-Rex roar (demo)" />
    </DemoCard>
  );

  return <DemoDoc data={audioPlayerDocData} examples={audioPlayerDocExamples} playground={playground} />;
}

export function VideoPlayerDemo() {
  const { t } = useT();
  const playground = (
    <DemoCard>
      <VideoPlayer label={t("demo.media.videoLabel")} src="/media/flower.mp4" />
    </DemoCard>
  );

  return <DemoDoc data={videoPlayerDocData} examples={videoPlayerDocExamples} playground={playground} />;
}

export function MonitorFrameDemo() {
  const [panelOpen, setPanelOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [contentSheetOpen, setContentSheetOpen] = useState(false);
  const [overlayOn, setOverlayOn] = useState(false);
  const [dockKey, setDockKey] = useState("devices");
  const [sound, setSound] = useState(true);
  const panelRef = useRef<HTMLButtonElement>(null);

  const playground = (
    <div className="space-y-4">
      <DemoCard className="flex flex-col gap-4">
        <div className="flex h-[26rem] flex-col overflow-hidden rounded-card bg-bg ring-1 ring-line">
          <MonitorFrame
            aspectRatio={16 / 9}
            status={
              <>
                <StatusChip size="compact" text="HID On" tone="ok" />
                <span className={cn(META, "truncate tabular-nums")}>1920×1080 · 60 fps</span>
              </>
            }
            statusActions={<span className={META}>NUM CAPS SCRL</span>}
            controls={
              <Button
                ref={panelRef}
                variant="ghost"
                aria-expanded={panelOpen}
                className="h-9 rounded-field px-3 text-control"
                onClick={() => setPanelOpen((v) => !v)}
              >
                <SlidersHorizontal aria-hidden="true" className="size-4" />
                Settings
              </Button>
            }
            controlActions={
              <>
                <Button
                  variant="ghost"
                  className="h-9 rounded-field px-3 text-control"
                  onClick={() => setOverlayOn((v) => !v)}
                >
                  {overlayOn ? "Hide overlay" : "Show overlay"}
                </Button>
                <IconButton label="Fullscreen" shape="square" onClick={() => setSheetOpen(true)}>
                  <Maximize2 aria-hidden="true" className="size-4" />
                </IconButton>
              </>
            }
            overlay={
              overlayOn ? (
                <div className="pointer-events-auto flex size-full flex-col items-center justify-center gap-2 bg-bg p-6 text-center">
                  <Monitor aria-hidden="true" className="size-8 text-accent" />
                  <p className="font-serif text-xl font-semibold text-ink">No signal on input 1</p>
                  <p className="text-sm text-ink-2">The overlay slot renders above the media well at z-20.</p>
                </div>
              ) : null
            }
            dock={
              <ActionDock
                label="Monitor dock"
                activeKey={dockKey}
                onSelect={setDockKey}
                items={[
                  { key: "devices", label: "Devices", icon: <Monitor />, expanded: dockKey === "devices" },
                  { key: "keyboard", label: "Keyboard", icon: <Keyboard />, expanded: dockKey === "keyboard" },
                  { key: "grid", label: "Grid", icon: <Grid3X3 /> },
                ]}
              />
            }
          >
            <div className="grid size-full place-items-center bg-black font-mono text-sm text-white">
              Mock remote framebuffer · pass any video or canvas element here
            </div>
          </MonitorFrame>

          <Popover
            anchorRef={panelRef}
            open={panelOpen}
            onClose={() => setPanelOpen(false)}
            title="Source settings"
            side="bottom"
            align="start"
            className="w-80"
          >
            <div className={DIVIDE_LIST}>
              <div className={PANEL_ROW}>
                <span className="text-sm text-ink">Sound</span>
                <Switch label="Sound" checked={sound} onChange={setSound} />
              </div>
            </div>
          </Popover>
        </div>

        <MobileSheet open={sheetOpen} onClose={() => setSheetOpen(false)} label="Quick tools" title="Quick tools">
          <div className="p-4 text-sm text-ink-2">
            This sheet was opened with <code className="font-mono">title</code> — a sticky PanelHeader replaced the
            standalone close row.
          </div>
        </MobileSheet>
        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line/70 pt-4">
          <Button variant="outline" onClick={() => setContentSheetOpen(true)}>
            Open content sheet
          </Button>
          <span className="text-xs text-ink-3">
            variant=&quot;content&quot; · paper reading sheet (vs default menu glass)
          </span>
        </div>
        <MobileSheet
          label="Reading sheet"
          onClose={() => setContentSheetOpen(false)}
          open={contentSheetOpen}
          title="Reading sheet"
          variant="content"
        >
          <div className="p-4 text-sm text-ink-2">
            Paper reading surface (<code className="font-mono">variant=&quot;content&quot;</code>) for prose rather than
            menu rows.
          </div>
        </MobileSheet>
      </DemoCard>
    </div>
  );

  return <DemoDoc data={monitorFrameDocData} examples={monitorFrameDocExamples} playground={playground} />;
}

export function CameraPreviewDemo() {
  const { t } = useT();
  const [state, setState] = useState<"idle" | "live" | "failed">("idle");
  const playground = (
    <DemoCard>
      {state === "idle" && (
        <div className="flex flex-col items-center gap-3">
          <Button
            onClick={() => {
              setState("live");
            }}
          >
            <Camera aria-hidden="true" className="size-4" />
            {t("media.cameraStart")}
          </Button>
          <p className="text-xs text-ink-3">{t("media.cameraNote")}</p>
        </div>
      )}
      {state === "live" && (
        <CameraPreview
          className="aspect-video w-full rounded-lg"
          onError={() => {
            setState("failed");
          }}
        />
      )}
      {state === "failed" && (
        <div className={cn(MEDIA_FAILED, "aspect-video w-full rounded-lg")}>
          <ImageOff aria-hidden="true" className="size-6" />
          <p className="text-xs">{t("media.cameraFailed")}</p>
        </div>
      )}
    </DemoCard>
  );

  return <DemoDoc data={cameraPreviewDocData} examples={cameraPreviewDocExamples} playground={playground} />;
}

export function MediaEmbedDemo() {
  const { t } = useT();
  const playground = (
    <DemoCard>
      <MediaEmbed src="/media/embed-demo.html" title={t("demo.media.embedTitle")} />
    </DemoCard>
  );

  return <DemoDoc data={mediaEmbedDocData} examples={mediaEmbedDocExamples} playground={playground} />;
}

export function FallbackImageDemo() {
  const { t } = useT();
  const [broken, setBroken] = useState(false);
  const playground = (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow>
          <div className="flex flex-wrap items-center gap-6">
            <Image
              alt={t("demo.editorial.failedAltCover")}
              className="h-32 w-56 rounded-xl border border-line object-cover"
              fallbackClassName="h-32 w-56 rounded-xl border border-line"
              src={broken ? "/media/missing-cover.webp" : "/media/paper-photo.webp"}
            />
            <Image
              alt={t("demo.editorial.failedAltAvatar")}
              className="size-16 rounded-full object-cover ring-1 ring-line"
              fallbackClassName="size-16 rounded-full ring-1 ring-line"
              src="/media/missing-avatar.webp"
            />
          </div>
        </DemoRow>
        <DemoRow>
          <Switch checked={broken} label={t("demo.media.breakCover")} onChange={setBroken} />
        </DemoRow>
        <p className="text-xs text-ink-3">{t("demo.media.fallbackNote")}</p>
      </div>
    </DemoCard>
  );

  return <DemoDoc data={fallbackImageDocData} examples={fallbackImageDocExamples} playground={playground} />;
}

export function ProgressiveImageDemo() {
  const { t } = useT();
  const [staged, setStaged] = useState(true);
  const playground = (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow>
          <ProgressiveImage
            alt={t("demo.media.altTwoStage")}
            className="h-40 w-64 rounded-xl border border-line object-cover"
            fallbackClassName="h-40 w-64 rounded-xl border border-line"
            full="/media/paper-photo.webp"
            thumbnail={staged ? "/icons/icon-192.png" : "/media/paper-photo.webp"}
          />
        </DemoRow>
        <DemoRow>
          <Switch checked={staged} label={t("demo.media.swapStaged")} onChange={setStaged} />
        </DemoRow>
        <p className="text-xs text-ink-3">{t("demo.media.progressiveNote")}</p>
      </div>
    </DemoCard>
  );

  return <DemoDoc data={progressiveImageDocData} examples={progressiveImageDocExamples} playground={playground} />;
}

export function MediaTileDemo() {
  const { t } = useT();
  const [picked, setPicked] = useState<string[]>(["tile-b"]);
  const toggle = (id: string) =>
    setPicked((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));
  const tiles = [
    { id: "tile-a", kind: "image" as const, src: "/media/paper-photo.webp" },
    { id: "tile-b", kind: "image" as const, src: "/media/paper-photo.webp" },
    { id: "tile-c", kind: "video" as const, src: "/media/paper-photo.webp" },
    { id: "tile-d", kind: "image" as const, src: "/media/dead-tile.jpg" },
  ];
  const playground = (
    <DemoCard>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {tiles.map((tile) => (
          <MediaTile
            alt="Demo tile"
            key={tile.id}
            kind={tile.kind}
            label={`${tile.kind} ${tile.id}`}
            onClick={() => {
              toggle(tile.id);
            }}
            selected={picked.includes(tile.id)}
            src={tile.src}
          />
        ))}
      </div>
      <p className="mt-3 text-xs text-ink-3">{t("demo.media.tileNote").replace("{n}", String(picked.length))}</p>
    </DemoCard>
  );

  return <DemoDoc data={mediaTileDocData} examples={mediaTileDocExamples} playground={playground} />;
}

export function ImageRevealDemo() {
  const { t } = useT();
  const hostRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) {
      return;
    }
    return mountImageReveal(host, t("demo.media.revealChip"));
  }, [t]);
  return (
    <DemoCard>
      <div className="space-y-3" ref={hostRef}>
        <p className="text-xs text-ink-3">{t("demo.media.revealNote")}</p>
        <figure className="photo-frame w-44">
          <img alt="Demo reveal" className="cursor-zoom-in" height={220} src="/media/paper-photo.webp" width={320} />
          <figcaption className="mt-2 text-center font-serif text-xs text-ink-2">moments · 02</figcaption>
        </figure>
      </div>
    </DemoCard>
  );
}

export function ModelViewerDemo() {
  const { t } = useT();
  const playground = (
    <DemoCard>
      <div className="space-y-4">
        <p className="text-xs text-ink-3">{t("demo.media.modelViewerNote")}</p>
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
          <div className="min-w-0">
            <p className="mb-2 font-mono text-xs text-ink-3">paper-torus.glb · autoRotate</p>
            <ModelViewer alt={t("demoTitle.media.modelViewer")} format="glb" src="/media/paper-torus.glb" />
          </div>
          <div className="min-w-0">
            <p className="mb-2 font-mono text-xs text-ink-3">paper-torus.glb · manual orbit</p>
            <ModelViewer
              alt={t("demoTitle.media.modelViewer")}
              autoRotate={false}
              format="glb"
              src="/media/paper-torus.glb"
            />
          </div>
        </div>
      </div>
    </DemoCard>
  );

  return <DemoDoc data={modelViewerDocData} examples={modelViewerDocExamples} playground={playground} />;
}
