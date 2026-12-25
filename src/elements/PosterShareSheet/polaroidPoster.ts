// Polaroid poster composer: draws a warm-paper postcard poster into a canvas
// and returns a PNG blob — tilted instant-photo prints with washi tape and
// bottom-mat captions, a perforated receipt tear line, key-value slip lines
// (or a wrapped invitation note when lines are empty), a cinnabar double-ring
// seal, and a QR tile + brand period footer.
//
// Fixed light paper palette (share posters do not flip with the UI dark tier,
// same contract as OgCard / shareCard.ts). Canvas colour literals are the
// registered canvas exemption; QR colours come from shareCard's QR_BG/QR_INK
// pair so a serialized QRCode <svg> always draws with explicit fills. Every
// display string arrives via options (package owns no display copy). All
// cover images must be same-origin (a tainted canvas cannot export).

import { QR_INK } from "../ShareSheet/shareCard.ts";

export interface PolaroidPosterCover {
  src: string;
  /** Printed on the white bottom mat under the print */
  caption: string;
}

export interface PolaroidPosterOptions {
  /** Serif shop / poster title in the bottom strip */
  cardTitle: string;
  /** Up to six prints in the collage (extra items beyond 6 are ignored) */
  covers: readonly PolaroidPosterCover[];
  /** Domain / footer mono line at the bottom left of the text block */
  footer: string;
  /** Top kicker line beside the gold dot */
  kicker: string;
  /** Key-value slip lines; more than 4 collapses to 4 lines + moreLabel */
  lines: readonly { label: string; value: string }[];
  /** Small heading above the lines (or above the note when lines is empty) */
  linesKicker: string;
  /** Top-right mono serial / meta text (e.g. "NO. 0520") */
  metaRight: string;
  /** Preformatted overflow line when lines.length > 4 */
  moreLabel?: string;
  /** Wrapped note text shown instead of lines when lines is empty */
  note: string;
  /** Serialized <svg> markup of a QR with explicit hex fills (optional) */
  qrSvg?: string;
  /** Caption under the QR tile */
  scanLabel: string;
  /** Seal text (words split across two lines; 4 CJK chars split 2+2) */
  stamp: string;
  /** Optional date line inside the seal */
  stampDate?: string;
  /** Second line under the bottom-right cardTitle */
  subtitle: string;
  totalLabel?: string;
  totalValue?: string;
  /** Plain URL fallback drawn inside the tile if qrSvg fails to rasterize */
  url: string;
}

const W = 1080;
const H = 1580;
const PAD_X = 76;
export const POLAROID_POSTER_ASPECT = `${W} / ${H}`;

const DESK_BG = "#f3efe6";
const PAPER_BG = "#fffefb";
const MAT_BG = "#ffffff";
const SLOT_BG = "#f7f2e6";
const INK = QR_INK;
const INK_2 = "#5f5a50";
const INK_3 = "#686257";
const LINE = "#e3e0d8";
const DASH = "#cfc8b8";
const ACCENT = "#875b06";
const ACCENT_STRONG = "#e2b13c";
const BRAND_DOT = "#e2a318";
const STAMP_RED = "#b83b2e";

const SERIF =
  'Georgia, "Times New Roman", "Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", "Noto Serif CJK SC", SimSun, serif';
const SANS = 'system-ui, -apple-system, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
const MONO = 'ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace';

function setTracking(ctx: CanvasRenderingContext2D, value: string): void {
  const target = ctx as CanvasRenderingContext2D & { letterSpacing?: string };
  if ("letterSpacing" in ctx) {
    target.letterSpacing = value;
  }
}

function roundRectPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("poster image failed to load"));
    img.src = src;
  });
}

function fitText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) {
    return text;
  }
  let out = text;
  while (out.length > 1 && ctx.measureText(`${out}...`).width > maxWidth) {
    out = out.slice(0, -1);
  }
  return `${out}...`;
}

