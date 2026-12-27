// JSX scenario examples for the 9 component-role routes in media.tsx.
// Imported ONLY by playground/src/demos/media.tsx.
// Hardware/network-heavy paths stay behind explicit gates on initial mount:
// - CameraPreview example starts disabled (zero getUserMedia on mount).
// - ModelViewer examples use poster gate (zero WebGL/three on mount).
// - Image failure examples pass src="" (immediate failure state, zero broken network URLs).

import { Button, Image } from "@hezhijie0327/zjdesign";
import {
  AudioPlayer,
  CameraPreview,
  MediaEmbed,
  MediaTile,
  ModelViewer,
  MonitorFrame,
  ProgressiveImage,
  VideoPlayer,
} from "@hezhijie0327/zjdesign/media";
import { UserRound } from "lucide-react";
import { type ReactNode, useState } from "react";
import type { StringKey } from "../../lib/i18n/en.ts";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

function buildModule(importLines: string[], exportName: string, bodyLines: string[], jsxLines: string[]): string {
  return [
    ...importLines,
    "",
    `export function ${exportName}() {`,
    ...bodyLines.map((line) => `  ${line}`),
    "  return (",
    ...jsxLines.map((line) => `    ${line}`),
    "  );",
    "}",
    "",
  ].join("\n");
}

function docExample(
  id: string,
  filename: string,
  titleKey: StringKey,
  rationaleKey: StringKey,
  code: string,
  specimen: ReactNode,
): DemoDocExample {
  return { id, filename, titleKey, rationaleKey, code, specimen };
}

/* ── AudioPlayer (2) ───────────────────────────────────────────────────── */

const AUDIO_DEFAULT_CODE = buildModule(
  ['import { AudioPlayer } from "@hezhijie0327/zjdesign/media";'],
  "AudioPlayerDefaultBarExample",
  [],
  ['<AudioPlayer src="/media/t-rex-roar.opus" title="Forest ambience track" />'],
);

const AUDIO_COMPACT_CODE = buildModule(
  ['import { AudioPlayer } from "@hezhijie0327/zjdesign/media";'],
  "AudioPlayerCompactBarExample",
  [],
  ['<AudioPlayer compact src="/media/t-rex-roar.opus" title="Compact voice note" />'],
);

/* ── VideoPlayer (1) ───────────────────────────────────────────────────── */

const VIDEO_POSTER_CODE = buildModule(
  ['import { VideoPlayer } from "@hezhijie0327/zjdesign/media";'],
  "VideoPlayerPosterExample",
  [],
  [
    '<div className="w-full max-w-xl">',
    '<VideoPlayer className="my-0" label="Flower timelapse video" poster="/media/paper-photo.webp" src="/media/flower.mp4" />',
    "</div>",
  ],
);

/* ── MonitorFrame (2) ──────────────────────────────────────────────────── */

const MONITOR_COMPACT_CODE = buildModule(
  ['import { Button } from "@hezhijie0327/zjdesign";', 'import { MonitorFrame } from "@hezhijie0327/zjdesign/media";'],
  "MonitorCompactRailExample",
  [],
  [
    '<div className="flex h-64 w-full flex-col overflow-hidden rounded-card bg-bg ring-1 ring-line">',
    "<MonitorFrame",
    '  density="compact"',
    '  status={<span className="font-mono text-xs text-ink-2">HID ready</span>}',
    '  controls={<Button size="xs" variant="outline">Source</Button>}',
    ">",
    '<div className="grid size-full place-items-center bg-black font-mono text-xs text-white">Remote framebuffer</div>',
    "</MonitorFrame>",
    "</div>",
  ],
);

const MONITOR_FIT_CODE = buildModule(
  ['import { MonitorFrame } from "@hezhijie0327/zjdesign/media";'],
  "MonitorAspectFitExample",
  [],
  [
    '<div className="flex h-64 w-full flex-col overflow-hidden rounded-card bg-bg ring-1 ring-line">',
    "<MonitorFrame",
    "  aspectRatio={4 / 3}",
    '  density="compact"',
    '  status={<span className="font-mono text-xs text-ink-2">4:3 camera</span>}',
    ">",
    '<div className="grid size-full place-items-center bg-black font-mono text-xs text-white">4:3 well</div>',
    "</MonitorFrame>",
    "</div>",
  ],
);

