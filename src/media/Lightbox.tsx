import type { ReactNode } from "react";
import { useRef } from "react";
import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { MorphIcon } from "../elements/MorphIcon/MorphIcon.tsx";
import { useExitPresence } from "../hooks/useExitPresence.ts";
import { useZjT } from "../i18n/context.tsx";
import { MORPH_GLYPHS } from "../lib/morphGlyphs.ts";
import { LightboxDialogShell } from "./LightboxDialogShell.tsx";

export interface LightboxLabels {
  close?: string;
  zoomIn?: string;
  zoomOut?: string;
  prev?: string;
  next?: string;
  zoomReset?: string;
  download?: string;
  fullscreen?: string;
  exitFullscreen?: string;
}

export interface LightboxProps {
  open: boolean;
  onClose: () => void;
  /** Accessible label for the dialog */
  label: string;
  children: ReactNode;
  className?: string;
  /** Optional fullscreen toggle labels (default the catalog's fullscreen labels) */
  labels?: Pick<LightboxLabels, "exitFullscreen" | "fullscreen">;
}

/** The family lightbox shell: a native <dialog> over the physical --scrim
 *  backdrop (`z-100`; caller owns panel material). Esc and backdrop clicks
 *  request close; `useExitPresence(open)` keeps the dialog in the top layer
 *  through the token `animate-fade-out` opacity fade (`dur-fast`) before
 *  unmounting, and closes immediately when motion is disallowed. */
export function Lightbox({ open, onClose, label, children, className, labels }: LightboxProps) {
  const t = useZjT();
  const { render, closing } = useExitPresence(open);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const openRef = useRef(open);
  openRef.current = open;
  const closingRef = useRef(closing);
  closingRef.current = closing;
  const requestedRef = useRef(false);
  if (open) requestedRef.current = false;

  const fullscreenText = labels?.fullscreen ?? t("deck.fullscreen");
  const exitFullscreenText = labels?.exitFullscreen ?? t("deck.exitFullscreen");

  const requestClose = () => {
    if (!openRef.current || closingRef.current || requestedRef.current) return;
    requestedRef.current = true;
    onCloseRef.current();
  };

  if (!render) return null;

  return (
    <LightboxDialogShell
      className={className}
      closing={closing}
      label={label}
      onClose={requestClose}
      open={open}
      variant="stage"
    >
      {({ fullscreen, toggleFullscreen }) => (
        <>
          {children}
          <IconButton
            className="absolute end-2 top-2 z-10 size-8"
            label={fullscreen ? exitFullscreenText : fullscreenText}
            onClick={toggleFullscreen}
            variant="glass"
          >
            <MorphIcon
              className={fullscreen ? "size-4 lucide-minimize-2" : "size-4 lucide-maximize-2"}
              icon={fullscreen ? MORPH_GLYPHS.minimize2 : MORPH_GLYPHS.maximize2}
            />
          </IconButton>
        </>
      )}
    </LightboxDialogShell>
  );
}
