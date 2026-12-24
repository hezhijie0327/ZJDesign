import { useEffect, useRef } from "react";

import { useZjT } from "../i18n/index.ts";
import { cn } from "../styles/index.ts";

export interface CameraPreviewProps {
  /** getUserMedia video constraints; defaults to the user-facing camera */
  constraints?: MediaStreamConstraints;
  /** Called when the stream is ready (the preview never owns the stream —
   *  pass it on if the caller needs frames) */
  onStream?: (stream: MediaStream) => void;
  /** Called when access fails (denied / no device / insecure context) */
  onError?: (error: unknown) => void;
  className?: string;
}

/** Family camera preview: mounts a muted, playsInline <video> fed by
 *  getUserMedia on a fixed-dark rounded-card media ground; tracks are
 *  released on unmount. Permission handling and device enumeration stay
 *  with the caller (see onError + onStream). */
export function CameraPreview({ constraints, onStream, onError, className }: CameraPreviewProps) {
  const t = useZjT();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !navigator.mediaDevices?.getUserMedia) {
      onError?.(new Error("getUserMedia unavailable"));
      return;
    }
    let stream: MediaStream | null = null;
    let cancelled = false;

    navigator.mediaDevices
      .getUserMedia(constraints ?? { video: { facingMode: "user" }, audio: false })
      .then((media) => {
        if (cancelled) {
          for (const track of media.getTracks()) track.stop();
          return;
        }
        stream = media;
        video.srcObject = media;
        void video.play().catch(() => {});
        onStream?.(media);
      })
      .catch((error) => {
        if (!cancelled) onError?.(error);
      });

    return () => {
      cancelled = true;
      for (const track of stream?.getTracks() ?? []) track.stop();
      video.srcObject = null;
    };
  }, [constraints, onError, onStream]);

  return (
    <video
      ref={videoRef}
      aria-label={t("camera.label")}
      autoPlay
      className={cn("aspect-video w-full rounded-card bg-black object-contain", className)}
      muted
      playsInline
    />
  );
}