/* ── CameraPreview (1 consent-gated example) ───────────────────────────── */

const CAMERA_GATE_CODE = buildModule(
  [
    'import { Button } from "@hezhijie0327/zjdesign";',
    'import { CameraPreview } from "@hezhijie0327/zjdesign/media";',
    'import { useState } from "react";',
  ],
  "CameraConsentGateExample",
  ["const [enabled, setEnabled] = useState(false);"],
  [
    '<div className="w-full space-y-3">',
    '<Button onClick={() => setEnabled((v) => !v)} size="sm" variant="outline">',
    '  {enabled ? "Turn off camera" : "Enable camera preview"}',
    "</Button>",
    "{enabled ? (",
    '  <CameraPreview className="aspect-video w-full rounded-lg" />',
    ") : (",
    '  <div className="grid aspect-video w-full place-items-center rounded-card bg-black font-mono text-xs text-white">Camera preview is off</div>',
    ")}",
    "</div>",
  ],
);

/* ── MediaEmbed (1 local iframe example) ───────────────────────────────── */

const EMBED_EAGER_CODE = buildModule(
  ['import { MediaEmbed } from "@hezhijie0327/zjdesign/media";'],
  "MediaEmbedEagerExample",
  [],
  [
    '<div className="w-full">',
    '<MediaEmbed iframeClassName="rounded-none" lazy={false} src="/media/embed-demo.html" title="Local interactive embed" />',
    "</div>",
  ],
);

/* ── Image failure slot (2 examples, zero broken network requests) ─────── */

const IMG_CUSTOM_FALLBACK_CODE = buildModule(
  ['import { Image } from "@hezhijie0327/zjdesign";', 'import { UserRound } from "lucide-react";'],
  "ImageCustomFallbackExample",
  [],
  [
    '<Image alt="Broken avatar profile" fallback={<UserRound aria-hidden="true" className="size-5" />} fallbackClassName="size-16 rounded-full border border-line" src="" />',
  ],
);

const IMG_CAPTION_HIDE_CODE = buildModule(
  ['import { Image } from "@hezhijie0327/zjdesign";'],
  "ImageCaptionHidePolicyExample",
  [],
  [
    '<div className="flex flex-wrap items-center gap-4">',
    '<Image alt="Missing cover artwork" caption fallbackClassName="h-28 w-40 rounded-xl border border-line" src="" />',
    '<Image alt="Hidden failure" fallbackClassName="h-28 w-28" hideOnError src="" />',
    "</div>",
  ],
);

/* ── ProgressiveImage (2) ──────────────────────────────────────────────── */

const PROG_STAGED_CODE = buildModule(
  ['import { ProgressiveImage } from "@hezhijie0327/zjdesign/media";'],
  "ProgressiveStagedSwapExample",
  [],
  [
    "<ProgressiveImage",
    '  alt="Two stage preview"',
    '  className="h-32 w-48 rounded-xl border border-line"',
    "  delayMs={200}",
    '  fallbackClassName="h-32 w-48 rounded-xl border border-line"',
    '  full="/media/paper-photo.webp"',
    '  thumbnail="/icons/icon-192.png"',
    "/>",
  ],
);

const PROG_EMPTY_CODE = buildModule(
  ['import { ProgressiveImage } from "@hezhijie0327/zjdesign/media";'],
  "ProgressiveEmptyThumbnailExample",
  [],
  [
    "<ProgressiveImage",
    '  alt="Missing thumbnail"',
    '  className="h-32 w-48 rounded-xl border border-line"',
    "  delayMs={200}",
    '  fallbackClassName="h-32 w-48 rounded-xl border border-line"',
    '  full="/media/paper-photo.webp"',
    '  thumbnail=""',
    "/>",
  ],
);

/* ── MediaTile (2) ─────────────────────────────────────────────────────── */