/** Washi tape strip with serrated ends and a soft contact shadow. */
function drawWashiTape(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  w: number,
  h: number,
  angle: number,
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  const teeth = 5;
  const toothW = (w / 2) * 0.06;
  ctx.beginPath();
  ctx.moveTo(-w / 2 + toothW, -h / 2);
  for (let i = 0; i <= teeth; i++) {
    const y = -h / 2 + (h * i) / teeth;
    ctx.lineTo(-w / 2 + (i % 2 === 0 ? 0 : toothW), y);
  }
  ctx.lineTo(w / 2 - toothW, h / 2);
  for (let i = teeth; i >= 0; i--) {
    const y = -h / 2 + (h * i) / teeth;
    ctx.lineTo(w / 2 - (i % 2 === 0 ? 0 : toothW), y);
  }
  ctx.closePath();
  const grad = ctx.createLinearGradient(-w / 2, 0, w / 2, 0);
  grad.addColorStop(0, "rgba(226, 177, 60, 0.30)");
  grad.addColorStop(0.5, "rgba(245, 238, 219, 0.82)");
  grad.addColorStop(1, "rgba(226, 177, 60, 0.28)");
  ctx.shadowColor = "rgba(40, 28, 8, 0.14)";
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 2;
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();
}

interface PolaroidSpec {
  angle: number;
  cx: number;
  cy: number;
  w: number;
}

function polaroidLayout(n: number): PolaroidSpec[] {
  if (n <= 1) {
    return [{ cx: 540, cy: 516, w: 560, angle: -0.035 }];
  }
  if (n === 2) {
    return [
      { cx: 318, cy: 506, w: 450, angle: -0.07 },
      { cx: 762, cy: 522, w: 450, angle: 0.06 },
    ];
  }
  if (n === 3) {
    // Left, right, then centre last so the middle print rests on top.
    return [
      { cx: 275, cy: 500, w: 360, angle: -0.08 },
      { cx: 805, cy: 496, w: 360, angle: 0.08 },
      { cx: 540, cy: 520, w: 360, angle: 0.03 },
    ];
  }
  if (n === 4) {
    return [
      { cx: 310, cy: 348, w: 364, angle: -0.06 },
      { cx: 770, cy: 358, w: 364, angle: 0.05 },
      { cx: 306, cy: 684, w: 364, angle: 0.045 },
      { cx: 774, cy: 678, w: 364, angle: -0.045 },
    ];
  }
  const angles = [-0.055, 0.04, -0.03, 0.045, -0.04, 0.055];
  const specs: PolaroidSpec[] = [];
  for (let i = 0; i < Math.min(n, 6); i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    specs.push({
      cx: 234 + col * 306,
      cy: row === 0 ? 340 : 694,
      w: 288,
      angle: angles[i] ?? 0,
    });
  }
  return specs;
}

