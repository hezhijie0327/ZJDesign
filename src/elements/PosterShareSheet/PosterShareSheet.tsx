// PosterShareSheet: a rich poster share modal pairing a composed PNG poster
// preview (fixed aspect-ratio frame -> zero layout shift while rendering)
// with a live face-to-face QR tile, an optional caller summary slot above the
// QR, and the family share affordances: save PNG, copy link, native link
// share, and native PNG-file share (where navigator.canShare files works).
// Copy all arrives via `labels`; package never hardcodes a display language.

import { Check, Copy, Download, Send, Share } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { useCopy } from "../../hooks/index.ts";
import { BTN_OUTLINE, BTN_PRIMARY, cn, EYEBROW } from "../../styles/index.ts";
import { Modal } from "../Modal/index.ts";
import { QRCode } from "../QRCode/index.ts";
import { QR_BG, QR_INK } from "../ShareSheet/shareCard.ts";

export interface PosterShareSheetLabels {
  /** Accessible dialog name and visible heading */
  title: string;
  /** Optional mono eyebrow above the heading */
  eyebrow?: string;
  hint: string;
  saveCard: string;
  copyLink: string;
  copied: string;
  systemShare: string;
  cardMaking: string;
  cardAlt: string;
  /** Caption under the live QR tile (outside the fixed white box) */
  qrHint?: string;
  /** Native PNG-file share button label (button only appears when the
   *  platform can share image files AND this label is provided) */
  sendImage?: string;
}

export interface PosterShareSheetProps {
  open: boolean;
  onClose: () => void;
  /** Absolute URL encoded in the QR and copied/shared as a link */
  href: string;
  /** Composes the poster PNG from the QR <svg>'s serialized markup. The host
   *  MUST memoize it (useCallback) — identity changes re-compose. */
  compose: (qrSvg: string) => Promise<Blob>;
  /** CSS aspect-ratio of the poster (e.g. POLAROID_POSTER_ASPECT) locking the
   *  preview frame before and after the blob arrives */
  aspectRatio: string;
  /** Download filename (default "share-card.png") */
  fileName?: string;
  shareTitle?: string;
  shareText?: string;
  /** Optional summary block rendered above the live QR */
  summary?: ReactNode;
  labels: PosterShareSheetLabels;
}