function MediaTilePickerSpecimen() {
  const [picked, setPicked] = useState<string[]>(["tile-b"]);
  const toggle = (id: string) =>
    setPicked((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));
  return (
    <div className="w-full space-y-3">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <MediaTile
          alt="First sample"
          label="Pick tile A"
          onClick={() => toggle("tile-a")}
          selected={picked.includes("tile-a")}
          src="/media/paper-photo.webp"
        />
        <MediaTile
          alt="Second sample"
          label="Pick tile B"
          onClick={() => toggle("tile-b")}
          selected={picked.includes("tile-b")}
          src="/media/paper-photo.webp"
        />
        <MediaTile
          alt="Video sample"
          kind="video"
          label="Pick video C"
          onClick={() => toggle("tile-c")}
          selected={picked.includes("tile-c")}
          src="/media/paper-photo.webp"
        />
        <MediaTile
          alt="HD video sample"
          badge={
            <span className="absolute right-2 bottom-2 rounded-xs bg-paper px-1 font-mono text-micro text-ink">HD</span>
          }
          kind="video"
          label="Pick video D"
          onClick={() => toggle("tile-d")}
          selected={picked.includes("tile-d")}
          src="/media/paper-photo.webp"
        />
      </div>
      <p className="font-mono text-xs text-ink-3">{picked.join(", ")}</p>
    </div>
  );
}

const TILE_PICKER_CODE = buildModule(
  ['import { MediaTile } from "@hezhijie0327/zjdesign/media";', 'import { useState } from "react";'],
  "MediaTilePickerExample",
  [
    'const [picked, setPicked] = useState<string[]>(["tile-b"]);',
    "const toggle = (id: string) => setPicked((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));",
  ],
  [
    '<div className="w-full space-y-3">',
    '<div className="grid grid-cols-2 gap-2 sm:grid-cols-4">',
    '  <MediaTile alt="First sample" label="Pick tile A" onClick={() => toggle("tile-a")} selected={picked.includes("tile-a")} src="/media/paper-photo.webp" />',
    '  <MediaTile alt="Second sample" label="Pick tile B" onClick={() => toggle("tile-b")} selected={picked.includes("tile-b")} src="/media/paper-photo.webp" />',
    '  <MediaTile alt="Video sample" kind="video" label="Pick video C" onClick={() => toggle("tile-c")} selected={picked.includes("tile-c")} src="/media/paper-photo.webp" />',
    '  <MediaTile alt="HD video sample" badge={<span className="absolute right-2 bottom-2 rounded-xs bg-paper px-1 font-mono text-micro text-ink">HD</span>} kind="video" label="Pick video D" onClick={() => toggle("tile-d")} selected={picked.includes("tile-d")} src="/media/paper-photo.webp" />',
    "</div>",
    '<p className="font-mono text-xs text-ink-3">{picked.join(", ")}</p>',
    "</div>",
  ],
);

const TILE_SELECTED_CODE = buildModule(
  ['import { MediaTile } from "@hezhijie0327/zjdesign/media";'],
  "MediaTileSelectedPropExample",
  [],
  [
    '<div className="grid w-full max-w-xs grid-cols-2 gap-3">',
    '<MediaTile alt="Explicit unselected" label="Explicit false tile" selected={false} src="/media/paper-photo.webp" />',
    '<MediaTile alt="Plain tile" label="No pressed state tile" src="/media/paper-photo.webp" />',
    "</div>",
  ],
);

/* ── ModelViewer (2 poster-gated examples, zero WebGL on mount) ────────── */

const MODEL_GLB_POSTER_CODE = buildModule(
  ['import { ModelViewer } from "@hezhijie0327/zjdesign/media";'],
  "ModelViewerGlbPosterExample",
  [],
  [
    '<ModelViewer alt="Paper torus 3D model" format="glb" poster="/media/paper-photo.webp" src="/media/paper-torus.glb" />',
  ],
);

const MODEL_STL_POSTER_CODE = buildModule(
  ['import { ModelViewer } from "@hezhijie0327/zjdesign/media";'],
  "ModelViewerExplicitFormatExample",
  [],
  [
    '<ModelViewer alt="Custom STL model" autoLoad={false} format="stl" lightbox={false} poster="/icons/icon-512.png" src="/media/extensionless-model" />',
  ],
);

