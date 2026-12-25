import { type RefObject, useEffect, useRef, useState } from "react";

export interface ComposedShareCardState {
  cardUrl: string | null;
  cardBlob: Blob | null;
  cardMaking: boolean;
  /** Attach to the hidden (or live) container holding the `<QRCode>` `<svg>` */
  qrBoxRef: RefObject<HTMLDivElement | null>;
}

/** Shared card-composition lifecycle for `ShareSheet` and `PosterShareSheet`:
 *  reads the synchronously rendered `QRCode` `<svg>` right after commit (no
 *  artificial 60/80 ms timers), calls `compose(qrSvg)` once per open/compose
 *  change, creates ONE preview object URL and guarantees `revokeObjectURL` on
 *  URL replacement, on modal close and on unmount. A stale promise resolving
 *  after cancel creates NO object URL at all (never create-then-revoke a
 *  throwaway URL). */
export function useComposedShareCard(open: boolean, compose: (qrSvg: string) => Promise<Blob>): ComposedShareCardState {
  const qrBoxRef = useRef<HTMLDivElement>(null);
  const [cardUrl, setCardUrl] = useState<string | null>(null);
  const [cardBlob, setCardBlob] = useState<Blob | null>(null);
  const [cardMaking, setCardMaking] = useState(false);
  const urlRef = useRef<string | null>(null);

  useEffect(() => {
    const revokeCurrent = () => {
      if (urlRef.current) {
        URL.revokeObjectURL(urlRef.current);
        urlRef.current = null;
      }
    };
    if (!open) {
      revokeCurrent();
      setCardUrl(null);
      setCardBlob(null);
      setCardMaking(false);
      return;
    }

    let cancelled = false;
    revokeCurrent();
    setCardUrl(null);
    setCardBlob(null);
    setCardMaking(true);

    const svg = qrBoxRef.current?.querySelector("svg");
    const qrSvg = svg ? new XMLSerializer().serializeToString(svg) : "";
    void compose(qrSvg)
      .then((blob) => {
        if (cancelled) return;
        const nextUrl = URL.createObjectURL(blob);
        revokeCurrent();
        urlRef.current = nextUrl;
        setCardBlob(blob);
        setCardUrl(nextUrl);
        setCardMaking(false);
      })
      .catch(() => {
        if (!cancelled) setCardMaking(false);
      });

    return () => {
      cancelled = true;
      revokeCurrent();
    };
  }, [open, compose]);

  return { cardUrl, cardBlob, cardMaking, qrBoxRef };
}
