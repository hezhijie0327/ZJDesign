import { useEffect, useRef, useState } from "react";

import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { MorphIcon } from "../elements/MorphIcon/MorphIcon.tsx";
import { Slider } from "../elements/Slider/Slider.tsx";
import { useZjT } from "../i18n/context.tsx";
import { formatClock } from "../lib/format.ts";
import { MORPH_GLYPHS } from "../lib/morphGlyphs.ts";
import { cn } from "../styles/cn.ts";

export interface AudioPlayerProps {
  src: string;
  /** Track title (announced + shown beside the controls) */
  title: string;
  className?: string;
  /** Source playback failure (callers fall back or close without a parallel <audio> state) */
  onError?: () => void;
  /** Start playback on mount (user-initiated openers) */
  autoPlay?: boolean;
  /** Hide the title line for tight inline/overlay bars (same bar material) */
  compact?: boolean;
}

function safePlay(audio: HTMLAudioElement): void {
  try {
    const promise = audio.play();
    if (promise && typeof promise.catch === "function") {
      void promise.catch(() => {});
    }
  } catch {
    // jsdom / autoplay policy rejection — playback simply stays paused
  }
}

/** The family audio player on a theme-following paper/ivory bar (`bg-surface`
 *  + `border-line`, `rounded-card`): the gold ink play/pause stamp and a
 *  family `Slider` seek track with mono tabular readouts — reads naturally
 *  on light, dark and OLED. */
export function AudioPlayer({ src, title, className, onError, autoPlay = false, compact = false }: AudioPlayerProps) {
  const t = useZjT();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const onErrorRef = useRef(onError);
  onErrorRef.current = onError;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setTime(audio.currentTime);
    const onMeta = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const onEnd = () => setPlaying(false);
    const onPause = () => setPlaying(false);
    const onPlay = () => setPlaying(true);
    const onErr = () => {
      setPlaying(false);
      onErrorRef.current?.();
    };
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("durationchange", onMeta);
    audio.addEventListener("ended", onEnd);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("error", onErr);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("durationchange", onMeta);
      audio.removeEventListener("ended", onEnd);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("error", onErr);
    };
  }, []);

  useEffect(() => {
    if (autoPlay && src && audioRef.current) {
      safePlay(audioRef.current);
    }
  }, [autoPlay, src]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      safePlay(audio);
    } else {
      audio.pause();
    }
  };

  const seek = (seconds: number) => {
    const audio = audioRef.current;
    if (audio && Number.isFinite(audio.duration)) {
      audio.currentTime = seconds;
      setTime(seconds);
    }
  };

  const toggleLabel = playing ? t("pause") : t("play");
  const maxTime = duration > 0 ? duration : 1;

  return (
    <div
      className={cn(
        "flex w-full items-center gap-3 rounded-card border border-line bg-surface p-2.5 text-ink shadow-card",
        className,
      )}
    >
      <IconButton label={toggleLabel} active={playing} className="size-9" onClick={toggle} variant="primary">
        <MorphIcon className="size-4" icon={playing ? MORPH_GLYPHS.pause : MORPH_GLYPHS.play} />
      </IconButton>
      <div className="min-w-0 flex-1">
        {compact ? null : <div className="truncate text-control font-medium text-ink">{title}</div>}
        <div className="flex min-w-0 items-center gap-2">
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
        </div>
      </div>
      <audio className="sr-only" preload="metadata" ref={audioRef} src={src}>
        <track kind="captions" />
      </audio>
    </div>
  );
}
