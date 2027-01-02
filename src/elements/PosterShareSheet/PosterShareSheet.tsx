// PosterShareSheet: a rich poster share modal pairing a composed PNG poster
// preview (fixed aspect-ratio frame -> zero layout shift while rendering)
// with a live face-to-face QR tile, an optional caller summary slot above the
// QR, and the family share affordances: save PNG, copy link, native link
// share, and native PNG-file share (where navigator.canShare files works).
// Copy all arrives via `labels`; package never hardcodes a display language.

import { Send } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { Image } from "../../atoms/Image/Image.tsx";
import { useCopy } from "../../hooks/useCopy.ts";
import { DownloadButton } from "../DownloadButton/DownloadButton.tsx";
import { Modal } from "../Modal/Modal.tsx";
import { QRCode, type QRCodeProps } from "../QRCode/QRCode.tsx";
import { CopyLinkButton, ShareSheetHeading, SystemShareButton } from "../ShareSheet/ShareActionButtons.tsx";
import { QR_BG, QR_INK } from "../ShareSheet/shareCard.ts";
import { useComposedShareCard } from "../ShareSheet/useComposedShareCard.ts";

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
  /** Optional QRCode style overrides (dotStyle, eyeStyle, icon, iconShape, etc.)
   *  shared by the live theme QR and the hidden poster source; value and size stay
   *  controlled, poster source keeps fixed print QR_BG / QR_INK, and iconBadgeBg
   *  defaults to each face's own bg so backing always matches its ground. */
  qrProps?: Partial<QRCodeProps>;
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
  qrProps,
  shareText,
  shareTitle,
  summary,
}: PosterShareSheetProps) {
  const { copied, copy: copyHref } = useCopy(2000);
  const [canShare, setCanShare] = useState(false);
  const [canShareFile, setCanShareFile] = useState(false);
  const { cardUrl, cardBlob, qrBoxRef } = useComposedShareCard(open, compose);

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
        <ShareSheetHeading eyebrow={labels.eyebrow} hint={labels.hint} title={labels.title} variant="wide" />

        <div className="mt-6 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 sm:gap-7">
          {/* Poster preview sits after the actions on mobile (actions stay
              above the fold) and on the left from sm upward */}
          <div className="relative order-2 mx-auto w-full max-w-[16rem] sm:order-1 sm:max-w-none">
            {/* p-3 (12px) outer + 0.75rem inner subtraction = exact concentric
                radius matching PolaroidCard */}
            <div className="rounded-card border border-line bg-paper p-3 shadow-card">
              <div
                className="w-full overflow-hidden rounded-[calc(var(--radius-card)-0.75rem)] bg-surface-2"
                style={{ aspectRatio }}
              >
                {cardUrl ? (
                  <Image
                    alt={labels.cardAlt}
                    className="size-full"
                    fallbackClassName="size-full"
                    fit="contain"
                    src={cardUrl}
                  />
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

            {/* Live face-to-face QR follows theme tokens on token paper (no stark white box in
                dark tiers); the poster PNG stays fixed cotton print stock and reads its own
                hidden fixed-hex QR source below (same split as ShareSheet). */}
            <div className="rounded-card border border-line bg-surface p-4 text-center">
              <div className="mx-auto w-fit rounded-md bg-paper p-2 shadow-card">
                <QRCode {...qrProps} size={136} value={href} />
              </div>
              {/* Hidden fixed-hex source for poster canvas composition (fixed cotton ground keeps
                  print posters scannable; .theme-light scopes accent icon vars to print-amber
                  instead of dark-page yellow; crosshairs stay pure QR_INK). */}
              <div aria-hidden="true" className="sr-only theme-light" ref={qrBoxRef}>
                <QRCode
                  {...qrProps}
                  alignmentColor={QR_INK}
                  bg={QR_BG}
                  color={QR_INK}
                  eyeColor={QR_INK}
                  size={136}
                  value={href}
                />
              </div>
              {labels.qrHint ? <p className="mt-2.5 text-xs font-medium text-ink-2">{labels.qrHint}</p> : null}
            </div>

            <div className="space-y-2.5">
              {cardUrl ? (
                <DownloadButton variant="primary" className="w-full justify-center" download={fileName} href={cardUrl}>
                  {labels.saveCard}
                </DownloadButton>
              ) : (
                <Button variant="primary" className="w-full justify-center" disabled type="button">
                  {labels.cardMaking}
                </Button>
              )}

              <div className="flex flex-wrap gap-2">
                <CopyLinkButton
                  className="min-w-0 flex-1 justify-center px-3"
                  copied={copied}
                  copiedLabel={labels.copied}
                  label={labels.copyLink}
                  onClick={() => {
                    void copyHref(href);
                  }}
                />
                {canShare ? (
                  <SystemShareButton
                    className="min-w-0 flex-1 justify-center px-3"
                    label={labels.systemShare}
                    onClick={shareLink}
                  />
                ) : null}
              </div>

              {canShareFile && cardBlob && labels.sendImage ? (
                <Button variant="outline" className="w-full justify-center" onClick={shareImage} type="button">
                  <Send aria-hidden="true" className="size-4" />
                  {labels.sendImage}
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
