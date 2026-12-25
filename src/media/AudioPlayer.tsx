import { Pause, Play } from "lucide-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";

import { useZjT } from "../i18n/index.ts";
import { formatClock } from "../lib/format.ts";
import { cn, PRESS } from "../styles/index.ts";

export interface AudioPlayerProps {
  src: string;
  /** Track title (announced + shown beside the controls) */
  title: string;
  className?: string;
}

/** The family audio player on a theme-following paper/ivory bar (`bg-surface`
 *  + `border-line`, `rounded-card`): the gold ink play/pause stamp with
 *  `PRESS` physics, `.zj-range` progress track (`--range-progress`) and mono
 *  `tabular-nums` ink-2 readouts — reads naturally on light, dark and OLED. */
export function AudioPlayer({ src, title, className }: AudioPlayerProps) {
  const t = useZjT();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setTime(audio.currentTime);
    const onMeta = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const onEnd = () => setPlaying(false);
    const onPause = () => setPlaying(false);
    const onPlay = () => setPlaying(true);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("durationchange", onMeta);
    audio.addEventListener("ended", onEnd);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("play", onPlay);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("durationchange", onMeta);
      audio.removeEventListener("ended", onEnd);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("play", onPlay);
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
      setTime(seconds);
    }
  };

  const toggleLabel = playing ? t("pause") : t("play");
  const progress = duration > 0 ? Math.min(100, Math.max(0, (time / duration) * 100)) : 0;

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-card border border-line bg-surface p-2.5 text-ink shadow-card",
        className,
      )}
    >
      <button
        aria-label={toggleLabel}
        aria-pressed={playing}
        className={cn(
          "inline-grid size-9 shrink-0 place-items-center rounded-full bg-accent-strong text-accent-contrast shadow-card hover:bg-accent-strong-hover",
          PRESS,
        )}
        onClick={toggle}
        title={toggleLabel}
        type="button"
      >
        {playing ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
      </button>
      <div className="min-w-0 flex-1">
        <div className="truncate text-control font-medium text-ink">{title}</div>
        <div className="flex items-center gap-2">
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
          <span className="shrink-0 font-mono text-xs tabular-nums text-ink-2">
            {formatClock(time)} / {formatClock(duration)}
          </span>
        </div>
      </div>
      <audio preload="metadata" ref={audioRef} src={src}>
        <track kind="captions" />
      </audio>
    </div>
  );
}
