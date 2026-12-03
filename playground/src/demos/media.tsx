import { Button, Switch } from "@hezhijie0327/zjdesign";
import {
  AudioPlayer,
  CameraPreview,
  FallbackImage,
  MediaEmbed,
  MediaTile,
  mountImageReveal,
  ProgressiveImage,
  VideoPlayer,
} from "@hezhijie0327/zjdesign/media";
import { cn, MEDIA_FAILED } from "@hezhijie0327/zjdesign/styles";
import { Camera, ImageOff } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

export function AudioPlayerDemo() {
  return (
    <DemoCard>
      <AudioPlayer src="/media/t-rex-roar.opus" title="T-Rex roar (demo)" />
    </DemoCard>
  );
}

export function VideoPlayerDemo() {
  return (
    <DemoCard>
      <VideoPlayer label="Demo video" src="/media/flower.mp4" />
    </DemoCard>
  );
}

export function CameraPreviewDemo() {
  const { t } = useT();
  const [state, setState] = useState<"idle" | "live" | "failed">("idle");
  return (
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
}

export function MediaEmbedDemo() {
  return (
    <DemoCard>
      <MediaEmbed src="/media/embed-demo.html" title="Embed demo" />
    </DemoCard>
  );
}

export function FallbackImageDemo() {
  const [broken, setBroken] = useState(false);
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow>
          <div className="flex flex-wrap items-center gap-6">
            <FallbackImage
              alt="Demo cover"
              className="h-32 w-56 rounded-xl border border-line object-cover"
              fallbackClassName="h-32 w-56 rounded-xl border border-line"
              src={broken ? "/media/missing-cover.webp" : "/media/paper-photo.webp"}
            />
            <FallbackImage
              alt="Demo avatar"
              className="size-16 rounded-full object-cover ring-1 ring-line"
              fallbackClassName="size-16 rounded-full ring-1 ring-line"
              src="/media/missing-avatar.webp"
            />
          </div>
        </DemoRow>
        <DemoRow>
          <Switch checked={broken} label="Break the cover source" onChange={setBroken} />
        </DemoRow>
        <p className="text-xs text-ink-3">
          A broken source swaps to the family failed tile with the same slot classes — the layout never shifts.
        </p>
      </div>
    </DemoCard>
  );
}

export function ProgressiveImageDemo() {
  const [staged, setStaged] = useState(true);
  return (
    <DemoCard>
      <div className="space-y-4">
        <DemoRow>
          <ProgressiveImage
            alt="Demo two-stage image"
            className="h-40 w-64 rounded-xl border border-line object-cover"
            fallbackClassName="h-40 w-64 rounded-xl border border-line"
            full="/media/paper-photo.webp"
            thumbnail={staged ? "/icons/icon-192.png" : "/media/paper-photo.webp"}
          />
        </DemoRow>
        <DemoRow>
          <Switch checked={staged} label="Thumbnail to full swap" onChange={setStaged} />
        </DemoRow>
        <p className="text-xs text-ink-3">
          With the swap on, the thumbnail paints instantly and the full photo decodes off-DOM after a beat; equal
          sources keep the placeholder.
        </p>
      </div>
    </DemoCard>
  );
}

export function MediaTileDemo() {
  const [picked, setPicked] = useState<string[]>(["tile-b"]);
  const toggle = (id: string) =>
    setPicked((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));
  const tiles = [
    { id: "tile-a", kind: "image" as const, src: "/media/paper-photo.webp" },
    { id: "tile-b", kind: "image" as const, src: "/media/paper-photo.webp" },
    { id: "tile-c", kind: "video" as const, src: "/media/paper-photo.webp" },
    { id: "tile-d", kind: "image" as const, src: "/media/dead-tile.jpg" },
  ];
  return (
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
      <p className="mt-3 text-xs text-ink-3">
        The review/picker wall cell: the failed tile keeps its square, videos carry the film mark, the ring is the
        selection. Picked: {picked.length}
      </p>
    </DemoCard>
  );
}

export function ImageRevealDemo() {
  const hostRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) {
      return;
    }
    return mountImageReveal(host, "Reveal raw image");
  }, []);
  return (
    <DemoCard>
      <div className="space-y-3" ref={hostRef}>
        <p className="text-xs text-ink-3">
          Switch to the dark or black tier, then hover the figure — the reveal chip re-dispatches the image's own click,
          which the lightbox shows raw and undimmed.
        </p>
        <figure className="photo-frame w-44">
          <img alt="Demo reveal" className="cursor-zoom-in" height={220} src="/media/paper-photo.webp" width={320} />
          <figcaption className="mt-2 text-center font-serif text-xs text-ink-2">moments · 02</figcaption>
        </figure>
      </div>
    </DemoCard>
  );
}
