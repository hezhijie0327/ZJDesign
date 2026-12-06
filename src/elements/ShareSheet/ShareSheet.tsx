// ShareSheet: the "how do you want to share" picker for a link — save the
// composed share card (cover mosaic + title + QR, the WeChat-Moments shape),
// copy the link into a chat, or hand off to the OS share sheet where the
// platform has one. The card is composed client-side (./shareCard.ts) from
// the QRCode component's own svg; the QR also rides a fixed white ground with
// fixed near-black ink (DESIGN.md §3 scan-container exemption: a code that
// flips with the theme cannot be scanned reliably). All copy arrives via
// `labels` — the package never hardcodes a language.

import { Copy, Download, Share } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { copyText } from "../../hooks/index.ts";
import { Tape } from "../../paper/index.ts";
import { BTN_OUTLINE, BTN_PRIMARY, cn, EYEBROW } from "../../styles/index.ts";
import { Modal } from "../Modal/index.ts";
import { QRCode } from "../QRCode/index.ts";
import { composeShareCard } from "./shareCard.ts";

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
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const [cardUrl, setCardUrl] = useState<string | null>(null);
  const [making, setMaking] = useState(false);
  const copyTimer = useRef<number>(0);
  const qrBoxRef = useRef<HTMLDivElement>(null);

  // navigator.share is a client-only capability: probe it after mount so SSR
  // and the hydration first frame render the same (no system-share button),
  // then reveal it where the platform has one.
  useEffect(() => {
    setCanShare(typeof navigator.share === "function");
  }, []);
  useEffect(() => {
    if (open) {
      setCopied(false);
    }
  }, [open]);
  useEffect(
    () => () => {
      window.clearTimeout(copyTimer.current);
    },
    [],
  );

  // Compose the Moments card once the sheet is open (the QRCode svg must be in
  // the DOM first, hence the frame delay); the previous blob is revoked.
  useEffect(() => {
    if (!open) {
      return;
    }
    let cancelled = false;
    setCardUrl((prev) => {
      if (prev) {
        URL.revokeObjectURL(prev);
      }
      return null;
    });
    setMaking(true);
    const timer = window.setTimeout(() => {
      const svg = qrBoxRef.current?.querySelector("svg");
      const qrSvg = svg ? new XMLSerializer().serializeToString(svg) : "";
      void composeShareCard({
        covers,
        footer,
        kicker,
        qrSvg,
        scanLabel,
        stamp,
        subtitle: cardSubtitle,
        title: cardTitle,
        url: href,
      })
        .then((blob) => {
          if (cancelled) {
            URL.revokeObjectURL(URL.createObjectURL(blob));
            return;
          }
          setMaking(false);
          setCardUrl(URL.createObjectURL(blob));
        })
        .catch(() => {
          if (!cancelled) {
            setMaking(false);
          }
        });
    }, 80);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [open, href, covers, cardTitle, cardSubtitle, kicker, footer, scanLabel, stamp]);

  const copy = () => {
    void copyText(href)
      .then(() => {
        setCopied(true);
        window.clearTimeout(copyTimer.current);
        copyTimer.current = window.setTimeout(() => {
          setCopied(false);
        }, 2000);
      })
      .catch(() => {});
  };
  const share = () => {
    // AbortError = the user closed the native sheet; nothing to announce
    void navigator
      .share({ text: shareText ?? cardSubtitle, title: shareTitle ?? cardTitle, url: href })
      .catch(() => {});
  };

  return (
    <Modal className="max-h-[85dvh] max-w-sm overflow-y-auto p-6" label={labels.title} onClose={onClose} open={open}>
      {/* Sheet head: the family heading language — mono flourish, serif title,
          hairline rule — centred to match the card's poster composition */}
      {labels.eyebrow ? <p className={cn(EYEBROW, "text-center")}>{labels.eyebrow}</p> : null}
      <h2
        className={cn("text-center font-serif text-xl font-semibold tracking-tight text-ink", labels.eyebrow && "mt-2")}
      >
        {labels.title}
      </h2>
      <p className="mt-2 text-center text-sm leading-relaxed text-ink-2">{labels.hint}</p>
      <div aria-hidden="true" className="mt-5 border-t border-line" />

      {/* Composed Moments card (cover mosaic + title + QR), taped up like a snapshot */}
      <div className="mt-7 flex justify-center">
        <div className="relative">
          <Tape
            className="left-1/2 top-[-0.9rem] w-24 -translate-x-1/2 bg-accent-soft/80"
            corner="center"
            seed="share-sheet-card"
          />
          {cardUrl ? (
            <img alt={labels.cardAlt} className="max-h-80 rounded-xl border border-line shadow-card" src={cardUrl} />
          ) : (
            <div
              className={cn(
                "flex h-80 w-56 items-center justify-center rounded-xl border border-line bg-surface-2 text-xs text-ink-3",
                making && "animate-pulse",
              )}
            >
              {making ? labels.cardMaking : ""}
            </div>
          )}
        </div>
      </div>

      {/* Hidden QR source for the card composer (the visible code lives in the
          saved card; fixed ink/ground pair per the scan-container exemption) */}
      <div aria-hidden="true" className="sr-only" ref={qrBoxRef}>
        <QRCode bg="#ffffff" color="#201d17" size={120} value={href} />
      </div>

      {/* Action strip: ruled off from the poster like a ticket stub */}
      <div className="mt-7 border-t border-line pt-5">
        <div className="flex gap-2">
          {cardUrl && (
            <a className={cn(BTN_PRIMARY, "flex-1 justify-center")} download={fileName} href={cardUrl}>
              <Download aria-hidden="true" className="size-3.5" />
              {labels.saveCard}
            </a>
          )}
          <button
            className={cn(cardUrl ? BTN_OUTLINE : BTN_PRIMARY, "flex-1 justify-center")}
            onClick={copy}
            type="button"
          >
            <Copy aria-hidden="true" className="size-3.5" />
            {copied ? labels.copied : labels.copyLink}
          </button>
          {canShare && (
            <button className={cn(BTN_OUTLINE, "flex-1 justify-center")} onClick={share} type="button">
              <Share aria-hidden="true" className="size-3.5" />
              {labels.systemShare}
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
}
