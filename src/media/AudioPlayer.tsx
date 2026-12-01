import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "../styles/index.ts";

export interface AudioPlayerProps {
  src: string;
  /** Track title (announced + shown beside the controls) */
  title: string;
  className?: string;
}

function format(seconds: number): string {
  if (!Number.isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

/** The family audio player: a gold play/pause knob, the .zj-range progress
 *  track and mono time readouts — one control language with the sliders. */
export function AudioPlayer({ src, title, className }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setTime(audio.currentTime);
    const onMeta = () => setDuration(audio.duration);
    const onEnd = () => setPlaying(false);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("ended", onEnd);
    audio.addEventListener("pause", () => setPlaying(false));
    audio.addEventListener("play", () => setPlaying(true));
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("ended", onEnd);
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      void audio.play();
    } else {
      audio.pause();
    }
  };

  const seek = (seconds: number) => {
    const audio = audioRef.current;
    if (audio && Number.isFinite(audio.duration)) {
      audio.currentTime = seconds;
    }
  };

  return (
    <div
      className={cn("flex items-center gap-3 rounded-xl border border-line bg-surface p-2.5 shadow-card", className)}
    >
      <button
        aria-label={playing ? "Pause" : "Play"}
        aria-pressed={playing}
        className="inline-grid size-9 shrink-0 place-items-center rounded-full bg-accent-strong text-accent-contrast shadow-card transition-colors hover:bg-accent-strong-hover"
        onClick={toggle}
        title={playing ? "Pause" : "Play"}
        type="button"
      >
        {playing ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
      </button>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-medium text-ink">{title}</div>
        <div className="flex items-center gap-2">
          <input
            aria-label="Seek"
            className="zj-range min-w-0 flex-1"
            max={duration || 0}
            min={0}
            onChange={(event) => seek(Number(event.target.value))}
            step={0.1}
            type="range"
            value={time}
          />
          <span className="font-mono text-xs tabular-nums text-ink-3">
            {format(time)} / {format(duration)}
          </span>
        </div>
      </div>
      <audio preload="metadata" ref={audioRef} src={src}>
        <track kind="captions" />
      </audio>
    </div>
  );
}
