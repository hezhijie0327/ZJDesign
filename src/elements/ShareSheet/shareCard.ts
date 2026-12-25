// Share-card composer: draws the "cover mosaic + title + QR" poster into a
// canvas and hands back a PNG blob — the WeChat-Moments share shape (save the
// picture, post it). Layout echoes the family OgCard: warm-paper ground,
// serif display title, gold rule for the subtitle, mono kicker with the brand
// gold dot.
//
// Colour literals here are the light token values (paper #fffefb, ink #1e1b16,
// ink-2 #5f5a50, ink-3 #686257, line #e3e0d8, accent-strong #e2b13c) plus the
// fixed white QR ground — canvas JS colour literals are a registered §3
// exemption (CSS variables cannot reach a canvas), same as the /og/ card.
// Every cover must be same-origin: a tainted canvas cannot be exported to a
// blob.

export interface ShareCardOptions {
  /** Cover images for the mosaic — 1 renders full-bleed, 2–4 a 2×2 grid, 5+
   *  a 3×3 grid (capped at 9, last row centred). All must be same-origin (see
   *  the header note); unloaded ones are skipped before layout. */
  covers: readonly string[];
  /** Serif display line (wrapped to at most two lines) */
  title: string;
  /** The gold-rule line under the title (single line) */
  subtitle: string;
  /** Mono kicker beside the brand gold dot (top) */
  kicker: string;
  /** Mono footer line (bottom left; bottom right when a QR is drawn) */
  footer: string;
  /** Link the QR points at */
  url: string;
  /** Caption under the QR tile (drawn only when qrSvg is present) */
  scanLabel?: string;
  /** The seal text stamped across the cover's corner (affection, not payment) */
  stamp: string;
  /** Serialized <svg> markup of the QR. Omit for receipt-style cards without
   *  a code (the footer then sits on the bottom baseline instead). */
  qrSvg?: string;
}

const W = 1000;
const H = 1250;
const PAD = 72;
/** The share poster light palette (canvas fillStyle - CSS vars cannot reach it).
 *  Mirrors the light tokens: paper #fffefb, ink #1e1b16, ink-2 #5f5a50, ink-3
 *  #686257, line #e3e0d8, accent-strong #e2b13c, accent-soft #f5eedb and text
 *  accent #875b06. Fixed white grounds remain for QR scan contrast. */
export const QR_INK = "#1e1b16";
export const INK_2 = "#5f5a50";
export const INK_3 = "#686257";
export const LINE = "#e3e0d8";
const ACCENT = "#e2b13c";
export const QR_BG = "#fffefb";

// Exact tokens.css font-stack mirrors (shared by shareCard and polaroidPoster —
// canvas font shorthand cannot read CSS variables):
export const SANS =
  'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';
export const SERIF =
  'Georgia, "Times New Roman", "Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", "Noto Serif CJK SC", SimSun, serif';
export const MONO =
  'ui-monospace, "SF Mono", SFMono-Regular, "Cascadia Mono", Menlo, Consolas, "Liberation Mono", monospace';

/** Letter-spacing bridge guarded by feature detection (canvas2d letterSpacing). */
export function setTracking(ctx: CanvasRenderingContext2D, value: string): void {
  const target = ctx as CanvasRenderingContext2D & { letterSpacing?: string };
  if ("letterSpacing" in ctx) {
    target.letterSpacing = value;
  }
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve(img);
    };
    img.onerror = () => {
      reject(new Error("image load failed"));
    };
    img.src = src;
  });
}

export function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Cover-fit draw: scales the image to fill the box, center-crops the overflow. */
function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
): void {
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}

/** Greedy per-character wrap (CJK-friendly), at most maxLines with an ellipsis. */
function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const ch of text) {
    if (ctx.measureText(line + ch).width > maxWidth && line !== "") {
      lines.push(line);
      line = ch;
      if (lines.length === maxLines) {
        const last = lines[maxLines - 1] ?? "";
        lines[maxLines - 1] = `${last.slice(0, -1)}…`;
        return lines;
      }
    } else {
      line += ch;
    }
  }
  if (line !== "") {
    lines.push(line);
  }
  return lines.slice(0, maxLines);
}

