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
 *  throwaway URL). When the host mounts behind an exit-presence wrapper
 *  (Modal/Drawer useExitPresence renders portal children one effect later on
 *  open=false→true), waits for the <svg> via MutationObserver instead of
 *  composing an empty qrSvg — zero timers, starts immediately when present. */

/** Serialize a <QRCode> SVG for rasterization inside a standalone data:image/svg+xml
 *  document. External SVG images cannot read CSS custom properties or `currentColor`,
 *  so inline resolved fill/stroke ONLY for attributes that use them (explicit hex/rgb
 *  attributes stay byte-identical, and jsdom never overwrites them with default black). */
function serializeQrSvgForCanvas(svg: SVGSVGElement): string {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  const sources = [svg, ...Array.from(svg.querySelectorAll("*"))];
  const targets = [clone, ...Array.from(clone.querySelectorAll("*"))];
  for (let i = 0; i < sources.length; i++) {
    const source = sources[i];
    const target = targets[i];
    if (!source || !(target instanceof Element)) continue;
    const computed = window.getComputedStyle(source);
    const fillAttr = source.getAttribute("fill");
    if (fillAttr && (fillAttr.includes("var(") || fillAttr.includes("currentColor"))) {
      target.setAttribute("fill", computed.fill || fillAttr);
    }
    const strokeAttr = source.getAttribute("stroke");
    if (strokeAttr && (strokeAttr.includes("var(") || strokeAttr.includes("currentColor"))) {
      target.setAttribute("stroke", computed.stroke || strokeAttr);
    }
  }
  return new XMLSerializer().serializeToString(clone);
}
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
    let started = false;
    let observer: MutationObserver | null = null;
    revokeCurrent();
    setCardUrl(null);
    setCardBlob(null);
    setCardMaking(true);

    const runCompose = (svg: SVGSVGElement) => {
      if (started || cancelled) return;
      started = true;
      observer?.disconnect();
      observer = null;
      const qrSvg = serializeQrSvgForCanvas(svg);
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
    };
    const tryStart = () => {
      const svg = qrBoxRef.current?.querySelector("svg");
      if (!svg) return false;
      runCompose(svg as SVGSVGElement);
      return true;
    };

    if (!tryStart() && typeof MutationObserver !== "undefined") {
      observer = new MutationObserver(() => {
        tryStart();
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      revokeCurrent();
    };
  }, [open, compose]);

  return { cardUrl, cardBlob, cardMaking, qrBoxRef };
}