export const audioPlayerDocExamples: readonly DemoDocExample[] = [
  docExample(
    "default-titled-bar",
    "AudioPlayerTrackBar.tsx",
    "demo.docsD.audio.exDefaultTitle",
    "demo.docsD.audio.exDefaultWhy",
    AUDIO_DEFAULT_CODE,
    <AudioPlayer src="/media/t-rex-roar.opus" title="Forest ambience track" />,
  ),
  docExample(
    "compact-inline-bar",
    "AudioPlayerCompactBar.tsx",
    "demo.docsD.audio.exCompactTitle",
    "demo.docsD.audio.exCompactWhy",
    AUDIO_COMPACT_CODE,
    <AudioPlayer compact src="/media/t-rex-roar.opus" title="Compact voice note" />,
  ),
];

export const videoPlayerDocExamples: readonly DemoDocExample[] = [
  docExample(
    "poster-and-play-label",
    "VideoPlayerPosterFrame.tsx",
    "demo.docsD.video.exPosterTitle",
    "demo.docsD.video.exPosterWhy",
    VIDEO_POSTER_CODE,
    <div className="w-full max-w-xl">
      <VideoPlayer
        className="my-0"
        label="Flower timelapse video"
        poster="/media/paper-photo.webp"
        src="/media/flower.mp4"
      />
    </div>,
  ),
];

export const monitorFrameDocExamples: readonly DemoDocExample[] = [
  docExample(
    "compact-density-bars",
    "MonitorFrameCompactBars.tsx",
    "demo.docsD.monitor.exCompactTitle",
    "demo.docsD.monitor.exCompactWhy",
    MONITOR_COMPACT_CODE,
    <div className="flex h-64 w-full flex-col overflow-hidden rounded-card bg-bg ring-1 ring-line">
      <MonitorFrame
        density="compact"
        status={<span className="font-mono text-xs text-ink-2">HID ready</span>}
        controls={
          <Button size="xs" variant="outline">
            Source
          </Button>
        }
      >
        <div className="grid size-full place-items-center bg-black font-mono text-xs text-white">
          Remote framebuffer
        </div>
      </MonitorFrame>
    </div>,
  ),
  docExample(
    "aspect-ratio-4-3-fit",
    "MonitorFrameAspectFit.tsx",
    "demo.docsD.monitor.exFitTitle",
    "demo.docsD.monitor.exFitWhy",
    MONITOR_FIT_CODE,
    <div className="flex h-64 w-full flex-col overflow-hidden rounded-card bg-bg ring-1 ring-line">
      <MonitorFrame
        aspectRatio={4 / 3}
        density="compact"
        status={<span className="font-mono text-xs text-ink-2">4:3 camera</span>}
      >
        <div className="grid size-full place-items-center bg-black font-mono text-xs text-white">4:3 well</div>
      </MonitorFrame>
    </div>,
  ),
];

export const cameraPreviewDocExamples: readonly DemoDocExample[] = [
  docExample(
    "consent-gated-camera",
    "CameraConsentGate.tsx",
    "demo.docsD.camera.exGateTitle",
    "demo.docsD.camera.exGateWhy",
    CAMERA_GATE_CODE,
    <CameraGateSpecimen />,
  ),
];

function CameraGateSpecimen() {
  const [enabled, setEnabled] = useState(false);
  return (
    <div className="w-full space-y-3">
      <Button onClick={() => setEnabled((v) => !v)} size="sm" variant="outline">
        {enabled ? "Turn off camera" : "Enable camera preview"}
      </Button>
      {enabled ? (
        <CameraPreview className="aspect-video w-full rounded-lg" />
      ) : (
        <div className="grid aspect-video w-full place-items-center rounded-card bg-black font-mono text-xs text-white">
          Camera preview is off
        </div>
      )}
    </div>
  );
}

export const mediaEmbedDocExamples: readonly DemoDocExample[] = [
  docExample(
    "eager-local-sandboxed-frame",
    "MediaEmbedLocalFrame.tsx",
    "demo.docsD.embed.exEagerTitle",
    "demo.docsD.embed.exEagerWhy",
    EMBED_EAGER_CODE,
    <div className="w-full">
      <MediaEmbed
        iframeClassName="rounded-none"
        lazy={false}
        src="/media/embed-demo.html"
        title="Local interactive embed"
      />
    </div>,
  ),
];

