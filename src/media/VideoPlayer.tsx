import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "../styles/index.ts";

export interface VideoPlayerProps {
  src: string;
  /** Poster frame (family hairline frame regardless) */
  poster?: string;
  /** Accessible label */
  label: string;
  className?: string;
}

/** The family video player: the hairline frame plus a centered gold
 *  play/pause knob overlay — one control language with the audio player.
 *  Native controls stay available (double-duty for seeking). */
export function VideoPlayer({ src, poster, label, className }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("ended", onPause);
    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    video.removeEventListener("ended", onPause);
    };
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

  return (
    <div className={cn("group relative my-3 overflow-hidden rounded-xl border border-line bg-surface-2", className)}>
      <video className="aspect-video w-full" poster={poster} preload="metadata" ref={videoRef} src={src}>
        <track kind="captions" />
      </video>
      <button
        aria-label={playing ? "Pause" : "Play"}
        aria-pressed={playing}
        className="absolute inset-0 grid place-items-center bg-transparent"
        onClick={toggle}
        type="button"
      >
        <span
          className={cn(
            "grid size-14 place-items-center rounded-full bg-accent-strong/90 text-accent-contrast shadow-pop transition-all group-hover:bg-accent-strong",
            playing && "opacity-0 group-hover:opacity-100",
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
  );
}
