// ShareSheet: the "how do you want to share" picker for a link — save the
// composed share card (cover mosaic + title + QR, the WeChat-Moments shape),
// copy the link into a chat, or hand off to the OS share sheet where the
// platform has one. The card is composed client-side (./shareCard.ts) from
// the QRCode component's own svg; the QR also rides a fixed white ground with
// fixed near-black ink (DESIGN.md §3 scan-container exemption: a code that
// flips with the theme cannot be scanned reliably). All copy arrives via
// `labels` — the package never hardcodes a language.

import { useCallback, useEffect, useState } from "react";

import { useCopy } from "../../hooks/useCopy.ts";
import { cn } from "../../styles/cn.ts";
import { DownloadButton } from "../DownloadButton/DownloadButton.tsx";
import { Modal } from "../Modal/Modal.tsx";
import { QRCode } from "../QRCode/QRCode.tsx";
import { CopyLinkButton, ShareSheetHeading, SystemShareButton } from "./ShareActionButtons.tsx";
import { composeShareCard, QR_BG, QR_INK } from "./shareCard.ts";
import { useComposedShareCard } from "./useComposedShareCard.ts";

export interface ShareSheetLabels {
  /** The sheet's accessible name and heading */
  title: string;
  /** Mono flourish above the heading (the English eyebrow) */
  eyebrow?: string;
  /** The one muted line under the heading */
  hint: string;
  saveCard: string;
  copyLink: string;
  /** The copy button's success feedback */
  copied: string;
  systemShare: string;
  /** Loading line on the card placeholder */
  cardMaking: string;
  /** The card preview's alt text */
  cardAlt: string;
}

export interface ShareSheetProps {
  open: boolean;
  onClose: () => void;
  /** Absolute URL to share — also the QR's value and the card's link */
  href: string;
  /** Serif display line on the composed card */
  cardTitle: string;
  /** Gold-rule line on the composed card */
  cardSubtitle: string;
  /** Cover images for the card's mosaic (full URLs; same-origin, 1–9) */
  covers: readonly string[];
  /** Mono kicker beside the brand gold dot (the site name usually) */
  kicker: string;
  /** Mono footer line (the host usually) */
  footer: string;
  /** Caption under the QR tile */
  scanLabel: string;
  /** The seal text stamped on the card (tone accent) */
  stamp: string;
  /** Native-share title/text; default to cardTitle/cardSubtitle */
  shareTitle?: string;
  shareText?: string;
  /** Download filename for the composed card (default "share-card.png") */
  fileName?: string;
  labels: ShareSheetLabels;
}

/** The share action's stamp colour rides the theme via the paper Postmark's
 *  seal language; the canvas poster draws the same seal by hand. */
export function ShareSheet({
  cardSubtitle,
  cardTitle,
  covers,
  footer,
  href,
  fileName = "share-card.png",
  kicker,
  labels,
  onClose,
  open,
  scanLabel,
  shareText,
  shareTitle,
  stamp,
}: ShareSheetProps) {
  const { copied, copy: copyHref } = useCopy(2000);
  const [canShare, setCanShare] = useState(false);

  const composeCard = useCallback(
    (qrSvg: string) =>
      composeShareCard({
        covers,
        footer,
        kicker,
        qrSvg,
        scanLabel,
        stamp,
        subtitle: cardSubtitle,
        title: cardTitle,
        url: href,
      }),
    [covers, footer, kicker, scanLabel, stamp, cardSubtitle, cardTitle, href],
  );
  const { cardUrl, cardMaking: making, qrBoxRef } = useComposedShareCard(open, composeCard);

  // navigator.share is a client-only capability: probe it after mount so SSR
  // and the hydration first frame render the same (no system-share button),
  // then reveal it where the platform has one.
  useEffect(() => {
    setCanShare(typeof navigator.share === "function");
  }, []);

  const share = () => {
    // AbortError = the user closed the native sheet; nothing to announce
    void navigator
      .share({ text: shareText ?? cardSubtitle, title: shareTitle ?? cardTitle, url: href })
      .catch(() => {});
  };

  return (
    <Modal className="max-w-sm" label={labels.title} onClose={onClose} open={open}>
      <div className="p-6">
        <ShareSheetHeading eyebrow={labels.eyebrow} hint={labels.hint} title={labels.title} variant="compact" />
        <div aria-hidden="true" className="mt-5 border-t border-line" />

        {/* Composed Moments card preview (cover mosaic + title + QR) */}
        <div className="mt-6 flex justify-center">
          {cardUrl ? (
            <img alt={labels.cardAlt} className="max-h-80 rounded-card border border-line shadow-card" src={cardUrl} />
          ) : (
            <div
              className={cn(
                "flex h-80 w-56 items-center justify-center rounded-card border border-line bg-surface-2 text-xs text-ink-3",
                making && "animate-pulse",
              )}
            >
              {making ? labels.cardMaking : ""}
            </div>
          )}
        </div>

        {/* Hidden QR source for the card composer (the visible code lives in the
            saved card; fixed ink/ground pair per the scan-container exemption) */}
        <div aria-hidden="true" className="sr-only" ref={qrBoxRef}>
          {/* canvas-fill literals: the same registered surface as shareCard.ts -
          CSS variables cannot reach the QR raster (AUDIT $7 canvas class) */}
          <QRCode alignmentColor={QR_INK} bg={QR_BG} color={QR_INK} eyeColor={QR_INK} size={120} value={href} />
        </div>

        {/* Action strip: ruled off from the poster like a ticket stub */}
        <div className="mt-6 border-t border-line pt-5">
          <div className="flex flex-wrap gap-2">
            {cardUrl ? (
              <DownloadButton variant="primary" className="flex-1 justify-center" download={fileName} href={cardUrl}>
                {labels.saveCard}
              </DownloadButton>
            ) : null}
            <CopyLinkButton
              className="flex-1 justify-center"
              copied={copied}
              copiedLabel={labels.copied}
              label={labels.copyLink}
              onClick={() => {
                void copyHref(href);
              }}
              primary={!cardUrl}
            />
            {canShare ? (
              <SystemShareButton className="flex-1 justify-center" label={labels.systemShare} onClick={share} />
            ) : null}
          </div>
        </div>
      </div>
    </Modal>
  );
}