export const fallbackImageDocExamples: readonly DemoDocExample[] = [
  docExample(
    "custom-fallback-glyph",
    "ImageCustomFallbackSlot.tsx",
    "demo.docsD.imgFail.exCustomFailTitle",
    "demo.docsD.imgFail.exCustomFailWhy",
    IMG_CUSTOM_FALLBACK_CODE,
    <Image
      alt="Broken avatar profile"
      fallback={<UserRound aria-hidden="true" className="size-5" />}
      fallbackClassName="size-16 rounded-full border border-line"
      src=""
    />,
  ),
  docExample(
    "caption-vs-hide-on-error",
    "ImageCaptionOrHide.tsx",
    "demo.docsD.imgFail.exCaptionHideTitle",
    "demo.docsD.imgFail.exCaptionHideWhy",
    IMG_CAPTION_HIDE_CODE,
    <div className="flex flex-wrap items-center gap-4">
      <Image alt="Missing cover artwork" caption fallbackClassName="h-28 w-40 rounded-xl border border-line" src="" />
      <Image alt="Hidden failure" fallbackClassName="h-28 w-28" hideOnError src="" />
    </div>,
  ),
];

export const progressiveImageDocExamples: readonly DemoDocExample[] = [
  docExample(
    "two-stage-preload-swap",
    "ProgressiveImageStaged.tsx",
    "demo.docsD.prog.exStagedTitle",
    "demo.docsD.prog.exStagedWhy",
    PROG_STAGED_CODE,
    <ProgressiveImage
      alt="Two stage preview"
      className="h-32 w-48 rounded-xl border border-line"
      delayMs={200}
      fallbackClassName="h-32 w-48 rounded-xl border border-line"
      full="/media/paper-photo.webp"
      thumbnail="/icons/icon-192.png"
    />,
  ),
  docExample(
    "empty-thumbnail-fails-fast",
    "ProgressiveImageEmptyThumb.tsx",
    "demo.docsD.prog.exEmptyTitle",
    "demo.docsD.prog.exEmptyWhy",
    PROG_EMPTY_CODE,
    <ProgressiveImage
      alt="Missing thumbnail"
      className="h-32 w-48 rounded-xl border border-line"
      delayMs={200}
      fallbackClassName="h-32 w-48 rounded-xl border border-line"
      full="/media/paper-photo.webp"
      thumbnail=""
    />,
  ),
];

export const mediaTileDocExamples: readonly DemoDocExample[] = [
  docExample(
    "multi-select-picker",
    "MediaTilePickerGrid.tsx",
    "demo.docsD.tile.exPickerTitle",
    "demo.docsD.tile.exPickerWhy",
    TILE_PICKER_CODE,
    <MediaTilePickerSpecimen />,
  ),
  docExample(
    "selected-false-vs-omitted",
    "MediaTilePressedState.tsx",
    "demo.docsD.tile.exSelectedOmitTitle",
    "demo.docsD.tile.exSelectedOmitWhy",
    TILE_SELECTED_CODE,
    <div className="grid w-full max-w-xs grid-cols-2 gap-3">
      <MediaTile alt="Explicit unselected" label="Explicit false tile" selected={false} src="/media/paper-photo.webp" />
      <MediaTile alt="Plain tile" label="No pressed state tile" src="/media/paper-photo.webp" />
    </div>,
  ),
];

export const modelViewerDocExamples: readonly DemoDocExample[] = [
  docExample(
    "glb-poster-gate",
    "ModelViewerPosterGate.tsx",
    "demo.docsD.model.exPosterGlbTitle",
    "demo.docsD.model.exPosterGlbWhy",
    MODEL_GLB_POSTER_CODE,
    <ModelViewer
      alt="Paper torus 3D model"
      format="glb"
      poster="/media/paper-photo.webp"
      src="/media/paper-torus.glb"
    />,
  ),
  docExample(
    "explicit-format-auto-load-false",
    "ModelViewerStlFormatGate.tsx",
    "demo.docsD.model.exFormatGateTitle",
    "demo.docsD.model.exFormatGateWhy",
    MODEL_STL_POSTER_CODE,
    <ModelViewer
      alt="Custom STL model"
      autoLoad={false}
      format="stl"
      lightbox={false}
      poster="/icons/icon-512.png"
      src="/media/extensionless-model"
    />,
  ),
];
