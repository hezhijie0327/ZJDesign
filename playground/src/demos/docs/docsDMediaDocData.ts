// Pure serializable DemoDoc data for the 9 component-role routes in media.tsx.
// media/image-reveal is a navRole=skill guide and intentionally excluded.
// Type-only imports only; Node-importable and JSON-serializable.

import type { DemoDocData } from "../../workbench/demoDocTypes.ts";

export const audioPlayerDocData: DemoDocData = {
  componentName: "AudioPlayer",
  routeKey: "media/audio",
  sourcePath: "src/media/AudioPlayer.tsx",
  importFrom: "@hezhijie0327/zjdesign/media",
  overview: {
    whenToUseKey: "demo.docsD.audio.when",
    variantGuide: [
      { label: "title bar (default)", noteKey: "demo.docsD.audio.varDefault" },
      { label: "compact", noteKey: "demo.docsD.audio.varCompact" },
      { label: "autoPlay", noteKey: "demo.docsD.audio.varAutoPlay" },
    ],
  },
  api: {
    props: [
      { name: "src", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.audio.propSrc" },
      { name: "title", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.audio.propTitle" },
      { name: "autoPlay", type: "boolean", defaultValue: "false", noteKey: "demo.docsD.audio.propAutoPlay" },
      { name: "compact", type: "boolean", defaultValue: "false", noteKey: "demo.docsD.audio.propCompact" },
      { name: "onError", type: "() => void", defaultValue: "undefined", noteKey: "demo.docsD.audio.propOnError" },
    ],
    inheritanceKeys: ["demo.docsD.audio.inhStandalone"],
  },
  behavior: [
    "demo.docsD.audio.behEvents",
    "demo.docsD.audio.behSeek",
    "demo.docsD.audio.behPlayCatch",
    "demo.docsD.audio.matNote",
  ],
  related: [
    { route: "media/video", label: "VideoPlayer", noteKey: "demo.docsD.audio.relVideo" },
    { route: "media/embed", label: "MediaEmbed", noteKey: "demo.docsD.audio.relEmbed" },
    { route: "media/monitor-frame", label: "MonitorFrame", noteKey: "demo.docsD.audio.relMonitor" },
    { route: "controls/slider", label: "Slider", noteKey: "demo.docsD.audio.relSlider" },
  ],
};

export const videoPlayerDocData: DemoDocData = {
  componentName: "VideoPlayer",
  routeKey: "media/video",
  sourcePath: "src/media/VideoPlayer.tsx",
  importFrom: "@hezhijie0327/zjdesign/media",
  overview: {
    whenToUseKey: "demo.docsD.video.when",
    variantGuide: [
      { label: "poster frame", noteKey: "demo.docsD.video.varPoster" },
      { label: "center play disc", noteKey: "demo.docsD.video.varCenterDisc" },
      { label: "fullscreen toggle", noteKey: "demo.docsD.video.varFullscreen" },
    ],
  },
  api: {
    props: [
      { name: "src", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.video.propSrc" },
      { name: "label", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.video.propLabel" },
      { name: "poster", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.video.propPoster" },
      { name: "onError", type: "() => void", defaultValue: "undefined", noteKey: "demo.docsD.video.propOnError" },
    ],
    inheritanceKeys: ["demo.docsD.video.inhStandalone"],
  },
  behavior: ["demo.docsD.video.behControls", "demo.docsD.video.behFsModes", "demo.docsD.video.behPseudoEscape"],
  materials: {
    summaryKey: "demo.docsD.video.matSummary",
    items: [
      { label: "concentric radius", noteKey: "demo.docsD.video.matConcentric" },
      { label: "TILE_CENTER_ACTION disc", noteKey: "demo.docsD.video.varCenterDisc" },
    ],
    fragments: ["TILE_CENTER_ACTION"],
    fragmentsNoteKey: "demo.docsD.video.matFrag",
  },
  related: [
    { route: "media/audio", label: "AudioPlayer", noteKey: "demo.docsD.video.relAudio" },
    { route: "media/embed", label: "MediaEmbed", noteKey: "demo.docsD.video.relEmbed" },
    { route: "media/monitor-frame", label: "MonitorFrame", noteKey: "demo.docsD.video.relMonitor" },
    { route: "feedback/icon", label: "Icon", noteKey: "demo.docsD.video.relFullscreenIcon" },
  ],
};

export const monitorFrameDocData: DemoDocData = {
  componentName: "MonitorFrame",
  routeKey: "media/monitor-frame",
  sourcePath: "src/media/MonitorFrame.tsx",
  importFrom: "@hezhijie0327/zjdesign/media",
  overview: {
    whenToUseKey: "demo.docsD.monitor.when",
    variantGuide: [
      { label: "aspectRatio fit", noteKey: "demo.docsD.monitor.varFit" },
      { label: 'density="compact"', noteKey: "demo.docsD.monitor.varDensity" },
      { label: "immersive", noteKey: "demo.docsD.monitor.varImmersive" },
      { label: "fullscreen (visual)", noteKey: "demo.docsD.monitor.varFullscreen" },
      { label: "overlay pass-through", noteKey: "demo.docsD.monitor.varOverlay" },
    ],
  },
  api: {
    props: [
      {
        name: "aspectRatio",
        type: "number",
        defaultValue: "undefined",
        noteKey: "demo.docsD.monitor.propAspectRatio",
      },
      {
        name: "density",
        type: '"default" | "compact"',
        defaultValue: '"default"',
        noteKey: "demo.docsD.monitor.propDensity",
      },
      {
        name: "fullscreen",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsD.monitor.propFlags",
      },
      {
        name: "immersive",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsD.monitor.propFlags",
      },
      { name: "overlay", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.monitor.propOverlay" },
    ],
    types: [
      {
        name: "MobileSheetProps",
        definition:
          "{ open: boolean; onClose: () => void; label: string; title?: ReactNode; children: ReactNode; variant?: 'menu' | 'content'; showClose?: boolean; closeLabel?: string; container?: HTMLElement | null; className?: string }",
      },
    ],
    inheritanceKeys: [
      "demo.docsD.monitor.propSlots",
      "demo.docsD.monitor.inhTypesMobile",
      "demo.docsD.monitor.inhMobileSheet",
      "demo.docsD.monitor.inhStandalone",
    ],
  },
  behavior: ["demo.docsD.monitor.behFitResize", "demo.docsD.monitor.behSeams", "demo.docsD.monitor.behFitAttrs"],
  materials: {
    summaryKey: "demo.docsD.monitor.matSummary",
    items: [
      { label: "MONITOR_WELL pure black", noteKey: "demo.docsD.monitor.matWell" },
      { label: "MONITOR_BAR transparent seams", noteKey: "demo.docsD.monitor.behSeams" },
    ],
    fragments: ["MONITOR_FRAME", "MONITOR_BAR", "MONITOR_WELL"],
    fragmentsNoteKey: "demo.docsD.monitor.matFrag",
  },
  related: [
    { route: "media/video", label: "VideoPlayer", noteKey: "demo.docsD.monitor.relVideo" },
    { route: "virtual-input/touchpad", label: "Touchpad", noteKey: "demo.docsD.monitor.relTouchpad" },
    { route: "feedback/drawer", label: "Drawer", noteKey: "demo.docsD.monitor.relDrawer" },
    { route: "feedback/status-row", label: "Status rows", noteKey: "demo.docsD.monitor.relStatusChip" },
  ],
};

export const cameraPreviewDocData: DemoDocData = {
  componentName: "CameraPreview",
  routeKey: "media/camera",
  sourcePath: "src/media/CameraPreview.tsx",
  importFrom: "@hezhijie0327/zjdesign/media",
  overview: {
    whenToUseKey: "demo.docsD.camera.when",
    variantGuide: [
      { label: "consent-gated mount", noteKey: "demo.docsD.camera.varConsent" },
      { label: "constraints", noteKey: "demo.docsD.camera.varConstraints" },
      { label: "onStream handover", noteKey: "demo.docsD.camera.varStreamHandover" },
    ],
  },
  api: {
    props: [
      {
        name: "constraints",
        type: "MediaStreamConstraints",
        defaultValue: "undefined",
        noteKey: "demo.docsD.camera.propConstraints",
      },
      {
        name: "onStream",
        type: "(stream: MediaStream) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.camera.propOnStream",
      },
      {
        name: "onError",
        type: "(error: unknown) => void",
        defaultValue: "undefined",
        noteKey: "demo.docsD.camera.propOnError",
      },
    ],
    inheritanceKeys: ["demo.docsD.camera.inhStandalone"],
  },
  behavior: [
    "demo.docsD.camera.behLifecycle",
    "demo.docsD.camera.behVideoDom",
    "demo.docsD.camera.behMediaFailed",
    "demo.docsD.camera.matNote",
  ],
  related: [
    { route: "media/model-viewer", label: "ModelViewer", noteKey: "demo.docsD.camera.relModel" },
    { route: "virtual-input/touchpad", label: "Touchpad", noteKey: "demo.docsD.camera.relTouch" },
    { route: "media/monitor-frame", label: "MonitorFrame", noteKey: "demo.docsD.camera.relMonitor" },
    { route: "controls/switch", label: "Switch", noteKey: "demo.docsD.camera.relSwitch" },
  ],
};

export const mediaEmbedDocData: DemoDocData = {
  componentName: "MediaEmbed",
  routeKey: "media/embed",
  sourcePath: "src/media/MediaEmbed.tsx",
  importFrom: "@hezhijie0327/zjdesign/media",
  overview: {
    whenToUseKey: "demo.docsD.embed.when",
    variantGuide: [
      { label: "lazy (default true)", noteKey: "demo.docsD.embed.varLazy" },
      { label: "sandbox & permissions", noteKey: "demo.docsD.embed.varSandbox" },
      { label: "iframeClassName", noteKey: "demo.docsD.embed.varFrame" },
    ],
  },
  api: {
    props: [
      { name: "src", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.embed.propSrc" },
      { name: "title", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.embed.propTitle" },
      { name: "lazy", type: "boolean", defaultValue: "true", noteKey: "demo.docsD.embed.propLazy" },
      {
        name: "iframeClassName",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsD.embed.propIframeClass",
      },
    ],
    inheritanceKeys: ["demo.docsD.embed.inhStandalone"],
  },
  behavior: ["demo.docsD.embed.behReferrer", "demo.docsD.embed.behThirdParty", "demo.docsD.embed.matNote"],
  related: [
    { route: "media/video", label: "VideoPlayer", noteKey: "demo.docsD.embed.relVideo" },
    { route: "data/html-preview", label: "HtmlPreview", noteKey: "demo.docsD.embed.relHtmlPreview" },
    { route: "media/audio", label: "AudioPlayer", noteKey: "demo.docsD.embed.relAudio" },
    { route: "media/monitor-frame", label: "MonitorFrame", noteKey: "demo.docsD.embed.relMonitor" },
  ],
};

// FallbackImage alias route -> Image atom failure slot props (never import retired FallbackImage).
export const fallbackImageDocData: DemoDocData = {
  componentName: "Image",
  routeKey: "media/fallback-image",
  sourcePath: "src/atoms/Image/Image.tsx",
  importFrom: "@hezhijie0327/zjdesign",
  overview: {
    whenToUseKey: "demo.docsD.imgFail.when",
    variantGuide: [
      { label: "default failure tile", noteKey: "demo.docsD.imgFail.varDefaultFail" },
      { label: "fallback / caption", noteKey: "demo.docsD.imgFail.varCustomFail" },
      { label: "hideOnError", noteKey: "demo.docsD.imgFail.varHide" },
      { label: "fit / fade / eager", noteKey: "demo.docsD.imgFail.varFade" },
    ],
  },
  api: {
    props: [
      { name: "src", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.imgFail.propSrc" },
      { name: "fallback", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.imgFail.propFallback" },
      {
        name: "fallbackClassName",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsD.imgFail.propFallbackClass",
      },
      { name: "fit", type: '"cover" | "contain"', defaultValue: '"cover"', noteKey: "demo.docsD.imgFail.propFit" },
      { name: "caption", type: "boolean", defaultValue: "false", noteKey: "demo.docsD.imgFail.propCaption" },
      {
        name: "hideOnError",
        type: "boolean",
        defaultValue: "false",
        noteKey: "demo.docsD.imgFail.propHideOnError",
      },
      {
        name: "graceMs",
        type: "number",
        defaultValue: "undefined",
        noteKey: "demo.docsD.imgFail.propGrace",
      },
      { name: "eager", type: "boolean", defaultValue: "false", noteKey: "demo.docsD.imgFail.propEager" },
      {
        name: "loading",
        type: '"eager" | "lazy"',
        defaultValue: "undefined",
        noteKey: "demo.docsD.imgFail.propLoading",
      },
      { name: "fade", type: "boolean", defaultValue: "true", noteKey: "demo.docsD.imgFail.propFade" },
    ],
    inheritanceKeys: ["demo.docsD.imgFail.inhNative", "demo.docsD.imgFail.inhRef", "demo.docsD.imgFail.behDelegate"],
  },
  behavior: ["demo.docsD.imgFail.behAria", "demo.docsD.imgFail.behChained", "demo.docsD.imgFail.behFadeSlot"],
  materials: {
    summaryKey: "demo.docsD.imgFail.matNote",
    items: [{ label: "MEDIA_FAILED tile", noteKey: "demo.docsD.imgFail.matFragNote" }],
    fragments: ["MEDIA_FAILED"],
    fragmentsNoteKey: "demo.docsD.imgFail.matFragNote",
  },
  related: [
    { route: "media/failed-image", label: "FailedImage", noteKey: "demo.docsD.imgFail.relFailedImage" },
    { route: "media/progressive-image", label: "ProgressiveImage", noteKey: "demo.docsD.imgFail.relProgressive" },
    { route: "media/lightbox-direct", label: "Lightbox & LightboxViewer", noteKey: "demo.docsD.imgFail.relLightbox" },
    { route: "media/media-tile", label: "MediaTile", noteKey: "demo.docsD.imgFail.relImgMedia" },
  ],
};

export const progressiveImageDocData: DemoDocData = {
  componentName: "ProgressiveImage",
  routeKey: "media/progressive-image",
  sourcePath: "src/media/ProgressiveImage.tsx",
  importFrom: "@hezhijie0327/zjdesign/media",
  overview: {
    whenToUseKey: "demo.docsD.prog.when",
    variantGuide: [
      { label: "thumbnail -> full", noteKey: "demo.docsD.prog.varStaged" },
      { label: "equal / empty thumbnail", noteKey: "demo.docsD.prog.varSameOrEmpty" },
    ],
  },
  api: {
    props: [
      {
        name: "thumbnail",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsD.prog.propThumbnail",
      },
      { name: "full", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.prog.propFull" },
      { name: "alt", type: "string", defaultValue: '""', noteKey: "demo.docsD.prog.propAlt" },
      {
        name: "fallbackClassName",
        type: "string",
        defaultValue: "undefined",
        noteKey: "demo.docsD.prog.propFallbackClass",
      },
      { name: "delayMs", type: "number", defaultValue: "600", noteKey: "demo.docsD.prog.propDelay" },
      { name: "children", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.prog.propGlyph" },
    ],
    inheritanceKeys: ["demo.docsD.prog.inhStandalone"],
  },
  behavior: ["demo.docsD.prog.behCleanup", "demo.docsD.prog.behSyncSrc", "demo.docsD.prog.behSelect"],
  related: [
    { route: "media/fallback-image", label: "Image failure slot", noteKey: "demo.docsD.prog.relFallbackImage" },
    { route: "media/media-tile", label: "MediaTile", noteKey: "demo.docsD.prog.relMediaTile" },
    { route: "media/lightbox-direct", label: "Lightbox & LightboxViewer", noteKey: "demo.docsD.prog.relLightbox" },
    { route: "results/image-grid", label: "Image grid", noteKey: "demo.docsD.prog.relImageGrid" },
  ],
};

export const mediaTileDocData: DemoDocData = {
  componentName: "MediaTile",
  routeKey: "media/media-tile",
  sourcePath: "src/media/MediaTile.tsx",
  importFrom: "@hezhijie0327/zjdesign/media",
  overview: {
    whenToUseKey: "demo.docsD.tile.when",
    variantGuide: [
      { label: 'kind="image" (default)', noteKey: "demo.docsD.tile.varImage" },
      { label: 'kind="video"', noteKey: "demo.docsD.tile.varVideo" },
      { label: "badge override", noteKey: "demo.docsD.tile.varBadge" },
      { label: "selected", noteKey: "demo.docsD.tile.varSelected" },
    ],
  },
  api: {
    props: [
      { name: "src", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.tile.propSrc" },
      { name: "alt", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.tile.propAlt" },
      { name: "label", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.tile.propLabel" },
      { name: "onClick", type: "() => void", defaultValue: "undefined", noteKey: "demo.docsD.tile.propOnClick" },
      { name: "kind", type: '"image" | "video"', defaultValue: '"image"', noteKey: "demo.docsD.tile.propKind" },
      { name: "badge", type: "ReactNode", defaultValue: "undefined", noteKey: "demo.docsD.tile.varBadge" },
      { name: "selected", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsD.tile.varSelected" },
    ],
    inheritanceKeys: ["demo.docsD.tile.inhStandalone"],
  },
  behavior: ["demo.docsD.tile.behButtonA11y", "demo.docsD.tile.behSquare", "demo.docsD.tile.matNote"],
  related: [
    { route: "results/image-grid", label: "Image grid", noteKey: "demo.docsD.tile.relImageGrid" },
    { route: "media/lightbox-direct", label: "Lightbox & LightboxViewer", noteKey: "demo.docsD.tile.relLightbox" },
    { route: "media/progressive-image", label: "ProgressiveImage", noteKey: "demo.docsD.tile.relProgImage" },
    { route: "media/fallback-image", label: "Image failure slot", noteKey: "demo.docsD.tile.relFailedImg" },
  ],
};

export const modelViewerDocData: DemoDocData = {
  componentName: "ModelViewer",
  routeKey: "media/model-viewer",
  sourcePath: "src/media/ModelViewer.tsx",
  importFrom: "@hezhijie0327/zjdesign/media",
  overview: {
    whenToUseKey: "demo.docsD.model.when",
    variantGuide: [
      { label: "poster gate", noteKey: "demo.docsD.model.varPosterGate" },
      { label: "format loader", noteKey: "demo.docsD.model.varFormat" },
      { label: "autoRotate", noteKey: "demo.docsD.model.varRotate" },
      { label: "lightbox expand", noteKey: "demo.docsD.model.varLightbox" },
    ],
  },
  api: {
    props: [
      { name: "src", type: "string", defaultValue: "—", required: true, noteKey: "demo.docsD.model.propSrc" },
      {
        name: "format",
        type: "ModelFormat",
        typeDetail: '"glb" | "gltf" | "stl" | "obj"',
        defaultValue: "undefined",
        noteKey: "demo.docsD.model.propFormat",
      },
      { name: "alt", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.model.propAlt" },
      { name: "poster", type: "string", defaultValue: "undefined", noteKey: "demo.docsD.model.propPoster" },
      { name: "autoLoad", type: "boolean", defaultValue: "undefined", noteKey: "demo.docsD.model.propAutoLoad" },
      {
        name: "autoRotate",
        type: "boolean",
        defaultValue: "true",
        noteKey: "demo.docsD.model.propAutoRotate",
      },
      { name: "lightbox", type: "boolean", defaultValue: "true", noteKey: "demo.docsD.model.propLightbox" },
    ],
    types: [{ name: "ModelFormat", definition: '"glb" | "gltf" | "stl" | "obj"' }],
    inheritanceKeys: ["demo.docsD.model.inhStandalone"],
  },
  behavior: ["demo.docsD.model.behInView", "demo.docsD.model.behLoaderRetry", "demo.docsD.model.behAutoRotateMotion"],
  materials: {
    summaryKey: "demo.docsD.model.matSummary",
    items: [{ label: "GLASS floating toolbar", noteKey: "demo.docsD.model.matToolbar" }],
    fragments: ["GLASS"],
    fragmentsNoteKey: "demo.docsD.model.matFrag",
  },
  related: [
    { route: "markdown/block-islands", label: "Markdown blocks & islands", noteKey: "demo.docsD.model.relIslands" },
    { route: "media/lightbox-direct", label: "Lightbox & LightboxViewer", noteKey: "demo.docsD.model.relLightbox" },
    { route: "media/monitor-frame", label: "MonitorFrame", noteKey: "demo.docsD.model.relMonitor" },
    { route: "data/html-preview", label: "HtmlPreview", noteKey: "demo.docsD.model.relHtmlPreview" },
  ],
};
