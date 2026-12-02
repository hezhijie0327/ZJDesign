import { Button } from "@hezhijie0327/zjdesign";
import { AudioPlayer, CameraPreview, MediaEmbed, VideoPlayer } from "@hezhijie0327/zjdesign/media";
import { cn, MEDIA_FAILED } from "@hezhijie0327/zjdesign/styles";
import { Camera, ImageOff } from "lucide-react";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard } from "./shared.tsx";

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
