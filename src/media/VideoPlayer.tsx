import { Maximize2, Minimize2, Pause, Play } from "lucide-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";

import { useZjT } from "../i18n/index.ts";
import { formatClock } from "../lib/format.ts";
import { cn, PRESS, TILE_ACTION_DARK, TILE_CENTER_ACTION } from "../styles/index.ts";

export interface VideoPlayerProps {
  src: string;
  /** Poster frame (family hairline frame regardless) */
  poster?: string;
  /** Accessible label */
  label: string;
  className?: string;
}

/** The family video player: fixed-dark media frame (`rounded-card`, 0.25rem
 *  concentric inner radius) with the over-media play/pause disc and a
 *  `bg-black/85 text-white` control bar carrying `.zj-range` seeking, mono
 *  `tabular-nums` time readouts and a `Maximize2`/`Minimize2` fullscreen
 *  toggle. */
export function VideoPlayer({ src, poster, label, className }: VideoPlayerProps) {
  const t = useZjT();
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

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

  useEffect(() => {
    const onFsChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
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

  const toggleFullscreen = () => {
    const root = rootRef.current;
    if (document.fullscreenElement) {
      setFullscreen(false);
      if (document.exitFullscreen) void document.exitFullscreen().catch(() => {});
      return;
    }
    if (fullscreen) {
      setFullscreen(false);
      return;
    }
    if (root?.requestFullscreen && document.fullscreenEnabled) {
      root.requestFullscreen().then(
        () => setFullscreen(true),
        () => setFullscreen(true),
      );
    } else {
      setFullscreen(true);
    }
  };

  const progress = duration > 0 ? Math.min(100, Math.max(0, (time / duration) * 100)) : 0;
  const fsLabel = fullscreen ? t("deck.exitFullscreen") : t("deck.fullscreen");

  return (
    <div
      className={cn(
        "group relative my-3 overflow-hidden rounded-card bg-black p-1 shadow-card",
        fullscreen && "fixed inset-0 z-100 my-0 flex flex-col rounded-none",
        className,
      )}
      ref={rootRef}
    >
      <div className={cn("relative", fullscreen && "flex min-h-0 flex-1 items-center justify-center")}>
        <video
          className={cn(
            "aspect-video w-full rounded-[calc(var(--radius-card)-0.25rem)] bg-black object-contain",
            fullscreen && "max-h-full",
          )}
          poster={poster}
          preload="metadata"
          ref={videoRef}
          src={src}
        >
          <track kind="captions" />
        </video>
        <button
          aria-label={label}
          aria-pressed={playing}
          className="absolute inset-0 grid place-items-center bg-transparent"
          onClick={toggle}
          title={playing ? t("pause") : t("play")}
          type="button"
        >
          <span
            className={cn(
              TILE_CENTER_ACTION,
              "shadow-glass",
              playing && "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100",
            )}
          >
            {playing ? (
              <Pause aria-hidden="true" className="size-6" />
            ) : (
              <Play aria-hidden="true" className="size-6 translate-x-0.5" />
            )}
          </span>
        </button>
      </div>

      <div className="mt-1 flex items-center gap-2 rounded-[calc(var(--radius-card)-0.25rem)] bg-black/85 px-2.5 py-1 text-white">
        <input
          aria-label={t("audio.seek")}
          className="zj-range min-w-0 flex-1"
          max={duration || 0}
          min={0}
          onChange={(event) => seek(Number(event.target.value))}
          step={0.1}
          style={{ "--range-progress": `${progress}%` } as CSSProperties}
          type="range"
          value={time}
        />
        <span className="shrink-0 font-mono text-xs tabular-nums text-white">
          {formatClock(time)} / {formatClock(duration)}
        </span>
        <button
          aria-label={fsLabel}
          className={cn(TILE_ACTION_DARK, PRESS, "size-7 shrink-0")}
          onClick={toggleFullscreen}
          title={fsLabel}
          type="button"
        >
          {fullscreen ? (
            <Minimize2 aria-hidden="true" className="size-3.5" />
          ) : (
            <Maximize2 aria-hidden="true" className="size-3.5" />
          )}
        </button>
      </div>
    </div>
  );
}