export async function composeShareCard(options: ShareCardOptions): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("canvas unavailable");
  }

  // Ground + inner hairline frame (the family card language)
  ctx.fillStyle = QR_BG;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  roundRectPath(ctx, 28, 28, W - 56, H - 56, 40);
  ctx.stroke();

  // Kicker: brand gold dot + mono line
  ctx.fillStyle = ACCENT;
  ctx.beginPath();
  ctx.arc(PAD + 9, PAD + 20, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK_3;
  ctx.font = `600 26px ${MONO}`;
  ctx.textBaseline = "alphabetic";
  setTracking(ctx, "6px");
  ctx.fillText(options.kicker, PAD + 34, PAD + 30);
  setTracking(ctx, "0px");

  // Cover mosaic (degrades to plain paper when no image can be loaded)
  const coverY = PAD + 68;
  const coverH = 520;
  const loaded = (await Promise.allSettled(options.covers.map((src) => loadImage(src))))
    .filter((r): r is PromiseFulfilledResult<HTMLImageElement> => r.status === "fulfilled")
    .map((r) => r.value);
  if (loaded.length > 0) {
    ctx.save();
    roundRectPath(ctx, PAD, coverY, W - PAD * 2, coverH, 28);
    ctx.clip();
    const GAP = 6;
    const n = Math.min(loaded.length, 9);
    const cols = n === 1 ? 1 : n <= 4 ? 2 : 3;
    const rows = Math.ceil(n / cols);
    const cellW = (W - PAD * 2 - GAP * (cols - 1)) / cols;
    const cellH = (coverH - GAP * (rows - 1)) / rows;
    for (let i = 0; i < n; i++) {
      const img = loaded[i];
      if (!img) {
        continue;
      }
      const row = Math.floor(i / cols);
      // the last (short) row is centred instead of left-aligned
      const inRow = Math.min(n - row * cols, cols);
      const rowWidth = inRow * cellW + (inRow - 1) * GAP;
      const rowX = PAD + (W - PAD * 2 - rowWidth) / 2;
      drawCover(ctx, img, rowX + (i % cols) * (cellW + GAP), coverY + row * (cellH + GAP), cellW, cellH);
    }
    ctx.restore();
    ctx.strokeStyle = LINE;
    ctx.lineWidth = 2;
    roundRectPath(ctx, PAD, coverY, W - PAD * 2, coverH, 28);
    ctx.stroke();
  } else {
    ctx.fillStyle = QR_BG;
    roundRectPath(ctx, PAD, coverY, W - PAD * 2, coverH, 28);
    ctx.fill();
  }

  // Washi tape straddling the card's top edge (the family paper language)
  ctx.save();
  ctx.globalAlpha = 0.85;
  ctx.fillStyle = "#f5eedb";
  ctx.translate(W / 2, 6);
  ctx.rotate(-0.05);
  ctx.fillRect(-95, -14, 190, 40);
  ctx.restore();

  // The seal: a double-ring postmark stamped across the bottom-right — mono
  // type inside two circles on a white sticker ground, the way the family
  // receipts print (the ground keeps it readable over the mosaic)
  ctx.save();
  ctx.translate(W - PAD - 88, H - PAD - 70);
  ctx.rotate(-0.2);
  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  ctx.beginPath();
  ctx.arc(0, 0, 80, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#875b06";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 74, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, 61, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#875b06";
  setTracking(ctx, "5px");
  ctx.font = `700 25px ${MONO}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const stampWords = options.stamp.split(/\s+/).filter((w) => w !== "");
  const stampLines =
    stampWords.length >= 2
      ? [
          stampWords.slice(0, Math.ceil(stampWords.length / 2)).join(" "),
          stampWords.slice(Math.ceil(stampWords.length / 2)).join(" "),
        ]
      : stampWords;
  stampLines.forEach((line, i) => {
    const offset = (i - (stampLines.length - 1) / 2) * 34;
    ctx.fillText(line, 0, offset);
  });
  setTracking(ctx, "0px");
  ctx.restore();
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  // Title: serif bold, at most two lines
  ctx.fillStyle = QR_INK;
  ctx.font = `700 64px ${SERIF}`;
  const titleLines = wrapText(ctx, options.title, W - PAD * 2, 2);
  let ty = coverY + coverH + 96;
  for (const line of titleLines) {
    ctx.fillText(line, PAD, ty);
    ty += 84;
  }

  // Subtitle: gold rule + single line
  ctx.fillStyle = ACCENT;
  ctx.fillRect(PAD, ty - 42, 6, 44);
  ctx.fillStyle = INK_2;
  ctx.font = `400 30px ${SERIF}`;
  const subtitle = wrapText(ctx, options.subtitle, W - PAD * 2 - 24, 1);
  ctx.fillText(subtitle[0] ?? "", PAD + 22, ty - 8);

  // QR tile (fixed white ground) bottom left + caption; receipt-style cards
  // skip the code entirely and rest the footer on the bottom baseline
  ctx.font = `500 22px ${MONO}`;
  ctx.fillStyle = INK_3;
  if (options.qrSvg) {
    const tile = 240;
    const tileX = PAD;
    const tileY = H - PAD - tile - 24;
    ctx.fillStyle = "#ffffff";
    roundRectPath(ctx, tileX, tileY, tile, tile, 20);
    ctx.fill();
    ctx.strokeStyle = LINE;
    ctx.lineWidth = 2;
    roundRectPath(ctx, tileX, tileY, tile, tile, 20);
    ctx.stroke();
    try {
      const qr = await loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(options.qrSvg)}`);
      ctx.drawImage(qr, tileX + 20, tileY + 20, tile - 40, tile - 40);
    } catch {
      // QR drawn by the QRCode component is always a plain self-contained svg;
      // a decode failure would leave the white tile, which still reads as a code slot
    }
    ctx.textAlign = "center";
    ctx.fillText(options.scanLabel ?? "", tileX + tile / 2, tileY + tile + 40);
    // Footer line on the right, aligned with the QR tile's midline
    ctx.textAlign = "right";
    ctx.fillText(options.footer, W - PAD, tileY + tile / 2 + 8);
    ctx.textAlign = "left";
  } else {
    ctx.fillText(options.footer, PAD, H - PAD);
  }

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error("canvas export failed"));
      }
    }, "image/png");
  });
}