function drawPolaroid(ctx: CanvasRenderingContext2D, img: HTMLImageElement, caption: string, spec: PolaroidSpec): void {
  const { cx, cy, w, angle } = spec;
  const pad = Math.round(w * 0.055);
  const slot = w - pad * 2;
  const capH = Math.round(w * 0.19);
  const matH = pad + slot + capH;
  const left = -w / 2;
  const top = -matH / 2;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);

  ctx.save();
  roundRectPath(ctx, left, top, w, matH, 10);
  ctx.shadowColor = "rgba(30, 22, 10, 0.16)";
  ctx.shadowBlur = Math.round(w * 0.06);
  ctx.shadowOffsetY = Math.round(w * 0.025);
  ctx.fillStyle = MAT_BG;
  ctx.fill();
  ctx.restore();
  roundRectPath(ctx, left, top, w, matH, 10);
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const sx = left + pad;
  const sy = top + pad;
  ctx.save();
  roundRectPath(ctx, sx, sy, slot, slot, 6);
  ctx.fillStyle = SLOT_BG;
  ctx.fill();
  ctx.clip();
  const iw = img.naturalWidth || img.width || 1;
  const ih = img.naturalHeight || img.height || 1;
  const scale = Math.min(slot / iw, slot / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  ctx.drawImage(img, sx + (slot - dw) / 2, sy + (slot - dh) / 2, dw, dh);
  ctx.restore();

  roundRectPath(ctx, sx, sy, slot, slot, 6);
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.font = `600 ${Math.max(19, Math.round(w * 0.066))}px ${SERIF}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(fitText(ctx, caption, slot - 8), 0, sy + slot + capH / 2 + 2);

  drawWashiTape(ctx, 0, top + 3, Math.round(w * 0.34), Math.max(22, Math.round(w * 0.06)), -angle * 0.4);
  ctx.restore();
}

function stampLinesOf(label: string): string[] {
  const words = label.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    const mid = Math.ceil(words.length / 2);
    return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
  }
  const token = words[0] ?? label;
  if (token.length === 4 && !/^[a-z0-9]/i.test(token)) {
    return [token.slice(0, 2), token.slice(2)];
  }
  return token ? [token] : [];
}

function drawStamp(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  label: string,
  date?: string,
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.21);

  ctx.strokeStyle = STAMP_RED;
  ctx.lineWidth = 2.5;
  ctx.setLineDash([6, 5]);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, r - 12, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = STAMP_RED;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const lines = stampLinesOf(label);
  if (date) {
    ctx.font = `500 18px ${MONO}`;
    ctx.fillText(fitText(ctx, date, (r - 20) * 1.5), 0, -32);
    ctx.font = `700 24px ${SANS}`;
    if (lines.length >= 2) {
      ctx.fillText(lines[0] ?? "", 0, -3);
      ctx.fillText(lines[1] ?? "", 0, 27);
    } else {
      ctx.fillText(lines[0] ?? "", 0, 8);
    }
  } else {
    ctx.font = `700 25px ${SANS}`;
    if (lines.length >= 2) {
      ctx.fillText(lines[0] ?? "", 0, -17);
      ctx.fillText(lines[1] ?? "", 0, 17);
    } else {
      ctx.fillText(lines[0] ?? "", 0, 0);
    }
  }
  ctx.restore();
}

export async function composePolaroidPoster(options: PolaroidPosterOptions): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("canvas 2d context unavailable");
  }

  ctx.fillStyle = DESK_BG;
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  roundRectPath(ctx, 36, 36, W - 72, H - 72, 28);
  ctx.shadowColor = "rgba(30, 22, 10, 0.10)";
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = PAPER_BG;
  ctx.fill();
  ctx.restore();
  roundRectPath(ctx, 36, 36, W - 72, H - 72, 28);
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.stroke();
  drawWashiTape(ctx, W / 2, 38, 230, 46, -0.04);

  ctx.fillStyle = ACCENT_STRONG;
  ctx.beginPath();
  ctx.arc(PAD_X + 10, 90, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = ACCENT;
  ctx.font = `600 23px ${SANS}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  setTracking(ctx, "3px");
  ctx.fillText(fitText(ctx, options.kicker, 600), PAD_X + 30, 98);
  setTracking(ctx, "0px");
  ctx.fillStyle = INK_3;
  ctx.font = `500 21px ${MONO}`;
  ctx.textAlign = "right";
  ctx.fillText(options.metaRight, W - PAD_X, 98);

  const loadedResults = await Promise.allSettled(
    options.covers.slice(0, 6).map(async (item) => ({ img: await loadImage(item.src), caption: item.caption })),
  );
  const loaded = loadedResults
    .filter((r): r is PromiseFulfilledResult<{ img: HTMLImageElement; caption: string }> => r.status === "fulfilled")
    .map((r) => r.value);
  const specs = polaroidLayout(loaded.length);
  loaded.forEach((item, i) => {
    const spec = specs[i];
    if (spec) {
      drawPolaroid(ctx, item.img, item.caption, spec);
    }
  });

  ctx.save();
  ctx.strokeStyle = DASH;
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 10]);
  ctx.beginPath();
  ctx.moveTo(PAD_X, 930);
  ctx.lineTo(W - PAD_X, 930);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = INK_2;
  ctx.font = `600 23px ${SANS}`;
  ctx.textAlign = "left";
  ctx.fillText(fitText(ctx, options.linesKicker, 520), PAD_X, 982);

  if (options.lines.length > 0) {
    ctx.fillStyle = ACCENT_STRONG;
    ctx.fillRect(PAD_X, 998, 48, 4);

    options.lines.slice(0, 4).forEach((line, i) => {
      const y = 1044 + i * 42;
      ctx.fillStyle = INK;
      ctx.font = `500 25px ${SANS}`;
      ctx.textAlign = "left";
      const label = fitText(ctx, line.label, 330);
      ctx.fillText(label, PAD_X, y);
      const endX = PAD_X + ctx.measureText(label).width + 16;

      ctx.save();
      ctx.strokeStyle = DASH;
      ctx.lineWidth = 2;
      ctx.setLineDash([3, 6]);
      ctx.beginPath();
      ctx.moveTo(endX, y - 8);
      ctx.lineTo(536, y - 8);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = INK;
      ctx.font = `500 24px ${MONO}`;
      ctx.textAlign = "right";
      ctx.fillText(fitText(ctx, line.value, 120), 584, y);
    });
    if (options.lines.length > 4 && options.moreLabel) {
      ctx.fillStyle = INK_3;
      ctx.font = `400 23px ${SANS}`;
      ctx.textAlign = "left";
      ctx.fillText(fitText(ctx, options.moreLabel, 460), PAD_X, 1044 + 4 * 42);
    }

    drawStamp(ctx, 848, 1104, 96, options.stamp, options.stampDate);

    ctx.save();
    ctx.strokeStyle = DASH;
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(PAD_X, 1238);
    ctx.lineTo(W - PAD_X, 1238);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = INK_2;
    ctx.font = `500 26px ${SANS}`;
    ctx.textAlign = "left";
    ctx.fillText(fitText(ctx, options.totalLabel ?? "", 320), PAD_X, 1288);
    ctx.fillStyle = ACCENT;
    ctx.font = `700 44px ${SERIF}`;
    ctx.textAlign = "right";
    ctx.fillText(fitText(ctx, options.totalValue ?? "", 560), W - PAD_X, 1288);
  } else {
    ctx.fillStyle = ACCENT_STRONG;
    ctx.fillRect(PAD_X, 1030, 8, 158);
    ctx.fillStyle = INK;
    ctx.font = `600 40px ${SERIF}`;
    const tokens = options.note.match(/[A-Za-z0-9'’-]+\s*|\S/g) ?? [];
    const wrapped: string[] = [];
    let current = "";
    for (const token of tokens) {
      const next = current + token;
      if (current.trim() && ctx.measureText(next.trimEnd()).width > 640) {
        wrapped.push(current.trimEnd());
        current = token.trimStart();
      } else {
        current = next;
      }
    }
    if (current.trim()) {
      wrapped.push(current.trimEnd());
    }
    const linesOut = wrapped.slice(0, 2);
    if (wrapped.length > 2 && linesOut.length === 2) {
      linesOut[1] = fitText(ctx, `${linesOut[1]} ...`, 640);
    }
    if (linesOut.length === 1) {
      ctx.fillText(linesOut[0] ?? "", 108, 1110);
    } else {
      linesOut.forEach((line, i) => {
        ctx.fillText(fitText(ctx, line, 640), 108, 1084 + i * 62);
      });
    }
    drawStamp(ctx, 876, 1120, 92, options.stamp, options.stampDate);
  }

  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(PAD_X, 1330);
  ctx.lineTo(W - PAD_X, 1330);
  ctx.stroke();

  roundRectPath(ctx, PAD_X, 1346, 152, 152, 18);
  ctx.fillStyle = MAT_BG;
  ctx.fill();
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.stroke();
  let qrDrawn = false;
  if (options.qrSvg) {
    try {
      const qrImg = await loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(options.qrSvg)}`);
      ctx.drawImage(qrImg, PAD_X + 13, 1359, 126, 126);
      qrDrawn = true;
    } catch {
      // URL fallback inside the tile below.
    }
  }
  if (!qrDrawn) {
    ctx.fillStyle = INK;
    ctx.font = `600 15px ${MONO}`;
    ctx.textAlign = "center";
    ctx.fillText(fitText(ctx, options.url, 128), PAD_X + 76, 1426);
  }
  ctx.fillStyle = INK_2;
  ctx.font = `500 19px ${SANS}`;
  ctx.textAlign = "center";
  ctx.fillText(fitText(ctx, options.scanLabel, 220), PAD_X + 76, 1530);

  ctx.textAlign = "left";
  ctx.fillStyle = INK;
  ctx.font = `700 38px ${SERIF}`;
  ctx.fillText(fitText(ctx, options.cardTitle, 740), 264, 1394);
  ctx.fillStyle = INK_2;
  ctx.font = `400 25px ${SANS}`;
  ctx.fillText(fitText(ctx, options.subtitle, 740), 264, 1444);
  ctx.fillStyle = INK_3;
  ctx.font = `500 22px ${MONO}`;
  ctx.fillText(fitText(ctx, options.footer, 560), 264, 1498);
  ctx.fillStyle = BRAND_DOT;
  ctx.beginPath();
  ctx.arc(W - PAD_X - 7, 1488, 7, 0, Math.PI * 2);
  ctx.fill();

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error("poster export failed"));
      }
    }, "image/png");
  });
}
