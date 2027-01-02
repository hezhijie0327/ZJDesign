import { Maximize2, Minimize2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "../atoms/Button/Button.tsx";
import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { MorphIcon } from "../elements/MorphIcon/MorphIcon.tsx";
import { Slider } from "../elements/Slider/Slider.tsx";
import { useMediaFullscreen } from "../hooks/useMediaFullscreen.ts";
import { useZjT } from "../i18n/context.tsx";
import { formatClock } from "../lib/format.ts";
import { MORPH_GLYPHS } from "../lib/morphGlyphs.ts";
import { cn } from "../styles/cn.ts";
import { TILE_CENTER_ACTION } from "../styles/fragments.ts";

export interface VideoPlayerProps {
  src: string;
  /** Poster frame (family hairline frame regardless) */
  poster?: string;
  /** Accessible label */
  label: string;
  className?: string;
  /** Source playback failure */
  onError?: () => void;
}

function safePlay(video: HTMLVideoElement): void {
  try {
    const promise = video.play();
    if (promise && typeof promise.catch === "function") {
      void promise.catch(() => {});
    }
  } catch {
    // autoplay blocked / jsdom — stays paused
  }
}

/** The family video player: a theme-following `bg-surface` paper frame
 *  (`border-line`) around the fixed-black video letterbox well (`bg-black` is
 *  only for the picture ground, also in fullscreen). Over-video play/pause
 *  keeps the fixed-dark scrim disc on `TILE_CENTER_ACTION` driven by the
 *  stage's group hover so the disc lights uniformly; the transport strip
 *  below is a solid recessed `bg-surface-2` paper bar with `Slider` seeking. */
export function VideoPlayer({ src, poster, label, className, onError }: VideoPlayerProps) {
  const t = useZjT();
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const { fullscreen, toggleFullscreen } = useMediaFullscreen(rootRef);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onTime = () => setTime(video.currentTime);
    const onMeta = () => setDuration(Number.isFinite(video.duration) ? video.duration : 0);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("ended", onPause);
    video.addEventListener("timeupdate", onTime);
    video.addEventListener("loadedmetadata", onMeta);
    video.addEventListener("durationchange", onMeta);
    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("ended", onPause);
      video.removeEventListener("timeupdate", onTime);
      video.removeEventListener("loadedmetadata", onMeta);
      video.removeEventListener("durationchange", onMeta);
    };
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      safePlay(video);
    } else {
      video.pause();
    }
  };

  const seek = (seconds: number) => {
    const video = videoRef.current;
    if (video && Number.isFinite(video.duration)) {
      video.currentTime = seconds;
      setTime(seconds);
    }
  };

  const maxTime = duration > 0 ? duration : 1;
  const fsLabel = fullscreen ? t("deck.exitFullscreen") : t("deck.fullscreen");

  return (
    <div
      className={cn(
        "relative my-3 overflow-hidden rounded-card border border-line bg-surface p-1.5 shadow-card",
        fullscreen && "fixed inset-0 z-100 my-0 flex flex-col rounded-none border-0 bg-surface p-0",
        className,
      )}
      ref={rootRef}
    >
      <div
        className={cn(
          "group/stage relative overflow-hidden rounded-[calc(var(--radius-card)-0.375rem)] bg-black",
          fullscreen && "flex min-h-0 flex-1 items-center justify-center",
        )}
      >
        <video
          className={cn(
            "aspect-video w-full rounded-[calc(var(--radius-card)-0.375rem)] bg-black object-contain",
            fullscreen && "max-h-full",
          )}
          onError={onError}
          poster={poster}
          preload="metadata"
          ref={videoRef}
          src={src}
        >
          <track kind="captions" />
        </video>
        <Button
          aria-label={label}
          aria-pressed={playing}
          className="absolute inset-0 grid place-items-center bg-transparent"
          onClick={toggle}
          title={playing ? t("pause") : t("play")}
          variant="bare"
        >
          <span
            className={cn(
              TILE_CENTER_ACTION,
              "shadow-glass group-hover/stage:bg-accent-strong group-hover/stage:text-accent-contrast",
              playing && "opacity-0 group-hover/stage:opacity-100 group-focus-within/stage:opacity-100",
            )}
          >
            <MorphIcon className="size-6" icon={playing ? MORPH_GLYPHS.pause : MORPH_GLYPHS.play} />
          </span>
        </Button>
      </div>

      <div className="mt-1.5 flex shrink-0 items-center gap-2 rounded-field border border-line bg-surface-2 px-2.5 py-1 text-ink">
        <Slider
          className="min-w-0 flex-1 gap-0"
          label={t("audio.seek")}
          max={maxTime}
          min={0}
          onChange={seek}
          step={0.1}
          value={Math.min(time, maxTime)}
        />
        <span className="shrink-0 font-mono text-xs tabular-nums text-ink-2">
          {formatClock(time)} / {formatClock(duration)}
        </span>
        <IconButton label={fsLabel} onClick={toggleFullscreen} size="sm" className="size-8 shrink-0">
          {fullscreen ? (
            <Minimize2 aria-hidden="true" className="size-3.5" />
          ) : (
            <Maximize2 aria-hidden="true" className="size-3.5" />
          )}
        </IconButton>
      </div>
    </div>
  );
}