export function PosterShareSheet({
  aspectRatio,
  compose,
  fileName = "share-card.png",
  href,
  labels,
  onClose,
  open,
  shareText,
  shareTitle,
  summary,
}: PosterShareSheetProps) {
  const { copied, copy: copyHref } = useCopy(2000);
  const [canShare, setCanShare] = useState(false);
  const [canShareFile, setCanShareFile] = useState(false);
  const [cardUrl, setCardUrl] = useState<string | null>(null);
  const [cardBlob, setCardBlob] = useState<Blob | null>(null);
  const qrBoxRef = useRef<HTMLDivElement>(null);
  const cardUrlRef = useRef<string | null>(null);

  // Capability probes after mount only: SSR and hydration first frame agree.
  useEffect(() => {
    setCanShare(typeof navigator.share === "function");
    try {
      const probe = new File([new Blob(["x"], { type: "image/png" })], "probe.png");
      setCanShareFile(typeof navigator.canShare === "function" && navigator.canShare({ files: [probe] }));
    } catch {
      setCanShareFile(false);
    }
  }, []);

  // Compose after commit so the QR <svg> is in the DOM; clear the previous
  // poster immediately so a different href never flashes an old card, and
  // revoke blob URLs on replacement and on unmount.
  useEffect(() => {
    if (!open || !href) {
      return;
    }
    let cancelled = false;
    setCardUrl(null);
    const timer = window.setTimeout(() => {
      const svg = qrBoxRef.current?.querySelector("svg");
      const qrSvg = svg ? new XMLSerializer().serializeToString(svg) : "";
      void compose(qrSvg)
        .then((blob) => {
          if (cancelled) {
            return;
          }
          const nextUrl = URL.createObjectURL(blob);
          if (cardUrlRef.current) {
            URL.revokeObjectURL(cardUrlRef.current);
          }
          cardUrlRef.current = nextUrl;
          setCardUrl(nextUrl);
          setCardBlob(blob);
        })
        .catch(() => {});
    }, 60);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [open, href, compose]);

  useEffect(
    () => () => {
      if (cardUrlRef.current) {
        URL.revokeObjectURL(cardUrlRef.current);
        cardUrlRef.current = null;
      }
    },
    [],
  );

  const shareLink = () => {
    void navigator.share({ text: shareText, title: shareTitle, url: href }).catch(() => {});
  };

  const shareImage = () => {
    if (!cardBlob) {
      return;
    }
    const file = new File([cardBlob], fileName, { type: "image/png" });
    if (typeof navigator.canShare === "function" && !navigator.canShare({ files: [file] })) {
      return;
    }
    void navigator.share({ files: [file], text: shareText, title: shareTitle }).catch(() => {});
  };

  return (
    <Modal className="max-w-3xl" label={labels.title} onClose={onClose} open={open} showClose>
      <div className="p-5 sm:p-7">
        <div className="px-6 text-center">
          {labels.eyebrow ? <p className={EYEBROW}>{labels.eyebrow}</p> : null}
          <h2
            className={cn(
              "font-serif text-xl font-semibold tracking-editorial text-ink sm:text-2xl",
              labels.eyebrow && "mt-2",
            )}
          >
            {labels.title}
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink-2">{labels.hint}</p>
        </div>

        <div className="mt-6 grid items-start gap-6 sm:grid-cols-2 sm:gap-7">
          {/* Poster preview sits after the actions on mobile (actions stay
              above the fold) and on the left from sm upward */}
          <div className="relative order-2 mx-auto w-full max-w-[16rem] sm:order-1 sm:max-w-none">
            <div className="rounded-card border border-line bg-paper p-2.5 shadow-card">
              <div
                className="w-full overflow-hidden rounded-[calc(var(--radius-card)-0.75rem)] bg-surface-2"
                style={{ aspectRatio }}
              >
                {cardUrl ? (
                  <img alt={labels.cardAlt} className="size-full object-contain" src={cardUrl} />
                ) : (
                  <div className="flex size-full items-center justify-center px-4 text-center text-xs text-ink-3 animate-pulse">
                    {labels.cardMaking}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="order-1 space-y-4 sm:order-2">
            {summary}

            {/* Live face-to-face QR: caption sits on token paper outside the
                fixed white code box so dark mode keeps text AA legible */}
            <div className="rounded-card border border-line bg-surface p-4 text-center">
              <div className="mx-auto w-fit rounded-md bg-white p-2 shadow-card" ref={qrBoxRef}>
                <QRCode bg={QR_BG} color={QR_INK} margin={1} size={136} value={href} />
              </div>
              {labels.qrHint ? <p className="mt-2.5 text-xs font-medium text-ink-2">{labels.qrHint}</p> : null}
            </div>

            <div className="space-y-2.5">
              {cardUrl ? (
                <a className={cn(BTN_PRIMARY, "w-full justify-center")} download={fileName} href={cardUrl}>
                  <Download aria-hidden="true" className="size-4" />
                  {labels.saveCard}
                </a>
              ) : (
                <button className={cn(BTN_PRIMARY, "w-full justify-center")} disabled type="button">
                  {labels.cardMaking}
                </button>
              )}

              <div className="flex flex-wrap gap-2">
                <button
                  className={cn(BTN_OUTLINE, "min-w-0 flex-1 justify-center px-3")}
                  onClick={() => {
                    void copyHref(href);
                  }}
                  type="button"
                >
                  {copied ? (
                    <Check aria-hidden="true" className="size-4 shrink-0 text-ok" />
                  ) : (
                    <Copy aria-hidden="true" className="size-4 shrink-0" />
                  )}
                  <span className="truncate">{copied ? labels.copied : labels.copyLink}</span>
                </button>
                {canShare ? (
                  <button
                    className={cn(BTN_OUTLINE, "min-w-0 flex-1 justify-center px-3")}
                    onClick={shareLink}
                    type="button"
                  >
                    <Share aria-hidden="true" className="size-4 shrink-0" />
                    <span className="truncate">{labels.systemShare}</span>
                  </button>
                ) : null}
              </div>

              {canShareFile && cardBlob && labels.sendImage ? (
                <button className={cn(BTN_OUTLINE, "w-full justify-center")} onClick={shareImage} type="button">
                  <Send aria-hidden="true" className="size-4" />
                  {labels.sendImage}
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
